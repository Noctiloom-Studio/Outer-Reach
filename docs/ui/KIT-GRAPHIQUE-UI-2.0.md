# Outer Reach Online 2.0 — Kit graphique UI
Noctiloom Studio — Chantier 02 — 03/12/2026 — v0.2 — production

**Statut : planche graphique validée par le studio le 03/12/2026 ; kit technique en cours de validation.** Ce document complète le [référentiel officiel](../REFERENTIEL-OUTER-REACH-2.0.md). L'[image maîtresse](../../OUTER-REACH-2.0-REFERENCE.png) a été inspectée visuellement et reste intacte. Une éventuelle planche de kit distincte, déjà produite dans la conversation, n'a pas été retrouvée dans le dépôt ; ne pas la recréer ni la remplacer sans contrôle.

## 1. Composition observée
- En haut à gauche : portrait circulaire avec niveau, bandeau système et secteur.
- En haut au centre : quatre jauges horizontales, chacune avec pictogramme, libellé et valeur.
- En haut à droite : radar circulaire, quadrillage, points et orientation.
- À droite : panneau mission avec titre ambre, objectifs et cases d'état ; plus bas trois commandes contextuelles octogonales.
- Au centre : monde spatial libre, viseur discret centré sur le vaisseau, marqueurs à coins ouverts et étiquettes reliées aux objets.
- En bas : bandeau métallique à cinq onglets ; onglet sélectionné rehaussé et ambre, autres bleu-cyan.
- L'habillage métallique bleu nuit et les détails cyan encadrent les informations sans recouvrir inutilement la zone de pilotage.

Les libellés de la référence sont illustratifs. Le texte en jeu doit être indépendant du graphisme. Libellés français proposés : Carte, Vaisseau, Inventaire, Missions, Comms ; Amarrer, Scanner, Miner ; Coque, Bouclier, Soute, Énergie. Le nom des lieux et les valeurs ne doivent pas être gravés dans un asset.

## 2. Tokens initiaux
Valeurs ci-dessous proposées à partir de l'observation visuelle, non issues d'un échantillonnage colorimétrique exact. À valider en confrontant la planche existante et le prototype au visuel maître. Ne pas traiter ces valeurs comme une charte définitive.

| Token | Valeur proposée | Usage |
|---|---|---|
| space | #080E20 | Fond spatial de secours |
| panel | #0B1929 | Fond opaque de fenêtre |
| panel-raised | #142B40 | Boutons / haut de biseau |
| edge-shadow | #173B56 | Contour secondaire |
| edge-steel | #5688A7 | Contour métallique |
| cyan | #58D8F4 | Icônes, repères, informations |
| text | #EEF6FF | Texte principal |
| text-muted | #9DB5C8 | Texte secondaire |
| active | #FFD16B | Onglet sélectionné / objectif |
| hull | #25E4A2 | Coque |
| shield | #21C9F4 | Bouclier |
| cargo | #F9CA56 | Soute |
| energy | #A66BFA | Énergie |
| alert | #FF6542 | Alerte explicite |

Typographie : sans-serif compacte et lisible, chiffres tabulaires ; choix de fonte final à valider. Proposer corps 12–14 px CSS, titres 14–16 px, libellés secondaires 11–12 px sur mobile. Éviter la typographie pixelisée pour les petits textes. Marges de base 4, 8, 12, 16 px ; biseaux 6–10 px sur petits éléments et 10–14 px sur panneaux ; traits 1–2 px CSS. Valeurs initiales non mesurées.

## 3. Catalogue de composants
| ID | Composant | États minimum | Structure |
|---|---|---|---|
| UI-01 | Panneau métallique | normal, focus, alerte | fond + contour à pans coupés + ombre |
| UI-02 | Bandeau localisation | normal, secteur inconnu | portrait indépendant, niveau, titre et sous-titre |
| UI-03 | Jauge | pleine, partielle, vide, critique | icône + piste + remplissage + valeur |
| UI-04 | Radar | normal, cible, indisponible | anneaux, grille, marqueurs, orientation dynamiques |
| UI-05 | Panneau mission | active, terminée, vide | en-tête ambre, liste, fermeture/repli |
| UI-06 | Commande octogonale | normal, pressé, focus, désactivé | cadre + icône + texte indépendant |
| UI-07 | Barre navigation | normal, sélectionné, focus, notification | 5 onglets, état actif ambre et surélévation |
| UI-08 | Marqueur monde | détecté, ciblé, hors portée | 4 angles indépendants, cyan ou ambre |
| UI-09 | Étiquette monde | normal, cible, masquée | cadre compact, nom, sous-texte, liaison |
| UI-10 | Réticule | normal, ciblage | arcs + traits, non interactif |
| UI-11 | Fenêtre générique | ouverte, vide, erreur, chargement | cadre indépendant, contenu, fermeture |
| UI-12 | Indicateurs | information, succès, alerte | pictogramme, texte, couleur secondaire |

## 4. Règles d'échelle et ergonomie
Sur l'image maîtresse, les trois blocs supérieurs sont disposés sur une ligne, avec des largeurs visuelles approximatives de 40 %, 32 % et 22 % de l'écran. Le radar conserve une forme circulaire et la navigation occupe toute la largeur utile. Le monde doit rester majoritaire.
Ne pas réduire uniformément une capture en fond d'écran : la taille des textes et cibles tactiles est indépendante de la mise à l'échelle du monde. Sur petits écrans, compacter ou replier les détails secondaires plutôt que diminuer excessivement le texte. Les tailles cibles de navigation et commandes seront contrôlées au chantier 04, viser 44 px CSS par cible tactile. Utiliser les zones sûres et prévenir le chevauchement des fenêtres. Pas de défilement global.
Les ornements peuvent utiliser des SVG ou des PNG transparents découpés avec zones extensibles (9-slice). Ne pas étirer des coins ou des pictogrammes. Le radar, les valeurs, le viseur et les états de mission sont rendus dynamiquement. Les jauges affichent la valeur même lorsque la couleur ne peut pas être distinguée. Prévoir navigation clavier et focus visible.

## 5. Production et export
Noms cibles (non encore créés) : panel-frame, action-frame, nav-tab, nav-tab-active, radar-ring, marker-corners, reticle ; icônes map, ship, inventory, missions, comms, dock, scan, mine, hull, shield, cargo, energy, system, sector, station, gate.
- Conserver la planche originale dans docs/ui/ si elle est distincte de l'image maîtresse, sans la charger en jeu.
- Détourer/exporter individuellement les éléments approuvés ; ne pas découper le screenshot du jeu comme s'il s'agissait d'un atlas propre.
- Transparence réelle, bords nets, marges homogènes, aucune étiquette incrustée sur les composants interactifs.
- Privilégier les composants vectoriels/DOM pour les éléments dynamiques ; PNG sans perte pour les décors pixel art. Définir les tailles sources après inspection de la planche.
- Un manifeste d'assets final doit indiquer ID, chemin, dimensions sources, états, zone extensible et statut de validation.
- Aucune réintroduction des assets historiques sans accord.

## 6. Checklist de clôture
- [x] Image maîtresse inspectée directement et composition inventoriée.
- [x] Catalogue des composants et états préparé.
- [x] Palette et mesures de départ proposées (non définitives).
- [ ] Récupérer et archiver la planche UI déjà réalisée, si distincte.
- [ ] Confirmer couleurs, mesures, typographie et rendu contre la planche.
- [ ] Exporter les composants individuels et créer le manifeste.
- [ ] Présenter un aperçu du kit assemblé et valider à taille réelle.
- [ ] Contrôler les états et les dimensions avant clôture.

Aucun code jouable modifié. Aucun test navigateur ni contrôle colorimétrique exécuté. Le chantier 03 ne démarre pas avec ce document ; le kit reste à finaliser et valider.

## 7. Livraison intermédiaire v0.2 — 03/12/2026

La nouvelle planche graphique a été approuvée. La palette du manifeste remplace les propositions chromatiques initiales (section 2). Les différences de contenu de la planche (sept onglets, jauges et exemples de monnaies) restent illustratives : cinq onglets et quatre jauges de la référence maîtresse sont conservés, sans ajouter de monnaie ni de mécanique. Les valeurs d'alerte et de texte secondaire restent des compléments techniques proposés.

- 13 icônes PNG détourées de la planche, 32×32 px, palette réduite à 24 couleurs ; contrôle visuel des découpes effectué.
- 12 icônes SVG complémentaires reconstruites ; 6 cadres SVG extensibles (9-slice 14 px) et 3 ornements radar/viseur/marqueurs. Les SVG ne sont pas des découpes exactes de la planche.
- [Manifeste](../../assets/ui/manifest.json), [CSS](../../assets/ui/kit.css), [galerie HTML](galerie.html). Ouvrir la galerie dans un navigateur local avec l'arborescence du dépôt intacte. La galerie est volontairement défilante, contrairement au futur écran de jeu.
- L'image maîtresse à la racine reste intacte. La planche intégrale validée reste dans la conversation : son archivage binaire haute définition dans GitHub reste à effectuer. Ne pas la remplacer par une version dégradée.
- Le jeu n'existe pas encore sur cette branche. Pas d'intégration au moteur ni de tests navigateur déclarés réussis. Une revue de la galerie à taille réelle et la validation des SVG complémentaires restent nécessaires avant clôture.
- Workflow actualisé par décision du studio : livraisons sur dev, main inchangée jusqu'à validation et contrôles.
