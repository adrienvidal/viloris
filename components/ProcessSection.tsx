"use client";

import { PROCESS_SECTION, PROCESS_STEPS } from "@/lib/data";

export function ProcessSection() {
  return (
    <section id="methode" className="border-t border-border py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1.4fr_1fr]">
          <h2 className="section-title">
            {PROCESS_SECTION.title}{" "}
            <span className="block text-primary">{PROCESS_SECTION.title_accent}</span>
          </h2>
          <p className="text-muted-foreground">{PROCESS_SECTION.intro}</p>
        </div>
        <ol className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((s, n) => (
            <li key={s.title} className="grid content-start gap-2">
              <div aria-hidden="true" className="mb-2 flex items-center gap-3">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full border border-primary font-display text-[15px] ${
                    n === PROCESS_STEPS.length - 1
                      ? "bg-primary text-primary-foreground"
                      : "text-primary"
                  }`}
                >
                  {n + 1}
                </span>
                {n < PROCESS_STEPS.length - 1 && <span className="h-px flex-1 bg-border" />}
              </div>
              <span className="text-sm text-muted-foreground">{s.when}</span>
              <h3 className="font-display text-xl font-medium">{s.title}</h3>
              <p className="text-[15px] text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
