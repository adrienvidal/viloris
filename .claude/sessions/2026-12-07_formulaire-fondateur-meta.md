# 2026-12-07 : formulaire, metas, haut de page, couleurs, animations et fiche Serre

## Reprise

```
✅ Fait      Formulaire, metas, photo du haut, ardoise, outil clair, animations, fiche Serre (PR #59 à #67)
⛔ Bloqué    Accord photo de Clément Serre, sa citation et le logo du cabinet (Adrien)
🎯 Priorité  Adrien relit dev sur ordinateur et téléphone, puis accord pour la mise en prod
```

## Réalisé

- **Section « Qui est derrière »** : texte B validé par Adrien (« Je construis des outils depuis
  douze ans… »), avatar retiré, la photo reste seule.
- **Formulaire de contact** :
  - cases = les six briques + « Un autre besoin » + « Je ne sais pas encore » ;
  - question « Ce qui vous prend du temps », champ « Email » (sans « professionnel »), nouveau
    sous-titre (30 minutes, réponse sous 24 h), exemple de message sur les factures impayées ;
  - « Votre besoin » (sous les briques) ouvre le formulaire avec « Un autre besoin » coché, sans
    effacer les cases déjà cochées d'un brouillon fermé avec Échap.
- **Metas** : titre « Viloris · Un outil sur-mesure pour votre PME », nouvelle description, nom du
  site « Viloris » partout, pages légales sur la même description par défaut, prix retiré de la
  description de la page cabinets.
- **Image de partage** refaite : offre actuelle, photo d'Adrien recadrée, couleurs du site. Plus
  de « Agents sur-mesure » ni « WEBNROLLS ». Route passée du runtime Edge (déprécié) à Node.
- Build lancé dans une copie à part (worktree) pour ne pas casser le serveur de dev d'Adrien.
- PR #59 fusionnée dans `dev` avec l'accord d'Adrien.
- Archivée : 2026-11-28_direction-artistique-et-maquette (DA intégrée le 29/11, police et
  accessibilité corrigées le 29/11, points ouverts repris dans le backlog ou la session du 06/12).
- Backlog : « retirer `runtime = "edge"` de `app/og/route.tsx` » fait ; il reste Next 16.

## Réalisé, suite (haut de page et couleurs, PR #61)

- **Haut de page** : maquette de trois pistes de fond, puis photo cadrée à droite façon vtensor.
  Adrien a choisi la piste 3c : une dirigeante qui lit une notification sur son téléphone
  (Unsplash, Vitaly Gariev, licence libre). Photo sur ordinateur seulement.
- **Bilan du soir** : même forme que les autres notifications (« Bilan du soir · 2 décisions
  pour vous »), cadre bleu gardé.
- **Titre** : 58 px au lieu de 51, plus gras, colonne de texte élargie ; deux lignes de 320 à 2 560 px.
- **Couleurs** : six versions de la page comparées sur captures réelles (actuelle, tout crème,
  alternance, outil blanc, deux dosages), puis repasse utilisateur. Retenu : fond ardoise et tous
  les écrans de l'outil en bleu-gris clair (carte du haut, journée type, bilan, téléphone, CRM et
  grille TVA Serre, exemples des briques). Couleurs de l'outil centralisées (`--tool-*`, `.tool-light`).
- Notifications du haut plus claires que leur carte pour qu'elles ressortent.
- Maquette : https://claude.ai/artifact/92Rvm98UED6gP6op1EyBwj (publique, réglée par Adrien).
- PR #61 fusionnée dans `dev` avec l'accord d'Adrien.

## Réalisé, suite (animations, PR #63)

- Passe animation sur l'accueil (skill find-animation-opportunities, retenue d'abord) : sept
  animations jouées une fois. Changement de brique (repère qui glisse, fondu enchaîné, hauteur
  souple), conversation dans l'exemple, accordéon sur téléphone, cartes de la journée qui se
  remplissent ligne par ligne, chiffres du bilan qui comptent, barre du CRM Serre qui se remplit,
  cartes « À valider » du téléphone l'une après l'autre.
- Saccades signalées par Adrien : mesurées sans image perdue (dev et prod). Causes réelles : cadre
  des briques qui sautait de hauteur, apparitions déclenchées trop tard. Corrigées.
- Bug repéré par Adrien : barre du CRM invisible (une barre entièrement masquée n'est jamais vue
  comme visible). Déclencheur déplacé sur son cadre.
- PR #63 fusionnée dans `dev` avec l'accord d'Adrien.
- Page cabinets (PR #65) : grille TVA qui se remplit mois par mois (animation CSS, visible même
  sans JavaScript), journée au cabinet (citation puis réponse), captures agrandies en fondu, FAQ
  qui s'ouvre en douceur (une réponse à la fois, comme l'accueil). Repasses : comptage des totaux
  retiré (il clignotait 25 → 0 → 25), grille qui restait vide sur réseau lent corrigée.
- PR #65 fusionnée dans `dev` avec l'accord d'Adrien.

## Réalisé, suite (section Serre de la page cabinets, PR #67)

- Adrien doutait de « Déjà en service au Cabinet Serre » : trois petites captures illisibles, au
  look de tableur, qui desservaient le CRM. Pistes comparées (une capture en grand, citation de
  Serre, retrait), puis maquette : https://claude.ai/artifact/9zfUrMsnbac77Maky8C9nn
- Retenu : la fiche dossier redessinée en illustration aux couleurs de l'outil (bandeau, prochaines
  échéances, journal des échanges, historique), même contenu que le vrai CRM, données fictives
  propres, trois repères expliqués à côté. Annoncée « Écran d'illustration ».
- Les trois vraies captures restent derrière « Voir les vraies captures ↗ » (fenêtre, « Suivante »).
- PR #67 fusionnée dans `dev` avec l'accord d'Adrien.
- Hygiène : « formulaire de contact aligné sur les briques » refermé dans la session du 06/12
  (fait le 07/12, PR #59) ; sa décision sur la page cabinets annotée (remplacée le 07/12).
- Archivage : rien à archiver, la racine garde les trois sessions les plus récentes.

## Reste à faire

- [ ] Adrien : relire `dev` sur ordinateur et téléphone, puis accord pour la mise en prod
  (`gh pr create --base main --head dev`).
- [ ] Adrien : garder ou retirer la case « Un autre besoin », ajoutée sans validation explicite.
- [ ] Option : éclaircir les cartes « À valider » du téléphone comme les notifications du haut.
- [ ] Adrien : la citation de Clément Serre, une fois son accord obtenu, s'affiche au-dessus de la
  fiche (`CABINET.serre.quote`) et portera la preuve.
- [ ] Idée, pas lancée : la fiche illustrée peut guider une refonte de l'interface du CRM Serre.
- [ ] Plus tard : remplacer la photo de banque d'images par une vraie photo de client.
- [ ] Adrien : supprimer ou garder les images de l'avatar (`public/avatar/`, `public/avatar-salut.webp`),
  plus utilisées nulle part.
- [ ] Les autres points ouverts du 06/12 restent valables (accord Serre, lettres de mission, prix
  par brique, tarifs, prix de la page cabinets, anciens fichiers, assistant Lot 3).

## Blockers

- Accord photo, citation et logo Serre : Adrien.

## Décisions

- Animations (07/12) : jouées une fois, courtes, là où elles montrent l'outil au travail ; rien ne
  fait sauter la page. Une saccade se filme image par image avant d'être corrigée.
- Page cabinets (07/12) : la section Serre montre une fiche redessinée, annoncée comme
  illustration ; les vraies captures restent accessibles derrière un lien.

- Couleurs (07/12) : fond ardoise, écrans de l'outil bleu-gris clair, jamais de blanc pur sur
  sombre (« contraste violent »). Tout crème et alternance écartés.
- Haut de page : photo cadrée à droite, carte de l'outil posée dessus, pas de photo sur téléphone.

- Texte fondateur : version B.
- Les metas et l'image de partage lisent leurs textes dans `META` (`lib/data.ts`).
- Fermer le formulaire avec Échap garde le brouillon (comportement existant conservé).
