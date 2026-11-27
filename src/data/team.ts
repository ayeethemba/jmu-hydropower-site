// Team roster used by the site. Edit THIS file.
//
// Most entries come from src/data/team.generated.ts, which
// scripts/extract_team.py rebuilds from the team member cards in raw_assets/team/.
// Anyone not on the cards (or any correction to a card) goes below, so
// re-running the script never wipes a manual edit.
//
// Adding a headshot: drop the image in public/images/team/ and set
// `photo: "images/team/<file>.jpg"` (path is relative to the site base).

import {
  advisors as generatedAdvisors,
  students as generatedStudents,
  type Advisor,
  type Student,
} from "./team.generated";

export type { Advisor, Student };

/** Students not on the team member cards. */
const manualStudents: Student[] = [
  {
    id: "themba-chika",
    name: "Themba Chika",
    year: "Junior",
    role: "Website Technician",
    majors: ["Computer Science"],
    minors: ["Mathematics"],
  },
];

/** Advisors not on the team member cards. */
const manualAdvisors: Advisor[] = [];

/** Per-person corrections to generated entries, keyed by id. */
const overrides: Record<string, Partial<Student & Advisor>> = {};

function applyOverrides<T extends { id: string }>(people: T[]): T[] {
  return people.map((p) => ({ ...p, ...(overrides[p.id] ?? {}) }));
}

export const advisors: Advisor[] = applyOverrides([...generatedAdvisors, ...manualAdvisors]);

/** Card order first, then manual additions. */
export const students: Student[] = applyOverrides([...generatedStudents, ...manualStudents]);
