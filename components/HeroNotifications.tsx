"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_FEED } from "@/lib/data";

const STEP_MS = 800;
const NOTIFS = HERO_FEED.notifications;
const LAST_STEP = NOTIFS.length + 1; // the summary card comes after the notifications

/* Older cards shrink a little; past two levels back they fold away. */
function depthClass(depth: number, done: boolean) {
  if (depth <= 0) return "max-h-52 py-3.5 opacity-100";
  if (depth === 1) return `max-h-52 py-3.5 scale-[.97] ${done ? "opacity-100" : "opacity-85"}`;
  if (depth === 2) return `max-h-52 py-3.5 scale-[.94] ${done ? "opacity-100" : "opacity-60"}`;
  return "max-h-0 scale-90 border-0 py-0 opacity-0";
}

/* Hero visual: the Journee day as notifications that drop in one after another,
   once, when the block comes into view. Static if the visitor asks for less motion. */
export function HeroNotifications() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        for (let i = 2; i <= LAST_STEP; i++) {
          timers.push(setTimeout(() => setStep(i), reduce ? 0 : (i - 1) * STEP_MS));
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const shown = Math.min(step, NOTIFS.length);
  const done = step >= LAST_STEP;
  const { summary } = HERO_FEED;

  return (
    <div className="grid gap-2.5">
      <div
        ref={ref}
        role="img"
        aria-label={`${HERO_FEED.label} : ${summary.recap}. ${summary.time}, ${summary.before} ${summary.strong}.`}
        className="flex h-[420px] flex-col gap-3.5 overflow-hidden rounded-3xl border border-border bg-surface bg-[radial-gradient(80%_70%_at_100%_0%,rgba(96,167,214,.16),transparent_60%)] p-4 sm:h-[510px] sm:p-6"
      >
        <div aria-hidden="true" className="flex items-center justify-between text-[13px]">
          <span className="flex items-center gap-2 font-medium">
            <span className="grid size-6 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
              {HERO_FEED.initial}
            </span>
            {HERO_FEED.app}
          </span>
          <span className="text-muted-foreground">{HERO_FEED.when}</span>
        </div>

        <div aria-hidden="true" className="flex flex-col gap-3">
          {done && (
            <div className="hero-glow flex flex-col gap-2.5 rounded-2xl border border-primary/55 bg-primary/12 px-[18px] py-4">
              <span className="text-[15px]">
                <b className="font-display font-medium text-primary">{summary.time}</b> ·{" "}
                {summary.before} <b className="font-semibold">{summary.strong}</b>.
              </span>
              <span className="text-[13px] text-muted-foreground">{summary.recap}</span>
            </div>
          )}
          {NOTIFS.map((x, i) => ({ ...x, i }))
            .reverse()
            .map((x) =>
              x.i < shown ? (
                <div key={x.brique} className="hero-drop">
                  <div
                    className={`origin-top overflow-hidden rounded-2xl border border-[#2b3036] bg-[#1d2126]/95 px-[18px] shadow-[0_18px_40px_rgba(0,0,0,.45)] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${depthClass(
                      shown - 1 - x.i + (done ? 1 : 0),
                      done,
                    )}`}
                  >
                    <div className="flex items-center gap-2 text-xs tracking-[.06em] text-muted-foreground uppercase">
                      <span className={`size-[7px] rounded-full ${x.dot}`} />
                      {x.brique}
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-2.5">
                      <span className="font-display text-[26px] leading-none sm:text-[32px] font-medium text-primary tabular-nums">
                        {x.n}
                      </span>
                      <span className="font-display text-base font-medium sm:text-[19px]">
                        {x.label}
                      </span>
                    </div>
                    <p className="mt-1 hidden text-sm leading-snug text-muted-foreground sm:block">
                      {x.text}
                    </p>
                  </div>
                </div>
              ) : null,
            )}
        </div>
      </div>
      <div className="flex justify-between gap-3 text-xs text-muted-foreground">
        <a
          href={summary.href}
          className={`font-semibold text-primary transition-opacity duration-500 ${done ? "opacity-100" : "opacity-0"}`}
          tabIndex={done ? 0 : -1}
        >
          {summary.link}
        </a>
        <span>{HERO_FEED.sample}</span>
      </div>
    </div>
  );
}
