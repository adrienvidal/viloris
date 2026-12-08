"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Image as ImageIcon } from "lucide-react";
import { JOURNEE, type JourneeMoment } from "@/lib/data";
import { EASE_OUT, ONCE } from "@/lib/motion";
import { CountUp } from "@/components/CountUp";

/* Each moment: the quote lands, then the tool's card, then its result line, like a task done. */
const QUOTE = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
};
const CARD = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EASE_OUT,
      delay: 0.08,
      delayChildren: 0.3,
      staggerChildren: 0.12,
    },
  },
};
/* Inside a card: lines fade in one after the other, the result line last. Opacity only, so the card never resizes. */
const ITEM = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3, ease: EASE_OUT } },
};
const CHECK = {
  hidden: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.25, ease: EASE_OUT, delay: 0.1 } },
};
/* The call recording plays: bars light up from left to right. */
const BAR = {
  hidden: { opacity: 0.35 },
  show: (i: number) => ({
    opacity: i < PLAYED ? 1 : 0.35,
    transition: { duration: 0.15, delay: i * 0.035 },
  }),
};

/* Fake call waveform: bar heights in px, the last ones dimmed (not yet played) */
const WAVE = [8, 16, 22, 12, 20, 10, 24, 14, 18, 9, 16, 11, 7, 13];
const PLAYED = 10;

const row = "flex items-baseline justify-between gap-3 border-b border-border py-2 last:border-b-0";
const side = "font-mono text-xs whitespace-nowrap text-muted-foreground";

function CardBody({ m }: { m: JourneeMoment }) {
  if (m.mail)
    return (
      <>
        <motion.p
          variants={ITEM}
          className="font-mono text-xs leading-relaxed text-muted-foreground"
        >
          À : {m.mail.to}
          <br />
          Objet : {m.mail.subject}
        </motion.p>
        <motion.p variants={ITEM}>{m.mail.body}</motion.p>
      </>
    );
  if (m.call)
    return (
      <>
        <motion.div variants={ITEM} className="flex h-6 items-center gap-[3px]" aria-hidden="true">
          {WAVE.map((h, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={BAR}
              className="w-[3px] rounded-sm bg-primary"
              style={{ height: h }}
            />
          ))}
          <span className="ml-3 font-mono text-xs text-muted-foreground">{m.call.duration}</span>
        </motion.div>
        <motion.p variants={ITEM}>
          <b className="font-semibold text-foreground">{m.call.caller}</b> {m.call.body}
        </motion.p>
      </>
    );
  if (m.invoice)
    return (
      <>
        <motion.div
          variants={ITEM}
          className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
        >
          <span className="whitespace-nowrap text-foreground">{m.invoice.ref}</span>
          <span className="font-mono text-lg whitespace-nowrap text-foreground sm:text-xl">
            {m.invoice.amount}
          </span>
        </motion.div>
        <motion.span
          variants={ITEM}
          className="w-fit rounded border border-tool-danger/40 px-2 py-0.5 font-mono text-[11px] tracking-[0.08em] text-tool-danger uppercase"
        >
          {m.invoice.late}
        </motion.span>
        <motion.p variants={ITEM}>{m.invoice.body}</motion.p>
      </>
    );
  if (m.dossier)
    return (
      <>
        <motion.p variants={ITEM} className="text-foreground">
          {m.dossier.title}
        </motion.p>
        <ul>
          {m.dossier.steps.map((s) => (
            <motion.li
              key={s.label}
              variants={ITEM}
              className={`${row} ${s.done ? "" : "text-muted-foreground"}`}
            >
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`grid h-4 w-4 shrink-0 place-items-center rounded-full ${
                    s.done ? "bg-tool-ok/15 text-tool-ok" : "border border-tool-line"
                  }`}
                >
                  {s.done && (
                    <motion.span variants={CHECK} className="grid place-items-center">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </motion.span>
                  )}
                </span>
                <span className="sr-only">{s.done ? "Fait : " : "À venir : "}</span>
                {s.label}
              </span>
              <span className={side}>{s.when}</span>
            </motion.li>
          ))}
        </ul>
      </>
    );
  if (m.prospects)
    return (
      <>
        <motion.p variants={ITEM} className="text-foreground">
          {m.prospects.found}
        </motion.p>
        <ul>
          {m.prospects.rows.map((r) => (
            <motion.li key={r.label} variants={ITEM} className={row}>
              <span>{r.label}</span>
              <span className={side}>{r.status}</span>
            </motion.li>
          ))}
        </ul>
        <motion.p variants={ITEM} className="font-mono text-xs text-muted-foreground">
          {m.prospects.more}
        </motion.p>
      </>
    );
  if (m.article)
    return (
      <div className="flex items-center gap-4">
        <motion.span
          variants={ITEM}
          aria-hidden="true"
          className="grid h-16 w-16 shrink-0 place-items-center rounded-lg border border-border bg-surface-elevated text-muted-foreground"
        >
          <ImageIcon className="h-5 w-5" strokeWidth={1.6} />
        </motion.span>
        <motion.div variants={ITEM}>
          <p className="font-display text-[17px] leading-snug text-foreground">{m.article.title}</p>
          <p className="mt-1.5 font-mono text-xs text-muted-foreground">{m.article.meta}</p>
        </motion.div>
      </div>
    );
  return null;
}

/* Read as a screenshot of the tool: the "buttons" are not interactive */
function MomentCard({ m }: { m: JourneeMoment }) {
  const { foot } = m;
  return (
    <motion.div
      variants={CARD}
      className="tool-light min-w-0 overflow-hidden rounded-xl border border-border bg-card shadow-[0_18px_40px_-20px_rgba(0,0,0,.8)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 font-mono text-[11.5px] tracking-[0.08em] text-muted-foreground uppercase sm:px-[18px]">
        <span className="flex min-w-0 items-center gap-2 text-primary">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          {JOURNEE.card_prefix} · {m.card.brique}
        </span>
        <span className="hidden shrink-0 normal-case sm:inline">{m.card.meta}</span>
      </div>
      <div className="grid gap-2.5 px-4 py-4 text-[14px] leading-relaxed text-tool-ink-soft sm:px-[18px]">
        <CardBody m={m} />
      </div>
      <motion.div
        variants={ITEM}
        className="flex min-h-11 items-center justify-between gap-3 border-t border-border px-4 py-2 text-[12.5px] text-muted-foreground sm:px-[18px]"
      >
        <span className={foot.tone === "ok" ? "text-tool-ok" : "text-primary"}>
          <span aria-hidden="true">{foot.tone === "ok" ? "✓ " : "● "}</span>
          {foot.left}
        </span>
        {foot.right &&
          (foot.action ? (
            <span
              className={`shrink-0 rounded-lg px-4 py-1.5 text-[13px] font-semibold ${
                foot.action === "primary"
                  ? "bg-primary text-primary-foreground"
                  : "border border-tool-line text-foreground"
              }`}
            >
              {foot.right}
            </span>
          ) : (
            <span className="hidden font-mono text-xs sm:inline">{foot.right}</span>
          ))}
      </motion.div>
    </motion.div>
  );
}

export function Journee() {
  const reduce = useReducedMotion();
  const [all, setAll] = useState(false);
  const hidden = JOURNEE.moments.length - 3;

  return (
    <section id="journee" className="border-t border-border py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 grid items-end gap-5 md:mb-[72px] md:grid-cols-[1.3fr_1fr] md:gap-14">
          <div>
            <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-primary uppercase md:mb-4 md:text-xs">
              {JOURNEE.eyebrow}
            </p>
            <h2 className="section-title">
              {JOURNEE.title} <span className="text-primary">{JOURNEE.title_accent}</span>
            </h2>
          </div>
          <p className="text-muted-foreground md:text-[17px]">{JOURNEE.intro}</p>
        </div>

        <ol className="ml-[5px] grid gap-11 border-l border-border md:ml-0 md:gap-16">
          {JOURNEE.moments.map((m, i) => (
            <motion.li
              key={m.time}
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={ONCE}
              className={`relative grid items-start gap-5 pl-6 md:pl-11 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 ${
                i >= 3 && !all ? "hidden md:grid" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute top-1 -left-[6px] h-[11px] w-[11px] rounded-full border-2 border-primary bg-background"
              />
              <motion.div variants={QUOTE} className="min-w-0">
                <span className="font-mono text-xs tracking-[0.08em] text-primary md:text-[13px]">
                  {m.time}
                </span>
                <blockquote className="mt-2 max-w-[540px] font-display text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.18] tracking-[-0.01em] text-balance md:mt-3">
                  « {m.quote} »
                </blockquote>
              </motion.div>
              <MomentCard m={m} />
            </motion.li>
          ))}
        </ol>
        {!all && (
          <button
            type="button"
            onClick={() => setAll(true)}
            className="mt-9 min-h-12 w-full cursor-pointer rounded-[10px] border border-[#384350] text-[15px] font-medium md:hidden"
          >
            {JOURNEE.more} ({hidden} moments)
          </button>
        )}

        <div className="tool-light mt-10 grid items-end gap-6 rounded-2xl border border-border bg-surface bg-[radial-gradient(70%_90%_at_0%_0%,rgba(96,167,214,.14),transparent_60%)] p-6 sm:p-8 md:mt-20 md:ml-11 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-12 md:p-12">
          <div>
            <span className="font-mono text-xs tracking-[0.06em] text-primary md:text-[13px]">
              {JOURNEE.evening.time}
            </span>
            <h3 className="mt-3 font-display text-[clamp(1.625rem,2.8vw,2.375rem)] leading-[1.12] font-medium text-balance">
              {JOURNEE.evening.text}
            </h3>
          </div>
          <EveningCounts />
        </div>
      </div>
    </section>
  );
}

const COUNT_S = 0.8; // each figure counts for this long
const STEP_S = 0.2; // gap between two columns

/* Evening summary figures: they start once the card reaches mid-screen, so the eye is on them,
   then count one column after another while the line above each one fills. */
function EveningCounts() {
  const ref = useRef<HTMLDListElement>(null);
  const run = useInView(ref, { once: true, margin: "0px 0px -35% 0px" });
  const reduce = useReducedMotion();

  return (
    <dl ref={ref} className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
      {JOURNEE.evening.counts.map((c, i, list) => (
        <div key={c.label} className="relative flex flex-col-reverse justify-end pt-3">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-tool-line" />
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px origin-left bg-primary"
            initial={false}
            animate={{ scaleX: reduce || run ? 1 : 0 }}
            transition={
              reduce ? { duration: 0 } : { duration: COUNT_S, delay: i * STEP_S, ease: EASE_OUT }
            }
          />
          <dt className="mt-2 text-[13px] text-muted-foreground">{c.label}</dt>
          <dd
            className={`font-display text-[34px] leading-none font-medium tabular-nums md:text-[44px] ${i === list.length - 1 ? "text-primary" : ""}`}
          >
            <CountUp value={c.n} run={run} delay={i * STEP_S} duration={COUNT_S} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
