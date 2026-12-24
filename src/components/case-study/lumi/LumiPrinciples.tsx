"use client";

import { useId, useState } from "react";
import { principlePairs, type PrinciplePair } from "@/content/lumi";
import { cn } from "@/lib/utils";
import { PhoneFrame } from "./LumiFigures";
import { GroupLine, PrincipleIcon } from "./PrincipleIcon";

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
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)] md:gap-8 lg:gap-12">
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
                "flex min-h-11 shrink-0 items-center gap-2 rounded-full border pr-4 pl-3 text-sm font-medium",
                index === active
                  ? "border-[var(--color-signal-ink)] bg-[var(--color-signal)] text-[var(--color-signal-ink)]"
                  : "border-[var(--color-border-strong)]",
              )}
            >
              <PrincipleIcon name={item.label} className="h-5 w-5" />
              {item.plain}
            </button>
          ))}
        </div>
      </div>

      <div className="hidden md:block">
        {groups.map((group, groupIndex) => (
          <div key={group} className="mt-9 first:mt-0">
            <h3 className="flex items-center gap-3 text-sm font-medium text-[var(--color-text-muted)]">
              <GroupLine index={groupIndex} />
              {group}
            </h3>
            <ul className="mt-3 space-y-1.5">
              {principlePairs.map((item, index) =>
                item.group === group ? (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-pressed={index === active}
                      aria-controls={`${id}-screens`}
                      onClick={() => setActive(index)}
                      className={cn(
                        "flex w-full items-center gap-3.5 rounded-[var(--radius-lg)] p-2 text-left transition-colors duration-[var(--duration-fast)]",
                        index === active
                          ? "bg-[var(--color-signal)] text-[var(--color-signal-ink)]"
                          : "bg-[var(--color-surface)] hover:bg-[var(--color-bg-subtle)]",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)]",
                          index === active ? "bg-[var(--color-signal-ink)] text-[var(--color-signal)]" : "bg-[var(--color-bg-subtle)]",
                        )}
                      >
                        <PrincipleIcon name={item.label} className="h-6 w-6" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[1.0625rem] leading-tight font-semibold">{item.plain}</span>
                        <span className={cn("mt-0.5 block text-[0.8125rem] leading-tight", index !== active && "text-[var(--color-text-muted)]")}>
                          {item.label}
                        </span>
                      </span>
                    </button>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        ))}
      </div>

      <div className="min-w-0">
        <div className="mb-6 border-b border-[var(--color-border)] pb-5 md:min-h-[8.5rem]">
          <p className="font-[family-name:var(--font-display)] text-[length:var(--text-h2)] leading-tight">{pair.plain}</p>
          <p className="mt-2 leading-relaxed text-[var(--color-text-muted)]">
            <span className="font-medium text-[var(--color-text)]">{pair.label}.</span> {pair.detail}
          </p>
        </div>
      <div
        id={`${id}-screens`}
        role="region"
        aria-label={`${pair.label}, in Lumi 1.0 and Lumi 2.0`}
        aria-live="polite"
        tabIndex={0}
        className="swipe-row -mx-4 px-4 pb-10 sm:mx-0 sm:grid sm:grid-cols-2 sm:content-start sm:gap-x-8 sm:px-0"
      >
        <Side name="Lumi 1.0, studied" side={pair.before} key={`${active}-1`} />
        <Side name="Lumi 2.0, built after the study" side={pair.after} key={`${active}-2`} />
      </div>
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
