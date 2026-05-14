# MARIUS — Pesées du Fournil

Outil de calcul des pesées pour le fournil de la boulangerie **MARIUS — Dealer de Miches**.

Sélectionne une recette, entre le nombre de pâtons (ou le poids total visé), et obtiens instantanément toutes les pesées en grammes et en volumes — avec marge de perte et notes de process.

---

## Structure du projet

```
marius-pesees/
├── index.html   → structure HTML + imports
├── styles.css   → charte graphique MARIUS
├── app.js       → logique React (JSX via Babel CDN)
└── README.md    → ce fichier
```

Aucun bundler, aucune installation npm. Tout tourne côté navigateur.

---

## Recettes incluses (12)

| Recette | Format par défaut |
|---|---|
| Baguette Tradition | — |
| Pain de Campagne | 2 kg / 1,2 kg |
| Pain Complet | 1,2 kg |
| Pain Paysan | 1,2 kg |
| Pain 6 Graines | ~650 g |
| Bis Graines | 1,2 kg |
| Blé de Population | ~2,25 kg |
| Petit Épeautre | ~2,25 kg |
| Tourte de Seigle | ~1,47 kg |
| Riz Sarrasin ✦ SG | ~900 g |
| Pain de Mie | 200 g / moule 5 pièces |
| Buns | 150 g |

---

## Déploiement sur GitHub + Vercel

### 1. Créer un repo GitHub

```bash
git init
git add .
git commit -m "init: marius pesées fournil"
git remote add origin https://github.com/TON_USERNAME/marius-pesees.git
git push -u origin main
```

### 2. Déployer sur Vercel

1. Va sur [vercel.com](https://vercel.com) → **Add New Project**
2. Importe le repo GitHub `marius-pesees`
3. Vercel détecte automatiquement un site statique
4. Clique **Deploy** — c'est tout

> **Framework preset** : aucun (Static Site)  
> **Build command** : laisser vide  
> **Output directory** : laisser vide (ou `.`)

L'URL Vercel est partageable directement.

---

## Ajouter ou modifier une recette

Toutes les recettes sont dans `app.js`, dans le tableau `DEFAULT_RECIPES`.

Chaque recette suit ce schéma :

```js
{
  id:   'identifiant-unique',       // slug sans espaces
  name: 'Nom affiché',
  desc: 'Sous-titre · court',
  icon: '🥖',                       // emoji
  glutenFree: false,                // true = badge SG vert
  ingredients: [
    { name: 'Farine T65',  pct: 100  },  // farine base = 100 %
    { name: 'Eau',         pct: 70   },  // % boulanger
    { name: 'Sel',         pct: 1.8  },
  ],
  formats: [
    { label: 'Pièce 350 g', poids: 350 },  // poids en g
  ],
  process: {
    petrissage:   '…',
    pointage:     '…',
    miseEnForme:  '…',   // optionnel
    fermentation: '…',   // optionnel
    appret:       '…',   // optionnel
    cuisson:      '…',
    finition:     '…',
  },
  declinaisons: [
    { name: 'Variante', patePoids: 1050, ajout: '150 g fruits' }
  ]
}
```

> Les liquides contenant **eau**, **bassinage** ou **lait** dans leur nom sont automatiquement affichés en mL / L.

---

## Bouton Reset

Le bouton **↺ Reset** en haut à droite recharge les recettes par défaut depuis `DEFAULT_RECIPES` et efface le `localStorage`. Utile après une mise à jour du code si des utilisateurs avaient d'anciennes données en cache.

---

## Licence

Usage interne MARIUS. Ne pas redistribuer sans accord.
