# Outer Reach Online

**Noctiloom Studio — En développement**

Jeu spatial gratuit sur navigateur, en 2D vue de dessus, pensé pour le mobile. Explorez les Marches d’Orée, pilotez votre vaisseau et découvrez un univers qui s’enrichira progressivement.

## Prototype de développement
La version actuelle est une fondation technique de pilotage, et non le jeu complet. Les fonds spatiaux bénéficient d’un premier habillage pixel art à parallaxe ; trois silhouettes de stations sont disponibles dans la zone d’essai. Quatre vaisseaux jouables aux caractéristiques distinctes : Éclaireur, Prospecteur, Cargo et Intercepteur. Les stations permettent les achats de coques, l’activation d’un vaisseau possédé et l’installation de trois modules fonctionnels. Les gisements sont représentés par six silhouettes de minerai distinctes ; le scanner (R) détecte les gisements à 400 u et le minage (F) permet de remplir une soute initiale de 3 m³ à 95 u. Chaque carte contient au maximum deux types de minerais, déterminés par le danger du secteur. Chaque minerai occupe un volume unitaire propre ; les plus rares sont plus volumineux et mieux valorisés par m³. Le protocole ORION classe les secteurs en cinq grades : I Havre, II Vigie, III Brèche, IV Rupture, V Abysse. Les ressources rares apparaissent dans les grades élevés, sans exclure des minerais moins rares. Le gaz et les profils de menace sont préparés pour de futurs chantiers. Un scan préalable est obligatoire pour identifier un contact, miner, amarrer ou sauter. Miner un gisement identifié à portée freine automatiquement. Un astéroïde épuisé réapparaît ailleurs dans le même secteur, anonymisé et rechargé. Des portes de saut, balises et structures abandonnées jalonnent également la zone d’essai, quatre secteurs sont reliés par des portes réciproques. À proximité d’une porte (90 u) et à faible vitesse (40 u/s maximum), utilisez Sauter ou E. Les stations permettent désormais l’amarrage (C), la vente de minerais en crédits et le désamarrage. Les gaz, le combat, le craft et la sauvegarde permanente restent à développer. Les portails, balises et stations disposent d’animations lumineuses discrètes ; la propulsion et les repères visuels ont un effet dédié.

- **Clavier :** flèches, ZQSD ou WASD.
- **Tactile :** joystick à l’écran.
- **Navigation :** panneaux de navigation et inventaire des minerais collectés.

Node.js 22 recommandé. Démarrage local : `npm start`, puis ouvrir `http://127.0.0.1:4173`. Aucun paquet n’est nécessaire pour jouer ou lancer `npm test`. Pour les tests navigateur : `npm install --no-save --package-lock=false playwright@1.58.2`, `npx playwright install chromium`, puis `npm run test:browser`.

[Noctiloom Studio](https://github.com/Noctiloom-Studio)
