"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import { CABINET, CTA_LABEL } from "@/lib/data";
import { useContactModal } from "@/lib/contact-modal-context";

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
          <figure className="m-0">
            <Image
              src={CABINET.hero_image.src}
              alt={CABINET.hero_image.alt}
              width={1440}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 640px"
              className="h-auto w-full rounded-[10px] border border-border shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)]"
            />
            <figcaption className="mt-2.5 text-sm text-muted-foreground">
              {CABINET.hero_image.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="serre" className="border-t border-border bg-surface py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHead
            title={serre.title}
            accent={serre.title_accent}
            intro={serre.quote ? `« ${serre.quote} »` : undefined}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {serre.shots.map((s) => (
              <figure key={s.src} className="m-0">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={1440}
                  height={900}
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="h-auto w-full rounded-[10px] border border-border"
                />
                <figcaption className="mt-2.5 text-sm text-muted-foreground">
                  {s.caption}
                </figcaption>
              </figure>
            ))}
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
              <li
                key={m.time}
                className="grid items-baseline gap-2 border-t border-border py-5 md:grid-cols-[90px_1.2fr_1fr] md:gap-7"
              >
                <span className="font-display text-[15px] tabular-nums text-muted-foreground">
                  {m.time}
                </span>
                <q className="font-display text-[22px] leading-tight">{m.quote}</q>
                <p className="text-[15px] text-muted-foreground">{m.what}</p>
              </li>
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
          <div className="border-b border-border">
            {faq.items.map((x) => (
              <details key={x.q} className="group border-t border-border">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {x.q}
                  <Plus
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-[62ch] pb-5 text-muted-foreground">{x.a}</p>
              </details>
            ))}
          </div>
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
