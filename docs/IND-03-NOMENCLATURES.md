# Outer Reach Online — IND-03 : nomenclatures industrielles V0.1

16 décembre 2026 · proposition chiffrée, non active. [Suivi Nexus #27](https://github.com/Noctiloom-Studio/Noctiloom-Nexus/issues/27). Base DEV afe4ab8, bible §8.1 et §8.2a. Les principes sont approuvés par Vekamel ; les chiffres, noms des composants nouveaux et conditions précises des plans restent des propositions. Ne pas remplacer les recettes jouables ni exiger des ressources de combat avant que le combat, les plans et la reprise sûre existent.

## 1. Chaîne commune et spécialités

Les quatre composants actuels restent utilisables. Plaque = 2 ferrites raffinées ; circuit = 1 cobalt raffiné ; bloc optique = 1 silice raffinée ; cellule = 1 aéthérite raffinée. IND-02 offre également la synthèse gazeuse (20 H + 20 He + 4 ferrites raffinées) et l'étalonnage scientifique (1 donnée scientifique + 3 ferrites raffinées). Chaque raffiné demande 1 minerai brut. Aucun changement de prix à ce stade.

Sept nouveaux composants proposés, à produire en station industrielle (noms et recettes à confirmer, prix et volumes propres à fixer avant création des objets) :

| Composant | Usage | Intrants pour une unité |
| --- | --- | --- |
| Cœur de capteurs | Astrion | 1 circuit + 1 bloc optique |
| Tête d’extraction | Karvex | 1 plaque + 1 circuit |
| Châssis de fret | Meridian | 2 plaques + 1 circuit |
| Unité de défense | Vanth | 1 plaque + 2 circuits |
| Coupleur de propulsion | Commun M+ | 1 cellule + 2 xénons + 2 gaz éthériques |
| Renfort d’alliage | Commun L+ | 2 plaques + 1 noctyrite raffinée + 2 nébuliums |
| Noyau haute densité | Commun XL | 1 cellule + 1 vespérite raffinée + 2 umbriums |

Les six gaz ont ainsi une utilisation proposée. Les quatre pièces spécialisées se combinent avec le tronc commun ; pas de doublons par taille. Préférer des quantités croissantes à quatre versions presque identiques de chaque pièce. Les modules spécialisés et leurs stats sont un lot ultérieur ; aucune mécanique de défense ou d'armement créée ici.

### IND-03b — Catalogue actif sur DEV, valeurs d'essai

Les sept pièces sont produisibles en assemblage, stockables, transportables et revendables. Les valeurs suivantes sont choisies pour comprimer modérément le volume et conserver une marge positive par rapport à la valeur de revente immédiate des intrants. Le bénéfice net, les durées et les prix futurs d'achat PNJ ne sont pas encore équilibrés. Les recettes des coques restent historiques ; les nouvelles pièces sont facultatives jusqu'au raccordement des plans, du combat et de la reprise sûre.

| Composant | ID stable | Volume m³ | Revente cr |
| --- | --- | ---: | ---: |
| Cœur de capteurs | `sensor-core` | 0,45 | 120 |
| Tête d’extraction | `extraction-head` | 0,35 | 65 |
| Châssis de fret | `cargo-frame` | 0,50 | 92 |
| Unité de défense | `defense-unit` | 0,50 | 100 |
| Coupleur de propulsion | `propulsion-coupler` | 0,55 | 240 |
| Renfort d’alliage | `alloy-brace` | 0,90 | 450 |
| Noyau haute densité | `density-core` | 1,40 | 1000 |

Icônes de travail originales en pixel art isométrique, PNG RGBA 128 × 128 ; générateur reproductible dans `tools/generate-industry-icons.mjs`. Qualité artistique et rendu en jeu à confirmer. Les 25 objets historiques conservent leurs identifiants, valeurs et images. Les anciennes sauvegardes attribuent zéro aux sept nouveaux identifiants absents ; aucun changement de version de sauvegarde. Ne pas rétrograder un build ayant enregistré les nouvelles marchandises.

## 2. Nomenclatures de construction (une coque)

P = plaques ; C = circuits ; O = blocs optiques ; Sp = composant spécialisé indiqué ; Pr = coupleurs ; D = données scientifiques ; R = renforts ; N = noyaux. Les données sont obtenues via investigation et analyse. Les plans sont une condition distincte, non des unités de fret. Le Vega gratuit est exclu des recettes : au départ, ou lorsque la flotte est vide après une destruction (canon).

| Modèle | Grade | Sp | P | C | O | Sp | Pr | D | R | N | Fret brut m³ | Valeur brute cr |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Kepler | M | Cœur de capteurs | 12 | 3 | 3 | 4 | 1 | 2 | 0 | 0 | 6,68 | 884 |
| Pulsar | L | Cœur de capteurs | 26 | 6 | 6 | 9 | 2 | 4 | 3 | 0 | 17,98 | 2834 |
| Odyssey | XL | Cœur de capteurs | 60 | 14 | 14 | 18 | 5 | 10 | 8 | 3 | 47,22 | 8952 |
| Bore | S | Tête d’extraction | 4 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 1,60 | 136 |
| Stratum | M | Tête d’extraction | 12 | 3 | 0 | 5 | 1 | 1 | 0 | 0 | 5,73 | 616 |
| Mantle | L | Tête d’extraction | 30 | 6 | 0 | 12 | 2 | 2 | 4 | 0 | 18,42 | 2688 |
| Titanis | XL | Tête d’extraction | 75 | 12 | 0 | 26 | 5 | 5 | 10 | 3 | 49,25 | 8676 |
| Relay | S | Châssis de fret | 5 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 2,20 | 184 |
| Transit | M | Châssis de fret | 14 | 3 | 0 | 5 | 1 | 1 | 0 | 0 | 7,13 | 728 |
| Caravan | L | Châssis de fret | 32 | 6 | 0 | 12 | 2 | 2 | 4 | 0 | 21,22 | 2912 |
| Monolith | XL | Châssis de fret | 80 | 14 | 0 | 26 | 5 | 5 | 12 | 3 | 58,33 | 9856 |
| Raven | S | Unité de défense | 3 | 1 | 0 | 2 | 0 | 0 | 0 | 0 | 2,00 | 180 |
| Spectre | M | Unité de défense | 10 | 4 | 0 | 5 | 1 | 1 | 0 | 0 | 6,53 | 704 |
| Nemesis | L | Unité de défense | 24 | 8 | 0 | 12 | 3 | 3 | 5 | 0 | 21,99 | 3378 |
| Oblivion | XL | Unité de défense | 55 | 18 | 0 | 26 | 6 | 8 | 10 | 4 | 54,28 | 9964 |

Volumes et valeurs calculés par expansion récursive des recettes ci-dessus, avec les volumes/prix actuels et la route minérale historique pour cellules et optique. Les données sont comptées au prix/volume du produit analysé. La valeur de revente n'est ni un prix d'achat ni le coût final de la coque. Les itinéraires alternatifs modifient ces valeurs : par cellule synthétisée au gaz, +1,20 m³ et +12 cr de valeur brute (120 cr intrants au stade raffiné, 112 cr en brut) ; par bloc étalonné, +0,05 m³ et +8 cr en brut. Les chiffres ne comprennent pas les futurs intrants de récupération, les modules, le carburant éventuel, ni le temps de production.

### Détail des intrants terminaux (route minérale de référence)

| Modèle | Fe | Co | Si | Aé | No | Ve | H | He | Xe | Éth | Né | Um | D |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Kepler | 24 | 7 | 7 | 1 | — | — | — | — | 2 | 2 | — | — | 2 |
| Pulsar | 64 | 15 | 15 | 2 | 3 | — | — | — | 4 | 4 | 6 | — | 4 |
| Odyssey | 152 | 32 | 32 | 8 | 8 | 3 | — | — | 10 | 10 | 16 | 6 | 10 |
| Bore | 12 | 2 | — | — | — | — | — | — | — | — | — | — | — |
| Stratum | 34 | 8 | — | 1 | — | — | — | — | 2 | 2 | — | — | 1 |
| Mantle | 100 | 18 | — | 2 | 4 | — | — | — | 4 | 4 | 8 | — | 2 |
| Titanis | 242 | 38 | — | 8 | 10 | 3 | — | — | 10 | 10 | 20 | 6 | 5 |
| Relay | 18 | 2 | — | — | — | — | — | — | — | — | — | — | — |
| Transit | 48 | 8 | — | 1 | — | — | — | — | 2 | 2 | — | — | 1 |
| Caravan | 128 | 18 | — | 2 | 4 | — | — | — | 4 | 4 | 8 | — | 2 |
| Monolith | 312 | 40 | — | 8 | 12 | 3 | — | — | 10 | 10 | 24 | 6 | 5 |
| Raven | 10 | 5 | — | — | — | — | — | — | — | — | — | — | — |
| Spectre | 30 | 14 | — | 1 | — | — | — | — | 2 | 2 | — | — | 1 |
| Nemesis | 92 | 32 | — | 3 | 5 | — | — | — | 6 | 6 | 10 | — | 3 |
| Oblivion | 202 | 70 | — | 10 | 10 | 4 | — | — | 12 | 12 | 20 | 8 | 8 |

## 3. Logistique et rythme de progression

- S : Bore, Relay et Raven réalisables avec ferrite et cobalt d'Orée A. Les volumes bruts de référence sont tous inférieurs à la capacité 3 m³ du Vega (un total de fret, pas une promesse de collecte en un seul trajet). Préserver ce seuil ; pas de gaz rare ni de combat obligatoire avant la première amélioration. Le Bore et le Relay permettent ensuite d'améliorer respectivement le rendement et le fret.
- M : Orée A + Orée B, minerai/gaz et données ; L : ajout d'Onyx ; XL : ajout de Vesper. Aucune ressource terminale de cette V0.1 ne dépend d'un secteur non implémenté.
- Les volumes cumulés incluent des matières récoltées à des endroits différents. Le minimum mathématique ceil(volume / capacité) ignore les distances, le cloisonnement des entrepôts, les aller-retours raffinage/industrie et les stocks des gisements ; ce n'est pas le nombre de voyages réel. Utiliser des essais de parcours avant fixation. Le Relay a 12 m³, le Transit 30 m³ et le Caravan 75 m³ dans le build actuel, avantage logistique significatif.
- Ne pas augmenter arbitrairement la longueur des trajets ni imposer d'attente hors ligne. Mesurer extraction, recherche, transport et assemblage ; viser une première coque S sur une session raisonnable, ajuster selon mesure réelle.
- La récupération de combat est une dépendance non jouable. Avant activation définitive, compléter les nomenclatures avec les ressources de récupération et leur source réelle, conformément à §8.1 ; proposer une acquisition non combattante garantie (mission/épave) pour le premier palier. Ne pas imposer maintenant de coût fictif ou inventer du butin dans le code.

### Minimum théorique de chargements complets

| Modèle cible | Soute du modèle précédent (m³, Vega pour les S) | Avec Vega (3 m³) | Avec modèle précédent | Avec Relay (12 m³) |
| --- | ---: | ---: | ---: | ---: |
| Kepler | 3 | 3 | 3 | 1 |
| Pulsar | 7 | 6 | 3 | 2 |
| Odyssey | 15 | 16 | 4 | 4 |
| Bore | 3 | 1 | 1 | 1 |
| Stratum | 6 | 2 | 1 | 1 |
| Mantle | 14 | 7 | 2 | 2 |
| Titanis | 32 | 17 | 2 | 5 |
| Relay | 3 | 1 | 1 | 1 |
| Transit | 12 | 3 | 1 | 1 |
| Caravan | 30 | 8 | 1 | 2 |
| Monolith | 75 | 20 | 1 | 5 |
| Raven | 3 | 1 | 1 | 1 |
| Spectre | 2 | 3 | 4 | 1 |
| Nemesis | 5 | 8 | 5 | 2 |
| Oblivion | 10 | 19 | 6 | 5 |

Ce sont des bornes mathématiques de volume, pas des rotations réellement mesurées. Pour le transport de ressources rares, la segmentation par secteur peut imposer davantage de trajets.

## 4. Plans de fabrication — proposition fonctionnelle

Un plan par modèle (15), associé à l'identifiant de profil existant ; aucun plan pour le Vega gratuit. Plan appris et conservé durablement, matériaux consommés à chaque fabrication, possiblement mêmes exigences pour reconstruction. Aucun plan perdu au changement de coque ; conservation après destruction à valider explicitement. Les plans ne sont pas des coques achetées. Une progression/mission réussie délivre un plan garanti, pas de hasard bloquant.

| Famille | Plan S | Plan M | Plan L | Plan XL |
| --- | --- | --- | --- | --- |
| Astrion | Vega : sans plan | Recherche / première série d'investigations | Recherche avancée Onyx | Exploration Vesper et projet de recherche |
| Karvex | Initiation extraction | Contrat de collecte M | Livraison minière Onyx | Projet industriel de grande ampleur |
| Meridian | Initiation transport | Contrat de fret M | Livraison interrégionale Onyx | Contrat de logistique XL |
| Vanth | Initiation sécurité non bloquante | Contrat sécurité après introduction du combat | Contrat avancé Onyx | Contrat avancé Vesper |

Seuils de qualifications consultatifs actuels : Astrion 3/12/40 investigations ; Karvex 50/250/1000 unités extraites ; Meridian 10/50/200 m³ vendus (proxy à remplacer ou compléter par des contrats). Vanth attend le combat. Ces valeurs ne deviennent pas des verrous automatiques. Proposer des étapes courtes et déterministes, conservation des possessions historiques, et une migration des anciens comptes qui ne confisque aucune coque. Le joueur doit toujours pouvoir repartir après perte complète : Vega de secours uniquement si flotte vide. Pas de nouveau verrou actif, ni migration à ce stade.

## 5. Ordre d'implémentation

IND-03a : cette nomenclature chiffrée de travail, contrôle mathématique et disponibilité par secteur. IND-03b : catalogue des composants, icônes HD cohérentes, volumes/prix, production et tests. IND-03c : registre et acquisition des plans, sans verrou prématuré, migration de sauvegarde testée. IND-04 : commerce PNJ de ressources et contrats de soutien solo. Combat et reprise après perte : dépendances à livrer avant activation finale des recettes et des exigences de plans. Tester les quinze modèles, rotations, économie et ergonomie mobile. MAIN uniquement sur demande. Aucune modification du moteur dans IND-03a.
