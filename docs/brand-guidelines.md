# JMU HCC Website Brand Guidelines

Source of truth for how the JMU Hydropower Collegiate Competition team site looks and sounds.
Tokens live in `src/styles/global.css`; this file explains them. If you change one, update the other.

## Concept: "hydrological survey sheet"

The site reads like an engineering drawing set for a hydropower project:

- **Sheets.** Each section is a numbered sheet (`Sheet 01 · About`), and the navbar and footer list them as a sheet index.
- **Drafting paper.** Light sections use warm paper with a fine 24px survey grid.
- **Flow lines.** Topographic or streamflow contour lines are the signature graphic, generated in `Contours.astro`.
- **Title blocks and figures.** Mono uppercase labels mark metadata, figure numbers (`Fig. 4.2.03`), and the hero title block.
- **Registration ticks.** Gold corner marks (`.ticks`) frame key objects, like crop marks on a drawing.

Keep additions inside this metaphor. A new section gets the next sheet number. A new image gets a figure caption.

## Color

JMU Royal Purple is the ink; JMU Gold is the single sharp accent. Everything else is paper or purple-tinted neutral.

### Primitives (do not use directly in components)

| Token | Hex | Notes |
|---|---|---|
| `purple-950` | `#1f0340` | footer, hero base |
| `purple-900` | `#2a0650` | "ink": headings, dark sections |
| `purple-700` | `#450084` | JMU Royal Purple |
| `purple-50` | `#efe9f6` | tint |
| `gold-400` | `#cbb677` | JMU Gold |
| `gold-700` | `#7a6526` | gold darkened for text on light backgrounds |
| `paper-50 / 100 / 300` | `#f8f6f0` `#efebe1` `#d9d3c4` | page, recessed, hairline |
| `neutral-900 / 700 / 500` | `#2d2836` `#4b4555` `#635c6e` | purple-tinted greys (replace Tailwind `slate`) |
| `lilac-50 / 200 / 400` | `#f5f0fa` `#d3c8e2` `#a698bb` | text on dark |

### Semantic tokens (use these)

| Utility | Role | Contrast (AA = 4.5) |
|---|---|---|
| `text-fg` | body text on light | 13.2 on paper |
| `text-fg-muted` | descriptions, card details | 8.5 |
| `text-fg-subtle` | tags, metadata, "Upcoming" | 5.9 |
| `text-accent-ink` | gold labels on light (Fig. numbers, sheet numbers) | 5.2 |
| `text-ink` / `text-jmu-purple` | headings / brand labels on light | 12+ |
| `text-on-dark` | primary text on ink or purple-dark | 15.1 |
| `text-on-dark-muted` | body text on dark | 10.6 |
| `text-on-dark-subtle` | fine print on dark | 6.3 |
| `text-jmu-gold` | labels and accents on dark | 8.5 |
| `bg-paper`, `bg-paper-deep`, `bg-surface` | page, placeholder, card | |
| `border-rule` | hairlines on paper | |

**Rules**

- **No raw palette utilities in components.** Don't use `slate-*`, `purple-100`, or hex/`rgb()` values. If a role is missing, add a semantic token.
- **Gold on light backgrounds.** Use `text-accent-ink` for gold-colored text there, never `text-jmu-gold`: plain gold on paper is about 1.9:1 and unreadable.
- **Dark sections.** Add the `on-dark` class to any dark section, which switches focus rings and ticks to gold.
- **Gold is the only accent.** Reserve it for the primary call to action, the 35/40/25 score bar, the role tag, and labels.

## Typography

| Role | Family | Usage |
|---|---|---|
| Display / headings | **Newsreader** (serif, optical sizes) | `h1`–`h4`, stat figures, drop cap. Weight 500; italic gold for emphasis on dark. |
| Body | **Public Sans** | All running text. Also the U.S. federal design-system font, a quiet nod to DOE. |
| Labels | **IBM Plex Mono** | `.label` class: 11px uppercase, 0.14em tracking. Never below 10px. |

Do not add a fourth family.

## Voice

The team's voice is that of competent student engineers: precise, plain, and confident without hype.

- **Facts first.** Every number, date, and claim must trace to the official rules PDF or the team member cards. Never invent figures.
- **Short declaratives.** For example: "Real sites. Real designs. Real industry partners."
- **No em dashes.** Use colons, commas, or periods. Use an en dash only for ranges (`2026–27`, `May 4–6`).

**Terminology:**

| Use | Notes |
|---|---|
| Hydropower Collegiate Competition (HCC) | |
| U.S. Department of Energy | DOE on second use |
| Final Event | always capitalized |
| Siting Challenge, Design Challenge, Community Connections Challenge | full names, capitalized |
| Website Technician | team role title |

## Logos

- **JMU wordmark** (`public/images/branding/jmu-logo.png`): full color on light surfaces. On dark surfaces, place it on a white plate (as in the footer). Don't recolor or stretch it.
- **DOE seal** (`usdoe.png`): footer only, on a white circle, always next to the disclaimer that this is not an official DOE website. Don't use it in the hero or nav, where it could imply endorsement. Confirm permitted use with the faculty advisor.
- **Clear space:** leave at least the height of the wordmark's letters on every side. Don't place the logos over photos.

## Imagery

- **Headshots:**
  - Format: portrait 4:5, cropped at about 20% from the top
  - Files: `public/images/team/<id>.jpg`, at most 800px on the long edge
  - Display: shown at 35% desaturation and returning to full color on hover
- **Missing photos:** use the initials placeholder ("Photo pending"). Never use stock faces.
- **Campus photo:** used only as a duotone texture under the hero wash. Replace it with a higher-resolution original (at least 1920px wide) when available.

## Motion

- **On page load:** the hero copy rises in a stagger and the contour lines draw in.
- **Continuous:** the contour lines drift slowly.
- **Reduced motion:** all motion is disabled under `prefers-reduced-motion`.

Add no other ambient animation.
