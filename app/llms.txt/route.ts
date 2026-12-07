import {
  BRIQUES,
  CABINET,
  CALENDLY_URL,
  FAQ,
  HERO,
  LLMS,
  META,
  ORG,
  PROCESS_STEPS,
  SITE_URL,
} from "@/lib/data";

// Plain-text summary of the site for AI assistants (https://llmstxt.org).
// Built from lib/data.ts so it never drifts from the visible pages.
export const dynamic = "force-static";

function build(): string {
  const price = ORG.priceFrom.toLocaleString("fr-FR").replace(/\s/g, " ");
  return [
    `# ${ORG.name}`,
    "",
    `> ${META.description}`,
    "",
    `## ${LLMS.offer}`,
    "",
    HERO.description,
    "",
    `## ${LLMS.bricks}`,
    "",
    ...BRIQUES.map((b) => `- **${b.name}** : ${b.promise} ${b.description}`),
    "",
    `## ${LLMS.method}`,
    "",
    ...PROCESS_STEPS.map((s, i) => `${i + 1}. **${s.title}** (${s.when}) : ${s.body}`),
    "",
    `## ${LLMS.pricing}`,
    "",
    LLMS.pricingLine(price),
    "",
    `## ${LLMS.pages}`,
    "",
    `- [Accueil](${SITE_URL}/) : ${META.description}`,
    `- [${CABINET.meta.title}](${SITE_URL}/cabinets-comptables) : ${CABINET.description}`,
    "",
    `## ${LLMS.faq}`,
    "",
    ...FAQ.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    `## ${LLMS.contact}`,
    "",
    `- Email : ${ORG.email}`,
    `- Audit gratuit de 30 minutes : ${CALENDLY_URL}`,
    `- ${ORG.founder.name}, ${ORG.founder.jobTitle.toLowerCase()} : ${ORG.founder.linkedin}`,
    `- ${ORG.legalName}, ${ORG.address.street}, ${ORG.address.postalCode} ${ORG.address.city}`,
    "",
  ].join("\n");
}

export function GET() {
  return new Response(build(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
