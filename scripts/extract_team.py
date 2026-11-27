"""Extract team members and headshots from the HCC team member cards PDF.

Usage:
    python scripts/extract_team.py [path/to/cards.pdf]

Writes:
    src/data/team.generated.ts  (re-running overwrites it; manual entries live in team.ts)
    public/images/team/*.jpg  (one headshot per person who has a photo)

Requires: pymupdf, pillow  (pip install pymupdf pillow)

Parsing rules (match the Word-exported card layout):
  - "Student Team Members" / "Advisors" switch the current section.
  - Students: a name line is followed by a class-year line (Freshman..Senior),
    then "Major(s):" and "Minor(s):" fields, which may wrap onto extra lines.
  - Advisors: a role line ("JMU Advisor", "Industry Advisor", "Industry Mentor")
    is followed by a name line and an affiliation/title line.
  - "(no picture yet)" marks a person with no photo.
  - Each embedded image belongs to the nearest person whose name appears
    above it in reading order (page, then y position).
"""

import io
import json
import re
import sys
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_PDF = ROOT / "raw_assets" / "team" / "HCC Team Member Cards 3.pdf"
OUT_TS = ROOT / "src" / "data" / "team.generated.ts"
OUT_IMG = ROOT / "public" / "images" / "team"

YEARS = {"Freshman", "Sophomore", "Junior", "Senior", "Graduate"}
ADVISOR_ROLES = {"JMU Advisor", "Industry Advisor", "Industry Mentor", "Faculty Advisor"}
FIELD_RE = re.compile(r"^(Majors?|Minors?)\s*:\s*(.*)$")
MAX_EDGE = 800  # px, longest side of exported headshots


def slugify(name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def clean(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def read_lines(doc):
    """Return [(page, y, text)] for every non-empty text line, in reading order."""
    lines = []
    for pno, page in enumerate(doc):
        for block in page.get_text("dict")["blocks"]:
            for line in block.get("lines", []):
                text = clean("".join(span["text"] for span in line["spans"]))
                if text:
                    lines.append((pno, line["bbox"][1], text))
    lines.sort(key=lambda l: (l[0], l[1]))
    return lines


def parse_people(lines):
    people = []
    section = None
    current = None
    field = None  # name of the field that continuation lines append to

    for i, (pno, y, text) in enumerate(lines):
        nxt = lines[i + 1][2] if i + 1 < len(lines) else ""

        if text == "Student Team Members":
            section, current, field = "student", None, None
            continue
        if text == "Advisors":
            section, current, field = "advisor", None, None
            continue
        if text.lower() == "(no picture yet)":
            if current:
                current["noPhoto"] = True
            field = None
            continue

        if section == "student":
            if nxt in YEARS and text not in YEARS:
                current = {"name": text, "group": "student", "pos": (pno, y)}
                people.append(current)
                field = None
                continue
            if current is None:
                continue
            if text in YEARS:
                current["year"] = text
                field = None
                continue
            m = FIELD_RE.match(text)
            if m:
                field = "majors" if m.group(1).startswith("Major") else "minors"
                current[field] = m.group(2)
                continue
            if field:  # wrapped continuation of a Major/Minor line
                current[field] = clean(current[field] + " " + text)
                continue

        elif section == "advisor":
            if text in ADVISOR_ROLES:
                current = {"role": text, "group": "advisor", "pos": None}
                people.append(current)
                field = "name"
                continue
            if current is None:
                continue
            if field == "name":
                current["name"] = text
                current["pos"] = (pno, y)
                field = "affiliation"
                continue
            if field == "affiliation":
                current["affiliation"] = text
                field = None
                continue

    return people


def split_list(value):
    """'Geography, Computer Science' -> ['Geography', 'Computer Science']."""
    if not value:
        return []
    return [clean(v) for v in value.split(",") if clean(v)]


def extract_images(doc, people):
    OUT_IMG.mkdir(parents=True, exist_ok=True)
    named = [p for p in people if p.get("pos")]
    for pno, page in enumerate(doc):
        for img in page.get_images(full=True):
            xref = img[0]
            rects = page.get_image_rects(xref)
            if not rects:
                continue
            top = (pno, rects[0].y0)
            above = [p for p in named if p["pos"] <= top]
            if not above:
                print(f"warning: image xref {xref} on page {pno + 1} has no owner", file=sys.stderr)
                continue
            owner = max(above, key=lambda p: p["pos"])
            if owner.get("noPhoto"):
                raise SystemExit(f"image on page {pno + 1} maps to {owner['name']}, who is marked (no picture yet)")
            if owner.get("photo"):
                raise SystemExit(f"{owner['name']} would get two photos; check the PDF layout")

            raw = doc.extract_image(xref)["image"]
            im = Image.open(io.BytesIO(raw)).convert("RGB")
            im.thumbnail((MAX_EDGE, MAX_EDGE))
            filename = f"{slugify(owner['name'])}.jpg"
            im.save(OUT_IMG / filename, "JPEG", quality=85, optimize=True, progressive=True)
            owner["photo"] = f"images/team/{filename}"
            print(f"  photo: {owner['name']:<22} <- page {pno + 1} ({im.width}x{im.height})")


def to_ts(people):
    students, advisors = [], []
    for p in people:
        base = {"id": slugify(p["name"]), "name": p["name"]}
        if p["group"] == "student":
            entry = {**base, "year": p.get("year", "")}
            entry["majors"] = split_list(p.get("majors"))
            entry["minors"] = split_list(p.get("minors"))
            if p.get("photo"):
                entry["photo"] = p["photo"]
            students.append(entry)
        else:
            entry = {**base, "role": p["role"], "affiliation": p.get("affiliation", "")}
            if p.get("photo"):
                entry["photo"] = p["photo"]
            advisors.append(entry)

    def dump(items):
        return json.dumps(items, indent=2, ensure_ascii=False)

    return f"""// GENERATED by scripts/extract_team.py from raw_assets/team/. Do not hand-edit:
// re-running the script overwrites this file. Put manual additions and
// overrides in src/data/team.ts instead.

export interface Student {{
  id: string;
  name: string;
  year: string;
  /** Team role, e.g. "Website Technician". */
  role?: string;
  /** Majors, each with its concentration(s) where listed. */
  majors: string[];
  minors: string[];
  /** Path relative to the site base, e.g. "images/team/jane-doe.jpg". */
  photo?: string;
}}

export interface Advisor {{
  id: string;
  name: string;
  role: string;
  affiliation: string;
  photo?: string;
}}

export const advisors: Advisor[] = {dump(advisors)};

export const students: Student[] = {dump(students)};
"""


def main():
    pdf = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PDF
    doc = pymupdf.open(pdf)
    people = parse_people(read_lines(doc))
    missing = [p for p in people if not p.get("name")]
    if missing:
        raise SystemExit(f"parsed an entry with no name: {missing}")
    print(f"parsed {len(people)} people from {pdf.name}")
    extract_images(doc, people)
    OUT_TS.parent.mkdir(parents=True, exist_ok=True)
    OUT_TS.write_text(to_ts(people), encoding="utf-8")
    print(f"wrote {OUT_TS.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
