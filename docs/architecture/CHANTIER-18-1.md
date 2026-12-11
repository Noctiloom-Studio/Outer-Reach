# Chantier 18.1 — Optimisation UI/UX

## 18.1A — Cockpit compact
Modules circulaires de 40 à 44 px, anneau de cycle alimenté par --cycle existant, icônes et états conservés. Retrait du cadre englobant des modules et de la bordure supérieure du menu. Instruments abaissés de 16 px logiques. Navigation conservée, aucun changement de gameplay. Tests des dimensions, des formes et des chevauchements sur les neuf résolutions.

## Feuille de route validée
- 18.1B : marché des minerais et gaz en tuiles de type inventaire.
- 18.1C : raffinage et fabrication, sélection de recettes et composants en tuiles.
- 18.1D : chantier naval et équipements.
- 18.1E : optimisation des espacements de toutes les interfaces.
- 18.1F : audit mobile, tablette et PC.

Pas de défilement global, privilégier les onglets et grilles ; défilement interne exceptionnel. Les données réelles et règles existantes priment sur les maquettes illustratives.

## 18.1B — marché en tuiles
Cinq catégories du catalogue réel : minerais, gaz, raffinés, composants, données. Réutilisation du modèle et des icônes de l'inventaire. Tuiles des marchandises détenues, quantité et rareté ; fiche unique et vente unitaire / lot / intégralité. Sélection conservée après transaction tant que possible. Aucun achat introduit : le moteur actuel ne permet que la vente. Grille et contrôles compacts, défilement interne de secours en hauteur réduite. Tests de filtre vide, retour, sélection et vente existante.

## 18.1C — industrie et entrepôt
Recettes sélectionnables par tuiles, composants requis et stock local, production unitaire ou maximale. Entrepôt commun également converti en tuiles avec catégories et sélection. Dépôt et retrait inchangés. Services et recettes du moteur conservés. Le défilement interne reste possible pour la combinaison production/entrepôt sur écran court.

## 18.1D — hangar et équipements
Sélecteur constructeur et quatre coques par branche, fiche unique, matériaux en tuiles, fabrication et activation selon les règles existantes. Modules sélectionnables via leurs icônes, détails et actions contextuelles. Sélection conservée après opération. Catalogue complet d'essai graphique hors station inchangé.

## 18.1E — optimisation des espacements
En-têtes et marges des services rapprochés, feedback vide sans hauteur réservée, grille fixe à six colonnes pour les catégories de ressources, tuiles limitées en hauteur courte, hangar et matériaux compactés. Conservation des actions et du scroll interne de secours ; aucun scroll global ajouté.

## 18.1F — audit multiplateforme automatisé
Extension Playwright : commerce, cinq catégories réelles, sélection tactile, raffinage, assemblage, hangar, modules et entrepôt sur cinq formats représentatifs (320×568, 390×844, 844×390, 768×1024, 1366×768), en complément des neuf formats cockpit existants. Vérification des limites des fenêtres, accès au désamarrage, absence de débordement horizontal ou de scroll global. Validation visuelle humaine toujours nécessaire.
