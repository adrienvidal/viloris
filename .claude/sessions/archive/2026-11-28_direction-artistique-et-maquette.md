# 2026-11-28 — Direction artistique arrêtée et maquette du haut de page

## Reprise

```
✅ Fait      DA arrêtée : structure Morningside, haut de page « avant → après », maquette en ligne
⛔ Bloqué    Chiffres du haut de page et Demeteria, accords Serre et Pyrène, captures des outils (Adrien)
🎯 Priorité  Textes section par section dans la DA retenue, validés un par un
```

## Réalisé

- **Blocker levé** : plus aucune référence retenue → le plan d'inspiration est allé jusqu'au bout et
  la DA est arrêtée.
- **Critères, premier essai** (« studio premium », animation marquée) : planche de 53 sites, 6 ❤️.
  J'en ai déduit « 3D et lueurs », d'où un second tour plein d'animations qu'Adrien a rejeté
  (« ça part trop dans des animations qui vont dans tous les sens »).
- **Critères refaits** : artisan chaleureux · quelques moments animés, le reste calme · grandes
  captures pour l'atelier, cas racontés pour les clients · refus : animations partout, template SaaS,
  corporate, fond clair.
- **Tri des indépendants** (32 sites, 9 ❤️), lecture validée par Adrien : accent chaud, la promesse
  d'abord, la personne présente mais discrète (pas de grande photo).
- **Second tour** (13 sites, 3 ❤️ : Morningside, Kaay, Won), lecture validée : titre avec un mot en
  couleur, preuves juste dessous, voix « nous », petits éléments autour du titre.
- **Finale** : Morningside (structure et contenu) + l'idée du haut de page de Jeff Brokaw (un visuel
  fait de vrais travaux qui raconte au défilement). Le cube lui-même est refusé.
- **3 hauts de page dessinés** sur un canevas Claude Design (éventail de fenêtres, avatar à son
  établi, avant → après), puis les animations des 2 et 3 montrées en vrai. **Choix : avant → après.**
- **Maquette** du haut de page, des logos, du constat, de L'atelier et du dernier appel, dans la DA
  retenue, textes repris du site actuel.
- Archivée : 2026-11-23_audit-refonte-et-retour-ancien-contenu (close ; son seul item ouvert qui
  n'était repris nulle part est passé dans `reste-a-faire.md`, créé ce jour).

Liens :
- Maquette retenue : https://claude.ai/artifact/3Mvx1M1N7NX4dqnkWYshnn
- Canevas des 3 hauts de page : https://claude.ai/artifact/ASHY766JEZs97cybyQsYTY
- Animations 2 et 3 : https://claude.ai/artifact/MAajkgFJSZw2QXye6JsUYM
- Planches de tri (votes enregistrés dedans) : 53 studios https://claude.ai/artifact/YEc9bQiL9avoHfXoNmQipD ·
  tour 3D écarté https://claude.ai/artifact/NFPCm8BGMYZYi6WJ2jpRyQ · 32 indépendants
  https://claude.ai/artifact/Td1X9Sya51KpTRMug2Kgtd · second tour https://claude.ai/artifact/8SyBoBzDt5zKngccuXkzQD

## Reste à faire

- [ ] Adrien : les deux chiffres réels du haut de page (ce qu'ils mesurent compris).
- [ ] Adrien : chiffres de la campagne Demeteria (envoyés, ouvertures, réponses, rendez-vous), à
  lire dans Emelia.
- [ ] Adrien : accord de Clément Serre et de l'École Pyrène pour être nommés (sinon cas anonymes).
- [ ] Captures des outils de l'atelier avec données fictives : Cockpit, Job Finder (données réelles à
  masquer), Viloris Studio, Bookvox.
- [ ] Textes section par section dans la DA retenue, validés un par un : phrase de bascule du constat,
  texte de L'atelier, nouveau titre de Réalisations, voix « nous ».
- [ ] L'outil fictif du haut de page (« Suivi des devis ») : le remplacer par un vrai cas client une
  fois les accords obtenus, ou garder l'exemple fictif.
- [ ] Une vraie photo d'Adrien pour la section fondateur.
- [ ] Ensuite : intégrer la DA dans le site (branche depuis `dev`, lot par section).
- [ ] Corriger la police des titres (bug Space Grotesk), indépendamment du look.
- [ ] Accessibilité à corriger quel que soit le look : contraste du texte blanc sur les boutons bleus,
  étiquettes du formulaire, focus de la modale, mouvement réduit, cibles tactiles mobiles.
- [ ] Lien de la vidéo LinkedIn du CRM Serre, si on veut l'afficher.
- [ ] Optionnel : une phrase de Clément Serre pour remplacer le témoignage Delbeck.
- [ ] Plus tard : passer à Next 16 (2 alertes PostCSS restantes) et retirer `runtime = "edge"` de
  `app/og/route.tsx`.
- [ ] Optionnel : alerte téléphone en cas d'échec du formulaire (ntfy, hors Gmail).
- [ ] Si les aperçus de `dev` doivent envoyer des mails : ajouter les variables Gmail pour Preview.
- [ ] Optionnel : activer les alertes Dependabot sur le dépôt GitHub.

## Blockers

- Chiffres du haut de page et de Demeteria, accords Serre et Pyrène, captures des outils : tout
  vient d'Adrien.

## Décisions

- **Ton du site** : artisan chaleureux, voix « nous », page calme. Deux moments animés seulement :
  le haut de page et le constat. Tout reste immobile si le visiteur demande moins d'animations.
- **Modèle** : Morningside pour la structure (logos sous le titre, constat en phrases qui s'allument
  une à une puis bascule, méthode en 3 étapes, chiffres, FAQ, phrase manifeste finale).
- **Haut de page** : titre à gauche, mot fort en orange, deux chiffres, bouton bleu. À droite,
  « avant → après » : tableur, e-mails et post-it qui glissent dans un outil propre, l'avatar en petit
  à côté. Écartés : l'éventail de fenêtres, l'avatar à son établi, le cube.
- **Couleurs** : noir légèrement chaud, bleu Viloris pour le mot clé de chaque titre et le bouton,
  touche orange pour le mot fort du haut de page et les chiffres.
- **L'avatar** reste petit et discret ; les grandes photos plein écran sont refusées.
- Méthode retenue pour la suite des tris : proposer ma lecture des ❤️ et la faire valider avant de
  construire l'étape suivante.
