import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { FAQ, META, SHOW_TARIFS, SITE_URL } from "@/lib/data";
import { faqSchema, organizationSchema, serviceSchema } from "@/lib/schema";

// Below-fold sections — lazy-loaded to reduce initial JS bundle
const Journee = dynamic(() => import("@/components/Journee").then((m) => ({ default: m.Journee })));
const Briques = dynamic(() => import("@/components/Briques").then((m) => ({ default: m.Briques })));
const Realisation = dynamic(() =>
  import("@/components/Realisation").then((m) => ({ default: m.Realisation })),
);
const Partout = dynamic(() => import("@/components/Partout").then((m) => ({ default: m.Partout })));
const ProcessSection = dynamic(() =>
  import("@/components/ProcessSection").then((m) => ({ default: m.ProcessSection })),
);
const Tarifs = dynamic(() => import("@/components/Tarifs").then((m) => ({ default: m.Tarifs })));
const Securite = dynamic(() =>
  import("@/components/Securite").then((m) => ({ default: m.Securite })),
);
const FaqSection = dynamic(() =>
  import("@/components/FaqSection").then((m) => ({ default: m.FaqSection })),
);
const FounderSection = dynamic(() =>
  import("@/components/FounderSection").then((m) => ({ default: m.FounderSection })),
);
const Audit = dynamic(() => import("@/components/Audit").then((m) => ({ default: m.Audit })));
const Footer = dynamic(() => import("@/components/Footer").then((m) => ({ default: m.Footer })));

const StickyCtaBar = dynamic(() =>
  import("@/components/StickyCtaBar").then((m) => ({ default: m.StickyCtaBar })),
);
const BackToTop = dynamic(() =>
  import("@/components/BackToTop").then((m) => ({ default: m.BackToTop })),
);

export const metadata: Metadata = {
  title: META.title,
  description: META.description,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: META.og.title,
    description: META.og.description,
    type: "website",
    url: SITE_URL,
    locale: "fr_FR",
    siteName: META.siteName,
    images: [{ url: `${SITE_URL}/og`, width: 1200, height: 630, alt: META.og.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: META.og.title,
    description: META.og.description,
    images: [`${SITE_URL}/og`],
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <JsonLd schemas={[organizationSchema, serviceSchema, faqSchema(FAQ)]} />
      <Nav />
      <Hero />
      <Journee />
      <Briques />
      <Realisation />
      <Partout />
      <ProcessSection />
      {SHOW_TARIFS && <Tarifs />}
      <Securite />
      <FaqSection />
      <FounderSection />
      <Audit />
      <Footer />
      <StickyCtaBar />
      <BackToTop />
      <SpeedInsights />
    </main>
  );
}
