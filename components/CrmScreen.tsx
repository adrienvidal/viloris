"use client";

import { REALISATION } from "@/lib/data";

type Screen = (typeof REALISATION.clients)[number]["screen"];

// One colour per declaration status, taken from the site palette.
const TONES: Record<string, { bar: string; text: string; chip: string }> = {
  todo: {
    bar: "bg-[#3a4552]",
    text: "text-foreground",
    chip: "bg-muted-foreground/12 text-muted-foreground",
  },
  prepared: { bar: "bg-[#c8b6ff]", text: "text-[#c8b6ff]", chip: "bg-[#c8b6ff]/14 text-[#c8b6ff]" },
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
      <div
        aria-hidden="true"
        className="overflow-hidden rounded-[14px] border border-[#303a46] bg-[#11161c] shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)]"
      >
        <div className="flex items-center gap-2 border-b border-[#252e38] bg-surface px-3.5 py-2.5">
          {[0, 1, 2].map((d) => (
            <span key={d} className="size-2.5 rounded-full bg-[#303a46]" />
          ))}
          <span className="ml-2.5 text-xs text-muted-foreground">{s.window}</span>
        </div>

        <div className="flex">
          <nav className="hidden w-[170px] shrink-0 whitespace-nowrap flex-col gap-0.5 border-r border-[#252e38] px-2.5 py-4 text-[13px] text-muted-foreground md:flex">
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
                        : "border border-[#303a46] text-muted-foreground"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </span>
            </div>

            <div className="grid gap-2.5">
              <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full">
                {s.progress.map((p) => (
                  <span
                    key={p.label}
                    className={TONES[p.tone].bar}
                    style={{ flexGrow: p.n / total }}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-muted-foreground">
                {s.progress.map((p) => (
                  <span key={p.label}>
                    <b className={TONES[p.tone].text}>{p.n}</b> {p.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-[#252e38] pt-3">
              <div className="mb-1.5 flex justify-between gap-3 text-xs text-muted-foreground">
                <span>{s.list_title}</span>
                <span className="hidden sm:inline">{s.list_meta}</span>
              </div>
              <ul>
                {s.rows.map((r, i) => (
                  <li
                    key={r.company}
                    className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-2.5 text-sm sm:grid-cols-[minmax(0,1fr)_auto_auto] ${
                      i < s.rows.length - 1 ? "border-b border-[#1f2731]" : ""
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

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#303a46] bg-surface px-3.5 py-3 text-[13px]">
              <span>
                <b className="font-semibold">{s.letters.label}</b>{" "}
                <span className="text-muted-foreground">· {s.letters.detail}</span>
              </span>
              <span className="font-semibold text-primary">{s.letters.link}</span>
            </div>
          </div>
        </div>
      </div>

      <ol className="mt-3.5 flex flex-wrap gap-2">
        {s.notes.map((note, i) => (
          <li
            key={note}
            className="rounded-full border border-primary/45 px-3 py-1.5 text-[13px] text-[#cfe6f5]"
          >
            {i + 1} · {note}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-right text-[13px] text-muted-foreground">
        {s.caption}
      </figcaption>
    </figure>
  );
}
