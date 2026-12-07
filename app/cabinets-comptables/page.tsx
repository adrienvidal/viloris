import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { CabinetPage } from "@/components/CabinetPage";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { CABINET, META, SITE_URL } from "@/lib/data";
import { cabinetServiceSchema, faqSchema, organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: CABINET.meta.title,
  description: CABINET.meta.description,
  alternates: { canonical: `${SITE_URL}/cabinets-comptables` },
  openGraph: {
    title: CABINET.meta.title,
    description: CABINET.meta.description,
    type: "website",
    url: `${SITE_URL}/cabinets-comptables`,
    locale: "fr_FR",
    siteName: META.siteName,
    images: [{ url: `${SITE_URL}/og`, width: 1200, height: 630, alt: CABINET.meta.title }],
  },
};

export default function CabinetsComptables() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <JsonLd schemas={[organizationSchema, cabinetServiceSchema, faqSchema(CABINET.faq.items)]} />
      <Nav />
      <CabinetPage />
      <Footer />
    </main>
  );
}
