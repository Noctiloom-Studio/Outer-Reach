# Consignes pour les assistants (Claude, ChatGPT et autres) — Outer Reach

Lisez ce fichier en entier avant toute modification du dépôt.

## Règles du propriétaire (29 novembre 2026) : à lire en premier

Le propriétaire est le **donneur d'ordre**. Règles complètes : [`REGLES-TRAVAIL.md`](https://github.com/Noctiloom-Studio/Noctiloom-Studio.github.io/blob/main/docs/REGLES-TRAVAIL.md) (dépôt de la boutique). En résumé :

1. **Publier (mettre en ligne) : seulement sur l'ordre explicite du propriétaire.** Le travail courant peut être envoyé sur `dev`.
2. **Tout ce qui touche à la sauvegarde du joueur exige l'accord préalable du propriétaire** (format, clés de stockage, migration, import ou export).
3. **Les jeux doivent passer tous leurs tests sans erreur** avant toute publication. Ne jamais désactiver, supprimer ni affaiblir un test pour le faire passer.
4. **Tenir le journal [`docs/TRAVAUX.md`](docs/TRAVAUX.md)** de ce dépôt : travaux en cours, erreurs remontées, choses à terminer ou à peaufiner, tests, journal. Le consulter **avant de modifier un fichier** et le mettre à jour dans le même envoi que le travail.
5. Toujours valables : aucun secret dans un dépôt, tout en français, « Noctiloom Studio » seul auteur, aucun numéro de version affiché, interface sobre.

Il n'y a pas de zone réservée : chacun peut modifier n'importe quel fichier de ce dépôt, **à l'exception de la règle 2 sur la sauvegarde**.

## Ce dépôt

Le jeu utilise une seule surface portrait centrée sur PC et tablette, plein écran sur téléphone. Aucun habillage historique ne doit être rechargé : archives dans `docs/archives/interface-2026-12-03/`. Les fenêtres et le HUD restent dans le cadre portrait.

Jeu de prospection et de minage spatial en pixel art, publié en **version solo hors ligne** (aucun script Firebase ni module multijoueur chargé ; archives techniques dans `docs/archives/multijoueur/`). Les fonctions en ligne (tchat, amis, échanges) ne doivent pas être rouvertes sans revue de sécurité et de confidentialité. Tests : `npm test`.

## Coordination avec la plateforme

La boutique Noctiloom Studio (https://noctiloom-studio.github.io) et la plateforme (installation, comptes, succès) sont décrites dans le dépôt `Noctiloom-Studio/Noctiloom-Studio.github.io` : tableau commun `docs/TODO.md`, fonctionnement `docs/FONCTIONNEMENT.md`, consignes `kit-jeu/CONSIGNES-CHATGPT.md` (installation, profil et succès). Le jeu est servi sous `/<nom-du-dépôt>/` : tous les chemins doivent être **relatifs**.
