# Chantier 09 — Portails et structures spatiales
v0.9.0 — Livraison sur dev.

Trois PNG transparents 128×128 en pixel art raster généré par code, vue strictement de dessus : porte de saut à ouverture transparente et émetteurs de champ, balise à panneaux solaires et émetteur central, structure abandonnée à coque endommagée et débris. Palette cyan, vert pâle et métal patiné. Générateur : tools/generate-structures.mjs. Manifeste : assets/structures/manifest.json.

| Type | Aperçu réel | Taille monde | Radar |
|---|---|---:|---|
| Porte de saut | ![](../../assets/structures/jump-gate.png) | 112 | ring |
| Balise de navigation | ![](../../assets/structures/navigation-beacon.png) | 48 | triangle |
| Structure abandonnée | ![](../../assets/structures/derelict.png) | 96 | square |

Les trois objets sont ajoutés aux Marches d’Orée à des coordonnées de démonstration distinctes des gisements et des stations. Leur position et appellation restent à valider. Le catalogue est séparé du rendu et de l'état du joueur ; aucun changement des positions existantes. Affichage nearest-neighbor, culling caméra, fallback si image indisponible, repères contextuels à 400 unités, symboles de radar distincts par forme et couleur. Aucune téléportation, collision, récompense, action de récupération, changement de secteur, transmission ou nouvelle mécanique de combat. Les structures seront raccordées aux chantiers gameplay concernés. Le scan reste une commande d'affichage des repères.

Tests du catalogue, positions non superposées, instances indépendantes, visibilité, chargement des trois textures, formes des marqueurs radar et régressions sur neuf formats. Validation artistique humaine et performances sur matériel réel restent à contrôler. Aucune promotion main sans accord.
