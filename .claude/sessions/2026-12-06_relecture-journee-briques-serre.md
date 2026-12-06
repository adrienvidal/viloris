# 2026-12-06 : relecture de dev, journée type, briques et Serre refaites sur le modèle vtensor

## Reprise

```
✅ Fait      Journée type, briques et Serre refaites et fusionnées dans dev (PR #35 à #39)
⛔ Bloqué    Prix d'entrée par brique, citation, photo et logo Serre (Adrien)
🎯 Priorité  Relire « Outil sur téléphone » (débordement à 320 px), puis étapes et tarifs
```

## Réalisé

- **Blocker levé** : PR #35 (titre du haut de page sur une ligne) fusionnée dans `dev`.
- **Méthode de relecture fixée avec Adrien**, section par section : capture de la section et de
  son équivalent vtensor, comparaison, proposition, repasse utilisateur, maquette, puis code.
- **Journée type** (PR #37) : six douleurs que toute PME vit, reprises de vtensor avec nos mots
  (client qui attend, téléphone, factures en retard, où en est mon dossier, prospection, Google).
  Citations génériques, exemple d'une entreprise de rénovation dans les cartes seulement. Cartes
  « Votre outil · brique », un fait chiffré par carte, boutons Valider et Relire, bilan du soir sur
  fond clair. Maquette : https://claude.ai/artifact/8RM5coVU1zBN31wQxjE6ZD
- La page cabinets garde ses cinq moments comptables, désormais dans `CABINET.journee.moments`.
- **Briques** (PR #38) : six briques alignées sur les six moments (Réponses aux clients,
  Téléphone, Relances, Suivi des dossiers, Prospection, Site web). Panneau qui vend la brique :
  promesse, missions, exemple, « Branché sur ». Liste des logiciels sous l'intro (Pennylane,
  Qonto, Gmail, Outlook, Google Agenda, Yousign, WhatsApp, Excel). Liste dépliante sur téléphone,
  « Votre besoin » ouvre le formulaire. Prix masqué tant que `BRIQUES_SECTION.price` est vide.
  Maquette : https://claude.ai/artifact/CyZkoeBpRMjCk3hmijgyU1
- **Serre** (PR #39) : titre « Le Cabinet Serre travaille déjà avec le sien. », carte d'identité
  à gauche, une capture lisible à droite (en-tête de fiche et échéances). Photo, logo et citation
  s'affichent dès qu'ils sont remplis, flèches à partir de deux clients.
  Maquette : https://claude.ai/artifact/HbcDBskpWsaKJBMRdHbzzq
- Chaque lot vérifié de 320 à 2 560 px, lint et build au vert.
- Archivée : 2026-11-25_squelette-avatar-et-realisations (points faits, ou repris dans les
  sessions des 28 et 29/11 et dans le backlog).
- Backlog : « Captures du CRM Serre à remettre » fait (captures de nouveau sur l'accueil).

## Reste à faire

- [ ] Relecture de `dev` à reprendre à « Outil sur téléphone » : l'image du téléphone déborde à
  320 px (défaut ancien). Puis étapes, tarifs, sécurité, FAQ, fondateur, audit, page cabinets.
  Même méthode : comparaison vtensor, proposition, maquette, code.
- [ ] Adrien : prix d'entrée par brique (« dès … € HT / mois »), à saisir dans
  `BRIQUES_SECTION.price`.
- [ ] Adrien : garder ou retirer la petite ligne au-dessus du titre de la journée type
  (« UNE JOURNÉE AVEC VOTRE OUTIL ») ; c'est la seule étiquette de ce type sur la page.
- [ ] Adrien : citation de Clément Serre, sa photo et le logo du cabinet, avec son accord.
- [ ] Adrien : supprimer ou garder les trois anciennes captures Serre (`public/realisations/`,
  plus affichées).
- [ ] Les sections suivantes devront rester cohérentes avec les six briques (tarifs surtout).
- [ ] « Site Web Haute Performance » (majuscules à l'anglaise) encore présent dans `lib/data.ts`.
- [ ] Lot 3, l'assistant Viloris, toujours en attente (cadrage dans la session du 29/11) ; il
  attend aussi l'accès IA (clé Anthropic ou AWS Bedrock à Francfort).
- [ ] Lot 4 : politique de confidentialité à mettre à jour pour l'assistant.
- [ ] Adrien, avant la prod : 4 photos métier, faits de sécurité, prix d'octobre et règle
  d'estimation, « suivi sans engagement », prix de l'assistant, réponses FAQ de la page cabinet,
  vraie photo d'Adrien, chiffres Demeteria, accords Serre et Pyrène.
- [ ] Adrien : relire l'aperçu de `dev` sur ordinateur et mobile, puis accord pour la mise en prod
  (`gh pr create --base main --head dev`).

## Blockers

- Prix par brique, citation, photo et logo Serre, photos métier, faits de sécurité : Adrien.

## Décisions

- 06/12 : chaque section s'inspire au maximum de son équivalent vtensor (structure et ressorts),
  avec nos mots et notre look sombre.
- 06/12 : l'accueil parle à toutes les PME ; l'exemple (rénovation) vit dans les cartes, pas dans
  les citations ni les titres.
- 06/12 : Adrien vend toutes les briques, même pas encore construites (téléphone, prospection,
  site web compris).
- 06/12 : six briques, une par moment de la journée. Connexions devient la liste des logiciels ;
  l'assistant sort de la liste tant qu'il n'existe pas.
- 06/12 : noms de logiciels en texte, pas de logos.
- 06/12 : un élément manquant (prix, photo, logo, citation) reste masqué, jamais inventé.
