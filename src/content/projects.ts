export type Project = {
  slug: string;
  title: string;
  /** One line, shown in the index. Say what it does, not what it is. */
  summary: string;
  year: string;
  stack: string[];
  links?: { live?: string; github?: string };
  /** App Store screenshots, served from /public. Portrait phone captures. */
  screenshots?: string[];

  /** Everything below drives the /work/[slug] case study page. */
  study?: {
    problem: string[];
    approach: string[];
    /**
     * Flow diagram that draws itself on scroll. Keep `node` under ~14 chars —
     * it sits in a fixed-width column on desktop.
     */
    architecture?: { node: string; detail: string }[];
    /** Real decisions with real tradeoffs — the most-read part of a case study. */
    decisions?: { choice: string; why: string }[];
    /** What the product actually does, as short capability cards. */
    features?: { name: string; detail: string }[];
    /** Headline outcomes. `value` renders large, `label` beneath it. */
    results?: { value: string; label: string }[];
  };
};

export const projects: Project[] = [
  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "frontline",
    title: "Frontline",
    summary:
      "Front-office automation for home-services contractors: a missed call becomes a booked, invoiced, paid job without the owner touching a computer.",
    year: "2026",
    stack: ["Django 6", "PostgreSQL", "React Native", "Expo", "Twilio", "Stripe"],
    links: { live: "https://apps.apple.com/us/app/frontline-by-dbc/id6762326948" },
    screenshots: ["/projects/frontline/1.jpg", "/projects/frontline/2.jpg", "/projects/frontline/3.jpg", "/projects/frontline/4.jpg"],
    study: {
      problem: [
        "Small contractors lose money in a very specific place: the call they can't answer because they're on a roof. The lead calls the next name on the list, and nobody ever knows it happened.",
        "The existing tools assume an office — someone at a desk, in a CRM, during business hours. That's exactly the thing a two-person operation doesn't have. Any solution that requires the owner to sit down at a computer has already failed.",
      ],
      approach: [
        "Frontline closes the loop end to end. An unanswered call fires a Twilio webhook, the caller is auto-texted a booking link within seconds, and they self-book into the owner's real calendar. From there the system carries them through confirmation, reminder, invoice, payment, and review request without the owner intervening at any step.",
        "Built solo in roughly eight weeks — Django 6 and PostgreSQL on the backend, a server-rendered multi-tenant dashboard for the web, and a React Native/Expo iOS client — and submitted to the App Store.",
      ],
      architecture: [
        { node: "Missed call", detail: "Twilio webhook fires on an unanswered inbound call, enriched with caller name" },
        { node: "Auto-text", detail: "Caller receives a booking link within seconds of hanging up" },
        { node: "Self-book", detail: "Cronofy reads the owner's real calendar to offer only genuinely open windows" },
        { node: "Get paid", detail: "Stripe Connect Express invoices and pays each tenant directly" },
        { node: "Review", detail: "Post-job request routed to the tenant's chosen review platform" },
      ],
      features: [
        {
          name: "Missed call automation",
          detail: "An unanswered call fires a Twilio webhook and auto-texts the caller a booking link within seconds of hanging up.",
        },
        {
          name: "Appointment booking",
          detail: "The caller self-books into the owner's real calendar — Cronofy surfaces only the windows that are genuinely open.",
        },
        {
          name: "Invoices",
          detail: "Stripe Connect Express invoices the job and pays the tenant directly once it's done.",
        },
        {
          name: "Reviews",
          detail: "A review request goes out automatically, routed to the tenant's chosen platform.",
        },
      ],
      results: [{ value: "~8 wks", label: "Empty repo to App Store" }],
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "nava",
    title: "Nava",
    summary:
      "Describe a trade, price alert, or recurring rule in plain English; an LLM pipeline turns it into a structured order executed against a live brokerage.",
    year: "2026",
    stack: ["Django REST", "PostgreSQL", "Redis", "Celery", "React Native", "Expo"],
    links: { live: "https://apps.apple.com/us/app/nava-natural-language-trading/id6800348586" },
    screenshots: ["/projects/nava/1.jpg", "/projects/nava/2.jpg", "/projects/nava/3.jpg", "/projects/nava/4.jpg"],
    study: {
      problem: [
        "Trading interfaces demand structured input — ticker, side, quantity, order type — while people think in sentences. The translation layer is genuinely useful, and it is also the most dangerous thing you can build, because the output spends real money.",
        "The hard problem was never the parsing. It was making an LLM-driven path safe enough that a misread sentence, a stale quote, or a compromised social account can't cost a user money.",
      ],
      approach: [
        "Users describe intent from an iOS client; an LLM pipeline parses it into a typed, structured order that executes against a live brokerage API. Django REST and PostgreSQL on the backend, React Native/Expo on the client — roughly 31,500 lines across nine third-party integrations, taken from an empty repo to App Store submission-ready in two months.",
        "Every safety guarantee is enforced at the execution boundary rather than in the interface, so no transport can route around it.",
      ],
      architecture: [
        { node: "Plain English", detail: "User describes a trade, alert, or recurring rule from the iOS client" },
        { node: "LLM parse", detail: "Intent is resolved into a typed, structured order" },
        { node: "Confirm", detail: "Live re-quote; execution refused on a price move over 1%" },
        { node: "Fire", detail: "One shared firing function that every transport must go through" },
        { node: "Settle", detail: "Celery workers handle alert evaluation and notification fan-out" },
      ],
      features: [
        {
          name: "Natural-language trading",
          detail: "Describe a trade, price alert, or recurring rule in plain English — the LLM pipeline resolves it into a structured order.",
        },
        {
          name: "Price-safety confirmation",
          detail: "Every order re-quotes the live price before it executes and refuses to fill on a move over 1%.",
        },
        {
          name: "Verified DM execution",
          detail: "Orders placed over DM require a one-time code sent to a separately verified phone before they can fire.",
        },
        {
          name: "Live market data",
          detail: "A stale-while-revalidate cache keeps quotes fresh without cold-fetch latency on the user's path.",
        },
      ],
      results: [
        { value: "Real-time", label: "Persistent WebSocket price alerts" },
        { value: "9", label: "External integrations" },
      ],
    },
  },
];

export function projectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
