"use client";

import type { ReactNode } from "react";
import { Check } from "lucide-react";
import type { Chip, UiRow } from "@/lib/data";

/* Petites interfaces d'exemple, réutilisées dans toute la page pour montrer l'outil en action */

const CHIP: Record<Chip, string> = {
  neutral: "bg-[#26231f] text-muted-foreground",
  info: "bg-primary/15 text-[#8cc3e6]",
  ok: "bg-[#7fc3a2]/15 text-[#9fd6bb]",
  alert: "bg-[#e59a8f]/15 text-[#e59a8f]",
};

export function MockCard({
  title,
  meta,
  children,
  foot,
  className = "",
}: {
  title: string;
  meta?: string;
  children: ReactNode;
  foot?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-[#2b3036] bg-[#16191d] shadow-[0_30px_60px_-24px_rgba(0,0,0,.75)] ${className}`}
    >
      <div className="flex h-9 items-center justify-between gap-3 border-b border-[#2b3036] bg-[#1d2126] px-3.5 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2 font-medium text-foreground">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
          {title}
        </span>
        {meta && <span>{meta}</span>}
      </div>
      <div className="grid gap-2.5 px-4 py-3.5 text-[13.5px]">{children}</div>
      {foot && (
        <div className="flex justify-between gap-3 border-t border-[#2b3036] px-4 py-2.5 text-xs text-muted-foreground">
          {foot}
        </div>
      )}
    </div>
  );
}

export function MockRows({ rows }: { rows: UiRow[] }) {
  return (
    <div className="grid">
      {rows.map((r) => (
        <div
          key={r.label}
          className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto] items-center gap-2.5 border-b border-[#22262b] py-2 last:border-b-0"
        >
          <span>{r.label}</span>
          <span className="text-muted-foreground">{r.detail}</span>
          {r.chip ? (
            <span
              className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] ${CHIP[r.chip.tone]}`}
            >
              {r.chip.label}
            </span>
          ) : (
            <span />
          )}
        </div>
      ))}
    </div>
  );
}

export function MockChecks({ items }: { items: { label: string; done: boolean }[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((c) => (
        <li
          key={c.label}
          className={`flex items-start gap-2 ${c.done ? "" : "text-muted-foreground"}`}
        >
          <span
            aria-hidden="true"
            className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full text-[10px] ${
              c.done ? "bg-[#7fc3a2]/15 text-[#9fd6bb]" : "bg-[#26231f]"
            }`}
          >
            {c.done && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
          </span>
          <span>
            <span className="sr-only">{c.done ? "Fait : " : "À venir : "}</span>
            {c.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
