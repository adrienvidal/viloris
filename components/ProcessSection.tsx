"use client";

import { PROCESS_SECTION, PROCESS_STEPS } from "@/lib/data";

export function ProcessSection() {
  return (
    <section id="methode" className="border-t border-border py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
          <h2 className="section-title">
            {PROCESS_SECTION.title}{" "}
            <span className="text-primary">{PROCESS_SECTION.title_accent}</span>
          </h2>
          <p className="text-muted-foreground">{PROCESS_SECTION.intro}</p>
        </div>
        <ol className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((s, n) => (
            <li key={s.title} className="grid content-start gap-2 border-t border-border pt-5">
              <span className="font-display text-sm text-muted-foreground">
                {n + 1} · {s.when}
              </span>
              <h3 className="font-display text-xl font-medium">{s.title}</h3>
              <p className="text-[15px] text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
