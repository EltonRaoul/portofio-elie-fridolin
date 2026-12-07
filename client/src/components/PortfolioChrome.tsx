import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link } from "wouter";
import { LanguageSwitch, useI18n } from "@/i18n";
import { withBase } from "@/lib/base";

export function Brand() {
  const { t } = useI18n();
  return (
    <Link className="brand" href="/" aria-label={t("NDJOCK Fridolin Elie — accueil", "NDJOCK Fridolin Elie — home")}>
      <span className="brand-symbol" aria-hidden="true">N.</span>
      <span className="brand-wordmark"><b>NDJOCK</b></span>
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const { t } = useI18n();
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label={t("Navigation principale", "Main navigation")}>
          <Link href="/projets" onClick={closeMenu}>{t("Projets", "Projects")}</Link>
          <a href={withBase("/#services")} onClick={closeMenu}>{t("Compétences", "Skills")}</a>
          <a href={withBase("/#parcours")} onClick={closeMenu}>{t("Parcours", "Experience")}</a>
        </nav>
        <div className="header-actions">
          <LanguageSwitch />
          <a className="header-cta" href={withBase("/#contact")} onClick={closeMenu}>Contact <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? t("Fermer le menu", "Close menu") : t("Ouvrir le menu", "Open menu")} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="site-footer">
      <Reveal className="footer-topline"><span>NDJOCK FRIDOLIN ELIE</span><span>{t("COMMUNICATION · DIGITAL · CRÉATIVITÉ", "COMMUNICATION · DIGITAL · CREATIVITY")}</span></Reveal>
      <Reveal className="footer-main">
        <Brand />
        <p>{t("Des idées mieux comprises.", "Ideas better understood.")}<br /><em>{t("Des projets plus visibles.", "Projects more visible.")}</em></p>
        <a className="footer-contact" href="mailto:eliefridolin@mail.com">{t("Écrire un message", "Send a message")} <ArrowUpRight size={16} /></a>
      </Reveal>
      <Reveal className="footer-bottom" delay={80}><span>© {new Date().getFullYear()} NDJOCK Fridolin Elie</span><a href="#top">{t("Retour en haut ↑", "Back to top ↑")}</a></Reveal>
    </footer>
  );
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const direction = Math.round(delay / 35) % 2 === 0 ? "left" : "right";
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      node.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      node.classList.toggle("is-visible", entry.isIntersecting);
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} data-reveal-direction={direction} className={`reveal ${className}`} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>{children}</div>;
}

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
}

export function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span><i /></div>;
}
