// Prépare dist/public (produit par « vite build ») pour GitHub Pages.
// Résultat : dist/github, à déposer tel quel à la racine du dépôt GitHub.
//  - le site fonctionne à https://NOM.github.io/DEPOT/ comme à la racine d'un domaine ;
//  - 404.html permet d'ouvrir directement /projets et /projets/:slug ;
//  - .nojekyll empêche GitHub de retraiter les fichiers.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(root, "dist/public");
const target = path.join(root, "dist/github");

if (!fs.existsSync(path.join(source, "index.html"))) {
  console.error("dist/public/index.html introuvable : lancez d'abord « pnpm build:static ».");
  process.exit(1);
}

fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(source, target, { recursive: true });
// Fichiers propres à l'environnement Manus, inutiles en ligne.
fs.rmSync(path.join(target, "__manus__"), { recursive: true, force: true });
fs.rmSync(path.join(target, "manus-routes.json"), { force: true });
fs.rmSync(path.join(target, ".gitkeep"), { force: true });

let html = fs.readFileSync(path.join(target, "index.html"), "utf8");

const moduleScripts = [...html.matchAll(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>\s*/g)];
const stylesheets = [...html.matchAll(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>\s*/g)];
const preloads = [...html.matchAll(/<link rel="modulepreload"[^>]*href="([^"]+)"[^>]*>\s*/g)];
if (!moduleScripts.length || !stylesheets.length) {
  console.error("Balises Vite non trouvées dans index.html.");
  process.exit(1);
}
for (const match of [...moduleScripts, ...stylesheets, ...preloads]) html = html.replace(match[0], "");
html = html.replace(/<link rel="icon"[^>]*>\s*/, "");
html = html.replace(/<script src="\/api\/platform\/config\.js"><\/script>\s*/, "");
html = html.replace('href="/cv-fridolin-ndjock.pdf"', 'href="cv-fridolin-ndjock.pdf"');

const files = [
  ["link", { rel: "icon", type: "image/webp", href: "/portfolio/photo/01-img-4862.webp" }],
  ...stylesheets.map((m) => ["link", { rel: "stylesheet", href: m[1] }]),
  ["script", { src: "/api/platform/config.js" }],
  ...moduleScripts.map((m) => ["script", { type: "module", src: m[1] }]),
];
const calls = files
  .map(([tag, attrs]) => {
    const pathAttr = attrs.href ? "href" : "src";
    const rest = Object.entries(attrs).filter(([k]) => k !== pathAttr).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}, `).join("");
    return `        add(${JSON.stringify(tag)}, { ${rest}${JSON.stringify(pathAttr)}: b + ${JSON.stringify(attrs[pathAttr])} });`;
  })
  .join("\n");

const loader = `    <script>
      // Détecte le dossier du site (ex. "/portfolio" sur GitHub Pages) puis charge l'application.
      (function () {
        var p = location.pathname.replace(/\\/index\\.html$/, "/");
        var m = p.match(/^(.*?)(\\/projets(\\/[^\\/]*)?|\\/404)?\\/?$/);
        var b = (m && m[1]) || "";
        window.__BASE__ = b;
        function add(tag, attrs) { var e = document.createElement(tag); for (var k in attrs) e.setAttribute(k, attrs[k]); document.head.appendChild(e); }
${calls}
      })();
    </script>
  </head>`;
html = html.replace("</head>", loader);

fs.writeFileSync(path.join(target, "index.html"), html);
fs.writeFileSync(path.join(target, "404.html"), html);
fs.writeFileSync(path.join(target, ".nojekyll"), "");
fs.writeFileSync(
  path.join(target, "README.md"),
  `# Portfolio — NDJOCK Fridolin Elie

Site déjà construit, prêt pour **GitHub Pages**.

## Mise en ligne
1. Mettez le **contenu** de ce dossier à la **racine** du dépôt (index.html à la racine, pas dans un sous-dossier). N'oubliez pas le fichier caché \`.nojekyll\`.
2. Settings → Pages → Source : « Deploy from a branch » → branche \`main\`, dossier \`/ (root)\` → Save.
3. Attendez 1 à 2 minutes puis ouvrez https://VOTRE-NOM.github.io/NOM-DU-DEPOT/

Pages : accueil, /projets et /projets/:slug ; bouton FR / EN.
`,
);
console.log("Version GitHub Pages prête dans dist/github");
