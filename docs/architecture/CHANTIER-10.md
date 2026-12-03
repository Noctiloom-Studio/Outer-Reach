# Chantier 10 — Animations et effets visuels
v0.10.0 — Livraison sur dev.

## Périmètre
Animations calculées en Canvas 2D à partir des sprites validés en jeu en v0.9.0 : quatre arcs et points lumineux dans l'ouverture du portail, pulse de la balise, feu de position des stations, longueur de propulsion modulée, onde de repérage lors de la réactivation du scanner visuel. L'onde est ancrée à la position de déclenchement, ne dure que 1,1 seconde et s'arrête à 210 unités. Aucune conséquence gameplay. Les marqueurs masqués restent masqués ; aucun changement de portée effective du radar.

## Rendu et accessibilité
Pas de nouvel atlas, texture, filtre flou, particules persistantes ou dépendance. Effets limités aux objets déjà sélectionnés par le culling de la caméra. Horloge visuelle séparée de la simulation, delta borné à 100 ms, arrêt lors des modales et suspension de l'onglet. Respect de prefers-reduced-motion : accents statiques, suppression de l'onde et variation de propulsion neutralisée. Les sprites précédents et le HUD ne sont pas remplacés ; l'alpha et les styles sont restaurés après chaque couche.

## Validation
Tests unitaires : cycle, pause, delta invalide, onde unique et expirée, position stable, mouvement réduit, propulsion bornée. Tests navigateur : état actif/pausé, onde de scan, propulsion, mode réduit et neuf formats existants. La fluidité sur appareil réel et la validation visuelle humaine restent à effectuer. Les durées, intensités et portée purement visuelle sont des conventions provisoires, sans nouvelles règles gameplay. Aucun déploiement main sans accord.
