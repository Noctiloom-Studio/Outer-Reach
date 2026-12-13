# Outer Reach — Bible des régions, systèmes et atlas interstellaire

Noctiloom Studio — édition 0.2 — 13/12/2026 — chantier 19.4A–D.
Annexe de la [Bible de l’univers et des vaisseaux](BIBLE-OUTER-REACH.md).
**Validation du 13/12/2026 :** les 3 régions, 30 systèmes, 150 stations, leurs ressources, les 41 liaisons et ORION sont approuvés par le studio. Les mentions PROPOSITION relatives à ces registres deviennent CANON ; les modalités techniques et positions physiques des astres restent à définir.

**Statuts :** CANON = décision validée ; EXISTANT = comportement du dépôt au commit 70aa59f ; PROPOSITION = contenu éditorial ou technique à valider avant implantation. Ce document est la référence de conception, pas une déclaration de fonctionnalités livrées.

## 1. Canon structurel et périmètre

- Les Marches d’Orée, les Failles d’Onyx et le Voile de Vesper sont des **régions**, jamais des noms de systèmes. Une région contient une petite dizaine de systèmes stellaires ; cible de lancement proposée : 10 par région (30 au total).
- Un système possède un nom propre, une classification ORION, une identité visuelle compatible avec sa région, un ensemble de ressources et des stations nommées. Une région possède une ambiance et un catalogue de ressources autorisées, pas un grade ORION unique.
- Le secteur technique actuel correspond à une carte jouable ; dans la cible initiale, proposition d'une carte par système. Ne pas confondre coordonnées cartographiques schématiques et coordonnées monde.
- Préserver le cockpit validé 19.3 et le format portrait mobile sans défilement global. L'écran Carte est le point d'entrée de l'atlas à trois échelles (univers, région, système).
- Règles existantes validées : 24 000 × 36 000 unités par secteur, cinq stations (deux hubs commerciaux, deux industrielles dont une avec recherche, une minière/raffinerie), deux types de minerais et deux types de gaz au maximum ; catalogue ci-dessous retient exactement deux de chaque conformément au moteur actuel. Entrepôts locaux, transport physique, ceintures de 5 à 10 astéroïdes renouvelées intégralement, 2 à 4 nuages, clearance des infrastructures. Voir §8.2 de la bible mère.
- Aucun territoire n'est attribué à une corporation par simple déduction. Aucun historique, population, faction ou gouvernement supplémentaire n'est canonisé ici.

## 2. Classification ORION et ressources

| Grade | Nom | Couleur | Minerais éligibles (moteur actuel) | Gaz éligibles |
|---|---|---|---|---|
| I | Havre | #43d9a1 | Ferrite, cobalt | Hydrogène, hélium |
| II | Vigie | #a8d45c | Ferrite, cobalt, silice | Hydrogène, hélium, xénon |
| III | Brèche | #ffd166 | Cobalt, silice, aéthérite | Hélium, xénon, gaz éthérique |
| IV | Rupture | #ff9254 | Ferrite, cobalt, silice, aéthérite, noctyrite | Hydrogène, hélium, xénon, gaz éthérique, nébulium |
| V | Abysse | #f05c77 | Silice, aéthérite, noctyrite, vespérite | Xénon, gaz éthérique, nébulium, umbrium |

La présence réelle dans un système doit appartenir à l'intersection du profil ORION et du catalogue régional. Aucun nouveau minerai ou gaz, aucun changement de prix, volume ou rareté. Les profils et le catalogue existants restent la référence technique : [sectors.js](../src/world/sectors.js), [resources.js](../src/world/resources.js), [orion.js](../src/world/orion.js).

## 3. Registre des régions et systèmes — PROPOSITION à valider

Les noms et ressources d'Orée reprennent la proposition de la conversation précédente ; les noms de systèmes Onyx et Vesper reprennent le prototype d'atlas. Les stations et paires de ressources de ces deux régions sont nouvelles propositions. Les cinq noms de stations dans chaque ligne sont dans l'ordre des services : hub commercial A, hub commercial B, industrie A, industrie B/recherche, minière/raffinerie. Les identifiants sont proposés, stables, ASCII, indépendants du nom affiché. Aucun nom de station n'indique automatiquement son propriétaire.

### Les Marches d’Orée — `oree`

Ambiance : Bleu, cyan, or ; espace civilisé, étoiles chaudes, mondes océaniques et rocheux.
Catalogue régional proposé : Ferrite, cobalt, silice, aéthérite ; hydrogène, hélium, xénon, gaz éthérique.

| ID système | Système | ORION | Minerais | Gaz |
|---|---|---|---|---|
| oree-solearis | Soléaris | I | Ferrite, Cobalt | Hydrogène, Hélium |
| oree-asterion | Asterion | I | Ferrite, Cobalt | Hydrogène, Hélium |
| oree-elaris | Elaris | I | Ferrite, Cobalt | Hydrogène, Hélium |
| oree-caelora | Caelora | II | Ferrite, Silice | Hélium, Xénon |
| oree-nerion | Nérion | II | Cobalt, Silice | Hydrogène, Xénon |
| oree-lysara | Lysara | II | Ferrite, Cobalt | Hélium, Xénon |
| oree-valtheris | Valtheris | II | Ferrite, Silice | Hydrogène, Hélium |
| oree-oryn | Oryn | III | Cobalt, Aéthérite | Hélium, Gaz éthérique |
| oree-thaleon | Thaléon | III | Silice, Aéthérite | Xénon, Gaz éthérique |
| oree-erevan | Erevan | III | Cobalt, Silice | Xénon, Gaz éthérique |

| Système | Hub A | Hub B | Industrie A | Industrie B / recherche | Minière |
|---|---|---|---|---|---|
| Soléaris | Horizon | Aube Dorée | Hélios | Prométhée | Premier Filon |
| Asterion | Port Atlas | Concorde | Vulcain | Galilée | Rochebleue |
| Elaris | Port Élysée | Méridien | Forge d’Azur | Kepler | Cobaltis |
| Caelora | Alizé | Nacre | Cyclone | Zénith | Silex |
| Nérion | Port Néréide | Équinoxe | Trident | Abyssale | Bastion |
| Lysara | Lumen | Clairval | Boréale | Polaris | Crysalide |
| Valtheris | Citadelle | Rempart | Enclume | Newton | Excavator |
| Oryn | Vigie | Dernier Quai | Titan | Parallaxe | Prisme |
| Thaléon | Port Serein | Refuge | Ignis | Éther | Améthyste |
| Erevan | Sentinelle | Frontière | Colosse | Pionnier | Dernier Filon |

### Les Failles d’Onyx — `onyx`

Ambiance : Cuivre, rouge et anthracite ; mondes volcaniques, poussière minérale, étoiles orangées.
Catalogue régional proposé : Ferrite, cobalt, silice, aéthérite, noctyrite ; hydrogène, hélium, xénon, gaz éthérique, nébulium.

| ID système | Système | ORION | Minerais | Gaz |
|---|---|---|---|---|
| onyx-kharon | Kharon | II | Ferrite, Cobalt | Hydrogène, Hélium |
| onyx-vulkar | Vulkar | II | Ferrite, Silice | Hydrogène, Xénon |
| onyx-kardis | Kardis | II | Cobalt, Silice | Hélium, Xénon |
| onyx-noxar | Noxar | III | Cobalt, Aéthérite | Hélium, Gaz éthérique |
| onyx-sideris | Sideris | III | Cobalt, Silice | Hélium, Xénon |
| onyx-dravon | Dravon | III | Silice, Aéthérite | Xénon, Gaz éthérique |
| onyx-mordane | Mordane | III | Cobalt, Silice | Hélium, Gaz éthérique |
| onyx-kryos | Kryos | IV | Silice, Noctyrite | Xénon, Nébulium |
| onyx-varkh | Varkh | IV | Cobalt, Noctyrite | Hélium, Nébulium |
| onyx-obsidia | Obsidia | IV | Aéthérite, Noctyrite | Gaz éthérique, Nébulium |

| Système | Hub A | Hub B | Industrie A | Industrie B / recherche | Minière |
|---|---|---|---|---|---|
| Kharon | Porte de Fer | Quai du Levant | Forge Kharon | Relais Argos | Mine du Seuil |
| Vulkar | Port Cendre | Transit Rouge | Fournaise | Pyroscope | Creuset |
| Kardis | Carrefour Kardis | Marché des Roches | Fonderie Kardis | Sismographe | Filon Gris |
| Noxar | Quai Nocturne | Port des Ombres | Forge Noire | Observatoire Nox | Veine d’Obscur |
| Sideris | Port Sidéral | Comptoir du Fer | Laminoir | Relais Sidéral | Carrière Bleue |
| Dravon | Quai des Braises | Havre de Scories | Atelier Dravon | Prisme Rouge | Mine du Rift |
| Mordane | Port Mordane | Comptoir des Forges | Ferrox | Relais de Basalte | Puits Mordane |
| Kryos | Quai du Gel | Dernier Abri | Forge Cryogène | Cryoscope | Filon de Givre |
| Varkh | Port Varkh | Bastion des Scories | Marteau Noir | Relais du Rift | Veine Ardente |
| Obsidia | Porte d’Obsidienne | Comptoir du Bord | Forge Obsidienne | Œil du Rift | Puits Noir |

### Le Voile de Vesper — `vesper`

Ambiance : Violet, indigo, turquoise ; étoiles bleues, géantes gazeuses et nébuleuses profondes.
Catalogue régional proposé : Silice, aéthérite, noctyrite, vespérite ; xénon, gaz éthérique, nébulium, umbrium.

| ID système | Système | ORION | Minerais | Gaz |
|---|---|---|---|---|
| vesper-nymeris | Nymeris | III | Silice, Aéthérite | Xénon, Gaz éthérique |
| vesper-astrea | Astréa | III | Silice, Aéthérite | Xénon, Gaz éthérique |
| vesper-selenis | Sélénis | III | Silice, Aéthérite | Xénon, Gaz éthérique |
| vesper-vael | Vael | IV | Aéthérite, Noctyrite | Gaz éthérique, Nébulium |
| vesper-neborys | Néborys | IV | Silice, Noctyrite | Xénon, Nébulium |
| vesper-umbrael | Umbrael | IV | Aéthérite, Noctyrite | Gaz éthérique, Nébulium |
| vesper-eidolon | Eidolon | IV | Silice, Aéthérite | Xénon, Nébulium |
| vesper-neanthe | Néanthe | V | Noctyrite, Vespérite | Nébulium, Umbrium |
| vesper-vesperis | Vesperis | V | Silice, Vespérite | Xénon, Umbrium |
| vesper-terminus | Terminus | V | Aéthérite, Vespérite | Gaz éthérique, Umbrium |

| Système | Hub A | Hub B | Industrie A | Industrie B / recherche | Minière |
|---|---|---|---|---|---|
| Nymeris | Port Nymeris | Quai du Voile | Atelier Iris | Observatoire du Voile | Filon Iris |
| Astréa | Port des Étoiles | Comptoir Astral | Forge Astréa | Spectroscope | Mine d’Opale |
| Sélénis | Quai Lunaire | Port Sélénis | Atelier Sélène | Relais des Lunes | Veine Sélène |
| Vael | Port Vael | Refuge Indigo | Forge du Voile | Interféromètre | Filon Indigo |
| Néborys | Port Nébulé | Comptoir des Brumes | Forge Néborys | Station Spectrale | Puits des Brumes |
| Umbrael | Quai de l’Ombre | Refuge Umbrael | Atelier Pénombre | Relais Umbra | Mine Crépuscule |
| Eidolon | Port Écho | Comptoir Eidolon | Forge des Échos | Résonance | Filon Fantôme |
| Néanthe | Quai du Silence | Refuge du Néant | Forge Néanthe | Observatoire du Vide | Veine du Silence |
| Vesperis | Port Vesperis | Comptoir du Soir | Forge Vesperis | Relais de l’Abysse | Filon Vesper |
| Terminus | Dernier Port | Quai Terminus | Forge Ultime | Horizon Profond | Dernière Veine |

## 4. Cartographie et réseau des portes — PROPOSITION

Réseau bidirectionnel ; une liaison logique implique deux portes physiques (une dans chaque système). Les trois régions sont connectées par deux liaisons interrégionales : Erevan ↔ Kharon et Obsidia ↔ Nymeris. Soléaris est le candidat au point de départ. Le réseau comporte des boucles et branches ; pas de téléportation depuis la carte. Chaque trajet est calculé sur les connexions réelles, pas la distance graphique. La navigation multi-sauts est une cible à développer ; l'autopilote local ne doit pas être présenté comme capable de franchir automatiquement les portes tant que la fonctionnalité n'est pas implémentée.

### 4.1 Schéma de l'univers
```mermaid
flowchart TD
 O["Les Marches d’Orée — I à III"] ---|Erevan ↔ Kharon| X["Les Failles d’Onyx — II à IV"]
 X ---|Obsidia ↔ Nymeris| V["Le Voile de Vesper — III à V"]
```

Coordonnées normalisées proposées de la carte univers (repère 340 × 380) : Orée (75,85), Onyx (250,186), Vesper (105,310). Ces coordonnées ne sont pas des distances physiques.

### 4.2 Les Marches d’Orée

```mermaid
flowchart TD
 n0["Soléaris · I"]
 n1["Asterion · I"]
 n2["Elaris · I"]
 n3["Caelora · II"]
 n4["Nérion · II"]
 n5["Lysara · II"]
 n6["Valtheris · II"]
 n7["Oryn · III"]
 n8["Thaléon · III"]
 n9["Erevan · III"]
 n0 --- n1
 n0 --- n2
 n1 --- n3
 n1 --- n4
 n2 --- n5
 n2 --- n6
 n4 --- n5
 n3 --- n7
 n4 --- n7
 n5 --- n8
 n6 --- n8
 n7 --- n9
 n8 --- n9
 n9 --- next["Vers Les Failles d’Onyx"]
```

| Système | X | Y | Destinations internes |
|---|---:|---:|---|
| Soléaris | 170 | 48 | Asterion, Elaris |
| Asterion | 80 | 100 | Soléaris, Caelora, Nérion |
| Elaris | 260 | 100 | Soléaris, Lysara, Valtheris |
| Caelora | 42 | 180 | Asterion, Oryn |
| Nérion | 127 | 174 | Asterion, Lysara, Oryn |
| Lysara | 213 | 174 | Elaris, Nérion, Thaléon |
| Valtheris | 298 | 180 | Elaris, Thaléon |
| Oryn | 80 | 260 | Caelora, Nérion, Erevan |
| Thaléon | 260 | 260 | Lysara, Valtheris, Erevan |
| Erevan | 170 | 320 | Oryn, Thaléon |

### 4.3 Les Failles d’Onyx

```mermaid
flowchart TD
 n0["Kharon · II"]
 n1["Vulkar · II"]
 n2["Kardis · II"]
 n3["Noxar · III"]
 n4["Sideris · III"]
 n5["Dravon · III"]
 n6["Mordane · III"]
 n7["Kryos · IV"]
 n8["Varkh · IV"]
 n9["Obsidia · IV"]
 n0 --- n1
 n0 --- n2
 n1 --- n2
 n1 --- n3
 n2 --- n4
 n2 --- n5
 n3 --- n6
 n4 --- n6
 n4 --- n7
 n5 --- n7
 n6 --- n8
 n7 --- n9
 n8 --- n9
 prev["Vers Les Marches d’Orée"] --- n0
 n9 --- next["Vers Le Voile de Vesper"]
```

| Système | X | Y | Destinations internes |
|---|---:|---:|---|
| Kharon | 160 | 42 | Vulkar, Kardis |
| Vulkar | 70 | 100 | Kharon, Kardis, Noxar |
| Kardis | 250 | 95 | Kharon, Vulkar, Sideris, Dravon |
| Noxar | 42 | 175 | Vulkar, Mordane |
| Sideris | 165 | 155 | Kardis, Mordane, Kryos |
| Dravon | 288 | 175 | Kardis, Kryos |
| Mordane | 100 | 235 | Noxar, Sideris, Varkh |
| Kryos | 250 | 240 | Sideris, Dravon, Obsidia |
| Varkh | 80 | 315 | Mordane, Obsidia |
| Obsidia | 245 | 320 | Kryos, Varkh |

### 4.4 Le Voile de Vesper

```mermaid
flowchart TD
 n0["Nymeris · III"]
 n1["Astréa · III"]
 n2["Sélénis · III"]
 n3["Vael · IV"]
 n4["Néborys · IV"]
 n5["Umbrael · IV"]
 n6["Eidolon · IV"]
 n7["Néanthe · V"]
 n8["Vesperis · V"]
 n9["Terminus · V"]
 n0 --- n1
 n0 --- n2
 n1 --- n3
 n2 --- n4
 n2 --- n5
 n3 --- n4
 n3 --- n6
 n4 --- n7
 n5 --- n8
 n6 --- n7
 n6 --- n8
 n7 --- n9
 n8 --- n9
 prev["Vers Les Failles d’Onyx"] --- n0
```

| Système | X | Y | Destinations internes |
|---|---:|---:|---|
| Nymeris | 165 | 42 | Astréa, Sélénis |
| Astréa | 70 | 100 | Nymeris, Vael |
| Sélénis | 260 | 100 | Nymeris, Néborys, Umbrael |
| Vael | 70 | 175 | Astréa, Néborys, Eidolon |
| Néborys | 180 | 165 | Sélénis, Vael, Néanthe |
| Umbrael | 300 | 175 | Sélénis, Vesperis |
| Eidolon | 50 | 250 | Vael, Néanthe, Vesperis |
| Néanthe | 155 | 270 | Néborys, Eidolon, Terminus |
| Vesperis | 285 | 260 | Umbrael, Eidolon, Terminus |
| Terminus | 220 | 335 | Néanthe, Vesperis |

## 5. Écran Carte — spécification de conception

### 5.1 Structure commune
- En-tête Atlas interstellaire, fil d'Ariane Univers / Région / Système, sélecteur d'échelle ; bouton fermeture et retour au cockpit.
- Carte centrale majoritaire, fond spatial sobre, cadre Premium partagé avec les menus et le cockpit, légende compacte et panneau contextuel inférieur. Aucun scroll global ; défilement interne seulement si nécessaire.
- Zoom pincé/molette, déplacement tactile/souris, recentrage, sélection par tap/clic, alternative accessible par liste. Ne pas cacher la sélection derrière une fenêtre ; conserver l'état de la carte au retour.
- Couleurs ORION exactes et grade romain lisible ; palette régionale réservée aux zones et décors. Position réelle du joueur distincte d'un système simplement sélectionné. Route en ambre, liaison normale en bleu acier. Ne pas employer la couleur seule.
- Pas de données fictives présentées comme réelles. Toute action indisponible est explicitement désactivée.

### 5.2 Univers
Carte schématique des régions et connexions interrégionales. Sélection : nom, plage ORION, nombre réel de systèmes, catalogue régional si connaissance autorisée. Ouvrir la région sélectionnée. Régions futures extensibles sans refonte. Les 3 régions et 30 systèmes sont un périmètre cible, pas l'état actuel.

### 5.3 Région
Graphique de systèmes connectés, positions schématiques propres à chaque région (voir §4), couleur et grade ORION, marqueurs visité/actuel/cible. Fiche du système : nom, grade, ressources et services connus, destination et nombre de sauts. Itinéraire sur le graphe (BFS pour nombre minimal de sauts, politique de risque éventuelle à valider). Ne pas afficher comme opérationnel un pilotage multi-sauts non livré. Les filtres ne doivent pas modifier la topologie. La carte ne doit pas révéler une porte locale non scannée ; définir séparément ce qui relève des cartes ORION publiques et des découvertes du pilote. Politique exacte de visibilité interstellaire à valider avant codage.

### 5.4 Système
Projection orthographique des coordonnées monde : x affiché = x monde × échelle + décalage, idem y. Ajustement uniforme des deux axes ; jamais d'orbites fictives pour placer une station. Vue initiale centrée sur joueur ou emprise complète selon contexte, recentrage explicite. Afficher soleil, planètes et lunes à leurs coordonnées décoratives fixes ; séparer objets de gameplay et décor. Position et orientation du joueur réelles uniquement dans son système actuel. Stations, portes, balises, ceintures, nuages, sites scientifiques : marqueurs issus du moteur et filtrés par découverte ; aucun nom ou ressource locale non scannée révélé. Les contacts non identifiés suivent la mécanique existante, et les sites renouvelés doivent mettre à jour leur position et leur statut de connaissance. Fiche sélection : nom connu, type, distance locale réelle, service, action de waypoint/pilotage local si disponible. Dans un système distant, ne pas inventer position ou distance du pilote.
 
| Marqueur | Sens |
|---|---|
| Soleil, disque planétaire, lune | Corps célestes décoratifs |
| Losange cyan | Station identifiée |
| Anneau ambre | Porte identifiée |
| Agrégat rocheux | Ceinture identifiée |
| Nuage violet ou cyan | Gaz identifié |
| Balise / signal violet | Site scientifique identifié |
| Flèche verte | Vaisseau réel |
| Cadre ambre | Sélection ou destination (distincte du vaisseau) |

### 5.5 Tests d'acceptation
Trois niveaux navigables sans quitter Carte ; aucun débordement portrait ni superposition des libellés ; zoom tactile/souris et recentrage ; routes contiguës, réciproques, atteignables ; passage correct entre régions ; position du marqueur joueur et des objets conforme au moteur ; découvertes respectées ; aucun scan gratuit ; sauvegarde/reprise sans perte ; itinéraire impossible traité ; tests sur formats existants et contrôle graphique humain. Favoris et historique de visites sont des fonctionnalités proposées à spécifier ultérieurement.

## 6. Direction artistique — cible du chantier 19.4

Pixel Art HD véritable, cohérent avec le jeu validé. Chaque région dispose d'une palette et d'une ambiance ; chaque système reçoit une composition originale, pas une simple recoloration. Fond continu ancré à l'espace, parallaxe limitée aux couches lointaines, corps célestes fixes et repérables. Soleil, planètes et lunes ne deviennent ni obstacles ni ressources sans mécanique validée. Préférer une composition en couches / tuiles optimisées plutôt qu'une texture raster brute de 24 000 × 36 000 pixels (environ 3,46 Go RGBA non compressés). Les 24 000 × 36 000 sont des unités monde, non une exigence de résolution native. Décors sans texte ni HUD ; atlas construit avec composants et données, pas une image cliquable factice. Noms et coordonnées physiques des astres, tailles, palettes fines, assets définitifs et budget mémoire restent à définir par fiche système avant production.

## 7. Continuité technique et migration — EXISTANT / PROPOSITION

État actuel : quatre cartes, identifiants persistants oree-a, oree-b, onyx, vesper. Réseau linéaire et atlas existant dans src/world/atlas.js. Le placement actuel ne gère qu'un maximum de deux destinations dans sector-layout.js ; le nouveau graphe nécessite de généraliser la génération/position des portes et leur destination de retour avant activation. Plusieurs systèmes cibles ont trois ou quatre connexions. Les cartes actuelles restent jouables jusqu'à migration validée.

| Ancien ID | Système cible proposé | Justification |
|---|---|---|
| oree-a | oree-solearis | Même ORION I, mêmes ressources, départ |
| oree-b | oree-thaleon | Même ORION III et mêmes ressources |
| onyx | onyx-varkh | Même ORION IV et mêmes ressources |
| vesper | vesper-vesperis | Même ORION V et mêmes ressources |

Les quatre correspondances ne sont pas des migrations effectuées. Préserver les IDs de station existants via alias/mapping explicite (ordre physique actuel hub A, industrie A, industrie B/recherche, hub B, minière ; différent de l'ordre des colonnes éditoriales), positions du joueur, hangars, entrepôts, possessions, modules, crédits, ressources, progressions, scans et découvertes. Les nouvelles connexions remplacent éventuellement d'anciennes routes : préserver un état de retour sûr, annuler ou recalculer explicitement un trajet devenu invalide. Versionner le format, auditer les sauvegardes locales/cloud réelles, tester des fixtures historiques et éviter toute perte silencieuse. Aucun renommage d'ID à la volée ni écrasement de sauvegarde invalide. Prévoir retour arrière compatible avant publication.

Source de vérité cible : registre machine lisible unique pour régions, systèmes, stations, ressources, portes réciproques, coordonnées schématiques et physiques. Les cartes et le moteur lisent ce registre ; aucune duplication manuelle de graphe dans le rendu. Identifiants pérennes distincts des textes localisés. Validateur : unicité, références existantes, intersection ressources/ORION, deux minerais et deux gaz distincts, cinq stations et rôles, connexions réciproques et graphe accessible depuis départ, coordonnées physiques bornées, marge des infrastructures. Génération déterministe des placements par ID et version de layout ; pas de simples copies miroir comme résultat graphique final.

## 8. Feuille de route et décisions ouvertes

- 19.4A–B : registre éditorial, 30 systèmes, 150 stations, 60 couples minerai/gaz au total (30 couples de minerais et 30 couples de gaz) — première rédaction présente, à valider.
- 19.4C : graphe et coordonnées de présentation — première proposition présente.
- 19.4D : maquettes visuelles définitives des 3 échelles — schémas fonctionnels présents, design graphique à valider.
- 19.4E : schéma de données, placements, migration, audit du moteur existant.
- 19.4F : atlas interactif et intégration des routes.
- 19.4G–H : fiches célestes, décors Pixel Art HD, intégration progressive région par région.
- 19.4I : optimisation mobile, tests de régression, publication après validation.

À confirmer : nomenclature complète et collisions éventuelles avec noms de coques (Kepler notamment), affectation des ressources, nombre exact de systèmes, réseau et accès interrégionaux, noms et positions des astres, visibilité des données non découvertes, règles de calcul de route et pilotage multi-sauts. Aucun ajout narratif ou mécanique implicite. Ne pas considérer les propositions comme canon définitif sans validation du studio.

## 9. Sources et entretien
Bible mère §2, §3, §7, §8.2 ; référentiel ORION ; src/world/sectors.js, resources.js, sector-layout.js, atlas.js ; décisions du projet 13/12/2026 sur distinction régions/systèmes et cartes à trois échelles. Les noms et graphes nouveaux sont des propositions éditoriales de cette édition. Toute validation ultérieure doit être datée et répercutée dans le registre ; conserver l'historique de migration. La présente rédaction ne modifie aucun fichier d'exécution.

## 10. Première implantation Atlas — 13/12/2026
Maquette graphique approuvée comme direction quasi définitive. Trois onglets Univers/Régions/Systèmes, cadres du cockpit réutilisés ; carte locale limitée aux infrastructures identifiées et aux ressources/sites actifs révélés par scan. Un site vidé ou renouvelé disparaît jusqu'à nouvelle découverte ; quantités issues de l'état réel. Le jeu est en pause dans la carte : les données sont recalculées à l'ouverture. Première passe : catalogue canonique des 30 systèmes et 41 liens, distinction explicite entre systèmes jouables et futurs ; les quatre secteurs historiques restent seuls navigables jusqu'à migration du moteur. Aucun saut fictif. La route jouable existante est conservée séparément et identifiée comme telle. Aucun changement de sauvegarde. Les maquettes ne doivent pas réintroduire l'heure, les indicateurs ou le logo supprimés du cockpit.

## 11. Bac à sable de développement — décision studio
Le studio autorise une réinitialisation des sauvegardes pour les essais. Le bac à sable DEV utilise une clé locale distincte, sans synchronisation cloud : les 16 coques et modules existants sont possédés, le solde de test est reconstitué automatiquement à 1 milliard de CR, chaque entrepôt reçoit 10 unités de chaque marchandise du catalogue et un bouton ajoute des lots de 10. Les capacités et caractéristiques réelles restent actives. La production normale ne reçoit pas le marqueur HTML DEV ; la publication main ajoute en outre le marqueur de build qui désactive le bac à sable. L’artefact DEV et la route locale /dev.html sont les accès de test. Aucune sauvegarde de production supprimée par cette implantation.

## 12. Atlas pleine page — finition interface
Navigation principale à cinq boutons reproduite dans le panneau modal (icônes existantes, Carte active, actions fonctionnelles), en-tête compact et trois onglets, maintien de la dernière échelle par système, zoom local et marqueur orienté du pilote. Le trajet ORION théorique utilise les 41 liaisons canoniques et les surligne en ambre ; il reste distinct du réseau de vol actuel à quatre cartes jusqu’à son remplacement. Le rendu final doit être validé en jeu ; pas de modification des sauvegardes ni de la production dans cette passe.
