# 2026-11-29 — Intégration de la DA, première version en dev

## Reprise

```
✅ Fait      Refonte dans dev ; relecture lancée, titre du haut de page corrigé (PR #35)
⛔ Bloqué    Photos, citations, faits sécurité, prix à confirmer (Adrien)
🎯 Priorité  Fusionner la PR #35, puis finir la relecture de dev à partir de la journée type
```

## Réalisé

- **Soir, relecture de la refonte avec Adrien** : l'assistant est mis de côté, la refonte passe
  d'abord. Relecture de dev section par section, en local. Haut de page relu : « qui » restait
  seul sur sa ligne. Titre réduit, « Un outil sur-mesure qui » sur une ligne et la fin bleue
  dessous, plus d'air avant les cartes. Vérifié de 320 à 2 560 px. PR #35 ouverte vers dev,
  pas encore fusionnée.
- **Feu vert d'Adrien** pour tout enchaîner jusqu'à une V1 : fusion autonome de chaque lot dans
  `dev` (build vert + vérification visuelle), mise en prod sur son seul accord.
- **Lot 1, fondations** (PR #21) : police des titres corrigée (Space Grotesk ne se chargeait pas :
  les variables de `next/font/local` portaient le même nom que celles du thème), noir chaud,
  touche orange, bouton bleu plat à texte sombre (contraste), focus visible partout.
- **Lot 2, haut de page** (PR #22) : « avant → après » au défilement (désordre qui se range dans
  l'outil « Suivi des devis », exemple fictif), deux chiffres d'illustration signalés en petit,
  avatar qui salue (caché sur mobile), nav Réalisations / Services / L'atelier / FAQ.
- **Lot 3, constat et atelier** (PR #23) : constat en lignes qui s'allument au défilement, section
  L'atelier avec des esquisses des quatre outils, nouvel ordre des sections, barre des logos
  d'outils retirée avec sa dépendance.
- **Lot 4, harmonisation** (PR #24) : sections immobiles, mot clé de chaque titre en bleu, chiffres
  des réalisations en orange, logos des grandes marques dans la section fondateur, cibles tactiles
  agrandies, modale accessible (étiquettes reliées, focus gardé puis rendu au bouton).
- **Blockers levés** : bug de police et accessibilité, ouverts depuis le 24/11.
- **Passe de finition** (PR #26), après une revue indépendante comparée à Morningside (6/10
  avant) : Services et Processus en colonnes et lignes à séparateurs au lieu de grilles de cartes,
  un seul style de titre de section, étiquettes au-dessus des titres retirées, plus de cartes
  imbriquées dans Réalisations, L'atelier en tons chauds, fondu du haut de page, barre de
  défilement thémée, CTA réduits (processus et fondateur retirés), phrase en double retirée dans
  la section fondateur.
- **V1 rejetée par Adrien** : « quasi identique à l'ancien en plus moche ». Cause : seules 4 sections
  avaient une maquette, le reste était l'ancien site restylé. `dev` contient encore cette V1, la prod
  n'a pas bougé.
- **Repris depuis le squelette** : message central « outil sur-mesure », Serre nommé (acquis), voix
  « nous ». Maquette nue des 9 sections (rôle, contenu, titre, phrase clé) :
  https://claude.ai/artifact/Ucwckcc42L4r48CibjUuE3 . Deux repasses utilisateur appliquées (logos
  cliquables vers les cas, prix d'entrée affichés, rendez-vous nommé « audit gratuit » partout,
  titre des réalisations qui couvre les 3 cas, « 2 à 3 jours » à 3 endroits seulement). Titre A
  retenu : « Un outil fait pour votre façon de travailler. »
- **Maquette habillée** dans la DA du 28/11, avec les vraies captures Serre (données fictives) :
  https://claude.ai/artifact/PDsLpWFbwXqdjXqLM7LTmG
- **Nouvelle direction (vtensor.ai)** : veille comparative faite, puis toutes les sections de
  vtensor reprises pour Viloris (textes et look propres) : titre qui tourne et 4 onglets métier
  (cabinet comptable, formation, artisan / BTP, commerce), journée type d'un cabinet, six briques,
  témoignages en carrousel, outil sur téléphone, 4 étapes, tarifs avec estimation par briques,
  sécurité, 10 questions, fondateur, audit. Maquette : https://claude.ai/artifact/GpdPDYUrwq3mmTNfasd4Dv
  (étapes intermédiaires : https://claude.ai/artifact/BZQgQtaHQYBsizuQMefHHn).
- **Canevas Claude Design** (https://claude.ai/artifact/8xxNpiubXDF7v21cKMmSNN) : vtensor en
  référence, prod, maquette vtensor, accueil corrigé (ordinateur et téléphone), page « CRM pour
  cabinets comptables » (ordinateur et téléphone), assistant Viloris ouvert (ordinateur et
  téléphone). Validé par Adrien (« go pour les maquettes »).
- **Lot 1 en dev** (PR #30) : accueil refait d'après la maquette (titre qui tourne, 4 métiers,
  journée type, 7 briques, Serre, outil sur téléphone, 4 étapes, tarifs avec estimation, sécurité,
  10 questions, fondateur avec avatar, audit). La V1 rejetée est remplacée.
- **Lot 2 en dev** (PR #31) : page /cabinets-comptables, lien dans la navigation, sitemap.
- Correctif (PR #33) : onglet métier actif souligné sans bordure épaisse (détecteur de design).
- Bilan de méthode : la page a été redessinée 5 fois faute de cadrage (message, cible, preuve).
  Leçon : contenu et parcours d'abord, écran ensuite. Session close pour repartir à contexte neuf.
- Archivée : 2026-11-24_methode-textes-et-da (ses points sont faits ou repris dans la session du
  28/11).

## Reste à faire

- [ ] Adrien : accord pour fusionner la PR #35 (titre du haut de page) dans dev.
- [ ] Reprendre la relecture de dev à la journée type, puis les briques, Serre, l'outil sur
  téléphone, les étapes, les tarifs, la sécurité, la FAQ, le fondateur, l'audit, puis la page
  cabinets. Corrections groupées dans une branche, une PR à la fin.
- [ ] L'assistant (Lot 3) attend : Adrien veut finir la refonte d'abord (décision du 29/11 au soir).
- [ ] Adrien : accès IA pour l'assistant, au choix une clé API Anthropic ou un compte AWS
  (Bedrock à Francfort, recommandé pour tenir « hébergé en Europe »).
- [ ] Lot 3 : l'assistant Viloris, seul objectif de la prochaine session. Cadrage arrêté :
  - Parcours : bouton rond (tête de l'avatar, une bulle une seule fois) → assistant (4 questions
    suggérées, champ libre, réponses tirées de `lib/data.ts`) → « Préparer ma demande d'audit »
    → formulaire de contact prérempli avec l'échange.
  - No-gos : pas d'historique visible ni de compte, pas de tableau de bord des conversations
    (un mail quand une conversation mène à une demande), pas de voix, pas de prise de rendez-vous
    directe (formulaire puis Calendly gardé).
  - Limites : 20 messages par visiteur et par jour, petit modèle rapide ; réponses limitées au
    contenu du site, sinon « je ne sais pas » et l'audit ; 30 jours de conservation.
- [ ] Lot 4 : mettre à jour la politique de confidentialité (assistant, 30 jours, pas
  d'entraînement, hébergement), relecture par un professionnel conseillée.
- [ ] Adrien, avant la prod : 4 photos métier, citation de Clément Serre, faits de sécurité,
  prix d'octobre et règle d'estimation, « suivi sans engagement », prix de l'assistant
  (proposé : dès 1 500 € HT + 90 € HT / mois), réponses FAQ de la page cabinet.

- [x] Adrien : valider la maquette vtensor section par section (« go pour les maquettes »).
- [ ] Adrien : photos par métier (4), faits sécurité réels (hébergement, sauvegardes, export, IA),
  règle de l'estimation des tarifs, engagement du suivi mensuel, téléphone à afficher ou non,
  accord de Serre pour le compte de démo.
- [x] Ensuite seulement : recoder depuis `dev` (remplacer la V1 rejetée), section par section.
- [ ] Adrien : prix d'entrée des agents IA et du site web ; confirmer les prix d'octobre (dès 3 500,
  800 et 140 € HT par mois).

- [ ] Adrien : relire l'aperçu de `dev` (sur ordinateur et sur mobile), puis donner son accord pour
  la mise en prod (`gh pr create --base main --head dev`).
- [ ] Adrien : les deux chiffres réels du haut de page. Ceux en ligne sont inventés (« 3 h gagnées
  par jour », « 2 sem. pour une première automatisation ») et signalés en petit : à remplacer, ou
  mention à garder, avant la prod.
- [ ] Adrien : chiffres Demeteria, accords Serre et Pyrène (Réalisations montre encore les
  « systèmes types » du site actuel).
- [ ] Captures réelles de l'atelier, à mettre à la place des esquisses.
- [ ] Textes section par section, validés un par un : phrase de bascule du constat (absente de la
  V1, le bouton suit directement les lignes), texte de L'atelier, titre de Réalisations, voix
  « nous ».
- [ ] Adrien : trancher trois remarques de texte relevées par la revue : « Ce que je fais » et
  « qu'Adrien a construits » cassent la voix « nous » ; « pour que votre business… convertit »
  devrait être « convertisse » ; noms de services en majuscules à l'anglaise (« Site Web Haute
  Performance »).
- [ ] Adrien : logos des grandes marques sous le haut de page (conseil de la revue, comme
  Morningside) ou dans la section fondateur (décision du squelette, gardée pour l'instant).
- [ ] Vraie photo d'Adrien pour la section fondateur.
- [ ] Le reste de la liste du 28/11 (Next 16, vidéo Serre, ntfy, variables Gmail en Preview,
  Dependabot) est inchangé.

## Blockers

- Chiffres réels, accords Serre et Pyrène, captures, photo : tout vient d'Adrien.

## Décisions

- 29/11 au soir : refonte d'abord, l'assistant viendra plus tard.
- Accueil pour toutes les PME, page dédiée pour le CRM cabinet comptable (produit le plus abouti,
  cible des posts LinkedIn).
- Avatar sobre : seulement en assistant (« L'assistant Viloris ») et à côté de la photo du
  fondateur. Poses pro dans viloris-studio, `marques/viloris/usine/etalon/assets/img/poses/`.
- L'assistant donne les prix d'appel, renvoie vers l'audit au-delà ; il devient une brique vendue.
- Conversations gardées 30 jours puis supprimées, pas d'entraînement, IA en Europe de préférence.
- Cartes du haut de page sans nom de client (comme vtensor) ; noms fictifs seulement dans la
  journée type, annoncée comme exemple.

- Message central : un outil sur-mesure, « Un outil fait pour votre façon de travailler » (29/11).
- Serre est cité nommément, captures en données fictives (confirmé le 29/11).
- Aucune section ne se code sans maquette validée.
- 29/11, direction vtensor : produit en action, journée type, transparence ; sombre, bleu seul
  accent (plus d'orange) ; photo et cartes en haut de page ; 4 métiers ; pas de page Parrainage ;
  parcours formulaire puis Calendly gardé.

- **V1 = changement de look seul** : textes actuels du site, sans réécriture.
- **Chiffres du haut de page** inventés pour la V1, avec la mention « Chiffres d'illustration, en
  attente des chiffres réels. »
- **L'atelier** affiché sans captures, avec des esquisses d'écran.
- **Logos des grandes marques** déplacés dans la section fondateur. Pas de bande de logos clients
  sous le haut de page tant que les accords ne sont pas obtenus.
- **Orange** réservé au mot fort du haut de page et aux chiffres. **Bleu** pour le mot clé de
  chaque titre et le bouton.
- Le constat reprend en lignes les deux premières douleurs, plus la phrase sur la visibilité tirée
  de la troisième.
