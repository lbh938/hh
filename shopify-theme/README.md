# HH — Thème Shopify (starter)

Thème Liquid minimal et fonctionnel pour la boutique **Ma boutique**
(`rsan0i-pi.myshopify.com`), prêt pour le développement local avec le
Shopify CLI (`shopify theme dev`).

## Contenu

```
shopify-theme/
├── assets/          # CSS + JS (base.css, global.js)
├── config/          # settings_schema.json, settings_data.json
├── layout/          # theme.liquid
├── locales/         # en.default.json
├── sections/        # header, footer, hero, featured-collection, main-*
├── snippets/        # price, product-card
└── templates/       # index.json, product.json, collection.json, page.json, cart.liquid, 404.liquid
```

## Prérequis (sur TA machine, pas dans le cloud)

1. **Node.js 18+** : https://nodejs.org
2. **Shopify CLI** :
   ```bash
   npm install -g @shopify/cli@latest
   ```
   Vérifie : `shopify version`

> ⚠️ Le serveur de dev Shopify (`shopify theme dev`) nécessite une
> authentification via navigateur et sert un aperçu sur `localhost:9292`.
> Il doit donc tourner **en local sur ta machine**, pas dans l'environnement
> cloud de Claude (réseau restreint, pas de navigateur).

## Lancer le développement local

Depuis le dossier `shopify-theme/` :

```bash
cd shopify-theme

# Connexion + serveur de dev avec aperçu live (hot reload)
shopify theme dev --store rsan0i-pi.myshopify.com
```

La première fois, le CLI ouvre ton navigateur pour t'authentifier sur la
boutique. Ensuite l'aperçu est dispo sur http://127.0.0.1:9292 et se
recharge à chaque modification de fichier.

## Autres commandes utiles

```bash
# Vérifier la qualité du thème (linter)
shopify theme check

# Pousser le thème comme thème de DEV (non publié)
shopify theme push --unpublished --store rsan0i-pi.myshopify.com

# Récupérer le thème live de la boutique
shopify theme pull --store rsan0i-pi.myshopify.com

# Lister les thèmes de la boutique
shopify theme list --store rsan0i-pi.myshopify.com
```

## Personnalisation

- **Couleurs / typo / largeur** : `config/settings_schema.json`
  (modifiables aussi dans l'éditeur de thème Shopify).
- **Page d'accueil** : `templates/index.json` (ordre et réglages des sections).
- **Sections** : un fichier `.liquid` par section dans `sections/`, chacune
  avec son bloc `{% schema %}`.
