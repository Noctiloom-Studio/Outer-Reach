# Chantier 04 — HUD principal
Version 0.4.0 — 03/12/2026 — première implémentation sur dev.

## Composition
Localisation et emblème de pilote à gauche, quatre jauges au centre, radar circulaire à droite ; objectif de démonstration repliable et trois commandes contextuelles octogonales ; cinq onglets en bas ; joystick et vitesse conservés. Le radar projette les positions du monde avec une portée de 600 unités et oriente le repère du joueur selon le cap. Les repères du monde sont dessinés en Canvas et peuvent être masqués/affichés avec Scanner.

## Limites de périmètre
Les valeurs Coque/Bouclier/Soute/Énergie sont un état de présentation initial, sans consommation, combat, inventaire ni économie. Le niveau 01 et l'objectif de pilotage sont des éléments de démonstration. Amarrer et Miner sont visuellement indisponibles ; ils expliquent leur indisponibilité sans modifier l'état du jeu. Scanner bascule seulement les repères visuels, pas un vrai scan de ressources. Les fenêtres du chantier 03 restent des démonstrations. Les illustrations du monde et le portrait de pilote restent provisoires ; aucun asset historique réintroduit. Le kit validé est conservé. Les détails d'implantation sont adaptés aux petits formats, non une reproduction pixel à pixel de l'image maîtresse.

## Contrôles
Tests de projection radar et jauges, régression moteur, contrôles navigateur des neuf dimensions, présence des quatre jauges, limites et chevauchements du HUD, repli mission, repères, pilotage et fenêtres. Ne pas considérer les tests CI comme réussis avant constat du résultat du commit. Validation visuelle humaine à effectuer. Aucun changement de main dans ce chantier.
