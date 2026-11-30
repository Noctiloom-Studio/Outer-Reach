# Consignes pour Claude — Outer Reach

Jeu de prospection et de minage spatial en pixel art (« Prospecteurs des Marches d'Orée »). Publié en **version solo hors ligne** (`cloudEnabled=false`, aucun script Firebase). Lire d'abord `AGENTS.md`, `docs/TRAVAUX.md` et `docs/FONCTIONS-EN-LIGNE.md`.

## Règles
- Le propriétaire est le donneur d'ordre : **aucune publication sans son ordre explicite**.
- **Sauvegarde** : accord préalable du propriétaire pour tout changement de format, clés, migration, import/export.
- **Fonctions en ligne** (tchat, amis, échanges) : ne pas les rouvrir sans revue de sécurité et de confidentialité, et accord du propriétaire.
- Tests : `npm test`, workflow `tests.yml` ; `pages.yml` ne publie que si les tests passent et copie une liste blanche de fichiers. Ne jamais affaiblir un test (le test `trade.test.js` lit la documentation en ligne : ne pas la supprimer).
- Tout en français ; « Noctiloom Studio » seul auteur ; aucun numéro de version affiché ; interface sobre ; aucun secret.

## Particularités
- L'historique a été réécrit une fois (adresses e-mail) : **aucun `push --force`** sans accord explicite et sauvegarde.
- Source Pages : « GitHub Actions » (pas la branche).

## À la fin de chaque travail
Mettre à jour `docs/TRAVAUX.md` dans le même envoi (vérifié / non vérifié).
