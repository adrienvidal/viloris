"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { EASE_OUT, ONCE } from "@/lib/motion";

/* Counts from 0 to the value once, when it scrolls into view. Server HTML and screen readers get the final value. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, ONCE);
  const reduce = useReducedMotion();
  const n = Number(value);
  const skip = reduce || !Number.isFinite(n);

  useEffect(() => {
    if (!skip && ref.current && !inView) ref.current.textContent = "0";
  }, [skip, inView]);

  useEffect(() => {
    if (skip || !inView) return;
    const controls = animate(0, n, {
      duration: 0.6,
      ease: EASE_OUT,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [skip, inView, n]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </>
  );
}
