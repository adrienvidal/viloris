"use client";

import { ArrowRight } from "lucide-react";
import { CTA_FINAL } from "@/lib/data";
import { useContactModal } from "@/lib/contact-modal-context";

export function CtaFinal() {
  const { openModal } = useContactModal();
  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[150px]" />
      </div>
      <div className="absolute inset-0 grain opacity-30" />

      <div className="relative mx-auto max-w-4xl px-5 md:px-8 text-center">
        <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em] text-balance">
          {CTA_FINAL.headline} <span className="gradient-text">{CTA_FINAL.headline_accent}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          {CTA_FINAL.description}
        </p>

        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            onClick={openModal}
            className="group inline-flex items-center gap-2 rounded-[10px] cta-btn px-7 py-4 text-base text-primary-foreground"
          >
            {CTA_FINAL.cta}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          </button>
          <div className="text-xs text-muted-foreground">{CTA_FINAL.subtext}</div>
        </div>
      </div>
    </section>
  );
}
