"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CTA_LABEL, HERO, METIERS } from "@/lib/data";
import { useContactModal } from "@/lib/contact-modal-context";
import { MockCard, MockRows } from "@/components/MockUi";

/* Fin du titre qui change toutes les 3 s ; immobile si le visiteur demande moins d'animations */
function RotatingEnd() {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      setOut(true);
      swap = setTimeout(() => {
        setI((n) => (n + 1) % HERO.rotating.length);
        setOut(false);
      }, 350);
    }, 3200);
    return () => {
      clearInterval(id);
      clearTimeout(swap);
    };
  }, []);

  return (
    <span
      className={`inline-block text-primary transition-[opacity,transform] duration-300 ${
        out ? "translate-y-2 opacity-0" : ""
      }`}
    >
      {HERO.rotating[i]}
    </span>
  );
}

export function Hero() {
  const { openModal } = useContactModal();
  const [m, setM] = useState(0);
  const metier = METIERS[m];

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_65%_at_78%_35%,rgba(96,167,214,.10),transparent_70%)] [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <h1 className="mb-6 min-h-[2.1em] font-display text-[min(7.6vw,2.25rem)] sm:text-[clamp(2.25rem,3.6vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.03em]">
            <span className="block">{HERO.headline}</span>
            <RotatingEnd />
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
              className="border-b border-border pb-1 text-[15px] font-medium transition-colors hover:border-foreground"
            >
              {HERO.secondary.label}
            </a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {HERO.reassure.map((r) => (
              <li key={r.label} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
                {r.href ? (
                  <a
                    href={r.href}
                    className="underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {r.label}
                  </a>
                ) : (
                  r.label
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-4">
          <div
            role="tablist"
            aria-label="Choisissez votre métier"
            className="grid grid-cols-2 gap-2 sm:flex sm:gap-1 sm:border-b sm:border-border"
          >
            {METIERS.map((x, i) => (
              <button
                key={x.label}
                role="tab"
                aria-selected={i === m}
                onClick={() => setM(i)}
                className={`min-h-11 cursor-pointer rounded-[10px] border px-3 text-sm transition-colors sm:rounded-none sm:border-0 ${
                  i === m
                    ? "border-primary bg-primary/15 text-foreground sm:bg-transparent sm:shadow-[inset_0_-2px_0_var(--color-primary)]"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {x.label}
              </button>
            ))}
          </div>

          <div className="relative grid gap-3 sm:block sm:h-[440px]">
            <div className="flex h-56 items-start rounded-2xl border border-border bg-[linear-gradient(160deg,#2a231d,#14110e_70%)] p-4 sm:absolute sm:inset-0 sm:h-auto">
              <span className="text-xs text-muted-foreground">
                {HERO.photo_placeholder} · {metier.photo}
              </span>
            </div>
            <MockCard
              key={`a-${m}`}
              title={metier.card.title}
              meta={metier.card.meta}
              className="sm:absolute sm:top-24 sm:-left-8 sm:w-80"
            >
              <p>
                {metier.card.body} <b>{metier.card.strong}</b>
              </p>
            </MockCard>
            <MockCard
              key={`b-${m}`}
              title={metier.bundle.title}
              meta="exemple"
              className="sm:absolute sm:-right-5 sm:bottom-8 sm:w-72"
              foot={
                <>
                  <span>À partir de</span>
                  <b className="text-foreground">{metier.bundle.price}</b>
                </>
              }
            >
              <MockRows
                rows={metier.bundle.items.map((label) => ({
                  label,
                  chip: { label: "inclus", tone: "ok" },
                }))}
              />
            </MockCard>
          </div>
        </div>
      </div>
    </section>
  );
}
