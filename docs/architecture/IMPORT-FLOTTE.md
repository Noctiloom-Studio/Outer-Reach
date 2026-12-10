# Import binaire de la flotte — dev uniquement

1. Télécharger l'archive originale Outer-Reach-import-dev.zip (53 fichiers, SHA-256 d9c3e0904ace5cee19174054f5d910c90dd999ba9dc1545ad812d349949810d4).
2. Ouvrir https://github.com/Noctiloom-Studio/Outer-Reach/upload/dev.
3. Déposer le ZIP sans le renommer à la racine, puis committer directement sur dev.
4. Le workflow Import official fleet valide le ZIP, les chemins exacts, les PNG, les dimensions, l'alpha, les 256 cellules et les 16 empreintes du manifeste.
5. Les tests unitaires et navigateur doivent réussir avant le commit d'import. Le workflow vérifie les 53 empreintes du commit local puis du dépôt distant. Un push concurrent non compatible est refusé (pas de force push).

Le ZIP est retiré de l'arborescence dans le commit d'import, mais reste dans l'historique Git. Les anciens assets, le code et main ne sont pas modifiés. Le flag FLEET_ART_ENABLED reste false. Le push du bot via GITHUB_TOKEN ne déclenche normalement pas Verify game ; les mêmes tests sont donc exécutés dans le workflow d'import lui-même. En cas d'échec, consulter les logs : aucun commit d'import ne doit être poussé si les contrôles ou tests préalables échouent.

Cette première version est verrouillée sur le ZIP validé. Pour un futur pack, adapter explicitement l'empreinte et la liste des fichiers attendus ; ne pas accepter de chemins arbitraires.
