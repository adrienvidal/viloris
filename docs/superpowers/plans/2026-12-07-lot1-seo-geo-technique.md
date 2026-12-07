# Lot 1 SEO / GEO : la technique, sans toucher aux textes

Date : 07/12/2026. Appétit : un geste (une session).

## Spec

Objectif : qu'un moteur (Google) ou une IA (ChatGPT, Perplexity, Claude) qui lit le site comprenne
qui est Viloris, ce qu'il vend, à quel prix et pour qui, sans dépendre des animations de la page.

1. **Données structurées de l'accueil** : remplacer `Person` + `LocalBusiness « WEBNROLLS EURL »`
   par une `Organization` Viloris (nom légal WEBNROLLS EURL, adresse, email, fondateur Adrien Vidal,
   LinkedIn) et un `Service` « Outil sur-mesure pour PME » avec ses six briques et l'offre
   « dès 3 500 € HT ». La `FAQPage` reste.
2. **Données structurées de la page cabinets** : `FAQPage` des questions des cabinets et `Service`
   « CRM pour cabinets comptables », fourni par l'`Organization`. Pas de prix (point encore ouvert).
3. **`/llms.txt`** : un résumé lisible par les IA, généré depuis `lib/data.ts` (description, briques,
   méthode, FAQ, pages clés, contact). Aucun texte nouveau sauf les intitulés de rubrique.

Toutes les valeurs viennent de `lib/data.ts` : rien d'écrit en dur dans les composants.

### No-gos

- Aucun texte visible du site ne change.
- Pas de page nouvelle, pas de `/pricing.md` (les tarifs sont masqués, `SHOW_TARIFS = false`).
- Pas de prix pour la page cabinets.

### Fondrières

- Le schéma peut gonfler (avis, notes, HowTo…) → trois types seulement : `Organization`,
  `Service`, `FAQPage`. Aucun avis ni note inventés.
- `llms.txt` peut devenir un texte marketing de plus → il ne fait que reprendre les textes validés.

## Repasse utilisateur (07/12)

Scène : un dirigeant demande à ChatGPT « qui peut me faire un outil qui relance mes factures ? »,
et un cabinet cherche « CRM pour cabinet comptable » sur Google.

1. Une IA qui lit l'accueil croit parler à « WEBNROLLS, Développeur IA & Automatisation » :
   l'ancienne offre. → point 1 de la spec.
2. La page cabinets n'a aucune donnée structurée : ses questions ne ressortent pas. → point 2.
3. L'offre est répartie dans une page animée, sans résumé simple à lire. → point 3.

Gardé tel quel : robots ouverts à tous, titres, descriptions, image de partage, adresses
canoniques (déjà complètes, `metadataBase` inutile).

## Plan

1. `lib/data.ts` : ajouter `ORG` (nom, nom légal, SIRET, adresse, email, fondateur, LinkedIn) en
   réutilisant `FOOTER`, `CONTACT_EMAIL`, `SITE_URL`.
2. `lib/schema.ts` : fonctions qui construisent `organization`, `service` (accueil), `cabinetService`
   et `faqPage(items)`.
3. `components/JsonLd.tsx` : prendre une liste de schémas en props ; l'accueil passe
   organization + service + FAQ, la page cabinets organization + cabinetService + FAQ cabinets.
4. `app/llms.txt/route.ts` : route statique qui assemble le texte depuis `lib/data.ts`.
5. Vérifier : JSON valide (parse) pour chaque bloc, `/llms.txt` lisible, `npm run lint`, build
   dans une copie à part.
