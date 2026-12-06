"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HERO_FEED } from "@/lib/data";

const NOTIFS = HERO_FEED.notifications;
const LAST_STEP = NOTIFS.length + 1; // the summary card comes after the notifications
const STEP_MS = 2200; // time each notification stays on top
const SUMMARY_MS = 4500; // time the summary stays before the day starts again
const VISIBLE = 2; // cards shown at once, summary included

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const MOVE = { duration: 0.5, ease: EASE_OUT };

/* Hero visual: the Journee day as notifications that drop in one after another,
   then the evening summary, in a loop while the block is on screen.
   Static on the summary if the visitor asks for less motion. */
export function HeroNotifications({
  step,
  setStep,
}: {
  step: number;
  setStep: (step: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.7,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce) {
      setStep(LAST_STEP);
      return;
    }
    if (!inView) return;
    const id = setTimeout(
      () => setStep(step >= LAST_STEP ? 1 : step + 1),
      step >= LAST_STEP ? SUMMARY_MS : STEP_MS,
    );
    return () => clearTimeout(id);
  }, [step, inView, reduce, setStep]);

  const shown = Math.min(step, NOTIFS.length);
  const done = step >= LAST_STEP;
  const { summary } = HERO_FEED;
  // Newest first; past VISIBLE cards, the oldest leave the stack.
  const cards = NOTIFS.slice(0, shown)
    .reverse()
    .slice(0, done ? VISIBLE - 1 : VISIBLE);
  const offset = done ? 1 : 0;

  const enter = reduce ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.98 };
  const exit = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 };

  return (
    <div className="grid gap-2.5">
      <div
        ref={ref}
        role="img"
        aria-label={`${HERO_FEED.label} : ${summary.recap}. ${summary.time}, ${summary.before} ${summary.strong}.`}
        className="flex h-[300px] flex-col gap-3.5 overflow-hidden rounded-3xl border border-border bg-surface bg-[radial-gradient(80%_70%_at_100%_0%,rgba(96,167,214,.16),transparent_60%)] p-4 sm:h-[360px] sm:p-6"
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

        <div aria-hidden="true" className="relative flex flex-col gap-3">
          <AnimatePresence initial={false} mode="popLayout">
            {done && (
              <motion.div
                key="summary"
                layout={!reduce}
                initial={enter}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={MOVE}
                className="hero-glow flex flex-col gap-2.5 rounded-2xl border border-primary/55 bg-primary/12 px-[18px] py-4"
              >
                <span className="text-[15px]">
                  <b className="font-display font-medium text-primary">{summary.time}</b> ·{" "}
                  {summary.before} <b className="font-semibold">{summary.strong}</b>.
                </span>
                <span className="text-[13px] text-muted-foreground">{summary.recap}</span>
              </motion.div>
            )}
            {cards.map((x, i) => {
              const depth = i + offset;
              return (
                <motion.div
                  key={x.brique}
                  layout={reduce ? false : "position"}
                  initial={enter}
                  animate={{
                    opacity: depth === 0 ? 1 : 0.7,
                    y: 0,
                    scale: reduce || depth === 0 ? 1 : 0.97,
                  }}
                  exit={exit}
                  transition={MOVE}
                  className="origin-top rounded-2xl border border-[#2b3036] bg-[#1d2126]/95 px-[18px] py-3.5 shadow-[0_18px_40px_rgba(0,0,0,.45)]"
                >
                  <div className="flex items-center gap-2 text-xs tracking-[.06em] text-muted-foreground uppercase">
                    <span className={`size-[7px] rounded-full ${x.dot}`} />
                    {x.brique}
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-2.5">
                    <span className="font-display text-[26px] leading-none font-medium text-primary tabular-nums sm:text-[32px]">
                      {x.n}
                    </span>
                    <span className="font-display text-base font-medium sm:text-[19px]">
                      {x.label}
                    </span>
                  </div>
                  <p className="mt-1 hidden text-sm leading-snug text-muted-foreground sm:block">
                    {x.text}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
      <div className="flex justify-end text-xs text-muted-foreground">
        <span>{HERO_FEED.sample}</span>
      </div>
    </div>
  );
}
