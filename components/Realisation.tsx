"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MotionConfig, motion } from "framer-motion";
import { EASE_OUT, ONCE } from "@/lib/motion";
import { CountUp } from "@/components/CountUp";
import { REALISATION as R } from "@/lib/data";
import { CrmScreen } from "@/components/CrmScreen";

/* Results reveal once: each figure fades up after the previous one, then the note. */
const RESULTS = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const RESULT = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

/* "3 h" counts its number up and keeps its unit; a figure without a number stays as is. */
function Figure({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  if (!m) return <>{value}</>;
  return (
    <>
      <CountUp value={m[1]} />
      {m[2]}
    </>
  );
}

const label = "font-mono text-[11.5px] tracking-[0.12em] text-muted-foreground uppercase";
const arrow =
  "grid h-11 w-11 cursor-pointer place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground";

export function Realisation() {
  const [i, setI] = useState(0);
  const c = R.clients[i];
  const many = R.clients.length > 1;
  const go = (d: number) => setI((i + d + R.clients.length) % R.clients.length);

  return (
    <section id="realisation" className="border-t border-border py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 grid items-end gap-6 md:mb-14 md:grid-cols-[1.2fr_1fr] md:gap-14">
          <h2 className="section-title">
            {R.title} <span className="text-primary">{R.title_accent}</span>
          </h2>
          <p className="text-muted-foreground md:text-[17px]">{R.intro}</p>
        </div>

        <div
          aria-live="polite"
          className="grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-[320px_minmax(0,1fr)]"
        >
          <div className="flex flex-col gap-5 border-b border-border px-5 py-6 sm:px-8 sm:py-9 lg:border-r lg:border-b-0">
            <div className="flex items-center gap-3.5">
              {c.photo && (
                <Image
                  src={c.photo}
                  alt=""
                  width={60}
                  height={60}
                  className="h-[60px] w-[60px] rounded-full object-cover"
                />
              )}
              <div>
                <p className="font-semibold">{c.person}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{c.role}</p>
              </div>
            </div>
            {c.results.length > 0 && (
              <div className="border-t border-border pt-5">
                {/* Side by side on phones to save height, stacked in the narrow desktop column. */}
                {/* Visitors who ask for less motion get the fade without the rise. */}
                <MotionConfig reducedMotion="user">
                  <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={ONCE}
                    variants={RESULTS}
                  >
                    <ul className="grid grid-cols-2 gap-x-5 gap-y-5 lg:grid-cols-1">
                      {c.results.map((r) => (
                        <motion.li key={r.label} variants={RESULT}>
                          <p>
                            <span className="block font-display text-5xl leading-none font-medium tracking-[-0.03em] text-primary tabular-nums">
                              <Figure value={r.n} />
                            </span>{" "}
                            <span className="mt-2 block text-[15px] leading-snug">{r.label}</span>
                          </p>
                        </motion.li>
                      ))}
                    </ul>
                    <motion.p variants={RESULT} className="mt-4 text-sm text-muted-foreground">
                      {c.results_note}
                    </motion.p>
                  </motion.div>
                </MotionConfig>
              </div>
            )}
            {c.logo && (
              <div className="border-t border-border pt-5">
                <Image
                  src={c.logo}
                  alt={c.company}
                  width={150}
                  height={44}
                  className="h-11 w-auto"
                />
                <p className="mt-3 text-sm text-muted-foreground">{c.sector}</p>
              </div>
            )}
            <div className="border-t border-border pt-5">
              <p className={label}>{R.bricks_label}</p>
              <p className="mt-2 text-[15px]">{c.bricks}</p>
              <p className="mt-1 text-sm leading-normal text-muted-foreground">{c.detail}</p>
            </div>
            <Link
              href={c.link.href}
              className="flex min-h-11 items-center text-[15px] font-medium hover:text-primary lg:mt-auto"
            >
              {c.link.label}
            </Link>
          </div>

          <div className="flex min-w-0 flex-col justify-center gap-3 bg-[radial-gradient(60%_60%_at_100%_0%,rgba(96,167,214,.12),transparent_70%)] px-5 pt-5 pb-5 sm:px-9 sm:pt-8 sm:pb-6">
            {c.quote ? (
              <blockquote className="font-display text-[clamp(1.375rem,2.3vw,1.875rem)] leading-snug text-balance">
                « {c.quote} »
              </blockquote>
            ) : c.screen ? (
              <CrmScreen screen={c.screen} />
            ) : (
              <figure className="m-0">
                <div className="overflow-hidden rounded-[10px] border border-border bg-[#f4f5f7] shadow-[0_24px_50px_-24px_rgba(0,0,0,.8)]">
                  <Image
                    {...c.shots.header}
                    unoptimized
                    className="hidden h-auto w-full border-b border-[#dfe2e6] sm:block"
                  />
                  {/* On phones the focus shot keeps its left part at near full size */}
                  <div className="flex justify-start pt-2 pb-1 sm:justify-center">
                    <Image
                      {...c.shots.focus}
                      unoptimized
                      className="h-auto w-[440px] max-w-none sm:w-[606px] sm:max-w-full"
                    />
                  </div>
                </div>
                <figcaption className="mt-2.5 flex flex-wrap justify-between gap-x-4 gap-y-1 text-[13px] text-muted-foreground">
                  <span className="hidden sm:inline">{c.shots.label}</span>
                  <span>{R.caption}</span>
                </figcaption>
              </figure>
            )}
          </div>
        </div>

        {many && (
          <div className="mt-6 flex items-center justify-between gap-4">
            <ul className="flex gap-6">
              {R.clients.map((x, n) => (
                <li
                  key={x.company}
                  className={`border-t-2 pt-2.5 font-mono text-[11px] tracking-[0.12em] uppercase ${
                    n === i
                      ? "border-primary text-foreground"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {x.company}
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label={R.prev} className={arrow}>
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={R.next} className={arrow}>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
