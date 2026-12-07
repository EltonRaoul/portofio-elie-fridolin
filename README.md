# Portfolio — Fridolin Élie Ndjock

Site React (Vite + Tailwind) issu du modèle Manus, avec bouton **FR / EN** et version **GitHub Pages**.

## Commandes
- `pnpm install` : installe les dépendances (une seule fois).
- `pnpm dev:static` : aperçu local sur http://localhost:3000
- `pnpm build:github` : construit le site pour GitHub Pages dans `dist/github`
  (copiez le **contenu** de ce dossier à la racine du dépôt GitHub, y compris le fichier caché `.nojekyll`).
- `pnpm check` : vérifie le code TypeScript.

## Où modifier quoi
- Textes de l'accueil : `client/src/pages/Home.tsx`
- Page « Projets » : `client/src/pages/Projects.tsx` ; fiche d'un projet : `client/src/pages/ProjectDetail.tsx`
- En-tête, pied de page : `client/src/components/PortfolioChrome.tsx`
- Dossiers et photos : `client/src/data/portfolioCollections.ts` (images dans `client/public/portfolio/`)
- Traductions anglaises : chaque texte s'écrit `t("Texte français", "English text")` ;
  les titres/descriptions anglais des dossiers sont dans `client/src/i18n.tsx`.
- Styles : `client/src/index.css` et `client/src/reference-fidelity.css`

Le choix de langue est mémorisé dans le navigateur. Les chemins d'images passent par `withBase()`
(`client/src/lib/base.ts`) pour que le site fonctionne aussi dans un sous-dossier `nom.github.io/depot/`.
