import type { ReactNode } from "react";

/** One small drawing per principle, so each row can be told apart before
 * it is read. Decorative: the name always stands beside it. */
const icons: Record<string, ReactNode> = {
  // A page with one marked line.
  "Source-anchored": (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M9 9h4M9 17h6" />
      <path d="M9 13h6" strokeWidth="3.4" />
    </>
  ),
  // Three lines that get shorter.
  "Structurally minimal": <path d="M4 7h16M4 12h10M4 17h5" />,
  // A place inside a clear border.
  "Scope-stated": (
    <>
      <circle cx="12" cy="12" r="9" strokeDasharray="3.2 3" />
      <circle cx="12" cy="12" r="2.4" fill="currentColor" />
    </>
  ),
  // A lens with a tick.
  "Verification-supporting": (
    <>
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="M15.8 15.8 21 21M7.6 10.7l2 2 3.8-4" />
    </>
  ),
  // A stop sign.
  "Hallucination-conservative": (
    <>
      <path d="M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3z" />
      <path d="M8 12h8" />
    </>
  ),
  // A person.
  "Vulnerability-aware": (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21c.6-4.6 3.500-7 7.500-7s6.900 2.400 7.500 7" />
    </>
  ),
  // Through the door.
  "Action-closing": <path d="M13 3h7v18h-7M3 12h11M10 7.500 14.500 12 10 16.500" />,
};

export function PrincipleIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {icons[name]}
    </svg>
  );
}

/** The part of the trust line each group is about: the climb, the level
 * stretch, and the fall. */
const strokes = ["M2 17C9 17 13 13 26 3", "M2 8C8 8 9 6 14 6s6 2 12 2", "M2 4h13l3 13h8"];

export function GroupLine({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 28 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-7 shrink-0">
      <path d={strokes[index]} />
    </svg>
  );
}
