"use client";

import { useEffect, useRef, useState } from "react";
import { useAmbientMotion } from "@/lib/motion-preference";
import { BigLantern } from "./LumiLantern";

/**
 * The turn of the story: the one rule Lumi 2.0 is built on, and the
 * lantern that lights up when the reader arrives. It happens once. With
 * motion off, the light is simply on.
 */
export function LumiRule() {
  const ref = useRef<HTMLDivElement>(null);
  const motionOn = useAmbientMotion();
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setArrived(true);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const lit = arrived || !motionOn;

  return (
    <div ref={ref} data-lit={lit ? "true" : undefined} className="lumi-rule relative mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-10 md:mt-10">
      <p className="relative font-[family-name:var(--font-display)] text-[clamp(3.25rem,1.6rem+6.6vw,7rem)] leading-[0.98] font-[420] tracking-[-0.03em]">
        No proof,
        <br />
        no claim.
      </p>
      <BigLantern lit={lit} className="relative mx-auto h-auto w-40 shrink-0 sm:mx-0 sm:w-52 lg:mr-8 lg:w-60" />
    </div>
  );
}
