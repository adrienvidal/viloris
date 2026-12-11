# 2026-12-11 : statistiques du site, visites d'Adrien exclues, formulaire mesuré

## Reprise

```
✅ Fait      Stats lues, visites d'Adrien exclues (?notrack=1), formulaire mesuré, en prod
⛔ Bloqué    Accord photo et citation de Clément Serre (Adrien)
🎯 Priorité  Raccourcir l'accueil sur téléphone (briques, FAQ), puis alléger le formulaire
```

## Réalisé

- **Lecture des statistiques** (Vercel Web Analytics, 11/11 au 11/12, robots exclus) :
  - 112 pages vues, 79 visiteurs ; 106 vues sur l'accueil, 3 sur la page cabinets ;
  - sources : directes 73, Instagram 14, Google 8, Facebook 7, CRM Serre 4, LinkedIn 3 ;
  - France 77, États-Unis 17, Danemark 10 : les pays étrangers sont surtout Adrien (VPN) ;
  - ordinateur 78, téléphone 32, tablette 2.
  - Chiffres faussés par les visites d'Adrien, impossibles à retirer après coup.
  - Speed Insights (vitesse ressentie) non lisible : demande l'option payante.
- **Exclusion des visites d'Adrien** (PR #84) : `?notrack=1` pose une marque dans le
  navigateur, ses visites ne sont plus envoyées ; `?notrack=0` la retire. Indépendant de l'IP,
  donc compatible avec le VPN. Code : `components/SiteAnalytics.tsx`.
- **Comptage du formulaire** (PR #84) : évènements `contact_form_open` (page, brique choisie),
  `contact_form_sent`, `contact_form_error`, `calendly_click`. À lire dans Vercel, Analytics,
  rubrique « Events » (inclus dans le plan Pro).
- **Mise en prod** (PR #85, accord d'Adrien) : vérifiée sur www.viloris.io. Avec la marque,
  aucune visite envoyée ; sans la marque, la visite part. Adrien a posé la marque sur un Chrome.
- Archivage : session du 06/12 archivée ; ses points encore ouverts sont reportés dans
  `reste-a-faire.md`.

## Reste à faire

- [ ] Adrien : poser la marque `www.viloris.io/?notrack=1` sur son téléphone, ses autres
  navigateurs et chaque profil Chrome.
- [ ] Relire les stats et le parcours du formulaire dans 3 à 4 semaines (vers le 08/01), sur
  des chiffres propres.
- [ ] Les points ouverts du 08/12 restent valables : accueil plus court sur téléphone
  (maquette avant de coder), formulaire allégé, grille TVA, cohérence entre pages, questions
  pour Adrien (Pyrène, « Votre outil », prix, « Site réalisé par »).

## Blockers

- Accord photo et citation de Clément Serre : Adrien.

## Décisions

- Exclusion des visites d'Adrien (11/12) : par marque dans le navigateur (`?notrack=1`), pas
  par IP (le VPN change l'IP, et Vercel ne filtre pas par IP).
- Mesure du contact (11/12) : on compte ouverture, envoi, erreur et clic Calendly, sans outil
  en plus de Vercel Web Analytics.
