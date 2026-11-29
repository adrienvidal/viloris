"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { BRIQUES, BRIQUES_SECTION } from "@/lib/data";
import { MockCard, MockRows } from "@/components/MockUi";

const KEY_STEP: Record<string, number> = {
  ArrowDown: 1,
  ArrowRight: 1,
  ArrowUp: -1,
  ArrowLeft: -1,
};

export function Briques() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const b = BRIQUES[i];

  const onKey = (e: KeyboardEvent) => {
    const delta = KEY_STEP[e.key] ?? 0;
    if (!delta) return;
    e.preventDefault();
    const n = (i + delta + BRIQUES.length) % BRIQUES.length;
    setI(n);
    tabs.current[n]?.focus();
  };

  return (
    <section id="outil" className="border-t border-border bg-surface py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
          <h2 className="section-title">
            {BRIQUES_SECTION.title}{" "}
            <span className="text-primary">{BRIQUES_SECTION.title_accent}</span>
          </h2>
          <p className="text-muted-foreground">{BRIQUES_SECTION.intro}</p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div
            role="tablist"
            aria-label="Briques de l'outil"
            aria-orientation="vertical"
            onKeyDown={onKey}
            className="border-t border-border"
          >
            {BRIQUES.map((x, n) => (
              <button
                key={x.name}
                ref={(el) => {
                  tabs.current[n] = el;
                }}
                role="tab"
                id={`brique-${n}`}
                aria-selected={n === i}
                aria-controls="brique-panel"
                tabIndex={n === i ? 0 : -1}
                onClick={() => setI(n)}
                className={`flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 border-b border-border px-3.5 text-left font-display text-lg font-medium transition-colors ${
                  n === i
                    ? "bg-primary/15 shadow-[inset_2px_0_0_var(--color-primary)]"
                    : "hover:bg-white/[.03]"
                } ${x.own ? "text-primary" : ""}`}
              >
                {x.name}
                <span className="hidden font-sans text-sm font-normal text-muted-foreground sm:inline">
                  {x.short}
                </span>
              </button>
            ))}
          </div>

          <div
            id="brique-panel"
            role="tabpanel"
            aria-labelledby={`brique-${i}`}
            className="grid gap-4"
          >
            <h3 className="font-display text-2xl font-medium">{b.name}</h3>
            <p className="text-muted-foreground">{b.description}</p>
            <MockCard title={b.card.title} meta={b.card.meta}>
              <MockRows rows={b.card.rows} />
            </MockCard>
          </div>
        </div>
      </div>
    </section>
  );
}
