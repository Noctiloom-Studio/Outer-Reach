# Comms et préparation multijoueur — cadre de conception
Décision : penser les évolutions du jeu pour plusieurs pilotes, conserver la V1 solo. Cette note est un cahier de conception, pas une implémentation réseau.

## Interface
Comms reste un accès fixe du menu inférieur. Indicateur de messages non lus, discret et sans recouvrir l'espace de vol. Sur mobile, panneau réduit avec derniers messages et saisie, extensible à la demande ; sur PC/tablette adaptation au gabarit du jeu. Aucun flux permanent imposé. Onglets de canaux envisagés : Local (secteur actuel), Système (régions du système), Commerce (offres et contrats), Privé (conversations), Flotte (groupe futur). Canal Global éventuel à décider après essais. Messages avec pseudonyme, heure et canal ; cliquer sur un pilote ouvre à terme les actions sociales autorisées. Le panneau compte/état de synchronisation reste accessible dans un onglet séparé de Comms. Notifications configurables, blocage et mute accessibles.

## Interaction et sécurité
Le monde multijoueur continue d'évoluer lorsque le joueur lit le tchat, consulte la carte ou utilise une fenêtre. La saisie ne doit pas déclencher ZQSD/WASD/flèches ou les raccourcis d'action : séparer simulation, interface et commandes de vol. Le focus du champ désactive les entrées de vol, efface les touches déjà pressées et restitue le contrôle à la sortie ; le comportement du pilote automatique pendant la saisie doit être explicite. Aucun mode d'invulnérabilité par fenêtre ouverte. Le solo conserve son comportement actuel de pause en attendant la séparation réseau.

## Contrats de données futurs
Identité: uid stable issu du compte, pseudonyme affiché indépendamment. Présence: uid, secteurId, systèmeId, statut, horodatage serveur. Message: identifiant, canal, expéditeur uid, texte borné, horodatage serveur, contexte secteur/groupe et destinataire si privé. Contrôles d'accès serveur pour les messages privés et de flotte, contrôle de fréquence, anti-spam, mute, blocage, signalement, politique de conservation et modération à définir. Rendu texte échappé, pas de HTML utilisateur. Aucun identifiant sensible exposé inutilement.

## Architecture et ordre
1. V1 : HUD compact, Comms réservé, aucun faux joueur ni faux état réseau ; boucles jouables hors ligne.
2. Préparation : séparer temps de simulation et focus UI, modèle de canaux indépendant de son transport, contrat d'identité/présence. Ne pas changer les sauvegardes actuelles sans nécessité.
3. Prototype réseau : choix technique après évaluation du nombre de joueurs, latence, coûts, sécurité ; serveur autoritaire pour ressources partagées, mouvements, inventaires, transactions et combats. La sauvegarde Firebase solo n'est pas une autorité de jeu multijoueur.
4. Communications réelles : local, privé, modération et tests d'accès ; étendre ensuite aux canaux système, commerce et flotte.
5. Contrats, échanges, transport entre joueurs, groupes et autres interactions lorsque les systèmes économiques et réseau sont validés.

Les canaux, la forme exacte du panneau et les règles de persistance sont des propositions à affiner. Pas de service réseau déployé, pas de capacité annoncée.
