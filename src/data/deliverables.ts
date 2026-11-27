// Competition deadlines and team deliverables.
// Dates come from the official rules (public/docs/HCC-2027-Rules.pdf, Table 2)
// and are subject to change; check HeroX/Canvas for the latest.
//
// TO PUBLISH A DELIVERABLE: put the file in public/docs/ and set `file`
// (e.g. file: "docs/JMU-Siting-Report.pdf"). The card switches from
// "Upcoming" to a download link automatically.

export interface Deliverable {
  id: string;
  title: string;
  /** Which challenge(s) this belongs to, for the badge. */
  challenge: string;
  /** Human-readable due date exactly as stated in the rules. */
  due: string;
  /** ISO date (first day for multi-day events), used for sorting and <time>. */
  dueISO: string;
  description: string;
  optional?: boolean;
  /** Path under public/, e.g. "docs/siting-report.pdf". Omit until submitted. */
  file?: string;
  /** Optional label for the link, e.g. "Slides" or "Report (PDF)". */
  fileLabel?: string;
}

export const deliverables: Deliverable[] = [
  {
    id: "siting-submission",
    title: "Siting Challenge Submission",
    challenge: "Siting",
    due: "January 25, 2027",
    dueISO: "2027-01-25",
    description: "Site selection process and feasibility assessment for the team's chosen hydropower site.",
  },
  {
    id: "design-submission",
    title: "Design Challenge Submission",
    challenge: "Design",
    due: "February 22, 2027",
    dueISO: "2027-02-22",
    description: "Facility conceptual design or component deep-dive design package for the selected site.",
  },
  {
    id: "community-submission",
    title: "Community Connections Submission",
    challenge: "Community Connections",
    due: "February 22, 2027",
    dueISO: "2027-02-22",
    description: "Industry and community engagement, proposed solutions, and the action plan.",
  },
  {
    id: "build-test-submission",
    title: "Build and Test Submission",
    challenge: "Build and Test",
    due: "February 22, 2027",
    dueISO: "2027-02-22",
    description: "February submission for the optional prototype build and test challenge.",
    optional: true,
  },
  {
    id: "final-report",
    title: "Final Report",
    challenge: "All challenges",
    due: "April 19, 2027",
    dueISO: "2027-04-19",
    description: "Comprehensive report incorporating results from every challenge. Required to present at the Final Event.",
  },
  {
    id: "impact-report",
    title: "Community Connections Impact Report",
    challenge: "Community Connections",
    due: "April 26, 2027",
    dueISO: "2027-04-26",
    description: "Report on the outcomes of the action taken toward the team's community solution.",
  },
  {
    id: "final-event",
    title: "Final Presentation, Poster, and Quick Pitch",
    challenge: "Final Event",
    due: "May 4–6, 2027",
    dueISO: "2027-05-04",
    description: "Final presentation, Siting and Design Poster, and 90-second Quick Pitch at the Final Event and Grand Prize.",
  },
];

/** Reference documents shown in the Resources section. */
export interface Resource {
  title: string;
  description: string;
  file: string;
  meta: string;
}

export const resources: Resource[] = [
  {
    title: "2027 HCC Official Rules",
    description: "Final rules with the September 2026 modifications: eligibility, challenge requirements, scoring rubrics, and key dates.",
    file: "docs/HCC-2027-Rules.pdf",
    meta: "PDF, 66 pages",
  },
];
