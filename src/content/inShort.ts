import type { Evidence } from "./home";

/**
 * "In short" summaries for the featured case studies (Phase 3): the
 * problem, Aseer's role, the key decision and the result, so a recruiter
 * can stop after one screen and still have the story.
 *
 * Every line condenses a passage already in that case study (named in
 * the comment), never new information.
 */
export interface InShort {
  problem: string;
  role: string;
  decision: string;
  result: string;
  evidence: Evidence;
  /** The one thing to remember, set large above the four details. */
  headline?: string;
  /** Numbers that lead into the chapters. */
  facts?: { figure: string; label: string; href: string }[];
}

export const inShort: Record<string, InShort> = {
  // The Problem; Research & Reasoning; Design Decisions 1; Outcome.
  "convay-mobile-app-revamp": {
    problem:
      "The mobile app lagged behind the web: clunky navigation, an unclear way into meetings, and no transcription or summaries.",
    role: "UX Designer at Synesis IT (2023–24), then a self-initiated redesign concept (2026).",
    decision: "Shipped: join with a meeting ID or a link, no sign-up. Concept: one clear next action on Today, captions translated into Bangla, and AI recaps that say they are AI.",
    result: "Meeting entry dropped from five taps to three and mobile reached parity with web. The 2026 concept carries that further, with a Light and Dark system and a clickable prototype.",
    evidence: { text: "Five of six reviewers called it more intuitive at handoff", source: "Internal design reviews at handoff, with the product and engineering team. Informal, not an external usability study." },
  },
  // The Problem; Challenges and Solutions; Outcome and Impact.
  "convay-ai-for-physical-meetings": {
    problem:
      "In-person meetings, from government briefings to internal syncs, often went undocumented, and transcription tools served online calls.",
    role: "UX Designer at Synesis IT (2023–24), with product managers and engineering. Redesigned solo as a 2026 concept.",
    decision:
      "Shipped: record, transcribe and summarise a physical room, with Bangla. Concept: tell the room first, mark moments live, and AI notes that link to their source.",
    result: "82% of internal testers chose the shipped dark panel. The 2026 concept goes Light first on purpose, with Dark one switch away, web and phone screens, and a clickable prototype.",
    evidence: { text: "82% of internal testers preferred the dark panel", source: "Convay's internal test of the light and dark meeting panels, both shown side by side in the case study." },
  },
  // The Problem; Approach; Outcome & Impact.
  "convay-design-system": {
    problem:
      "Every Convay feature had been designed on its own, so buttons, spacing and type didn't match, and each new feature started from scratch.",
    role: "UX Designer at Synesis IT, working with the product team and developers.",
    decision:
      "Build bottom-up: variables first, then styles, then components, named the way developers would implement them.",
    result: "One Figma source of truth, with light and dark themes covered by the same components.",
    evidence: { text: "Handoff moved from redlined screens to named variables", source: "How handoff worked on the features built with the system. Variable names were shaped with the developers." },
  },
  // Problem Statement; My Responsibilities; Test Phase; SUS.
  fitvibe: {
    problem: "Many people struggle to keep a fitness routine and lack personal guidance.",
    role: "UI design intern at Kaz Software, with a senior designer, on a client app under NDA.",
    decision: "Test the design with 12 participants and report plainly what needed to improve.",
    result: "The test pointed to clearer labels and a more intuitive shop, with a SUS score of 63.3.",
    evidence: { text: "SUS 63.3, just below the average of 68", source: "The usability study with 12 participants, recalculated step by step in the case study. 68 is the usual SUS benchmark average." },
  },
  // The problem; Building Lumi; What we found; What it means; Go deeper.
  lumi: {
    headline: "Trust grew slowly. One invented answer could break it.",
    facts: [
      { figure: "15", label: "students in the study", href: "#ch-the-study" },
      { figure: "7", label: "design principles", href: "#ch-what-it-means" },
      { figure: "1", label: "rule for the new version", href: "#ch-rebuilding-lumi" },
    ],
    problem:
      "Newcomers to Finland have to piece public services together themselves: asking friends, searching, or guessing.",
    role: "Sole researcher and designer, for my M.Sc. thesis at Tampere University.",
    decision:
      "Add a constrained AI layer under the guided design, so off-script questions would not break the study.",
    result:
      "Trust formed in small moments, and in one session an invented answer reset it at once. The study produced seven design principles, and I rebuilt Lumi on them.",
    evidence: { text: "Thesis graded 5/5", source: "Tampere University's grade for the M.Sc. thesis this study belongs to (Human-Technology Interaction, June 2026)." },
  },
  // The short version; The idea; Designing for trust; Accessibility, measured.
  peri: {
    problem:
      "Display glasses put a screen in front of someone who is looking at the real world, and often walking through it. Phone patterns do not fit.",
    role: "Sole product designer on a self-directed concept, with Claude as an AI pair designer for the screens and the trailer.",
    decision:
      "Keep everything inside one small display window, show less while you move, and make the camera impossible to use in secret.",
    result: "Eight moments inside the glasses, a phone companion and a small HUD system, redrawn in a second version to fit a realistic display area.",
    evidence: { text: "Not user-tested", source: "Self-directed concept, November 2026. The screens are presentation designs over stock photos, not footage from real hardware." },
  },
  "travelmate-ai": {
    problem:
      "Travellers juggle maps, translators, review sites and group chats, and most travel apps reward planning at home rather than being out in the city.",
    role: "Sole product designer on a self-directed concept, with Claude as an AI pair designer for producing the Figma file.",
    decision:
      "Make the reward travel-native: real places earn ink stamps and reveal the map, and every AI suggestion shows its reason and how sure it is.",
    result: "A 17-screen iOS concept with a token-based design system in Light and Dark mode, and a 40-link prototype.",
    evidence: { text: "6 contrast failures found and fixed", source: "WCAG contrast audit of the final palette, measured in the TravelMate Figma file, October 2026." },
  },
};
