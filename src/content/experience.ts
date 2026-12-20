export type Role = {
  company: string;
  title: string;
  /** Displayed verbatim. Use an en dash and "Present" for current roles. */
  period: string;
  /** Sort key. ISO-ish, YYYY-MM. */
  start: string;
  end: string | null;
  location?: string;
  /** Earlier title at the same company — renders as a promotion note. */
  previously?: string;
  /** Lead with the outcome, not the task. Numbers wherever you have them. */
  points: string[];
  stack?: string[];
  /** Renders the entry at full contrast with a "Current" pill. */
  current?: boolean;
};

export const experience: Role[] = [
  {
    company: "CodeHS",
    title: "Software Engineer II",
    period: "August 2025 — Present",
    start: "2025-08",
    end: null,
    location: "Chicago, IL",
    current: true,
    points: [
      "Shipped AI-assisted code generation in the CodeHS editor, letting students build HTML pages with teacher visibility and moderation controls — in use across hundreds of school districts nationwide.",
      "Designed and shipped student group and section pod features, so districts on automated rostering can split oversized or fragmented class rosters into workable teaching units.",
      "Migrated SQL programs from the legacy editor onto the modern IDE, extending code replay and keystroke-level activity capture to SQL for the first time.",
      "Built an internal Slack tool that detects posted Loom links, pulls transcripts via BeautifulSoup, and returns AI summaries enriched with channel context — removing the need to watch full recordings.",
    ],
    stack: ["Python", "JavaScript", "SQL"],
  },
  {
    company: "USC Viterbi",
    title: "Course Producer & Grader",
    period: "January 2024 — Present",
    start: "2024-01",
    end: null,
    location: "Los Angeles, CA",
    current: true,
    points: [
      "Authored 10 homework assignments and 15 sets of lecture notes for USC's introductory algorithms course, serving 250+ students.",
      "Ran bi-weekly office hours on runtime analysis, computability, NP-completeness, and graph algorithms.",
    ],
  },
];
