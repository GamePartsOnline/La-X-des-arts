// =====================================================================
// PAGE SPECIFIQUE PARCOURS ELEVE : ORIENTATION SELON NIVEAU & OBJECTIF
// (Seconde, Premiere, Bac/Terminale, Post-Bac, Reconversion -> Ecoles, JPO, Cours)
// =====================================================================

let parcoursNiveau = 'premiere';
let parcoursObjectif = 'video';
let parcoursSecteur = 'all';

const PARCOURS_NIVEAUX = [
  { id: 'seconde', label: 'Seconde', conseil: 'Explorez les filières (2nde MIGC, STD2A, Arts plastiques), testez le dessin et la PAO, et visitez une première JPO dès cet hiver.' },
  { id: 'premiere', label: 'Première (1re)', conseil: 'Constituez un carnet de croquis personnel (observation sur le vif), ciblez 3 à 5 écoles en JPO et comparez public/alternance/privé.' },
  { id: 'bac', label: 'Terminale / Bac', conseil: 'Finalisez votre dossier de 15 à 20 planches, inscrivez vos vœux sur Parcoursup (janvier-mars) et passez les entretiens/concours.' },
  { id: 'postbac', label: 'Post-Bac / Réorientation', conseil: 'Visez les admissions parallèles (Bachelor, BTS ERPC, BUT MMI, alternance) ou une CPES-CAAP pour renforcer votre book.' },
  { id: 'cpf', label: 'Adulte / Reconversion (CPF)', conseil: 'Privilégiez les parcours certifiants RNCP37943 (sans plafond CPF), les certifications TOSA Adobe ou les formations GRETA / OPCO.' }
];

const PARCOURS_OBJECTIFS = [
  { id: 'video', label: 'Vidéo, Montage & Audiovisuel', keywords: ['vidéo', 'audiovisuel', 'montage', 'davinci', 'cinéma'], courses: ['cours-g22-video-davinci', 'cours-d10-composition-cadrage-cinema', 'cours-g23-oral-jury'] },
  { id: 'motion', label: 'Motion Design', keywords: ['motion', 'animation', 'multimédia', 'mmi'], courses: ['cours-g22-video-davinci', 'cours-g04-bezier', 'cours-g07-hierarchie-typo'] },
  { id: 'graphisme', label: 'Design Graphique, PAO & Prépresse', keywords: ['graphique', 'pao', 'rpip', 'erpc', 'typographie', 'édition', 'infographiste'], courses: ['cours-g03-bitmap-vectoriel', 'cours-g09-colorimetrie-rvb-cmjn', 'cours-g12-prepresse-300dpi'] },
  { id: 'dessin', label: 'Dessin, BD & Illustration', keywords: ['dessin', 'illustration', 'bande dessinée', 'bd', 'beaux-arts', 'peintre'], courses: ['cours-d01-visuelle-trait', 'cours-d02-geometrie-perspective', 'cours-d03-notan-valeurs'] },
  { id: 'animation', label: 'Cinéma d\'Animation 2D / 3D', keywords: ['animation', '2d', '3d', 'storyboard'], courses: ['cours-d06-modele-vivant-dune', 'cours-d10-composition-cadrage-cinema', 'cours-g22-video-davinci'] },
  { id: 'jeuvid', label: 'Jeu Vidéo & Concept Art', keywords: ['jeu vidéo', 'game', 'concept art', 'vfx'], courses: ['cours-d02-geometrie-perspective', 'cours-d08-gamut-masking-harmonie', 'cours-g17-photoshop-mockup'] },
  { id: 'webui', label: 'Web, UX & UI Design', keywords: ['web', 'ui', 'ux', 'numérique', 'mmi', 'multimédia'], courses: ['cours-g21-web-ui-design', 'cours-g08-grilles-composition', 'cours-g11-logo-1bit'] },
  { id: 'packaging', label: 'Packaging, Signalétique & Grand Format', keywords: ['packaging', 'emballage', 'signalétique', 'rpip', 'imprimés'], courses: ['cours-g13-stickers-cutcontour', 'cours-g15-gabarit-arcade-1-1', 'cours-g20-devis-chiffrage'] },
  { id: 'mode', label: 'Mode, Espace & Décoration', keywords: ['mode', 'textile', 'espace', 'intérieur', 'décor'], courses: ['cours-d07-drapes-mecanique-plis', 'cours-g09-colorimetrie-rvb-cmjn', 'cours-g17-photoshop-mockup'] }
];

function setParcoursNiveau(n) { parcoursNiveau = n; renderParcoursEleveView(); }
function setParcoursObjectif(o) { parcoursObjectif = o; renderParcoursEleveView(); }
function setParcoursSecteur(s) { parcoursSecteur = s; renderParcoursEleveView(); }

function renderParcoursEleveView() {
  const container = document.getElementById('parcours-workspace-container');
  if (!container) return;

  const niveau = PARCOURS_NIVEAUX.find(n => n.id === parcoursNiveau) || PARCOURS_NIVEAUX[1];
  const objectif = PARCOURS_OBJECTIFS.find(o => o.id === parcoursObjectif) || PARCOURS_OBJECTIFS[0];
  const schools = window.SCHOOLS_DIRECTORY_DATA || [];
  const jpoMap = window.SCHOOLS_JPO_DATA || {};
  const secteurs = window.SECTEURS_GEOGRAPHIQUES || [{ id: 'all', label: 'Toute la France' }];
  const allCourses = window.COURSES_DATA || [];

  const matchedSchools = schools.filter(s => {
    const okSec = parcoursSecteur === 'all' || (s.secteurs || [s.secteur]).includes(parcoursSecteur);
    const hay = `${s.nom} ${s.categorie} ${s.cursus} ${(s.diplomes || []).join(' ')}`.toLowerCase();
    const okObj = objectif.keywords.some(k => hay.includes(k));
    const okCpf = parcoursNiveau !== 'cpf' || s.statut === 'cpf' || !!s.cpf || hay.includes('alternance');
    return okSec && okObj && okCpf;
  });

  const recCourses = objectif.courses.map(cid => allCourses.find(c => c.id === cid)).filter(Boolean);

  container.innerHTML = `
    <div class="space-y-6">
      <section class="p-6 lg:p-8 rounded-2xl bg-[#181b21] border border-[#262b35] space-y-5">
        <div class="space-y-1.5">
          <span class="px-2.5 py-1 rounded-md bg-[#f8485e]/15 text-[#f8485e] font-mono text-xs font-bold">Parcours Personnalisé Élève</span>
          <h1 class="text-2xl lg:text-3xl font-bold text-white">Construire mon Parcours d'Orientation (Niveau + Spécialité)</h1>
          <p class="text-sm text-slate-300">Sélectionnez votre classe actuelle et ce que vous souhaitez faire (vidéo, motion design, graphisme, dessin...) pour obtenir les écoles adaptées, leurs JPO et les cours à travailler.</p>
        </div>

        <div class="space-y-3">
          <div>
            <span class="text-xs font-mono uppercase text-slate-400 font-bold block mb-1.5">1. Je suis actuellement en :</span>
            <div class="flex flex-wrap gap-1.5">
              ${PARCOURS_NIVEAUX.map(n => `<button type="button" onclick="setParcoursNiveau('${n.id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${parcoursNiveau === n.id ? 'bg-[#f8485e] border-[#f8485e] text-white' : 'bg-[#111317] border-[#262b35] text-slate-300 hover:text-white'}">${n.label}</button>`).join('')}
            </div>
          </div>

          <div>
            <span class="text-xs font-mono uppercase text-slate-400 font-bold block mb-1.5">2. Je recherche une école / formation pour faire :</span>
            <div class="flex flex-wrap gap-1.5">
              ${PARCOURS_OBJECTIFS.map(o => `<button type="button" onclick="setParcoursObjectif('${o.id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${parcoursObjectif === o.id ? 'bg-sky-600 border-sky-500 text-white' : 'bg-[#111317] border-[#262b35] text-slate-300 hover:text-white'}">${o.label}</button>`).join('')}
            </div>
          </div>

          <div>
            <span class="text-xs font-mono uppercase text-slate-400 font-bold block mb-1.5">3. Zone géographique :</span>
            <div class="flex flex-wrap gap-1.5">
              ${secteurs.slice(0, 6).map(sec => `<button type="button" onclick="setParcoursSecteur('${sec.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${parcoursSecteur === sec.id ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-[#111317] border-[#262b35] text-slate-300 hover:text-white'}">${sec.label}</button>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-7 p-5 rounded-2xl bg-[#181b21] border border-amber-500/30 space-y-2">
          <span class="text-xs font-mono font-bold uppercase text-amber-300">Feuille de route · Niveau ${niveau.label}</span>
          <p class="text-sm text-slate-200 leading-relaxed">${niveau.conseil}</p>
        </div>
        <div class="lg:col-span-5 p-5 rounded-2xl bg-[#181b21] border border-sky-500/30 space-y-2">
          <span class="text-xs font-mono font-bold uppercase text-sky-400">Cours recommandés pour « ${objectif.label} »</span>
          <div class="space-y-1.5">
            ${recCourses.map(c => `<button type="button" onclick="showTab('cours'); selectCourse('${c.id}');" class="w-full p-2.5 rounded-lg bg-[#111317] hover:bg-[#262b35] border border-[#262b35] text-left text-xs font-bold text-white flex justify-between"><span>${c.num} · ${c.title}</span><span class="text-[#f8485e]">Ouvrir →</span></button>`).join('')}
          </div>
        </div>
      </section>

      <section class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-bold text-white">${matchedSchools.length} École(s) / Formation(s) correspondant à votre recherche</h2>
          <button type="button" onclick="showTab('ecoles')" class="text-xs font-bold text-emerald-400 hover:underline">Voir tout l'annuaire et le calendrier JPO →</button>
        </div>
        ${matchedSchools.length === 0 ? `<div class="p-6 rounded-2xl bg-[#181b21] border border-[#262b35] text-sm text-slate-300">Aucun établissement exact dans ce secteur précis. Essayez « Toute la France & En ligne ».</div>` : `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${matchedSchools.map(s => {
              const jpo = s.jpo || jpoMap[s.nom];
              return `
                <div class="p-5 rounded-2xl bg-[#181b21] border border-[#262b35] hover:border-[#f8485e] flex flex-col justify-between space-y-3">
                  <div class="space-y-2">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-mono text-emerald-300 font-bold">${s.ville}</span>
                      <span class="text-xs font-mono text-amber-300">${s.tarif}</span>
                    </div>
                    <h3 class="text-base font-bold text-white">${s.nom}</h3>
                    <p class="text-xs text-slate-300 leading-relaxed">${s.cursus}</p>
                    ${jpo ? `<p class="text-xs font-mono text-[#f8485e]">JPO : ${jpo.dates}</p>` : ''}
                  </div>
                  <div class="pt-2 border-t border-[#262b35] flex justify-end">
                    <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">Site officiel ↗</a>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </section>
    </div>
  `;
}

if (typeof window !== 'undefined') {
  Object.assign(window, { renderParcoursEleveView, setParcoursNiveau, setParcoursObjectif, setParcoursSecteur });
}
