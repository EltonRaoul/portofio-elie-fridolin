import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

// Configuration statique : `vite build` produit le site complet dans ./dist
// (dossier attendu par défaut par Vercel pour un projet Vite).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
    },
  },
  // Chemins absolus ("/assets/...") : nécessaires pour que les URL profondes
  // (/projets/:slug) chargent correctement leurs fichiers sur Vercel.
  // Pour GitHub Pages (sous-dossier), voir scripts/build-github-pages.mjs.
  base: "/",
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  publicDir: path.resolve(import.meta.dirname, "client", "public"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
  },
  server: {
    host: true,
    port: 3000,
  },
  preview: {
    port: 4173,
  },
});
