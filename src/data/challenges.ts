// Competition challenges, summarized from the official rules
// (public/docs/HCC-2027-Rules.pdf, Section 2.3). Update here if the rules change.

export type ChallengeIcon =
  | "map-pin"
  | "pencil-ruler"
  | "users"
  | "presentation"
  | "megaphone"
  | "wrench";

export interface Challenge {
  id: string;
  title: string;
  /** Short scoring label shown as a badge, e.g. "35% of final score". */
  weight: string;
  summary: string;
  icon: ChallengeIcon;
  /** Share of the final score (core challenges only); drives the score bar. */
  scorePct?: number;
  optional?: boolean;
}

export const challenges: Challenge[] = [
  {
    id: "siting",
    scorePct: 35,
    title: "Siting Challenge",
    weight: "35% of final score",
    summary:
      "Run a hydropower site selection process for a non-powered dam (1 to 10 MW), a pumped storage system (up to 1 GW, 8 to 24 hours of storage), or an in-conduit system (100 kW to 10 MW), then develop a feasibility assessment for the selected site.",
    icon: "map-pin",
  },
  {
    id: "design",
    scorePct: 40,
    title: "Design Challenge",
    weight: "40% of final score",
    summary:
      "Track 1 (Facility Conceptual Design) delivers a conceptual design of the selected site. Track 2 (Hydropower Component Deep Dive) delivers a final design package for an individual component or system at that site.",
    icon: "pencil-ruler",
  },
  {
    id: "community",
    scorePct: 25,
    title: "Community Connections Challenge",
    weight: "25% of final score",
    summary:
      "Engage with the hydropower industry and local communities: connect with professionals about an industry challenge, create unique solutions to it, and take action toward one of those solutions.",
    icon: "users",
  },
  {
    id: "poster",
    title: "Siting and Design Poster",
    weight: "100 points, not in final score",
    summary:
      "A poster presented at the Final Event that summarizes the team's siting and design work and the outcomes of both challenges.",
    icon: "presentation",
  },
  {
    id: "pitch",
    title: "Quick Pitch",
    weight: "Audience vote",
    summary:
      "A 90-second pitch communicating the biggest takeaways from the year, judged by attendee voting at the Final Event.",
    icon: "megaphone",
  },
  {
    id: "build-test",
    title: "Build and Test Challenge",
    weight: "Optional, 100 points",
    summary:
      "Build a scaled prototype of the concept or powerhouse and run a series of tests on it.",
    icon: "wrench",
    optional: true,
  },
];
