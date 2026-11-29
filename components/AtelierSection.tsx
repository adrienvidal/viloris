"use client";

import { ATELIER_SECTION, ATELIER_TOOLS } from "@/lib/data";

type Layout = (typeof ATELIER_TOOLS)[number]["layout"];

const sk = "rounded bg-[#262b31]";

// Esquisse de l'écran de chaque outil, en attendant les vraies captures
function Sketch({ layout }: { layout: Layout }) {
  switch (layout) {
    case "cockpit":
      return (
        <div className="grid h-full grid-cols-[52px_1fr] grid-rows-[auto_1fr] gap-2">
          <div className="row-span-2 grid content-start gap-1.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={`${sk} h-2.5 ${i === 1 ? "bg-primary/30" : ""}`} />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`${sk} h-9 ${i === 2 ? "bg-warm/30" : ""}`} />
            ))}
          </div>
          <div className="flex items-end gap-1.5 rounded-md bg-[#1b1f24] p-2">
            {[40, 62, 48, 75, 58, 86, 70, 92].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-sm bg-primary/40"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      );
    case "studio":
      return (
        <div className="grid h-full grid-cols-3 grid-rows-2 gap-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`rounded-md ${i === 1 ? "bg-primary/30" : i === 3 ? "bg-warm/30" : "bg-[#262b31]"}`}
            />
          ))}
        </div>
      );
    case "jobs":
      return (
        <div className="grid h-full grid-rows-5 gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="grid grid-cols-[22px_1fr_50px] items-center gap-2">
              <div className={`h-5 w-5 rounded-md ${i === 0 ? "bg-primary/30" : "bg-[#262b31]"}`} />
              <div className={`${sk} h-2`} />
              <div className={`${sk} h-2 ${i < 2 ? "bg-warm/30" : ""}`} />
            </div>
          ))}
        </div>
      );
    case "book":
      return (
        <div className="grid h-full grid-cols-[1fr_1.3fr] gap-3">
          <div className="rounded bg-gradient-to-br from-[#3b2a20] to-[#1c1612]" />
          <div className="grid content-start gap-2 pt-1">
            {[100, 85, 92, 70, 88, 60].map((w, i) => (
              <div key={i} className={`${sk} h-[7px]`} style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
      );
  }
}

export function AtelierSection() {
  return (
    <section id="atelier" className="relative border-t border-border/60 bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="text-[13px] uppercase tracking-[0.08em] text-muted-foreground">
          {ATELIER_SECTION.label}
        </div>
        <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08]">
          {ATELIER_SECTION.title}
          <span className="text-primary">{ATELIER_SECTION.title_accent}</span>
        </h2>
        <p className="mt-4 mb-12 max-w-[56ch] text-lg text-muted-foreground">
          {ATELIER_SECTION.subtitle}
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {ATELIER_TOOLS.map((tool) => (
            <figure key={tool.name} className="m-0 grid gap-2.5">
              <div
                aria-hidden="true"
                className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#2b3036] bg-[#16191d] shadow-[0_30px_60px_-20px_rgba(0,0,0,.7)]"
              >
                <div className="flex h-7 items-center gap-1.5 border-b border-[#2b3036] bg-[#1d2126] px-3 text-xs">
                  <i className="h-2 w-2 rounded-full bg-[#3a3f45]" />
                  <i className="h-2 w-2 rounded-full bg-[#3a3f45]" />
                  <i className="h-2 w-2 rounded-full bg-[#3a3f45]" />
                  <span className="ml-2 font-medium">{tool.name}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 top-7 p-4">
                  <Sketch layout={tool.layout} />
                </div>
              </div>
              <figcaption className="flex justify-between gap-3 text-sm">
                <b className="font-display font-semibold">{tool.name}</b>
                <span className="text-muted-foreground">{tool.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
