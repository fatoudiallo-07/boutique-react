# Mini Boutique

## Description du projet

Mini Boutique est une application web de vente de produits réalisée avec TypeScript et React. Elle permet d'afficher des produits, de rechercher un produit, de filtrer par catégorie et de gérer un panier.

## Installation et lancement

Pour installer les dépendances :

```bash
npm install
```

Pour démarrer le projet :

```bash
npm run dev
```

## Comparaison entre les ateliers 1 et 2

### 1. Combien de fois écriviez-vous afficherPanier() ou afficherCatalogue() dans l'atelier 1 ? Et dans l'atelier 2 ?

Dans l'atelier 1, nous devions appeler manuellement les fonctions d'affichage plusieurs fois, notamment lorsque les données changeaient.

Dans l'atelier 2, avec React, nous n'avons plus besoin d'appeler manuellement ces fonctions. React actualise automatiquement l'affichage lorsque les états changent.

### 2. Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?

Les fichiers qui contiennent les types, les données du catalogue et les fonctions de gestion des produits et du panier reprennent la même logique :

- types.ts
- catalogue.ts
- outils.ts
- panier.ts

Ils peuvent être réutilisés parce que TypeScript et React permettent de conserver la logique métier du premier atelier.

### 3. Citez un avantage de React que vous avez ressenti, et une difficulté.

**Avantage :** React permet de découper l'application en petits composants réutilisables et facilite la mise à jour automatique de l'affichage.

**Difficulté :** Au début, il était difficile de comprendre les composants, les props et les états (`useState`), ainsi que la communication entre les composants.


