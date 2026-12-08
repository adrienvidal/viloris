"use client";

import type { CSSProperties } from "react";
import { CABINET } from "@/lib/data";
import { AppWindow } from "@/components/AppWindow";
import { TONES } from "@/components/CrmScreen";

const CELL: Record<string, { code: string; tone: string }> = {
  VA: { code: "VA", tone: "validated" },
  TE: { code: "TÉ", tone: "filed" },
  PR: { code: "PR", tone: "prepared" },
  TODO: { code: "—", tone: "todo" },
};

// On phones only the first two months show, so the grid stays readable.
const hideOnPhone = (i: number) => (i >= 2 ? "hidden sm:flex" : "flex");

/* The year fills in month by month, July to December, then the totals count up. */
/* The year fills in month by month, July to December. Plain CSS, so it starts with the
   first paint and never waits for the page's JavaScript (see .tva-cell in globals.css). */

/* Illustration of the cabinet CRM's TVA deadline grid, in the site's colours. */
export function TvaGridScreen() {
  const s = CABINET.hero_screen;

  return (
    <figure className="m-0">
      <span className="sr-only">{s.label}</span>
      <AppWindow title={s.window}>
        <div className="flex flex-col gap-3.5 p-4 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <b className="font-display text-lg font-medium sm:text-[19px]">
              {s.title}{" "}
              <span className="font-sans text-xs font-normal text-muted-foreground">{s.meta}</span>
            </b>
            <span className="flex gap-1.5 text-xs">
              {s.tabs.map((t, i) => (
                <span
                  key={t}
                  className={`rounded-full px-2.5 py-0.5 ${
                    i === 0
                      ? "bg-primary font-semibold text-primary-foreground"
                      : "border border-tool-line text-muted-foreground"
                  }`}
                >
                  {t}
                </span>
              ))}
            </span>
          </div>

          <div className="grid grid-cols-[minmax(0,2.3fr)_repeat(2,minmax(0,1fr))] items-center gap-1.5 sm:grid-cols-[minmax(0,2.3fr)_repeat(6,minmax(0,1fr))]">
            <span />
            {s.months.map((m, i) => (
              <span
                key={m}
                className={`${hideOnPhone(i)} justify-center text-[11.5px] tracking-[.08em] text-muted-foreground`}
              >
                {m}
              </span>
            ))}
            {s.rows.map((r) => (
              <div key={r.company} className="contents">
                <span className="truncate text-[13px]">{r.company}</span>
                {r.cells.map((c, i) => {
                  const cell = CELL[c];
                  return (
                    <span
                      key={s.months[i]}
                      style={{ "--col": i } as CSSProperties}
                      className={`tva-cell ${hideOnPhone(i)} h-[26px] items-center justify-center rounded-[7px] text-[11px] font-semibold tracking-[.04em] ${
                        cell ? TONES[cell.tone].chip : ""
                      }`}
                    >
                      {cell?.code}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-x-[18px] gap-y-1.5 border-t border-tool-line pt-3 text-xs text-muted-foreground">
            {s.totals.map((t) => (
              <span key={t.label}>
                <b className={TONES[t.tone].text}>{t.n}</b> {t.label}
              </span>
            ))}
          </div>
        </div>
      </AppWindow>
      <figcaption className="mt-3 text-right text-[13px] text-muted-foreground">
        {s.caption}
      </figcaption>
    </figure>
  );
}
