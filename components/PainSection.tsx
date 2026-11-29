"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { PAIN_SECTION, PAIN_LINES } from "@/lib/data";
import { useContactModal } from "@/lib/contact-modal-context";

/**
 * Le constat : chaque ligne s'allume en passant au centre de l'écran.
 * Toutes restent allumées si le visiteur demande moins d'animations.
 */
export function PainSection() {
  const { openModal } = useContactModal();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lines = [...list.querySelectorAll<HTMLElement>("p")];

    const light = () => {
      const mid = innerHeight * 0.55;
      lines.forEach((l) => {
        const r = l.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid) / (innerHeight * 0.45);
        l.style.opacity = (1 - Math.min(1, d) * 0.72).toFixed(2);
      });
    };
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        light();
        ticking = false;
      });
    };
    light();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="diagnostic" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="section-title max-w-[18ch]">
          {PAIN_SECTION.title} <span className="text-primary">{PAIN_SECTION.title_accent}</span>
        </h2>
        <p className="mt-5 text-lg text-muted-foreground">{PAIN_SECTION.subtitle}</p>

        <div ref={listRef} className="mx-auto mt-16 grid max-w-3xl gap-10 text-center md:mt-24">
          {PAIN_LINES.slice(0, -1).map((line) => (
            <p
              key={line}
              className="font-display text-[clamp(1.375rem,2.8vw,2.125rem)] leading-tight transition-opacity duration-200"
            >
              {line}
            </p>
          ))}
        </div>
        <p className="mt-20 text-center font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-tight md:mt-24">
          {PAIN_LINES[PAIN_LINES.length - 1]}
        </p>

        <div className="mt-16 flex justify-center md:mt-20">
          <button
            onClick={openModal}
            className="group inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-[10px] cta-btn px-6 py-3.5 text-sm"
          >
            {PAIN_SECTION.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
