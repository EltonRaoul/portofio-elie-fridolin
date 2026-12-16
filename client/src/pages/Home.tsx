import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Link } from "wouter";
import { AnimatedImage, AnimatedPanel } from "@/components/AnimatedTransitions";
import {
  Reveal,
  SectionLabel,
  SiteFooter,
  SiteHeader,
  usePageMeta,
} from "@/components/PortfolioChrome";
import {
  portfolioCollections,
  projectCollections,
} from "@/data/portfolioCollections";
import { collectionKind, collectionTitle, photoAlt, useI18n } from "@/i18n";
import { withBase } from "@/lib/base";

const whatsappUrl = "https://wa.me/237690297669";
const emailAddress = "eliefridolin@gmail.com";
const cvPath = withBase("/CV_Fridolin_Elie.pdf");
const heroPortraits = [
  {
    src: withBase("/portfolio/photo/01-img-4862.webp"),
    alt: {
      fr: "Portrait studio en couleur de Fridolin Élie Ndjock, assis en chemise grise.",
      en: "Colour studio portrait of Fridolin Élie Ndjock, seated in a grey shirt.",
    },
  },
  {
    src: withBase("/portfolio/evenement-organise/02-ioc21.webp"),
    alt: {
      fr: "Fridolin Élie Ndjock assis en chemise rose, avec son badge et son téléphone lors d’une conférence.",
      en: "Fridolin Élie Ndjock seated in a pink shirt, with his badge and phone at a conference.",
    },
  },
  {
    src: withBase("/portfolio/evenement-organise/10-1796386374116.webp"),
    alt: {
      fr: "Fridolin Élie Ndjock debout derrière le cadre Peace Ambassador.",
      en: "Fridolin Élie Ndjock standing behind the Peace Ambassador frame.",
    },
  },
];
const aboutPortrait = portfolioCollections
  .find(collection => collection.slug === "evenement-organise")
  ?.photos.find(photo => photo.source === "1796386374116.jpeg");
const aboutPortraitPath =
  aboutPortrait?.src ??
  withBase("/portfolio/evenement-organise/10-1796386374116.webp");
const totalImages = projectCollections.reduce(
  (total, collection) => total + collection.photos.length,
  0
);
const featuredSlugs = ["sosan", "projet-iac", "jabdea"];
const featuredCollections = featuredSlugs
  .map(slug =>
    portfolioCollections.find(collection => collection.slug === slug)
  )
  .filter(item => item !== undefined);
// Ordre de rotation : les trois projets mis en avant, puis les autres projets.
const rotatingProjects = [
  ...featuredCollections,
  ...projectCollections.filter(
    collection => !featuredSlugs.includes(collection.slug)
  ),
];
const featuredSlotCount = 3;
const testimonials = [
  {
    name: "Brice Bassong",
    role: { fr: "Directeur · SOSAN", en: "Director · SOSAN" },
    src: withBase("/portfolio/avis/03-brice-baasong.webp"),
    alt: {
      fr: "Portrait fourni avec le fichier source Brice BAASONG",
      en: "Portrait provided with the Brice BAASONG source file",
    },
    quote: {
      fr: "Fridolin s’est montré impliqué et créatif, avec des supports digitaux adaptés aux besoins.",
      en: "Fridolin was committed and creative, delivering digital materials tailored to our needs.",
    },
  },
  {
    name: "Blondel Silenou",
    role: { fr: "Directeur · JVE Cameroun", en: "Director · JVE Cameroon" },
    src: withBase(
      "/portfolio/avis/02-whatsapp-image-2026-07-18-at-13-37-09-1.webp"
    ),
    alt: {
      fr: "Portrait du dossier Avis, attribution individuelle à confirmer",
      en: "Portrait from the Testimonials folder, individual attribution to be confirmed",
    },
    quote: {
      fr: "Son engagement relie réflexion communicationnelle, publics et réalisation concrète.",
      en: "His commitment connects communication thinking, audiences and concrete delivery.",
    },
  },
  {
    name: "Boris Kouekam",
    role: { fr: "Directeur · CMCT", en: "Director · CMCT" },
    src: withBase("/portfolio/avis/01-boris-landry-kouekam.webp"),
    alt: {
      fr: "Portrait fourni dans le fichier Boris-Landry-Kouekam",
      en: "Portrait provided in the Boris-Landry-Kouekam file",
    },
    quote: {
      fr: "Créativité et outils numériques au service d’une communication claire et valorisante.",
      en: "Creativity and digital tools serving clear, compelling communication.",
    },
  },
];
const eventHighlights = [
  {
    title: { fr: "Conférence de presse IA", en: "AI press conference" },
    venue: {
      fr: "Bureau régional de l’UNESCO à Yaoundé",
      en: "UNESCO Regional Office in Yaoundé",
    },
    subfolder: "Conférence de presse IA",
    src: withBase("/portfolio/evenement-organise/01-1796386292059.webp"),
    alt: {
      fr: "Participants et intervenants lors de la conférence de presse IA",
      en: "Participants and speakers at the AI press conference",
    },
    count: "13 photos",
  },
  {
    title: {
      fr: "Atelier de formation AGEYCA",
      en: "AGEYCA training workshop",
    },
    venue: {
      fr: "United Nations Centre for Human Rights and Democracy in Central Africa",
      en: "United Nations Centre for Human Rights and Democracy in Central Africa",
    },
    subfolder: "Atelier de formation AGEYCA",
    src: withBase("/portfolio/evenement-organise/14-1785672261640.webp"),
    alt: {
      fr: "Atelier de formation AGEYCA autour d’une table de travail",
      en: "AGEYCA training workshop around a work table",
    },
    count: "6 photos",
  },
  {
    title: { fr: "Atelier UniGov", en: "UniGov workshop" },
    venue: { fr: "Friedrich Ebert Stiftung", en: "Friedrich Ebert Stiftung" },
    subfolder: "Atelier UniGov",
    src: withBase("/portfolio/evenement-organise/21-1786622678045.webp"),
    alt: {
      fr: "Session de l’atelier UniGov avec intervenant et participants",
      en: "UniGov workshop session with a speaker and participants",
    },
    count: "4 photos",
  },
];
const organizedEventPhotos =
  portfolioCollections.find(
    collection => collection.slug === "evenement-organise"
  )?.photos ?? [];

const competencies = [
  {
    number: "01",
    title: { fr: "Communication interne", en: "Internal communication" },
    text: {
      fr: "Des supports et dispositifs pour faciliter la circulation de l’information, l’engagement et la cohésion.",
      en: "Materials and systems that help information flow and build engagement and cohesion.",
    },
  },
  {
    number: "02",
    title: { fr: "Marketing digital", en: "Digital marketing" },
    text: {
      fr: "Des contenus et une présence numérique pensés pour valoriser les offres et initiatives.",
      en: "Content and an online presence designed to showcase offers and initiatives.",
    },
  },
  {
    number: "03",
    title: { fr: "Conception de sites web", en: "Website design" },
    text: {
      fr: "Des pages claires, structurées et adaptées aux objectifs de communication.",
      en: "Clear, well-structured pages built around communication goals.",
    },
  },
  {
    number: "04",
    title: {
      fr: "Outils d’intelligence artificielle",
      en: "Artificial intelligence tools",
    },
    text: {
      fr: "Intégrer l’IA aux étapes de planification, de structuration et de conception des actions de communication.",
      en: "Bringing AI into the planning, structuring and design of communication campaigns.",
    },
  },
  {
    number: "05",
    title: { fr: "Design graphique", en: "Graphic design" },
    text: {
      fr: "Des identités, publications, présentations et supports cohérents, imprimés ou digitaux.",
      en: "Consistent identities, publications, presentations and materials, in print or digital.",
    },
  },
  {
    number: "06",
    title: { fr: "Communication événementielle", en: "Event communication" },
    text: {
      fr: "Contribuer à la préparation, à la promotion et à la valorisation des événements.",
      en: "Helping to prepare, promote and showcase events.",
    },
  },
];

const experiences = [
  {
    period: { fr: "Période non précisée", en: "Dates not specified" },
    role: { fr: "Chargé de communication", en: "Communications Officer" },
    organization: "Intelligence Artificielle Cameroun",
    text: {
      fr: "Communication de l’organisation et valorisation de ses activités autour de l’intelligence artificielle.",
      en: "Communication for the organization and promotion of its artificial intelligence activities.",
    },
  },
  {
    period: { fr: "Janvier 2026 — aujourd’hui", en: "January 2026 — present" },
    role: { fr: "Assistant communication", en: "Communications Assistant" },
    organization: "SOSAN",
    text: {
      fr: "Contenus visuels pour réseaux sociaux, campagnes et supports print/digitaux ; déclinaison de l’identité visuelle et appui aux événements.",
      en: "Visual content for social media, campaigns and print/digital materials; rolling out the visual identity and supporting events.",
    },
  },
  {
    period: { fr: "Juin 2025 — aujourd’hui", en: "June 2025 — present" },
    role: {
      fr: "Chargé de communication / graphiste",
      en: "Communications Officer / Graphic Designer",
    },
    organization: "JVE Cameroun",
    text: {
      fr: "Supports et contenus pour les campagnes de sensibilisation, communication digitale et valorisation des activités de l’ONG.",
      en: "Materials and content for awareness campaigns, digital communication and promotion of the NGO’s activities.",
    },
  },
  {
    period: { fr: "Juin — août 2024", en: "June — August 2024" },
    role: { fr: "Stagiaire en communication", en: "Communications Intern" },
    organization: "Ascèse",
    text: {
      fr: "Conception de supports et contenus visuels et rédactionnels, appui à la communication digitale et veille concurrentielle.",
      en: "Designing visual and written materials and content, supporting digital communication and competitive monitoring.",
    },
  },
];

const profileFacts = [
  {
    label: { fr: "FORMATION", en: "EDUCATION" },
    value: {
      fr: "Licence · Communication des organisations",
      en: "Bachelor’s · Organizational Communication",
    },
    detail: { fr: "ESSTIC · 2022–2025", en: "ESSTIC · 2022–2025" },
  },
  {
    label: { fr: "CERTIFICATION", en: "CERTIFICATION" },
    value: { fr: "Marketing Digital", en: "Digital Marketing" },
    detail: { fr: "HubSpot", en: "HubSpot" },
  },
  {
    label: { fr: "OUTILS DE CRÉATION", en: "CREATIVE TOOLS" },
    value: {
      fr: "Photoshop · Illustrator · InDesign",
      en: "Photoshop · Illustrator · InDesign",
    },
    detail: { fr: "Figma · Canva · CapCut", en: "Figma · Canva · CapCut" },
  },
  {
    label: { fr: "LANGUES", en: "LANGUAGES" },
    value: { fr: "Français · Anglais", en: "French · English" },
    detail: { fr: "Selon le CV fourni", en: "As stated in the CV" },
  },
];

export default function Home() {
  const { lang, t, tr } = useI18n();
  const [formMessage, setFormMessage] = useState("");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeImageFrame, setActiveImageFrame] = useState(0);
  const activeHeroPortrait =
    heroPortraits[activeImageFrame % heroPortraits.length];
  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let reviewTimer: number | undefined;
    let imageTimer: number | undefined;
    const syncMotionPreference = () => {
      if (reviewTimer !== undefined) window.clearInterval(reviewTimer);
      if (imageTimer !== undefined) window.clearInterval(imageTimer);
      if (!motionPreference.matches) {
        reviewTimer = window.setInterval(
          () =>
            setActiveTestimonial(
              current => (current + 1) % testimonials.length
            ),
          6500
        );
        imageTimer = window.setInterval(
          () => setActiveImageFrame(current => current + 1),
          5000
        );
      }
    };
    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);
    return () => {
      if (reviewTimer !== undefined) window.clearInterval(reviewTimer);
      if (imageTimer !== undefined) window.clearInterval(imageTimer);
      motionPreference.removeEventListener("change", syncMotionPreference);
    };
  }, []);
  usePageMeta(
    t(
      "NDJOCK Fridolin Elie — Communication, digital & créativité",
      "NDJOCK Fridolin Elie — Communication, digital & creativity"
    ),
    t(
      "Portfolio professionnel de Fridolin Élie Ndjock : IA et outils numériques au service de la planification, de la conception et de la mise en œuvre des actions de communication.",
      "Professional portfolio of Fridolin Élie Ndjock: AI and digital tools for planning, designing and delivering communication campaigns."
    )
  );

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const senderEmail = String(form.get("email") ?? "").trim();
    const organization = String(form.get("organization") ?? "").trim();
    const subject = String(form.get("subject") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const body = [
      `${t("Nom", "Name")} : ${name}`,
      `E-mail : ${senderEmail}`,
      organization
        ? `${t("Organisation", "Organization")} : ${organization}`
        : "",
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");
    setFormMessage(
      t(
        "Votre application de messagerie va s’ouvrir avec votre demande prête à être envoyée.",
        "Your email app will open with your request ready to send."
      )
    );
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject || t("Demande de collaboration", "Collaboration request"))}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="portfolio-shell" id="top">
      <a className="skip-link" href="#contenu">
        {t("Aller au contenu", "Skip to content")}
      </a>
      <SiteHeader />
      <main id="contenu">
        <section
          className="hero-section section-wrap"
          aria-labelledby="hero-title"
        >
          <Reveal className="hero-copy">
            <p className="eyebrow">
              <span className="hero-eyebrow-number">01</span> PORTFOLIO <i>/</i>{" "}
              COMMUNICATION &amp; {t("CRÉATION", "CREATIVITY")}
            </p>
            <h1 id="hero-title">
              NDJOCK
              <br />
              <span>Fridolin Elie</span>
            </h1>
            <p className="hero-role">
              {t("Chargé de communication", "Communications Officer")}
            </p>
            <p className="hero-intro">
              {t(
                "J’intègre l’IA et les outils numériques pour mieux planifier, structurer, concevoir et mettre en œuvre les actions de communication.",
                "I use AI and digital tools to better plan, structure, design and deliver communication campaigns."
              )}
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/projets">
                {t("Voir les projets", "View projects")}{" "}
                <ArrowDownRight size={16} />
              </Link>
              <a className="button button-outline" href="#contact">
                {t("Me contacter", "Contact me")} <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal>
          <Reveal className="hero-visual" delay={100}>
            <div className="portrait-orbit orbit-one" aria-hidden="true" />
            <div className="portrait-orbit orbit-two" aria-hidden="true" />
            <span className="portrait-blue-square" aria-hidden="true" />
            <div className="portrait-frame">
              <AnimatedImage
                src={activeHeroPortrait.src}
                alt={tr(activeHeroPortrait.alt)}
                loading="eager"
                fetchPriority="high"
                frameClassName="hero-portrait-frame"
                imageClassName="hero-portrait-image"
              />
              <span className="portrait-badge portrait-badge-fig">FIG. 01</span>
              <span className="portrait-badge portrait-badge-portfolio">
                PORTFOLIO
              </span>
              <span className="portrait-badge portrait-badge-caption">
                PHOTO{" "}
                {String((activeImageFrame % heroPortraits.length) + 1).padStart(
                  2,
                  "0"
                )}{" "}
                / 03
              </span>
              <span className="portrait-signature">
                Fridolin
                <br />
                <em>Élie Ndjock</em>
              </span>
            </div>
            <span className="hero-index">
              COMMUNICATION
              <br />
              {t("EN MOUVEMENT", "IN MOTION")} <b>✳</b>
            </span>
            <span className="hero-note">
              {t("Cameroun", "Cameroon")} <i>·</i> {t("Création", "Creativity")}{" "}
              <i>·</i> {t("Stratégie", "Strategy")}
            </span>
          </Reveal>
          <a className="scroll-cue" href="#apropos">
            <span>{t("Découvrir le parcours", "Discover my journey")}</span>
            <ArrowDown size={15} />
          </a>
        </section>

        <div
          className="ticker expertise-ribbon"
          aria-label={t("Compétences et expertises", "Skills and expertise")}
        >
          <div className="ticker-track" aria-hidden="true">
            <span>
              01 / Communication <i>·</i> 02 /{" "}
              {t("Marketing digital", "Digital marketing")} <i>·</i> 03 /{" "}
              {t("Design graphique", "Graphic design")} <i>·</i> 04 /{" "}
              {t("Outils numériques", "Digital tools")} <i>·</i> 05 /{" "}
              {t("Intelligence artificielle", "Artificial intelligence")}{" "}
              <i>·</i>{" "}
            </span>
            <span>
              01 / Communication <i>·</i> 02 /{" "}
              {t("Marketing digital", "Digital marketing")} <i>·</i> 03 /{" "}
              {t("Design graphique", "Graphic design")} <i>·</i> 04 /{" "}
              {t("Outils numériques", "Digital tools")} <i>·</i> 05 /{" "}
              {t("Intelligence artificielle", "Artificial intelligence")}{" "}
              <i>·</i>{" "}
            </span>
          </div>
        </div>

        <section
          className="about-section section-wrap section-space"
          id="apropos"
          aria-labelledby="about-title"
        >
          <Reveal>
            <SectionLabel number="01">{t("À propos", "About")}</SectionLabel>
          </Reveal>
          <div className="about-grid">
            <Reveal className="about-photo-column">
              <figure className="about-photo-frame">
                <img
                  src={aboutPortraitPath}
                  alt={t(
                    "Fridolin Élie Ndjock debout en chemise rose, badge au cou, derrière un cadre portant les mots Peace Ambassador.",
                    "Fridolin Élie Ndjock standing in a pink shirt, badge around his neck, behind a frame reading Peace Ambassador."
                  )}
                  loading="lazy"
                  width={aboutPortrait?.width ?? 480}
                  height={aboutPortrait?.height ?? 640}
                />
                <figcaption>
                  <span>
                    {t(
                      "PORTRAIT · ARCHIVE FOURNIE",
                      "PORTRAIT · PROVIDED ARCHIVE"
                    )}
                  </span>
                  <span>10</span>
                </figcaption>
              </figure>
              <span className="about-photo-sticker" aria-hidden="true">
                {t("L’humain", "People")}
                <br />
                {t("au centre.", "first.")}
              </span>
            </Reveal>
            <Reveal className="about-copy" delay={100}>
              <p className="eyebrow">{t("QUI JE SUIS", "WHO I AM")}</p>
              <h2 id="about-title">
                {t(
                  "L’IA et les outils numériques au service de la ",
                  "AI and digital tools in the service of "
                )}
                <em>communication.</em>
              </h2>
              <p className="lead-copy">
                {t(
                  "Diplômé de l’École Supérieure des Sciences et Techniques de l’Information et de la Communication (ESSTIC), je suis titulaire d’une Licence en Communication des organisations (2022–2025).",
                  "A graduate of the École Supérieure des Sciences et Techniques de l’Information et de la Communication (ESSTIC), I hold a Bachelor’s degree in Organizational Communication (2022–2025)."
                )}
              </p>
              <p>
                {t(
                  "Au fil de mes expériences, j’ai contribué à des projets de communication, à la création de supports et à la valorisation d’initiatives. Je m’intéresse autant à la réflexion qui précède une action qu’à sa concrétisation : du message et de la cible aux supports imprimés ou digitaux.",
                  "Through my experience, I have contributed to communication projects, created materials and promoted initiatives. I care as much about the thinking behind an action as about delivering it: from the message and the audience to print or digital materials."
                )}
              </p>
              <p>
                {t(
                  "J’intègre l’IA et les outils numériques pour mieux planifier, structurer, concevoir et mettre en œuvre les actions de communication. Je m’appuie sur les outils de création pour transformer les objectifs en messages et supports adaptés aux publics.",
                  "I use AI and digital tools to better plan, structure, design and deliver communication campaigns. I rely on creative tools to turn objectives into messages and materials suited to each audience."
                )}
              </p>
              <blockquote>
                {t(
                  "« Planifier. Structurer. Concevoir. Mettre en œuvre. »",
                  "“Plan. Structure. Design. Deliver.”"
                )}
              </blockquote>
              <div className="profile-facts">
                {profileFacts.map((fact, index) => (
                  <Reveal
                    key={fact.label.fr}
                    className="profile-fact"
                    delay={index * 55}
                  >
                    <span>{tr(fact.label)}</span>
                    <strong>{tr(fact.value)}</strong>
                    <small>{tr(fact.detail)}</small>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section
          className="experience-section section-wrap section-space"
          id="parcours"
          aria-labelledby="experience-title"
        >
          <Reveal>
            <SectionLabel number="02">
              {t("Parcours", "Experience")}
            </SectionLabel>
          </Reveal>
          <div className="experience-layout">
            <Reveal className="experience-heading">
              <p className="eyebrow">
                {t("EXPÉRIENCES DOCUMENTÉES", "DOCUMENTED EXPERIENCE")}
              </p>
              <h2 id="experience-title">
                {t("Apprendre, contribuer, ", "Learn, contribute, ")}
                <em>{t("faire.", "deliver.")}</em>
              </h2>
              <p>
                {t(
                  "Des missions de communication et de création au plus près des projets et des publics.",
                  "Communication and creative assignments, close to the projects and their audiences."
                )}
              </p>
            </Reveal>
            <div className="timeline">
              {experiences.map((experience, index) => (
                <Reveal
                  className="timeline-item"
                  key={experience.organization}
                  delay={index * 65}
                >
                  <div className="timeline-top">
                    <span>{tr(experience.period)}</span>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{tr(experience.role)}</h3>
                  <p className="timeline-org">{experience.organization}</p>
                  <p className="timeline-detail">{tr(experience.text)}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          className="featured-section section-space"
          id="projets"
          aria-labelledby="projects-title"
        >
          <div className="section-wrap">
            <Reveal>
              <SectionLabel number="03">
                {t("Projets & dossiers", "Projects & folders")}
              </SectionLabel>
            </Reveal>
            <div className="section-heading-row featured-heading">
              <Reveal>
                <h2 id="projects-title">
                  {t("Mes", "My")}
                  <br />
                  <em>{t("réalisations", "work")}</em>
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p>
                  {t(
                    "Les photos restent classées comme dans l’archive. Ouvrez un dossier pour découvrir sa série complète, image après image.",
                    "Photos stay organized as they are in the archive. Open a folder to see its full series, image by image."
                  )}
                </p>
                <Link className="text-link" href="/projets">
                  {t(
                    `Explorer les ${projectCollections.length} dossiers`,
                    `Explore all ${projectCollections.length} folders`
                  )}{" "}
                  <ArrowUpRight size={16} />
                </Link>
              </Reveal>
            </div>
            <div className="featured-grid">
              {Array.from({ length: featuredSlotCount }, (_, slot) => {
                const round = activeImageFrame;
                const collection =
                  rotatingProjects[
                    (round * featuredSlotCount + slot) % rotatingProjects.length
                  ];
                const turn = Math.floor(
                  (round * featuredSlotCount + slot) / rotatingProjects.length
                );
                const cover =
                  collection.photos[turn % collection.photos.length];
                const position = rotatingProjects.indexOf(collection) + 1;
                return (
                  <Reveal
                    className={`featured-card featured-card-${slot + 1}`}
                    key={slot}
                    delay={slot * 80}
                  >
                    <AnimatedPanel
                      transitionKey={`${collection.slug}-${turn}`}
                      className="featured-card-transition"
                    >
                      <Link
                        className="featured-card-link"
                        href={`/projets/${collection.slug}`}
                        aria-label={t(
                          `Ouvrir le dossier ${collectionTitle(collection, lang)}, ${collection.photos.length} images`,
                          `Open the ${collectionTitle(collection, lang)} folder, ${collection.photos.length} images`
                        )}
                      >
                        <div className="featured-image">
                          <img
                            className="featured-photo"
                            src={cover.src}
                            alt={photoAlt(cover, lang)}
                            loading="lazy"
                            width={cover.width}
                            height={cover.height}
                          />
                          <span className="featured-open" aria-hidden="true">
                            <ArrowUpRight size={18} />
                          </span>
                          <span className="featured-number">
                            {String(position).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="featured-meta">
                          <span>{collectionKind(collection, lang)}</span>
                          <span>
                            {String(collection.photos.length).padStart(2, "0")}{" "}
                            IMAGES
                          </span>
                        </div>
                        <h3>{collectionTitle(collection, lang)}</h3>
                        <p>
                          {t("Ouvrir le dossier", "Open folder")}{" "}
                          <ArrowUpRight size={14} />
                        </p>
                      </Link>
                    </AnimatedPanel>
                  </Reveal>
                );
              })}
            </div>
            <Reveal className="archive-banner">
              <div>
                <span>{t("ARCHIVE COMPLÈTE", "FULL ARCHIVE")}</span>
                <strong>
                  {projectCollections.length} {t("dossiers", "folders")}{" "}
                  <i>·</i> {totalImages} images
                </strong>
              </div>
              <Link href="/projets" className="archive-banner-link">
                {t("Voir tous les dossiers", "See all folders")}{" "}
                <ArrowUpRight size={16} />
              </Link>
            </Reveal>
            <Reveal>
              <p className="source-note">
                {t(
                  "Les images sont présentées comme éléments des dossiers fournis. Leur présence dans l’archive ne suffit pas à attribuer une responsabilité précise à un projet.",
                  "Images are shown as part of the folders provided. Their presence in the archive does not by itself attribute a specific role on a project."
                )}
              </p>
            </Reveal>
          </div>
        </section>

        <section
          className="expertise-section section-space"
          id="services"
          aria-labelledby="expertise-title"
        >
          <div className="section-wrap">
            <Reveal>
              <SectionLabel number="04">
                {t("Compétences", "Skills")}
              </SectionLabel>
            </Reveal>
            <div className="section-heading-row">
              <Reveal>
                <h2 id="expertise-title" className="expertise-title-blue">
                  {t("Compétences", "Skills")}
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p>
                  {t(
                    "Des réponses adaptées à vos objectifs, du cadrage des besoins à la réalisation des supports.",
                    "Solutions tailored to your goals, from defining needs to producing the materials."
                  )}
                </p>
              </Reveal>
            </div>
            <div className="expertise-list">
              {competencies.map((competency, index) => (
                <Reveal
                  key={competency.number}
                  className="expertise-row"
                  delay={index * 35}
                >
                  <span className="expertise-number">{competency.number}</span>
                  <h3>{tr(competency.title)}</h3>
                  <p>{tr(competency.text)}</p>
                  <ArrowUpRight className="expertise-arrow" size={17} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          className="testimonials-section section-space"
          id="avis"
          aria-labelledby="testimonials-title"
        >
          <div className="section-wrap">
            <Reveal>
              <SectionLabel number="05">
                {t("Avis", "Testimonials")}
              </SectionLabel>
            </Reveal>
            <div className="section-heading-row">
              <Reveal>
                <h2 id="testimonials-title">
                  {t("Ils témoignent de notre ", "They speak about our ")}
                  <em>collaboration.</em>
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p>
                  {t(
                    "La qualité d’une collaboration se mesure aussi à la confiance, à l’engagement et à la valeur apportée au projet.",
                    "The quality of a collaboration is also measured by trust, commitment and the value brought to the project."
                  )}
                </p>
              </Reveal>
            </div>
            <Reveal>
              <p className="review-disclosure">
                <strong>
                  {t(
                    "TEXTES PROPOSÉS — À VALIDER",
                    "DRAFT TEXTS — TO BE APPROVED"
                  )}
                </strong>{" "}
                {t(
                  "Ces formulations sont des propositions rédactionnelles issues du cahier des charges, pas des citations authentifiées. Les portraits et leur attribution individuelle restent à confirmer avant toute diffusion.",
                  "These are draft wordings taken from the brief, not authenticated quotes. The portraits and their individual attribution must be confirmed before publication."
                )}
              </p>
            </Reveal>
            <Reveal className="review-carousel-reveal">
              <div
                className="review-carousel"
                aria-live="polite"
                aria-atomic="true"
              >
                <AnimatedImage
                  src={testimonials[activeTestimonial].src}
                  alt={tr(testimonials[activeTestimonial].alt)}
                  loading="lazy"
                  frameClassName="review-photo-frame"
                  imageClassName="review-portrait"
                />
                <div className="review-copy">
                  <AnimatedPanel
                    transitionKey={activeTestimonial}
                    className="review-copy-transition"
                  >
                    <span className="review-mark" aria-hidden="true">
                      “
                    </span>
                    <blockquote>
                      {tr(testimonials[activeTestimonial].quote)}
                    </blockquote>
                    <div className="review-author">
                      <strong>{testimonials[activeTestimonial].name}</strong>
                      <span>{tr(testimonials[activeTestimonial].role)}</span>
                    </div>
                  </AnimatedPanel>
                  <div className="review-controls">
                    <button
                      type="button"
                      aria-label={t("Avis précédent", "Previous testimonial")}
                      onClick={() =>
                        setActiveTestimonial(
                          (activeTestimonial + testimonials.length - 1) %
                            testimonials.length
                        )
                      }
                    >
                      ←
                    </button>
                    <span>
                      {String(activeTestimonial + 1).padStart(2, "0")} /{" "}
                      {String(testimonials.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      aria-label={t("Avis suivant", "Next testimonial")}
                      onClick={() =>
                        setActiveTestimonial(
                          (activeTestimonial + 1) % testimonials.length
                        )
                      }
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div
                className="review-dots"
                aria-label={t("Choisir un avis", "Choose a testimonial")}
              >
                {testimonials.map((testimonial, index) => (
                  <button
                    key={testimonial.name}
                    type="button"
                    aria-label={t(
                      `Afficher l’avis de ${testimonial.name}`,
                      `Show ${testimonial.name}’s testimonial`
                    )}
                    aria-pressed={activeTestimonial === index}
                    onClick={() => setActiveTestimonial(index)}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section
          className="events-section section-space"
          id="evenements"
          aria-labelledby="events-title"
        >
          <div className="section-wrap">
            <Reveal>
              <SectionLabel number="06">
                {t("Événement organisé", "Organized events")}
              </SectionLabel>
            </Reveal>
            <div className="section-heading-row events-heading">
              <Reveal>
                <h2 id="events-title">
                  {t("Événements", "Organized")}
                  <br />
                  <em>{t("organisés", "events")}</em>
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p>
                  {t(
                    "Trois dossiers événementiels de l’archive, présentés avec leurs photos et leurs intitulés d’origine.",
                    "Three event folders from the archive, shown with their photos and original titles."
                  )}
                </p>
              </Reveal>
            </div>
            <div className="events-collage">
              {eventHighlights.map((event, index) => {
                const photos = organizedEventPhotos.filter(
                  photo => photo.subfolder === event.subfolder
                );
                const photo = photos.length
                  ? photos[(activeImageFrame + index) % photos.length]
                  : undefined;
                return (
                  <Reveal
                    key={event.subfolder}
                    className={`event-tile event-tile-${index + 1}`}
                    delay={index * 80}
                  >
                    <Link
                      href="/projets/evenement-organise"
                      className="event-tile-link"
                      aria-label={t(
                        `Découvrir les photos de ${event.title.fr}`,
                        `See photos from the ${event.title.en}`
                      )}
                    >
                      <AnimatedImage
                        src={photo?.src ?? event.src}
                        alt={photo ? photoAlt(photo, lang) : tr(event.alt)}
                        loading="lazy"
                        frameClassName="event-photo-frame"
                        imageClassName="event-photo"
                      />
                      <span className="event-tile-number">
                        0{index + 1} <i>·</i> {event.count}
                      </span>
                      <span className="event-tile-title">
                        <span className="event-title-copy">
                          <span>{tr(event.title)}</span>
                          <small>{tr(event.venue)}</small>
                        </span>
                        <ArrowUpRight size={20} />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="contact-section section-wrap section-space"
          id="contact"
          aria-labelledby="contact-title"
        >
          <Reveal>
            <SectionLabel number="07">Contact</SectionLabel>
          </Reveal>
          <div className="contact-heading">
            <Reveal>
              <p className="eyebrow">
                {t(
                  "UNE INITIATIVE À FAIRE CONNAÎTRE ?",
                  "AN INITIATIVE TO PROMOTE?"
                )}
              </p>
              <h2 id="contact-title">
                {t("Donnons plus de portée ", "Let’s give your ideas ")}
                <em>{t("à vos idées.", "more reach.")}</em>
              </h2>
            </Reveal>
            <Reveal delay={90}>
              <p className="contact-lead">
                {t(
                  "Vous avez un besoin en communication ou un projet à structurer ? Échangeons sur vos objectifs.",
                  "Do you have a communication need or a project to structure? Let’s talk about your goals."
                )}
              </p>
            </Reveal>
          </div>
          <div className="contact-grid">
            <Reveal className="contact-card">
              <p className="contact-card-label">
                {t("RESTONS EN CONTACT", "LET’S STAY IN TOUCH")}
              </p>
              <a
                className="contact-channel whatsapp-channel"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="channel-icon">
                  <MessageCircle size={19} />
                </span>
                <span>
                  <small>WHATSAPP</small>
                  <strong>+237 690 29 76 69</strong>
                </span>
                <ArrowUpRight className="channel-arrow" size={18} />
              </a>
              <a className="contact-channel" href={`mailto:${emailAddress}`}>
                <span className="channel-icon">
                  <Mail size={19} />
                </span>
                <span>
                  <small>E-MAIL</small>
                  <strong>{emailAddress}</strong>
                </span>
                <ArrowUpRight className="channel-arrow" size={18} />
              </a>
              <a
                className="cv-download-card"
                href={cvPath}
                download="CV-Fridolin-Elie-Ndjock.pdf"
              >
                <span>
                  <Download size={16} />{" "}
                  {t("Télécharger mon CV PDF", "Download my CV (PDF)")}
                </span>
                <ArrowUpRight size={16} />
              </a>
              <p className="contact-location">
                {t(
                  "Basé au Cameroun · Disponible pour échanger sur vos projets",
                  "Based in Cameroon · Available to discuss your projects"
                )}
              </p>
            </Reveal>
            <Reveal className="contact-form-card" delay={90}>
              <h3>{t("Écrivez-moi", "Write to me")}</h3>
              <p>
                {t(
                  "Votre application de messagerie préparera le message à partir des informations saisies.",
                  "Your email app will prepare the message from the details you enter."
                )}
              </p>
              <form onSubmit={submitContact}>
                <div className="form-row">
                  <label>
                    {t("Nom", "Name")}
                    <input
                      name="name"
                      autoComplete="name"
                      required
                      placeholder={t("Votre nom", "Your name")}
                    />
                  </label>
                  <label>
                    E-mail
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder={t("vous@exemple.com", "you@example.com")}
                    />
                  </label>
                </div>
                <label>
                  {t("Organisation", "Organization")}{" "}
                  <span className="optional">
                    {t("(facultatif)", "(optional)")}
                  </span>
                  <input
                    name="organization"
                    autoComplete="organization"
                    placeholder={t("Votre organisation", "Your organization")}
                  />
                </label>
                <label>
                  {t("Objet", "Subject")}
                  <input
                    name="subject"
                    required
                    placeholder={t(
                      "Comment puis-je vous aider ?",
                      "How can I help you?"
                    )}
                  />
                </label>
                <label>
                  Message
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder={t(
                      "Parlez-moi de votre projet…",
                      "Tell me about your project…"
                    )}
                  />
                </label>
                <button
                  className="button button-primary form-submit"
                  type="submit"
                >
                  {t("Préparer mon e-mail", "Prepare my email")}{" "}
                  <ArrowUpRight size={17} />
                </button>
                <p className="form-status" aria-live="polite">
                  {formMessage}
                </p>
              </form>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
