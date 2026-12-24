"use client";

import { useId, useState } from "react";
import { principlePairs, type PrinciplePair } from "@/content/lumi";
import { cn } from "@/lib/utils";
import { PhoneFrame } from "./LumiFigures";

const groups = [...new Set(principlePairs.map((pair) => pair.group))];

/**
 * The seven principles, each with the version participants used beside
 * the version built from what they showed. One principle is always open,
 * so the figure never starts empty.
 */
export function LumiPrinciples() {
  const [active, setActive] = useState(0);
  const id = useId();
  const pair = principlePairs[active]!;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-10 lg:gap-14">
      {/* Phones: one row to swipe through, right above the screens. */}
      <div className="md:hidden">
        <div role="group" aria-label="Design principles" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6">
          {principlePairs.map((item, index) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={index === active}
              aria-controls={`${id}-screens`}
              onClick={(event) => {
                setActive(index);
                event.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
              }}
              className={cn(
                "min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium",
                index === active
                  ? "border-[var(--color-signal-ink)] bg-[var(--color-signal)] text-[var(--color-signal-ink)]"
                  : "border-[var(--color-border-strong)]",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="mt-3 min-h-12 leading-relaxed">{pair.detail}</p>
      </div>

      <div className="hidden md:block">
        {groups.map((group) => (
          <div key={group} className="mt-6 first:mt-0">
            <h3 className="font-[family-name:var(--font-display)] text-lg">{group}</h3>
            <ul className="mt-2 border-t border-[var(--color-border)]">
              {principlePairs.map((item, index) =>
                item.group === group ? (
                  <li key={item.label} className="border-b border-[var(--color-border)]">
                    <button
                      type="button"
                      aria-pressed={index === active}
                      aria-controls={`${id}-screens`}
                      onClick={() => setActive(index)}
                      className="group flex min-h-11 w-full items-center py-2 text-left"
                    >
                      <span
                        className={cn(
                          "transition-colors duration-[var(--duration-fast)]",
                          index === active
                            ? "bg-[var(--color-signal)] px-1.5 font-medium text-[var(--color-signal-ink)]"
                            : "text-[var(--color-text)] group-hover:underline group-hover:underline-offset-4",
                        )}
                      >
                        {item.label}
                      </span>
                    </button>
                    {index === active && (
                      <p className="pb-3 text-sm leading-relaxed text-[var(--color-text-muted)]">{item.detail}</p>
                    )}
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        ))}
      </div>

      <div
        id={`${id}-screens`}
        role="region"
        aria-label={`${pair.label}, in Lumi 1.0 and Lumi 2.0`}
        aria-live="polite"
        tabIndex={0}
        className="swipe-row -mx-4 px-4 pb-10 sm:mx-0 sm:grid sm:grid-cols-2 sm:content-start sm:gap-x-10 sm:px-0"
      >
        <Side name="Lumi 1.0, studied" side={pair.before} key={`${active}-1`} />
        <Side name="Lumi 2.0, built after the study" side={pair.after} key={`${active}-2`} />
      </div>
    </div>
  );
}

function Side({ name, side }: { name: string; side: PrinciplePair["before"] }) {
  return (
    <div className="lumi-side flex min-w-0 flex-col">
      <p className="text-sm font-medium">{name}</p>
      <p className="mt-1 min-h-[4.5rem] text-sm leading-relaxed text-[var(--color-text-muted)]">{side.line}</p>
      <div className="mt-3 px-2">
        {"image" in side ? (
          <PhoneFrame image={side.image} sizes="(min-width: 640px) 256px, 260px" className="max-w-[16rem]" />
        ) : (
          <div className="flex aspect-[780/1688] w-full max-w-[16rem] flex-col items-center justify-center rounded-[2rem] border border-dashed border-[var(--color-border-strong)] p-5 text-center">
            <p className="font-[family-name:var(--font-display)] text-3xl leading-tight">{side.words}</p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">{side.note}</p>
          </div>
        )}
      </div>
    </div>
  );
}
