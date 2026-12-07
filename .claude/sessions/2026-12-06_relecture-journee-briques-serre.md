# 2026-12-06 : relecture de dev, journée type, briques et Serre refaites sur le modèle vtensor

## Reprise

```
✅ Fait      Relecture de dev finie, haut de page animé, bleu nuit, écrans CRM (PR #41 à #57)
⛔ Bloqué    Accord photo de Clément Serre, sa citation et le logo du cabinet (Adrien)
🎯 Priorité  Adrien relit dev sur ordinateur et téléphone, puis accord pour la mise en prod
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

## Réalisé, suite (soirée du 06/12, jusqu'au 07/12)

- **Blocker levé** : faits de sécurité, tirés des DPA Serre et Pyrène (projet brain), validés
  comme promesse pour tous les clients.
- **Blocker levé** : « suivi sans engagement » réglé d'après le contrat de maintenance Pyrène
  (reconduction mensuelle, préavis d'un mois). Prix planchers confirmés : dès 3 500 € HT, dès
  140 € HT / mois.
- **Relecture de dev terminée**, même méthode (vtensor, proposition, maquette, code) :
  - Outil sur téléphone (PR #41) : téléphone qui tient à 320 px, tableau de bord du soir.
  - Étapes (PR #42) : « En quatre étapes, votre outil au travail. ».
  - Tarifs (PR #43) : section masquée (`SHOW_TARIFS = false`), lien du menu et « Dès 3 500 € HT »
    du haut de page conditionnés. Maquette gardée pour plus tard.
  - Sécurité (PR #44) : quatre garanties tirées des DPA.
  - FAQ (PR #45) : réponses sécurité et engagement alignées sur les contrats.
  - Fondateur (PR #46) : nouvelle citation, signature, lien mail.
  - Audit (PR #47) : parle de briques, mail cliquable.
  - Page cabinets (PR #48) : réponse sur le secret professionnel alignée. Pas de refonte.
  - Bilan du soir (PR #49) : carte sombre avec halo bleu (piste A), à la place du fond blanc.
- **Haut de page** (PR #50, #51, #53) : les onglets métiers et le cadre photo vide sont remplacés
  par des notifications qui tombent en boucle (9 mails, 3 appels, 4 relances, 27 prospects, puis
  le bilan de 19 h 30). Deux cartes au plus, 2,2 s par notification, pause hors écran, rien ne
  bouge si le visiteur réduit les animations. La fin du titre suit la boucle ; fins raccourcies
  (« prend vos appels. », « trouve vos clients. ») pour un titre sur deux lignes. Points de
  réassurance sous le bloc sur téléphone. Repasses utilisateur, responsive et animation faites.
- **Bleu nuit** (PR #52) : le noir brun devient bleu nuit (fond #0f1318, sections #151b22),
  clair-obscur en haut de page et sur la page cabinets, halo sur les briques.
- **Réalisation Serre** (PR #54, #55) : les captures claires sont remplacées par un écran
  d'illustration du CRM aux couleurs du site, tiré de ses vraies fonctions, annoncé comme tel.
  Photo de Clément Serre ajoutée.
- **Page cabinets, écrans du CRM** (PR #57) : en haut, la capture blanche devient une
  illustration de la grille des échéances TVA (sept dossiers, juillet à décembre, statuts en
  couleur). Plus bas, les trois vraies captures restent, dans des fenêtres sombres, recadrées,
  agrandies au clic. Fenêtre d'application commune à l'accueil et aux cabinets
  (`components/AppWindow.tsx`). Sur téléphone, deux mois affichés ; noms un peu coupés à 320 px.
- Nettoyage : journaux du navigateur de test de la session retirés de `.playwright-mcp/`.
- Maquettes de la soirée sur une seule toile : https://claude.ai/artifact/M82TPzvMrieucGNXaRXY2N
- Outil de design : un faux positif ignoré pour `components/Briques.tsx` (`.impeccable/config.json`).
- Archivage : rien à archiver, la racine ne garde que les trois sessions les plus récentes.

## Reste à faire

- [ ] Adrien : relire `dev` sur ordinateur et téléphone, puis accord pour la mise en prod
  (`gh pr create --base main --head dev`).
- [ ] Adrien : accord de Clément Serre pour sa photo sur le site, avant la mise en prod. Puis sa
  citation et le logo du cabinet, avec son accord.
- [ ] Adrien : le CRM relance-t-il les lettres de mission ? Si oui, « Voir → » devient
  « Relancer → » dans l'écran d'illustration (`REALISATION.clients[0].screen.letters`).
- [ ] Adrien : supprimer ou garder les anciennes captures Serre devenues inutiles
  (`serre-entete.png`, `serre-echeances.png`) et `components/MockUi.tsx`, plus utilisé.
- [ ] Adrien : garder ou retirer la petite ligne « UNE JOURNÉE AVEC VOTRE OUTIL ».
- [ ] Prix par brique (`BRIQUES_SECTION.price`) : retrait proposé, pas encore décidé.
- [ ] Tarifs : section masquée ; paliers 800 € et 6 000 € encore à confirmer avant de la remettre.
- [x] (fait le 07/12, PR #59) Formulaire de contact : services dépassés (« Site Web Haute Performance », « Agents IA &
  Automatisations ») à aligner sur les six briques.
- [ ] Plus tard : refonte de la page cabinets (idée notée, pas lancée ; ses écrans CRM sont faits).
- [ ] Adrien : la page cabinets affiche encore un prix (« Dès 3 500 € HT » et un bloc tarif),
  alors que les tarifs sont masqués sur l'accueil. À garder ou masquer.
- [ ] Adrien : supprimer ou garder les anciens fichiers de `.playwright-mcp/` (fin novembre :
  journaux, dossiers `da`, captures `revue-*`), ignorés par git.
- [ ] Lot 3, l'assistant Viloris, toujours en attente (cadrage dans la session du 29/11) ; il
  attend aussi l'accès IA (clé Anthropic ou AWS Bedrock à Francfort). Lot 4 : politique de
  confidentialité à mettre à jour pour l'assistant.
- [ ] Adrien, avant la prod : vraie photo d'Adrien si besoin, chiffres Demeteria, accord Pyrène.

## Blockers

- Accord photo, citation et logo Serre : Adrien.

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
- 06/12 : on garde le modèle de prix actuel (construction payée une fois, suivi en option).
  L'assistant IA reste retiré tant qu'il n'existe pas ; toute la section tarifs est masquée.
- 06/12 : « votre outil » = l'outil sur-mesure du client, avec un tableau de bord commun lisible
  sur téléphone ; jamais le Cockpit.
- 06/12 : haut de page = notifications en boucle, chiffres cohérents avec la journée type,
  infos générales valables pour la plupart des PME. Pas de photo ni d'animation de fond.
- 07/12 : site sombre en bleu nuit avec clair-obscur ; pas de mode clair, pas d'orange.
- 07/12 : la réalisation montre un écran d'illustration, jamais présenté comme une capture ;
  il ne reprend que des fonctions réelles du CRM.
- 07/12 : page cabinets = illustration en haut pour séduire, vraies captures plus bas comme
  preuve, lisibles en grand au clic. Remplacé le 07/12 : fiche redessinée, vraies captures derrière un lien.
