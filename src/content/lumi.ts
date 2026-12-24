import type { ScreenImage } from "./types";

/**
 * Lumi 1.0 beside Lumi 2.0, one pair for each design principle.
 *
 * The principle names and their one-line meanings are the thesis's own.
 * Every screen is real: 1.0 is the study prototype, 2.0 is the version
 * built after the study. The words about 2.0 match its own study page
 * (lumi.aseer.design/study). Participants used only 1.0.
 */
export interface PrinciplePair {
  label: string;
  /** The principle as a plain instruction. It leads, because the seven
   * thesis names look alike at a glance. */
  plain: string;
  group: string;
  detail: string;
  /** Two moments cannot be shown well as a screen, so they are words. */
  before: { line: string } & ({ image: ScreenImage } | { words: string; note: string });
  after: { line: string; image: ScreenImage };
}

const phone = (file: string, alt: string): ScreenImage => ({ src: `/lumi/${file}.webp`, width: 780, height: 1688, alt });

export const principlePairs: PrinciplePair[] = [
  {
    group: "What made trust possible",
    label: "Source-anchored",
    plain: "Show the source",
    detail: "Every claim traceable to a real, named authority.",
    before: {
      line: "A real price range, but no source beside it.",
      image: phone("v1-price", "Lumi 1.0 lists TOAS with a typical rent of 250 to 550 euros per month, without a source next to the number."),
    },
    after: {
      line: "The official sentence sits under the answer, with the words that matter marked.",
      image: phone("v2-when", "Lumi 2.0 answers: send your application one or two months before you arrive. Under it, the sentence from TOAS with 1-2 months before marked."),
    },
  },
  {
    group: "What made trust possible",
    label: "Structurally minimal",
    plain: "Keep it calm",
    detail: "Calm and scannable, never overwhelming.",
    before: {
      line: "Clear cards, but five steps and a summary at once.",
      image: phone("v1-apply", "Lumi 1.0 shows key points and the start of a five-step list in one long answer."),
    },
    after: {
      line: "One answer at a time, with the key fact in bold.",
      image: phone("v2-first", "Lumi 2.0 answers one question: you pay a deposit of 300 euros, with the sentence from TOAS under it."),
    },
  },
  {
    group: "What kept trust honest",
    label: "Scope-stated",
    plain: "Say what you cover",
    detail: "Honest about what it does and doesn't cover.",
    before: {
      line: "What Lumi was, and what it used, stood in a separate window.",
      image: phone("v1-about", "The About Lumi window in Lumi 1.0, with its sources and a note that it is a research prototype."),
    },
    after: {
      line: "It says that it is an AI, and asks for the city before it answers.",
      image: phone("v2-city", "Lumi 2.0 asks: homes are different in every city, which city are you going to? Ten cities or areas and another city are offered."),
    },
  },
  {
    group: "What kept trust honest",
    label: "Verification-supporting",
    plain: "Help people check",
    detail: "Designed for people who will double-check it, not against them.",
    before: {
      line: "A link to the office. The student had to find the right page there.",
      image: phone("v1-links", "Lumi 1.0 shows two links, to the TOAS and POAS websites, above a list of key points."),
    },
    after: {
      line: "It shows the exact sentence. The student decides, and a “No” takes the answer back.",
      image: phone("v2-check", "The check view in Lumi 2.0: a light falls on the official sentence, and Lumi asks, do they say the same thing? Yes or No."),
    },
  },
  {
    group: "Where trust needs protecting",
    label: "Hallucination-conservative",
    plain: "Never guess",
    detail: "Built to fail safely, not confidently, the direct lesson from the one moment trust broke in this study.",
    before: {
      line: "In one session, it named a housing provider that does not exist.",
      words: "“Lalas”",
      note: "The name Lumi 1.0 gave. No such provider exists, and there is no screenshot of this moment.",
    },
    after: {
      line: "Two official pages disagree. Lumi shows both, and does not choose.",
      image: phone("v2-top", "Lumi 2.0 says that TOAS gives two different amounts, 23 and 45 euros a month, and names the page for each."),
    },
  },
  {
    group: "Where trust needs protecting",
    label: "Vulnerability-aware",
    plain: "Notice who is asking",
    detail: "Sensitive to who's asking and why.",
    before: {
      line: "Kind words, then a long answer, to a student who felt overwhelmed.",
      words: "“Honestly I feel overwhelmed...”",
      note: "A participant's words. The full exchange is in Figure 5.",
    },
    after: {
      line: "One calm line, then one small step. Messages about health or danger never reach an AI.",
      image: phone("v2-stress", "Lumi 2.0 answers: that makes sense, it is a lot at once. We can take one thing at a time."),
    },
  },
  {
    group: "Where trust needs protecting",
    label: "Action-closing",
    plain: "End with an action",
    detail: "Orientation isn't enough. It should help people actually act.",
    before: {
      line: "It explained the steps, then offered another topic.",
      image: phone("v1-steps", "Lumi 1.0 explains five steps of a housing application. The buttons below offer temporary housing or another topic."),
    },
    after: {
      line: "It gives the real form, and says what happens next.",
      image: phone("v2-form", "Lumi 2.0 shows a button that opens the TOAS form, and tells the student to watch for an email."),
    },
  },
];

/** The six steps behind one answer in Lumi 2.0, as its own "How it
 * works" page describes them. The example in step 4 is from a test run. */
export const answerSteps = [
  {
    id: "ask",
    name: "Ask",
    title: "A student asks in their own words",
    text: "Lumi first looks for signs of danger or illness. Those messages never reach an AI. The student sees the right phone number at once.",
  },
  {
    id: "search",
    name: "Search",
    title: "Lumi searches the official text",
    text: "It keeps the text of 35 official pages and reads them again every night. It compares words and meaning, so “What do I pay before I move in?” can find “security fee”.",
  },
  {
    id: "write",
    name: "Write",
    title: "An AI writes a draft",
    text: "The AI sees only the passages that were found. It must name one official sentence for every fact.",
  },
  {
    id: "check",
    name: "Check",
    title: "Plain code catches a confident mistake",
    text: "The sentence must be on the page, word for word. Numbers, dates and strong words have to match. This mistake happened in my own tests, and it is the reason the rule exists.",
  },
  {
    id: "read",
    name: "Second reader",
    title: "A second AI reads it again",
    text: "It comes from another company and answers one question: do these two sentences mean the same? If not, the student sees only the official sentence.",
  },
  {
    id: "show",
    name: "Show",
    title: "The student sees the answer with its proof",
    text: "The office's own words stand under the answer. The student can open them, compare, and say no.",
  },
] as const;

export type AnswerStepId = (typeof answerSteps)[number]["id"];
