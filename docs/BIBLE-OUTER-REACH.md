# Outer Reach — Bible de l’univers et des vaisseaux

Noctiloom Studio — édition 1.23 — 13/12/2026.
Document de référence interne en texte Markdown UTF-8. Complément canonique du [référentiel général](REFERENTIEL-OUTER-REACH-2.0.md).
Les rubriques « canon » regroupent les décisions validées et les faits établis du projet ; les rubriques « à développer » ne sont ni des faits historiques imposés ni des fonctionnalités livrées. Le présent texte prévaut sur les anciennes propositions de nomenclature de vaisseaux. Une modification ultérieure du canon nécessite une validation explicite.

## 1. Identité et promesse — canon

Outer Reach désigne la frontière spatiale : un univers industriel, immersif et aventurier, où l’on quitte les routes connues pour prospecter, explorer et construire sa flotte. Jeu gratuit sur navigateur, sans cash shop, vue 2D strictement de dessus, pixel art HD, pilotage libre, priorité au mobile portrait sans défilement global. Le nom Online n’implique pas de multijoueur simultané pour la V1.

Le joueur débute avec un petit appareil d’exploration, le Vega, dans les Marches d’Orée. L’ambition est de faire émerger des carrières de prospecteur, explorateur, commerçant, transporteur ou combattant, avec des boucles d’exploration, collecte, transport, commerce, missions et industrie. Aucune profession n’est une classe de personnage définitivement verrouillée. La liberté de changer de vaisseau et de spécialisation structure la progression. Ce dernier principe est un objectif de conception, pas une promesse de mécanisme réseau.

## 2. Atlas initial et réseau — canon historique du prototype

**Clarification validée le 13/12/2026 :** les Marches d’Orée, les Failles d’Onyx et le Voile de Vesper sont des régions contenant chacune une petite dizaine de systèmes stellaires ; ORION s'applique à chaque système. Les quatre cartes ci-dessous décrivent l'état historique du moteur, pas la géographie finale. Le registre de conception et les cartes à trois échelles sont désormais centralisés dans la [Bible des régions, systèmes et atlas interstellaire](BIBLE-REGIONS-SYSTEMES.md). Les noms, ressources par système et liaisons nouvelles de cette annexe restent des propositions jusqu'à validation explicite.

| Région / système | Secteur | ID technique | ORION | Minerais | Gaz prévus |
|---|---|---|---|---|---|
| Les Marches d’Orée | Zone d’essai A | oree-a | I — Havre | Ferrite, Cobalt | Hydrogène, Hélium |
| Les Marches d’Orée | Zone d’essai B | oree-b | III — Brèche | Silice, Aéthérite | Xénon, Gaz éthérique |
| Les Failles d’Onyx | Frontière d’Onyx | onyx | IV — Rupture | Cobalt, Noctyrite | Hélium, Nébulium |
| Le Voile de Vesper | Profondeurs de Vesper | vesper | V — Abysse | Silice, Vespérite | Xénon, Umbrium |

Réseau réciproque initial : Orée A ↔ Orée B ↔ Onyx ↔ Vesper. Orée A est le point de départ. Le grade II est défini, mais aucune carte ne lui est affectée actuellement. Les appellations « Zone d’essai A/B » restent des noms de travail du prototype ; aucun renommage imposé ici. Les cartes actuelles sont des secteurs techniques, pas un atlas exhaustif des systèmes ou de la galaxie.

Objets établis : station orbitale, avant-poste industriel, relais scientifique, porte de saut, balise de navigation, structure abandonnée, gisements. Planètes gigantesques, anomalies, épaves, champs d’astéroïdes et routes commerciales font partie de la direction d’univers ; leur histoire et leur implantation définitive restent à écrire. Aucun contrôle territorial par une corporation n’est déduit automatiquement de sa spécialité.

## 3. Protocole ORION — canon

**Observatoire des Risques Interstellaires et de l’Organisation Navigationnelle.**
Organisme indépendant qui cartographie les systèmes connus et évalue leur dangerosité. Ses données servent aux pilotes, corporations minières, marchands et autorités interstellaires. Devise proposée puis conservée comme élément d’identité : « Connaître le risque. Repousser les frontières. »

| Grade | Nom | Couleur officielle | Signification narrative | Menace |
|---|---|---|---|---|
| I | Havre | #43d9a1 | Territoire sous protection, routes sécurisées | Minimale |
| II | Vigie | #a8d45c | Territoire surveillé, menaces occasionnelles | Faible |
| III | Brèche | #ffd166 | Territoire contesté, protection limitée | Significative |
| IV | Rupture | #ff9254 | Territoire hors contrôle, factions agressives | Critique |
| V | Abysse | #f05c77 | Espace profond non maîtrisé, entités dangereuses | Extrême |

ORION remplace l’ancien indice décimal. Le grade croît avec le risque et le potentiel de ressources rares ; il ne signifie pas que toutes les ressources d’une carte sont rares. Deux minerais maximum par carte ; les grades hostiles peuvent inclure des minerais communs. Chaque contact est anonyme jusqu’au scan ; les portes révèlent alors leur destination. Le HUD affiche le grade romain, son nom et sa couleur. Les paramètres de force, agressivité et probabilité d’élite existent dans les données ; ni protection militaire effective ni combat jouable ne sont à ce stade des faits d’implémentation. Une évolution dynamique du grade lors de conflits ou invasions est une piste future.

## 4. Les quatre corporations fondatrices — canon validé

### Astrion Dynamics — exploration et reconnaissance
Constructeur d’appareils d’expédition scientifique, de reconnaissance et de navigation en espace profond. Philosophie : comprendre l’inconnu, étendre les cartes, privilégier la précision et la maniabilité.
- Signature : coques fuselées et épurées, panneaux blancs et graphite, verrières cyan, antennes et instruments scientifiques intégrés sans fragiliser la silhouette.
- Palette de référence : #D8E6EC, #263849, #459AB8, #60E1FF.
- Devise : « Au-delà des frontières connues. »
- Catalogue : Vega (S), Kepler (M), Pulsar (L), Odyssey (XL).

### Karvex Industries — minage et extraction
Géant industriel qui conçoit des appareils robustes pour exploiter les environnements difficiles. Philosophie : fiabilité mécanique, capacité d’extraction et résistance aux contraintes du terrain.
- Signature : blindages ocre, châssis industriels lisibles, mécanique apparente maîtrisée, bras d’extraction et propulseurs massifs. Pas d’accumulation caricaturale de machines.
- Palette : #D6A442, #5E6269, #282D35, #F4D084.
- Devise : « La matière devient puissance. »
- Catalogue : Bore (S), Stratum (M), Mantle (L), Titanis (XL).

### Meridian Logistics — transport et commerce
Corporation spécialisée dans l’approvisionnement des colonies, stations et infrastructures interstellaires. Philosophie : fiabilité des convois, optimisation des volumes, liaisons entre les mondes.
- Signature : architecture modulaire, volumes de fret intégrés, coques vert pétrole et acier, silhouettes allongées et structures porteuses cohérentes.
- Palette : #386C64, #A1B5B0, #34434B, #C6D9C9.
- Devise : « Relier les mondes. »
- Catalogue : Relay (S), Transit (M), Caravan (L), Monolith (XL).

### Vanth Defense Systems — combat et sécurité
Constructeur militaire indépendant, fournisseur des forces de défense et des compagnies de sécurité privées. Philosophie : maîtrise tactique, protection et intégration des systèmes d’armes.
- Signature : blindages anguleux, graphite sombre, accents bordeaux, armements intégrés à la coque. Silhouettes militaires crédibles, pas de démesure décorative.
- Palette : #30343F, #727C89, #8B3344, #D76A76.
- Devise : « La supériorité par la maîtrise. »
- Catalogue : Raven (S), Spectre (M), Nemesis (L), Oblivion (XL).

Les corporations sont des constructeurs spécialisés ; leurs fondateurs, sièges, dates de création, alliances, dirigeants et conflits ne sont pas encore définis. Ne pas les confondre avec des factions politiques ou ennemies sans validation narrative.

## 5. Registre officiel des seize coques — canon validé

| Taille | Astrion Dynamics | Karvex Industries | Meridian Logistics | Vanth Defense Systems |
|---|---|---|---|---|
| S | Vega | Bore | Relay | Raven |
| M | Kepler | Stratum | Transit | Spectre |
| L | Pulsar | Mantle | Caravan | Nemesis |
| XL | Odyssey | Titanis | Monolith | Oblivion |

Chaque corporation possède exactement quatre modèles de lancement, un par taille dans l’ordre S, M, L, XL. Le Vega (Astrion, exploration S) est le seul appareil gratuit initial. Les quinze autres sont fabriqués à partir des ressources du jeu. Vaisseaux et modules ne doivent pas être acquis par achat direct en crédits dans le système industriel cible. Plus une coque est grande, plus sa fabrication coûte en ressources ; le choix de spécialité doit rester pertinent à chaque taille. L’ancienne nomenclature Pionniers/Foreurs/Convoyeurs/Égides et les noms Luciole, Sextant, etc., sont abandonnés au profit de ce registre.

Correspondance du prototype 0.14.0 : pathfinder/Éclaireur → rôle du Vega ; prospector/Prospecteur → rôle du Bore ; hauler/Cargo → rôle du Relay ; interceptor/Intercepteur → rôle du Raven. Il s’agit d’une correspondance conceptuelle, pas d’une migration effectuée ni d’une validation des anciens sprites comme assets finaux. Les douze autres coques ne sont pas encore implémentées.

## 6. Direction artistique des vaisseaux — canon

- Quatre identités industrielles nettement reconnaissables par la silhouette, les volumes, la couleur, le langage de construction.
- Pixel art HD strictement top-down, transparence, proportions crédibles, éclairage homogène, lecture immédiate à taille de jeu sur mobile. Éviter la bouillie de pixels, le bruit, les détails minuscules, les néons excessifs et les silhouettes grotesques.
- Chaque coque doit être un dessin original ; aucune simple recoloration ou mise à l’échelle d’une autre coque. Les XL sont de véritables architectures spécifiques.
- Production : quatre planches (une par constructeur) montrant les quatre tailles à échelle cohérente, validation graphique, puis seize sprites individuels et leurs orientations.
- Cibles natives proposées pour validation technique : S 64×64, M 96×96, L 128×128, XL 192×192 px ; seize orientations, effets de propulsion et lumières séparés. Les dimensions et l’échelle affichée seront contrôlées dans le moteur, sans prétendre que des assets existent déjà. Tester les petites tailles avant de figer les exports.
- Préserver la référence maîtresse et le kit UI existants ; les palettes des constructeurs ne remplacent pas la palette générale de l’interface.

### Validation graphique Astrion — 03/12/2026

La planche Astrion Dynamics (Vega, Kepler, Pulsar, Odyssey) est officiellement validée à 200 %. Elle devient la référence visuelle propre à Astrion et le seuil de qualité commun aux quatre constructeurs : netteté, lisibilité, cohérence d’échelle et de lumière, niveau de détail, rendu pixel art HD. Les silhouettes, palette et architecture des quatre coques sont verrouillées ; les sprites techniques ne sont pas encore produits. Voir [fiche de validation Astrion](art/ASTRION-DYNAMICS-REFERENCE.md) et [brief commun de production](art/BRIEF-PRODUCTION-VAISSEAUX.md). Karvex, Meridian et Vanth conservent leurs identités distinctes : ne jamais les obtenir par recoloration des modèles Astrion.

### Validation des quatre flottes — 03/12/2026

Les seize concepts sont validés : Astrion 200 %, Karvex 100 %, Meridian 100 % avec réserve sur l’originalité (seconde planche uniquement), Vanth 120 %. Les quatre références sont verrouillées pour la production technique ; aucun redessin sans nouvel accord. Voir le [registre des planches](art/REGISTRE-PLANCHES-VALIDATION.md) pour les sources et les réserves. Les descriptions de fonctionnalités dans les illustrations constituent des pistes, pas des mécaniques ou du lore nouvellement figés. Les sprites définitifs restent à produire.

### Masters individuels approuvés

Les seize visuels individuels sont approuvés pour archivage. Les huit Meridian/Vanth proviennent directement des planches validées. La première planche Astrion demeure maîtresse ; sa fiche harmonisée est acceptée avec réserve de présentation. Voir [registre des masters](art/REGISTRE-MASTERS-VALIDES.md). Transfert binaire encore non confirmé ; aucune modification des sprites jouables.

## 7. Ressources et économie volumique — canon

| Rareté | Minerai | Volume par unité (m³) | Prix de vente actuel (CR/u) | Gaz homologue | Volume du gaz (m³/u) |
|---|---|---:|---:|---|---:|
| Commun | Ferrite | 0,10 | 8 | Hydrogène | 0,02 |
| Peu commun | Cobalt | 0,20 | 20 | Hélium | 0,04 |
| Rare | Silice | 0,30 | 48 | Xénon | 0,06 |
| Très rare | Aéthérite | 0,40 | 100 | Gaz éthérique | 0,08 |
| Épique | Noctyrite | 0,60 | 210 | Nébulium | 0,12 |
| Légendaire | Vespérite | 1,00 | 450 | Umbrium | 0,20 |

Volumes validés en m³, jamais en kg pour la soute. À rareté équivalente, le gaz occupe un cinquième du volume du minerai. Le moteur utilise des centièmes entiers pour éviter les erreurs d’arrondi. Le Vega conserve comme référence initiale 3,00 m³. Les prix de vente actuels restent un équilibrage révisable, et les gaz sont définis mais non collectables à ce stade.

Règles de collecte établies : scan obligatoire, portée de référence 400 unités pour le vaisseau initial, extraction à 95 unités, trois unités par cycle de deux secondes pour l’appareil initial. Le dernier cycle est borné par la place restante. Un astéroïde épuisé réapparaît ailleurs dans son secteur avec stock initial et identification réinitialisée ; distance minimale actuelle 450 unités, positions sûres. Les ressources autorisées de la carte restent inchangées.

## 8. Industrie — décisions validées et conception à détailler

**Décisions validées :** vaisseaux et modules fabriqués grâce aux ressources du jeu : minerais, gaz, données et ressources d’exploration, butin ennemi, etc. Le coût augmente avec la taille. Le Vega est le seul modèle gratuit, au départ ou en secours après perte de toute la flotte. Les achats directs actuels du prototype sont temporaires et doivent être remplacés. Aucune boutique d’argent réel.

**Pistes de conception à détailler et valider :**
- Minerais pour coques et blindages ; gaz pour cellules et composants énergétiques ; données pour électronique et technologies ; butin pour composants récupérés.
- Raffinage, assemblage, plans de fabrication obtenus par progression, exploration ou missions, stockage en entrepôts, fabrication en station.
- Familles de modules : propulsion, exploration, extraction, logistique, défense, armement, énergie. Tailles et compatibilités à définir ; puissance et informatique embarquées sont des pistes, non des valeurs fixées.
- Marché, hangar, entrepôt, raffinerie, industrie et équipement comme services potentiels.
- Prévoir une première recette réalisable avec le Vega, sans exiger d’ennemis ou gaz encore inaccessibles. Garder les ressources communes utiles aux grandes coques.
- Capacités proposées (non définitives hors Vega), en m³ S/M/L/XL : Astrion 3/7/15/30 ; Karvex 6/14/32/70 ; Meridian 12/30/75/180 ; Vanth 2/5/10/22. Emplacements proposés 3/5/7/10 ; coefficients indicatifs de coût 1/4/15/50. Ne pas les implémenter comme canon chiffré sans validation d’équilibrage.
- Progression indicative : S Havre/Vigie, M Vigie/Brèche, L Brèche/Rupture, XL Rupture/Abysse. Pas de recette définitive ni de verrou strict de grade à ce stade.

### 8.1. Boucle industrielle et perte de vaisseau — décisions validées le 10/12/2026

- Chaque fabrication ou reconstruction de vaisseau exige le plan de fabrication correspondant (blueprint) et une recette combinant les produits du minage, de l'exploration et du combat, directement ou via des composants intermédiaires fabriqués en station.
- Le plan est une condition d'accès à la fabrication, non un achat direct de vaisseau. Les objets et composants nécessaires alimentent une véritable chaîne de production en station.
- Un vaisseau détruit est perdu : il faut le reconstruire pour le posséder à nouveau. Pas de réapparition automatique gratuite de la coque détruite. Le Vega offert au démarrage et le Vega de secours après perte de toute la flotte sont les seules exceptions gratuites.
- Ces règles prévalent sur les recettes provisoires exclusivement minières du chantier 15. Ne pas modifier ces recettes avant que les sources de ressources, les plans et la solution de reprise après perte totale soient jouables.

**Propositions à valider séparément :** un plan appris durablement et réutilisable lors de chaque fabrication (les matériaux sont consommés à chaque fois) ; une collection de plans par modèle et pour certains modules/objets ; plans obtenus par exploration, progression ou missions ; ressources renouvelables dans chaque filière ; spécialisation des stations selon leurs services ; hangars conservant les coques non engagées ; distinction entre perte de la coque, des modules équipés et de la soute, avec récupération éventuelle à définir. Aucun choix d’assurance, de récupération du butin personnel ou de prix n’est canon à ce stade.

**Reprise après destruction — canon validé le 10/12/2026 :** le pilote choisit une station située dans un secteur sans risque pour redéployer un vaisseau qu’il possède au hangar. S’il ne possède plus aucun vaisseau, un Vega lui est donné gratuitement. Aucun remplacement gratuit si au moins une coque est encore possédée. La proposition de navette de secours est abandonnée. La localisation physique des hangars et le transfert éventuel des coques restent à détailler. Le secteur de départ ORION I est le premier candidat au redéploiement sûr ; les modalités précises devront être définies avec le moteur de combat.

**Exploration — canon validé le 10/12/2026 :** plusieurs types de sites scientifiques, renouvelables après étude et réapparaissant à une autre position. Les prix, quantités et visuels restent provisoires ; ils seront travaillés ultérieurement. Le chantier 17.1 introduit quatre variantes de travail (épave, anomalie, anomalie gravimétrique, sonde perdue) sans figer leur nomenclature ni leur esthétique.

**Dépendances techniques :** renouveler les sites scientifiques (17.1), définir les plans et composants (18), rendre les ressources de combat réellement accessibles (19), puis activer conjointement les recettes multifilières, la destruction persistante et la reconstruction. L'actuel hangar enregistre des modèles possédés et la sauvegarde v1 impose la présence du Vega : migrer ces hypothèses avant de permettre sa perte, préserver les possessions existantes, tester la reprise avec zéro coque et la persistance locale/cloud. Aucune activation de destruction ni de coût supplémentaire par cette seule documentation.

### 8.2. Échelle des secteurs et logistique — canon validé le 10/12/2026
Dimensions multipliées par dix : 24 000 × 36 000 unités (surface ×100), vitesse et taille des coques inchangées. Cinq stations par secteur : deux grands hubs commerciaux (vente), deux stations industrielles (assemblage et fabrication), une station minière (raffinage). Les entrepôts sont locaux. Les ressources sont transportées physiquement entre les infrastructures. Astéroïdes en ceintures de 5 à 10 ; aucun renouvellement individuel, la ceinture complète épuisée réapparaît ailleurs. Deux à quatre nuages gazeux par secteur, plus rares, chacun ne se renouvelle qu'une fois vidé. Aucun gisement ou nuage près d'une station ou porte de saut, ni lors du placement initial ni lors du renouvellement. Conserver deux types de minerais et deux types de gaz au maximum par secteur.
Équilibrage de travail : quatre ceintures de huit, trois nuages, quatre sites scientifiques, 1 800 u de marge autour des infrastructures, 4 500 u de déplacement minimal d'une ceinture. La recherche est un service d'une station industrielle pour conserver la chaîne scientifique sans ajouter une sixième station. Hangar, équipement et entrepôt disponibles partout ; fabrication réservée aux stations industrielles. Carte de navigation et signaux approximatifs, scan local nécessaire. Les positions et les seuils sont provisoires. Préparer les métiers de transport et futurs contrats entre joueurs sans introduire de multijoueur ni promettre une capacité serveur. Le solo doit rester accessible avec le Vega, sans obligation de posséder un transporteur ; le transporteur réduit fortement les rotations.
Migration : préserver propriété, crédits, cargaison, entrepôts et historique scientifique, replacer les anciens pilotes près de leur station historique la plus proche ; repositionner les ressources, réinitialiser leurs découvertes et conserver les stocks historiques correspondants. Prix et illustrations définitifs reportés.

### 8.2a. Refonte industrielle solo — IND-02 (16/12/2026)

Vekamel confirme être le seul joueur actuellement et autorise la révision globale de l'industrie. L'objectif est une économie complète et autonome, pas une simulation dépendant de la population du futur MMO. Préserver la partie et les identifiants autant que possible ; aucune réinitialisation n'est nécessaire pour le premier incrément. Les principes validés des §8 à 8.2 restent applicables, notamment la construction et la reprise avec un Vega en cas de perte de toute la flotte.

**Architecture cible de travail (propositions, chiffres à équilibrer) :**

| Filière | Entrants | Produits et usages cibles |
| --- | --- | --- |
| Extraction minière | Six minerais, selon ORION | Raffinés, structure, blindage, circuits et optique |
| Collecte gazeuse | Six gaz, selon ORION | Énergie, propulsion, systèmes avancés |
| Exploration | Télémétrie et archives, puis données analysées | Optique, électronique, plans et recherche |
| Récupération | Futur butin de combat, épaves | Composants militaires, pièces récupérées ; source de secours non combattante à étudier |
| Assemblage | Composants intermédiaires | Coques, modules, remplacement après perte |
| Commerce / transport | Stocks locaux et marchandises | Vente aux hubs, achats de ressources PNJ et contrats à concevoir ; jamais d'achat direct de coque |

Les stations conservent leurs rôles et entrepôts : raffinage minier, assemblage en station industrielle, analyse au relais scientifique, commerce aux hubs. Une recette ne peut consommer ni le stock d'une autre station ni le fret en vol. Le joueur peut tout produire seul ; une future spécialisation, un marché partagé ou des contrats entre joueurs ne doivent pas être nécessaires. Les composants communs restent utiles jusqu'au XL ; les filières avancées et ressources rares augmentent progressivement. Aucune attente réelle ou hors ligne obligatoire au premier palier. Afficher les prérequis, quantités, sources, disponibilité et coût logistique avant fabrication. L'industrie doit récompenser le transport et la transformation, sans rotations artificiellement interminables.

**Premier incrément DEV — deux routes alternatives, valeurs de test :**
- Cellule énergétique : voie minérale actuelle conservée ; synthèse gazeuse = 20 hydrogène + 20 hélium + 4 ferrites raffinées → 1 cellule. Intrants 1,60 m³ / 120 crédits à la revente ; produit 0,40 m³ / 150 crédits. Tous les intrants sont accessibles dans le secteur initial.
- Bloc optique : voie minérale actuelle conservée ; étalonnage scientifique = 1 donnée scientifique + 3 ferrites raffinées → 1 bloc. Intrants 0,35 m³ / 62 crédits ; produit 0,30 m³ / 72 crédits. Données obtenues par investigation puis analyse au relais.
- Les deux routes fabriquent les objets existants, pas de nouveau SKU, sauvegarde, sprite, prix ou recette de coque. La production à quantité choisie (IND-01) s'applique à chaque route. Les coûts bruts historiques des coques restent la référence de compatibilité, non le coût unique de tous les chemins.
- Les autres gaz sont encore commercialisables, pas encore intégrés à des recettes. Les volumes, prix et temps de parcours restent à mesurer en jeu.

**Progression et lots suivants :**
1. Premier objectif accessible avec le Vega : extraction, raffinage et construction d'une coque S de minage ; plan S garanti par progression proposée. Aucun combat obligatoire avant d'avoir une coque et un équipement adaptés.
2. Filières par grade : S ressources courantes, M gaz/données et transports entre secteurs, L/XL matières rares, technologies et récupération. Concevoir les quinze nomenclatures de construction et les coûts par spécialité. Mesurer les rotations de fret et les temps réels, pas uniquement la valeur en crédits.
3. Plans appris durablement proposés (pas encore imposés), acquisition explicite par progression, recherche et missions ; aucune dépendance à un tirage rare pour la première coque. Conservation des plans, pertes des modules et du fret à arbitrer.
4. Marché PNJ de ressources proposé, limité aux ressources pertinentes localement, prix d'achat au-dessus de la revente et du produit transformé pour prévenir les boucles d'arbitrage sans activité. Contrats de transport et de recherche ensuite ; pas de marché joueur en V1.
5. Intégrer le combat, la récupération et la reconstruction avec reprise sûre conforme au §8.1. Tester les recettes multifilières, les anciennes sauvegardes, zéro coque, le Vega de secours et la persistance avant d'activer les verrous définitifs.
6. Équilibrage complet solo et contrôles mobile/PC avant une promotion sur main demandée séparément.

Suivi : [Nexus nº 24](https://github.com/Noctiloom-Studio/Noctiloom-Nexus/issues/24). Cette conception est une base de travail et n'établit pas le canon de tous les chiffres ni les règles non implémentées.

### 8.2b. Nomenclatures et plans — IND-03a (16/12/2026)

Vekamel approuve le principe de composants communs et spécialisés, de plans acquis par progression, exploration ou missions, et d'une progression S à XL sans farming excessif. [Nomenclatures industrielles V0.1](IND-03-NOMENCLATURES.md) : les quinze coques constructibles, sept nouveaux composants proposés, intrants terminaux, volumes et minimum théorique de chargements. Les premières coques S restent accessibles avec le Vega, sans combat préalable ; les grades M, L et XL sollicitent progressivement Orée B, Onyx et Vesper. Le document propose une acquisition garantie des plans par activité, avec conservation durable à arbitrer. Les chiffres, les noms et les conditions détaillées sont des valeurs de conception à tester, pas des recettes actives. Les règles de §8.1 demeurent applicables ; les ressources de récupération et le redéploiement sûr devront être intégrés avant activation définitive. Aucune modification du moteur ou de la sauvegarde. [Nexus nº 27](https://github.com/Noctiloom-Studio/Noctiloom-Nexus/issues/27).

### 8.3. Pilotage automatique — décision validée le 10/12/2026
Le pilotage automatique doit être plus lent que le pilotage manuel afin de valoriser les joueurs actifs. Réglage initial provisoire : plafond à 60 % de la vitesse maximale actuelle de chaque coque, appliqué au moteur, non seulement à l'affichage. Sélection explicite d'un repère depuis la carte ; arrêt à proximité, sans extraction, scan, amarrage, saut ou combat automatiques. Reprise manuelle immédiate à toute commande de direction, arrêt explicite disponible. L'ouverture d'un panneau suspend le vol solo ; la mise en arrière-plan annule le pilotage automatique. Aucune reprise automatique après rechargement. Les obstacles et menaces restent à intégrer avec les systèmes futurs ; l'autopilote ne confère aucune protection.
Le développeur est seul testeur à ce stade et accepte un éventuel reset de progression pour les changements structurels nécessaires. Cette autorisation n'impose pas de reset systématique ; la sauvegarde existante est conservée lorsque possible.

### 8.4. Refonte ergonomique — chantier 17.4
Mobile portrait prioritaire, écran de vol sans défilement, identité et ORION dans un cadre élargi, radar conservé. Cockpit inférieur : jauges circulaires coque, bouclier, soute, énergie, vitesse et arrêt Auto, cinq emplacements visibles pour toutes les coques ; capacité par taille S=3, M=4, L=5, XL=5. Les positions non disponibles sont verrouillées visuellement ; les positions supplémentaires accessibles sont réservées aux futurs modules. Le budget d'équipement distinct (3/5/7/10) reste provisoire. Seuls les trois équipements historiques sont effectivement installables à ce stade. Les trois modules actuels sont passifs ; ne pas présenter une activation fictive. Préparer l'activation/cooldown avec le moteur de combat et les nouveaux modules. Aide permanente et objectif de démonstration retirés ; messages contextuels brefs et infobulles conservés.
Carte à deux niveaux : secteur en cours avec points sélectionnables, filtres et destination unique ; réseau des régions et systèmes existants avec liens réciproques, grade ORION, sélection de la prochaine porte vers la destination. Ne pas inventer une nouvelle hiérarchie géographique tant que le lore n'est pas fixé. Pilotage Auto à 60 % inchangé, aucun saut ni scan automatique. Navigation possible par sélecteur clavier/tactile en complément des points.
Station : barre de services et désamarrage fixes, contenu seul défilant, marchandises présentes en priorité, hangar filtré par constructeur. Fiches actives, inventaire et catalogue à enrichir après essais. Conserver les fonctionnalités, les illustrations officielles et le mode de test de flotte. Pas de modification des règles économiques ni des sauvegardes.

### 8.5. HUD Compact 2.0 — chantier 17.5
La disposition compacte remplace les jauges circulaires du chantier 17.4 : quatre jauges horizontales, cinq emplacements icônes seuls, vitesse et état Auto, cockpit cible de 60 à 80 px. Les jauges ouvrent les détails du vaisseau ou l'inventaire. Scanner toujours visible ; amarrage, saut, extraction/collecte/investigation uniquement à portée d'un contact identifié ou extraction active, Stop Auto seulement en vol automatique. Les règles de portée et d'identification sont inchangées ; aucune activation de module fictive. Commandes rapprochées du bas, fonds translucides et navigation plus basse. Les messages brefs et infobulles restent disponibles. Aucun changement de sauvegarde ou de gameplay.

### 8.6. Préparation du multijoueur — décision du 10/12/2026
La V1 reste solo, mais toute nouvelle interface, mécanique et structure de données doit être pensée pour permettre une évolution multijoueur sans refonte totale. Le multijoueur simultané n'est ni activé ni promis pour la V1. Les éléments ci-dessous constituent une cible d'architecture ; ils ne sont pas encore des fonctionnalités jouables.
Comms devient le centre de communications : tchat local du secteur, régional/système, privé et commerce ; canaux de flotte/groupe lorsque le système de groupes existera. Les canaux exacts et leurs limites restent à valider. Sur mobile, aucun tchat permanent encombrant la vue de vol ; bouton Comms fixe, indicateur discret des messages non lus, panneau compact et saisie accessible au clavier tactile. Prévoir un mode réduit, une sélection de canal et des notifications réglables. Le compte/sauvegarde doit à terme disposer d'un onglet dédié distinct du tchat, sans perdre les fonctions existantes.
En multijoueur, ouvrir Comms, la carte, le hangar ou tout autre panneau ne suspend jamais la simulation serveur. La saisie de texte neutralise les raccourcis de pilotage et d'action côté client ; elle ne bloque pas les autres joueurs, ni les événements du monde. Le pilote automatique conserve son plafond de 60 %, les risques et les conditions d'arrêt. Le comportement solo actuel peut rester en pause jusqu'à mise en place du moteur réseau.
Prévoir l'identité stable de compte, l'identifiant de secteur et de système, la présence, les permissions par canal, le routage des messages, la limitation du débit, le blocage, la mise en sourdine, le signalement et la modération. Ne pas utiliser les données locales ou les sauvegardes cloud comme autorité pour un futur marché partagé, inventaire, minage, combat ou économie. Ces mutations devront être validées par un serveur autoritaire, avec contrôle d'accès et synchronisation. Firebase existant reste l'identité et la sauvegarde solo ; le choix du transport réseau et du stockage des messages est reporté jusqu'au chantier multijoueur.
Les futures interactions sociales et économiques doivent permettre les échanges, contrats de transport et groupes sans rendre le tchat obligatoire. Aucune dépendance au multijoueur dans les boucles solo actuelles.

### 8.7. Refonte UX et identité — décisions du 11/12/2026
Panneau pilote à hauteur du radar avec messages courts, modules plus larges, énergie réellement consommée par cycle et indicateur de temps sur le module, valeurs réelles plutôt que pourcentages, inventaire cargo en grille avec rareté et description. Carte secteur limitée aux infrastructures fixes identifiées et mémorisées, scan des gisements non découverts/renouvelés ; atlas régional avec frontières et connexions lisibles. Arbres des quatre constructeurs avec prérequis de pilotage et fabrication distincts. Titre affiché Outer Reach sans Online ni Marches d'Orée, illustration originale. Refonte complète du kit UI, icônes, stations, sites et ceintures en amas irréguliers en arc léger. Les noms Intégrité/Égide/Noyau/Fret, chiffres d'énergie et règles de qualification restent proposés ; le 120 de bouclier du Vega est un exemple d'affichage, pas une modification chiffrée validée. La feuille de route 17.5–20 réattribue l'ancien chantier 18.0 plans en 18.1 et l'ancien 18.1 composants en 18.2. Voir [feuille de route détaillée](architecture/FEUILLE-DE-ROUTE-17-5-20.md). Aucun changement de code ou de sauvegarde par cette décision.

### 8.8. HUD Compact 2.1 — chantier 17.5A
Panneau identité et radar de hauteur commune adaptative (94 à 110 px), ligne tactique unique et prioritaire intégrée à l'identité, cadres allégés. Messages structurés, priorité critique > avertissement > événement > information, durée limitée et état de vol en repli ; aucun danger ou combat simulé. Les cinq emplacements restent visibles et légèrement agrandis, aucune nouvelle activation. Cockpit cible 76 px, commandes et navigation fixes. Le guide de destination reste disponible via la ligne tactique et les messages complets par infobulle/annonce accessible. Aucune modification de statistiques, économie ou sauvegarde ; nomenclature et cycles reportés aux sous-chantiers 17.5B/C.
 
### 8.9. Statistiques réelles — chantier 17.5B
Les jauges utilisent la capacité de la coque effectivement pilotée et les équipements installés (shipStats), jamais le sprite de test. Fret : volume occupé / capacité physique en m³, valeur exacte issue des centièmes entiers ; détail du volume libre. Les trois réserves coque/bouclier/énergie affichent actuellement leur maximum réel, aucune perte ni consommation n'existant encore. Les valeurs sont mises à jour dès changement réel de coque ou d'équipement. Le Vega reste 100/100/100 et 3 m³, aucun rééquilibrage. Nomenclature de travail visible sur dev : Intégrité, Égide, Noyau, Fret ; validation utilisateur requise pour la figer. Les anciens noms restent dans les clés du moteur et les systèmes de station. Cockpit cible 80 px. Consommation, cycles et régénération reportés à 17.5C, dégâts à 19.0. Aucun changement de sauvegarde.
 
### 8.10. Noyau énergétique et cycles — 17.5C
Réserve énergétique réelle en millièmes entiers, maximale selon shipStats, régénération en vol de 2,4 points/s (provisoire), aucune progression hors ligne ou pendant la pause solo. Laser/collecteur standard intégré à toutes les coques, accessible au Vega sans plan ni achat ; l'extracteur optimisé reste un bonus passif de rendement. Coût initial provisoire 8 points par cycle de 2 s, débité au démarrage du cycle, effet d'extraction à la fin uniquement ; interruption immédiate sans remboursement, arrêt si le prochain cycle ne peut être payé, reprise manuelle après recharge. Même règle pour minerais et gaz ; aucun changement de rendement, capacité, stock ou prix. Bouton du module d'extraction activable en contexte, état prêt/actif/indisponible/énergie insuffisante et minuterie. Sauvegarde compatible avec les anciennes données : champ optionnel energyMilli validé, initialisé au maximum si absent ; aucune reprise automatique d'un cycle, débit conservé, aucun butin supplémentaire. Lors d'un changement de coque, réserve conservée et plafonnée au nouveau maximum ; aucune recharge gratuite. Les autres modules actifs, combat et défense sont reportés, les paramètres d'équilibrage restent à valider.
 
### 8.11. Cartographie locale et découverte — chantier 17.6A
La carte locale présente uniquement stations/hubs et portes identifiés du secteur, avec position du pilote et destination choisie. Aucun minerai, gaz ou site scientifique, même identifié, n'apparaît dans la carte de navigation ni dans ses filtres. Les infrastructures déjà découvertes ne sont plus comptées comme nouvelles par le scanner et restent connues via les données de secteur existantes, sauvegarde locale/cloud et retour dans un secteur ; aucun nouveau champ. Les gisements et sites renouvelés conservent leurs règles de génération, scan local et réinitialisation de l'identification. Le réseau régional conserve les connexions connues du monde, sans révéler les coordonnées d'une porte inconnue : l'action de guidage est indisponible jusqu'à son scan. Les contrôles de pilotage automatique refusent une infrastructure non identifiée ; vitesse et sauts manuels inchangés. Le radar reste l'outil de prospection. Atlas graphique régional reporté au chantier 17.6B. Aucun changement de distribution, économie, énergie ou sauvegarde par ce lot.
 
### 8.12. Atlas ORION — chantier 17.6B
La carte régionale devient un atlas schématique interactif : quatre secteurs, trois systèmes nommés, trois liens réciproques dérivés de SECTOR_DEFS. Regroupements et limites de systèmes, non frontières politiques ; coordonnées de présentation sans rapport avec les distances physiques. Chaque secteur indique son grade ORION, le pilote actuel est marqué ; sélection tactile/clavier et liste alternative, zoom 1–2, défilement interne. Calcul du plus court chemin en nombre de sauts, surlignage du trajet, risque ORION maximal et prochaine porte. Une porte inconnue interdit le guidage tant que non scannée ; aucun saut automatique ou nouvelle région. Le réseau se dérive du catalogue et peut grandir ; regroupements disposés automatiquement, choix de mise en page à affiner au-delà du réseau actuel. Pas de changement de sauvegarde ni gameplay.
 
### 8.13. Inventaire graphique du fret — chantier 17.8A
L'inventaire affiche uniquement les piles non vides de marchandises effectivement à bord, sans catégories, hangar, crédits ni stock de station. Grille de cases carrées, quantité en bas à droite, bordure de rareté, détail persistant au survol souris, focus clavier ou toucher. Capacité occupée / totale et volume libre exacts en m³, issus des centièmes entiers ; aucun plafond en nombre de cases. Les 25 types transportables actuels sont pris en charge, les icônes existantes conservées jusqu'à 18.0B. Raretés canoniques des minerais et gaz conservées, autres marchandises explicitement non classées tant que leur rareté n'est pas définie. Courtes descriptions fondées sur les usages actuels, pas de promesse de recette future. Navigation interne si nécessaire sur petit écran ; logique de présentation indépendante du moteur. Aucun changement de sauvegarde, prix, volume ou capacité. La gestion des entrepôts demeure dans les stations.
 
### 8.14. Arbres constructeurs — chantier 17.7A
Écran Vaisseau : quatre branches sélectionnables, quatre grades S/M/L/XL, sprites officiels, sélection d'une coque et fiche détaillée. Possession, activation et fabrication distinctes, conditions réelles du moteur et recettes actuelles. Statistiques équipées pour coque active, de base pour autres modèles ; comparaison explicite avec coque active. Le mode essai graphique conserve son catalogue indépendant, sans modifier la propriété. Les certifications de pilotage et plans ne sont pas encore requis ; flèches représentent progression de gamme, pas obligation de posséder le modèle précédent. Aucun nouveau verrou, changement de recette ou sauvegarde. Fabrication et activation restent en station.
 
### 8.15. Qualifications consultatives — chantier 17.7B
Progression par expérience réelle, distincte de possession et fabrication. Grade S ouvert à tous. Seuils proposés M/L/XL : Astrion 3/12/40 investigations terminées ; Karvex 50/250/1000 unités de minerai ou gaz effectivement extraites ; Meridian 10/50/200 m³ effectivement vendus aux hubs (indicateur logistique provisoire, pas encore contrat de transport). Vanth M/L/XL en préparation jusqu'au moteur de combat. Compteurs cumulés, tous types de coque admissibles, aucun gain sur échec, scan répété, cycle interrompu, retrait/dépôt ou attente ; pas de gain en mode essai visuel. Sauvegarde v1 enrichie d'un objet optionnel qualifications (entiers non négatifs, volume en centièmes). Anciennes sauvegardes : compteurs à zéro, activités historiques non reconstruites ; propriété et pilotage conservés. Affichage dans les fiches et barres d'objectif. Aucun verrou réel ni modification du moteur de fabrication ; seuils, statut de certification définitif et éventuels acquis historiques à valider avant activation. Plans restent à venir.
 
### 8.16. Identité titre — 17.9A / 17.9B (lot fonctionnel)
Nom affiché Outer Reach, sans Online ni Marches d'Orée à l'accueil. Maquette portrait pixel art HD validée comme direction visuelle (bleu nuit, cyan, accents cuivre), sans valider de nouveaux logos, factions ou commandes fictives. Interface fonctionnelle indépendante : Jouer/Reprendre selon sauvegarde, Compte Noctiloom, Actualités et plein écran. Logo SVG transparent original de travail ; décor provisoire composé avec les textures existantes et une structure orbitale SVG. Aucune coque de la flotte dévoilée. Le fond raster portrait définitif sans interface n'a pas encore été obtenu et transféré ; il reste à produire et intégrer avant clôture graphique. Pas de changement de clé de sauvegarde, dépôt, URL ou moteur. Gabarit de jeu portrait centré conservé sur tablette/PC.
 
### 8.17. Fond officiel du titre — finalisation 17.9B
Illustration validée le 11/12/2026 : pixel art HD, portrait, entièrement spatiale (planètes vues depuis l'orbite, station, ceintures d'astéroïdes, nébuleuse et trafic illustratif), sans texte ni interface. PNG original 1024 × 1536, 2 700 246 octets, SHA-256 ef5759b42dc37223010c126c625e7ed3ea1e79125d4e66d1f39195e311c73ad2, intégré dans assets/title/outer-reach-background.png sans recompression. Remplace la composition provisoire. Vaisseaux illustratifs non assimilés à de nouveaux modèles de la flotte officielle. Logo transparent de travail et commandes HTML indépendantes ; maintien du gabarit portrait centré, recadrage adaptatif, voile de lisibilité, logo en haut et commandes en bas. Contrôle du chargement et des dimensions sur neuf résolutions, et de l'intégrité SHA-256 du fichier publié. Validation visuelle finale et tests requis ; kit graphique 18.0 à suivre. Aucun changement de sauvegarde ou gameplay.

## 9. Réservoir de lore — pistes narratives, non canon figé

Ces pistes prolongent les identités déjà validées sans attribuer de faits historiques non confirmés.
- ORION : les rapports de reconnaissance peuvent devenir des entrées de codex, des contrats scientifiques et des avertissements de navigation. Un grade pourrait changer à la suite d’un événement majeur.
- Marches d’Orée : point d’entrée pour les nouveaux pilotes, apprentissage des routes, du scan et de la prospection ; transition graduelle du Havre vers la Brèche. L’origine du nom et l’histoire de sa colonisation restent ouvertes.
- Failles d’Onyx : frontière d’exploitation, où le risque industriel et les gisements de Noctyrite motivent des expéditions. Aucun propriétaire politique ou événement historique n’est fixé.
- Voile de Vesper : espace profond, présence de Vespérite et potentiel d’Umbrium. Mystères scientifiques, structures abandonnées et données perdues possibles ; origine des phénomènes encore à écrire.
- Corporations : rivalités industrielles, contrats croisés, besoins complémentaires (Astrion cartographie, Karvex extrait, Meridian transporte, Vanth sécurise) offrent des trames de missions sans imposer de guerre ni d’alliance canonique.
- Structures abandonnées, balises et relais : journaux, signaux, cartes fragmentaires, archives et données récupérables pourront raconter l’univers par l’exploration, sans tout révéler dans le README.
- Aucun calendrier historique, date de fondation, personnage nommé, gouvernement, espèce extraterrestre ou faction hostile précise n’a été validé. Ne pas inventer rétroactivement ces éléments ; établir un registre chronologique et des fiches de factions quand le studio les aura approuvés.

## 10. Cadre du chantier 14 et continuité

Le prototype 0.14.0 possède quatre coques jouables, un hangar, des modules achetables et un inventaire ; c’est une base technique testée, non le catalogue industriel final. La feuille de route 14 est réorientée avant le chantier 15 : 14.1 bible/catalogue ; 14.2 arbre technologique ; 14.3 planches et sprites ; 14.4 entrepôts et inventaires ; 14.5 raffinage/composants ; 14.6 plans et fabrication ; 14.7 modules/configurations ; 14.8 équilibrage et tests. Ce découpage est une proposition de travail, à ajuster aux dépendances de collecte, exploration et combat.

La documentation ne constitue pas un déploiement. Aucun code, sprite, prix ou recette ne change par ce document. Gaz, collecte de données, butin, raffinage, combat et sauvegarde permanente restent à développer. La carte galactique interactive relève du chantier 15.

## 11. Sources internes et entretien

- [Référentiel général 2.0](REFERENTIEL-OUTER-REACH-2.0.md)
- [ORION](architecture/REFERENTIEL-ORION.md)
- [Historique technique du chantier 14](architecture/CHANTIER-14.md)
- [Catalogue des ressources actuel](../src/world/resources.js), [secteurs actuels](../src/world/sectors.js), [grades ORION](../src/world/orion.js).
- Référence des décisions : échanges du projet du 03/12/2026 (ORION, économie volumique, quatre corporations et catalogue des seize coques) ; identité de frontière spatiale et pilotage libre établis auparavant. Les propositions historiques non validées restent distinctes du canon.
- À chaque validation de lore, inscrire le fait, son statut et sa date dans la bible ; préserver les contradictions comme historique seulement et ne pas les réintroduire. README public non-spoil.

- [Bible des régions, systèmes et atlas interstellaire](BIBLE-REGIONS-SYSTEMES.md) — chantier 19.4, registre de conception et continuité des sauvegardes.
