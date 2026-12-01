# GT GOD PHARMA : mise à jour (v2)

## AVANT de mettre à jour
1. Ouvrir l'application actuelle > Réglages > **Exporter une sauvegarde** (garder le fichier).

## Mettre à jour (les données sont conservées)
Dans le dépôt GitHub, remplacer : `index.html`, `sw.js`, et ajouter `config.js`
(`manifest.webmanifest` et `icons/` sont identiques). Même dépôt = même adresse = mêmes données.
Ouvrir l'application avec Internet, la fermer, puis la rouvrir 2 fois.

## Nouveautés
- Formulaire produit simplifié : comprimés par plaquette, plaquettes par boîte, prix d'achat de la boîte ;
  les prix (boîte, plaquette, comprimé) sont proposés automatiquement et modifiables.
- Suppression d'un médicament (administrateur) : Produits > Modifier > Supprimer.
- Pharmacien : vend et consulte (tableau de bord, rapports, ventes), ne modifie rien.
- Rapport imprimable avec logo, totaux boîtes / plaquettes / comprimés.
- Les anciens médicaments sont convertis automatiquement au premier lancement.
  Une copie de sécurité des anciens produits est gardée dans le navigateur (`ppBackup`).

## Droits
- administrateur : tout ; adjoint : tout sauf réglages ; stock : produits et stock ;
  caissier : vente ; pharmacien : vente + consultation uniquement.
