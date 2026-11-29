# GT GOD PHARMA (Glory To God Pharma)

Application de gestion de pharmacie installable (PWA), hors ligne, base locale (IndexedDB).
Projet séparé de PETER PHARMA : base de données et cache distincts.

## Fichiers
`index.html`, `sw.js`, `manifest.webmanifest`, `icons/` (logo provisoire à remplacer par le vôtre :
mêmes noms `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`).

## Mettre en ligne
1. Nouveau dépôt GitHub (ex. `gt-god-pharma`), tous les fichiers à la racine.
2. Settings > Pages > branche `main`, dossier `/ (root)`.
3. Ouvrir `https://VOTRE-NOM.github.io/gt-god-pharma/` dans Chrome > Installer.
4. APK : https://www.pwabuilder.com > coller l'adresse > Package for stores > Android.

## Mise à jour
Après modification, changer la version dans `sw.js` (`gt-god-pharma-v2`...).

## Tableau de bord
Ventes du jour (comparées à hier), marge, dépenses, bénéfice net, valeur du stock, alertes
(ruptures, stock bas, péremptions), ventes sur 7 jours, paiements du jour, meilleurs produits.
