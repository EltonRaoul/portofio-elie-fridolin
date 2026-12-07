# Plan — Portfolio NDJOCK Fridolin Elie

## Objectif et périmètre
Faire évoluer le portfolio React/TypeScript/Vite existant pour suivre au plus près le prototype Figma fourni : fond blanc, composition éditoriale aérée, titres très lisibles, accents cobalt et portrait noir et blanc sur fond bleu. Conserver les 86 images, leur classement dans les neuf dossiers d’origine et la cohérence avec chaque projet. L’accueil met en avant SOSAN, IAC et JABDEA, en identifiant JABDEA comme projet académique. Le fil conducteur éditorial est : « J’intègre l’IA et les outils numériques pour mieux planifier, structurer, concevoir et mettre en œuvre les actions de communication. »

## Implémentation
- Site public statique, sans base de données ni connexion, dans le projet WebDev React + TypeScript + Vite existant.
- `client/src/pages/Home.tsx` : accueil inspiré de Figma, portrait principal et photo complémentaire dans À propos, axe IA/outils numériques, six services sans « Organisation de projets », parcours documenté dont Intelligence Artificielle Cameroun, sélection SOSAN/IAC/JABDEA, avis discrets et collage événementiel.
- `client/src/pages/Projects.tsx` : index `/projets` présentant les neuf dossiers, leur compte d’images, des couvertures rotatives et le badge académique JABDEA.
- `client/src/pages/ProjectDetail.tsx` : route `/projets/:slug`, fiche par dossier, couverture rotative, galerie complète et lightbox parcourable au clavier et au toucher. La collection événementielle conserve les sous-dossiers « Conférence de presse IA », « Atelier de formation AGEYCA » et « Atelier UniGov ».
- `client/src/data/portfolioCollections.ts` : catalogue des 9 collections et 86 photos, noms de dossiers source, légendes, proportions et chemins publics. Ajouter « Branding — » aux noms de projets concernés, sauf « social media ».
- `client/public/portfolio/<slug>/` : copies optimisées en WebP, sans remplacement ni rognage, classées par dossier source.
- `client/src/components/PortfolioChrome.tsx` : navigation, pied de page, repères éditoriaux, révélations au défilement et métadonnées de page.
- `client/src/index.css` et `client/src/reference-fidelity.css` : couche visuelle Figma responsive, cadrages, collage, transitions d’images et styles compacts des avis. Toute animation respecte `prefers-reduced-motion`.
- `client/public/manus-routes.json` : routes `/`, `/projets` et `/projets/:slug`, synchronisées avec le routeur. `client/index.html` conserve ses métadonnées initiales françaises.
- CV fourni conservé sous `client/public/cv-fridolin-ndjock.pdf`. Aucun service dynamique n’est requis.

## Dossiers et contenu éditorial
Les 86 photos sont réparties ainsi : `social media` (16), `Rise & Connect` (12), `Sosan` (9), `Avis` (3), `projet IAC` (10), `JABDEA` (10), `photo` (1), `social media JVE` (2) et `Événement organisé` (23, avec ses trois sous-dossiers). Les noms visibles ajoutent « Branding — » aux projets concernés, à l’exception des dossiers « social media » ; les noms de dossiers source restent inchangés. JABDEA est explicitement signalé comme projet académique.

Les services présentés sont : communication interne, marketing digital, conception de sites web, outils d’intelligence artificielle, design graphique et communication événementielle. L’expérience « Chargé de communication · Intelligence Artificielle Cameroun » est ajoutée sans inventer sa période, non précisée dans les informations fournies. Les avis restent des propositions rédactionnelles courtes, à valider ; l’attribution individuelle du portrait WhatsApp n’est pas confirmée.

## Direction artistique
- **Mouvement** : portfolio éditorial minimaliste, selon le prototype Figma fourni, toile blanche, repères monospace et bleu cobalt.
- **Principes** : hiérarchie typographique immédiate ; grands titres noirs et bleus ; photos documentaires cadrées proprement ; navigation par dossiers ; animations discrètes et utiles.
- **Couleur** : blanc dominant pour la clarté, noir doux pour les titres, cobalt pour les actions et le nom, jaune pâle pour les repères numérotés.
- **Mise en page** : hero asymétrique à deux colonnes, portrait sur bloc cobalt, bande d’expertises, projets présentés par collections, avis discrets puis collage des trois événements.
- **Signatures** : wordmark « N. / NDJOCK » ; étiquettes numérotées bleu/jaune ; grandes images avec légendes sobres.
- **Interactions** : navigation responsive ; ouverture de chaque dossier ; lightbox avec commandes précédent/suivant, Échap, touches fléchées, boutons tactiles et focus visible ; commandes manuelles des avis.
- **Animation** : révélations au défilement, bande d’expertises, avis rotatifs, couvertures animées sur l’accueil, l’index et les fiches, défilement des photos événementielles et zoom au survol ; respecter `prefers-reduced-motion`.
- **Typographie** : sans sérif contemporaine et titres affirmés ; mono discrète pour les repères ; accent cobalt, sans dépendance à une police distante.
- **Essence de marque** : communicant créatif et rigoureux qui intègre l’IA et les outils numériques pour planifier, structurer, concevoir et mettre en œuvre les actions de communication ; personnalité : rigoureuse, curieuse, accessible.
- **Voix** : directe, professionnelle, humaine, sans promesse de résultat inventée. Exemples : « Des idées plus visibles. » et « Ouvrir un dossier, découvrir tout le projet. »
- **Wordmark** : « N. » bleu suivi de « NDJOCK » en noir, selon le prototype.
- **Couleur signature** : bleu cobalt, avec jaune pâle réservé aux repères.

## Informations éditoriales conservées
- Formation ESSTIC : Licence en Communication des organisations (2022–2025), et certification Marketing Digital HubSpot.
- Expériences documentées : Intelligence Artificielle Cameroun (période non précisée), SOSAN (janvier 2026–présent), JVE Cameroun (juin 2025–présent), stage Ascèse (juin–août 2024) ; ne pas inventer de dates, résultats ou responsabilités.
- Six expertises et outils fournis dans le dossier, sans revendiquer un niveau non documenté ; retirer « Organisation de projets » des services.
- Contact : +237 690 29 76 69 et `eliefridolin@mail.com` ; liens WhatsApp et e-mail. CV téléchargeable.
- Avis : textes proposés et courts à valider, non présentés comme citations authentifiées ; attribution du portrait WhatsApp à confirmer.

## Structure de projet
- `client/src/App.tsx` : routeur accueil/index/fiches et fallback 404.
- `client/src/pages/` : pages de l’accueil, de l’index des albums et du détail.
- `client/src/data/` : catalogue statique des collections.
- `client/src/components/PortfolioChrome.tsx` : navigation, métadonnées et animation d’apparition réutilisées.
- `client/public/portfolio/` : médias livrés, répartis par dossiers source.
- `plan.md` et `TODO.md` : décisions et critères d’acceptation/progression.
