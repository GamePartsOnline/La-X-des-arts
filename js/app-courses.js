// =====================================================================
// VUE COURS ÉPURÉE, LISIBLE & FILTRÉE SELON LE PROFIL DE L'UTILISATEUR
// =====================================================================

function getCompletedCoursesSet() {
  try { return new Set(JSON.parse(localStorage.getItem('croisee_completed_courses_v1') || '[]')); } catch { return new Set(); }
}

function toggleCourseDone(courseId) {
  const done = getCompletedCoursesSet();
  if (done.has(courseId)) done.delete(courseId);
  else done.add(courseId);
  try { localStorage.setItem('croisee_completed_courses_v1', JSON.stringify([...done])); } catch {}
  if (typeof renderCourses === 'function') renderCourses();
  if (typeof renderStagiaireDashboard === 'function') renderStagiaireDashboard();
}

function renderStagiaireCoursesProgressSection(allowedCourses) {
  const done = getCompletedCoursesSet();
  const doneCount = allowedCourses.filter(c => done.has(c.id)).length;
  const pct = allowedCourses.length ? Math.round((doneCount / allowedCourses.length) * 100) : 0;
  return `
    <section class="p-6 rounded-2xl bg-[#181b21] border border-[#262b35] space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[#262b35] pb-3">
        <div>
          <h2 class="text-lg font-bold text-white">Mes Cours & Progression (${doneCount} / ${allowedCourses.length} faits · ${pct}%)</h2>
          <p class="text-xs text-slate-400">Cochez « Fait » au fur et à mesure de votre avancée, ou ouvrez un cours pour l'étudier.</p>
        </div>
        <div class="w-44 h-2.5 rounded-full bg-[#111317] border border-[#262b35] overflow-hidden">
          <div class="h-full bg-emerald-500 transition-all" style="width:${pct}%"></div>
        </div>
      </div>
      ${allowedCourses.length === 0 ? `<p class="text-sm text-amber-300 py-4">Aucun cours n'est encore activé sur votre profil.</p>` : `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${allowedCourses.map(c => {
            const isDone = done.has(c.id);
            const bloc = (c.blocLabel || (c.discipline === 'dessin' ? 'Pôle Dessin' : 'Pôle Graphisme')).split('·')[0].trim();
            return `
              <div class="p-4 rounded-xl bg-[#111317] border ${isDone ? 'border-emerald-500/50' : 'border-[#262b35]'} flex flex-col justify-between gap-3">
                <div class="flex items-start justify-between gap-2">
                  <div class="cursor-pointer" onclick="showTab('cours'); selectCourse('${c.id}');">
                    <span class="text-xs font-mono font-bold ${c.discipline === 'dessin' ? 'text-[#f8485e]' : 'text-sky-400'}">${bloc} · ${c.num || ''}</span>
                    <h3 class="text-sm font-bold text-white mt-0.5 hover:text-[#f8485e]">${c.title}</h3>
                  </div>
                  <button type="button" onclick="toggleCourseDone('${c.id}')" title="Marquer comme fait" class="px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 border transition-all ${isDone ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'bg-[#181b21] border-[#262b35] text-slate-400 hover:text-white'}">
                    ${isDone ? '✓ Fait' : 'À faire'}
                  </button>
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-[#262b35] text-xs">
                  <span class="text-slate-400">${c.duration}</span>
                  <button type="button" onclick="showTab('cours'); selectCourse('${c.id}');" class="text-white font-semibold hover:underline">Étudier →</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </section>
  `;
}

function setDisciplineFilter(disc) {
  currentDiscipline = disc;
  renderCourses();
}

function getAuthorizedCoursesForUser() {
  const all = window.COURSES_DATA || [];
  if (typeof isCourseAllowedForCurrentUser !== 'function') return all;
  return all.filter(c => isCourseAllowedForCurrentUser(c.id));
}

function selectCourse(id) {
  if (typeof handleCourseClickSecurity === 'function' && !handleCourseClickSecurity(id)) {
    return;
  }
  const found = (window.COURSES_DATA || []).find(c => c.id === id);
  if (found) {
    currentCourse = found;
  }
  showTab('cours');
  renderCourses();
}

function setSidebarFiliere() {}
function toggleSidebarAccordion() {}
function updateSidebarActiveCourse() {}
function renderThemesProgrammeSection() {}

function renderCourses() {
  const detailEl = document.getElementById('course-detail');
  if (!detailEl) return;

  const authorized = getAuthorizedCoursesForUser();
  if (authorized.length === 0) {
    detailEl.innerHTML = `
      <div class="max-w-3xl mx-auto p-8 rounded-2xl bg-[#181b21] border border-[#262b35] text-center space-y-3">
        <h2 class="text-xl font-bold text-white">Aucun cours ouvert pour votre profil</h2>
        <p class="text-sm text-slate-300">L'administrateur valide les thèmes et cours auxquels chaque profil a accès.</p>
      </div>
    `;
    return;
  }

  if (!authorized.some(c => c.id === currentCourse?.id)) {
    currentCourse = authorized[0];
  }

  const themes = window.THEMES_PROGRAMME_DATA || [];
  const currentTheme = themes.find(t => (t.coursIds || []).includes(currentCourse.id)) || { code: currentCourse.num || 'Module', titre: currentCourse.blocLabel || 'Atelier', norme: 'Atelier' };
  const doneSet = getCompletedCoursesSet();
  const isCurrentDone = doneSet.has(currentCourse.id);
  const doneTotal = authorized.filter(c => doneSet.has(c.id)).length;
  const currentIndex = authorized.findIndex(c => c.id === currentCourse.id);
  const prevCourse = currentIndex > 0 ? authorized[currentIndex - 1] : null;
  const nextCourse = currentIndex < authorized.length - 1 ? authorized[currentIndex + 1] : null;
  const customCourses = typeof backendCustomCourses !== 'undefined' ? backendCustomCourses : [];
  const esc = typeof escapeBackend === 'function' ? escapeBackend : (v => String(v ?? ''));
  const themedIds = new Set(themes.flatMap(t => t.coursIds || []));
  const extraCourses = authorized.filter(c => !themedIds.has(c.id));

  detailEl.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <div class="p-4 rounded-xl bg-[#181b21] border border-[#262b35] flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3 flex-1 min-w-[240px]">
          <label for="course-quick-select" class="text-xs font-semibold text-slate-400 whitespace-nowrap">Cours (${doneTotal}/${authorized.length} faits) :</label>
          <select id="course-quick-select" onchange="selectCourse(this.value)" class="flex-1 px-3.5 py-2 rounded-lg bg-[#111317] border border-[#262b35] text-sm font-medium text-white focus:outline-none focus:border-sky-500">
            ${themes.map(th => {
              const thCourses = (th.coursIds || []).map(cid => authorized.find(c => c.id === cid)).filter(Boolean);
              if (!thCourses.length) return '';
              return `<optgroup label="${th.code} - ${th.titre}">
                ${thCourses.map(c => `<option value="${c.id}" ${c.id === currentCourse.id ? 'selected' : ''}>${doneSet.has(c.id) ? '✓ ' : ''}${c.num} · ${c.title}</option>`).join('')}
              </optgroup>`;
            }).join('')}
            ${extraCourses.length ? `<optgroup label="Bloc 7 - Outils Avancés & Plurimédia">
              ${extraCourses.map(c => `<option value="${c.id}" ${c.id === currentCourse.id ? 'selected' : ''}>${doneSet.has(c.id) ? '✓ ' : ''}${c.num} · ${c.title}</option>`).join('')}
            </optgroup>` : ''}
          </select>
        </div>

        <div class="flex items-center gap-2">
          <button type="button" onclick="toggleCourseDone('${currentCourse.id}')" class="px-3.5 py-2 rounded-lg text-xs font-bold border transition-all ${isCurrentDone ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'bg-[#111317] border-[#262b35] text-slate-200 hover:border-[#f8485e]'}">${isCurrentDone ? '✓ Fait' : 'Marquer Fait'}</button>
          ${prevCourse ? `<button onclick="selectCourse('${prevCourse.id}')" class="px-3.5 py-2 rounded-lg bg-[#111317] hover:bg-[#252a36] border border-[#262b35] text-sm font-medium text-slate-200 transition-all">← ${prevCourse.num}</button>` : ''}
          <span class="text-xs text-slate-400 font-mono px-2">${currentIndex + 1} / ${authorized.length}</span>
          ${nextCourse ? `<button onclick="selectCourse('${nextCourse.id}')" class="px-3.5 py-2 rounded-lg bg-[#111317] hover:bg-[#252a36] border border-[#262b35] text-sm font-medium text-slate-200 transition-all">${nextCourse.num} →</button>` : ''}
        </div>
      </div>

      <!-- En-tête lisible du Cours -->
      <div class="p-6 rounded-xl bg-[#181b21] border border-[#262b35] space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-semibold text-sky-400">${currentTheme.code} · ${currentTheme.titre}</span>
            ${currentCourse.level ? `<span class="px-2 py-0.5 rounded bg-[#111317] border border-[#262b35] text-slate-300 font-mono">${currentCourse.level}</span>` : ''}
          </div>
          <span>Durée conseillée : <strong class="text-slate-200">${currentCourse.duration || '25 min'}</strong></span>
        </div>
        <h1 class="text-2xl lg:text-3xl font-bold text-white leading-snug">${currentCourse.num} : ${currentCourse.title}</h1>
        <p class="text-base text-slate-200 leading-relaxed">${currentCourse.summary}</p>
        <p class="text-xs text-slate-400 pt-1 border-t border-[#262b35]">Repère méthodologique : <strong class="text-slate-200">${currentTheme.norme}</strong></p>
      </div>

      <!-- Planche Visuelle HD -->
      <div class="rounded-xl overflow-hidden border border-[#262b35] bg-[#0d0f13]">
        <img src="${currentCourse.image}" alt="${currentCourse.title}" onclick="if(typeof openImageModal==='function')openImageModal('${currentCourse.image}')" class="w-full max-h-[460px] object-contain mx-auto cursor-pointer" />
        ${currentCourse.imageCaption ? `<div class="px-4 py-2.5 bg-[#111317] border-t border-[#262b35] text-xs text-slate-300 text-center">${currentCourse.imageCaption}</div>` : ''}
      </div>

      <!-- Points clés de la leçon -->
      ${typeof renderCourseDetailContent === 'function' ? renderCourseDetailContent(currentCourse) : ''}

      <!-- Exercice pratique & Dépôt (Acquis / Non acquis) -->
      ${typeof renderCourseExerciseBlock === 'function' ? renderCourseExerciseBlock(currentCourse) : ''}

      ${customCourses.length ? `
        <div class="p-5 rounded-xl bg-[#181b21] border border-[#262b35] space-y-3">
          <h3 class="text-sm font-bold text-white">Cours complémentaires déposés par l'administration (${customCourses.length})</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${customCourses.map(c => `
              <div class="p-4 rounded-lg bg-[#111317] border border-[#262b35] space-y-1">
                <div class="flex items-center justify-between text-xs text-emerald-400 font-semibold">
                  <span>${esc(c.code)} · ${esc(c.pole === 'graphisme' ? 'Graphisme' : 'Dessin')}</span>
                  <span>Par ${esc(c.author)}</span>
                </div>
                <h4 class="text-sm font-bold text-white">${esc(c.title)}</h4>
                <p class="text-xs text-slate-300 leading-relaxed">${esc(c.summary)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

if (typeof window !== 'undefined') {
  Object.assign(window, { renderCourses, selectCourse, setDisciplineFilter, getAuthorizedCoursesForUser });
}
