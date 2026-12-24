import Image from "next/image";
import type { ScreenImage } from "@/content/types";
import { cn } from "@/lib/utils";

/** A plain phone around a real screen. */
export function PhoneFrame({ image, sizes, className }: { image: ScreenImage; sizes: string; className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[2rem] bg-[#0b0d12] shadow-[0_0_0_7px_#14140f,0_0_0_8px_#6e6a60,0_30px_60px_-24px_rgb(18_18_16/0.55)]",
        className,
      )}
    >
      <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes={sizes} quality={90} className="block h-auto w-full" />
    </div>
  );
}

/** A plain laptop around a real screen. */
export function LaptopFrame({ image, sizes, className }: { image: ScreenImage; sizes: string; className?: string }) {
  return (
    <div className={cn("px-[3.5%]", className)}>
      <div className="rounded-t-[clamp(0.5rem,1.4vw,1rem)] border border-b-0 border-[#6e6a60] bg-[#14140f] p-[1.3%] pb-[1.6%] shadow-[0_40px_80px_-40px_rgb(18_18_16/0.7)]">
        <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes={sizes} quality={90} className="block h-auto w-full rounded-[3px]" />
      </div>
      <div aria-hidden="true" className="-mx-[3.8%] h-2.5 rounded-t-[2px] rounded-b-xl bg-gradient-to-b from-[#8a8578] via-[#4a473f] to-[#2b2a25] sm:h-3.5" />
    </div>
  );
}

/** Lumi 1.0 as most participants met it: on a computer. */
export function LumiFirstVersion() {
  return (
    <LaptopFrame
      className="max-w-[46rem]"
      sizes="(min-width: 1024px) 690px, 88vw"
      image={{
        src: "/lumi/v1-desktop.webp",
        width: 2048,
        height: 1280,
        alt: "The home page of Lumi 1.0 on a computer: a smiling blue and green face, a short greeting, and topics such as student housing, healthcare and residence permits.",
      }}
    />
  );
}

/** Three close-ups from one real conversation, one for each part of the
 * design logic named in the text above. */
const closeUps = [
  {
    label: "Named directly",
    line: "Real institutions, with facts a student can compare.",
    image: { src: "/lumi/close-name.webp", width: 1342, height: 348, alt: "A card for TOAS, Tampere Student Housing Foundation: shared apartments and studios, rent typically 250 to 550 euros per month, applications submitted online." },
  },
  {
    label: "Linked out",
    line: "One step to the official site.",
    image: { src: "/lumi/close-link.webp", width: 1342, height: 204, alt: "A link card: TOAS Student Housing, visit the official TOAS website to browse available apartments and submit your application." },
  },
  {
    label: "Easy to scan",
    line: "A short summary instead of long paragraphs.",
    image: { src: "/lumi/close-summary.webp", width: 1342, height: 472, alt: "A key points card with five short points about student housing in Finland." },
  },
];

export function LumiCloseUps() {
  return (
    <ol className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
      {closeUps.map((item) => (
        <li key={item.label} className="grid items-center gap-4 py-6 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
          <div>
            <p className="font-medium">{item.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-muted)]">{item.line}</p>
          </div>
          <Image src={item.image.src} width={item.image.width} height={item.image.height} alt={item.image.alt} sizes="(min-width: 1024px) 640px, 92vw" quality={90} className="h-auto w-full rounded-[var(--radius-md)]" />
        </li>
      ))}
    </ol>
  );
}

/** Lumi 2.0 on a computer and on a phone. */
export function LumiDevices() {
  return (
    <div className="relative pb-[6%] pl-[9%]">
      <LaptopFrame
        sizes="(min-width: 1024px) 760px, 84vw"
        image={{
          src: "/lumi/v2-desktop.webp",
          width: 2048,
          height: 1280,
          alt: "Lumi 2.0 on a computer. A panel called Check it yourself shows Lumi's answer, one or two months before you arrive, above the official TOAS sentence in a beam of light, and asks: do they say the same thing?",
        }}
      />
      <PhoneFrame
        className="absolute bottom-0 left-1 w-[27%] rounded-[clamp(0.75rem,3.2vw,2rem)] shadow-[0_0_0_clamp(3px,0.6vw,7px)_#14140f,0_0_0_clamp(4px,0.7vw,8px)_#6e6a60,0_30px_60px_-16px_rgb(0_0_0/0.8)]"
        sizes="(min-width: 1024px) 240px, 26vw"
        image={{
          src: "/lumi/v2-top-dark.webp",
          width: 780,
          height: 1688,
          alt: "Lumi 2.0 on a phone in dark mode. TOAS gives two different amounts, 23 and 45 euros a month, and Lumi shows both.",
        }}
      />
    </div>
  );
}

const early = [
  {
    kept: false,
    title: "A town to explore",
    line: "Easy to remember, but it left the conversation and the study behind.",
    image: { src: "/lumi/early-town.webp", width: 780, height: 1688, alt: "An early design: a snowy town at night with a hospital, a university, a student home and a bank to choose from." },
  },
  {
    kept: false,
    title: "A walk in six steps",
    line: "Too much on one screen. It began to feel like a game, and the picture competed with the answer.",
    image: { src: "/lumi/early-walk.webp", width: 585, height: 1266, alt: "An early design: a small figure and the lantern walk along six dots to a house, above the answer about a 300 euro deposit." },
  },
  {
    kept: true,
    title: "One answer, one proof",
    line: "What stayed: a question, a short answer, the official sentence, and a next step.",
    image: { src: "/lumi/v2-when.webp", width: 780, height: 1688, alt: "The final design: a question, a short answer, and the TOAS sentence with the key words marked." },
  },
];

/** Two early directions and the one that stayed. */
export function LumiDirections() {
  return (
    <ol tabIndex={0} aria-label="Two early designs and the one that stayed" className="swipe-row -mx-4 px-4 pt-2 pb-6 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-x-8 sm:px-0">
      {early.map((item) => (
        <li key={item.title} className="flex flex-col">
          <PhoneFrame image={item.image} sizes="(min-width: 640px) 240px, 70vw" className="mx-2 max-w-[15rem]" />
          <p className="mt-6 font-medium">
            {item.kept ? <mark className="bg-[var(--color-signal)] px-1 text-[var(--color-signal-ink)]">{item.title}</mark> : item.title}
          </p>
          <p className="mt-1.5 max-w-[17rem] text-sm leading-relaxed text-[var(--color-text-muted)]">
            <span className="text-[var(--color-text)]">{item.kept ? "Kept. " : "Let go. "}</span>
            {item.line}
          </p>
        </li>
      ))}
    </ol>
  );
}
