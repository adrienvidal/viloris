# 2026-12-08 : haut de page sur téléphone, audit DA/UI, preuve client

## Reprise

```
✅ Fait      Haut de page clair sur téléphone, audit DA/UI, preuve Serre remontée, tout en ligne
⛔ Bloqué    Accord photo et citation de Clément Serre (Adrien)
🎯 Priorité  Raccourcir l'accueil sur téléphone (briques, FAQ), puis alléger le formulaire
```

## Réalisé

- **Haut de page sur téléphone** (PR #78), maquette de trois pistes sur vraies captures
  (https://claude.ai/artifact/WCBNKHc8mAyvUzZxwaLEM5), piste A retenue :
  - photo en bandeau pleine largeur, carte pleine largeur posée sur son bas, sous 640 px ;
  - une notification à la fois, textes plus gros (12 / 15 / 17 / 22 px), plus de « … » ;
  - hauteur de carte fixe (232 px) pour que la page ne saute pas ;
  - animation qui démarre plus tôt (un quart de carte visible, premier changement à 0,9 s,
    puis 1,8 s par notification) ;
  - en-tête de la carte : « Votre outil sur-mesure » (« aujourd'hui » masqué sous 360 px).
- **Textes du haut de page validés par Adrien** :
  - paragraphe : « Viloris construit l'outil de votre PME : clients, dossiers, factures et
    échanges au même endroit. Il répond, relance et prospecte pour vous. Vous n'avez plus qu'à
    valider. » (aussi dans `/llms.txt`) ;
  - point de réassurance : « Ce qui vous manque, ajouté en 2 à 3 jours » (remplace « Évolutions
    en 2 à 3 jours »).
- **Fin du titre plus lisible** (PR #81, avant/après :
  https://claude.ai/artifact/XgGqpiCSQEW62PuC4nEGVQ) : bleu `#8ec8ee`, halo du fond descendu
  derrière la photo sous `lg`. Contraste mesuré : téléphone 3 → 6,5, ordinateur 5 → 7,1.
- **Audit DA/UI** (skill impeccable, deux analyses indépendantes) : 24/32, archivé dans
  `.impeccable/critique/`. Points forts : outil montré au travail, page cabinets la plus réussie.
- **Corrections rapides de l'audit** (PR #79) :
  - bleu et vert des écrans de l'outil foncés (`--tool-primary` #215c85, `--tool-ok` #226a42),
    tout passe 4,5:1 ;
  - étiquettes 10,5 → 11,5 px ;
  - `text-wrap: pretty` (plus de mot seul en fin de ligne) ;
  - zones de clic de 44 px (menu, pied de page, emails, liens du haut) ;
  - « Conditions générales d'utilisation ».
- **Preuve client** (PR #80, maquette : https://claude.ai/artifact/RW73yuJjQbygbLMbsw93nP) :
  - section Serre placée juste après la journée type (2,4 écrans plus tôt sur téléphone) ;
  - deux résultats validés par Adrien : « 3 h gagnées chaque semaine sur le suivi des
    dossiers », « 0 échéance TVA manquée », « Depuis la mise en place de l'outil » ;
  - apparition une fois, le « 3 » compte.
- **Bilan du soir** (PR #80) : les chiffres comptaient trop tôt et trop vite, donc invisibles.
  Ils démarrent maintenant à mi-écran, colonne par colonne, avec le trait qui se remplit.
- **Mise en prod** (PR #82, accord d'Adrien) : vérifiée sur www.viloris.io. Photo Serre toujours
  en 404, Pyrène et Demeteria absents du site.
- Hygiène : la décision du 07/12 « pas de photo sur téléphone » est annotée à sa source
  (remplacée le 07/12 puis le 08/12).
- Archivage : rien. La session du 29/11 reste à la racine : elle porte le cadrage du Lot 3
  (assistant), chantier encore ouvert.

## Reste à faire

- [ ] Accueil trop long sur téléphone (~14 700 px) : fermer par défaut missions et exemple de
  chaque brique, garder 5 ou 6 questions dans la FAQ. Maquette avant de coder.
- [ ] Formulaire : rendre « Votre situation » facultatif, bouton d'envoi de la même forme que les
  autres boutons (« Réserver » ouvre un formulaire, pas un calendrier).
- [ ] Grille TVA de la page cabinets : légende VA / TÉ / PR, indice de défilement sur téléphone.
- [ ] Cohérence entre pages : une seule règle de guillemets, barre fixe « Réserver » sur la page
  cabinets (masquée quand le dernier bloc d'appel est visible), « je » / « nous ».
- [ ] Idée de l'audit, à trancher par Adrien : les en-têtes de section sont tous identiques ;
  la carte « Bilan du soir » pourrait devenir l'image du haut de page.
- [ ] Adrien : peut-on montrer Pyrène en deuxième client (secteur, ce que fait l'outil, nom) ?
- [ ] Adrien : « Votre outil » reste écrit ainsi dans la journée type, les briques et l'écran du
  téléphone ; harmoniser avec « Votre outil sur-mesure » ou non.
- [ ] Adrien : prix « Dès 3 500 € HT » affiché sous le haut de page alors que l'accueil masque
  les tarifs ; à trancher avec le prix de la page cabinets.
- [ ] Mineur : « Site réalisé par Viloris.io » sur le site de Viloris fait doublon.
- [ ] Les points ouverts du 07/12 restent valables (message test du formulaire, Search Console,
  case « Un autre besoin », photo et citation Serre, prix de la page cabinets, avatar).

## Blockers

- Accord photo et citation de Clément Serre : Adrien.

## Décisions

- Haut de page sur téléphone (08/12) : photo en bandeau, carte pleine largeur, une notification
  à la fois. Ordinateur et tablette inchangés.
- Message du haut de page (08/12) : l'outil central d'abord (clients, dossiers, factures,
  échanges au même endroit), les tâches ensuite. Ne pas promettre la validation « depuis votre
  téléphone ».
- Ordre de l'accueil (08/12) : haut de page, journée type, réalisation, briques, puis le reste.
- Chiffres Serre (08/12) : 3 h par semaine et 0 échéance TVA manquée, confirmés exacts par
  Adrien ; affichés sans citer Clément.
- Animations des chiffres (08/12) : démarrer quand ils sont à mi-écran, pas dès leur entrée par
  le bas ; une colonne après l'autre.
