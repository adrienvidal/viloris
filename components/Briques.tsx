"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import { BRIQUES, BRIQUES_SECTION as S } from "@/lib/data";
import { useContactModal } from "@/lib/contact-modal-context";

type Brique = (typeof BRIQUES)[number];

const KEY_STEP: Record<string, number> = {
  ArrowDown: 1,
  ArrowRight: 1,
  ArrowUp: -1,
  ArrowLeft: -1,
};

const label = "font-mono text-[10.5px] tracking-[0.12em] text-muted-foreground uppercase";
const chip = "inline-flex items-center gap-2 rounded-md border border-border text-[#e4ded7]";

function Panel({ b }: { b: Brique }) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] tracking-[0.1em] text-primary uppercase">
          <span aria-hidden="true">● </span>
          {S.card_prefix} · {b.name}
        </span>
        {S.price && (
          <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">
            dès {S.price} € HT / mois
          </span>
        )}
      </div>
      <h3 className="mt-4 font-display text-[clamp(1.375rem,2.2vw,1.875rem)] leading-[1.18] text-balance">
        {b.promise}
      </h3>
      <p className="mt-3.5 text-[15px] leading-relaxed text-muted-foreground">{b.description}</p>

      <p className={`mt-6 ${label}`}>{S.labels.missions}</p>
      <ul className="mt-2.5 flex flex-wrap gap-2">
        {b.missions.map((m) => (
          <li key={m} className={`${chip} px-3 py-1.5 text-[13px]`}>
            <Check aria-hidden="true" className="h-3 w-3 text-[#9fd6bb]" strokeWidth={3} />
            {m}
          </li>
        ))}
      </ul>

      <p className={`mt-6 ${label}`}>{S.labels.example}</p>
      <div className="tool-light mt-2.5 rounded-lg border border-border bg-tool px-4 py-3.5">
        <p className="font-mono text-[10.5px] tracking-[0.08em] text-primary uppercase">
          {b.example.from}
        </p>
        <p className="mt-1.5 text-[14.5px] leading-normal">{b.example.ask}</p>
      </div>
      <p className="tool-light mt-2 rounded-lg border border-border bg-tool px-4 py-3.5 text-[14.5px] leading-relaxed text-tool-ink-soft">
        {b.example.done}{" "}
        <strong className="font-semibold text-foreground">{b.example.decide}</strong>
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
        <span className={`mr-2 ${label}`}>{S.labels.tools}</span>
        {b.tools.map((t) => (
          <span key={t} className={`${chip} px-2.5 py-1 text-[12.5px]`}>
            {t}
          </span>
        ))}
      </div>
    </>
  );
}

const panelBox =
  "rounded-t-none rounded-b-[14px] border border-t-2 border-border border-t-primary bg-card";

export function Briques() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { openModalWith } = useContactModal();

  const onKey = (e: KeyboardEvent) => {
    const delta = KEY_STEP[e.key] ?? 0;
    if (!delta) return;
    e.preventDefault();
    const n = (i + delta + BRIQUES.length) % BRIQUES.length;
    setI(n);
    tabs.current[n]?.focus();
  };

  return (
    <section
      id="outil"
      className="border-t border-border bg-surface bg-[radial-gradient(45%_60%_at_100%_0%,rgba(96,167,214,.12),transparent_70%)] py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 grid items-end gap-6 md:mb-14 md:grid-cols-[1.2fr_1fr] md:gap-14">
          <h2 className="section-title">
            {S.title} <span className="text-primary lg:block">{S.title_accent}</span>
          </h2>
          <div>
            <p className="text-muted-foreground md:text-[17px]">{S.intro}</p>
            <p className="mt-4 text-[15px] text-[#e4ded7]">{S.tools_intro}</p>
            <ul className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {S.tools.map((t) => (
                <li key={t} className={`${chip} px-2.5 py-1 text-[13px]`}>
                  {t}
                </li>
              ))}
              <li className="px-1 text-[13px] text-muted-foreground">{S.tools_more}</li>
            </ul>
            {S.price && (
              <p className="mt-3.5 font-mono text-[13px] text-[#e4ded7]">
                Dès {S.price} € HT par mois, par brique.
              </p>
            )}
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
          <div className="min-w-0 border-t border-border">
            <div
              role="tablist"
              aria-label="Briques de l'outil"
              aria-orientation="vertical"
              onKeyDown={onKey}
            >
              {BRIQUES.map((x, n) => {
                const on = n === i;
                return (
                  <div key={x.name}>
                    <button
                      ref={(el) => {
                        tabs.current[n] = el;
                      }}
                      role="tab"
                      id={`brique-${n}`}
                      aria-selected={on}
                      aria-controls="brique-panel"
                      tabIndex={on ? 0 : -1}
                      onClick={() => setI(n)}
                      className={`flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 border-b border-border px-1 text-left font-display text-lg transition-colors lg:border-l-2 lg:px-4 ${
                        on
                          ? "text-primary lg:border-l-primary lg:bg-surface-elevated lg:text-foreground"
                          : "hover:bg-white/[.03] lg:border-l-transparent"
                      }`}
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          aria-hidden="true"
                          className={`hidden h-[7px] w-[7px] rounded-full lg:block ${on ? "bg-primary" : "bg-[#3d5f75]"}`}
                        />
                        {x.name}
                      </span>
                      <span className="hidden text-right font-sans text-sm text-muted-foreground lg:inline">
                        {x.short}
                      </span>
                      <span aria-hidden="true" className="text-muted-foreground lg:hidden">
                        {on ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    {on && (
                      <div className={`mt-0 mb-2 px-[18px] py-5 lg:hidden ${panelBox}`}>
                        <Panel b={x} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => openModalWith(S.own.service)}
              className="group flex min-h-16 w-full cursor-pointer items-center gap-4 border-b border-dashed border-[#384350] px-1 text-left lg:px-4"
            >
              <Plus aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
              <span className="font-display text-lg whitespace-nowrap text-primary">
                {S.own.name}
              </span>
              <span className="hidden text-sm text-muted-foreground sm:inline">{S.own.text}</span>
              <span className="text-sm text-muted-foreground sm:hidden">{S.own.short}</span>
              <ArrowRight
                aria-hidden="true"
                className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
              />
            </button>
          </div>

          <div
            id="brique-panel"
            role="tabpanel"
            aria-labelledby={`brique-${i}`}
            className={`hidden min-w-0 px-[30px] pt-7 pb-6 lg:block ${panelBox}`}
          >
            <Panel b={BRIQUES[i]} />
          </div>
        </div>
      </div>
    </section>
  );
}
