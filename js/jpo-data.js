// =====================================================================
// CALENDRIER VERIFIE DES JOURNEES PORTES OUVERTES (JPO 2026-2027)
// Sources officielles verifiees (ecoles, ONISEP, sites etablissements)
// =====================================================================

const SCHOOLS_JPO_DATA = {
  "École Estienne (ESAIG Paris)": {
    dates: "Ven. 29 et sam. 30 janvier 2027 · 9h00-17h00",
    lieu: "18 bd Auguste Blanqui, 75013 Paris",
    modalite: "Entree libre ou inscription selon affluence (voir site officiel)",
    hasConfirmedDate: true,
    sortDate: "2027-01-29"
  },
  "GOBELINS Paris & Annecy (Initial, Alternance & CPF)": {
    dates: "Ven. 29 et sam. 30 janvier 2027 · 10h00-18h00",
    lieu: "Paris (Saint-Marcel 13e & Gambetta 20e) · Annecy a confirmer",
    modalite: "Presentation des filieres Animation, Design graphique et Jeu video",
    hasConfirmedDate: true,
    sortDate: "2027-01-29"
  },
  "École Duperré": {
    dates: "Ven. 29 et sam. 30 janvier 2027 · 9h00-17h00",
    lieu: "11 rue Dupetit-Thouars, 75003 Paris",
    modalite: "Decouverte des formations DN MADE et DSAA",
    hasConfirmedDate: true,
    sortDate: "2027-01-29"
  },
  "École Boulle": {
    dates: "Ven. 29 et sam. 30 janvier 2027 · 9h00-17h00 (derniere entree 16h)",
    lieu: "9-21 rue Pierre Bourdan, 75012 Paris",
    modalite: "Inscription / billetterie en ligne generalement requise",
    hasConfirmedDate: true,
    sortDate: "2027-01-29"
  },
  "ENSAAMA (Olivier de Serres)": {
    dates: "Periode habituelle : fin janvier / debut fevrier 2027 (dates en cours)",
    lieu: "63-65 rue Olivier de Serres, 75015 Paris",
    modalite: "Consulter le site officiel pour l'ouverture des creneaux",
    hasConfirmedDate: false,
    sortDate: "2027-01-31"
  },
  "ENSAD (Arts Décoratifs Paris)": {
    dates: "Periode habituelle : fin janvier 2027",
    lieu: "31 rue d'Ulm, 75005 Paris",
    modalite: "Verifier le calendrier d'hiver sur ensad.fr",
    hasConfirmedDate: false,
    sortDate: "2027-01-31"
  },
  "Beaux-Arts de Paris (ENSBA)": {
    dates: "Periode habituelle : fin janvier / debut fevrier 2027",
    lieu: "14 rue Bonaparte, 75006 Paris",
    modalite: "Conferences et expositions publiques toute l'annee",
    hasConfirmedDate: false,
    sortDate: "2027-02-01"
  },
  "HEAR (Haute École des Arts du Rhin)": {
    dates: "Periode habituelle : debut fevrier 2027",
    lieu: "Strasbourg (1 rue de l'Academie) & Mulhouse",
    modalite: "Consulter l'agenda officiel sur hear.fr",
    hasConfirmedDate: false,
    sortDate: "2027-02-05"
  },
  "ANRT (Atelier National de Recherche Typographique)": {
    dates: "Sam. 6 fevrier 2027 · 10h00-18h00 (JPO ENSAD Nancy / Campus Artem)",
    lieu: "Campus Artem, 1 place Charles Cartier-Bresson, 54000 Nancy",
    modalite: "Entree libre, visites guidees des ateliers et presentation ANRT",
    hasConfirmedDate: true,
    sortDate: "2027-02-06"
  },
  "ÉESI (École Européenne Supérieure de l'Image)": {
    dates: "Periode habituelle : entre janvier et mars 2027",
    lieu: "Angouleme & Poitiers",
    modalite: "Consulter eesi.eu a l'approche de l'hiver",
    hasConfirmedDate: false,
    sortDate: "2027-02-15"
  },
  "EMCA Angoulême": {
    dates: "Sam. 5 dec. 2026 · Sam. 6 fev. 2027 · Sam. 6 mars 2027 (10h-17h)",
    lieu: "Chateau Dampierre, 1 rue de la Charente, Angouleme",
    modalite: "Conferences, visites d'ateliers et projections etudiantes",
    hasConfirmedDate: true,
    sortDate: "2026-12-05"
  },
  "CFA Grafipolis": {
    dates: "Sam. 5 decembre 2026 · 9h00-13h00 (+ mercredis de l'info)",
    lieu: "Nantes (Pôle des arts graphiques)",
    modalite: "Autres dates 2027 publiees au fil de l'eau sur grafipolis.fr",
    hasConfirmedDate: true,
    sortDate: "2026-12-05"
  },
  "École Émile Cohl": {
    dates: "Sam. 5 dec. 2026 (Lyon & Angouleme) · Sam. 16 jan. & Sam. 6 fev. 2027 (Lyon, 9h-17h)",
    lieu: "Lyon & Angouleme",
    modalite: "Sur inscription en ligne · Cours d'immersion gratuits sur reservation",
    hasConfirmedDate: true,
    sortDate: "2026-12-05"
  },
  "La Poudrière": {
    dates: "Pas de JPO grand public classique (evenements Cartoucherie / Festival d'un Jour en mars)",
    lieu: "Bourg-les-Valence (La Cartoucherie)",
    modalite: "Decouverte lors des rendez-vous du pole image animee",
    hasConfirmedDate: false,
    sortDate: "2027-03-15"
  },
  "Rubika (Supinfocom / Supinfogame)": {
    dates: "Periode habituelle : janvier / fevrier 2027",
    lieu: "La Serre Numerique, Valenciennes",
    modalite: "Inscription via billetterie en ligne sur rubika-edu.com",
    hasConfirmedDate: false,
    sortDate: "2027-02-01"
  },
  "École de Condé": {
    dates: "Paris : Sam. 12 dec. 2026 (14h-18h) · Ven. 29 & Sam. 30 jan. 2027 · Sam. 20 mars 2027",
    lieu: "Multi-campus (Paris, Lyon, Bordeaux, Nancy, Nice, Toulouse, Rennes)",
    modalite: "Inscription prealable obligatoire en ligne sur ecoles-conde.com",
    hasConfirmedDate: true,
    sortDate: "2026-12-12"
  },
  "ESMA (Métiers Artistiques)": {
    dates: "Sam. 5 dec. 2026 (Toulouse, Bordeaux, Lyon) · Sam. 12 dec. 2026 (Montpellier, Rennes, Nantes) · 9h-17h",
    lieu: "Campus ESMA nationaux",
    modalite: "Stages decouverte egalement programmes de decembre 2026 au printemps 2027",
    hasConfirmedDate: true,
    sortDate: "2026-12-05"
  },
  "Brassart": {
    dates: "Sam. 28 nov. 2026 (9h30-17h) · Mer. 9 dec. 2026 (Atelier 13h30-17h & Soiree JPO 18h-20h a Strasbourg) · Mer. 30 juin 2027 (Immersion)",
    lieu: "15 campus en France (Grand Est : 26 bd du President Wilson, Strasbourg)",
    modalite: "Inscription en ligne conseillee sur brassart.fr (hors Parcoursup)",
    hasConfirmedDate: true,
    sortDate: "2026-12-09"
  },
  "New3dge": {
    dates: "Ven. 4 dec. 2026 (Concept Art) + 2 JPO par mois sur le campus",
    lieu: "13 rue Rosenwald, 75015 Paris",
    modalite: "Inscription obligatoire en ligne sur new3dge.com",
    hasConfirmedDate: true,
    sortDate: "2026-12-04"
  },
  "Penninghen": {
    dates: "Sam. 5 decembre 2026 · 10h00-18h30",
    lieu: "Campus Le Delta, 16 rue Claude Bernard, 75005 Paris",
    modalite: "Expositions 1re annee, conferences et ateliers immersifs",
    hasConfirmedDate: true,
    sortDate: "2026-12-05"
  },
  "CESAN": {
    dates: "Periode habituelle : fevrier 2027",
    lieu: "11 rue des Bluets, 75011 Paris",
    modalite: "Consulter l'agenda en ligne sur cesan.fr",
    hasConfirmedDate: false,
    sortDate: "2027-02-15"
  },
  "Artline": {
    dates: "JPO virtuelles regulieres toute l'annee (Discord / plateforme dediee)",
    lieu: "100% en ligne",
    modalite: "Inscription obligatoire en ligne pour recevoir les acces",
    hasConfirmedDate: false,
    sortDate: "2026-12-15"
  },
  "Lycée Polyvalent Georges Brière": {
    dates: "Periode habituelle : debut mars (dates 2027 publiees debut 2027)",
    lieu: "Reims (Lycee des metiers du graphisme)",
    modalite: "Consulter lycee-georges-briere.fr pour la date exacte 2027",
    hasConfirmedDate: false,
    sortDate: "2027-03-06"
  },
  "IUT de Troyes (BUT MMI · URCA)": {
    dates: "Sam. 30 janvier 2027 (JPO Universite de Reims Champagne-Ardenne)",
    lieu: "Campus Reims & IUT de Troyes (9 rue de Quebec, 10000 Troyes)",
    modalite: "JPO URCA a ne pas rater · Consulter univ-reims.fr / iut-troyes.univ-reims.fr",
    hasConfirmedDate: true,
    sortDate: "2027-01-30"
  },
  "MJM Graphic Design (Campus de Reims)": {
    dates: "Ven. 12 et sam. 13 fevrier 2027 · 10h00-18h00",
    lieu: "78 rue Gambetta, 51454 Reims",
    modalite: "Entree libre et gratuite (inscription en ligne conseillee sur mjm-design.com)",
    hasConfirmedDate: true,
    sortDate: "2027-02-12"
  },
  "e-artsup": {
    dates: "JPO, immersions et ateliers reguliers tout au long de l'annee selon les 11 campus",
    lieu: "Paris, Strasbourg, Lyon, Bordeaux, Lille, Nantes, Toulouse, Tours, Montpellier, Nice, Marseille",
    modalite: "Inscription obligatoire sur l'agenda officiel e-artsup.net",
    hasConfirmedDate: false,
    sortDate: "2026-12-12"
  },
  "École Blot (Reims)": {
    dates: "Visites et rendez-vous d'orientation sur demande (calendrier JPO sur ecole-blot.com)",
    lieu: "76 rue du Docteur Lemoine, 51100 Reims",
    modalite: "Consulter ecole-blot.com ou contacter le 03 52 74 14 30",
    hasConfirmedDate: false,
    sortDate: "2027-02-01"
  },
  "ÉSAD de Reims": {
    dates: "Sam. 16 janvier 2027 · 10h00-18h00",
    lieu: "3 rue Marguerite Yourcenar, Port Colbert, 51100 Reims",
    modalite: "Visite des plateaux techniques, travaux etudiants et echanges Parcoursup",
    hasConfirmedDate: true,
    sortDate: "2027-01-16"
  },
  "École Supérieure de Design de Troyes (Y Schools)": {
    dates: "Periode habituelle : fin janvier / debut fevrier et mars 2027",
    lieu: "Abbaye Saint-Martin-es-Aires, Troyes",
    modalite: "Consulter ecolededesign.fr / yschools.fr pour les Design Days et JPO",
    hasConfirmedDate: false,
    sortDate: "2027-01-31"
  },
  "EFET Créa (EFET Studio Créa)": {
    dates: "JPO et journees d'immersion regulieres d'automne au printemps par campus",
    lieu: "Paris, Reims, Lyon, Bordeaux, Nantes, Toulouse, etc.",
    modalite: "Reservation en ligne par campus sur efet-crea.fr",
    hasConfirmedDate: false,
    sortDate: "2026-12-12"
  },
  "ESIReims (École d'Ingénieurs Packaging · URCA)": {
    dates: "Sam. 30 janvier 2027 (JPO URCA) / debut fevrier selon calendrier campus Farman",
    lieu: "Campus technologique Henri Farman, Reims",
    modalite: "Consulter univ-reims.fr/esireims pour le programme detaille",
    hasConfirmedDate: true,
    sortDate: "2027-01-30"
  },
  "ESMOD": {
    dates: "JPO et immersions entre decembre 2026 et mars 2027 selon les campus",
    lieu: "Paris, Lyon, Bordeaux, Rennes, Roubaix",
    modalite: "Inscription en ligne par campus sur esmod.com",
    hasConfirmedDate: false,
    sortDate: "2027-01-20"
  },
  "Institut Catholique de Paris (Campus de Reims)": {
    dates: "Sam. 6 fevrier 2027 · 10h00-17h00 (+ Soirees en ligne 11 dec. & 26 fev. · Immersion 16 fev.)",
    lieu: "6 rue Lieutenant-Herduin, 51100 Reims",
    modalite: "Entree gratuite sur inscription prealable (Billetweb / icp.fr)",
    hasConfirmedDate: true,
    sortDate: "2027-02-06"
  },
  "ISA (Institut Supérieur d'Audiovisuel)": {
    dates: "JPO et immersions regulieres de novembre a mars et au printemps",
    lieu: "Paris, Lyon, Bordeaux, Lille, Nantes, Toulouse, Aix",
    modalite: "Inscription obligatoire en ligne sur isa-paris.com",
    hasConfirmedDate: false,
    sortDate: "2027-01-25"
  },
  "Lycée Jean-Baptiste Colbert (Reims)": {
    dates: "Periode habituelle : samedi debut fevrier 2027 (9h00-13h00)",
    lieu: "Reims",
    modalite: "Consulter le site officiel du lycee (Mon Bureau Numerique)",
    hasConfirmedDate: false,
    sortDate: "2027-02-06"
  },
  "Le Géant des Beaux-Arts (Reims & En ligne)": {
    dates: "Magasin ouvert du lundi au samedi · 9h30-19h00",
    lieu: "1 rue des Romains, 51100 Reims (proche gare)",
    modalite: "Tel. 03 26 77 07 40 · Retrait gratuit en magasin",
    hasConfirmedDate: false,
    sortDate: "2026-12-01"
  },
  "Lycée des Métiers Charles de Gaulle (Chaumont)": {
    dates: "Post-bac (DN MADE/DSAA) : debut fevrier · Lycee : courant mars",
    lieu: "Chaumont (Academie de Reims)",
    modalite: "Consulter lyceecdg52.com pour les dates exactes 2027",
    hasConfirmedDate: false,
    sortDate: "2027-02-06"
  },
  "Lycée et Centre de Formation Saint-Michel (Reims)": {
    dates: "Periode habituelle : janvier a mars 2027",
    lieu: "39 rue Martin Peller, 51100 Reims",
    modalite: "Agenda sur groupesaintmichel.fr ou 03 26 77 62 82",
    hasConfirmedDate: false,
    sortDate: "2027-02-01"
  },
  "Saint-Jean Sup (Groupe de La Salle Reims)": {
    dates: "Periode habituelle : janvier a mars 2027",
    lieu: "Reims",
    modalite: "Consulter groupedelasalle-reims.com pour le calendrier 2027",
    hasConfirmedDate: false,
    sortDate: "2027-02-01"
  },
  "UFR Lettres et Sciences Humaines (URCA)": {
    dates: "Sam. 30 janvier 2027 · 9h30-17h00 (+ Immersion UJALU 1er-5 mars 2027)",
    lieu: "Campus Croix-Rouge (Reims, Bat. 17) & Campus Comtes de Champagne (Troyes)",
    modalite: "JPO URCA · Inscription immersion du 25 jan. au 19 fev. sur univ-reims.fr",
    hasConfirmedDate: true,
    sortDate: "2027-01-30"
  }
};

if (typeof window !== 'undefined') {
  window.SCHOOLS_JPO_DATA = SCHOOLS_JPO_DATA;
}
