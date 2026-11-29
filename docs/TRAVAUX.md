# Journal des travaux — Outer Reach

> Fichier partagé par les assistants (Claude, ChatGPT…) et le propriétaire. Règles : [`docs/REGLES-TRAVAIL.md`](https://github.com/Noctiloom-Studio/Noctiloom-Studio.github.io/blob/main/docs/REGLES-TRAVAIL.md) du dépôt de la boutique (publier sur ordre du propriétaire, accord obligatoire pour tout ce qui touche à la sauvegarde, tests sans erreur avant toute publication). À mettre à jour **dans le même envoi** que le travail.

## En cours

Qui travaille sur quoi en ce moment. Consulter cette liste **avant de modifier un fichier**.

| Depuis | Qui | Travail | Fichiers concernés |
| --- | --- | --- | --- |
|  |  |  |  |

## Erreurs remontées

Un problème trouvé : bogue, test en échec, avertissement. Le retirer (ou le passer dans le journal) une fois corrigé.

| Date | Signalé par | Problème | Comment le reproduire | État |
| --- | --- | --- | --- | --- |
|  |  |  |  |

## À terminer ou peaufiner

Ce qui est commencé, imparfait ou à améliorer, par ordre d'importance.

| Priorité | Sujet | Détail | Qui |
| --- | --- | --- | --- |
| 1 | Relancer les tests | `npm test` après le remplacement de noms dans `tests/chat.test.js` et `tests/social.test.js` (29 nov. 2026) | ChatGPT / Claude |
| 2 | Contrôle automatique des tests sur `main` | `npm test` ne tourne que sur `dev` dans le workflow Netlify ; ajouter un contrôle sur `main` et avant la publication Pages | Claude |
| 3 | Fichiers en ligne non utilisés | `auth.js`, `chat.js`, `social.js`, `trade.js`, `presence.js`, `squad-live.js`, `firebase-config.js`, workflow Netlify : décider de les garder ou de les retirer ; ne pas rouvrir les fonctions en ligne sans revue de sécurité et de confidentialité | Propriétaire |

## Tests

État des tests au dernier envoi. Aucun test ne doit être affaibli ou désactivé pour passer.

| Date | Commande ou contrôle | Résultat | Remarque |
| --- | --- | --- | --- |
| 29 nov. 2026 | `npm test` via `tests.yml` (branche `ci-tests`) | 1 échec sur 80 : `tests/trade.test.js` « échange : branché sur la présence… » cherchait la documentation des règles dans `README.md`, retirée lors de la réécriture du README | Documentation déplacée dans `docs/FONCTIONS-EN-LIGNE.md`, test pointé vers ce fichier (assertions inchangées) |

## Journal

Une ligne par travail terminé, la plus récente en haut.

| Date | Qui | Travail | Vérifié | Non vérifié |
| --- | --- | --- | --- | --- |
| 29 nov. 2026 | Claude | Création de ce journal et des règles de travail du propriétaire | Fichier créé | |
