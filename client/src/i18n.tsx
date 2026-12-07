import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { PortfolioCollection, PortfolioPhoto } from "@/data/portfolioCollections";

export type Lang = "fr" | "en";
export type Localized = { fr: string; en: string };

const STORAGE_KEY = "portfolio-lang";

const LanguageContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({ lang: "fr", setLang: () => {} });

function readStoredLang(): Lang {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "fr";
  } catch {
    return "fr";
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (typeof window === "undefined" ? "fr" : readStoredLang()));
  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* stockage indisponible */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

/**
 * t("Texte français", "English text") renvoie la version de la langue active.
 * tr({ fr, en }) fait de même pour les données traduites.
 */
export function useI18n() {
  const { lang, setLang } = useContext(LanguageContext);
  const t = useCallback((fr: string, en: string) => (lang === "en" ? en : fr), [lang]);
  const tr = useCallback((value: Localized) => value[lang], [lang]);
  return { lang, setLang, t, tr };
}

export function LanguageSwitch() {
  const { lang, setLang } = useI18n();
  return (
    <div className="lang-switch" role="group" aria-label={lang === "en" ? "Choose language" : "Choisir la langue"}>
      <button type="button" lang="fr" aria-pressed={lang === "fr"} onClick={() => setLang("fr")} title="Français">FR</button>
      <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} title="English">EN</button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Traductions des dossiers du portfolio
// ---------------------------------------------------------------------------

const collectionText: Record<string, { title: string; description: string }> = {
  "social-media": { title: "social media", description: "The “social media” folder gathers the visuals provided under this title. Browse every piece in this series." },
  "rise-and-connect": { title: "Branding — Rise & Connect", description: "Branding — work filed in the “Rise & Connect” source folder, shown in its original order." },
  sosan: { title: "Branding — SOSAN", description: "Branding materials from the SOSAN folder, presented together in their original series." },
  avis: { title: "Testimonials", description: "This folder holds three portraits linked to the Testimonials section of the brief. No proposed testimonial is published without approval." },
  "projet-iac": { title: "Branding — IAC", description: "Materials from the “projet IAC” source folder, grouped without attributing any role beyond the documented information." },
  jabdea: { title: "Branding — JABDEA", description: "JABDEA academic branding project: materials, variations and mock-ups from the source folder." },
  photo: { title: "photo", description: "The professional portrait provided in the “photo” folder. This image is also used in the portfolio introduction." },
  "social-media-jve": { title: "Social media JVE", description: "Communication visuals filed in the “social media jve” source folder, shown in their original order." },
  "evenement-organise": { title: "Organized events", description: "Photos from the Organized events folder, grouped by subfolder: AI press conference, AGEYCA training workshop and UniGov workshop." },
};

// Remplacements appliqués aux libellés et textes alternatifs des photos.
const phraseReplacements: [string, string][] = [
  ["Conférence de presse IA", "AI press conference"],
  ["Atelier de formation AGEYCA", "AGEYCA training workshop"],
  ["Atelier UniGov", "UniGov workshop"],
  ["Événement organisé", "Organized events"],
  [" du dossier ", " from the folder "],
  ["Visuel ", "Visual "],
];

export function translatePhrase(text: string, lang: Lang): string {
  if (lang === "fr") return text;
  return phraseReplacements.reduce((value, [fr, en]) => value.split(fr).join(en), text);
}

export function collectionTitle(collection: PortfolioCollection, lang: Lang): string {
  return lang === "en" ? collectionText[collection.slug]?.title ?? collection.title : collection.title;
}

export function collectionDescription(collection: PortfolioCollection, lang: Lang): string {
  return lang === "en" ? collectionText[collection.slug]?.description ?? collection.description : collection.description;
}

export function collectionKind(collection: PortfolioCollection, lang: Lang, fallback: Localized = { fr: "DOSSIER D’ORIGINE", en: "ORIGINAL FOLDER" }): string {
  if (collection.academic) return lang === "en" ? "ACADEMIC PROJECT" : "PROJET ACADÉMIQUE";
  if (collection.title.startsWith("Branding")) return "BRANDING";
  return fallback[lang];
}

export function photoAlt(photo: PortfolioPhoto, lang: Lang): string {
  return translatePhrase(photo.alt, lang);
}

export function photoLabel(photo: PortfolioPhoto, lang: Lang): string {
  return translatePhrase(photo.label, lang);
}
