# Chantier 18.0A — Charte et kit UI, candidat 1
11/12/2026 — proposition à validation visuelle, pas encore intégrée au jeu.
 
## Références et périmètre
Conserver assets/ui/kit.css et les assets validés. La planche autonome docs/ui-kit/index.html charge uniquement assets/ui/kit-v2.css. Elle ne modifie ni sauvegarde, ni moteur, ni cockpit en production. Les données affichées sont fictives. Les pictogrammes sont ceux déjà présents ; l'atlas original relève de 18.0B.

## Règles proposées
- Palette dérivée du kit existant : vide #090f1d, surface #102438, relief #173448, contour #54758c, cyan #60e1ff, sélection ambre #ffca5c, texte #edf6ff, secondaire #9db5c8. Vert de cycle #83c9a0, critique #ff8790, énergie #9b65ff. Ne pas modifier les couleurs ORION ou constructeurs.
- Espacement 4/8/12/16 px, rayon 5 px, police système, chiffres tabulaires. Cible tactile 44 px lorsque la place le permet ; exceptions cockpit compact à tester explicitement.
- Surfaces sobres, contours fins, pas de lueur permanente, icônes pixelisées existantes. Cyan pour action principale, ambre pour sélection, rouge pour danger. Un libellé et/ou symbole accompagne chaque état.
- États : standard, survol, pression, focus visible, sélection, indisponible et verrouillé. Un verrou ne signifie jamais une nouvelle restriction de gameplay.
- Fenêtres : titre, fermeture accessible, contenu local défilable si nécessaire ; pas de défilement global du jeu. Planche de documentation défilable par exception.
- Barres proportionnelles avec valeurs réelles lors de l'intégration ; cycle de démonstration statique, aucune simulation du moteur.
- Comms : exemples visuels seulement, aucun service réseau.

## Réception
Valider visuellement la planche, puis migrer par écran sans toucher aux dimensions du HUD ni aux mécaniques. Tester les neuf résolutions habituelles, focus clavier, états désactivés et ouverture/fermeture de dialogue. Vérifier contrastes sur fonds réels et absence de débordement. Ne pas déployer sur main avant tests verts et accord utilisateur.

## 18.0A.1 — HUD supérieur
Portrait 40–56 px selon largeur, cadre et radar inchangés en dimensions, identité et ligne tactique conservées. Nouveau logo validé par le joueur, intégration binaire distincte à confirmer. Planche pixel art HD à produire. Validation navigateur requise.

## 18.0A.3 — jauges du cockpit
Habillage HD apprécié par le joueur. Demande : retirer les libellés visibles des jauges, afficher une petite icône à gauche, conserver les valeurs et placer le fret à droite de l'énergie. Une seule rangée, valeurs au-dessus à droite de chaque barre pour préserver la largeur utile sur mobile ; noms accessibles via les détails existants. Aucun changement de mécanique ni de hauteur du cockpit. Tests navigateur adaptés.

## 18.0A.4 — double instrumentation
Joystick à gauche, cadran des quatre ressources à droite, diamètre identique, commandes contextuelles au centre. Anneaux concentriques coque, bouclier, énergie, fret ; valeurs réelles et diagnostic au toucher, alarmes faibles ressources/fret presque plein. Modules seuls dans le bandeau ; vitesse non affichée, pilotage automatique dans le flux tactique. Cadre HD du joystick et arcs SVG dynamiques continus ; segmentation et effets de dégâts à peaufiner après validation visuelle.

## 18.0A.5 — finition du cadran
Même asset de cadre, même diamètre, même origine de peinture que le joystick. Anneaux segmentés : coque 12, bouclier 10, énergie 8, fret 6. Remplissage partiel du dernier segment selon les données réelles ; seuils d'alerte conservés. Aucun changement de disposition.

Correctif 18.0A.5 : cadre dédié aux ressources, sans flèches directionnelles, symbole central de diagnostic. Dimensions identiques au joystick, habillages distincts.

## 18.0A.6 — uniformisation validée
Cadre panel-compact du système repris sur navigation, modules, fenêtres, diagnostic et actions. Cadran : véritable texture du joystick, intérieur masqué par disque opaque pour ne conserver que le contour. Actions centrées, taille nominale 64 % du joystick, adaptation à trois actions et retour sur deux lignes à quatre ou cinq actions sur mobile étroit. Pas de modification des règles de disponibilité.
