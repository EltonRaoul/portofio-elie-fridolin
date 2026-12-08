# Portfolio — Fridolin Élie Ndjock

Site **100 % statique** React 19 + Vite 7 + TypeScript + Tailwind CSS 4, avec bouton **FR / EN**.
Aucun serveur, aucune base de données : le code est sur GitHub, l'hébergement se fait sur **Vercel**.

## Commandes
- `pnpm install` : installe les dépendances (une seule fois).
- `pnpm dev` : aperçu de développement sur http://localhost:3000
- `pnpm build` : compile le site dans `dist/`
- `pnpm preview` : sert `dist/` sur http://localhost:4173 (**c'est ainsi qu'il faut tester le site compilé**)
- `pnpm check` : vérifie le code TypeScript.
- `pnpm build:github` (facultatif) : version GitHub Pages dans `dist-github/`.

> ⚠️ N'ouvrez pas `index.html` par double-clic (adresse `file://...`) : le navigateur bloque alors
> les scripts JavaScript modernes et seuls les textes de secours s'affichent. Le site doit toujours
> être servi par un serveur (`pnpm preview`, Vercel, GitHub Pages).

## Déploiement sur Vercel (automatique depuis GitHub)
1. Poussez ce dossier (sans `node_modules` ni `dist`) dans votre dépôt GitHub.
2. Sur vercel.com → **Add New… → Project** → importez le dépôt.
3. Vercel lit `vercel.json` : framework Vite, commande `pnpm build`, dossier de sortie `dist`.
   Ne changez rien et cliquez sur **Deploy**.
4. Chaque `git push` sur la branche principale redéploie automatiquement le site.

`vercel.json` redirige toutes les URL (`/projets`, `/projets/:slug`) vers `index.html`,
pour que les liens directs et le rafraîchissement de page fonctionnent.

## Où modifier quoi
- Textes de l'accueil : `client/src/pages/Home.tsx`
- Page « Projets » : `client/src/pages/Projects.tsx` ; fiche d'un projet : `client/src/pages/ProjectDetail.tsx`
- En-tête, pied de page : `client/src/components/PortfolioChrome.tsx`
- Dossiers et photos : `client/src/data/portfolioCollections.ts` (images dans `client/public/portfolio/`)
- Traductions anglaises : chaque texte s'écrit `t("Texte français", "English text")` ;
  les titres/descriptions anglais des dossiers sont dans `client/src/i18n.tsx`.
- Styles : `client/src/index.css` et `client/src/reference-fidelity.css`

Les chemins d'images passent par `withBase()` (`client/src/lib/base.ts`) pour que le site
fonctionne aussi dans un sous-dossier `nom.github.io/depot/`.
