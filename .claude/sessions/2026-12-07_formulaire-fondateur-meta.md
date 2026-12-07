# 2026-12-07 : formulaire de contact, texte du fondateur, metas et image de partage

## Reprise

```
✅ Fait      Formulaire aligné sur les briques, texte fondateur, metas et image de partage (PR #59)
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

## Reste à faire

- [ ] Adrien : relire `dev` sur ordinateur et téléphone, puis accord pour la mise en prod
  (`gh pr create --base main --head dev`).
- [ ] Adrien : garder ou retirer la case « Un autre besoin », ajoutée sans validation explicite.
- [ ] Adrien : supprimer ou garder les images de l'avatar (`public/avatar/`, `public/avatar-salut.webp`),
  plus utilisées nulle part.
- [ ] Les autres points ouverts du 06/12 restent valables (accord Serre, lettres de mission, prix
  par brique, tarifs, prix de la page cabinets, anciens fichiers, assistant Lot 3).

## Blockers

- Accord photo, citation et logo Serre : Adrien.

## Décisions

- Texte fondateur : version B.
- Les metas et l'image de partage lisent leurs textes dans `META` (`lib/data.ts`).
- Fermer le formulaire avec Échap garde le brouillon (comportement existant conservé).
