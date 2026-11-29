"use client";

import Image from "next/image";
import Link from "next/link";
import { REALISATION } from "@/lib/data";

// Les trois captures en éventail : en haut à gauche, à droite, puis devant en bas
const SHOT_POSITIONS = [
  "top-0 left-0 w-[66%]",
  "top-[16%] right-0 w-[66%]",
  "bottom-0 left-[12%] w-[60%]",
];

export function Realisation() {
  return (
    <section id="realisation" className="border-t border-border py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
          <h2 className="section-title">
            {REALISATION.title} <span className="text-primary">{REALISATION.title_accent}</span>
          </h2>
          <p className="text-muted-foreground">{REALISATION.intro}</p>
        </div>

        <div className="grid gap-10 rounded-2xl border border-border bg-surface p-6 md:grid-cols-[240px_1fr] md:gap-11 md:p-10">
          <div className="grid content-start gap-3 border-b border-border pb-6 md:border-r md:border-b-0 md:pr-7 md:pb-0">
            <b className="font-display text-lg font-medium">{REALISATION.person}</b>
            <span className="text-sm text-muted-foreground">{REALISATION.role}</span>
            <span className="font-display text-xl font-semibold tracking-[.02em] text-[#d8d1c9]">
              SERRE
            </span>
            <span className="border-t border-border pt-3 text-[13px] text-muted-foreground">
              {REALISATION.tool}
            </span>
            <Link
              href={REALISATION.link.href}
              className="mt-2 text-[15px] font-medium hover:text-primary"
            >
              {REALISATION.link.label}
            </Link>
          </div>
          <div>
            {REALISATION.quote && (
              <blockquote className="mb-7 font-display text-[clamp(1.375rem,2.3vw,1.75rem)] leading-snug">
                « {REALISATION.quote} »
              </blockquote>
            )}
            <figure className="m-0">
              <div className="relative aspect-[16/11]">
                {REALISATION.images.map((img, n) => (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    width={1440}
                    height={900}
                    sizes="(max-width: 768px) 70vw, 560px"
                    className={`absolute h-auto rounded-[10px] border border-border shadow-[0_30px_60px_-20px_rgba(0,0,0,.8)] ${SHOT_POSITIONS[n]}`}
                  />
                ))}
              </div>
              <figcaption className="mt-3 text-right text-xs text-muted-foreground">
                {REALISATION.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
