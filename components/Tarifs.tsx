"use client";

import { useState } from "react";
import { TARIFS } from "@/lib/data";
import { useContactModal } from "@/lib/contact-modal-context";

export function Tarifs() {
  const { openModal } = useContactModal();
  const [picked, setPicked] = useState<string[]>(
    TARIFS.options.filter((o) => o.checked).map((o) => o.id),
  );
  const [suivi, setSuivi] = useState(true);
  const n = picked.length;
  const tier = TARIFS.tiers.find((t) => n <= t.max)!;

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const box = (active: boolean) =>
    `flex cursor-pointer gap-3 rounded-xl border p-4 transition-colors ${
      active ? "border-primary/60 bg-primary/15" : "border-border hover:border-primary/40"
    }`;

  return (
    <section id="tarifs" className="border-t border-border bg-surface py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
          <h2 className="section-title">
            {TARIFS.title} <span className="text-primary">{TARIFS.title_accent}</span>
          </h2>
          <p className="text-muted-foreground">{TARIFS.intro}</p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.3fr_1fr]">
          <fieldset>
            <legend className="mb-3.5 text-xs font-medium uppercase tracking-[.06em] text-muted-foreground">
              Composez votre outil
            </legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {TARIFS.options.map((o) => (
                <label key={o.id} className={box(picked.includes(o.id))}>
                  <input
                    type="checkbox"
                    checked={picked.includes(o.id)}
                    onChange={() => toggle(o.id)}
                    className="mt-1 h-4 w-4 accent-[var(--color-primary)]"
                  />
                  <span>
                    <b className="block font-display font-medium">{o.label}</b>
                    <span className="text-[13px] text-muted-foreground">{o.hint}</span>
                  </span>
                </label>
              ))}
              <div className="flex gap-3 rounded-xl border border-dashed border-border p-4 sm:col-span-2">
                <span>
                  <b className="block font-display font-medium">{TARIFS.assistant.label}</b>
                  <span className="text-[13px] text-muted-foreground">
                    {TARIFS.assistant.hint} · {TARIFS.assistant.price}
                  </span>
                </span>
              </div>
            </div>
          </fieldset>

          <div
            aria-live="polite"
            className="grid gap-3 rounded-2xl border border-border bg-background p-6 lg:sticky lg:top-24"
          >
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Votre outil</span>
              <span>
                {n} brique{n > 1 ? "s" : ""}
              </span>
            </div>
            {n === 0 ? (
              <p className="font-display text-lg">Choisissez au moins une brique.</p>
            ) : (
              <>
                <b className="font-display text-lg font-medium">{tier.kind}</b>
                <span className="text-sm text-muted-foreground">à partir de</span>
                <span className="font-display text-4xl font-medium leading-none tabular-nums">
                  {tier.price}{" "}
                  <span className="font-sans text-sm text-muted-foreground">HT, une fois</span>
                </span>
              </>
            )}
            <label className="mt-1 flex cursor-pointer items-center justify-between gap-3 border-t border-border pt-3 text-sm">
              <span>Suivi mensuel, évolutions en 2 à 3 jours</span>
              <input
                type="checkbox"
                checked={suivi}
                onChange={() => setSuivi((s) => !s)}
                className="h-[18px] w-[18px] accent-[var(--color-primary)]"
              />
            </label>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Suivi</span>
              <span>{suivi ? TARIFS.suivi : "sans suivi"}</span>
            </div>
            <button
              onClick={openModal}
              className="mt-1 min-h-12 cursor-pointer rounded-[10px] cta-btn text-[15px]"
            >
              Réserver mon audit gratuit
            </button>
            <p className="text-center text-xs text-muted-foreground">{TARIFS.fine}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-border bg-[#060606] px-8 py-7">
          <div>
            <span className="font-display text-sm text-muted-foreground">{TARIFS.band.kicker}</span>
            <h3 className="font-display text-2xl font-medium">{TARIFS.band.title}</h3>
          </div>
          <button
            onClick={openModal}
            className="min-h-12 cursor-pointer rounded-[10px] border border-border px-5 font-semibold transition-colors hover:border-foreground"
          >
            {TARIFS.band.cta}
          </button>
        </div>
      </div>
    </section>
  );
}
