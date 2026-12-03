# Chantier 14 — Vaisseau, équipements et inventaire (0.14.0)

> Historique du prototype technique. Le canon validé ensuite impose quatre constructeurs (Astrion, Karvex, Meridian, Vanth), seize coques S/M/L/XL, Vega gratuit et fabrication des autres coques et modules. Le système d’achat direct est transitoire. Voir [Bible de l’univers et des vaisseaux](../BIBLE-OUTER-REACH.md). Aucun changement de code n’est impliqué par cette note.
Objectif : remplacer la galerie de démonstration par des vaisseaux utilisables et une économie de progression. Main 0.13.5 reste le socle stable pendant la validation.

| Vaisseau | Prix CR | Soute m³ | Vitesse u/s | Scan u | Unités / 2 s |
|---|---:|---:|---:|---:|---:|
| Éclaireur | gratuit | 3 | 220 | 400 | 3 |
| Prospecteur | 100 | 6 | 180 | 400 | 5 |
| Cargo | 220 | 12 | 140 | 350 | 3 |
| Intercepteur | 180 | 2 | 300 | 450 | 2 |

Toutes les valeurs hors Éclaireur sont des propositions d'équilibrage. Coques conservées dans le hangar durant la session, pas de revente pour l'instant. Achat et activation distincts, uniquement amarré. Une cargaison trop volumineuse empêche la réduction de soute ; aucun objet supprimé. Les modules sont possédés globalement et transférés sur la coque active, un emplacement scanner/extraction/soute ; coûts 40/60/50 CR, bonus +150 u, +2 unités/cycle, +2 m³. Achat unique, installation/retrait gratuits en station. Portée de scan réelle et animation cohérente, vitesse réelle, rendement et capacité fonctionnels. Coque, bouclier, énergie : maxima préparés pour chantier 17, pas de combat ni consommation ajoutés. Vaisseau et inventaire consultables en vol, onglets commerce/hangar/modules dans le dialogue de station, pas de nouveau menu principal. Toutes les stations offrent le même catalogue provisoire. Pas de sauvegarde permanente (chantier 18), pas de collecte de gaz ni craft. Tests unitaires et navigateur avec parcours réel d'extraction, vente, achat, activation et module tactile. Aucun changement de prix des minerais, ni de classification ORION.
