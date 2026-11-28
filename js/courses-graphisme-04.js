// =====================================================================
// PÔLE B · GRAPHISME, PAO & PLURIMÉDIA : BLOC 7 (MODULES PROF GRAPH G-17 À G-23)
// =====================================================================
const COURSES_GRAPHISME_P4 = [
  {
    id: "cours-g17-photoshop-mockup", num: "G-17", discipline: "graphisme",
    shortTitle: "Photoshop & Mockup", title: "Photoshop : Délourage, Masques & Mockup Produit",
    blocLabel: "Bloc 7 · Outils Avancés & Plurimédia", domain: "Retouche Non Destructive (Bac Pro RPIP / AMA)", level: "Intermédiaire", duration: "2 h",
    image: "assets/prof-graph/corriges/Cours04_mockup_mug_fini.jpg",
    summary: "Détourer proprement sans gommer les pixels grâce aux masques de fusion et intégrer un visuel client sur un support réel via Objet Dynamique.",
    profGraphFiles: {
      corriges: ["assets/prof-graph/corriges/Cours04_mockup_mug_fini.jpg"],
      exercices: ["assets/prof-graph/exercices/Cours04_Fichiers/objet_a_detourer.jpg", "assets/prof-graph/exercices/Cours04_Fichiers/support_mockup.jpg", "assets/prof-graph/exercices/Cours04_Fichiers/visuel_client.png"]
    },
    theory: [
      { title: "Masque de fusion non destructif", desc: "Peindre en noir pour masquer, en blanc pour révéler. Ne jamais utiliser l'outil Gomme sur l'image originale." },
      { title: "Objet dynamique & déformation", desc: "Convertir le visuel client en Objet Dynamique pour pouvoir le remplacer en 1 clic sans refaire la perspective." },
      { title: "Mode de fusion Produit & ombres", desc: "Appliquer le mode Produit pour conserver les plis, reflets et ombres naturelles du support." },
      { title: "Export client propre", desc: "Conserver le PSD en calques nommés et exporter un aperçu JPEG/PNG calibré sRGB pour validation." }
    ],
    exercise: { title: "Exercice : Mockup Mug & Délourage Produit", instructions: "Détourez objet_a_detourer.jpg au masque de fusion, puis intégrez visuel_client.png sur support_mockup.jpg via Objet Dynamique." },
    correction: {
      student_errors: [{ label: "Pixels détruits à la gomme", detail: "Impossible de rattraper un bord mal détouré." }, { label: "Visuel collé à plat", detail: "Aucun suivi de la courbure ni de l'ombre du mug." }],
      remediations: [{ label: "Masque de fusion systématique", detail: "Affiner les bords avec Sélectionner et masquer." }, { label: "Objet Dynamique + Produit", detail: "Déformer en cylindre puis passer en mode Produit." }],
      grades: { silhouette: 9, structure: 9, valeurs: 9, bords: 9.5, couleur: 9 }
    }
  },
  {
    id: "cours-g18-ia-creative-4d", num: "G-18", discipline: "graphisme",
    shortTitle: "IA Créative 4D", title: "IA Créative & Démarche Responsable (Modèle 4D)",
    blocLabel: "Bloc 7 · Outils Avancés & Plurimédia", domain: "Veille Tech & Droits d'Auteur (ERPC / AMA)", level: "Intermédiaire", duration: "2 h",
    image: "assets/prof-graph/corriges/Cours05_couverture_etendue_corrige.jpg",
    summary: "Encadrer l'usage de l'IA (Firefly, remplissage génératif) selon les 4D : Délégation, Description, Discernement, Démarche responsable.",
    profGraphFiles: {
      corriges: ["assets/prof-graph/corriges/Cours05_couverture_etendue_corrige.jpg"],
      exercices: ["assets/prof-graph/exercices/Cours05_Fichiers/brief_ia_4d.txt", "assets/prof-graph/exercices/Cours05_Fichiers/couverture_serree.jpg"]
    },
    theory: [
      { title: "1. Délégation ciblée", desc: "L'IA sert à étendre un fond perdu ou tester une piste, jamais à remplacer le brief ni la création d'auteur." },
      { title: "2. Description précise", desc: "Formuler un prompt structuré (sujet, lumière, cadrage, palette) sans copier le style d'un artiste vivant." },
      { title: "3. Discernement technique", desc: "Contrôler les artefacts, la résolution (300 DPI réel) et la cohérence typographique avant tout envoi." },
      { title: "4. Démarche responsable", desc: "Vérifier les droits d'utilisation commerciale (Firefly entraîné sur Adobe Stock) et tracer l'usage." }
    ],
    exercise: { title: "Exercice : Extension de Fond Perdu 3 mm par IA", instructions: "À partir de couverture_serree.jpg et brief_ia_4d.txt, étendez les bords par remplissage génératif pour obtenir 3 mm de fond perdu." },
    correction: {
      student_errors: [{ label: "Image basse définition étirée", detail: "Flou visible à l'impression 300 DPI." }, { label: "Aucune vérification des droits", detail: "Utilisation d'un générateur non commercialisable." }],
      remediations: [{ label: "Contrôle 300 DPI à 100%", detail: "Vérifier la netteté des zones générées." }, { label: "Grille 4D documentée", detail: "Noter l'outil et le motif d'usage dans le dossier." }],
      grades: { silhouette: 8.5, structure: 9, valeurs: 9, bords: 9, couleur: 9 }
    }
  },
  {
    id: "cours-g19-brochure-indesign", num: "G-19", discipline: "graphisme",
    shortTitle: "Brochure 8 pages", title: "Mise en Page Multipage : Brochure 8 Pages InDesign",
    blocLabel: "Bloc 7 · Outils Avancés & Plurimédia", domain: "Édition & Imposition (Bac Pro RPIP / ERPC)", level: "Avancé", duration: "4 h",
    image: "assets/planche_pedagogique_edge_control.jpg",
    summary: "Construire une brochure 8 pages fiable : gabarits A-Parent, foliotage automatique, styles de paragraphe et export PDF/X-4 en pages simples.",
    theory: [
      { title: "Multiple de 4 pages", desc: "Une brochure piquée à cheval compte toujours un multiple de 4 pages (8, 12, 16) pour le pliage." },
      { title: "Gabarits & foliotage", desc: "Placer les numéros de page automatiques et repères de marge dans le gabarit parent." },
      { title: "Styles de paragraphe & caractère", desc: "Proscrire le formatage manuel : utiliser des styles liés pour garantir l'homogénéité." },
      { title: "Export PDF/X-4 pages simples", desc: "Exporter en pages simples avec 3 mm de fond perdu et laisser l'imposeur RIP assembler les cahiers." }
    ],
    exercise: { title: "Exercice : Mini-Catalogue 8 Pages", instructions: "Créez un document InDesign 8 pages A5 en vis-à-vis avec gabarit, foliotage, 3 styles de texte et export PDF/X-4." },
    correction: {
      student_errors: [{ label: "Export en planches", detail: "Bloque l'imposition automatique chez l'imprimeur." }, { label: "Foliotage tapé à la main", detail: "Erreurs dès qu'une page est déplacée." }],
      remediations: [{ label: "Cocher Pages (pas Planches)", detail: "Vérifier l'export dans Acrobat avant envoi." }, { label: "Caractère spécial Numéro de page", detail: "Insérer dans le gabarit A-Parent." }],
      grades: { silhouette: 9, structure: 9.5, valeurs: 8.5, bords: 9, couleur: 9 }
    }
  },
  {
    id: "cours-g20-devis-chiffrage", num: "G-20", discipline: "graphisme",
    shortTitle: "Devis & Chiffrage", title: "Devis, Chiffrage, Imposition & Calcul de Gâche",
    blocLabel: "Bloc 7 · Outils Avancés & Plurimédia", domain: "Gestion de Production (BTS ERPC / RPIP)", level: "Avancé", duration: "4 h",
    image: "assets/planche_pedagogique_textures_brosses.jpg",
    summary: "Choisir entre impression numérique et offset, calculer le nombre de poses par feuille machine, la gâche papier et rédiger un devis clair.",
    theory: [
      { title: "Numérique vs Offset", desc: "Petits tirages (< 500 ex.) et données variables en numérique ; grands tirages en offset." },
      { title: "Calcul d'imposition", desc: "Optimiser les poses sur SRA3 (320×450 mm) ou B2 en gardant la prise de pinces et les fonds perdus." },
      { title: "Gâche papier & façonnage", desc: "Ajouter 5 à 10 % de feuilles de calage selon la complexité (rainage, découpe, pelliculage)." },
      { title: "Devis & BAT contractuel", desc: "Détailler format, papier (grammage), tirage, finition, délai et joindre le BAT signé." }
    ],
    exercise: { title: "Exercice : Chiffrage 1000 Flyers A5", instructions: "Calculez le nombre de poses sur SRA3, la gâche et rédigez le devis + BAT technique pour 1000 flyers A5 recto-verso 300g." },
    correction: {
      student_errors: [{ label: "Oubli de la prise de pinces", detail: "Poses impossibles à imprimer sur la presse." }, { label: "Devis sans grammage ni délai", detail: "Litige client en cas de réclamation." }],
      remediations: [{ label: "Marge technique 10 mm", detail: "Toujours déduire les bords non imprimables." }, { label: "Fiche technique complète", detail: "Format fini, papier, couleurs, finition, délai." }],
      grades: { silhouette: 8.5, structure: 9.5, valeurs: 8.5, bords: 9, couleur: 9 }
    }
  },
  {
    id: "cours-g21-web-ui-design", num: "G-21", discipline: "graphisme",
    shortTitle: "Web & UI Design", title: "Déclinaison Multicanal, Réseaux Sociaux & Maquette UI",
    blocLabel: "Bloc 7 · Outils Avancés & Plurimédia", domain: "Design Numérique & Accessibilité (WCAG 2.2)", level: "Intermédiaire", duration: "4 h",
    image: "assets/mockup_plateforme_web_la_croisee_des_arts.jpg",
    summary: "Adapter une identité print au web et mobile : formats réseaux sociaux, composants Figma réutilisables et contraste WCAG 2.2.",
    theory: [
      { title: "Formats écrans & ratios", desc: "Décliner en 1:1 (1080×1080), 4:5 (1080×1350), 9:16 (1080×1920) et desktop 1440 px." },
      { title: "Auto-layout & composants", desc: "Concevoir des boutons et cartes modulaires adaptables du mobile (375 px) au desktop." },
      { title: "Accessibilité WCAG 2.2", desc: "Contraste texte >= 4.5:1 et zones tactiles >= 44×44 px sur mobile." },
      { title: "Export léger WebP / SVG", desc: "Exporter les icônes en SVG et les photos en WebP optimisé (< 200 Ko)." }
    ],
    exercise: { title: "Exercice : Pack Social + Maquette Mobile", instructions: "Déclinez un visuel d'atelier en 1 post 4:5 + 1 maquette mobile (375 px) respectant un contraste >= 4.5:1." },
    correction: {
      student_errors: [{ label: "Texte trop petit sur mobile", detail: "Illisible sous 14 px sur smartphone." }, { label: "Contraste insuffisant", detail: "Texte gris clair illisible sur fond sombre." }],
      remediations: [{ label: "Corps 16 px minimum", detail: "Tester le prototype à taille réelle." }, { label: "Vérificateur de contraste", detail: "Valider ratio AA >= 4.5:1." }],
      grades: { silhouette: 9, structure: 9.5, valeurs: 9, bords: 9, couleur: 9 }
    }
  },
  {
    id: "cours-g22-video-davinci", num: "G-22", discipline: "graphisme",
    shortTitle: "Vidéo DaVinci", title: "Montage Vidéo & Teaser Produit (DaVinci Resolve)",
    blocLabel: "Bloc 7 · Outils Avancés & Plurimédia", domain: "Communication Plurimédia (RPIP A / ERPC A)", level: "Intermédiaire", duration: "2 h",
    image: "assets/atelier_demo_digital_painting.jpg",
    summary: "Monter un teaser produit dynamique de 15 à 20 secondes en 16:9 et 9:16 avec titrage animé, mixage audio et export MP4 H.264.",
    theory: [
      { title: "Rythme & découpage court", desc: "Accroche visuelle dès les 2 premières secondes, plans de 1,5 à 3 secondes." },
      { title: "Formats 16:9 & 9:16", desc: "Garder titres et sujets dans la zone de sécurité centrale pour éviter les coupes UI." },
      { title: "Titrage & charte graphique", desc: "Réutiliser les polices et couleurs de la marque avec un fond ou ombre de lisibilité." },
      { title: "Niveaux audio & export MP4", desc: "Normaliser la voix (-6 dB) et la musique (-18 dB), exporter en H.264 1080p." }
    ],
    exercise: { title: "Exercice : Teaser Salon 15 Secondes", instructions: "Montez 4 plans ou visuels fixes animés avec 2 titres et une piste sonore, exportés en MP4 H.264." },
    correction: {
      student_errors: [{ label: "Musique plus forte que la voix", detail: "Message incompréhensible." }, { label: "Titres collés aux bords", detail: "Masqués par l'interface des réseaux." }],
      remediations: [{ label: "Mixage voix -6 dB / musique -18 dB", detail: "Écouter au casque avant export." }, { label: "Marges de sécurité 10%", detail: "Centrer les textes clés." }],
      grades: { silhouette: 8.5, structure: 9, valeurs: 8.5, bords: 9, couleur: 9 }
    }
  },
  {
    id: "cours-g23-oral-jury", num: "G-23", discipline: "graphisme",
    shortTitle: "Oral Blanc Jury", title: "Soutenance Orale, Dossier PFMP & Préparation Jury",
    blocLabel: "Bloc 7 · Outils Avancés & Plurimédia", domain: "Épreuves E3 / E6 & Stage (Bac Pro / BTS)", level: "Avancé", duration: "2 h",
    image: "assets/studio_dessin_interactif_chrono_croisee.jpg",
    summary: "Structurer une soutenance claire de 10 minutes devant un jury ou un client : contexte, contraintes techniques, choix graphiques et bilan.",
    theory: [
      { title: "Trame en 10 minutes", desc: "2 min entreprise/contexte, 5 min 2 projets techniques détaillés, 3 min bilan et compétences." },
      { title: "Vocabulaire professionnel", desc: "Parler en termes exacts : CMJN, 300 DPI, fonds perdus, CutContour, PDF/X-4, gâche." },
      { title: "Support visuel épuré", desc: "Peu de texte par diapositive : montrer les étapes (croquis, V01, BAT final, photo imprimée)." },
      { title: "Répondre aux questions", desc: "Justifier chaque choix (format, police, papier, délai) calmement et avec honnêteté." }
    ],
    exercise: { title: "Exercice : Pitch 5 Minutes d'un Projet", instructions: "Préparez 5 diapositives présentant un projet réalisé (brief, contrainte technique, solution, résultat final) et déposez le PDF." },
    correction: {
      student_errors: [{ label: "Diapositives surchargées de texte", detail: "Le jury lit au lieu d'écouter." }, { label: "Oubli des contraintes techniques", detail: "Présentation purement esthétique sans prépresse." }],
      remediations: [{ label: "1 idée + 1 visuel par slide", detail: "Maximum 15 mots par diapositive." }, { label: "Citer 3 normes vérifiées", detail: "Résolution, fond perdu, profil couleur." }],
      grades: { silhouette: 9, structure: 9.5, valeurs: 9, bords: 9, couleur: 9 }
    }
  }
];
