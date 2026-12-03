# Chantier 07 — Vaisseaux
v0.7.0 — Livraison sur dev.

Quatre silhouettes distinctes, dessinées par code en pixel art raster transparent : Éclaireur (départ), Prospecteur, Cargo, Intercepteur. Chaque type dispose d'un PNG nord 48×48 et d'un atlas 192×192, 16 orientations à pas de 22,5°, obtenues par rotation discrète de l'original et échantillonnage nearest-neighbor. Générateur reproductible tools/generate-ships.mjs ; manifeste assets/ships/manifest.json. Aucun nom de classe ni rôle n'est définitif.

Le triangle provisoire est remplacé par l'Éclaireur. Le rendu utilise l'orientation de vol existante et le sprite pré-calculé, sans faire tourner un bitmap à chaque frame. Sillage de propulsion simple piloté par la vitesse, sans consommation ni modification de l'inertie. La fenêtre Vaisseau montre les quatre silhouettes ; aucune sélection, achat ou caractéristique de gameplay ajoutée. Pas de nouveaux PNJ, collisions, combats, ressources, équipements ou animations avancées. Les trois autres modèles sont des aperçus, réservés à la validation graphique et aux futurs chantiers. Les stations, fonds et HUD restent en place.

Tests catalogue, orientation et bouclage, niveau de propulsion, chargement des atlas, rendu de l'Éclaireur, cap est, galerie et régressions sur neuf formats. Validation artistique humaine et performance sur appareil réel à effectuer. Aucune promotion main sans accord.
