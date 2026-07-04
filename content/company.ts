/** Company page copy — PRD §6.5, implemented verbatim. The final
 * manifesto paragraph is split into `thesis` + `manifestoClose` so the
 * page can set the thesis as an editorial pull line; no words changed. */
import { SITE } from "./site";
import { TEAM } from "./team";

export const COMPANY = {
  h1: "Intelligence should not be a luxury.",
  manifesto: [
    "The world's best AI teams currently serve two kinds of customers: funded startups and the Fortune 500. Everyone else gets a chatbot.",
    "India's SME economy — sixty million businesses strong — runs on WhatsApp, jugaad and sixteen-hour days. It employs a quarter of a billion people. It has never had access to the machinery of growth that big companies take for granted: a marketing department, a CRM discipline, a finance back-office.",
    "Agentic systems have now proven they can run a company's back-office — planning, drafting, following up, reconciling — with humans directing rather than doing. The technology exists. It is simply pointed at the wrong customers.",
    "We are building the version that a shopkeeper in Kurla can command in her own words. No dashboards to learn, no consultants to hire. An operating system that speaks her language and works while she sleeps.",
  ],
  thesis: "Augmentation first; autonomy earned.",
  manifestoClose:
    "And we measure ourselves on one thing only — whether the businesses we serve grow.",
  monoLine: "Equator — because the best tools should reach everyone on the map.",
  principles: [
    {
      title: "Vernacular-first",
      body: "The interface is your language — Hinglish, voice notes and all. Software should adapt to the owner, not the other way around.",
    },
    {
      title: "Honest automation",
      body: "Humans approve what matters. Anything that spends money or touches your brand waits for you.",
    },
    {
      title: "The owner's data belongs to the owner",
      body: "Isolated per business, encrypted, never used for anyone else's Equator.",
    },
  ],
  teamHeading: "Built in Mumbai.",
  careers: `We hire people who've watched a small business fight to grow. Write to us: ${SITE.careersEmail}`,
  /* Route-specific closing band — structural copy, not claims. */
  cta: {
    h2: "Meet the team building the back-office of Bombay.",
    sub: "Founder-led and Mumbai-based — early enough that the people you write to are the people building it.",
  },
  team: TEAM,
} as const;
