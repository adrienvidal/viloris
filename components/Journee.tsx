"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { JOURNEE, type JourneeMoment } from "@/lib/data";
import { MockCard, MockChecks, MockRows } from "@/components/MockUi";

function MomentCard({ m }: { m: JourneeMoment }) {
  const foot = m.foot && (
    <>
      <span className={m.foot.ok ? "text-[#9fd6bb]" : ""}>{m.foot.left}</span>
      {m.foot.right && <span>{m.foot.right}</span>}
    </>
  );
  return (
    <MockCard title={m.card.title} meta={m.card.meta} foot={foot}>
      {m.mail && (
        <>
          <p className="border-b border-[#22262b] pb-2.5 text-xs text-muted-foreground">
            À : <b className="font-medium text-foreground">{m.mail.to}</b> · Objet :{" "}
            <b className="font-medium text-foreground">{m.mail.subject}</b>
          </p>
          <p>{m.mail.body}</p>
        </>
      )}
      {m.rows && <MockRows rows={m.rows} />}
      {m.checks && <MockChecks items={m.checks} />}
    </MockCard>
  );
}

export function Journee() {
  const reduce = useReducedMotion();
  const [all, setAll] = useState(false);

  return (
    <section id="journee" className="border-t border-border py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
          <h2 className="section-title">
            {JOURNEE.title} <span className="text-primary">{JOURNEE.title_accent}</span>
          </h2>
          <p className="text-muted-foreground">{JOURNEE.intro}</p>
        </div>

        <ol className="grid">
          {JOURNEE.moments.map((m, i) => (
            <motion.li
              key={m.time}
              initial={reduce ? false : { opacity: 0.25, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
              className={`grid items-center gap-6 border-l border-border py-7 pl-7 md:grid-cols-[1fr_1.05fr] md:gap-12 ${
                i >= 3 && !all ? "hidden md:grid" : ""
              }`}
            >
              <div>
                <span className="font-display text-sm tabular-nums text-muted-foreground">
                  {m.time}
                </span>
                <blockquote className="mt-2 font-display text-[clamp(1.375rem,2.4vw,1.75rem)] leading-tight tracking-[-0.02em]">
                  « {m.quote} »
                </blockquote>
                <p className="mt-2.5 text-[15px] text-muted-foreground">{m.what}</p>
              </div>
              <MomentCard m={m} />
            </motion.li>
          ))}
        </ol>
        {!all && (
          <button
            type="button"
            onClick={() => setAll(true)}
            className="mt-2 min-h-12 w-full cursor-pointer rounded-[10px] border border-border text-[15px] font-medium md:hidden"
          >
            Voir la suite de la journée ({JOURNEE.moments.length - 3} moments)
          </button>
        )}

        <div className="mt-10 grid items-center gap-8 rounded-2xl border border-border bg-surface p-8 md:grid-cols-[1fr_1.2fr]">
          <div>
            <span className="font-display text-sm text-muted-foreground">
              {JOURNEE.evening.time}
            </span>
            <h3 className="mt-1 font-display text-[clamp(1.6rem,2.6vw,2rem)] font-medium leading-tight">
              {JOURNEE.evening.text}
            </h3>
          </div>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {JOURNEE.evening.counts.map((c) => (
              <div key={c.label} className="flex flex-col-reverse">
                <dt className="text-[13px] text-muted-foreground">{c.label}</dt>
                <dd className="font-display text-4xl font-medium tabular-nums">{c.n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
