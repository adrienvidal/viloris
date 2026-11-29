"use client";

import { SECURITE } from "@/lib/data";

export function Securite() {
  return (
    <section id="securite" className="border-t border-border py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
          <h2 className="section-title">
            {SECURITE.title} <span className="text-primary">{SECURITE.title_accent}</span>
          </h2>
          <p className="text-muted-foreground">{SECURITE.intro}</p>
        </div>
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITE.items.map((x) => (
            <li key={x.title} className="grid content-start gap-2 border-t border-border pt-5">
              <h3 className="font-display text-xl font-medium">{x.title}</h3>
              <p className="text-[15px] text-muted-foreground">{x.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
