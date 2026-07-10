/** Team data — edit names, titles and LinkedIn URLs here.
 * `glyph` picks the role icon the card wears (mapped on the company page). */

export type TeamGlyph = "compass" | "cog" | "megaphone" | "brush" | "quill";

export type TeamMember = {
  name: string;
  /** Full-form title — no abbreviations. */
  role: string;
  linkedin: string;
  glyph: TeamGlyph;
};

export const TEAM: TeamMember[] = [
  {
    name: "Samuel Dsouza",
    role: "Co-founder & Chief Executive Officer",
    linkedin: "https://www.linkedin.com/in/samuel-dsouza/",
    glyph: "compass",
  },
  {
    name: "Peter Bose",
    role: "Co-founder & Chief Operating Officer",
    linkedin: "https://www.linkedin.com/in/peter-bose7/",
    glyph: "cog",
  },
  {
    name: "Bhumi Kadam",
    role: "Chief Marketing Officer",
    linkedin: "https://www.linkedin.com/in/bhumikadam/",
    glyph: "megaphone",
  },
  {
    name: "Tanush Karane",
    role: "Chief Creative Officer",
    linkedin: "https://www.linkedin.com/in/tanush-karane-75994a31a/",
    glyph: "brush",
  },
  {
    name: "Prajyotsna Thiyassheri",
    role: "Chief Content Officer",
    linkedin: "https://www.linkedin.com/in/prajyotsna-thiyassheri-72065528a/",
    glyph: "quill",
  },
];
