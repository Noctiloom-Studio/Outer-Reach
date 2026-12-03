# Chantier 03 — Structure du jeu
03/12/2026 — v0.3.0 — Livraison sur dev, validation en cours.

## Choix techniques
HTML/CSS/JavaScript natif, Canvas 2D pour le monde, DOM pour l'interface et les fenêtres. Aucun framework ni dépendance d'exécution. Portrait centré sur les écrans larges, viewport dynamique, pas de défilement global. Canvas redimensionné avec DPR plafonné à 2. Déplacement libre avec vitesse maximale, inertie, bornes du monde, caméra indépendante et pas fixe à 60 Hz plafonné après interruption. Entrées clavier AZERTY/QWERTY et pointeur tactile/souris unifiées. Fenêtres modales suspendant la simulation ; les entrées sont neutralisées à la perte de focus.

## Modules
- src/core/simulation.js : simulation pure, pas fixe, caméra, directions.
- src/input/controller.js : clavier et joystick.
- src/render/space.js : rendu procédural temporaire.
- src/ui/hud.js et game.css : HUD provisoire, fenêtres et adaptation.
- src/main.js : composition et cycle de vie.
- assets/ui : kit du chantier 02 réutilisé sans remplacement.
- tools/serve.mjs : serveur local de développement.
- tests : logique pure et smoke navigateur sur neuf tailles d'écran.

## Limites assumées
Le vaisseau, les astéroïdes, la station et les étoiles sont des formes de test, non des assets définitifs. Pas de collisions, combat, extraction, sauvegarde, économie, réseau, missions fonctionnelles ou carte complète. Les cinq fenêtres affichent explicitement leur statut de démonstration. Pas de plein écran natif forcé. Le HUD final appartient au chantier 04. Les fichiers d'art existants et l'image maîtresse restent intacts.

## Validation
Tests de logique et smoke Chromium fournis ; résultats CI à vérifier sur le commit livré. Les tests navigateur couvrent le clavier, le joystick via souris (pas un geste tactile matériel), les cinq fenêtres, l'absence de débordement et d'erreurs sur neuf viewports. Pas de mesure de performance sur appareil réel ni de comparaison pixel à pixel. La planche HD du chantier 02 reste à archiver.
