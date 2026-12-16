export interface PortfolioPhoto {
  src: string;
  label: string;
  source: string;
  subfolder: string;
  alt: string;
  width: number;
  height: number;
}

export interface PortfolioCollection {
  slug: string;
  title: string;
  description: string;
  folder: string;
  academic?: boolean;
  photos: PortfolioPhoto[];
}

import { withBase } from "@/lib/base";

const rawCollections: PortfolioCollection[] = [
  {
    "slug": "social-media",
    "title": "social media",
    "description": "Le dossier « social media » rassemble les visuels transmis sous ce titre. Parcourez toutes les créations de cette série.",
    "folder": "social media",
    "photos": [
      {
        "src": "/portfolio/social-media/01-restau.webp",
        "label": "restau",
        "source": "restau.jpg",
        "subfolder": "",
        "alt": "social media — restau",
        "width": 1080,
        "height": 1080
      },
      {
        "src": "/portfolio/social-media/02-49f162233169501-68aac141e0cc1.webp",
        "label": "49f162233169501.68aac141e0cc1",
        "source": "49f162233169501.68aac141e0cc1.jpg",
        "subfolder": "",
        "alt": "social media — 49f162233169501.68aac141e0cc1",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/social-media/03-shawarma.webp",
        "label": "shawarma",
        "source": "shawarma.jpg",
        "subfolder": "",
        "alt": "social media — shawarma",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/social-media/04-cesur.webp",
        "label": "cesur",
        "source": "cesur.jpg",
        "subfolder": "",
        "alt": "social media — cesur",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/social-media/05-shawamar.webp",
        "label": "shawamar",
        "source": "shawamar.jpg",
        "subfolder": "",
        "alt": "social media — shawamar",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/social-media/06-kamgang-mboum.webp",
        "label": "kamgang mboum",
        "source": "kamgang mboum.jpg",
        "subfolder": "",
        "alt": "social media — kamgang mboum",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/social-media/07-phil2.webp",
        "label": "phil2",
        "source": "phil2.jpg",
        "subfolder": "",
        "alt": "social media — phil2",
        "width": 1080,
        "height": 1080
      },
      {
        "src": "/portfolio/social-media/08-party.webp",
        "label": "party",
        "source": "party.jpg",
        "subfolder": "",
        "alt": "social media — party",
        "width": 1080,
        "height": 1350
      },
      {
        "src": "/portfolio/social-media/09-anor-roll-up.webp",
        "label": "ANOR ROLL UP",
        "source": "ANOR ROLL UP.jpg",
        "subfolder": "",
        "alt": "social media — ANOR ROLL UP",
        "width": 1080,
        "height": 1080
      },
      {
        "src": "/portfolio/social-media/10-maya.webp",
        "label": "maya",
        "source": "maya.jpg",
        "subfolder": "",
        "alt": "social media — maya",
        "width": 1675,
        "height": 1800
      },
      {
        "src": "/portfolio/social-media/11-italie.webp",
        "label": "italie",
        "source": "italie.jpg",
        "subfolder": "",
        "alt": "social media — italie",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/social-media/12-atelier-presentation.webp",
        "label": "atelier presentation",
        "source": "atelier_presentation.jpg",
        "subfolder": "",
        "alt": "social media — atelier presentation",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/social-media/13-cabaret-restau.webp",
        "label": "CABARET RESTAU",
        "source": "CABARET RESTAU.jpg",
        "subfolder": "",
        "alt": "social media — CABARET RESTAU",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/social-media/14-arabe.webp",
        "label": "arabe",
        "source": "arabe.jpg",
        "subfolder": "",
        "alt": "social media — arabe",
        "width": 1080,
        "height": 1080
      },
      {
        "src": "/portfolio/social-media/15-1.webp",
        "label": "Visuel 15",
        "source": "1.jpg",
        "subfolder": "",
        "alt": "social media — Visuel 15",
        "width": 1080,
        "height": 1080
      },
      {
        "src": "/portfolio/social-media/16-italie1.webp",
        "label": "italie1",
        "source": "italie1.jpg",
        "subfolder": "",
        "alt": "social media — italie1",
        "width": 1080,
        "height": 1250
      }
    ]
  },
  {
    "slug": "rise-and-connect",
    "title": "Branding — Rise & Connect",
    "description": "Branding — créations classées dans le dossier source « Rise & Connect », réunies dans leur ordre d’origine.",
    "folder": "Rise & Connect",
    "photos": [
      {
        "src": "/portfolio/rise-and-connect/01-connect2.webp",
        "label": "connect2",
        "source": "connect2.jpg",
        "subfolder": "",
        "alt": "Rise & Connect — connect2",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/rise-and-connect/02-connecte6.webp",
        "label": "connecte6",
        "source": "connecte6.jpg",
        "subfolder": "",
        "alt": "Rise & Connect — connecte6",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/rise-and-connect/03-connecte4.webp",
        "label": "connecte4",
        "source": "connecte4.jpg",
        "subfolder": "",
        "alt": "Rise & Connect — connecte4",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/rise-and-connect/04-connecte5.webp",
        "label": "connecte5",
        "source": "connecte5.jpg",
        "subfolder": "",
        "alt": "Rise & Connect — connecte5",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/rise-and-connect/05-connecte3.webp",
        "label": "connecte3",
        "source": "connecte3.jpg",
        "subfolder": "",
        "alt": "Rise & Connect — connecte3",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/rise-and-connect/06-modeurateur.webp",
        "label": "modérateur",
        "source": "modérateur.jpg",
        "subfolder": "",
        "alt": "Rise & Connect — modérateur",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/rise-and-connect/07-pan1.webp",
        "label": "pan1",
        "source": "pan1.jpg",
        "subfolder": "",
        "alt": "Rise & Connect — pan1",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/rise-and-connect/08-connect.webp",
        "label": "connect",
        "source": "connect.jpg",
        "subfolder": "",
        "alt": "Rise & Connect — connect",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/rise-and-connect/09-connecte10.webp",
        "label": "connecte10",
        "source": "connecte10.jpg",
        "subfolder": "",
        "alt": "Rise & Connect — connecte10",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/rise-and-connect/10-connecte11.webp",
        "label": "connecte11",
        "source": "connecte11.jpg",
        "subfolder": "",
        "alt": "Rise & Connect — connecte11",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/rise-and-connect/11-connecte15.webp",
        "label": "connecte15",
        "source": "connecte15.jpg",
        "subfolder": "",
        "alt": "Rise & Connect — connecte15",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/rise-and-connect/12-connect12.webp",
        "label": "connect12",
        "source": "connect12.jpg",
        "subfolder": "",
        "alt": "Rise & Connect — connect12",
        "width": 1080,
        "height": 1250
      }
    ]
  },
  {
    "slug": "sosan",
    "title": "Branding — SOSAN",
    "description": "Supports de branding transmis dans le dossier SOSAN, consultables ensemble dans leur série d’origine.",
    "folder": "Sosan",
    "photos": [
      {
        "src": "/portfolio/sosan/01-fitness3.webp",
        "label": "fitness3",
        "source": "fitness3.jpg",
        "subfolder": "",
        "alt": "Sosan — fitness3",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/sosan/02-6b4049256357905-6aba67efa1226.webp",
        "label": "6b4049256357905.6aba67efa1226",
        "source": "6b4049256357905.6aba67efa1226.jpg",
        "subfolder": "",
        "alt": "Sosan — 6b4049256357905.6aba67efa1226",
        "width": 1080,
        "height": 1080
      },
      {
        "src": "/portfolio/sosan/03-sosan-st-valentin.webp",
        "label": "sosan st valentin",
        "source": "sosan st valentin.jpg",
        "subfolder": "",
        "alt": "Sosan — sosan st valentin",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/sosan/04-sosan-st-valentin3.webp",
        "label": "sosan st valentin3",
        "source": "sosan st valentin3.jpg",
        "subfolder": "",
        "alt": "Sosan — sosan st valentin3",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/sosan/05-sosan3-copie.webp",
        "label": "sosan3 copie",
        "source": "sosan3 copie.jpg",
        "subfolder": "",
        "alt": "Sosan — sosan3 copie",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/sosan/06-sosannsida.webp",
        "label": "sosannsida",
        "source": "sosannsida.jpg",
        "subfolder": "",
        "alt": "Sosan — sosannsida",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/sosan/07-f73d46256357905-6aba67ef9f770.webp",
        "label": "f73d46256357905.6aba67ef9f770",
        "source": "f73d46256357905.6aba67ef9f770.jpg",
        "subfolder": "",
        "alt": "Sosan — f73d46256357905.6aba67ef9f770",
        "width": 1080,
        "height": 1080
      },
      {
        "src": "/portfolio/sosan/08-sosann.webp",
        "label": "sosann",
        "source": "sosann.jpg",
        "subfolder": "",
        "alt": "Sosan — sosann",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/sosan/09-sosan-copie.webp",
        "label": "sosan copie",
        "source": "sosan copie.jpg",
        "subfolder": "",
        "alt": "Sosan — sosan copie",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/sosan/10-sosan_support.jpeg",
        "label": "sosan support",
        "source": "sosan_support.jpeg",
        "subfolder": "",
        "alt": "Sosan — sosan support",
        "width": 1080,
        "height": 1250
      }
    ]
  },
  {
    "slug": "avis",
    "title": "Avis",
    "description": "Le dossier contient trois portraits associés à la section Avis du cahier des charges. Aucun témoignage proposé n’est publié sans validation.",
    "folder": "avis",
    "photos": [
      {
        "src": "/portfolio/avis/01-boris-landry-kouekam.webp",
        "label": "Boris-Landry-Kouekam",
        "source": "Boris-Landry-Kouekam.jpg",
        "subfolder": "",
        "alt": "Portrait fourni dans le dossier Avis — Boris-Landry-Kouekam",
        "width": 1000,
        "height": 1000
      },
      {
        "src": "/portfolio/avis/02-whatsapp-image-2026-07-18-at-13-37-09-1.webp",
        "label": "WhatsApp Image 2026-07-18 at 13.37.09",
        "source": "WhatsApp Image 2026-07-18 at 13.37.09 (1).jpeg",
        "subfolder": "",
        "alt": "Portrait fourni dans le dossier Avis — WhatsApp Image 2026-07-18 at 13.37.09",
        "width": 1254,
        "height": 1254
      },
      {
        "src": "/portfolio/avis/03-brice-baasong.webp",
        "label": "Brice BAASONG",
        "source": "Brice BAASONG.jpeg",
        "subfolder": "",
        "alt": "Portrait fourni dans le dossier Avis — Brice BAASONG",
        "width": 1170,
        "height": 1159
      }
    ]
  },
  {
    "slug": "projet-iac",
    "title": "Branding — IAC",
    "description": "Supports du dossier source « projet IAC », regroupés sans attribution de rôle au-delà des informations documentées.",
    "folder": "projet IAC",
    "photos": [
      {
        "src": "/portfolio/projet-iac/01-iac-confeurencepaneliste8.webp",
        "label": "iac-conférencepaneliste8",
        "source": "iac-conférencepaneliste8.jpeg",
        "subfolder": "",
        "alt": "projet IAC — iac-conférencepaneliste8",
        "width": 1800,
        "height": 1800
      },
      {
        "src": "/portfolio/projet-iac/02-david.webp",
        "label": "David",
        "source": "David.jpeg",
        "subfolder": "",
        "alt": "projet IAC — David",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/projet-iac/03-jcia.webp",
        "label": "jcia",
        "source": "jcia.jpeg",
        "subfolder": "",
        "alt": "projet IAC — jcia",
        "width": 1080,
        "height": 1080
      },
      {
        "src": "/portfolio/projet-iac/04-marcel.webp",
        "label": "marcel",
        "source": "marcel.jpeg",
        "subfolder": "",
        "alt": "projet IAC — marcel",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/projet-iac/05-iac.webp",
        "label": "iac",
        "source": "iac.jpeg",
        "subfolder": "",
        "alt": "projet IAC — iac",
        "width": 1080,
        "height": 1080
      },
      {
        "src": "/portfolio/projet-iac/06-iac1.webp",
        "label": "iac1",
        "source": "iac1.jpeg",
        "subfolder": "",
        "alt": "projet IAC — iac1",
        "width": 1080,
        "height": 1080
      },
      {
        "src": "/portfolio/projet-iac/07-webinaireiac.webp",
        "label": "webinaireiac",
        "source": "webinaireiac.jpeg",
        "subfolder": "",
        "alt": "projet IAC — webinaireiac",
        "width": 1080,
        "height": 1350
      },
      {
        "src": "/portfolio/projet-iac/08-paneliste5.webp",
        "label": "paneliste5",
        "source": "paneliste5.jpeg",
        "subfolder": "",
        "alt": "projet IAC — paneliste5",
        "width": 1800,
        "height": 1800
      },
      {
        "src": "/portfolio/projet-iac/09-whatsapp-image-2026-12-02-at-12-17-30.webp",
        "label": "WhatsApp Image 2026-12-02 at 12.17.30",
        "source": "WhatsApp Image 2026-12-02 at 12.17.30.jpeg",
        "subfolder": "",
        "alt": "projet IAC — WhatsApp Image 2026-12-02 at 12.17.30",
        "width": 1280,
        "height": 1280
      },
      {
        "src": "/portfolio/projet-iac/10-badge.webp",
        "label": "badge",
        "source": "badge.jpg",
        "subfolder": "",
        "alt": "projet IAC — badge",
        "width": 1181,
        "height": 1695
      }
    ]
  },
  {
    "slug": "jabdea",
    "title": "Branding — JABDEA",
    "description": "Projet académique de branding JABDEA : supports, déclinaisons et maquettes du dossier source.",
    "folder": "jabdea",
    "academic": true,
    "photos": [
      {
        "src": "/portfolio/jabdea/01-ios-app-icon-mockup-iphone-16-pro-mockups-v1-.webp",
        "label": "ios-app-icon-mockup-iphone-16-pro-mockups-v1-front-vew",
        "source": "ios-app-icon-mockup-iphone-16-pro-mockups-v1-front-vew.jpg",
        "subfolder": "",
        "alt": "jabdea — ios-app-icon-mockup-iphone-16-pro-mockups-v1-front-vew",
        "width": 1800,
        "height": 1201
      },
      {
        "src": "/portfolio/jabdea/02-panels.webp",
        "label": "panels",
        "source": "panels.jpg",
        "subfolder": "",
        "alt": "jabdea — panels",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/jabdea/03-shopping-bag-mockup.webp",
        "label": "Shopping Bag Mockup",
        "source": "Shopping Bag Mockup.jpg",
        "subfolder": "",
        "alt": "jabdea — Shopping Bag Mockup",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/portfolio/jabdea/04-sans-titre-1-1x-1.webp",
        "label": "Sans titre-1@1x 1",
        "source": "Sans titre-1@1x_1.jpg",
        "subfolder": "",
        "alt": "jabdea — Sans titre-1@1x 1",
        "width": 1080,
        "height": 1080
      },
      {
        "src": "/portfolio/jabdea/05-affiche-mural.webp",
        "label": "affiche mural",
        "source": "affiche mural.jpg",
        "subfolder": "",
        "alt": "jabdea — affiche mural",
        "width": 1800,
        "height": 1273
      },
      {
        "src": "/portfolio/jabdea/06-affiche.webp",
        "label": "affiche",
        "source": "affiche.jpg",
        "subfolder": "",
        "alt": "jabdea — affiche",
        "width": 1800,
        "height": 1273
      },
      {
        "src": "/portfolio/jabdea/07-5.webp",
        "label": "Visuel 07",
        "source": "5.jpg",
        "subfolder": "",
        "alt": "jabdea — Visuel 07",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/portfolio/jabdea/08-meudia-tour.webp",
        "label": "média tour",
        "source": "média tour.jpg",
        "subfolder": "",
        "alt": "jabdea — média tour",
        "width": 1080,
        "height": 1250
      },
      {
        "src": "/portfolio/jabdea/09-teme.webp",
        "label": "teme",
        "source": "teme.jpg",
        "subfolder": "",
        "alt": "jabdea — teme",
        "width": 1080,
        "height": 1080
      },
      {
        "src": "/portfolio/jabdea/10-quiz.webp",
        "label": "quiz",
        "source": "quiz.jpg",
        "subfolder": "",
        "alt": "jabdea — quiz",
        "width": 1080,
        "height": 1080
      }
    ]
  },
  {
    "slug": "photo",
    "title": "photo",
    "description": "Le portrait professionnel transmis dans le dossier « photo ». Cette image est également reprise dans la présentation du portfolio.",
    "folder": "photo",
    "photos": [
      {
        "src": "/portfolio/photo/01-img-4862.webp",
        "label": "IMG 4862",
        "source": "IMG_4862.PNG",
        "subfolder": "",
        "alt": "Portrait professionnel de Fridolin Élie Ndjock",
        "width": 1125,
        "height": 1579
      }
    ]
  },
  {
    "slug": "social-media-jve",
    "title": "Social media JVE",
    "description": "Visuels de communication classés dans le dossier source « social media jve », consultables dans leur ordre d’origine.",
    "folder": "social media jve",
    "photos": [
      {
        "src": "/portfolio/social-media-jve/01-1786622676915.webp",
        "label": "Visuel 01",
        "source": "1786622676915.jpeg",
        "subfolder": "",
        "alt": "social media jve — Visuel 01",
        "width": 800,
        "height": 925
      },
      {
        "src": "/portfolio/social-media-jve/02-1785672258251.webp",
        "label": "Visuel 02",
        "source": "1785672258251.jpeg",
        "subfolder": "",
        "alt": "social media jve — Visuel 02",
        "width": 480,
        "height": 688
      }
    ]
  },
  {
    "slug": "evenement-organise",
    "title": "Événement organisé",
    "description": "Les photos du dossier Événement organisé, regroupées par sous-dossier : conférence de presse IA, atelier de formation AGEYCA et atelier UniGov.",
    "folder": "evenement organisé",
    "photos": [
      {
        "src": "/portfolio/evenement-organise/01-1796386292059.webp",
        "label": "Visuel 01",
        "source": "1796386292059.jpeg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 01 du dossier Événement organisé",
        "width": 1280,
        "height": 854
      },
      {
        "src": "/portfolio/evenement-organise/02-ioc21.webp",
        "label": "ioc21",
        "source": "ioc21.jpg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 02 du dossier Événement organisé",
        "width": 1202,
        "height": 1800
      },
      {
        "src": "/portfolio/evenement-organise/03-1796386375150.webp",
        "label": "Visuel 03",
        "source": "1796386375150.jpeg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 03 du dossier Événement organisé",
        "width": 480,
        "height": 640
      },
      {
        "src": "/portfolio/evenement-organise/04-1796386375486.webp",
        "label": "Visuel 04",
        "source": "1796386375486.jpeg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 04 du dossier Événement organisé",
        "width": 1280,
        "height": 854
      },
      {
        "src": "/portfolio/evenement-organise/05-ioc2.webp",
        "label": "ioc2",
        "source": "ioc2.jpg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 05 du dossier Événement organisé",
        "width": 1201,
        "height": 1800
      },
      {
        "src": "/portfolio/evenement-organise/06-1796386303538.webp",
        "label": "Visuel 06",
        "source": "1796386303538.jpeg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 06 du dossier Événement organisé",
        "width": 1280,
        "height": 854
      },
      {
        "src": "/portfolio/evenement-organise/07-1796386371200.webp",
        "label": "Visuel 07",
        "source": "1796386371200.jpeg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 07 du dossier Événement organisé",
        "width": 1280,
        "height": 854
      },
      {
        "src": "/portfolio/evenement-organise/08-k1.webp",
        "label": "k1",
        "source": "k1.jpg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 08 du dossier Événement organisé",
        "width": 1800,
        "height": 1201
      },
      {
        "src": "/portfolio/evenement-organise/09-img.webp",
        "label": "img",
        "source": "img.jpg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 09 du dossier Événement organisé",
        "width": 1800,
        "height": 1201
      },
      {
        "src": "/portfolio/evenement-organise/10-1796386374116.webp",
        "label": "Visuel 10",
        "source": "1796386374116.jpeg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 10 du dossier Événement organisé",
        "width": 480,
        "height": 640
      },
      {
        "src": "/portfolio/evenement-organise/11-1796386303823.webp",
        "label": "Visuel 11",
        "source": "1796386303823.jpeg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 11 du dossier Événement organisé",
        "width": 1280,
        "height": 854
      },
      {
        "src": "/portfolio/evenement-organise/12-1796386374513.webp",
        "label": "Visuel 12",
        "source": "1796386374513.jpeg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 12 du dossier Événement organisé",
        "width": 480,
        "height": 640
      },
      {
        "src": "/portfolio/evenement-organise/13-1796386272890.webp",
        "label": "Visuel 13",
        "source": "1796386272890.jpeg",
        "subfolder": "Conférence de presse IA",
        "alt": "Conférence de presse IA — image 13 du dossier Événement organisé",
        "width": 1280,
        "height": 854
      },
      {
        "src": "/portfolio/evenement-organise/14-1785672261640.webp",
        "label": "Visuel 14",
        "source": "1785672261640.jpeg",
        "subfolder": "Atelier de formation AGEYCA",
        "alt": "Atelier de formation AGEYCA — image 14 du dossier Événement organisé",
        "width": 1280,
        "height": 829
      },
      {
        "src": "/portfolio/evenement-organise/15-1785672278196.webp",
        "label": "Visuel 15",
        "source": "1785672278196.jpeg",
        "subfolder": "Atelier de formation AGEYCA",
        "alt": "Atelier de formation AGEYCA — image 15 du dossier Événement organisé",
        "width": 1280,
        "height": 714
      },
      {
        "src": "/portfolio/evenement-organise/16-1785672278075-1.webp",
        "label": "Visuel 16",
        "source": "1785672278075 (1).jpeg",
        "subfolder": "Atelier de formation AGEYCA",
        "alt": "Atelier de formation AGEYCA — image 16 du dossier Événement organisé",
        "width": 1280,
        "height": 714
      },
      {
        "src": "/portfolio/evenement-organise/17-1785672268074.webp",
        "label": "Visuel 17",
        "source": "1785672268074.jpeg",
        "subfolder": "Atelier de formation AGEYCA",
        "alt": "Atelier de formation AGEYCA — image 17 du dossier Événement organisé",
        "width": 1280,
        "height": 922
      },
      {
        "src": "/portfolio/evenement-organise/18-1785672255091.webp",
        "label": "Visuel 18",
        "source": "1785672255091.jpeg",
        "subfolder": "Atelier de formation AGEYCA",
        "alt": "Atelier de formation AGEYCA — image 18 du dossier Événement organisé",
        "width": 480,
        "height": 640
      },
      {
        "src": "/portfolio/evenement-organise/19-1785672268331.webp",
        "label": "Visuel 19",
        "source": "1785672268331.jpeg",
        "subfolder": "Atelier de formation AGEYCA",
        "alt": "Atelier de formation AGEYCA — image 19 du dossier Événement organisé",
        "width": 480,
        "height": 609
      },
      {
        "src": "/portfolio/evenement-organise/20-1786622677713.webp",
        "label": "Visuel 20",
        "source": "1786622677713.jpeg",
        "subfolder": "Atelier UniGov",
        "alt": "Portrait personnel de Fridolin Élie Ndjock en extérieur, conservé dans l’archive fournie",
        "width": 800,
        "height": 904
      },
      {
        "src": "/portfolio/evenement-organise/21-1786622678045.webp",
        "label": "Visuel 21",
        "source": "1786622678045.jpeg",
        "subfolder": "Atelier UniGov",
        "alt": "Atelier UniGov — image 21 du dossier Événement organisé",
        "width": 1280,
        "height": 827
      },
      {
        "src": "/portfolio/evenement-organise/22-1786622678175.webp",
        "label": "Visuel 22",
        "source": "1786622678175.jpeg",
        "subfolder": "Atelier UniGov",
        "alt": "Atelier UniGov — image 22 du dossier Événement organisé",
        "width": 800,
        "height": 632
      },
      {
        "src": "/portfolio/evenement-organise/23-1786622678699.webp",
        "label": "Visuel 23",
        "source": "1786622678699.jpeg",
        "subfolder": "Atelier UniGov",
        "alt": "Atelier UniGov — image 23 du dossier Événement organisé",
        "width": 1280,
        "height": 756
      }
    ]
  }
];

/** Dossiers déjà présentés dans leur propre section de l’accueil (portrait, événements, avis) : absents de l’index des projets. */
// Les chemins des images sont préfixés par le chemin de base (GitHub Pages).
export const portfolioCollections: PortfolioCollection[] = rawCollections.map((collection) => ({
  ...collection,
  photos: collection.photos.map((photo) => ({ ...photo, src: withBase(photo.src) })),
}));

export const hiddenFromProjectIndex = ["photo", "evenement-organise", "avis"];
export const projectCollections = portfolioCollections.filter((collection) => !hiddenFromProjectIndex.includes(collection.slug));
