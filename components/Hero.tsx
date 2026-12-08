"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CTA_LABEL, HERO } from "@/lib/data";
import { useContactModal } from "@/lib/contact-modal-context";
import { HeroNotifications } from "@/components/HeroNotifications";

/* Title ending in step with the notification feed: one ending per notification,
   looping with it. */
function TitleEnd({ step }: { step: number }) {
  const current = Math.min(step, HERO.rotating.length) - 1;
  // All endings share one grid cell, so the title keeps the height of the longest one.
  // Lighter than the primary blue, which reads too faint on the hero background.
  return (
    <span className="grid text-[#8ec8ee]">
      {HERO.rotating.map((end, i) => (
        <span
          key={end}
          aria-hidden={i !== current}
          className={`col-start-1 row-start-1 transition-[opacity,translate,filter] duration-[350ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-none motion-reduce:blur-none ${
            i === current
              ? "opacity-100"
              : i < current
                ? "-translate-y-2 opacity-0 blur-[2px]"
                : "translate-y-2 opacity-0 blur-[2px]"
          }`}
        >
          {end}
        </span>
      ))}
    </span>
  );
}

/* Reassurance points: under the buttons on desktop, under the notifications on phones and tablets
   so the hook sits higher on small screens. */
function Reassure({ className }: { className: string }) {
  return (
    <ul className={`flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground ${className}`}>
      {HERO.reassure.map((r) => (
        <li key={r.label} className="flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
          {r.href ? (
            <a
              href={r.href}
              className="tap-area underline-offset-4 hover:text-foreground hover:underline"
            >
              {r.label}
            </a>
          ) : (
            r.label
          )}
        </li>
      ))}
    </ul>
  );
}

export function Hero() {
  const { openModal } = useContactModal();
  const [step, setStep] = useState(1);

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_40%_at_65%_80%,rgba(110,180,230,.4),transparent_70%),linear-gradient(180deg,#263d52,var(--background))] lg:bg-[radial-gradient(55%_75%_at_78%_40%,rgba(110,180,230,.4),transparent_70%),linear-gradient(180deg,#263d52,var(--background))]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          <h1 className="mb-6 min-h-[2.1em] font-display text-[min(7.6vw,2.25rem)] sm:text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
            <span className="block">{HERO.headline}</span>
            <TitleEnd step={step} />
          </h1>
          <p className="mb-8 max-w-[54ch] text-lg text-muted-foreground">{HERO.description}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              onClick={openModal}
              className="group inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-[10px] cta-btn px-5 py-3.5 text-[15px]"
            >
              {CTA_LABEL}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href={HERO.secondary.href}
              className="tap-area border-b border-border pb-1 text-[15px] font-medium transition-colors hover:border-foreground"
            >
              {HERO.secondary.label}
            </a>
          </div>
          <Reassure className="mt-7 hidden lg:flex" />
        </div>

        {/* The card overlaps a photo of a manager reading her phone: photo on the right,
            card over its lower part. On phones the photo becomes a full-width band and the
            card spans the full width, so its text has room to be read. */}
        <div className="relative lg:h-[560px]">
          <Image
            src={HERO.photo.src}
            alt=""
            width={HERO.photo.width}
            height={HERO.photo.height}
            priority
            sizes="(min-width: 640px) 440px, 100vw"
            className="relative ml-auto block h-[210px] w-full rounded-[20px] object-cover object-[50%_30%] sm:h-[420px] sm:w-[58%] sm:object-[50%_35%] lg:absolute lg:top-0 lg:right-0 lg:h-[540px] lg:w-[74%] lg:object-center"
          />
          <div className="relative -mt-14 w-full sm:-mt-[170px] sm:w-[78%] lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-[80%]">
            <HeroNotifications step={step} setStep={setStep} />
          </div>
          <Reassure className="mt-6 flex lg:hidden" />
        </div>
      </div>
    </section>
  );
}
