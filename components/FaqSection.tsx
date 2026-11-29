"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ, FAQ_SECTION } from "@/lib/data";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="questions" className="border-t border-border bg-surface py-24 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <h2 className="section-title">
            {FAQ_SECTION.title} <span className="text-primary">{FAQ_SECTION.title_accent}</span>
          </h2>
          <p className="mt-4 text-[15px] text-muted-foreground">{FAQ_SECTION.intro}</p>
        </div>

        <div className="border-b border-border">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-t border-border">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  className="grid min-h-14 w-full cursor-pointer grid-cols-[36px_1fr_20px] items-center gap-2.5 py-4 text-left"
                >
                  <span className="font-display text-[13px] tabular-nums text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-lg font-medium">{item.q}</span>
                  <Plus
                    aria-hidden="true"
                    className={`h-5 w-5 text-primary transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      role="region"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[66ch] pb-5 pl-[46px] text-muted-foreground">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
