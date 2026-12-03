# Chantier 13 — Stations et services
v0.13.0 — Livraison sur dev.

Amarrage volontaire via le bouton contextuel ou C, à 65 unités du bord apparent de la station (rayon + marge) et à 30 u/s maximum. La station la plus proche est choisie. Le vaisseau est immobilisé à son point d'approche ; pas de téléportation ni collision ajoutée. Le minage s'interrompt, les commandes de vol, scan, saut et extraction sont suspendues. Une fenêtre dédiée présente le marché, la soute et le solde. Désamarrer est l'unique sortie de la fenêtre ; Échap ne permet pas de contourner l'état d'amarrage. Les commandes et la caméra sont conservées.

Monnaie provisoire : crédits, solde initial 0. Prix d'achat des minerais par toutes les stations : ferrite 8, cobalt 12, silice 16, aéthérite 24 crédits/unité. Vente à l'unité, vente du lot par minerai, vente de toute la soute. Transactions atomiques, refus hors station, quantités invalides ou solde non représentable ; mise à jour immédiate de la soute et des crédits, aucun prix négatif ni double vente. Les crédits et états des secteurs restent en mémoire pendant la session. Pas de sauvegarde permanente. Pas d'achat, réparation, rechargement, marché dynamique, fabrication ou équipement à ce stade. Tous les prix et seuils sont provisoires.

Tests : distance, vitesse, blocage des commandes, transactions, refus, conservation des crédits lors des sauts ; navigateur avec extraction réelle puis amarrage, vente d'une unité, vente du lot restant et désamarrage. Régressions sur neuf formats. Validation artistique, ergonomique et sur matériel réel nécessaire. Promotion main après validation.

Correctif : reprise immédiate et idempotente du pilotage à la fermeture du panneau d'inventaire ; le test attend également la reprise effective avant la commande suivante. Premier test navigateur : neuf formats et navigation réussis, trajet vers la station bloqué après fermeture de l'inventaire. Nouvelle exécution requise.
