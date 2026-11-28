// =====================================================================
// ECOLES COMPLEMENTAIRES (GRAND EST & RESEAUX DESIGN / MODE / PACKAGING)
// =====================================================================

const SCHOOLS_EXTRA_DATA = [
  {
    nom: "École Supérieure de Design de Troyes (Y Schools)", url: "https://www.ecolededesign.fr/", categorie: "École Supérieure de Design (Visé MESR)", statut: "prive",
    secteur: "grand-est", secteurs: ["grand-est"], ville: "Troyes", diplomes: ["Bachelor Design Graphique (Visé)", "Bac+5 Design Global (Visé)"],
    tarif: "7 500 € à 9 500 € / an (Boursiers CROUS éligibles · 0 € en alternance)",
    pourquoiTarif: "Établissement associatif reconnu d'intérêt général : éligible aux bourses CROUS en initial et pris en charge par l'entreprise en alternance sur les dernières années.",
    cursus: "Design Graphique & Direction Artistique, Design Global (Produit, Espace, Service, Numérique)"
  },
  {
    nom: "EFET Créa (EFET Studio Créa)", url: "https://www.efet-crea.fr/", categorie: "École Supérieure de Design & Création (RNCP)", statut: "prive",
    secteur: "multi-campus", secteurs: ["multi-campus", "ile-de-france", "auvergne-rhone-alpes", "nouvelle-aquitaine", "grand-est", "ouest", "occitanie-sud"], ville: "Paris, Reims, Lyon, Bordeaux, Nantes, Toulouse, etc.", diplomes: ["Bachelors RNCP Niv. 6", "Mastères RNCP Niv. 7"],
    tarif: "7 100 € à 9 485 € / an (Alternance possible)",
    pourquoiTarif: "École supérieure privée : les frais financent les studios de création et ateliers (allégement ou prise en charge OPCO en contrat d'alternance).",
    cursus: "Design Graphique & Numérique, Direction Artistique, Création Digitale & IA, Architecture d'Intérieur, Photographie Numérique"
  },
  {
    nom: "ESIReims (École d'Ingénieurs Packaging · URCA)", url: "https://www.univ-reims.fr/esireims/", categorie: "École Publique d'Ingénieurs (CTI · URCA)", statut: "public",
    secteur: "grand-est", secteurs: ["grand-est"], ville: "Reims", diplomes: ["Diplôme d'Ingénieur CTI (Emballage & Packaging)"],
    tarif: "~600 € / an (Droits nationaux Ingénieur Public · 0 € boursiers)",
    pourquoiTarif: "École publique interne à l'Université de Reims Champagne-Ardenne : tarifs nationaux réglementés fixés par le Ministère.",
    cursus: "Ingénieur Emballage et Conditionnement (Packaging, matériaux, conception industrielle), Énergétique, Génie Urbain"
  },
  {
    nom: "ESMOD", url: "https://www.esmod.com/", categorie: "École Supérieure des Arts & Techniques de la Mode", statut: "prive",
    secteur: "multi-campus", secteurs: ["multi-campus", "ile-de-france", "auvergne-rhone-alpes", "nouvelle-aquitaine", "ouest", "hauts-de-france"], ville: "Paris, Lyon, Bordeaux, Rennes, Roubaix", diplomes: ["Bachelor RNCP Niv. 6", "Diplôme Visé Bac+5"],
    tarif: "~12 500 € à 12 850 € / an (+ pack matériel 1re année)",
    pourquoiTarif: "Établissement privé hors contrat spécialisé : les frais financent les ateliers de stylisme/modélisme, équipements couture et défilés de fin d'études.",
    cursus: "Fashion Design (Styliste Designer Mode, Modélisme) et Fashion Business (Marketing, Communication, Direction Création Mode)"
  },
  {
    nom: "Institut Catholique de Paris (Campus de Reims)", url: "https://www.icp.fr/", categorie: "Établissement Privé d'Intérêt Général (EESPIG)", statut: "prive",
    secteur: "grand-est", secteurs: ["grand-est"], ville: "Reims", diplomes: ["Licences (Info-Com, Droit, Sciences Sociales)", "Prépa CELSA", "Masters"],
    tarif: "Tarif modulé selon revenus (~4 700 € à 11 000 € / an · Réduction boursiers CROUS)",
    pourquoiTarif: "Établissement EESPIG à but non lucratif : les droits de scolarité sont calculés selon le revenu fiscal du foyer avec bourses internes et réduction CROUS.",
    cursus: "Licence Information et Communication (Médias, Humanités), Prépa concours CELSA, Droit, Sciences Sociales, Histoire et Masters"
  },
  {
    nom: "ISA (Institut Supérieur d'Audiovisuel)", url: "https://www.isa-paris.com/", categorie: "École Privée Audiovisuel 100% Alternance", statut: "prive",
    secteur: "multi-campus", secteurs: ["multi-campus", "ile-de-france", "auvergne-rhone-alpes", "nouvelle-aquitaine", "ouest", "hauts-de-france", "occitanie-sud"], ville: "Paris, Lyon, Bordeaux, Lille, Nantes, Toulouse, Aix", diplomes: ["BTS Métiers de l'Audiovisuel", "Bachelors & Mastères"],
    tarif: "0 € en Alternance (Prise en charge OPCO + Salaire alternant)",
    pourquoiTarif: "Tous les cursus (BTS, Bachelor, Mastère) se font intégralement en alternance : scolarité financée par l'entreprise d'accueil et l'OPCO.",
    cursus: "BTS Métiers de l'Audiovisuel (Image, Son, Montage, Production), Bachelor & Mastère Production et Réalisation Audiovisuelle, Son & Musique"
  },
  {
    nom: "Lycée Jean-Baptiste Colbert (Reims)", url: "https://lyc-colbert-reims.monbureaunumerique.fr/", categorie: "Lycée Public · Prépa Arts Plastiques (Parcoursup)", statut: "public",
    secteur: "grand-est", secteurs: ["grand-est"], ville: "Reims", diplomes: ["CPES-CAAP (Prépa Arts Plastiques)", "Option Arts Plastiques"],
    tarif: "0 € / an (Gratuit · Lycée public)",
    pourquoiTarif: "Établissement public de l'Éducation nationale : scolarité gratuite (recrutement sur Parcoursup pour la classe préparatoire post-bac).",
    cursus: "CPES-CAAP (Classe Préparatoire aux Études Supérieures - Classe d'Approfondissement en Arts Plastiques) et préparation aux écoles d'art"
  },
  {
    nom: "Le Géant des Beaux-Arts (Reims & En ligne)", url: "https://www.geant-beaux-arts.fr/", categorie: "Fournisseur Matériel Beaux-Arts & Dessin", statut: "plateforme",
    secteur: "grand-est", secteurs: ["grand-est", "en-ligne"], ville: "Reims (1 rue des Romains) & En ligne", diplomes: ["Matériel Atelier", "Papiers & Pigments"],
    tarif: "Accès gratuit en magasin & en ligne (Retrait magasin Reims gratuit)",
    pourquoiTarif: "Magasin spécialisé et boutique en ligne de fournitures artistiques (crayons, fusains, papiers 300g, aquarelle, encres, encadrement).",
    cursus: "Équipement complet pour le dessin d'observation, la peinture, l'illustration et les dossiers d'admission (click & collect Reims)"
  },
  {
    nom: "Lycée des Métiers Charles de Gaulle (Chaumont)", url: "https://www.lyceecdg52.com/", categorie: "Lycée Public des Métiers Design & Graphisme", statut: "public",
    secteur: "grand-est", secteurs: ["grand-est"], ville: "Chaumont (Ac. de Reims)", diplomes: ["DN MADe (Graphisme & Signalétique)", "DSAA Design Graphique", "STD2A"],
    tarif: "0 € / an (Gratuit hors CVEC ~103 € · Parcoursup)",
    pourquoiTarif: "Établissement public de l'Éducation nationale (académie de Reims) dispensant des formations publiques d'arts appliqués et de design bois.",
    cursus: "Bac STD2A, DN MADe (Graphisme Identité & Édition, Signalétique & Scénographie), DSAA Design Graphique et Médiation Culturelle, Design du Bois"
  },
  {
    nom: "Lycée et Centre de Formation Saint-Michel (Reims)", url: "https://www.groupesaintmichel.fr/", categorie: "Lycée sous contrat & Centre de Formation", statut: "prive",
    secteur: "grand-est", secteurs: ["grand-est"], ville: "Reims", diplomes: ["BTS Communication", "Bachelors Marketing & Communication", "Titres Pro"],
    tarif: "Contribution familiale (Lycée) · 0 € en Alternance (OPCO)",
    pourquoiTarif: "Lycée privé sous contrat d'association et centre de formation proposant BTS et Bachelors en formation initiale ou en alternance rémunérée.",
    cursus: "BTS Communication, Bachelor Responsable Projet Marketing et Communication, Gestion, Commerce et Management"
  },
  {
    nom: "Saint-Jean Sup (Groupe de La Salle Reims)", url: "https://www.groupedelasalle-reims.com/", categorie: "Enseignement Supérieur sous contrat (DN MADE)", statut: "prive",
    secteur: "grand-est", secteurs: ["grand-est"], ville: "Reims", diplomes: ["DN MADE Numérique (UX Design · Grade Licence)", "BTS Audiovisuel"],
    tarif: "Contribution familiale modérée (Sous contrat · Bourses & Alternance éligibles)",
    pourquoiTarif: "Établissement privé sous contrat d'association avec l'État : ouvre droit aux bourses du CROUS en initial et à la gratuité en alternance.",
    cursus: "DN MADE Mention Numérique (Parcours Design de message plurimédia - UX Design), BTS Métiers de l'Audiovisuel"
  },
  {
    nom: "UFR Lettres et Sciences Humaines (URCA)", url: "https://www.univ-reims.fr/", categorie: "Université Publique (Parcoursup)", statut: "public",
    secteur: "grand-est", secteurs: ["grand-est"], ville: "Reims (Croix-Rouge) & Troyes", diplomes: ["Licences (Grade Licence)", "Masters"],
    tarif: "~178 € / an (0 € boursiers · Droits nationaux universitaires)",
    pourquoiTarif: "Composante publique de l'Université de Reims Champagne-Ardenne : droits nationaux fixés par le Ministère et exonération pour les boursiers.",
    cursus: "Licences et Masters en Arts, Lettres, Langues, Histoire, Psychologie, Sociologie et Sciences Humaines"
  },
  {
    nom: "CMA Formation · CFA Artisanat (Marne / Reims)", url: "https://www.cma-grandest.fr/", categorie: "CFA Artisanat & Métiers d'Art (Alternance)", statut: "cfa",
    secteur: "grand-est", secteurs: ["grand-est"], ville: "Reims (68 bd Lundy) & Marne", diplomes: ["CAP à Bac+3 Artisanat", "Apprentissage OPCO"],
    tarif: "0 € + Salarié Rémunéré (Apprentissage)",
    pourquoiTarif: "Centre de Formation d'Apprentis de la Chambre de Métiers et de l'Artisanat : formation financée par l'OPCO et salaire versé à l'apprenti.",
    cursus: "Filières artisanales, fabrication, métiers d'art et services en apprentissage du CAP au Bac+3",
    jpo: {
      dates: "Sam. 23 janvier 2027 (Journée Portes Ouvertes Nationale CMA Formation)",
      lieu: "CMA Marne, 68 boulevard Lundy, 51100 Reims",
      modalite: "Découverte des filières artisanales, ateliers et contrats d'alternance (03 26 40 64 94)",
      hasConfirmedDate: true,
      sortDate: "2027-01-23"
    }
  },
  {
    nom: "GRETA-CFA de la Marne (Reims)", url: "https://www.gretamarne.com/", categorie: "Formation Continue, Artisanat & PAO (CPF / OPCO)", statut: "cpf", cpf: true,
    secteur: "grand-est", secteurs: ["grand-est"], ville: "Reims (20 rue des Augustins) & Marne", diplomes: ["CAP / Bac Pro", "Titres Pro", "Certifications PAO"],
    tarif: "Finançable CPF, OPCO, France Travail ou Alternance",
    pourquoiTarif: "Réseau public de formation pour adultes de l'académie de Reims : parcours pris en charge selon le statut (salarié, alternant, demandeur d'emploi, CPF).",
    cursus: "Artisanat, Métiers d'Art, Industries Graphiques, PAO (Photoshop, Illustrator, InDesign) et reconversions professionnelles",
    jpo: {
      dates: "Mercredis de l'alternance, forums d'orientation et permanences toute l'année",
      lieu: "20 rue des Augustins, 51100 Reims (+ lycées partenaires)",
      modalite: "Agenda et inscriptions sur gretamarne.com ou 03 26 84 55 40",
      hasConfirmedDate: false,
      sortDate: "2027-02-01"
    }
  }
];

if (typeof window !== 'undefined') {
  window.SCHOOLS_EXTRA_DATA = SCHOOLS_EXTRA_DATA;
  window.ORIENTATION_A_CONNAITRE = [
    {
      nom: "Académie de Reims",
      tag: "Rectorat & Orientation",
      url: "https://www.ac-reims.fr/",
      detail: "Portail officiel de l'académie (calendriers scolaires, JPO, examens, bourses et affectation)."
    },
    {
      nom: "Campus Connectés (Grand Est)",
      tag: "Tiers-lieu d'études",
      url: "https://www.ac-reims.fr/",
      detail: "Tiers-lieux labellisés (Vitry-le-François, Chaumont...) pour suivre des études supérieures à distance avec tutorat de proximité."
    },
    {
      nom: "CIO (Centres d'Information et d'Orientation)",
      tag: "Service public gratuit",
      url: "https://www.ac-reims.fr/",
      detail: "Entretiens gratuits avec les psychologues de l'Éducation nationale pour construire son projet d'orientation et ses vœux."
    },
    {
      nom: "Info Jeunes Grand Est (Reims)",
      tag: "12-30 ans · Vie & Études",
      url: "https://www.info-jeunes-grandest.fr/",
      detail: "Accueil et info (rue de Talleyrand à Reims & en ligne) : orientation, jobs, logement, bourses, santé et mobilité."
    },
    {
      nom: "Mission Orientation · Orient'Est",
      tag: "Région Grand Est",
      url: "https://www.orientest.fr/",
      detail: "Portail régional officiel des métiers, formations, salons et journées portes ouvertes en Grand Est."
    },
    {
      nom: "Parcoursup",
      tag: "Admission Supérieur",
      url: "https://www.parcoursup.gouv.fr/",
      detail: "Plateforme nationale de préinscription en 1re année de l'enseignement supérieur (DN MADE, BUT, BTS, Licences, CPES)."
    },
    {
      nom: "Projet AILES (Académie de Reims & URCA)",
      tag: "Transition Lycée → Sup",
      url: "https://www.univ-reims.fr/",
      detail: "Accompagnement à l'Intégration des Lycéens dans l'Enseignement Supérieur : ambassadeurs, immersions, parrainage et lutte contre l'autocensure."
    },
    {
      nom: "Services de la Réussite Étudiante (URCA)",
      tag: "Accompagnement & Tutorat",
      url: "https://www.univ-reims.fr/",
      detail: "Dispositifs d'accueil, tutorat, méthodologie et accompagnement personnalisé pour réussir sa Licence et son parcours universitaire."
    }
  ];
}
