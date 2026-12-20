/**
 * ─────────────────────────────────────────────────────────────────────────────
 * SINGLE SOURCE OF TRUTH FOR ALL SITE COPY
 *
 * Nothing in the UI hardcodes copy — edit here and the whole site, including
 * <title>, OG tags, JSON-LD and the ⌘K palette, updates with it.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Martin Estrin",
  role: "Software Engineer",

  company: {
    name: "CodeHS",
    url: "https://codehs.com",
    since: "2024",
  },

  location: "Chicago, IL",

  /**
   * The hero. The display headline is `name`; `role` is the eyebrow above it.
   * `emphasis` is the line that sits underneath.
   */
  hero: {
    /**
     * Terse stacked shorthand, one line each. Anything after " @ " renders at
     * full contrast, so keep the `role @ org` shape where it applies — lines
     * without an "@" still render fine.
     *
     * `icon` sits in its own fixed-width column so the text left edges stay
     * aligned regardless of how wide each emoji renders.
     */
    lines: [
      { icon: "💻", text: "swe @ codehs" },
      { icon: "🎓", text: "prev cs + business @ usc" },
      { icon: "🛠️", text: "building frontline + nava" },
      { icon: "📍", text: "chicago" },
    ],
  },

  /**
   * Replace `public/portrait.jpg` with the real headshot — same 2:3 crop.
   * Dimensions below are the intrinsic size and only need changing if the
   * aspect ratio does.
   */
  portrait: {
    src: "/portrait.jpg",
    alt: "Martin Estrin",
    width: 1200,
    height: 1800,
  },

  /** Homepage, section 01. */
  intro:
    "I'm a software engineer at CodeHS, where I use AI tools to build software for thousands of school districts nationwide. Outside of work I build and ship complete products on my own.",

  /** Longer bio for /about. Each string is its own paragraph. */
  bio: [
    "I'm a software engineer at CodeHS in Chicago, working on the editor and the infrastructure around it. I shipped AI-assisted code generation that lets students build web pages with teacher visibility and moderation controls, now in use across thousands of school districts nationwide, and built the group and section features that let districts split oversized rosters into something teachable.",
    "I studied Computer Science and Business Administration at USC, graduating in 2025. I joined CodeHS as an intern in 2024 and moved into the full-time engineering team in 2025. I've also been writing and running coursework for USC's introductory algorithms class since my sophomore year — ten homework assignments, fifteen sets of lecture notes, and a lot of office hours on NP-completeness.",
    "What I like most isn't any one part of the stack — it's the process of building something end to end: figuring out the actual shape of the problem, building a first version, breaking it, and fixing it until it's boring in the right way.",
  ],

  /** Small status pill in the nav. Set `open: false` to hide it. */
  availability: {
    open: true,
    label: "Open to conversations",
  },

  links: {
    email: "martyestrin@icloud.com",
    github: "https://github.com/martyzevy",
    githubUsername: "martyzevy",
    linkedin: "https://www.linkedin.com/in/martinestrin/",
    resume: "/resume.pdf",
  },

  education: {
    school: "University of Southern California",
    degree: "B.S. Computer Science and Business Administration",
    graduated: "May 2025",
    detail: "GPA 3.85 — Dean's List, Academic Achievement Award, Hoffman Scholar",
  },

  /**
   * Grouped so the UI renders columns rather than one flat blob.
   * Order within each group is meaningful — strongest first.
   */
  stack: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Swift", "SQL", "Java", "C++"] },
    { group: "Backend", items: ["Django", "Django REST", "Celery", "Node.js", "WebSockets"] },
    { group: "Data & infra", items: ["PostgreSQL", "Redis", "Docker", "GitHub Actions", "Sentry"] },
    { group: "Frontend", items: ["React", "React Native", "Expo", "Next.js"] },
  ],
} as const;

/** Canonical origin — drives OG URLs, sitemap and robots. */
export const SITE_URL = "https://www.martinestrin.com";
