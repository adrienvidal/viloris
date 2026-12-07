"use client";

import { MotionConfig, motion } from "framer-motion";
import { Check } from "lucide-react";
import { PARTOUT } from "@/lib/data";
import { EASE_OUT, ONCE } from "@/lib/motion";

const phone = PARTOUT.phone;

export function Partout() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="border-t border-border bg-surface py-24 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <h2 className="section-title">
              {PARTOUT.title} <span className="text-primary">{PARTOUT.title_accent}</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">{PARTOUT.intro}</p>
            <ul className="mt-8 grid">
              {PARTOUT.points.map((p) => (
                <li key={p.title} className="flex gap-3.5 border-t border-border py-4">
                  <Check aria-hidden="true" className="mt-1 size-[18px] shrink-0 text-primary" />
                  <div>
                    <b className="block font-display text-lg font-medium">{p.title}</b>
                    <span className="text-[15px] text-muted-foreground">{p.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 flex-col items-center gap-3.5">
            <div
              aria-label={phone.label}
              role="img"
              className="w-full max-w-[310px] rounded-[40px] border border-[#303a46] bg-[#0e0f11] p-3"
            >
              <div
                aria-hidden="true"
                className="tool-light grid gap-3 rounded-[30px] bg-tool px-3.5 pb-4 pt-[18px]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium">{phone.app}</span>
                  <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    {phone.initial}
                  </span>
                </div>
                <span className="font-display text-[23px] font-medium">{phone.hello}</span>
                <span className="text-[11px] uppercase tracking-[.06em] text-muted-foreground">
                  {phone.pending_label} · {phone.pending.length}
                </span>
                {phone.pending.map((x, n) => (
                  <motion.div
                    key={x.brique}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={ONCE}
                    transition={{ duration: 0.3, ease: EASE_OUT, delay: 0.1 + n * 0.12 }}
                    className="grid gap-2.5 rounded-xl border border-tool-line bg-tool-raised p-3"
                  >
                    <span
                      className={`flex items-center gap-1.5 text-[10.5px] uppercase tracking-[.06em] ${x.tone}`}
                    >
                      <span className={`size-1.5 rounded-full ${x.dot}`} />
                      {x.brique}
                    </span>
                    <span className="text-[13px] leading-snug">{x.text}</span>
                    <div className="flex gap-2 text-xs">
                      <span className="rounded-lg border border-tool-line px-3 py-[7px]">
                        {x.secondary}
                      </span>
                      <span className="rounded-lg bg-primary px-3 py-[7px] font-semibold text-primary-foreground">
                        {x.primary}
                      </span>
                    </div>
                  </motion.div>
                ))}
                <span className="mt-0.5 text-[11px] uppercase tracking-[.06em] text-muted-foreground">
                  {phone.today_label}
                </span>
                <ul className="grid text-[13px]">
                  {phone.today.map((t) => (
                    <li
                      key={t.label}
                      className="flex items-center gap-2 border-b border-tool-line py-2 last:border-b-0"
                    >
                      <span className={`size-1.5 shrink-0 rounded-full ${t.dot}`} />
                      <span className="flex-1">{t.label}</span>
                      <Check className="size-3.5 text-[var(--accent-mint)]" strokeWidth={2.4} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <span className="text-xs text-muted-foreground">{phone.sample}</span>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
