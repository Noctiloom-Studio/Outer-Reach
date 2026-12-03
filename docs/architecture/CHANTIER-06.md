# Chantier 06 — Stations spatiales
v0.6.0 — Livraison sur dev.

Trois PNG transparents 128×128 : station orbitale à anneau et quatre bras, avant-poste industriel à modules de fret, relais scientifique à panneaux solaires. Dessins pixel art raster générés par code, sans perspective ni rotation isométrique. Palette métallique cohérente avec les accents cyan, ambre et violet du kit UI. Source reproductible : tools/generate-stations.mjs. Manifeste : assets/stations/manifest.json.

La station existante conserve ses coordonnées. Deux autres stations de démonstration sont placées dans la même zone d’essai pour faciliter l’inspection des silhouettes. Leurs appellations et positions sont provisoires, sans attribution de services ni modification du lore. Les sprites sont centrés en coordonnées monde, avec taille indépendante du viewport. Rendu nearest-neighbor, exclusion des objets hors caméra, fallback en cas d’image indisponible. Radar et marqueurs lisent la collection de stations. Le HUD, le fond spatial et le pilotage restent en place.

Aucun amarrage, commerce, collision, stockage ou service de station ajouté ; ils relèvent des futurs chantiers. Tests unitaires de catalogue et culling, contrôle navigateur des trois textures, présence d’au moins une station au démarrage et régressions sur neuf formats. Validation artistique humaine et performance sur appareil réel à effectuer. Aucune promotion main sans accord.
