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
| 1 | Vérifier le revamp solo et portrait | Contrôler le plein écran sur mobile et la CI après ce commit | ChatGPT / propriétaire |
| 2 | ~~Contrôle automatique des tests sur `main`~~ | **Fait sur la branche `ci-tests`, à fusionner sur `main` sur ordre du propriétaire** | Claude |
| 3 | Archives historiques à réexaminer | `auth.js`, `chat.js`, `social.js`, `trade.js`, `presence.js`, `squad-live.js`, `firebase-config.js`, workflow Netlify : décider de les garder ou de les retirer ; ne pas rouvrir les fonctions en ligne sans revue de sécurité et de confidentialité | Propriétaire |

## Tests

État des tests au dernier envoi. Aucun test ne doit être affaibli ou désactivé pour passer.

| Date | Commande ou contrôle | Résultat | Remarque |
| --- | --- | --- | --- |
| 29 nov. 2026 | `npm test` via `tests.yml` (branche `ci-tests`) | 1 échec sur 80 : `tests/trade.test.js` « échange : branché sur la présence… » cherchait la documentation des règles dans `README.md`, retirée lors de la réécriture du README | Documentation déplacée dans `docs/FONCTIONS-EN-LIGNE.md`, test pointé vers ce fichier (assertions inchangées) |

## Journal

Une ligne par travail terminé, la plus récente en haut.

| Date | Qui | Travail | Vérifié | Non vérifié |
| --- | --- | --- | --- | --- |
| 3 déc. 2026 | ChatGPT | Revamp portrait tous supports : anciennes feuilles et composition archivées ; nouvelle base CSS, radar, barre Vol/Carte/Vaisseau/Soute/Journal, fenêtres limitées au cadre, menu contextuel recalé | Contrôles de sources ajoutés ; moteur et sauvegarde inchangés | CI et rendu navigateur à vérifier |
| 3 déc. 2026 | ChatGPT | Chantier 03 : retrait des imports, interfaces et boucles multijoueurs actives ; 17 fichiers isolés sous docs/archives/multijoueur ; PWA fullscreen portrait, repli navigateur et viewport dynamique | Clé et fonctions de sauvegarde inchangées ; tests historiques conservés, assertions d’intégration adaptées au solo | CI et essai réel du plein écran à vérifier |
| 29 nov. 2026 | Claude | **Réglage GitHub Pages corrigé** (accord du propriétaire) : la source était « Deploy from a branch » (tout le dépôt servi, aucun blocage par les tests) ; elle est maintenant « GitHub Actions ». Le déploiement relancé ne publie plus que les fichiers de jeu et la licence | Site en ligne : `/`, `app.js`, `sw.js`, manifeste, icônes, `LICENSE` répondent ; `tests/`, `package.json`, `AGENTS.md`, `README.md`, `docs/` renvoient 404 | Blocage par un test en échec non éprouvé volontairement (il faudrait publier un test cassé) |
| 29 nov. 2026 | Claude | **Workflows modifiés (annoncé ici)** : nouveau `tests.yml` (`npm test` sur toutes les branches) ; `pages.yml` : job `tests` bloquant avant la publication (`needs: tests`) ; test d'échange corrigé (documentation des règles en ligne restaurée dans `docs/FONCTIONS-EN-LIGNE.md`) | `tests.yml` : 80 tests sur 80 au vert sur la branche `ci-tests` (commit suivant) | `pages.yml` : le blocage ne peut être éprouvé qu'après fusion sur `main` (sur ordre du propriétaire) |
| 29 nov. 2026 | Claude | Création de ce journal et des règles de travail du propriétaire | Fichier créé | |
