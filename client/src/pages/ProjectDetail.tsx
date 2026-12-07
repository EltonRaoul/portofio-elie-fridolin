import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { Link, useRoute } from "wouter";
import { AnimatedImage } from "@/components/AnimatedTransitions";
import { Reveal, SectionLabel, SiteFooter, SiteHeader, usePageMeta } from "@/components/PortfolioChrome";
import { portfolioCollections, projectCollections, type PortfolioPhoto } from "@/data/portfolioCollections";
import { collectionDescription, collectionKind, collectionTitle, photoAlt, photoLabel, translatePhrase, useI18n } from "@/i18n";
import { withBase } from "@/lib/base";

export default function ProjectDetail() {
  const [, params] = useRoute("/projets/:slug");
  const collection = portfolioCollections.find((item) => item.slug === params?.slug);
  const { lang, t } = useI18n();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [coverIndex, setCoverIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const isOpen = activeIndex !== null;
  const name = collection ? collectionTitle(collection, lang) : "";
  const title = collection ? t(`${name} — Dossier complet | NDJOCK Fridolin Elie`, `${name} — Full folder | NDJOCK Fridolin Elie`) : t("Dossier introuvable — NDJOCK Fridolin Elie", "Folder not found — NDJOCK Fridolin Elie");
  const description = collection ? collectionDescription(collection, lang) : t("Ce dossier n’existe pas dans le portfolio de Fridolin Élie Ndjock.", "This folder does not exist in Fridolin Élie Ndjock’s portfolio.");

  usePageMeta(title, description);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [params?.slug]);

  useEffect(() => {
    if (!collection || collection.photos.length < 2) return;
    setCoverIndex(0);
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const syncMotionPreference = () => {
      if (timer !== undefined) window.clearInterval(timer);
      if (!motionPreference.matches) timer = window.setInterval(() => setCoverIndex((index) => (index + 1) % collection.photos.length), 4200);
    };
    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);
    return () => {
      if (timer !== undefined) window.clearInterval(timer);
      motionPreference.removeEventListener("change", syncMotionPreference);
    };
  }, [collection]);

  useEffect(() => {
    if (!isOpen || !collection) return;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    document.body.classList.add("lightbox-open");
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((current) => current === null ? 0 : (current + 1) % collection.photos.length);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((current) => current === null ? 0 : (current - 1 + collection.photos.length) % collection.photos.length);
        return;
      }
      if (event.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>(".lightbox");
        const focusable = dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
        if (!dialog || !focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.classList.remove("lightbox-open");
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    };
  }, [isOpen, collection]);

  if (!collection) {
    return (
      <div className="portfolio-shell archive-page" id="top">
        <SiteHeader />
        <main className="not-found-page section-wrap">
          <SectionLabel number="404">{t("Dossier manquant", "Missing folder")}</SectionLabel>
          <h1>{t("Ce dossier n’a pas été retrouvé.", "This folder could not be found.")}</h1>
          <Link className="button button-primary" href="/projets"><ArrowLeft size={16} /> {t("Revenir aux dossiers", "Back to folders")}</Link>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const groups = collection.photos.reduce<{ title: string; photos: PortfolioPhoto[] }[]>((acc, photo) => {
    const groupTitle = photo.subfolder || name;
    let group = acc.find((item) => item.title === groupTitle);
    if (!group) {
      group = { title: groupTitle, photos: [] };
      acc.push(group);
    }
    group.photos.push(photo);
    return acc;
  }, []);
  const activePhoto = activeIndex === null ? null : collection.photos[activeIndex];
  const coverPhoto = collection.photos[coverIndex % collection.photos.length];

  function moveImage(direction: number) {
    setActiveIndex((current) => current === null ? 0 : (current + direction + collection!.photos.length) % collection!.photos.length);
  }

  return (
    <div className="portfolio-shell detail-page" id="top">
      <a className="skip-link" href="#contenu">{t("Aller au contenu", "Skip to content")}</a>
      <SiteHeader />
      <main id="contenu">
        <section className="detail-hero section-wrap">
          <Reveal className="detail-copy">
            <Link className="back-link" href="/projets"><ArrowLeft size={15} /> {t("Tous les dossiers", "All folders")}</Link>
            <SectionLabel number={t("DOSSIER", "FOLDER")}>{projectCollections.some((item) => item.slug === collection.slug) ? `${String(projectCollections.findIndex((item) => item.slug === collection.slug) + 1).padStart(2, "0")} / ${String(projectCollections.length).padStart(2, "0")}` : "Archive"}</SectionLabel>
            <p className="archive-kicker">{collectionKind(collection, lang, { fr: "COLLECTION", en: "COLLECTION" })} · {collection.photos.length} IMAGES</p>
            <h1>{name}<span className="detail-period">.</span></h1>
            <p className="detail-lead">{collectionDescription(collection, lang)}</p>
            <p className="detail-file-path">{t("Dossier source :", "Source folder:")} <span>{collection.folder}</span></p>
          </Reveal>
          <Reveal className="detail-cover" delay={100}>
            <button type="button" onClick={() => setActiveIndex(coverIndex)} aria-label={t(`Agrandir la couverture du dossier ${name}`, `Enlarge the ${name} folder cover`)}>
              <AnimatedImage src={coverPhoto.src} alt={photoAlt(coverPhoto, lang)} fetchPriority="high" width={coverPhoto.width} height={coverPhoto.height} frameClassName="detail-photo-frame" imageClassName="detail-photo" />
              <span className="cover-zoom">{t("Ouvrir les images", "Open images")} <ArrowUpRight size={16} /></span>
            </button>
            <span className="detail-cover-caption">{String(coverIndex + 1).padStart(2, "0")} / {String(collection.photos.length).padStart(2, "0")}</span>
          </Reveal>
        </section>

        {collection.slug === "avis" && (
          <section className="section-wrap review-context"><Reveal><p>{t("Ce dossier contient des portraits, pas des citations. Les propositions de témoignages du document source ne sont pas publiées comme paroles authentiques sans validation de leurs auteurs.", "This folder contains portraits, not quotes. The proposed testimonials from the source document are not published as genuine statements without their authors’ approval.")}</p></Reveal></section>
        )}

        <section className="album-section section-wrap" aria-label={t(`Toutes les images du dossier ${name}`, `All images in the ${name} folder`)}>
          <Reveal className="album-section-heading">
            <div><span className="archive-kicker">{t("ARCHIVE COMPLÈTE", "FULL ARCHIVE")} · {String(collection.photos.length).padStart(2, "0")} IMAGES</span><h2>{t("Le dossier, en ", "The folder, in ")}<em>images.</em></h2></div>
            <p>{t("Sélectionnez une image pour l’agrandir. Utilisez les flèches du clavier ou les commandes à l’écran pour parcourir la série.", "Select an image to enlarge it. Use the keyboard arrows or the on-screen controls to browse the series.")}</p>
          </Reveal>
          {groups.map((group, groupIndex) => (
            <div className="album-group" key={group.title}>
              {collection.photos.some((photo) => photo.subfolder) && (
                <Reveal className="album-group-heading" delay={(groupIndex % 3) * 65}><span>{String(groupIndex + 1).padStart(2, "0")}</span><h3>{translatePhrase(group.title, lang)}</h3><span className="album-group-count">{group.photos.length} {group.photos.length === 1 ? "image" : "images"}</span></Reveal>
              )}
              <div className="album-grid">
                {group.photos.map((photo, localIndex) => {
                  const globalIndex = collection.photos.indexOf(photo);
                  return (
                    <Reveal className={`album-photo album-photo-${(globalIndex % 6) + 1}`} key={photo.src} delay={(localIndex % 4) * 35}>
                      <button className="album-photo-button" type="button" onClick={() => setActiveIndex(globalIndex)} aria-label={t(`Agrandir ${photo.label}, image ${globalIndex + 1} sur ${collection.photos.length}`, `Enlarge ${photoLabel(photo, lang)}, image ${globalIndex + 1} of ${collection.photos.length}`)}>
                        <img src={photo.src} alt={photoAlt(photo, lang)} loading="lazy" width={photo.width} height={photo.height} />
                        <span className="album-photo-open" aria-hidden="true"><ArrowUpRight size={17} /></span>
                      </button>
                      <div className="album-photo-caption"><span>{String(globalIndex + 1).padStart(2, "0")}</span><span>{photoLabel(photo, lang)}</span></div>
                      <span className="album-photo-source">{photo.source}</span>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ))}
          <Reveal><p className="album-note">{t("Les photos sont reprises de l’archive fournie, recadrées uniquement par l’affichage des vignettes. Ouvrez une image pour la voir dans ses proportions conservées.", "Photos come from the provided archive and are cropped only in the thumbnails. Open an image to see it in its original proportions.")}</p></Reveal>
        </section>

        <section className="detail-navigation section-wrap">
          {(() => {
            const index = projectCollections.findIndex((item) => item.slug === collection!.slug);
            const previous = projectCollections[index <= 0 ? projectCollections.length - 1 : index - 1];
            const next = projectCollections[(index + 1) % projectCollections.length];
            return <>
              <Reveal className="detail-nav-reveal"><Link className="detail-nav-card" href={`/projets/${previous.slug}`}><span><ArrowLeft size={16} /> {t("DOSSIER PRÉCÉDENT", "PREVIOUS FOLDER")}</span><strong>{collectionTitle(previous, lang)}</strong><small>{previous.photos.length} images</small></Link></Reveal>
              <Reveal className="detail-nav-reveal" delay={80}><Link className="detail-nav-card detail-nav-next" href={`/projets/${next.slug}`}><span>{t("DOSSIER SUIVANT", "NEXT FOLDER")} <ArrowRight size={16} /></span><strong>{collectionTitle(next, lang)}</strong><small>{next.photos.length} images</small></Link></Reveal>
            </>;
          })()}
        </section>
        <div className="detail-back-bottom section-wrap"><Reveal><Link href="/projets">{t("Revenir à l’index des dossiers", "Back to the folder index")} <ArrowUpRight size={15} /></Link></Reveal><Reveal delay={75}><a href={withBase("/#contact")}>{t("Parler de votre projet", "Discuss your project")} <ArrowUpRight size={15} /></a></Reveal></div>
      </main>
      <SiteFooter />

      {activePhoto && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={t(`${name} — ${activeIndex! + 1} sur ${collection.photos.length}`, `${name} — ${activeIndex! + 1} of ${collection.photos.length}`)} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}>
          <button ref={closeButtonRef} className="lightbox-close" type="button" aria-label={t("Fermer l’aperçu", "Close preview")} onClick={() => setActiveIndex(null)}><X size={22} /></button>
          <button className="lightbox-control lightbox-prev" type="button" aria-label={t("Image précédente", "Previous image")} onClick={() => moveImage(-1)}><ArrowLeft size={20} /></button>
          <figure className="lightbox-figure">
            <img src={activePhoto.src} alt={photoAlt(activePhoto, lang)} width={activePhoto.width} height={activePhoto.height} />
            <figcaption><strong>{photoLabel(activePhoto, lang)}</strong><span>{String(activeIndex! + 1).padStart(2, "0")} / {String(collection.photos.length).padStart(2, "0")} · {translatePhrase(activePhoto.subfolder || name, lang)}</span></figcaption>
          </figure>
          <button className="lightbox-control lightbox-next" type="button" aria-label={t("Image suivante", "Next image")} onClick={() => moveImage(1)}><ArrowRight size={20} /></button>
        </div>
      )}
    </div>
  );
}
