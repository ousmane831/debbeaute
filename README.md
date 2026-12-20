# DEB BEAUTÉ SPA

Site vitrine professionnel développé avec Next.js, TypeScript et Tailwind CSS.

## Lancement

```bash
npm install
npm run dev
```

Le site est accessible sur `http://localhost:3000`.

## Construction

```bash
npm run build
npm start
```

## Déploiement Netlify

Le fichier `netlify.toml` configure la commande de production (`npm run build`) et Node.js 22. Netlify détecte Next.js et gère automatiquement son adaptateur OpenNext ; ne définissez pas de dossier de publication statique (`publish`) ni de plugin Next.js manuel.

Pour déployer le site :

1. Envoyez le projet sur GitHub, GitLab ou Bitbucket.
2. Dans Netlify, choisissez **Add new project** puis **Import an existing project** et connectez le dépôt.
3. Gardez le répertoire de base à la racine du dépôt. Netlify lira `netlify.toml` et lancera le build à chaque mise à jour.
4. Après le premier déploiement, configurez le domaine personnalisé dans les paramètres du projet Netlify si nécessaire.

## Personnalisation

Les informations de contact, les numéros WhatsApp, le réseau TikTok et les données commerciales sont centralisés dans `src/data/site.ts`.

Les prestations et produits peuvent être modifiés dans les tableaux `categories` et `products`. Aucun tarif n'est affiché tant qu'il n'a pas été fourni.

Les photographies actuelles sont temporaires. Remplacez-les par le logo, les affiches et les photographies réelles de l'institut dès qu'ils sont disponibles.

Les URLs principales sont dans `src/data/site.ts` et `src/app/globals.css`.

Le numéro principal WhatsApp est `+221 77 746 97 39`; le numéro secondaire est `+221 77 637 30 45`.
