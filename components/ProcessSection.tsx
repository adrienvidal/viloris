"use client";

import { Infinity as InfinityIcon } from "lucide-react";
import { PROCESS_SECTION, PROCESS_STEPS } from "@/lib/data";

export function ProcessSection() {
  return (
    <section id="processus" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="section-title max-w-3xl">
          {PROCESS_SECTION.title}{" "}
          <span className="text-primary">{PROCESS_SECTION.title_accent}</span>
        </h2>

        <ol className="mt-14 md:mt-16">
          {PROCESS_STEPS.map((s) => (
            <li
              key={s.n}
              className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-3 gap-y-2 border-t border-border py-7 md:grid-cols-[120px_1fr_1.4fr] md:gap-10 md:py-10"
            >
              <span className="font-display text-xl tabular-nums text-muted-foreground">{s.n}</span>
              <h3 className="font-display text-xl font-medium md:text-2xl">{s.title}</h3>
              <p className="col-start-2 leading-relaxed text-muted-foreground md:col-start-auto">
                {s.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-3 gap-y-2 border-y border-border py-7 md:grid-cols-[120px_1fr_1.4fr] md:gap-10 md:py-10">
          <InfinityIcon aria-hidden="true" className="h-6 w-6 self-center text-primary" />
          <h3 className="font-display text-xl font-medium md:text-2xl">
            {PROCESS_SECTION.beyond_title}
          </h3>
          <p className="col-start-2 leading-relaxed text-muted-foreground md:col-start-auto">
            {PROCESS_SECTION.beyond_description}
          </p>
        </div>
      </div>
    </section>
  );
}
