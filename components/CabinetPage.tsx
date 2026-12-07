"use client";

import { TvaGridScreen } from "@/components/TvaGridScreen";
import { ShotGallery } from "@/components/ShotGallery";
import { FicheScreen } from "@/components/FicheScreen";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Plus } from "lucide-react";
import { CABINET, CTA_LABEL } from "@/lib/data";
import { useContactModal } from "@/lib/contact-modal-context";
import { EASE_OUT, ONCE } from "@/lib/motion";

/* A day at the cabinet: the pain lands, then what the CRM did about it. */
const QUOTE = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};
const ANSWER = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.35, ease: EASE_OUT, delay: 0.15 } },
};

/* Same behaviour as the home FAQ: one answer open at a time, height and fade. */
function CabinetFaq({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="border-b border-border">
      {items.map((x, i) => {
        const isOpen = open === i;
        return (
          <div key={x.q} className="border-t border-border">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={`cab-faq-${i}`}
              className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-display text-lg font-medium"
            >
              {x.q}
              <Plus
                aria-hidden="true"
                className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`cab-faq-${i}`}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[62ch] pb-5 text-muted-foreground">{x.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function SectionHead({ title, accent, intro }: { title: string; accent: string; intro?: string }) {
  return (
    <div className="mb-12 grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
      <h2 className="section-title">
        {title} <span className="text-primary">{accent}</span>
      </h2>
      {intro && <p className="text-muted-foreground">{intro}</p>}
    </div>
  );
}

function AuditButton() {
  const { openModal } = useContactModal();
  return (
    <button
      onClick={openModal}
      className="group inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-[10px] cta-btn px-5 py-3.5 text-[15px]"
    >
      {CTA_LABEL}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}

export function CabinetPage() {
  const reduce = useReducedMotion();
  const { serre, fonctions, prix, faq, audit } = CABINET;

  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-20 md:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_80%_10%,rgba(120,194,230,.26),transparent_65%),linear-gradient(180deg,#18222d,transparent)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[.95fr_1.05fr]">
          <div>
            <p className="mb-4 text-sm text-muted-foreground">{CABINET.kicker}</p>
            <h1 className="mb-6 font-display text-[clamp(2.5rem,4.4vw,3.6rem)] font-medium leading-[1.04] tracking-[-0.03em]">
              {CABINET.title} <span className="text-primary">{CABINET.title_accent}</span>
            </h1>
            <p className="mb-8 max-w-[52ch] text-lg text-muted-foreground">{CABINET.description}</p>
            <AuditButton />
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {CABINET.reassure.map((r) => (
                <li key={r} className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <TvaGridScreen />
        </div>
      </section>

      <section id="serre" className="border-t border-border bg-surface py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHead
            title={serre.title}
            accent={serre.title_accent}
            intro={serre.quote ? `« ${serre.quote} »` : undefined}
          />
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-12">
            <figure className="m-0 min-w-0">
              <FicheScreen />
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-[13px] text-muted-foreground">
                {serre.note}
                <ShotGallery
                  shots={serre.shots}
                  label={serre.shots_link}
                  close={serre.close}
                  next={serre.next}
                />
              </figcaption>
            </figure>
            <ol className="grid gap-6">
              {serre.notes.map((x, n) => (
                <li key={x.title} className="grid grid-cols-[26px_1fr] gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-[26px] place-items-center rounded-full bg-primary text-[13px] font-semibold text-primary-foreground"
                  >
                    {n + 1}
                  </span>
                  <div>
                    <b className="font-display text-[17px] font-medium">{x.title}</b>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted-foreground">
                      {x.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHead
            title={CABINET.journee.title}
            accent={CABINET.journee.title_accent}
            intro={CABINET.journee.intro}
          />
          <ol className="border-b border-border">
            {CABINET.journee.moments.map((m) => (
              <motion.li
                key={m.time}
                initial={reduce ? false : "hidden"}
                whileInView="show"
                viewport={ONCE}
                className="grid items-baseline gap-2 border-t border-border py-5 md:grid-cols-[90px_1.2fr_1fr] md:gap-7"
              >
                <span className="font-display text-[15px] tabular-nums text-muted-foreground">
                  {m.time}
                </span>
                <motion.q variants={QUOTE} className="font-display text-[22px] leading-tight">
                  {m.quote}
                </motion.q>
                <motion.p variants={ANSWER} className="text-[15px] text-muted-foreground">
                  {m.what}
                </motion.p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHead
            title={fonctions.title}
            accent={fonctions.title_accent}
            intro={fonctions.intro}
          />
          <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {fonctions.items.map((f) => (
              <li key={f.title} className="grid content-start gap-2 border-t border-border pt-5">
                <h3 className="font-display text-xl font-medium">{f.title}</h3>
                <p className="text-[15px] text-muted-foreground">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <h2 className="section-title">
              {prix.title} <span className="text-primary">{prix.title_accent}</span>
            </h2>
            <p className="mt-5 text-muted-foreground">{prix.intro}</p>
          </div>
          <div className="grid gap-3.5 rounded-2xl border border-primary/50 bg-surface p-7">
            <b className="font-display text-xl font-medium">{prix.offer}</b>
            <span className="text-sm text-muted-foreground">à partir de</span>
            <span className="font-display text-[44px] font-medium leading-none tabular-nums">
              {prix.price}{" "}
              <span className="font-sans text-[15px] text-muted-foreground">HT, une fois</span>
            </span>
            <div className="flex justify-between gap-3 border-t border-border pt-3 text-sm">
              <span>{prix.suivi.label}</span>
              <span className="text-muted-foreground">{prix.suivi.price}</span>
            </div>
            <ul className="grid gap-1 text-sm text-muted-foreground">
              {prix.included.map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#9fd6bb]" />
                  {x}
                </li>
              ))}
            </ul>
            <AuditButton />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[.75fr_1.25fr]">
          <h2 className="section-title">
            {faq.title} <span className="text-primary">{faq.title_accent}</span>
          </h2>
          <CabinetFaq items={faq.items} />
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-12 rounded-[18px] border border-border bg-[radial-gradient(70%_90%_at_0%_0%,rgba(96,167,214,.12),transparent_60%)] bg-surface p-7 md:grid-cols-2 md:p-14">
            <div>
              <h2 className="mb-7 font-display text-[clamp(2.25rem,4vw,3rem)] font-medium leading-[1.05]">
                {audit.title} <span className="text-primary">{audit.title_accent}</span>
              </h2>
              <AuditButton />
            </div>
            <div>
              <p className="text-muted-foreground">{audit.intro}</p>
              <ul className="mt-3.5">
                {audit.points.map((p) => (
                  <li key={p} className="border-t border-border py-3.5 text-[15px]">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-7 text-center text-muted-foreground">
            {audit.other.text}{" "}
            <Link href="/" className="text-foreground hover:text-primary">
              {audit.other.link}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
