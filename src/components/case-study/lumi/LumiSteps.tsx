"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { answerSteps, type AnswerStepId } from "@/content/lumi";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

/** Follow one question through Lumi 2.0. Opens on the check, because it
 * is the step that makes the difference. */
export function LumiSteps() {
  const [active, setActive] = useState(3);
  const id = useId();
  const step = answerSteps[active]!;
  const next = answerSteps[(active + 1) % answerSteps.length]!;

  return (
    <div>
      <ol className="grid grid-cols-3 gap-y-3 sm:grid-cols-6">
        {answerSteps.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={index === active}
              aria-controls={`${id}-panel`}
              onClick={() => setActive(index)}
              className="group relative block min-h-14 w-full pt-4 pr-2 text-left"
            >
              <span
                aria-hidden="true"
                className={cn("absolute inset-x-0 top-0 h-0.5", index <= active ? "bg-[var(--color-text)]" : "bg-[var(--color-border-strong)]")}
              />
              {index === active && (
                <span aria-hidden="true" className="absolute -top-[7px] left-0 h-4 w-4 rounded-full border-[3px] border-[var(--color-bg)] bg-[var(--color-signal)] outline-2 outline-[var(--color-signal)]" />
              )}
              <span className="block font-[family-name:var(--font-mono)] text-[0.6875rem] text-[var(--color-text-muted)]">{index + 1}</span>
              <span className={cn("mt-1 block text-sm", index === active ? "font-semibold" : "text-[var(--color-text-muted)] group-hover:text-[var(--color-text)]")}>
                {item.name}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div id={`${id}-panel`} aria-live="polite" className="mt-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-8">
        <div key={step.id} className="lumi-side grid gap-x-12 gap-y-6 md:min-h-[17rem] md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
          <div className="flex flex-col items-start">
            <h4 className="font-[family-name:var(--font-display)] text-2xl leading-tight">{step.title}</h4>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-[0.9375rem]">{step.text}</p>
          </div>
          <div className="flex flex-col justify-center">
            <Picture id={step.id} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setActive((active + 1) % answerSteps.length)}
          className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium"
        >
          <span className="link-ink">{active === answerSteps.length - 1 ? `Start again: ${next.name}` : `Next: ${next.name}`}</span>
          <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-[var(--duration-base)] group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
}

const label = "text-sm text-[var(--color-text-muted)]";
const line = "mt-1.5 text-lg leading-snug sm:text-xl";

function Picture({ id }: { id: AnswerStepId }) {
  switch (id) {
    case "ask":
      return (
        <p className="self-start rounded-[1.5rem_1.5rem_1.5rem_0.375rem] bg-[#31467a] px-6 py-4 text-xl font-medium text-white sm:self-center sm:text-2xl">
          When should I apply?
        </p>
      );
    case "search":
      return (
        <div>
          <p className="font-[family-name:var(--font-display)] text-5xl leading-none tracking-[-0.02em]">
            600 <span className="text-2xl text-[var(--color-text-muted)] italic">of 625</span>
          </p>
          <p className={cn(label, "mt-2")}>test questions where the search found the right official passage</p>
          <dl className="mt-5 grid gap-2.5 text-sm">
            <Bar name="Words only" value={62} />
            <Bar name="Words and meaning" value={96} strong />
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-muted)]">
            I wrote the questions with an AI assistant. This measures the search, not the final answers, and it is not a test with
            students.
          </p>
        </div>
      );
    case "write":
      return (
        <div>
          <p className={label}>A draft from a test</p>
          <p className={line}>Apply at least one month before you need the home.</p>
        </div>
      );
    case "check":
      return (
        <div className="space-y-5">
          <div>
            <p className={label}>The AI wrote</p>
            <p className={line}>
              Apply <s className="decoration-[#ff7a66] decoration-[3px]">at least</s> one month before you need the home.
            </p>
          </div>
          <div>
            <p className={label}>The TOAS page says</p>
            <p className={line}>
              Submit your application <mark className="bg-[var(--color-signal)] px-1 text-[var(--color-signal-ink)]">at the earliest</mark> one
              month before you need the accommodation.
            </p>
          </div>
          <p className="border-t border-[var(--color-border-strong)] pt-4 text-sm leading-relaxed">
            <strong className="font-semibold">Stopped.</strong> The two sentences mean the opposite. The student sees only the official one.
          </p>
        </div>
      );
    case "read":
      return (
        <div>
          <p className={label}>The only question it may answer</p>
          <p className="mt-2 font-[family-name:var(--font-display)] text-2xl leading-snug sm:text-3xl">Do these two sentences mean the same?</p>
        </div>
      );
    case "show":
      return (
        <Image
          src="/lumi/answer.webp"
          width={780}
          height={576}
          alt="A finished answer: send your application one or two months before you arrive. Under it, the TOAS sentence with 1-2 months before marked, and a link, check it on the page."
          quality={90}
          sizes="(min-width: 768px) 420px, 84vw"
          className="mx-auto h-auto w-full max-w-[26rem] rounded-[var(--radius-lg)]"
        />
      );
  }
}

function Bar({ name, value, strong = false }: { name: string; value: number; strong?: boolean }) {
  return (
    <div className="grid grid-cols-[8.5rem_minmax(0,1fr)_2.5rem] items-center gap-3">
      <dt>{name}</dt>
      <dd className="contents">
        <span aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-[var(--color-border)]">
          <span className={cn("block h-full rounded-full", strong ? "bg-[var(--color-signal)]" : "bg-[var(--color-border-strong)]")} style={{ width: `${value}%` }} />
        </span>
        <span className="font-semibold tabular-nums">{value}%</span>
      </dd>
    </div>
  );
}
