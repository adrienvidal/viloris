"use client";

import Image from "next/image";
import { CONTACT_EMAIL, FOUNDER_SECTION } from "@/lib/data";

export function FounderSection() {
  return (
    <section className="border-t border-border py-24 md:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 md:px-8 md:grid-cols-[240px_1fr]">
        <div className="w-[240px]">
          <Image
            src="/adrien-profil.webp"
            alt="Adrien Vidal à son bureau"
            width={240}
            height={300}
            className="h-[300px] w-[240px] rounded-[14px] object-cover"
          />
        </div>
        <div>
          <h2 className="mb-5 font-display text-[clamp(1.75rem,3vw,2.25rem)] font-medium">
            {FOUNDER_SECTION.title}{" "}
            <span className="text-primary">{FOUNDER_SECTION.title_accent}</span>
          </h2>
          <blockquote className="max-w-[34ch] font-display text-[clamp(1.375rem,2.4vw,1.75rem)] leading-snug">
            « {FOUNDER_SECTION.quote} »
          </blockquote>
          <p className="mt-4 text-sm text-muted-foreground">
            {FOUNDER_SECTION.signature} ·{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="tap-area text-primary underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
