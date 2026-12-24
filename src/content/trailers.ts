/**
 * Project trailers: short films cut from each project's real screens,
 * one per case study, played at the top of the case as a hook for anyone
 * who won't read further. Every screen in them is a real project screen,
 * and every line of on-screen text is condensed from that case study.
 *
 * Each film has a 16:9 version with titles (the case hero, in
 * public/trailers/) and a 4:3 version without any text (the project
 * card, public/loops/<file>-card.mp4). `script` is the on-screen text in
 * order, so it can be read by people who can't watch the film.
 */

export interface Trailer {
  src: string;
  poster: string;
  width: number;
  height: number;
  alt: string;
  script: string[];
}

const trailer = (file: string, alt: string, script: string[]): Trailer => ({
  src: `/trailers/${file}.mp4`,
  poster: `/trailers/${file}.webp`,
  width: 1600,
  height: 900,
  alt,
  script,
});

export const trailers: Record<string, Trailer> = {
  "convay-mobile-app-revamp": trailer(
    "convay-mobile-app-revamp",
    "Trailer for the Convay mobile app revamp, made from the shipped 2023–24 home screen and the real screens of the 2026 redesign.",
    [
      "Convay Mobile App Revamp. 2023–24, shipped. 2026, redesigned.",
      "01, Today: one clear next action. What is next, and how to join it. Clashes flagged before you join.",
      "02, Getting in: no account. No wall. Just join.",
      "03, Live captions: English in, Bangla out.",
      "04, Honest AI: AI that says it is AI.",
      "05, System: one system. Light and Dark. Every colour is a token. Nothing redrawn.",
      "Convay Mobile App Revamp. Shipped in 2023–24. Redesigned as a concept in 2026.",
    ],
  ),
  "convay-ai-for-physical-meetings": trailer(
    "convay-ai-for-physical-meetings",
    "Trailer for the Convay AI for Physical Meetings redesign, made from the concept's real screens and the shipped 2023-24 panel.",
    [
      "Convay AI for Physical Meetings. 2023–24, shipped. 2026, redesigned.",
      "01, In the room: two languages, one transcript. Bangla lines get an English translation underneath.",
      "02, Mark this moment: press M. It lands in the notes.",
      "03, Convay AI: every note links to the second it came from.",
      "04, Web and mobile: the room screen, and your pocket.",
      "05, System: Light first. Dark when you want it.",
      "Convay AI for Physical Meetings. Shipped in 2023–24. Redesigned as a concept in 2026.",
    ],
  ),
  "convay-design-system": trailer(
    "convay-design-system",
    "Trailer for the Convay design system, made from the real variables, roles and styles in its Figma file.",
    [
      "Convay Design System. Built at Synesis IT in 2023–24.",
      "01, Global: 76 variables. Each one Light and Dark.",
      "02, Roles: designers pick a role, never a hex.",
      "03, States: every state traces back to one colour.",
      "04, Scales: every size is a named step.",
      "05, Type: one type scale, web and mobile.",
      "Convay Design System. 76 global variables, 118 colour roles, in use since 2024.",
    ],
  ),
  fitvibe: trailer("fitvibe", "Trailer for FitVibe, made from the app's real screens and process work.", [
    "My first client app. And my first usability study.",
    "01, The app: workout and diet planners, progress tracking and a shop.",
    "02, Process: survey, personas, journey map, sketches, then wireframes.",
    "03, Tested: tested with 12 participants. A SUS of 63.3 showed what to fix.",
  ]),
  "travelmate-ai": trailer("travelmate-ai", "Trailer for TravelMate, made from the redesign's real screens and its mascot, Tuki.", [
    "Most travel apps reward planning. TravelMate rewards going.",
    "01, Suggest: Tuki suggests something good nearby, and says why.",
    "02, Collect: real places earn ink stamps. The city fills in.",
    "03, Trust: when Tuki gets it wrong, it says so, and learns.",
    "04, System: seventeen screens. One system, in Light and Dark.",
    "TravelMate. Turn a trip into something you collect.",
  ]),
  peri: trailer("peri", "Trailer for Peri: a 3D render of the glasses, then the concept's real screens seen through the right lens, over free stock footage.", [
    "Peri. A screen you wear should let you see. The glasses turn, and the display in the right lens lights up.",
    "The glasses turn around and rise to your eyes, as if you put them on. The world appears through the right lens.",
    "01, Walk: the world moves, the display stays. You stop. It opens.",
    "02, Translate: a barista sets your coffee down and smiles. Here you go! Anything else? Read English, answer in Finnish.",
    "03, Ask: only what the camera sees.",
    "04, Never secret: recording always lights up. What others see: the light is on. Always.",
    "Peri. The real world comes first.",
  ]),
  lumi: trailer("lumi", "Trailer for Lumi, made from the real screens of both prototypes and the study's main finding.", [
    "“It often feels like you're just left here... you are kind of lost.” A student, about arriving in Finland.",
    "15 students used my first Lumi. Trust grew slowly, with a real price range, a working link to TOAS and a clear summary.",
    "Then it named a housing office that does not exist. Trust broke in one moment. Illustrative: the events happened, the heights are not measured.",
    "So I rebuilt it around one rule. No proof, no claim.",
    "35 official pages, read again every night. Every fact shows its proof. And you can check it yourself.",
    "Lumi. Built to be checked. A research prototype, built from my master's thesis. lumi.aseer.design",
  ]),
  "cultural-festival-platform": trailer(
    "arenewberg",
    "Trailer for aRENEWberg, made from the prototype's real screens.",
    [
      "Arenberg isn't short on history. It's short on reasons to show up.",
      "01, The night: six activities, one app, from arrival to the end of the night.",
      "02, Silent by design: headphones instead of speakers, so the neighbours stay undisturbed.",
      "03, The hunt: seven clues across the site, each ending in a shareable photo.",
    ],
  ),
};
