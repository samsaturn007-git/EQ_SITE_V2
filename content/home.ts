/** Home page copy — PRD §6.1, implemented verbatim. */

export type WaMessage = {
  from: "owner" | "equator";
  text: string;
  voiceNote?: boolean;
  approvals?: string[];
};

export const HERO = {
  eyebrow: "An applied AI lab · Bombay · 18.94°N",
  h1: "The AI Back-Office Company Of Mumbai",
  sub: "Marketing, sales, support, finance and daily operations — run by coordinated AI agents you command from WhatsApp, in your language. No new software to learn.",
  manifesto:
    "Agentic back-offices are on the horizon, and we're building them — for the city that never sleeps.",
  sceneCaption: "Marine Drive, 7:12 PM. The lights come on; the city keeps working.",
  mock: [
    { from: "owner", text: "Sharma ji ka kitna baaki hai?", voiceNote: true },
    {
      from: "equator",
      text: "Sharma ji — ₹12,400 outstanding, 2 invoices (14 & 21 days). Reminder bhejun?",
      approvals: ["✅ Approve", "✏️ Edit"],
    },
    { from: "owner", text: "✅" },
    {
      from: "equator",
      text: "Done. Polite reminder sent on WhatsApp. I'll follow up in 3 days if unpaid.",
    },
  ] satisfies WaMessage[],
  figCaption: "A finance agent, operated entirely from WhatsApp.",
} as const;

export const CREDIBILITY =
  "Now onboarding our first design partners in Mumbai — cafés, boutiques, clinics and coaching institutes.";

/** The Mumbai story — why this product belongs to this city. */
export const MUMBAI = {
  eyebrow: "Why Mumbai",
  h2: "Built like the city it serves.",
  statement:
    "Mumbai powers millions of dreams, and it never stops to rest. The 5:04 local pulls out of Churchgate before sunrise. Two lakh dabbas find the right desk by noon. Somewhere past midnight, a kitchen is still taking orders. Every one of those dreams runs on relentless, invisible coordination — and that is exactly what most small businesses have never been able to afford. Equator is made in this city, for this city: a back-office that works the way Mumbai does.",
  highlight: ["never", "stops", "to", "rest."],
  clockTitle: "The city's clock",
  nowLabel: "The city is here",
  facts: [
    { time: "05:04", text: "The first local leaves Churchgate." },
    { time: "12:00", text: "2,00,000 dabbas reach the right desk." },
    { time: "19:12", text: "The Queen's Necklace switches on." },
    { time: "01:30", text: "A kitchen somewhere is still taking orders." },
  ],
  ticker: [
    "Cafés",
    "Boutiques",
    "Clinics",
    "Coaching classes",
    "Salons",
    "Kirana stores",
    "Gyms",
    "Bakeries",
    "Studios",
    "Caterers",
    "Pharmacies",
    "Travel agents",
  ],
  tickerCaption: CREDIBILITY,
} as const;

/** Cofounder-style product explanation — the orchestration layer. */
export const ORCHESTRATION = {
  eyebrow: "The product",
  h2: "One brain. Five departments. Zero new software.",
  intro:
    "Most tools hand you another dashboard to babysit. Equator is an agent orchestration layer: specialised agents for marketing, sales, support, finance and operations that share a single memory of your business — coordinated by one brain, reporting to you on WhatsApp.",
  hub: "Equator OS",
  nodes: ["Marketing", "Sales", "Support", "Finance", "Ops"],
  /* editorial plate labels — the section reads as numbered figures */
  plates: {
    board: "The orchestration board",
    night: "The night shift",
    roster: "The staff",
    control: "The control surface",
  },
  legend: [
    { tone: "gold", label: "Your command, going out" },
    { tone: "emerald", label: "Reports, coming back" },
    { tone: "dashed", label: "Your tools, operated" },
  ],
  console: {
    title: "Night console",
    sub: "Agents on shift",
    footer: "The day report lands on WhatsApp — 9:32 PM",
  },
  feedTitle: "Tonight, while you slept",
  tasks: [
    { label: "Replied to 11 overnight Instagram DMs", dept: "Support", state: "done" },
    { label: "Drafted this week's posts in your voice", dept: "Marketing", state: "approval" },
    { label: "Followed up 6 leads that went quiet", dept: "Sales", state: "running" },
    { label: "Reconciled Razorpay + Zomato payouts", dept: "Finance", state: "done" },
    { label: "Queued reminder for ₹12,400 receivable", dept: "Finance", state: "approval" },
    { label: "Flagged low stock on 3 items", dept: "Ops", state: "done" },
  ],
  states: {
    done: "Agent task · done",
    running: "Agent task · running",
    approval: "Waiting for your approval",
  },
  control: {
    h3: "You stay in control.",
    body: "Agents work alongside you. Anything that spends money or touches your brand waits for one-tap approval — on WhatsApp, in your language. Autonomy is earned task by task.",
    rules: [
      { label: "Spends money — asks first", tone: "gold" },
      { label: "Touches your brand — asks first", tone: "gold" },
      { label: "Routine work — just runs", tone: "emerald" },
    ],
  },
  report: {
    title: "Day report",
    sent: "Sent on WhatsApp · 9:32 PM",
    revenue: 18340,
    revenueLabel: "Today, counter + Zomato",
    weekDelta: "+12% vs last week",
    stats: [
      { value: 11, label: "DMs answered" },
      { value: 6, label: "Leads followed up" },
      { value: 3, label: "Posts approved" },
    ],
  },
} as const;

/** The stack — Cofounder's "fully extensible" story, told for Indian SMEs. */
export const TECH_STACK = {
  eyebrow: "The stack",
  h2: "Plugs into what you already run.",
  intro:
    "No migrations, no new dashboards. Equator connects to the tools your business already lives on, reads them into one shared memory, and turns what it learns into finished work.",
  tools: [
    "WhatsApp Business",
    "Instagram",
    "Google Business",
    "Tally",
    "Zoho Books",
    "Razorpay",
  ],
  core: "Equator OS",
  coreSub: "one memory of your business",
  outputs: [
    "Replies sent",
    "Posts published",
    "Invoices raised",
    "Payments reconciled",
    "Reviews answered",
    "Daily report, 9:30 PM",
  ],
  /* junction-map dressing — the stack drawn as a suburban line diagram */
  junction: {
    inTerminus: "What you already use",
    outTerminus: "What comes back",
    interchange: "Interchange",
    legendIn: "Data in — the tools you run",
    legendOut: "Work out — finished and sent",
    spur: "Custom spur — your POS, CRM or ERP",
  },
  extensible:
    "Running something custom? Connectors for your POS, CRM or ERP — if your business runs on it, Equator can operate it.",
} as const;

export const WHAT_IS = {
  h2: "An operating system, structured like a real company.",
  body: "Equator is not one more tool. It is a coordinated set of AI agents — organised into departments for marketing, sales, support, finance and operations — that share a single understanding of your business and execute real work on your behalf. The intelligence runs in the background; you approve and direct from a surface as simple as a chat.",
  pillars: [
    {
      title: "Agentic departments",
      body: "Marketing, sales, support, finance and ops agents that share one memory of your business.",
      annot: "DEPT × 5",
      stamp: "COORDINATED",
    },
    {
      title: "You stay in control",
      body: "Anything that spends money or touches your brand waits for your one-tap approval.",
      annot: "ONE TAP",
      stamp: "APPROVED",
    },
    {
      title: "Sits on what you already use",
      body: "WhatsApp, Instagram, Google, Tally, Zoho, Razorpay. We operate your tools — we don't replace them.",
      annot: "6+ CONNECTORS",
      stamp: "NO MIGRATION",
    },
  ],
} as const;

export const HOW_IT_WORKS = {
  h2: "From your data to real work — in four steps.",
  steps: [
    {
      title: "Connect",
      meta: "Day one",
      body: "Share your Instagram, Google listing, catalogue, Tally or Zoho. Equator reads it and builds a private profile of your business — products, prices, customers, tone. You confirm; you don't configure.",
    },
    {
      title: "Agents get to work",
      meta: "Around the clock",
      body: "The support agent answers every customer in minutes, 24/7. The content agent drafts your week's posts in your voice. The CRM agent logs every lead and follows up. The finance agent reconciles payments and chases dues.",
    },
    {
      title: "You approve from WhatsApp",
      meta: "One tap",
      body: 'Drafts arrive as messages. Reply once — "haan, post karo" — and it ships. Sensitive actions always wait for you.',
    },
    {
      title: "It learns your business",
      meta: "Every week",
      body: "Every action and its result is measured. What converts gets repeated; what doesn't gets dropped. Your Equator is smarter every week — and it only knows your business.",
    },
  ],
  figCaption: "The learning loop",
} as const;

export const AGENTS = {
  h2: "Meet your team.",
  /* staff-pass dressing — structural chrome on the roster cards */
  pass: {
    header: "Equator OS · Staff pass",
    footer: "Reports to: you",
  },
  agents: [
    {
      name: "Support Agent",
      code: "SUP-01",
      body: 'Answers "open hai?", sizes, prices, delivery — on WhatsApp and Instagram, in Hinglish, in under two minutes.',
    },
    {
      name: "Content & Social Agent",
      code: "MKT-02",
      body: "Drafts posts, reels ideas and captions from what's actually selling. You approve; it publishes and schedules.",
    },
    {
      name: "Sales & CRM Agent",
      code: "SLS-03",
      body: "Captures every lead, cleans your CRM, runs follow-ups and recovers abandoned conversations.",
    },
    {
      name: "Reviews Agent",
      code: "REV-04",
      body: "Asks happy customers for Google reviews and drafts replies to every one — protecting the rating you're found by.",
    },
    {
      name: "Finance & Ops Agent",
      code: "FIN-05",
      body: "Reconciles Razorpay and platform payouts, raises invoices in Tally, flags low stock, chases receivables.",
    },
    {
      name: "Optimization Agent",
      code: "OPT-06",
      body: 'Reads outcomes across everything and tells you what a human would miss: "Tuesdays are dead — run a combo."',
    },
  ],
  footnote: "Agents propose; you approve. Autonomy is earned task by task.",
} as const;

export const CAFE_STORY = {
  h2: "What it looks like — a café in Mumbai.",
  paragraphs: [
    'Morning: a regular hasn\'t visited in three weeks. The CRM agent notices and sends a "we miss you" offer — before the owner has finished opening up. Eleven "veg options hai?" DMs from last night are already answered.',
    "Afternoon: the content agent drafts a rainy-day filter-coffee post in the café's own Hinglish voice. The owner replies ✅ from the counter. A new Google review comes in; a reply is drafted in seconds.",
    'Evening: payouts from Zomato and Razorpay are reconciled against the books. One number on WhatsApp: today\'s sales, this week vs last. And one suggestion: "Cold-brew buyers return twice as often — promote it this weekend."',
  ],
  close:
    "The owner never opened a dashboard. The café ran like it had a full back-office team — because it did.",
  /* the afternoon's visual: a review card, mirroring the paragraph */
  review: {
    header: "New Google review — just in",
    stars: "★★★★★",
    text: "“Rainy day + filter coffee = perfect. Quick service!”",
    drafted: "Reply drafted in seconds — waiting for your ✅",
  },
  cta: { label: "See your industry", href: "/industries" },
  mocks: {
    morning: [
      {
        from: "equator",
        text: 'Priya hasn\'t visited in 3 weeks. Send a "we miss you" offer — 10% off her usual cold brew?',
        approvals: ["✅ Approve", "✏️ Edit"],
      },
      { from: "owner", text: "✅" },
    ] satisfies WaMessage[],
    evening: [
      {
        from: "equator",
        text: "Today: ₹18,340 across counter + Zomato. This week is 12% up on last. Cold-brew buyers return twice as often — promote it this weekend?",
        approvals: ["✅ Approve", "✏️ Edit"],
      },
    ] satisfies WaMessage[],
  },
} as const;

export const COMPARISON = {
  h2: "The math has never worked for small business. Now it does.",
  /* fare-board dressing above the three tickets */
  fareBoard: "Fare comparison — per month",
  columns: [
    {
      title: "Agency retainer",
      ticket: { klass: "Ordinary", code: "AGN-40", note: "One of forty" },
      points: [
        "₹25,000–₹75,000/mo",
        "reports activity, not sales",
        "one of 40 clients",
      ],
      highlight: false,
    },
    {
      title: "Hiring a team",
      ticket: { klass: "Ordinary", code: "PAY-03", note: "9-hour cover" },
      points: [
        "₹75,000+/mo for 2–3 juniors",
        "training, churn, 9-hour cover",
      ],
      highlight: false,
    },
    {
      title: "Equator",
      ticket: { klass: "First class", code: "EQ-247", note: "Valid 24/7" },
      points: [
        "from ₹5,000/mo + usage",
        "works 24/7",
        "measured on outcomes",
        "learns your business",
      ],
      highlight: true,
    },
  ],
  stamp: ["The new", "math"],
  conditions: "Conditions of carriage",
  footnote:
    "Equator augments the team you have — it takes the repetitive 80% so your people do judgment, strategy and relationships.",
} as const;

export const FINAL_CTA = {
  kicker: "Powering the dreams of a city that never sleeps",
  h2: "Give your business the team it could never afford.",
  sub: "We're onboarding a small number of Mumbai design partners. First month hands-on, results in weeks.",
} as const;
