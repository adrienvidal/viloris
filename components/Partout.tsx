"use client";

import { PARTOUT } from "@/lib/data";

export function Partout() {
  return (
    <section className="border-t border-border bg-surface py-24 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <h2 className="section-title">
            {PARTOUT.title} <span className="text-primary">{PARTOUT.title_accent}</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">{PARTOUT.intro}</p>
          <ul className="mt-8 grid">
            {PARTOUT.points.map((p) => (
              <li key={p.title} className="border-t border-border py-4">
                <b className="block font-display text-lg font-medium">{p.title}</b>
                <span className="text-[15px] text-muted-foreground">{p.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          aria-label="Exemple d'écran sur téléphone"
          role="img"
          className="mx-auto w-full max-w-[300px] rounded-[36px] border border-[#2b3036] bg-[#0e0f11] p-3"
        >
          <div aria-hidden="true" className="grid gap-3 rounded-[26px] bg-[#16191d] px-3.5 py-5">
            <span className="font-display text-[22px] font-medium">{PARTOUT.phone.hello}</span>
            <span className="text-[11px] uppercase tracking-[.06em] text-muted-foreground">
              À valider · {PARTOUT.phone.pending.length}
            </span>
            {PARTOUT.phone.pending.map((x) => (
              <div
                key={x.title}
                className="rounded-xl border border-[#2b3036] bg-[#1d2126] p-3 text-[13px]"
              >
                <b className="font-medium">{x.title}</b> · {x.text}
              </div>
            ))}
            <span className="text-[11px] uppercase tracking-[.06em] text-muted-foreground">
              Aujourd&apos;hui
            </span>
            <div className="grid gap-1.5 text-[13px]">
              {PARTOUT.phone.today.map((t) => (
                <div key={t.label} className="flex justify-between">
                  <span className="text-muted-foreground">{t.label}</span>
                  <b className="font-medium tabular-nums">{t.n}</b>
                </div>
              ))}
            </div>
            <span className="text-center text-[11px] text-muted-foreground">
              Données d&apos;exemple
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
