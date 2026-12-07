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
        aria-label={`${HERO_FEED.label} : ${summary.title}, ${summary.time}. ${summary.n} ${summary.label}. ${summary.text}`}
        className="tool-light flex h-[320px] flex-col gap-3.5 overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_30px_60px_rgba(0,0,0,.45)] bg-[radial-gradient(80%_70%_at_100%_0%,rgba(96,167,214,.16),transparent_60%)] p-4 sm:p-6"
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

        <div aria-hidden="true" className="relative flex flex-col gap-2.5">
          <AnimatePresence initial={false} mode="popLayout">
            {done && (
              <motion.div
                key="summary"
                layout={!reduce}
                initial={enter}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={MOVE}
                className="hero-glow rounded-[14px] border border-primary/60 bg-tool-top px-4 py-3 shadow-[0_8px_20px_rgba(20,34,48,.16)]"
              >
                <div className="flex items-center justify-between gap-3 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-2 tracking-[.06em] uppercase">
                    <span className="size-1.5 rounded-full bg-primary" />
                    {summary.title}
                  </span>
                  <span>{summary.time}</span>
                </div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-display text-xl leading-none font-medium text-primary tabular-nums">
                    {summary.n}
                  </span>
                  <span className="font-display text-base font-medium sm:text-[17px]">
                    {summary.label}
                  </span>
                </div>
                <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-muted-foreground">
                  {summary.text}
                </p>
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
                  className="origin-top rounded-[14px] border border-tool-line bg-tool-top px-4 py-3 shadow-[0_8px_20px_rgba(20,34,48,.16)]"
                >
                  <div className="flex items-center justify-between gap-3 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-2 tracking-[.06em] uppercase">
                      <span className={`size-1.5 rounded-full ${x.dot}`} />
                      {x.brique}
                    </span>
                    <span>{depth === 0 ? HERO_FEED.now : HERO_FEED.earlier}</span>
                  </div>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-display text-xl leading-none font-medium text-primary tabular-nums">
                      {x.n}
                    </span>
                    <span className="font-display text-base font-medium sm:text-[17px]">
                      {x.label}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-muted-foreground">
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
