"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useAmbientMotion } from "@/lib/motion-preference";
import type { Companion } from "@/content/chapters";
import { RailLantern } from "./lumi/LumiLantern";
import { Tuki } from "./Tuki";

export interface Chapter {
  id: string;
  n: number;
  title: string;
  /** The chapter sits on the night ground (see CaseStudyBody). */
  night?: boolean;
}

interface ChapterNavProps {
  chapters: Chapter[];
  /** The element whose scroll progress the bar shows (the case body). */
  containerId: string;
  /** A character that rides along with the reader: it marks the current
   * chapter on the rail like a "you are here" stop on a transit line, and
   * rides the progress bar on small screens. TravelMate's Tuki flies from
   * stop to stop. Lumi's lantern gains snow with every chapter, and its
   * light goes on in the night chapter, where Lumi is rebuilt. */
  companion?: Companion;
}

/** Tuki hops whenever the chapter changes, flapping while he moves.
 * With motion paused or reduced, he simply moves to the new stop. */
const HOP = { duration: 0.56, times: [0, 0.42, 1], ease: "easeOut" as const };

function useActiveChapter(chapters: Chapter[]) {
  const [active, setActive] = useState(chapters[0]?.id ?? "");
  useEffect(() => {
    const elements = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive(visible[0]!.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [chapters]);
  return active;
}

function useProgress(containerId: string) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;
    let frame = 0;
    function update() {
      frame = 0;
      const rect = container!.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.5;
      const passed = -rect.top + window.innerHeight * 0.35;
      setProgress(Math.min(1, Math.max(0, total > 0 ? passed / total : 0)));
    }
    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [containerId]);
  return progress;
}

/**
 * Where am I in this case study? (Phase 3.)
 *
 * On wide screens: a chapter rail beside the reading column, with the
 * current chapter marked and a progress line. On smaller screens, where
 * a rail would squeeze the text, a slim bar sticks under the navigation
 * instead, showing the current chapter and progress, and opens the full
 * chapter list on tap. Either way the reader always knows where they
 * are and can jump anywhere.
 */
export function ChapterNav({ chapters, containerId, companion }: ChapterNavProps) {
  const active = useActiveChapter(chapters);
  const progress = useProgress(containerId);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const current = chapters.find((chapter) => chapter.id === active) ?? chapters[0];
  const motionOn = useAmbientMotion();
  const [flapping, setFlapping] = useState(false);
  const hop = motionOn
    ? {
        animate: { y: [0, -10, 0] },
        transition: HOP,
        onAnimationStart: () => setFlapping(true),
        onAnimationComplete: () => setFlapping(false),
      }
    : {};
  const nightRef = useRef<HTMLDivElement>(null);
  const nightId = chapters.find((chapter) => chapter.night)?.id;
  const lightAt = chapters.find((chapter) => chapter.night)?.n ?? chapters.length;
  const railItems = useRef<Record<string, HTMLLIElement | null>>({});
  const [stopY, setStopY] = useState<number | null>(null);

  // Where the current chapter sits on the rail, for Tuki's stop.
  useLayoutEffect(() => {
    if (!companion) return;
    function measure() {
      const item = railItems.current[active];
      if (item && item.offsetParent) setStopY(item.offsetTop + item.offsetHeight / 2);
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, companion]);

  // On the night chapter the rail has to be light on dark. A second copy
  // of it, in the night palette, lies exactly on top and is cut to the
  // part of the rail that the chapter is behind right now.
  useEffect(() => {
    const band = nightId ? document.getElementById(nightId) : null;
    if (!band) return;
    let frame = 0;
    function cut() {
      frame = 0;
      const copy = nightRef.current;
      if (!copy) return;
      const rail = copy.getBoundingClientRect();
      const night = band!.getBoundingClientRect();
      const top = Math.min(rail.height, Math.max(0, night.top - rail.top));
      const bottom = Math.min(rail.height, Math.max(0, rail.bottom - night.bottom));
      copy.style.clipPath = `inset(${top}px -2rem ${bottom}px -2rem)`;
      // Fully inside the chapter there is nothing to cut: the rail itself
      // takes the night palette, and the copy steps aside.
      const inside = top === 0 && bottom === 0;
      const whole = copy.parentElement!;
      if (inside) whole.dataset.tone = "dark";
      else delete whole.dataset.tone;
      whole.style.backgroundColor = inside ? "var(--color-bg)" : "";
      copy.style.visibility = inside || top + bottom >= rail.height ? "hidden" : "visible";
    }
    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(cut);
    }
    cut();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [nightId]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onPointerDown(event: PointerEvent) {
      if (!barRef.current?.contains(event.target as Node)) setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  if (chapters.length < 2 || !current) return null;

  const rider = (size: number) =>
    companion === "lantern" ? (
      <RailLantern size={size} stage={current.n >= lightAt ? 5 : Math.min(5, current.n)} lit={current.n >= lightAt} drop={motionOn} />
    ) : (
      <Tuki size={size} flapping={flapping} />
    );

  const label = (
    <p className="font-[family-name:var(--font-mono)] text-[0.6875rem] tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
      Chapters
    </p>
  );
  const track = (
    <>
      <span aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-px bg-[var(--color-border)]" />
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 w-px origin-top bg-[var(--color-text)]"
        style={{ height: "100%", transform: `scaleY(${progress})` }}
      />
    </>
  );

  const list = (onPick?: () => void, rail = false) => (
    <ol className="space-y-1">
      {chapters.map((chapter) => {
        const isActive = chapter.id === active;
        return (
          <li
            key={chapter.id}
            ref={
              rail
                ? (element) => {
                    railItems.current[chapter.id] = element;
                  }
                : undefined
            }
          >
            <a
              href={`#${chapter.id}`}
              onClick={onPick}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "group flex gap-3 rounded-[var(--radius-md)] py-1.5 pr-2 text-sm leading-snug transition-colors duration-[var(--duration-fast)]",
                isActive ? "text-[var(--color-text)]" : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]",
              )}
            >
              <span className="w-5 shrink-0 pt-px font-[family-name:var(--font-mono)] text-[0.6875rem] tabular-nums">
                {String(chapter.n).padStart(2, "0")}
              </span>
              <span className={cn(isActive && "font-medium")}>{chapter.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Wide screens: the rail. */}
      <nav aria-label="Chapters" className={cn("hidden lg:block print:hidden", nightId && "relative z-10")}>
        <div className="sticky top-24">
          {label}
          {nightId && (
            <div
              ref={nightRef}
              aria-hidden="true"
              data-tone="dark"
              className="pointer-events-none invisible absolute inset-0 z-10 text-[var(--color-text)]"
            >
              {label}
              <div className="relative mt-4 pl-4">
                {track}
                <ol className="space-y-1">
                  {chapters.map((chapter) => (
                    <li key={chapter.id}>
                      <span
                        className={cn(
                          "flex gap-3 py-1.5 pr-2 text-sm leading-snug",
                          chapter.id === active ? "text-[var(--color-text)]" : "text-[var(--color-text-muted)]",
                        )}
                      >
                        <span className="w-5 shrink-0 pt-px font-[family-name:var(--font-mono)] text-[0.6875rem] tabular-nums">
                          {String(chapter.n).padStart(2, "0")}
                        </span>
                        <span className={cn(chapter.id === active && "font-medium")}>{chapter.title}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
          <div className="relative mt-4 pl-4">
            {track}
            {list(undefined, true)}
            {companion && stopY !== null && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 z-20"
                style={{ x: companion === "lantern" ? -23 : -14 }}
                initial={false}
                animate={{ y: stopY - (companion === "lantern" ? 18 : 16) }}
                transition={motionOn ? { duration: 0.56, ease: [0.33, 1, 0.68, 1] } : { duration: 0 }}
              >
                <motion.div key={active} {...hop}>
                  {rider(companion === "lantern" ? 32 : 28)}
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </nav>

      {/* Smaller screens: the slim bar. */}
      <div ref={barRef} className="sticky top-[3.85rem] z-30 -mx-4 mb-8 sm:-mx-6 lg:hidden print:hidden">
        <div className="border-y border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="chapter-list"
            onClick={() => setOpen((value) => !value)}
            className={cn(
              "flex w-full items-center justify-between gap-3 px-4 pt-3 text-left sm:px-6",
              companion ? "pb-5" : "pb-3",
            )}
          >
            <span className="flex min-w-0 items-baseline gap-3">
              <span className="shrink-0 font-[family-name:var(--font-mono)] text-[0.6875rem] tabular-nums text-[var(--color-text-muted)]">
                {String(current.n).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
              </span>
              <span className="truncate text-sm font-medium">{current.title}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 font-[family-name:var(--font-mono)] text-[0.6875rem] tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
              Chapters
              <svg viewBox="0 0 16 16" aria-hidden="true" className={cn("h-3 w-3 transition-transform", open && "rotate-180")}>
                <path fill="currentColor" d="M3.3 5.8 8 10.4l4.7-4.6 1 1L8 12.4 2.3 6.8z" />
              </svg>
            </span>
          </button>
          <span aria-hidden="true" className="relative block">
            <span className="block h-0.5 origin-left bg-[var(--color-text)]" style={{ transform: `scaleX(${progress})` }} />
            {companion && (
              <span
                className="pointer-events-none absolute bottom-0.5"
                style={{ left: `calc(${progress} * (100% - ${companion === "lantern" ? 30 : 20}px))` }}
              >
                <motion.span key={active} className="block" {...hop}>
                  {rider(companion === "lantern" ? 24 : 20)}
                </motion.span>
              </span>
            )}
          </span>
          {open && (
            <div id="chapter-list" className="border-t border-[var(--color-border)] px-4 py-3 sm:px-6">
              {list(() => setOpen(false))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
