# Chantier 11 — Navigation spatiale
v0.11.0 — Livraison sur dev.

La zone initiale validée est conservée à l’identique (positions, dimensions, sprites). Une seconde zone d’essai provisoire des Marches d’Orée est reliée par deux portes réciproques. Les secteurs ont un catalogue indépendant et des instances conservées en mémoire pendant la session. Le joueur, ses jauges et les états des secteurs ne sont pas recréés lors d'un saut. Carte complète, lore et systèmes définitifs : chantiers ultérieurs.

## Pilotage et saut
Joystick tactile, flèches, ZQSD et WASD conservés ; caméra bornée et simulation à pas fixe conservées. À 90 unités d'une porte, le bouton contextuel Sauter remplace temporairement Amarrer. Le saut exige une vitesse ≤40 u/s et une action volontaire (bouton ou E). Aucun saut automatique. L'arrivée se fait à 110 unités de la porte réciproque, avec vitesse nulle et cap est ; le joueur doit se rapprocher de la porte pour repartir. Le radar, l'intitulé de zone, les objets affichés et les repères sont rafraîchis ; l'onde de scan du secteur précédent est effacée. Les entrées et l'accumulateur de simulation sont réinitialisés à chaque saut. Le panneau Carte indique la destination et la distance, sans prétendre constituer la carte du chantier 15.

Les noms A/B, coordonnées de la deuxième zone et seuils 90/40/110 sont des choix provisoires de prototypage ; aucune dépense d'énergie, collision, économie, autopilotage, sauvegarde ou mécanisme de minage ajouté. Les deux secteurs réutilisent les fonds et sprites existants. La validation en jeu sur appareil réel reste nécessaire.

## Vérification
Tests du catalogue, liens réciproques, coordonnées sans superposition, refus hors portée et à vitesse excessive, aller-retour, conservation des instances, commandes tactiles/clavier et régressions sur neuf dimensions. La navigation sera promue après vérification des résultats et décision de publication.
