import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { AnimatedImage } from "@/components/AnimatedTransitions";
import { Reveal, SectionLabel, SiteFooter, SiteHeader, usePageMeta } from "@/components/PortfolioChrome";
import { projectCollections } from "@/data/portfolioCollections";
import { collectionDescription, collectionKind, collectionTitle, photoAlt, useI18n } from "@/i18n";
import { withBase } from "@/lib/base";

const photoCount = projectCollections.reduce((total, collection) => total + collection.photos.length, 0);

export default function Projects() {
  const { lang, t } = useI18n();
  const [activeCoverFrame, setActiveCoverFrame] = useState(0);
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const syncMotionPreference = () => {
      if (timer !== undefined) window.clearInterval(timer);
      if (!motionPreference.matches) timer = window.setInterval(() => setActiveCoverFrame((frame) => frame + 1), 4800);
    };
    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);
    return () => {
      if (timer !== undefined) window.clearInterval(timer);
      motionPreference.removeEventListener("change", syncMotionPreference);
    };
  }, []);
  usePageMeta(
    t("Projets & dossiers — NDJOCK Fridolin Elie", "Projects & folders — NDJOCK Fridolin Elie"),
    t("Explorez les dossiers de créations et de photographies du portfolio de Fridolin Élie Ndjock.", "Explore the creative and photography folders in Fridolin Élie Ndjock’s portfolio."),
  );

  return (
    <div className="portfolio-shell archive-page" id="top">
      <a className="skip-link" href="#contenu">{t("Aller au contenu", "Skip to content")}</a>
      <SiteHeader />
      <main id="contenu">
        <section className="archive-hero section-wrap">
          <Reveal className="archive-hero-main">
            <Link className="back-link" href="/"><ArrowLeft size={15} /> {t("Accueil", "Home")}</Link>
            <SectionLabel number="04">{t("Index des collections", "Collection index")}</SectionLabel>
            <p className="archive-kicker">{t("DOSSIERS ORIGINAUX · VISUELS ET PHOTOGRAPHIES", "ORIGINAL FOLDERS · VISUALS AND PHOTOGRAPHS")}</p>
            <h1>{t("Chaque projet", "Every project")}<br />{t("a son ", "has its ")}<em>{t("propre espace.", "own space.")}</em></h1>
            <p className="archive-lead">{t("J’ai gardé les dossiers tels qu’ils figuraient dans l’archive. Choisissez une série pour parcourir l’ensemble de ses images, sans mélanger les univers.", "I kept the folders exactly as they were in the archive. Choose a series to browse all of its images, without mixing projects.")}</p>
          </Reveal>
          <Reveal className="archive-stat" delay={120}>
            <div className="stat-circle"><span>ARCHIVE</span><strong>{photoCount}</strong><span>IMAGES</span></div>
            <p><b>{projectCollections.length} {t("dossiers", "folders")}</b><br />{t("une collection à la fois", "one collection at a time")}</p>
            <ArrowDownRight className="stat-arrow" size={24} />
          </Reveal>
        </section>

        <section className="collection-index section-wrap" aria-label={t("Les dossiers du portfolio", "Portfolio folders")}>
          <Reveal className="collection-index-top"><span>Collections · {String(projectCollections.length).padStart(2, "0")}</span><span>{photoCount} {t("photographies et visuels", "photographs and visuals")}</span></Reveal>
          <div className="collection-grid">
            {projectCollections.map((collection, index) => {
              const cover = collection.photos[(activeCoverFrame + index) % collection.photos.length];
              return (
                <Reveal className={`collection-card collection-card-${(index % 4) + 1}`} key={collection.slug} delay={Math.min((index % 3) * 90 + Math.floor(index / 3) * 35, 260)}>
                  <Link href={`/projets/${collection.slug}`} className="collection-card-link" aria-label={t(`Ouvrir le dossier ${collectionTitle(collection, lang)} : ${collection.photos.length} images`, `Open the ${collectionTitle(collection, lang)} folder: ${collection.photos.length} images`)}>
                    <div className="collection-cover">
                      <AnimatedImage src={cover.src} alt={photoAlt(cover, lang)} loading="lazy" width={cover.width} height={cover.height} frameClassName="collection-photo-frame" imageClassName="collection-photo" />
                      <span className="collection-index-number">{String(index + 1).padStart(2, "0")}</span>
                      <span className="collection-open" aria-hidden="true"><ArrowUpRight size={19} /></span>
                    </div>
                    <div className="collection-card-details">
                      <div><span className="collection-source">{collectionKind(collection, lang)}</span><h2>{collectionTitle(collection, lang)}</h2></div>
                      <span className="collection-count">{String(collection.photos.length).padStart(2, "0")} <small>images</small></span>
                    </div>
                    <p className="collection-description">{collectionDescription(collection, lang)}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Reveal><p className="archive-footnote">{t("Les images sont présentées dans leur dossier d’origine ; leurs intitulés de fichier ou sous-dossiers sont conservés comme repères. Les photos seules ne constituent pas une attribution de rôle ou de responsabilité.", "Images are shown in their original folder; file names and subfolders are kept as reference points. The photos alone do not attribute any role or responsibility.")}</p></Reveal>
        </section>

        <section className="archive-cta section-wrap">
          <Reveal><p>{t("Un projet à structurer ou à valoriser ?", "A project to structure or promote?")}</p></Reveal>
          <Reveal delay={70}><a href={withBase("/#contact")} className="text-link">{t("Parlons-en", "Let’s talk")} <ArrowUpRight size={16} /></a></Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
