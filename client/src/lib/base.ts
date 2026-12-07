// Chemin de base du site. Sur GitHub Pages (https://nom.github.io/depot/), le
// script de index.html le détecte et le place dans window.__BASE__ (ex. "/depot").
// En développement ou à la racine d'un domaine, il vaut "".
declare global {
  interface Window { __BASE__?: string }
}

export const BASE: string = typeof window !== "undefined" ? (window.__BASE__ ?? "").replace(/\/$/, "") : "";

/** Préfixe un chemin absolu du site ("/portfolio/...", "/#contact") avec le chemin de base. */
export function withBase(path: string): string {
  return path.startsWith("/") ? `${BASE}${path}` : path;
}

export {};
