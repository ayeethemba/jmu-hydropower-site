# JMU Hydropower Collegiate Competition (HCC) Website

## Project Overview
Official team website for the **James Madison University Hydropower Collegiate Competition (HCC)** team competing in the 2027 U.S. Department of Energy (DOE) Hydropower Collegiate Competition.
- **Hosting:** Static site deployed to GitHub Pages.
- **Maintainer:** Themba Chika (Website Technician).
- **Design Inspiration:** Clean, authoritative academic engineering showcase (similar to UWHE / university research consortium sites)—prioritizing clarity, structured grid layouts, generous whitespace, and zero visual clutter.

---

## Tech Stack & Architecture
- **Framework:** Astro (static output) + Tailwind CSS.
- **Icons:** `lucide-astro` or inline SVG icons.
- **Data-Driven Design:** All roster members, advisors, challenges, and deliverables MUST live in centralized TypeScript files under `src/data/` so non-code updates (adding headshots, appending new members, uploading PDFs) require editing only a single data entry.

### Source Assets (`./raw_assets/`)
- `raw_assets/images/` — JMU logo, DOE logo, and campus/hero imagery.
- `raw_assets/rules/` — Official competition rules PDF.
- `raw_assets/team/` — `HCC Team Member Cards 3.docx` containing member bios and embedded photos.

### Target Directory Structure
```text
├── public/
│   ├── docs/                  # Rules PDF & future deliverable PDFs/slides
│   └── images/
│       ├── branding/          # JMU logo, DOE logo, East Campus hero photo
│       └── team/              # Extracted member & advisor headshots
├── src/
│   ├── components/            # Modular UI sections (Navbar, Hero, TeamGrid, Deliverables, etc.)
│   ├── data/
│   │   ├── team.ts            # Advisors, industry mentors, and student roster
│   │   └── deliverables.ts    # Competition deadlines, descriptions, and file links
│   ├── layouts/
│   │   └── Layout.astro       # Base HTML shell, SEO meta tags, Google Fonts
│   └── pages/
│       └── index.astro        # Main single-page application layout
└── CLAUDE.md
