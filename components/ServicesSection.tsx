"use client";

import { Bot, Globe, Wrench, Check, LucideIcon } from "lucide-react";
import { SERVICES_SECTION, SERVICES, SERVICES_LIAISON } from "@/lib/data";

const ICONS: Record<string, LucideIcon> = { Bot, Globe, Wrench };

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <div className="text-[13px] uppercase tracking-[0.08em] text-muted-foreground">
            {SERVICES_SECTION.label}
          </div>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-6xl text-balance">
            {SERVICES_SECTION.title}{" "}
            <span className="text-primary">{SERVICES_SECTION.title_accent}</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed text-balance">
            {SERVICES_SECTION.intro}
          </p>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <div
                key={service.icon}
                className="group flex flex-col rounded-2xl border border-border bg-surface/40 p-7 transition-colors hover:border-primary/40 hover:bg-surface/70"
              >
                <span className="self-start rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  {service.badge}
                </span>

                <div className="mt-5 grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold leading-snug">
                  {service.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>

                <ul className="mt-6 flex flex-col gap-2.5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm italic text-muted-foreground">{SERVICES_LIAISON}</p>
      </div>
    </section>
  );
}
