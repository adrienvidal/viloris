"use client";

import { Check } from "lucide-react";
import { SERVICES_SECTION, SERVICES, SERVICES_LIAISON } from "@/lib/data";

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <h2 className="section-title">
            {SERVICES_SECTION.title}{" "}
            <span className="text-primary">{SERVICES_SECTION.title_accent}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-balance">
            {SERVICES_SECTION.intro}
          </p>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-12 md:mt-16 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div key={service.icon} className="flex flex-col border-t border-border pt-7">
              <span className="text-[13px] text-primary">{service.badge}</span>
              <h3 className="mt-3 font-display text-2xl font-medium leading-snug">
                {service.name}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{service.description}</p>
              <ul className="mt-6 flex flex-col gap-3">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-14 text-muted-foreground">{SERVICES_LIAISON}</p>
      </div>
    </section>
  );
}
