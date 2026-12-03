# Flotte initiale — masters individuels validés
03/12/2026 — chantier 14.3

Validation studio : 8 visuels individuels Astrion/Karvex approuvés ; 8 visuels Meridian/Vanth extraits des planches originales et approuvés pour transfert sur dev. La première planche Astrion reste maître ; la nouvelle fiche harmonisée est acceptée pour ses coques, sa présentation reste perfectible. Les deux tentatives de redessin Astrion et les variantes Meridian/Vanth non conformes sont exclues.

## Inventaire préparé pour dépôt (PNG)
Dossier prévu docs/art/references/ :
- astrion-reference-v1.png (1448×1086)
- astrion-fiche-officielle.png (2508×1412)
- karvex-fiche-officielle.png, meridian-fiche-officielle.png (seconde planche uniquement), vanth-fiche-officielle.png (1672×941 chacune)

Dossier prévu docs/art/masters/ :
- astrion-vega.png, astrion-kepler.png, astrion-pulsar.png, astrion-odyssey.png
- karvex-bore.png, karvex-stratum.png, karvex-mantle.png, karvex-titanis.png
- meridian-relay.png, meridian-transit.png, meridian-caravan.png, meridian-monolith.png
- vanth-raven.png, vanth-spectre.png, vanth-nemesis.png, vanth-oblivion.png

Contrôle local : 16 PNG RGBA décodables avec valeurs alpha 0 et 255. Astrion/Karvex 1254×1254 px ; Meridian/Vanth résolution d'extraction variable (157–390 px de largeur, 240–437 px de hauteur). Les masters sont de résolutions différentes, avec propulsion encore visible. La présence d'un canal alpha ne constitue pas un contrôle exhaustif du détourage.

Archive locale prête à importer à la racine du dépôt : Outer-Reach-FLOTTE-VALIDEE-dev.zip (18 870 761 octets), SHA-256 aaec9a77d62d825ffc635a83daf7d635fa839b7b42bcf14adb878271e7176376. Elle contient les 21 PNG exacts et docs/art/manifest-flotte-validee.json avec dimensions et empreintes individuelles. Aucun redessin ni conversion des PNG durant l'assemblage.

**État du transfert :** archive vérifiée localement, mais les octets PNG n'ont pas été transférés à GitHub. Les chemins ci-dessus sont des destinations prévues, non des fichiers distants confirmés. L'accès GitHub permet le commit documentaire, mais aucun canal de transfert direct depuis les fichiers locaux n'est disponible ici. Ne pas marquer les assets comme archivés avant contrôle de leur présence et de leurs empreintes.

**État technique :** 16/16 visuels individuels approuvés, 0/16 sprites de production finalisés. Détourage fin, séparation propulsion, pivots, 16 orientations, miniatures, manifeste moteur et tests à effectuer. Aucun remplacement des sprites actuellement utilisés par le jeu.
