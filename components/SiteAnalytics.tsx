"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

// Opening the site once with ?notrack=1 marks this browser: its visits are no longer counted.
// ?notrack=0 removes the mark.
const OPT_OUT_KEY = "viloris-notrack";

function beforeSend(event: BeforeSendEvent) {
  try {
    const flag = new URL(event.url).searchParams.get("notrack");
    if (flag === "1") localStorage.setItem(OPT_OUT_KEY, "1");
    if (flag === "0") localStorage.removeItem(OPT_OUT_KEY);
    if (localStorage.getItem(OPT_OUT_KEY) === "1") return null;
  } catch {
    // Storage blocked (strict private mode): count the visit as usual.
  }
  return event;
}

export function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
