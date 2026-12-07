"use client";

import type { ReactNode } from "react";

/* Title bar of an app window: three dots, then a label or an action on the right. */
export function WindowBar({ children, size = "md" }: { children?: ReactNode; size?: "sm" | "md" }) {
  const dot = size === "sm" ? "size-2" : "size-2.5";
  return (
    <div
      className={`flex items-center gap-2 border-b border-tool-line bg-tool-raised shadow-[inset_0_1px_0_rgba(255,255,255,.5)] ${
        size === "sm" ? "px-3 py-2" : "px-3.5 py-2.5"
      }`}
    >
      {[0, 1, 2].map((d) => (
        <span key={d} className={`${dot} rounded-full bg-tool-line`} />
      ))}
      {children}
    </div>
  );
}

/* App window lit from behind by a blue glow, so it sits above the page. Decorative. */
export function AppWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="relative isolate">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 -z-10 bg-[radial-gradient(55%_55%_at_55%_45%,rgba(96,167,214,.30),transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="tool-light overflow-hidden rounded-[14px] border border-tool-line bg-tool shadow-[0_30px_70px_-25px_rgba(20,60,100,.7)]"
      >
        <WindowBar>
          <span className="ml-2.5 text-xs text-muted-foreground">{title}</span>
        </WindowBar>
        {children}
      </div>
    </div>
  );
}
