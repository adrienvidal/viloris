"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { EASE_OUT, ONCE } from "@/lib/motion";

/* Counts from 0 to the value once, when it scrolls into view, or when `run` turns true if the
   parent decides. Server HTML and screen readers get the final value. */
export function CountUp({
  value,
  run,
  delay = 0,
  duration = 0.6,
}: {
  value: string;
  run?: boolean;
  delay?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, ONCE);
  const inView = run ?? seen;
  const reduce = useReducedMotion();
  const n = Number(value);
  const skip = reduce || !Number.isFinite(n);

  useEffect(() => {
    if (!skip && ref.current && !inView) ref.current.textContent = "0";
  }, [skip, inView]);

  useEffect(() => {
    if (skip || !inView) return;
    const controls = animate(0, n, {
      duration,
      delay,
      ease: EASE_OUT,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [skip, inView, n, duration, delay]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </>
  );
}
