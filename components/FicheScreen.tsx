"use client";

import { CABINET } from "@/lib/data";
import { AppWindow } from "@/components/AppWindow";

const f = CABINET.serre.fiche;

/* Numbered marker matching the notes beside the screen. */
function Pin({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-3 -right-2.5 z-10 grid size-6 place-items-center rounded-full bg-[#60a7d6] text-xs font-semibold text-[#0f1318] shadow-[0_0_0_5px_rgba(96,167,214,.28)]"
    >
      {n}
    </span>
  );
}

const card = "relative rounded-xl border border-tool-line bg-tool-top px-4 py-3.5";
const cardTitle = "mb-1.5 flex justify-between text-[13px] font-semibold";

/* Illustration of the cabinet CRM's client file, in the site's tool colours. */
export function FicheScreen() {
  return (
    <div role="img" aria-label={f.label}>
      <AppWindow title={f.window}>
        <div className="grid gap-4 p-4 sm:px-[22px] sm:pt-5 sm:pb-[22px]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <b className="font-display text-[21px] font-semibold tracking-[-0.01em]">{f.client}</b>
            <span className="text-xs text-muted-foreground">{f.meta}</span>
            <span className="rounded-full bg-tool-ok/13 px-2.5 py-0.5 text-xs font-medium text-tool-ok">
              ● {f.status}
            </span>
          </div>

          <div className="relative grid grid-cols-2 gap-2 sm:grid-cols-5">
            <Pin n={1} />
            {f.tiles.map((t, i) => (
              <div
                key={t.label}
                className={`grid gap-0.5 rounded-[10px] border border-tool-line bg-tool-top px-3 py-2 ${
                  i === 4 ? "hidden sm:grid" : ""
                }`}
              >
                <span className="text-[10.5px] tracking-[0.06em] text-muted-foreground uppercase">
                  {t.label}
                </span>
                <span
                  className={`text-sm font-semibold ${"ok" in t && t.ok ? "text-tool-ok" : ""}`}
                >
                  {t.value}
                </span>
              </div>
            ))}
          </div>

          <div className="grid gap-3.5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div className={card}>
              <Pin n={2} />
              <p className={cardTitle}>
                {f.dues_title}
                <span className="font-normal text-muted-foreground">{f.dues_meta}</span>
              </p>
              <ul>
                {f.dues.map((d) => (
                  <li
                    key={d.label}
                    className="flex items-center justify-between gap-2.5 border-t border-[#dfe6ec] py-2 first:border-t-0"
                  >
                    <span>
                      <span className="block text-[13.5px] font-medium">{d.label}</span>
                      <span className="text-xs text-muted-foreground">{d.date}</span>
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-medium whitespace-nowrap ${
                        d.soon ? "bg-tool-warn/14 text-tool-warn" : "bg-[#e6edf3] text-primary"
                      }`}
                    >
                      {d.left}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={card}>
              <Pin n={3} />
              <p className={cardTitle}>
                {f.log_title}
                <span className="font-normal text-muted-foreground">{f.log_meta}</span>
              </p>
              <ul>
                {f.log.map((l) => (
                  <li
                    key={l.kind}
                    className="grid grid-cols-[28px_1fr] gap-2.5 border-t border-[#dfe6ec] py-2 first:border-t-0"
                  >
                    <span className="grid size-7 place-items-center rounded-full bg-primary text-[10.5px] font-semibold text-primary-foreground">
                      {l.who}
                    </span>
                    <span>
                      <span className="text-xs text-muted-foreground">{l.kind}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-tool-ink-soft">
                        {l.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex flex-wrap gap-2 border-t border-dashed border-tool-line pt-2.5">
                {f.history.map((h) => (
                  <span
                    key={h}
                    className="rounded-md bg-[#e6edf3] px-2 py-0.5 text-[11.5px] text-muted-foreground"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AppWindow>
    </div>
  );
}
