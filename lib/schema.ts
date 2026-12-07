import { BRIQUES, CABINET, META, ORG, SITE_URL } from "@/lib/data";

// Structured data (schema.org) read by search engines and AI assistants.
// Every value comes from lib/data.ts, so the markup always matches the visible page.

const ORG_ID = `${SITE_URL}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: ORG.name,
  legalName: ORG.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon-viloris.webp`,
  email: ORG.email,
  description: META.description,
  identifier: { "@type": "PropertyValue", propertyID: "SIRET", value: ORG.siret },
  address: {
    "@type": "PostalAddress",
    streetAddress: ORG.address.street,
    postalCode: ORG.address.postalCode,
    addressLocality: ORG.address.city,
    addressCountry: ORG.address.country,
  },
  areaServed: { "@type": "Country", name: "France" },
  founder: {
    "@type": "Person",
    name: ORG.founder.name,
    jobTitle: ORG.founder.jobTitle,
    sameAs: [ORG.founder.linkedin],
  },
};

export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: META.title,
  description: META.description,
  url: SITE_URL,
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "France" },
  audience: { "@type": "BusinessAudience", name: "PME" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Briques",
    itemListElement: BRIQUES.map((b) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: b.name, description: b.promise },
    })),
  },
  offers: {
    "@type": "Offer",
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: ORG.priceFrom,
      priceCurrency: "EUR",
      valueAddedTaxIncluded: false,
    },
  },
};

// No price here: the cabinet page price is still open (session of 07/12/2026).
export const cabinetServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: CABINET.meta.title,
  description: CABINET.meta.description,
  url: `${SITE_URL}/cabinets-comptables`,
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "France" },
  audience: { "@type": "BusinessAudience", name: "Cabinets d'expertise comptable" },
};

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
