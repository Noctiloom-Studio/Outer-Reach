# Outer Reach Online 2.0 — Référentiel officiel

**Noctiloom Studio — 03/12/2026 — v1.2**  
**Chantier 01 : Référentiel**  
Statut : validé par le responsable du projet le 03/12/2026.

## 1. Objet et hiérarchie des références

Outer Reach Online 2.0 est une refonte du jeu spatial navigateur, mobile-first, en 2D vue strictement de dessus et pixel art HD. La direction visuelle prime sur la réutilisation de l'ancienne interface.

Référence graphique maîtresse : [OUTER-REACH-2.0-REFERENCE.png](../OUTER-REACH-2.0-REFERENCE.png). Ce fichier doit rester intact, à la racine du dépôt. La feuille de route du 03/12/2026 constitue le cadre des chantiers. Les détails de mise en œuvre du présent document sont des conventions initiales, révisables après validation explicite du studio. Toute divergence visible avec l'image doit être justifiée et validée avant intégration.

Ne pas confondre maquette et jeu : aucun élément interactif ne doit être simulé uniquement par une image de fond ; chaque élément d'interface doit avoir sa propre structure et son comportement.

## 2. Identité du jeu

La [Bible de l’univers et des vaisseaux](BIBLE-OUTER-REACH.md) consolide les décisions narratives, ORION, les corporations, le catalogue des seize coques et l’industrie validée le 03/12/2026. Elle prime sur les nomenclatures provisoires antérieures, sans modifier la référence graphique maîtresse. La [Bible des régions, systèmes et atlas interstellaire](BIBLE-REGIONS-SYSTEMES.md) complète ce canon pour le chantier 19.4 : distinguer régions et systèmes, préserver les cartes historiques, référencer les propositions de nomenclature et les schémas de l'écran Carte.

- Exploration spatiale : pilotage libre de son vaisseau, observation et exploration des systèmes des Marches d’Orée, découverte de structures, anomalies et ressources.
- Boucle cible : navigation → scan → extraction/exploration → retour ou interaction avec une station → gestion du vaisseau et de l'inventaire → progression.
- Missions de transport, commerce, minage, combat et exploration, communications et survie complètent progressivement cette boucle selon la feuille de route.
- Les fonctionnalités non encore conçues ne sont pas déclarées jouables ni considérées comme validées.
- Jeu gratuit sans cash shop, conformément à l'identité du studio. Le nom « Online » ne constitue pas à lui seul une spécification réseau ; le multijoueur simultané est exclu du périmètre initial V1 ; serveur et comptes restent à définir si nécessaires.

## 3. Direction artistique

### 3.1 Règles impératives

- Pixel art HD spatial, détaillé, cohérent d'un écran à l'autre.
- Vue 2D strictement de dessus pour le monde, les vaisseaux et les objets de jeu. Ne pas introduire d'isométrie, de perspective 3D ou de mélange avec des illustrations réalistes.
- Interface industrielle sombre : panneaux techniques, contours métalliques, accents cyan et dorés. Les couleurs doivent améliorer la lecture plutôt que multiplier les effets.
- Distinguer visuellement décor, éléments interactifs, objets collectables, vaisseaux, dangers et structures.
- Le décor doit laisser respirer le HUD et les objets jouables. Les étoiles, poussières et effets ne doivent pas masquer les informations essentielles.
- Éviter les surcharges, cadres emboîtés inutiles, néons omniprésents, texte en double et effets de flou sur les sprites.
- Conserver une cohérence de lumière, perspective, échelle apparente, densité de pixels et contraste entre assets. Aucune modification du référentiel visuel sans accord du studio.

### 3.2 Kit graphique (chantier 02)

La palette exacte, les mesures en pixels, les épaisseurs de bordures, les typographies, l'échelle de sprites et les marges seront relevées sur la référence puis consignées et validées au chantier 02. Ce chantier ne fige pas de valeurs arbitraires.

Le kit devra comprendre : fonds de panneaux, coins et bordures, boutons (normal, actif, pressé, désactivé), icônes de navigation, jauges, indicateurs, radar, fenêtres, marqueurs et styles de texte. Préférer des composants réutilisables, redimensionnables sans déformer les ornements. Une icône doit rester compréhensible à sa taille réelle ; prévoir un libellé ou un nom accessible.

### 3.3 Production des assets

La [planche Astrion Dynamics validée](art/ASTRION-DYNAMICS-REFERENCE.md) fixe le niveau qualitatif de la flotte. Le [brief de production des vaisseaux](art/BRIEF-PRODUCTION-VAISSEAUX.md) précise les contraintes de conception, les signatures des trois constructeurs restants et les étapes de validation avant intégration. Ces références complètent l’image maîtresse du jeu sans la remplacer.

1. Définir la fonction de l'asset, sa taille cible, sa perspective et ses états.
2. Produire un aperçu conforme au kit et à l'image maîtresse.
3. Vérifier la lisibilité à taille réelle sur mobile et la cohérence avec les assets existants.
4. Soumettre à validation graphique avant remplacement d'un asset validé.
5. Exporter le fichier final avec transparence si nécessaire, sans texte/cadre intégré sauf besoin explicitement validé.
6. Intégrer dans la catégorie appropriée, vérifier les chemins et supprimer uniquement les anciens fichiers réellement inutilisés après contrôle des références.

Utiliser PNG pour les sprites et éléments pixel art transparents ; autoriser des formats optimisés pour les fonds si la qualité est préservée. Éviter les réencodages destructifs des sprites. Nommage en minuscules ASCII, kebab-case, catégorie et rôle explicites. Ne pas stocker des essais volumineux dans les dossiers chargés par le jeu. Conserver les sources validées à part si elles sont utiles.

## 4. UI/UX et ergonomie

- Écran de jeu portrait plein écran dans l'espace disponible, sans défilement global de la page. Les listes longues peuvent défiler à l'intérieur de fenêtres dédiées sans déplacer le monde ni le HUD.
- Mobile prioritaire, format portrait conservé sur tablette et PC ; pas d'étirement des sprites, du décor ou de l'interface. Sur écran large, centrer et cadrer le jeu portrait sans modifier son identité.
- Nom du lieu en haut à gauche, radar en haut à droite, conformément aux principes précédemment retenus. Les positions et proportions détaillées seront vérifiées contre l'image au chantier 04.
- Le monde reste la surface principale ; ne pas créer un tableau de bord qui remplace l'espace de jeu.
- Inventaire, craft, arbre de progression et autres fenêtres sont des composants indépendants, affichés au besoin ; fermeture explicite et retour à l'action sans perte d'état.
- Ne pas dupliquer une information dans plusieurs zones ni ajouter un bandeau de titre redondant.
- L'interaction tactile doit rester utilisable sans survol. Prévoir des commandes clavier/souris adaptées sur PC. Toute action importante doit avoir un état de retour visible.
- Respecter les zones sûres des écrans, la lisibilité et un contraste suffisant ; viser des cibles tactiles de 44 px CSS lorsque l'espace le permet. Ne jamais utiliser la couleur comme seul indicateur critique.
- Pas de dialogue hors écran, de HUD recouvert par une notification persistante ou de bouton inaccessible. Les fenêtres modales empêchent les actions involontaires derrière elles.
- Le plein écran navigateur natif est soumis aux restrictions de la plateforme : optimiser d'abord le viewport et le mode installé éventuel, ne pas promettre un plein écran forcé sans geste utilisateur.

## 5. Règles techniques proposées pour le chantier 03

Privilégier une architecture web légère, modulaire, mobile-first. Le choix définitif du moteur et des dépendances relève du chantier 03, pas du chantier documentaire. Une base HTML/CSS/JavaScript modulaire avec Canvas 2D pour le monde et DOM pour l'interface est une piste initiale, non une décision irrévocable.

- Séparer simulation, rendu, entrées, données, UI et sauvegarde ; éviter un fichier monolithique ou la duplication de l'état.
- Utiliser des coordonnées monde indépendantes du viewport et du ratio de pixels. Maintenir une caméra distincte du HUD.
- Centraliser les commandes tactiles/clavier/souris derrière une couche d'entrées.
- Utiliser une boucle de rendu adaptée au navigateur et un pas de simulation maîtrisé. Borner les deltas après suspension/retour d'onglet.
- Préserver la netteté des sprites : alignement cohérent, filtrage adapté au pixel art ; vérifier les changements d'échelle réels plutôt que se fier à un réglage unique.
- Charger les assets nécessaires, limiter les allocations par frame, particules et effets ; prévoir des niveaux de qualité si nécessaire. Mesurer les performances sur un appareil modeste, ne pas annoncer un FPS garanti sans mesure.
- Les données du jeu sont distinctes de leur représentation graphique. Identifiants stables, données validées, absence de valeurs d'équilibrage dispersées.
- Les fenêtres ne doivent pas réinitialiser la simulation ou les autres données de jeu.
- Pas de secrets ou clés privées dans le code client. Si des services réseau sont ajoutés, validation côté serveur des opérations sensibles, règles d'accès et protection des données.
- La persistance au chantier 18 devra inclure schéma versionné, validation, migration et comportement explicite en cas de sauvegarde invalide ; pas de perte silencieuse. Les formats précédents ne sont pas présumés compatibles sans audit.
- Aucun test n'est considéré réussi sans résultat observé. Éviter les dépendances inutiles et ne pas désactiver les vérifications pour faire passer une livraison.

## 6. Organisation du dépôt

État constaté à l'ouverture du chantier : main ne contient que OUTER-REACH-2.0-REFERENCE.png. Les branches historiques ci-tests et claude/import-initial existent ; aucune branche dev n'a été trouvée. Ne pas les supprimer ni réintégrer leur contenu sans décision explicite.

Arborescence cible indicative, à matérialiser au chantier 03 uniquement selon les besoins :

```text
OUTER-REACH-2.0-REFERENCE.png
README.md
docs/
  REFERENTIEL-OUTER-REACH-2.0.md
  ui/
  architecture/
src/
  core/
  world/
  render/
  input/
  ui/
  data/
  persistence/
assets/
  ui/
  space/
  stations/
  ships/
  resources/
  structures/
  effects/
tests/
.github/workflows/
```

Ne pas créer de dossiers vides, ni répliquer l'image maîtresse dans les assets d'exécution. Le README public décrira le jeu sans dévoiler inutilement son contenu ; les documents de production restent dans docs/. Les fichiers de build et dépendances générées ne doivent pas être versionnés sans nécessité.

### Branches et intégration

- Le présent référentiel est archivé sur main, conformément à la feuille de route.
- Workflow validé : développement sur dev, tests automatiques verts, promotion contrôlée sur main, nouveaux tests et publication GitHub Pages. Aucun push forcé.
- Un chantier = périmètre défini, commits explicites en français, liste des fichiers modifiés et preuves de vérification. Pas de changement hors périmètre sans accord.
- Les évolutions graphiques importantes sont présentées au studio avant publication. Les modifications jouables sont vérifiées avant intégration sur main ; les contrôles automatiques seront mis en place au chantier 03.
- Ne jamais écraser main par une branche historique ou forcer un push pour masquer un problème. Préférer des corrections ciblées, une revue de diff et une promotion traçable.
- Le déploiement public sera défini au chantier 19 ; ne pas confondre fichier commité et jeu déployé.

## 7. Feuille de route de référence

| Chantier | Intitulé | Livrable attendu / validation |
|---|---|---|
| 00 | Nettoyage et référence | Image de référence conservée, main nettoyée — terminé |
| 01 | Référentiel | Charte et procédures archivées ; validé le 03/12/2026 |
| 02 | Kit graphique UI | Composants et états, tokens visuels et planche validée |
| 03 | Structure du jeu | Architecture, base jouable et tests initiaux |
| 04 | HUD principal | HUD fonctionnel fidèle à l'image sur tous les formats |
| 05 | Environnements spatiaux | Fonds et éléments de secteurs cohérents |
| 06 | Stations spatiales | Assets de stations et variantes nécessaires |
| 07 | Vaisseaux | Sprites, orientations, états visuels cohérents |
| 08 | Ressources et astéroïdes | Ressources et gisements identifiables |
| 09 | Portails et structures | Structures et marqueurs reconnaissables |
| 10 | Animations et effets | Animations lisibles et performantes |
| 11 | Navigation spatiale | Déplacement, caméra et commandes fiables |
| 12 | Scan et extraction | Boucle de détection et collecte testable |
| 13 | Stations | Interactions et services de stations |
| 14 | Vaisseau, inventaire et industrie | 16 coques de 4 corporations, fabrication des coques et modules ; voir la bible pour le périmètre et les dépendances |
| 15 | Carte et exploration | Carte, secteurs et repères |
| 16 | Missions et communications | Objectifs et messages fonctionnels |
| 17 | Combat et survie | Systèmes définis et équilibrés |
| 18 | Progression et persistance | Progression, sauvegardes et récupération validées |
| 19 | Audit et déploiement | Contrôles finaux, version stable et publication |

Les livrables détaillés sont des critères de cadrage ; les spécifications gameplay et le contenu exact seront traités dans leurs chantiers respectifs. Les chantiers 01–04 forment les fondations ; 05–10 les assets ; 11–17 le gameplay ; 18–19 la finalisation. Les prototypes techniques nécessaires peuvent être introduits dans la structure, sans déclarer un chantier gameplay terminé par anticipation.

## 8. Critères d'acceptation et méthode de travail

Pour chaque chantier :
- Identifier l'objectif, les dépendances, les fichiers et les critères de réussite.
- Conserver l'état fonctionnel précédent ; limiter la portée du changement.
- Contrôler la conformité visuelle avec l'image de référence, à dimensions comparables.
- Vérifier les états normal, actif, inactif, erreur et vide des interfaces concernées.
- Vérifier les tailles représentatives : 320×568, 360×640, 390×844, 430×932, 768×1024, 1024×768 et 1366×768 ; ajouter 844×390 et 1920×1080 pour les orientations larges. Cette matrice est proposée et ajustable au chantier 03.
- Vérifier le tactile, la souris, le clavier selon les commandes disponibles, absence de débordement page, chevauchements, distorsion, erreurs console et ressources manquantes.
- Pour toute mécanique, ajouter les cas limites pertinents, les transitions d'état, les actions répétées et les régressions.
- Consigner les tests réellement exécutés, les résultats, le commit et les anomalies restantes. Distinguer contrôle automatique, revue graphique et validation humaine.
- Ne clôturer un chantier qu'après satisfaction des critères et validation appropriée. Les chantiers suivants ne doivent pas contourner les anomalies bloquantes.

## 9. État de validation du chantier 01

Ce document formalise les règles connues et propose les conventions techniques et de production nécessaires au démarrage. Aucun code jouable, asset graphique ni branche n'est créé ici. Le fichier image a été identifié dans main mais son rendu n'a pas pu être inspecté directement au moment de la rédaction ; les règles visuelles décrivent donc les décisions textuelles du projet, et les mesures/couleurs exactes restent à relever au chantier 02. Le responsable du projet a approuvé ce référentiel le 03/12/2026. Au lancement du chantier 02, le rendu de l’image maîtresse a pu être consulté : panneaux bleu nuit à pans coupés, bordures métalliques bleu-cyan, état actif ambre, jauges vert/cyan/ambre/violet, radar circulaire et cinq onglets de navigation. Les dimensions et les couleurs exactes restent à formaliser dans le kit graphique avant sa validation.
