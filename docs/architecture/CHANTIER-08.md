# Chantier 08 — Ressources et astéroïdes
v0.8.0 — Livraison sur dev.

Quatre gisements 96×96 et quatre icônes de ressource 32×32, PNG indexés transparents, générés par code : Ferrite (cuivre/brun), Cobalt (bleu), Silice (vert pâle), Aéthérite (violet). Les noms, couleurs et types sont des propositions non définitives. Les silhouettes, reliefs et veines varient avec les graines. Sources : tools/generate-resources.mjs ; manifeste assets/resources/manifest.json.

| Ressource | Gisement | Icône |
|---|---|---|
| Ferrite | ![](../../assets/resources/deposits/ferrite.png) | ![](../../assets/resources/icons/ferrite.png) |
| Cobalt | ![](../../assets/resources/deposits/cobalt.png) | ![](../../assets/resources/icons/cobalt.png) |
| Silice | ![](../../assets/resources/deposits/silica.png) | ![](../../assets/resources/icons/silica.png) |
| Aéthérite | ![](../../assets/resources/deposits/aetherite.png) | ![](../../assets/resources/icons/aetherite.png) |

Le catalogue est distinct du rendu. Les quatre coordonnées et rayons existants sont conservés, ainsi que le radar. Les sprites sont chargés une seule fois et affichés en nearest-neighbor ; les objets hors caméra sont ignorés. Les marqueurs proches indiquent le nom de la ressource lorsque les repères visuels sont actifs ; le scanner ne réalise pas encore une analyse gameplay. Aucun minage, stock, prix, rareté, rendement, respawn, collision ou progression ajouté. Les icônes sont prêtes pour le futur inventaire, non utilisées pour simuler un stock. Aucun changement de HUD, stations, vaisseaux ou pilotage hors intégration des gisements.

Contrôles : catalogue, coordonnées et indépendance des instances, visibilité, chargement des quatre gisements et des quatre icônes, neuf viewports et régressions. La validation graphique et les performances réelles restent à vérifier. Pas de promotion main sans accord.
