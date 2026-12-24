import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Lumi's lantern: a lumilyhty, the Finnish pile of snowballs with a light
 * inside, drawn from the same shapes as the one in Lumi 2.0. In Lumi the
 * light means one thing: an official source was found. Here it follows
 * the case study. Every chapter adds snow, and the light goes on in the
 * chapter where Lumi is rebuilt.
 *
 * Decorative wherever it appears, so it is hidden from assistive
 * technology.
 */

/** Snowballs in the order the reader earns them, [cx, cy, r]. */
const LAYERS: [number, number, number][][] = [
  [[-60, -21, 20], [60, -21, 20], [-27, -15, 14], [27, -15, 14]],
  [[0, -68, 35]],
  [[-46, -58, 16], [46, -58, 16]],
  [[-22, -106, 15], [22, -106, 15]],
  [[0, -129, 13]],
];

export function RailLantern({
  size,
  stage,
  lit,
  drop,
}: {
  size: number;
  /** How many layers of snow are in place, 1 to 5. */
  stage: number;
  lit: boolean;
  /** Let the newest layer fall into place. */
  drop: boolean;
}) {
  const shown = LAYERS.slice(0, Math.max(1, Math.min(stage, LAYERS.length)));
  return (
    <svg
      width={size}
      height={size}
      viewBox="-80 -148 160 150"
      aria-hidden="true"
      focusable="false"
      data-lit={lit ? "true" : undefined}
      className="lumi-lantern overflow-visible"
    >
      <circle className="lumi-glow" cx="0" cy="-58" r="112" fill="#ffc46b" />
      <path className="lumi-flame" d="M-56-6L-13-128H13L56-6Z" />
      <path className="lumi-door" d="M-15-3V-12a15 15 0 0 1 30 0V-3Z" />
      {shown.map((layer, index) => {
        const newest = drop && !lit && index === shown.length - 1;
        return (
          <motion.g
            key={index}
            initial={newest ? { y: -46, opacity: 0 } : false}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 520, damping: 24, delay: newest ? 0.3 : 0 }}
          >
            {layer.map(([cx, cy, r]) => (
              <circle key={`${cx} ${cy}`} className="lumi-ball" cx={cx} cy={cy} r={r} />
            ))}
            {index === 1 &&
              (lit ? (
                <g fill="#111c33">
                  <ellipse cx="-13" cy="-69" rx="7" ry="9.5" />
                  <ellipse cx="13" cy="-69" rx="7" ry="9.5" />
                </g>
              ) : (
                <path d="M-20-67q7 6 14 0M6-67q7 6 14 0" stroke="#3f4f6c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              ))}
          </motion.g>
        );
      })}
    </svg>
  );
}

const BALLS: [number, number, number][] = [
  [0, -129, 14.5], [-19, -105, 17], [19, -104, 17.5], [-46, -54, 20], [46, -55, 19.5],
  [-55, -20, 21], [55, -20, 20.5], [-31, -15, 16.5], [31, -15, 16.5],
];
const round = (value: number) => Number(value.toFixed(1));

/** The large lantern. Each snowball has a shade, a warm rim on the side
 * of the flame, and light from above. */
export function BigLantern({ lit, className }: { lit: boolean; className?: string }) {
  return (
    <svg
      viewBox="-78 -145 156 146"
      aria-hidden="true"
      focusable="false"
      data-lit={lit ? "true" : undefined}
      className={cn("lumi-big overflow-visible", className)}
    >
      <g className="lumi-big-light">
        <path d="M-54-8Q-54-66-22-120H22Q54-66 54-8Z" fill="#ffb13d" />
        <path d="M-19 0V-22a19 19 0 0 1 38 0V0Z" fill="#ffdc94" />
      </g>
      <g className="lumi-big-snow">
        {BALLS.map(([cx, cy, r]) => {
          const far = Math.hypot(cx, cy + 30) || 1;
          const u = cx / far;
          const v = (cy + 30) / far;
          return (
            <g key={`${cx} ${cy}`}>
              <circle cx={cx} cy={cy} r={r} fill="#c3d0e6" />
              <circle className="lumi-rim" cx={round(cx - u * r * 0.05)} cy={round(cy - v * r * 0.05)} r={round(r * 0.95)} fill="#ffcb80" />
              <circle cx={round(cx + u * r * 0.09)} cy={round(cy + v * r * 0.09 - r * 0.03)} r={round(r * 0.88)} fill="#edf2fa" />
              <circle cx={round(cx + u * r * 0.1 - r * 0.16)} cy={round(cy - r * 0.24)} r={round(r * 0.62)} fill="#fff" />
            </g>
          );
        })}
        <circle cx="0" cy="-68" r="36" fill="#c3d0e6" />
        <circle cx="-0.5" cy="-70" r="33.5" fill="#edf2fa" />
        <circle cx="-4" cy="-75" r="26" fill="#fff" />
      </g>
      <g className="lumi-big-light">
        <path d="M0-26c7 9 9 13 9 17a9 9 0 0 1-18 0c0-4 2-8 9-17Z" fill="#ff8a1e" />
        <path d="M0-16c4 5 5 8 5 10a5 5 0 0 1-10 0c0-2 1-5 5-10Z" fill="#fff4d6" />
      </g>
      {lit ? (
        <g fill="#111c33">
          <ellipse cx="-12" cy="-69" rx="5.4" ry="7.4" />
          <ellipse cx="12" cy="-69" rx="5.4" ry="7.4" />
          <g fill="#fff">
            <circle cx="-10.4" cy="-72" r="1.8" />
            <circle cx="13.6" cy="-72" r="1.8" />
          </g>
        </g>
      ) : (
        <path d="M-18-67q6 5 12 0M6-67q6 5 12 0" stroke="#111c33" strokeWidth="3" strokeLinecap="round" fill="none" />
      )}
    </svg>
  );
}
