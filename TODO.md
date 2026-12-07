# TODO — Portfolio NDJOCK Fridolin Elie

## 1. Référence Figma, identité et axe éditorial
- [x] « Je veux exactement qu’il soit comme ceci » : suivre le prototype Figma fourni avec fond blanc, titres noirs et bleus, repères cobalt/jaune, navigation légère et hero à deux colonnes ; ne plus utiliser l’ancienne référence Webflow.
- [x] Garder l’accueil sélectif : présenter quelques dossiers puis conduire vers `/projets`, plutôt que d’afficher les 86 images ensemble.
- [x] Mieux cadrer le portrait principal et ajouter une autre vraie photo de Fridolin dans « À propos », à partir des photos personnelles fournies dans l’archive.
- [x] Faire de cette idée le fil conducteur éditorial du portfolio : « J’intègre l’IA et les outils numériques pour mieux planifier, structurer, concevoir et mettre en œuvre les actions de communication. » Les titres, textes de présentation, expertises et appels à l’action restent cohérents avec cet axe ; remplacer l’ancien accent « technologie » par IA et outils numériques.

## 2. Dossiers, projets mis en avant et photos
- [x] Conserver les neuf dossiers source avec leurs intitulés et sous-dossiers événementiels, sans mélanger les photos ; garder les noms de répertoires source même lorsque le nom éditorial visible est enrichi.
- [x] Intégrer les 86 photos fournies — sans sélection ni images de substitution — dans leurs dossiers respectifs, en conservant les proportions et en optimisant uniquement les copies livrées.
- [x] Préfixer par « Branding — » les noms des projets concernés, sauf « social media » ; conserver la cohérence entre chaque projet et les photos de son dossier d’origine.
- [x] Mettre en avant les trois projets demandés : SOSAN, IAC et JABDEA. Identifier explicitement JABDEA comme « Projet académique » sur la carte de l’index et dans sa fiche détail.
- [x] Montrer à l’index `/projets` les neuf collections avec une couverture, leur nom et le compte d’images ; ouvrir une fiche dédiée depuis chaque carte.
- [x] Dans `/projets/:slug`, montrer toutes les images du dossier complet, conserver les trois groupes de « Événement organisé » et permettre l’agrandissement dans une lightbox avec précédent/suivant, fermeture par Échap et navigation clavier.

## 3. Profil, services et parcours
- [x] Conserver la Licence ESSTIC en Communication des organisations (2022–2025), les outils et les expériences documentées sans inventer de résultats, de niveaux ou de responsabilités.
- [x] Présenter les services sans « Organisation de projets » : communication interne, marketing digital, conception de sites web, outils d’intelligence artificielle, design graphique et communication événementielle.
- [x] « enleve du sens au service et met service en bas mes branding projet » : remplacer le titre « Du sens au support » par « Services » et placer cette section juste après les trois projets mis en avant (SOSAN, IAC et JABDEA).
- [x] « remplace service par competences » : afficher « Compétences » dans le menu, le repère et le titre de la section, en conservant l’ancre `/#services` pour les liens existants.
- [x] « remplace juste la photo de a propos par celle ou je suis en chemise rose assis je regarde la camera avec les badge sur le coup ezt le telephone en main » : demande remplacée par la nouvelle consigne ci-dessous ; le portrait « À propos » utilise désormais la photo debout derrière le cadre « Peace Ambassador ».
- [x] « remplace la photo a propos par celle ou je suis debout en chemise rose je me film derriere un cadre avec ecris ambassadeur de la paix » : utiliser la photo fournie où Fridolin est debout en chemise rose derrière le cadre « Peace Ambassador ».
- [x] « fais defilés plus de met photo sur la photo de la page d'acceuil et enleve le mode noir sur blanc ajoute un carré bleu derriere la photo comme background » : faire défiler trois portraits fournis en couleur dans le hero, retirer la désaturation des photos À propos et projets mis en avant, avec transitions fluides et carré bleu décoratif derrière le portrait.
- [x] Ajouter l’expérience « Chargé de communication chez Intelligence Artificielle Cameroun » ; ne pas inventer sa période lorsque celle-ci n’est pas précisée.
- [x] Garder les coordonnées fournies (`+237 690 29 76 69`, `eliefridolin@mail.com`), les liens WhatsApp et e-mail, et le téléchargement du CV.

## 4. Animations et accessibilité
- [x] « Ajoute des animations, rends-le plus dynamique » : animer l’apparition des contenus et les transitions utiles, sans bloquer l’accès aux informations.
- [x] « une animation smooth avec du mouvement entrant sortant des photos » : remplacer les changements d’images abrupts par des fondus croisés avec un mouvement d’entrée/sortie fluide sur les photos rotatives.
- [x] « aussi une animation pour les sections qui montre les éléments qui se mette en place venant de l'extérieur lorsque qu'on scroll sur chaque section » : faire arriver progressivement les éléments depuis des directions alternées lorsqu’ils entrent dans la zone visible au défilement.
- [x] « lorsqu'on scrolle sur tout le site les information a paraisse au sur et a mesur dans une animation de mouvemant aussi pour rendre le site dynamique et moins statique » : faire apparaître progressivement les contenus au défilement sur l’accueil, l’index des projets, les fiches et le footer, en décalant les éléments et en conservant la préférence `prefers-reduced-motion`.
- [x] « au niveau des projet je veux une animation de mouvement pour que tous les projet defile pour que tous projet apparaissent sur la page » : afficher progressivement les neuf dossiers dans l’index des projets avec un mouvement visible à leur entrée dans la zone de lecture.
- [x] « ton animation n'a pas fonction au fur a mesure qu'on avance sur le site je veux une animation pour afficher les information au fur et a mesure autant de fois lorsque quitte de la page d'acceuil vers le bas et c'est tout » : rejouer les révélations à chaque sortie puis nouvelle entrée dans l’écran, y compris pendant les allers-retours de défilement depuis l’accueil.
- [x] « même l'animation des avis est trop brut fais moi des animation avec du mouvement entrant sortant » : animer les portraits et le contenu des avis en entrée/sortie, avec une transition plus douce.
- [x] Faire défiler automatiquement les images des projets mis en avant sur l’accueil, les couvertures à l’index et dans les fiches projet, ainsi que les photos du collage événementiel ; conserver les liens vers le dossier complet.
- [x] Faire défiler automatiquement les avis et garder des commandes manuelles ; respecter la préférence système `prefers-reduced-motion` en désactivant les animations/carrousels automatiques concernés.
- [x] Conserver les états de focus visibles, l’usage clavier, les commandes tactiles et le chargement différé des galeries secondaires.
- [x] Garder une mise en page lisible sur ordinateur et mobile.
- [x] « met compétence en bleu » : titre de la section « Compétences » affiché en bleu (#2147d5).
- [x] « dans mes réalisations / explorer tous les dossiers, supprime photo, événement organisé et avis » : ces trois dossiers n’apparaissent plus dans « Mes réalisations » ni dans l’index `/projets` (6 dossiers), car ils ont déjà leur section sur l’accueil ; leurs fiches restent accessibles depuis ces sections.
- [x] « annule le défilement, fais une animation comme l’original mais c’est tout le projet qui change (photo et texte) » : les trois cartes de « Mes réalisations » changent de projet entier (photo, catégorie, nombre d’images, titre, lien) toutes les 5 s avec un fondu enchaîné, en alternant SOSAN/IAC/JABDEA puis les trois autres projets.

## 5. Avis et événements
- [x] Ajouter une section « Avis » dans le style du prototype, plus discrète et compacte, avec les trois photos du dossier Avis et des textes courts en défilement automatique et manuel.
- [x] Maintenir une mention claire que les textes sont des propositions fictives à faire valider avant diffusion et que l’attribution individuelle du portrait WhatsApp reste à confirmer.
- [x] Après les avis, présenter le collage des événements avec les noms et les photos des groupes fournis : « Conférence de presse IA », « Atelier de formation AGEYCA » et « Atelier UniGov » ; chaque carte ouvre le dossier complet.
- [x] « remlpace Un dossier. Tout son univers. par Mes realisations ; Des rencontres qui font avancer par evenements organisés en bas de chaque titre sur les evenemt organisés mes le lieu en bas en petit ageyca c'est United Nations Centre for Human Rights and Democracy in Central Africa unigov c'est friedrich ebert stiftung et conférence c'est au bureau regional de l'unesco a yaoundé » : afficher les titres « Mes réalisations » et « Événements organisés », puis le lieu en petit sous chaque intitulé d’événement.

## 6. Contenus, routes et consigne de livraison
- [x] Conserver le français, des métadonnées utiles, le manifeste des routes `/`, `/projets` et `/projets/:slug`, et un texte alternatif contextualisé pour chaque photo.
- [x] Garder le CV fourni et toutes les photos dans leurs dossiers source ; ne pas publier le site sans demande explicite de l’utilisateur.
