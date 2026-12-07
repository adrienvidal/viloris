"use client";

import { EyeOff, History, Server, ShieldCheck } from "lucide-react";
import { SECURITE } from "@/lib/data";

const ICONS = { server: Server, shield: ShieldCheck, history: History, "eye-off": EyeOff };

export function Securite() {
  return (
    <section id="securite" className="border-t border-border py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1.4fr_1fr]">
          <h2 className="section-title">
            {SECURITE.title} <span className="block text-primary">{SECURITE.title_accent}</span>
          </h2>
          <p className="text-muted-foreground">{SECURITE.intro}</p>
        </div>
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITE.items.map((x) => {
            const Icon = ICONS[x.icon];
            return (
              <li key={x.title} className="grid content-start gap-2 border-t border-border pt-5">
                <Icon
                  aria-hidden="true"
                  className="mb-1 size-[22px] text-primary"
                  strokeWidth={1.8}
                />
                <h3 className="font-display text-xl font-medium">{x.title}</h3>
                <p className="text-[15px] text-muted-foreground">{x.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
