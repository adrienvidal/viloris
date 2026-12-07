"use client";

import { motion } from "framer-motion";
import { REALISATION } from "@/lib/data";
import { EASE_OUT, ONCE } from "@/lib/motion";
import { AppWindow } from "@/components/AppWindow";

type Screen = (typeof REALISATION.clients)[number]["screen"];

// One colour per declaration status, taken from the site palette.
export const TONES: Record<string, { bar: string; text: string; chip: string }> = {
  todo: {
    bar: "bg-[#3a4552]",
    text: "text-foreground",
    chip: "bg-muted-foreground/12 text-muted-foreground",
  },
  prepared: {
    bar: "bg-[#c8b6ff]",
    text: "text-tool-violet",
    chip: "bg-tool-violet/12 text-tool-violet",
  },
  filed: { bar: "bg-primary", text: "text-primary", chip: "bg-primary/14 text-primary" },
  validated: {
    bar: "bg-[var(--accent-mint)]",
    text: "text-[var(--accent-mint)]",
    chip: "bg-[var(--accent-mint)]/12 text-[var(--accent-mint)]",
  },
};

/* Illustration of the cabinet's CRM, drawn in the site's colours from its real features. */
export function CrmScreen({ screen: s }: { screen: Screen }) {
  const total = s.progress.reduce((sum, p) => sum + p.n, 0);

  return (
    <figure className="m-0">
      <AppWindow title={s.window}>
        <div className="flex">
          <nav className="hidden w-[170px] shrink-0 whitespace-nowrap flex-col gap-0.5 border-r border-tool-line bg-tool-raised px-2.5 py-4 text-[13px] text-muted-foreground md:flex">
            {s.nav.map((item, i) => (
              <span
                key={item}
                className={`rounded-lg px-2.5 py-2 ${i === s.active ? "bg-primary/14 text-foreground" : ""}`}
              >
                {item}
              </span>
            ))}
          </nav>

          <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:px-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <b className="font-display text-xl font-medium">{s.title}</b>
              <span className="flex gap-1.5 text-xs">
                {s.tabs.map((t, i) => (
                  <span
                    key={t}
                    className={`rounded-full px-2.5 py-0.5 ${
                      i === 0
                        ? "bg-primary font-semibold text-primary-foreground"
                        : "border border-tool-line text-muted-foreground"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </span>
            </div>

            <div className="grid gap-2.5">
              {/* The year's progress fills from left to right, once. */}
              {/* The trigger sits on the frame: a fully clipped bar never counts as visible. */}
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={ONCE}
                className="h-2.5 overflow-hidden rounded-full"
              >
                <motion.div
                  variants={{
                    hidden: { clipPath: "inset(0 100% 0 0)" },
                    show: { clipPath: "inset(0 0% 0 0)" },
                  }}
                  transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.15 }}
                  className="flex h-full gap-0.5"
                >
                  {s.progress.map((p) => (
                    <span
                      key={p.label}
                      className={TONES[p.tone].bar}
                      style={{ flexGrow: p.n / total }}
                    />
                  ))}
                </motion.div>
              </motion.div>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-muted-foreground">
                {s.progress.map((p) => (
                  <span key={p.label}>
                    <b className={TONES[p.tone].text}>{p.n}</b> {p.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-tool-line pt-3">
              <div className="mb-1.5 flex justify-between gap-3 text-xs text-muted-foreground">
                <span>{s.list_title}</span>
                <span className="hidden sm:inline">{s.list_meta}</span>
              </div>
              <ul>
                {s.rows.map((r, i) => (
                  <li
                    key={r.company}
                    className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-2.5 text-sm sm:grid-cols-[minmax(0,1fr)_auto_auto] ${
                      i < s.rows.length - 1 ? "border-b border-tool-line" : ""
                    }`}
                  >
                    <span className="col-span-2 min-w-0 sm:col-span-1">
                      {r.company} <span className="text-muted-foreground">· {r.what}</span>
                    </span>
                    <span className="text-[13px] text-muted-foreground">
                      {r.date} ·{" "}
                      {"soon" in r && r.soon ? (
                        <b className="font-medium text-foreground">{r.left}</b>
                      ) : (
                        r.left
                      )}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs whitespace-nowrap ${TONES[r.tone].chip}`}
                    >
                      ● {r.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-tool-line bg-tool-raised px-3.5 py-3 text-[13px]">
              <span>
                <b className="font-semibold">{s.letters.label}</b>{" "}
                <span className="text-muted-foreground">· {s.letters.detail}</span>
              </span>
              <span className="font-semibold text-primary">{s.letters.link}</span>
            </div>
          </div>
        </div>
      </AppWindow>

      <ol className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {s.notes.map((note, i) => (
          <li key={note} className="flex items-center gap-2 text-[13px] text-muted-foreground">
            <span className="grid size-5 place-items-center rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
              {i + 1}
            </span>
            {note}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-right text-[13px] text-muted-foreground">
        {s.caption}
      </figcaption>
    </figure>
  );
}
