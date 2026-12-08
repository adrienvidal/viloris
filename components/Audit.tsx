"use client";

import { ArrowRight } from "lucide-react";
import { AUDIT, CONTACT_EMAIL, CTA_LABEL } from "@/lib/data";
import { useContactModal } from "@/lib/contact-modal-context";

export function Audit() {
  const { openModal } = useContactModal();
  return (
    <section id="audit" className="pt-10 pb-24 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 rounded-[18px] border border-border bg-[radial-gradient(70%_90%_at_0%_0%,rgba(96,167,214,.12),transparent_60%)] bg-surface p-7 md:grid-cols-2 md:p-14">
          <div>
            <h2 className="mb-7 font-display text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-[1.05]">
              {AUDIT.title} <span className="text-primary">{AUDIT.title_accent}</span>
            </h2>
            <button
              onClick={openModal}
              className="group inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-[10px] cta-btn px-5 py-3.5 text-[15px]"
            >
              {CTA_LABEL}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <p className="mt-3.5 text-sm text-muted-foreground">
              {AUDIT.alt}{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="tap-area text-primary underline-offset-4 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">{AUDIT.takeaways_intro}</p>
            <ol className="mt-3.5">
              {AUDIT.takeaways.map((t, i) => (
                <li
                  key={t}
                  className="grid grid-cols-[28px_1fr] border-t border-border py-3.5 text-[15px]"
                >
                  <span className="font-display tabular-nums text-primary">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
