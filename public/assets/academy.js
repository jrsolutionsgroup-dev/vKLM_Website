// vKLM Flight Academy - Lesomgeving (student side)
(function () {
  const V = window.VKLM, esc = V.esc, t = k => V.t(k);
  const app = document.getElementById('app');

  V.pageDict = {
    nl: {
      heroTag: 'vKLM Flight Academy', heroTitle: 'Lesomgeving', heroText: 'Van je eerste VFR-les in de DA40 NG tot je type rating op de 787: hier vind je al je cursussen, documentatie, pre-quizzen en examens.',
      loginWhy: 'Log in met je Discord-account. Je toegang wordt automatisch bepaald door je rollen in de vKLM Discord-server.',
      noAccessTitle: 'Nog geen toegang tot de academy', noAccessText: 'Je bent ingelogd, maar je hebt nog geen academy-rol in Discord. Vraag een trainer (Academy staff) om je toe te voegen aan de Single Engine Rating, Multi Engine Rating of Type Rating.',
      welcome: 'Welkom terug', yourRoles: 'Jouw rollen', docs: 'Documentatie', docsText: 'Handboeken en de syllabus waar je toegang toe hebt.', openDocs: 'Open bibliotheek',
      tracks: { se: 'Single Engine Rating', me: 'Multi Engine Rating', tr: 'Type Rating' },
      trackText: { se: 'DA40 NG - VFR, IFR en UPRT', me: 'DA42 NG - Instrument en Night Flying', tr: 'Airliners - vrijgegeven door je trainer' },
      noTrackAccess: 'Geen toegang. Vraag Academy staff om deze rol.', noTypeRatings: 'Je trainer heeft nog geen type rating voor je vrijgegeven.',
      modules: 'Modules', theory: 'Theorie', prequiz: 'Pre-quiz', exam: 'Examen', checkride: 'Checkride', start: 'Starten', continue: 'Verder', review: 'Herhalen', open: 'Openen',
      st: { locked: 'Vergrendeld', 'needs-prequiz': 'Eerst pre-quiz halen', waiting: 'Wacht op trainer', open: 'Open', active: 'Bezig', passed: 'Geslaagd' },
      preDesc: 'Test je kennis. Haal minimaal {p}% om door te mogen naar het examen. Je ziet daarna precies welke stof je nog niet beheerst.',
      examDesc: 'Het examen wordt door je trainer opengezet. Je hebt één poging per opening en moet minimaal {p}% halen.',
      best: 'Beste score', attempts: 'pogingen', startPre: 'Start pre-quiz', retryPre: 'Pre-quiz opnieuw', startExam: 'Start examen', resumeExam: 'Examen hervatten',
      examWait: 'Je hebt de pre-quiz gehaald. Laat je trainer weten dat je klaar bent: hij of zij zet het examen voor je open.',
      examNeedsPre: 'Haal eerst de pre-quiz met minimaal {p}%.', examPassed: 'Gefeliciteerd, je bent geslaagd voor het theorie-examen.', examOpenUntil: 'Open tot',
      courseDocs: 'Documentatie bij deze cursus', history: 'Resultaten', noHistory: 'Nog geen resultaten.', preHistory: 'Pre-quiz', examHistory: 'Examen',
      prereq: 'Voorwaarde', previewNote: 'Staff-weergave: je bekijkt deze cursus als staff.', disabledNote: 'Deze cursus staat uit voor studenten.',
      step: 'Stap', of: 'van', finishModule: 'Module afronden', moduleDone: 'Module afgerond!', nextModule: 'Volgende module', backToCourse: 'Terug naar cursus',
      answerFirst: 'Beantwoord eerst de vraag om verder te gaan.', orderFirst: 'Zet eerst alle stappen in de juiste volgorde.',
      checkTitle: 'Kennischeck', correct: 'Goed!', wrong: 'Niet helemaal.', reveal: 'Toon antwoord', tapFlip: 'Tik op een kaart om hem om te draaien',
      orderHelp: 'Klik de stappen in de juiste volgorde aan.', orderReset: 'Opnieuw', orderOk: 'Juiste volgorde!', orderBad: 'Dat is niet de juiste volgorde. Probeer het opnieuw.',
      question: 'Vraag', submit: 'Inleveren', unanswered: 'onbeantwoord', submitConfirm: 'Weet je zeker dat je wilt inleveren?', submitUnanswered: 'Je hebt nog {n} vragen niet beantwoord. Onbeantwoorde vragen tellen als fout.',
      resultPassed: 'Geslaagd', resultFailed: 'Niet geslaagd', score: 'Score', perTopic: 'Score per onderwerp', weakTitle: 'Stof die je nog niet beheerst', weakNone: 'Je beheerst alle onderwerpen. Goed gedaan!',
      weakText: 'Bij deze onderwerpen haalde je minder dan {p}%. Herhaal de module en probeer het daarna opnieuw.', repeatModule: 'Herhaal module',
      reviewTitle: 'Nakijken', yourAnswer: 'Jouw antwoord', correctAnswer: 'Juiste antwoord', noAnswer: 'Geen antwoord',
      prePassedNext: 'Je mag nu door naar het examen. Vraag je trainer om het examen open te zetten.',
      examRulesTitle: 'Voordat je begint', examRules: ['{n} vragen, je hebt {m} minuten.', 'Je hebt minimaal {p}% nodig om te slagen.', 'Je hebt één poging. Na het inleveren sluit het examen.', 'Je antwoorden worden automatisch opgeslagen. Valt je verbinding weg? Open het examen opnieuw en ga verder.', 'Als de tijd om is, wordt het examen automatisch ingeleverd.'],
      examStartConfirm: 'Ik ben klaar, start het examen', timeLeft: 'Resterende tijd', flag: 'Markeren', flagged: 'Gemarkeerd', saving: 'Opslaan...', savedAll: 'Alles opgeslagen',
      examSubmitted: 'Examen ingeleverd', timeUp: 'De tijd is om. Je examen is automatisch ingeleverd.', examFailText: 'Je hebt de norm van {p}% niet gehaald. Bespreek de resultaten met je trainer: hij of zij kan het examen opnieuw openzetten.',
      examPassText: 'Je hebt het theorie-examen gehaald. Je trainer plant de checkride met je in.', examTopicsNote: 'Om de examenvragen te beschermen zie je je score per onderwerp, niet de antwoorden.',
      library: 'Documentatiebibliotheek', noAccessDoc: 'Geen toegang', view: 'Bekijken', download: 'Downloaden', minutes: 'min',
      cr: { passed: 'Checkride geslaagd', failed: 'Checkride niet geslaagd' }, allCourses: 'Alle cursussen', progress: 'Voortgang',
    },
    en: {
      heroTag: 'vKLM Flight Academy', heroTitle: 'Learning Environment', heroText: 'From your first VFR lesson in the DA40 NG to your type rating on the 787: all your courses, documentation, pre-quizzes and exams in one place.',
      loginWhy: 'Log in with your Discord account. Your access is set automatically by your roles in the vKLM Discord server.',
      noAccessTitle: 'No academy access yet', noAccessText: 'You are logged in, but you do not have an academy role in Discord yet. Ask a trainer (Academy staff) to add you to the Single Engine Rating, Multi Engine Rating or Type Rating.',
      welcome: 'Welcome back', yourRoles: 'Your roles', docs: 'Documentation', docsText: 'Handbooks and the syllabus you have access to.', openDocs: 'Open library',
      tracks: { se: 'Single Engine Rating', me: 'Multi Engine Rating', tr: 'Type Rating' },
      trackText: { se: 'DA40 NG - VFR, IFR and UPRT', me: 'DA42 NG - Instrument and Night Flying', tr: 'Airliners - enabled by your trainer' },
      noTrackAccess: 'No access. Ask Academy staff for this role.', noTypeRatings: 'Your trainer has not enabled a type rating for you yet.',
      modules: 'Modules', theory: 'Theory', prequiz: 'Pre-quiz', exam: 'Exam', checkride: 'Checkride', start: 'Start', continue: 'Continue', review: 'Review', open: 'Open',
      st: { locked: 'Locked', 'needs-prequiz': 'Pass the pre-quiz first', waiting: 'Waiting for trainer', open: 'Open', active: 'In progress', passed: 'Passed' },
      preDesc: 'Test your knowledge. Score at least {p}% to move on to the exam. Afterwards you see exactly which subjects you have not mastered yet.',
      examDesc: 'Your trainer opens the exam. You have one attempt per opening and need at least {p}%.',
      best: 'Best score', attempts: 'attempts', startPre: 'Start pre-quiz', retryPre: 'Retake pre-quiz', startExam: 'Start exam', resumeExam: 'Resume exam',
      examWait: 'You passed the pre-quiz. Tell your trainer you are ready: they will open the exam for you.',
      examNeedsPre: 'Pass the pre-quiz with at least {p}% first.', examPassed: 'Congratulations, you passed the theory exam.', examOpenUntil: 'Open until',
      courseDocs: 'Documentation for this course', history: 'Results', noHistory: 'No results yet.', preHistory: 'Pre-quiz', examHistory: 'Exam',
      prereq: 'Prerequisite', previewNote: 'Staff view: you are viewing this course as staff.', disabledNote: 'This course is switched off for students.',
      step: 'Step', of: 'of', finishModule: 'Finish module', moduleDone: 'Module finished!', nextModule: 'Next module', backToCourse: 'Back to course',
      answerFirst: 'Answer the question first to continue.', orderFirst: 'Put all steps in the right order first.',
      checkTitle: 'Knowledge check', correct: 'Correct!', wrong: 'Not quite.', reveal: 'Show answer', tapFlip: 'Tap a card to flip it',
      orderHelp: 'Click the steps in the right order.', orderReset: 'Reset', orderOk: 'Right order!', orderBad: 'That is not the right order. Try again.',
      question: 'Question', submit: 'Submit', unanswered: 'unanswered', submitConfirm: 'Are you sure you want to submit?', submitUnanswered: 'You have {n} unanswered questions. Unanswered questions count as wrong.',
      resultPassed: 'Passed', resultFailed: 'Not passed', score: 'Score', perTopic: 'Score per subject', weakTitle: 'Subjects you have not mastered yet', weakNone: 'You master all subjects. Well done!',
      weakText: 'You scored less than {p}% on these subjects. Review the module and try again.', repeatModule: 'Review module',
      reviewTitle: 'Review', yourAnswer: 'Your answer', correctAnswer: 'Correct answer', noAnswer: 'No answer',
      prePassedNext: 'You may now move on to the exam. Ask your trainer to open it.',
      examRulesTitle: 'Before you start', examRules: ['{n} questions, you have {m} minutes.', 'You need at least {p}% to pass.', 'You have one attempt. The exam closes after you submit.', 'Your answers are saved automatically. Lost your connection? Open the exam again and continue.', 'When the time is up, the exam is submitted automatically.'],
      examStartConfirm: 'I am ready, start the exam', timeLeft: 'Time left', flag: 'Flag', flagged: 'Flagged', saving: 'Saving...', savedAll: 'All saved',
      examSubmitted: 'Exam submitted', timeUp: 'Time is up. Your exam was submitted automatically.', examFailText: 'You did not reach the {p}% pass mark. Discuss the results with your trainer: they can open the exam again.',
      examPassText: 'You passed the theory exam. Your trainer will schedule your checkride.', examTopicsNote: 'To protect the exam questions you see your score per subject, not the answers.',
      library: 'Documentation library', noAccessDoc: 'No access', view: 'View', download: 'Download', minutes: 'min',
      cr: { passed: 'Checkride passed', failed: 'Checkride not passed' }, allCourses: 'All courses', progress: 'Progress',
    },
  };
  const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => o[k]);

  let state = { data: null, course: null };
  let cleanup = null; // runs when leaving a view (timers)

  // ------------------------------------------------------------ shared UI pieces
  const card = (inner, cls = '') => `<div class="bg-white rounded-[2rem] p-6 sm:p-8 shadow-card border border-slate-100 ${cls}">${inner}</div>`;
  const chip = (txt, cls = 'bg-klm-light text-[#00A1DE]') => `<span class="inline-flex items-center gap-1.5 ${cls} font-extrabold text-xs px-3 py-1 rounded-full">${txt}</span>`;
  const btn = (label, attrs = '', kind = 'primary') => {
    const k = { primary: 'bg-[#00A1DE] hover:bg-[#0082B4] text-white shadow-pill', light: 'bg-klm-light hover:bg-[#d4effa] text-[#0082B4]', ghost: 'bg-slate-100 hover:bg-slate-200 text-klm-navy', white: 'bg-white text-[#00A1DE] hover:bg-klm-navy hover:text-white shadow-lg' }[kind];
    return `<button type="button" ${attrs} class="inline-flex items-center justify-center gap-2 ${k} font-extrabold px-6 py-3 rounded-full transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">${label}</button>`;
  };
  function ring(pct, size = 120, stroke = 12, color = '#00A1DE', label, light) {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - (pct || 0) / 100);
    return `<div class="relative" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" class="-rotate-90"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="${stroke}" ${light ? 'stroke="rgba(255,255,255,.25)"' : 'class="ring-track"'}/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" class="ring-value"/></svg><div class="absolute inset-0 flex flex-col items-center justify-center"><span class="font-black ${light ? 'text-white' : 'text-klm-navy'}" style="font-size:${size / 4.2}px">${pct ?? 0}%</span>${label ? `<span class="text-[11px] font-bold text-slate-500">${label}</span>` : ''}</div></div>`;
  }
  const bar = (pct, ok) => `<div class="h-2.5 bg-slate-100 rounded-full overflow-hidden"><div class="h-full rounded-full ${ok === undefined ? 'bg-[#00A1DE]' : ok ? 'bg-emerald-500' : 'bg-red-500'}" style="width:${pct}%"></div></div>`;
  const statusChip = st => {
    const m = { locked: ['fa-lock', 'bg-slate-100 text-slate-500'], 'needs-prequiz': ['fa-list-check', 'bg-slate-100 text-slate-600'], waiting: ['fa-hourglass-half', 'bg-amber-100 text-amber-800'], open: ['fa-lock-open', 'bg-emerald-100 text-emerald-800'], active: ['fa-pen', 'bg-blue-100 text-blue-800'], passed: ['fa-circle-check', 'bg-emerald-500 text-white'] }[st] || ['fa-circle', 'bg-slate-100'];
    return chip(`<i class="fa-solid ${m[0]} text-[10px]"></i>${t('st.' + st)}`, m[1]);
  };
  const breadcrumb = items => `<nav class="text-sm font-bold text-slate-500 mb-5 flex flex-wrap items-center gap-2">${items.map(([label, href], i) => (href ? `<a href="${href}" class="hover:text-[#00A1DE]">${esc(label)}</a>` : `<span class="text-klm-navy">${esc(label)}</span>`) + (i < items.length - 1 ? '<i class="fa-solid fa-chevron-right text-[10px]"></i>' : '')).join('')}</nav>`;
  const errorBox = e => card(`<div class="text-center py-8"><i class="fa-solid fa-triangle-exclamation text-4xl text-amber-500 mb-3"></i><p class="font-black text-xl mb-2">${esc(e.message)}</p><a href="#/" class="text-[#00A1DE] font-extrabold">${t('allCourses')}</a></div>`);

  // ------------------------------------------------------------ router
  async function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    window.scrollTo({ top: 0 });
    V.header('academy'); V.footer();
    if (!V.me) return viewLogin();
    if (!V.me.isStaff && !['se', 'me', 'tr'].some(r => V.me.roles.includes(r))) return viewNoAccess();
    const h = location.hash.replace(/^#\/?/, '').split('/');
    try {
      if (h[0] === 'course' && h[1]) {
        if (h[2] === 'module' && h[3]) return await viewModule(h[1], h[3]);
        if (h[2] === 'prequiz') return await viewPreQuiz(h[1]);
        if (h[2] === 'exam') return await viewExam(h[1]);
        return await viewCourse(h[1]);
      }
      if (h[0] === 'docs') return await viewDocs();
      return await viewDashboard();
    } catch (e) {
      if (e.status === 401) { V.me = null; return viewLogin(); }
      app.innerHTML = errorBox(e);
    }
  }
  window.addEventListener('hashchange', route);
  V.onLang = route;

  // ------------------------------------------------------------ login / no access
  function hero(inner) {
    return `<section class="relative overflow-hidden bg-gradient-to-br from-[#00A1DE] via-[#0092CA] to-[#0073A8] rounded-[2.25rem] p-7 sm:p-12 lg:p-14 text-white shadow-pill">
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
      <div class="absolute -bottom-28 -left-20 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
      <div class="relative z-10">${inner}</div></section>`;
  }
  function viewLogin() {
    app.innerHTML = hero(`<div class="grid lg:grid-cols-12 gap-10 items-center">
      <div class="lg:col-span-7 space-y-6">
        <div class="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-extrabold"><i class="fa-solid fa-graduation-cap"></i> ${t('heroTag')}</div>
        <h1 class="text-3xl sm:text-5xl font-black leading-tight">${t('heroTitle')}</h1>
        <p class="text-lg text-white/95 font-medium leading-relaxed max-w-2xl">${t('heroText')}</p>
        <p class="text-white/90 font-semibold">${t('loginWhy')}</p>
        <a href="${V.loginUrl('/academy')}" class="inline-flex items-center gap-3 bg-white text-[#5865F2] hover:bg-klm-navy hover:text-white font-extrabold text-lg px-7 py-4 rounded-full shadow-lg transition-all"><i class="fa-brands fa-discord text-2xl"></i>${t('login')}</a>
      </div>
      <div class="lg:col-span-5"><div class="bg-white text-klm-navy rounded-[2rem] p-6 sm:p-7 shadow-2xl space-y-3">
        ${[['se', 'fa-plane', 'DA40 NG'], ['me', 'fa-plane-up', 'DA42 NG'], ['tr', 'fa-jet-fighter-up', 'A321neo · A330 · A350 · 737 · 747F · 777 · 787 · E-Jets']].map(([k, i, s]) => `
          <div class="flex items-center gap-4 bg-klm-surface rounded-2xl p-4"><div class="w-11 h-11 rounded-2xl bg-[#00A1DE] text-white flex items-center justify-center text-lg"><i class="fa-solid ${i}"></i></div>
          <div><p class="font-black">${t('tracks.' + k)}</p><p class="text-xs font-bold text-slate-500">${s}</p></div></div>`).join('')}
      </div></div></div>`);
    V.loginNotice();
  }
  function viewNoAccess() {
    app.innerHTML = `<div class="max-w-3xl mx-auto">${card(`<div class="text-center space-y-5 py-4">
      <div class="w-20 h-20 rounded-3xl bg-klm-light text-[#00A1DE] flex items-center justify-center text-4xl mx-auto"><i class="fa-solid fa-user-lock"></i></div>
      <h1 class="text-2xl sm:text-3xl font-black">${t('noAccessTitle')}</h1>
      <p class="text-slate-600 font-semibold leading-relaxed max-w-xl mx-auto">${t('noAccessText')}</p>
      ${V.me.needs2fa ? `<p class="text-sm font-bold text-amber-800 bg-amber-50 rounded-2xl px-4 py-3 max-w-xl mx-auto"><i class="fa-solid fa-shield-halved mr-1"></i>${V.lang === 'nl' ? 'Je hebt een staff-rol, maar staff-rechten werken pas met twee-factor-authenticatie (2FA) op je Discord-account. Zet 2FA aan en log opnieuw in.' : 'You have a staff role, but staff rights only work with two-factor authentication (2FA) on your Discord account. Turn on 2FA and log in again.'}</p>` : ''}
      <div class="flex items-center justify-center gap-3">${V.avatar(V.me)}<span class="font-extrabold">${esc(V.me.displayName)}</span></div></div>`)}</div>`;
  }

  // ------------------------------------------------------------ dashboard
  async function viewDashboard() {
    const d = state.data = await V.api('/api/courses');
    const me = V.me;
    const done = d.courses.filter(c => c.access).reduce((a, c) => a + c.modules.done, 0);
    const total = d.courses.filter(c => c.access).reduce((a, c) => a + c.modules.total, 0);
    const pct = total ? Math.round(done / total * 100) : 0;
    const passed = d.courses.filter(c => c.access && c.exam.status === 'passed').length;
    let html = hero(`<div class="flex flex-col md:flex-row md:items-center gap-6 justify-between">
      <div class="flex items-center gap-5">${V.avatar(me, 'w-20 h-20 ring-4 ring-white/40')}
        <div><p class="font-extrabold text-white/80">${t('welcome')}</p><h1 class="text-3xl sm:text-4xl font-black">${esc(me.displayName)}</h1>
        <div class="flex flex-wrap gap-2 mt-3">${me.roles.map(r => `<span class="bg-white/20 text-white text-xs font-extrabold px-3 py-1 rounded-full">${t('roles.' + r)}</span>`).join('')}</div></div></div>
      <div class="flex items-center gap-4 bg-white/15 rounded-3xl p-4">${ring(pct, 96, 10, '#ffffff', '', true)}
        <div><p class="font-black text-lg">${t('progress')}</p><p class="text-sm font-bold text-white/85">${done}/${total} ${t('modules').toLowerCase()}</p><p class="text-sm font-bold text-white/85">${passed} ${t('exam').toLowerCase()} ✓</p></div></div></div>`);
    if (me.isStaff) html += `<div class="mt-6 bg-klm-navy text-white rounded-3xl px-6 py-4 flex flex-wrap items-center justify-between gap-3 font-bold"><span><i class="fa-solid fa-user-shield mr-2 text-[#00A1DE]"></i>${t('previewNote')}</span><a href="/staff" class="bg-white/15 hover:bg-white/25 px-4 py-2 rounded-full text-sm font-extrabold">Staff dashboard <i class="fa-solid fa-arrow-right ml-1"></i></a></div>`;
    for (const tk of ['se', 'me', 'tr']) {
      const list = d.courses.filter(c => c.track === tk);
      const hasRole = me.roles.includes(tk) || me.isStaff;
      const visible = list.filter(c => c.access);
      html += `<section class="mt-12">
        <div class="flex flex-wrap items-end justify-between gap-3 mb-5"><div>
          ${chip(`<i class="fa-solid ${tk === 'se' ? 'fa-plane' : tk === 'me' ? 'fa-plane-up' : 'fa-jet-fighter-up'}"></i> ${tk === 'tr' ? 'Airliners' : tk === 'se' ? 'DA40 NG' : 'DA42 NG'}`)}
          <h2 class="text-2xl sm:text-3xl font-black mt-2">${t('tracks.' + tk)}</h2><p class="text-slate-500 font-semibold">${t('trackText.' + tk)}</p></div></div>
        ${!hasRole ? `<div class="bg-white rounded-3xl p-6 border-2 border-dashed border-slate-200 text-slate-500 font-bold flex items-center gap-3"><i class="fa-solid fa-lock"></i>${t('noTrackAccess')}</div>`
          : !visible.length ? `<div class="bg-white rounded-3xl p-6 border-2 border-dashed border-slate-200 text-slate-500 font-bold flex items-center gap-3"><i class="fa-solid fa-hourglass-half"></i>${t('noTypeRatings')}</div>`
          : `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${visible.map(courseCard).join('')}</div>`}
      </section>`;
    }
    const docCount = d.docs.filter(x => x.access).length;
    html += `<section class="mt-12"><a href="#/docs" class="block bg-white rounded-[2rem] p-6 sm:p-8 shadow-card hover:shadow-card-hover transition-all border-2 border-[#00A1DE]/20 group">
      <div class="flex items-center gap-5"><div class="w-14 h-14 rounded-2xl bg-[#00A1DE] text-white flex items-center justify-center text-2xl group-hover:scale-105 transition-transform"><i class="fa-solid fa-book-open"></i></div>
      <div class="flex-1"><h2 class="text-xl font-black">${t('docs')}</h2><p class="text-slate-500 font-semibold">${t('docsText')} (${docCount})</p></div>
      <span class="hidden sm:inline-flex items-center gap-2 text-[#00A1DE] font-extrabold">${t('openDocs')} <i class="fa-solid fa-arrow-right"></i></span></div></a></section>`;
    app.innerHTML = `<div class="fade-in">${html}</div>`;
  }

  function courseCard(c) {
    const pct = c.modules.total ? Math.round(c.modules.done / c.modules.total * 100) : 0;
    return `<a href="#/course/${c.id}" class="bg-white rounded-[2rem] p-6 shadow-card hover:shadow-card-hover transition-all duration-300 border ${c.exam.status === 'passed' ? 'border-emerald-300' : 'border-slate-100'} flex flex-col justify-between group">
      <div><div class="flex items-center justify-between mb-5">
        <div class="w-12 h-12 rounded-2xl bg-[#00A1DE] text-white flex items-center justify-center text-xl shadow-md group-hover:scale-105 transition-transform"><i class="fa-solid ${esc(c.icon || 'fa-plane')}"></i></div>
        <span class="bg-klm-light text-[#0082B4] font-extrabold text-xs px-3 py-1 rounded-full">${esc(c.aircraft)}</span></div>
        <h3 class="text-xl font-black mb-2">${esc(c.title)}</h3>
        <p class="text-sm text-slate-600 leading-relaxed mb-5">${esc(c.description)}</p>
        ${!c.enabled ? `<p class="text-xs font-extrabold text-amber-700 bg-amber-50 rounded-xl px-3 py-2 mb-4"><i class="fa-solid fa-eye-slash mr-1"></i>${t('disabledNote')}</p>` : ''}</div>
      <div class="space-y-3">
        <div><div class="flex justify-between text-xs font-extrabold text-slate-500 mb-1.5"><span>${t('theory')}</span><span>${c.modules.done}/${c.modules.total}</span></div>${bar(pct)}</div>
        <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs font-extrabold">
          ${chip(`<i class="fa-solid fa-list-check text-[10px]"></i>${t('prequiz')}: ${c.pre.best !== null ? c.pre.best + '%' : '-'}`, c.pre.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600')}
          ${statusChip(c.exam.status)}
          ${c.checkride ? chip(`<i class="fa-solid fa-plane-circle-check text-[10px]"></i>${t('cr.' + c.checkride.result)}`, c.checkride.result === 'passed' ? 'bg-emerald-500 text-white' : 'bg-red-100 text-red-700') : ''}
        </div></div></a>`;
  }

  // ------------------------------------------------------------ course page
  async function loadCourse(id) {
    state.course = await V.api('/api/courses/' + encodeURIComponent(id));
    return state.course;
  }

  async function viewCourse(id) {
    const c = await loadCourse(id);
    const nextMod = c.modules.find(m => !m.done);
    const ex = c.exam;
    let examBody;
    if (ex.status === 'passed') examBody = `<p class="text-emerald-700 font-bold"><i class="fa-solid fa-trophy mr-1"></i>${t('examPassed')}</p>`;
    else if (ex.status === 'needs-prequiz') examBody = `<p class="text-slate-500 font-bold"><i class="fa-solid fa-lock mr-1"></i>${fmt(t('examNeedsPre'), { p: c.pre.passMark })}</p>`;
    else if (ex.status === 'waiting') examBody = `<p class="text-amber-700 font-bold"><i class="fa-solid fa-hourglass-half mr-1"></i>${t('examWait')}</p>`;
    else examBody = `<p class="text-slate-600 font-semibold text-sm mb-4">${ex.open && ex.open.expires ? `${t('examOpenUntil')} ${V.fmtDate(ex.open.expires)}` : ''}</p>${btn(`<i class="fa-solid fa-file-pen"></i>${ex.status === 'active' ? t('resumeExam') : t('startExam')}`, `data-go="#/course/${c.id}/exam"`)}`;

    app.innerHTML = `<div class="fade-in">
      ${breadcrumb([[t('heroTitle'), '#/'], [c.title]])}
      <div class="grid lg:grid-cols-12 gap-6">
        <div class="lg:col-span-8 space-y-6">
          ${hero(`<div class="flex flex-col sm:flex-row sm:items-center gap-6 justify-between"><div class="space-y-3">
            <div class="flex flex-wrap gap-2">${chip(t('tracks.' + c.track), 'bg-white/20 text-white')}${chip(esc(c.aircraft), 'bg-white/20 text-white')}</div>
            <h1 class="text-3xl sm:text-4xl font-black">${esc(c.title)}</h1><p class="text-white/95 font-medium leading-relaxed max-w-xl">${esc(c.description)}</p>
            ${c.prerequisite ? `<p class="text-sm font-extrabold bg-white/15 rounded-2xl px-4 py-2 inline-block"><i class="fa-solid fa-circle-info mr-1"></i>${t('prereq')}: ${esc(c.prerequisite)}</p>` : ''}</div>
            <div class="shrink-0">${ring(c.modules.total ? Math.round(c.modules.done / c.modules.total * 100) : 0, 110, 11, '#ffffff', '', true)}</div></div>`)}
          ${!c.access || V.me.isStaff ? `<div class="bg-klm-navy text-white rounded-2xl px-5 py-3 font-bold text-sm"><i class="fa-solid fa-user-shield mr-2 text-[#00A1DE]"></i>${t('previewNote')}</div>` : ''}
          ${card(`<div class="flex items-center justify-between mb-5"><h2 class="text-2xl font-black">${t('theory')}</h2>${nextMod ? btn(`<i class="fa-solid fa-play"></i>${c.modules.done ? t('continue') : t('start')}`, `data-go="#/course/${c.id}/module/${nextMod.id}"`) : ''}</div>
            <ol class="space-y-3">${c.modules.map((m, i) => `
              <li><a href="#/course/${c.id}/module/${m.id}" class="flex items-center gap-4 p-4 rounded-2xl border ${m.done ? 'border-emerald-200 bg-emerald-50/50' : 'border-slate-200 bg-klm-surface'} hover:border-[#00A1DE] hover:bg-white transition-all group">
                <span class="w-10 h-10 rounded-2xl ${m.done ? 'bg-emerald-500 text-white' : 'bg-white text-[#00A1DE] border border-slate-200'} flex items-center justify-center font-black shrink-0">${m.done ? '<i class="fa-solid fa-check"></i>' : i + 1}</span>
                <span class="flex-1"><span class="block font-black">${esc(m.title)}</span><span class="text-xs font-bold text-slate-500">${esc(c.topics[m.topic])} · ${m.minutes || 10} ${t('minutes')} · ${m.steps.length} ${t('step').toLowerCase()}s</span></span>
                <span class="text-[#00A1DE] font-extrabold text-sm opacity-0 group-hover:opacity-100 transition-opacity">${m.done ? t('review') : t('open')} <i class="fa-solid fa-arrow-right"></i></span></a></li>`).join('')}</ol>`)}
        </div>
        <aside class="lg:col-span-4 space-y-6">
          ${card(`<div class="flex items-center gap-3 mb-3"><div class="w-11 h-11 rounded-2xl bg-klm-light text-[#00A1DE] flex items-center justify-center text-lg"><i class="fa-solid fa-list-check"></i></div><h2 class="text-xl font-black">${t('prequiz')}</h2></div>
            <p class="text-sm text-slate-600 font-semibold mb-4">${fmt(t('preDesc'), { p: c.pre.passMark })}</p>
            <div class="flex items-center gap-3 mb-5">${chip(`${t('best')}: ${c.pre.best !== null ? c.pre.best + '%' : '-'}`, c.pre.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600')}<span class="text-xs font-bold text-slate-400">${c.pre.attempts} ${t('attempts')}</span></div>
            ${btn(`<i class="fa-solid fa-play"></i>${c.pre.attempts ? t('retryPre') : t('startPre')}`, `data-go="#/course/${c.id}/prequiz"`, c.pre.passed ? 'light' : 'primary')}`)}
          ${card(`<div class="flex items-center justify-between gap-3 mb-3"><div class="flex items-center gap-3"><div class="w-11 h-11 rounded-2xl bg-klm-light text-[#00A1DE] flex items-center justify-center text-lg"><i class="fa-solid fa-file-signature"></i></div><h2 class="text-xl font-black">${t('exam')}</h2></div>${statusChip(ex.status)}</div>
            <p class="text-sm text-slate-600 font-semibold mb-4">${fmt(t('examDesc'), { p: ex.passMark })}</p>${examBody}`, ex.status === 'open' || ex.status === 'active' ? 'border-2 !border-emerald-300' : '')}
          ${c.checkride ? card(`<div class="flex items-center gap-3"><div class="w-11 h-11 rounded-2xl ${c.checkride.result === 'passed' ? 'bg-emerald-500' : 'bg-red-500'} text-white flex items-center justify-center text-lg"><i class="fa-solid fa-plane-circle-check"></i></div><div><h2 class="font-black">${t('cr.' + c.checkride.result)}</h2><p class="text-xs font-bold text-slate-500">${esc(c.checkride.by)} · ${V.fmtDay(c.checkride.ts)}</p></div></div>${c.checkride.notes ? `<p class="text-sm text-slate-600 font-semibold mt-3">${esc(c.checkride.notes)}</p>` : ''}`) : ''}
          ${c.documents.length ? card(`<h2 class="text-xl font-black mb-4">${t('courseDocs')}</h2><div class="space-y-2">${c.documents.map(docRow).join('')}</div>`) : ''}
          ${card(`<h2 class="text-xl font-black mb-4">${t('history')}</h2>${historyHtml(c)}`)}
        </aside></div></div>`;
  }

  function historyHtml(c) {
    const rows = [...c.examHistory.map(h => ({ ...h, kind: 'exam' })), ...c.preHistory.map(h => ({ ...h, kind: 'pre' }))].sort((a, b) => b.ts - a.ts).slice(0, 8);
    if (!rows.length) return `<p class="text-sm font-bold text-slate-400">${t('noHistory')}</p>`;
    return `<ul class="space-y-2">${rows.map(r => {
      const ok = r.kind === 'exam' ? r.passed : r.score >= c.pre.passMark;
      return `<li class="flex items-center justify-between gap-3 bg-klm-surface rounded-2xl px-4 py-2.5"><span class="text-sm font-extrabold">${r.kind === 'exam' ? t('examHistory') : t('preHistory')}<span class="block text-xs font-bold text-slate-400">${V.fmtDate(r.ts)}</span></span>${chip(r.score + '%', ok ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700')}</li>`;
    }).join('')}</ul>`;
  }

  function docRow(d) {
    return `<div class="flex items-center gap-3 bg-klm-surface rounded-2xl px-4 py-3"><i class="fa-solid fa-file-pdf text-red-500 text-xl"></i><span class="flex-1 text-sm font-extrabold">${esc(d.title)}</span>
      ${d.access ? `<a href="/api/docs/${d.id}" target="_blank" rel="noopener" class="text-xs font-extrabold bg-white text-[#0082B4] hover:bg-[#00A1DE] hover:text-white px-3 py-1.5 rounded-full border border-slate-200">${t('view')}</a><a href="/api/docs/${d.id}?download=1" class="text-xs font-extrabold text-[#0082B4] hover:text-[#00A1DE]" aria-label="${t('download')}"><i class="fa-solid fa-download"></i></a>` : `<span class="text-xs font-bold text-slate-400"><i class="fa-solid fa-lock"></i> ${t('noAccessDoc')}</span>`}</div>`;
  }

  // ------------------------------------------------------------ documentation library
  async function viewDocs() {
    const d = state.data || await V.api('/api/courses');
    const groups = [...new Set(d.docs.map(x => x.group))];
    app.innerHTML = `<div class="fade-in">${breadcrumb([[t('heroTitle'), '#/'], [t('library')]])}
      <h1 class="text-3xl sm:text-4xl font-black mb-8">${t('library')}</h1>
      <div class="grid md:grid-cols-2 gap-6">${groups.map(g => card(`<h2 class="text-xl font-black mb-4">${esc(g)}</h2><div class="space-y-2">${d.docs.filter(x => x.group === g).map(docRow).join('')}</div>`)).join('')}</div></div>`;
  }

  // ------------------------------------------------------------ module player (interactive theory)
  async function viewModule(cid, mid) {
    const c = state.course && state.course.id === cid ? state.course : await loadCourse(cid);
    const idx = c.modules.findIndex(m => m.id === mid);
    if (idx < 0) throw new Error('Module not found');
    const m = c.modules[idx];
    let step = 0;
    const solved = {}; // per step: interactive blocks done

    function blockHtml(b, si, bi) {
      const key = `${si}-${bi}`;
      switch (b.t) {
        case 'intro': return `<p class="text-lg sm:text-xl font-semibold text-slate-700 leading-relaxed">${b.html}</p>`;
        case 'text': return `<div class="prose-vklm text-slate-700 font-medium">${b.html}</div>`;
        case 'points': return `<div class="bg-klm-surface rounded-3xl p-5 sm:p-6">${b.title ? `<h3 class="font-black mb-3 text-[#0082B4] uppercase text-sm tracking-wide">${b.title}</h3>` : ''}<ul class="space-y-2.5">${b.items.map(i => `<li class="flex gap-3"><i class="fa-solid fa-circle-check text-[#00A1DE] mt-1"></i><span class="font-semibold text-slate-700 leading-relaxed">${i}</span></li>`).join('')}</ul></div>`;
        case 'table': return `<div class="overflow-x-auto rounded-2xl border border-slate-200">${b.title ? `<p class="font-black px-4 py-3 bg-klm-surface">${b.title}</p>` : ''}<table class="tbl"><thead><tr>${b.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(x => `<td class="font-semibold">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        case 'callout': {
          const s = { warning: ['fa-triangle-exclamation', 'bg-red-50 border-red-200 text-red-900', 'WARNING'], note: ['fa-circle-info', 'bg-klm-light border-[#00A1DE]/30 text-klm-navy', 'NOTE'], tip: ['fa-lightbulb', 'bg-amber-50 border-amber-200 text-amber-900', 'TIP'] }[b.kind || 'note'];
          return `<div class="border-2 ${s[1]} rounded-2xl px-5 py-4 flex gap-3"><i class="fa-solid ${s[0]} mt-1"></i><div><span class="font-black mr-1">${s[2]}</span><span class="font-semibold">${b.html}</span></div></div>`;
        }
        case 'cards': return `<div>${b.title ? `<h3 class="font-black mb-1">${b.title}</h3>` : ''}<p class="text-xs font-bold text-slate-400 mb-3"><i class="fa-solid fa-hand-pointer mr-1"></i>${t('tapFlip')}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${b.cards.map(([f, bk]) => `<div class="flip h-40" tabindex="0" role="button" data-flip><div class="flip-inner"><div class="flip-face bg-gradient-to-br from-[#00A1DE] to-[#0073A8] text-white font-black text-lg shadow-card">${f}</div><div class="flip-face flip-back bg-white border-2 border-[#00A1DE] text-klm-navy font-bold text-sm leading-snug shadow-card">${bk}</div></div></div>`).join('')}</div></div>`;
        case 'reveal': return `<div class="space-y-3">${b.title ? `<h3 class="font-black">${b.title}</h3>` : ''}${b.items.map(([q, a]) => `<div class="border border-slate-200 rounded-2xl p-4 bg-white"><p class="font-extrabold mb-2">${q}</p><button type="button" data-reveal class="text-sm font-extrabold text-[#00A1DE] hover:underline cursor-pointer"><i class="fa-solid fa-eye mr-1"></i>${t('reveal')}</button><p class="hidden mt-2 font-semibold text-emerald-800 bg-emerald-50 rounded-xl px-3 py-2">${a}</p></div>`).join('')}</div>`;
        case 'check': {
          const opts = b._order || (b._order = V.shuffle(b.options.map((o, i) => i)));
          return `<div class="border-2 border-[#00A1DE]/25 rounded-3xl p-5 sm:p-6 bg-white" data-check="${key}">
            <p class="text-xs font-extrabold uppercase tracking-wider text-[#00A1DE] mb-2"><i class="fa-solid fa-circle-question mr-1"></i>${t('checkTitle')}</p>
            <p class="font-black text-lg mb-4">${b.q}</p>
            <div class="space-y-2.5">${opts.map(i => `<button type="button" data-opt="${i}" class="opt w-full text-left border-2 border-slate-200 rounded-2xl px-4 py-3 font-bold cursor-pointer">${b.options[i]}</button>`).join('')}</div>
            <div data-fb class="hidden mt-4 rounded-2xl px-4 py-3 font-semibold"></div></div>`;
        }
        case 'order': {
          const ord = b._order || (b._order = V.shuffle(b.items.map((x, i) => i)));
          return `<div class="border-2 border-[#00A1DE]/25 rounded-3xl p-5 sm:p-6 bg-white" data-order="${key}">
            <p class="text-xs font-extrabold uppercase tracking-wider text-[#00A1DE] mb-2"><i class="fa-solid fa-arrow-down-1-9 mr-1"></i>${b.title || ''}</p>
            <p class="text-sm font-bold text-slate-500 mb-4">${t('orderHelp')}</p>
            <ol data-picked class="space-y-2 mb-4"></ol>
            <div class="flex flex-wrap gap-2" data-pool>${ord.map(i => `<button type="button" data-item="${i}" class="opt border-2 border-slate-200 rounded-2xl px-4 py-2.5 font-bold text-sm text-left cursor-pointer">${b.items[i]}</button>`).join('')}</div>
            <div class="flex items-center gap-3 mt-4"><button type="button" data-reset class="text-sm font-extrabold text-slate-500 hover:text-klm-navy cursor-pointer"><i class="fa-solid fa-rotate-left mr-1"></i>${t('orderReset')}</button><div data-fb class="hidden flex-1 rounded-2xl px-4 py-2 font-semibold text-sm"></div></div></div>`;
        }
        default: return '';
      }
    }

    function interactiveCount(si) { return m.steps[si].blocks.filter(b => b.t === 'check' || b.t === 'order').length; }
    function stepDone(si) { return (solved[si] || new Set()).size >= interactiveCount(si); }

    function render() {
      const s = m.steps[step];
      const last = step === m.steps.length - 1;
      const pct = Math.round((step + 1) / m.steps.length * 100);
      app.innerHTML = `<div class="fade-in max-w-4xl mx-auto">
        ${breadcrumb([[t('heroTitle'), '#/'], [c.title, `#/course/${c.id}`], [m.title]])}
        <div class="bg-white rounded-[2rem] shadow-card border border-slate-100 overflow-hidden">
          <div class="bg-gradient-to-br from-[#00A1DE] via-[#0092CA] to-[#0073A8] text-white px-6 sm:px-10 py-6">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-3">${chip(`${esc(c.topics[m.topic])}`, 'bg-white/20 text-white')}<span class="text-sm font-extrabold text-white/90">${t('step')} ${step + 1} ${t('of')} ${m.steps.length}</span></div>
            <h1 class="text-2xl sm:text-3xl font-black">${esc(m.title)}</h1>
            <div class="mt-4 h-2 bg-white/25 rounded-full overflow-hidden"><div class="h-full bg-white rounded-full transition-all" style="width:${pct}%"></div></div>
          </div>
          <div class="px-6 sm:px-10 py-8 space-y-6">
            ${s.title ? `<h2 class="text-2xl font-black text-klm-navy">${s.title}</h2>` : ''}
            ${s.blocks.map((b, bi) => blockHtml(b, step, bi)).join('')}
          </div>
          <div class="px-6 sm:px-10 py-5 bg-klm-surface border-t border-slate-100 flex items-center justify-between gap-3">
            ${btn(`<i class="fa-solid fa-arrow-left"></i>${t('previous')}`, `data-prev ${step === 0 ? 'disabled' : ''}`, 'ghost')}
            <div class="hidden sm:flex gap-1.5">${m.steps.map((x, i) => `<span class="w-2.5 h-2.5 rounded-full ${i === step ? 'bg-[#00A1DE]' : i < step ? 'bg-[#00A1DE]/40' : 'bg-slate-200'}"></span>`).join('')}</div>
            ${last ? btn(`<i class="fa-solid fa-flag-checkered"></i>${t('finishModule')}`, 'data-finish') : btn(`${t('next')}<i class="fa-solid fa-arrow-right"></i>`, 'data-next')}
          </div></div></div>`;
      // restore solved state of interactive blocks when navigating back
      app.querySelectorAll('[data-check]').forEach(el => { if ((solved[step] || new Set()).has(el.dataset.check)) markCheck(el, null, true); });
      app.querySelectorAll('[data-order]').forEach(el => { if ((solved[step] || new Set()).has(el.dataset.order)) { const [si, bi] = el.dataset.order.split('-').map(Number); const b = m.steps[si].blocks[bi]; el.querySelector('[data-picked]').innerHTML = b.items.map(x => `<li class="opt correct border-2 rounded-2xl px-4 py-2.5 font-bold text-sm">${x}</li>`).join(''); el.querySelector('[data-pool]').innerHTML = ''; showFb(el, true, t('orderOk') + (b.explain ? ' ' + b.explain : '')); } });
    }

    function showFb(el, ok, html) {
      const fb = el.querySelector('[data-fb]');
      fb.className = `mt-4 rounded-2xl px-4 py-3 font-semibold ${ok ? 'bg-emerald-50 text-emerald-900' : 'bg-red-50 text-red-900'}`;
      fb.innerHTML = html;
      fb.classList.remove('hidden');
    }
    function markCheck(el, chosen, restore) {
      const [si, bi] = el.dataset.check.split('-').map(Number);
      const b = m.steps[si].blocks[bi];
      el.querySelectorAll('[data-opt]').forEach(o => { o.disabled = true; const i = Number(o.dataset.opt); if (i === 0) o.classList.add('correct'); else if (i === chosen) o.classList.add('wrong'); });
      const ok = restore || chosen === 0;
      showFb(el, ok, `<b>${ok ? t('correct') : t('wrong')}</b> ${b.explain || ''}`);
    }

    app.onclick = async e => {
      const flip = e.target.closest('[data-flip]'); if (flip) { flip.classList.toggle('flipped'); return; }
      const rev = e.target.closest('[data-reveal]'); if (rev) { rev.nextElementSibling.classList.remove('hidden'); rev.remove(); return; }
      const opt = e.target.closest('[data-opt]');
      if (opt && !opt.disabled) { const el = opt.closest('[data-check]'); (solved[step] = solved[step] || new Set()).add(el.dataset.check); markCheck(el, Number(opt.dataset.opt)); return; }
      const item = e.target.closest('[data-item]');
      if (item) {
        const el = item.closest('[data-order]'); const [si, bi] = el.dataset.order.split('-').map(Number); const b = m.steps[si].blocks[bi];
        const picked = el.querySelector('[data-picked]');
        picked.insertAdjacentHTML('beforeend', `<li data-i="${item.dataset.item}" class="opt selected border-2 rounded-2xl px-4 py-2.5 font-bold text-sm flex gap-3"><span class="text-[#00A1DE] font-black">${picked.children.length + 1}.</span>${item.innerHTML}</li>`);
        item.remove();
        if (picked.children.length === b.items.length) {
          const seq = [...picked.children].map(li => Number(li.dataset.i));
          if (seq.every((v, i) => v === i)) { (solved[step] = solved[step] || new Set()).add(el.dataset.order); picked.querySelectorAll('li').forEach(li => { li.classList.remove('selected'); li.classList.add('correct'); }); showFb(el, true, `<b>${t('orderOk')}</b> ${b.explain || ''}`); }
          else showFb(el, false, t('orderBad'));
        }
        return;
      }
      const reset = e.target.closest('[data-reset]');
      if (reset) { const el = reset.closest('[data-order]'); if ((solved[step] || new Set()).has(el.dataset.order)) return; const [si, bi] = el.dataset.order.split('-').map(Number); const b = m.steps[si].blocks[bi]; b._order = V.shuffle(b.items.map((x, i) => i)); render(); return; }
      if (e.target.closest('[data-prev]')) { step = Math.max(0, step - 1); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      if (e.target.closest('[data-next]') || e.target.closest('[data-finish]')) {
        if (!stepDone(step)) { V.toast(m.steps[step].blocks.some(b => b.t === 'order') ? t('orderFirst') : t('answerFirst'), 'warn'); return; }
        if (e.target.closest('[data-next]')) { step++; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        const b = e.target.closest('[data-finish]'); b.disabled = true;
        try {
          await V.api(`/api/courses/${c.id}/modules/${m.id}/complete`, { method: 'POST', body: {} });
          m.done = true;
          const nxt = c.modules[idx + 1];
          app.innerHTML = `<div class="fade-in max-w-2xl mx-auto">${card(`<div class="text-center space-y-5 py-6">
            <div class="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-4xl mx-auto"><i class="fa-solid fa-circle-check"></i></div>
            <h1 class="text-3xl font-black">${t('moduleDone')}</h1><p class="font-bold text-slate-500">${esc(m.title)}</p>
            <div class="flex flex-wrap justify-center gap-3 pt-2">${btn(`<i class="fa-solid fa-arrow-left"></i>${t('backToCourse')}`, `data-go="#/course/${c.id}"`, 'ghost')}
            ${nxt ? btn(`${t('nextModule')}<i class="fa-solid fa-arrow-right"></i>`, `data-go="#/course/${c.id}/module/${nxt.id}"`) : btn(`<i class="fa-solid fa-list-check"></i>${t('startPre')}`, `data-go="#/course/${c.id}/prequiz"`)}</div></div>`)}</div>`;
        } catch (err) { b.disabled = false; V.toast(err.message, 'error'); }
      }
    };
    app.onkeydown = e => { const f = e.target.closest('[data-flip]'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); f.classList.toggle('flipped'); } };
    cleanup = () => { app.onclick = goHandler; app.onkeydown = null; };
    render();
  }

  // ------------------------------------------------------------ question renderer (pre-quiz and exam)
  function questionHtml(q, i, total, selected, flaggedSet) {
    return `<div class="fade-in">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4"><span class="text-sm font-extrabold text-slate-500">${t('question')} ${i + 1} ${t('of')} ${total}</span>${chip(esc(q.topicLabel))}</div>
      <h2 class="text-xl sm:text-2xl font-black mb-6 leading-snug">${esc(q.q)}</h2>
      <div class="space-y-3">${q.options.map((o, oi) => `<button type="button" data-ans="${o.k}" class="opt w-full text-left border-2 ${selected === o.k ? 'selected' : 'border-slate-200'} rounded-2xl px-5 py-4 font-bold flex gap-4 items-start cursor-pointer"><span class="w-8 h-8 rounded-xl ${selected === o.k ? 'bg-[#00A1DE] text-white' : 'bg-klm-surface text-[#0082B4]'} flex items-center justify-center font-black shrink-0">${'ABCDEF'[oi]}</span><span class="pt-1">${esc(o.t)}</span></button>`).join('')}</div>
      ${flaggedSet ? `<button type="button" data-flagq class="mt-5 text-sm font-extrabold ${flaggedSet.has(q.id) ? 'text-amber-600' : 'text-slate-400 hover:text-amber-600'} cursor-pointer"><i class="fa-solid fa-flag mr-1"></i>${flaggedSet.has(q.id) ? t('flagged') : t('flag')}</button>` : ''}</div>`;
  }

  // ------------------------------------------------------------ pre-quiz
  async function viewPreQuiz(cid) {
    const c = state.course && state.course.id === cid ? state.course : await loadCourse(cid);
    const quiz = await V.api(`/api/courses/${cid}/prequiz/start`, { method: 'POST', body: {} });
    const answers = {};
    let i = 0;
    function render() {
      const q = quiz.questions[i], n = quiz.questions.length, last = i === n - 1;
      app.innerHTML = `<div class="max-w-3xl mx-auto">
        ${breadcrumb([[t('heroTitle'), '#/'], [c.title, `#/course/${c.id}`], [t('prequiz')]])}
        <div class="bg-white rounded-[2rem] shadow-card border border-slate-100 overflow-hidden">
          <div class="px-6 sm:px-10 pt-6"><div class="flex gap-1">${quiz.questions.map((x, k) => `<button type="button" data-jump="${k}" aria-label="${t('question')} ${k + 1}" class="flex-1 h-2.5 rounded-full cursor-pointer ${k === i ? 'bg-[#00A1DE]' : answers[x.id] ? 'bg-[#00A1DE]/40' : 'bg-slate-200'}"></button>`).join('')}</div></div>
          <div class="px-6 sm:px-10 py-8">${questionHtml(q, i, n, answers[q.id])}</div>
          <div class="px-6 sm:px-10 py-5 bg-klm-surface border-t border-slate-100 flex items-center justify-between gap-3">
            ${btn(`<i class="fa-solid fa-arrow-left"></i>${t('previous')}`, `data-prev ${i === 0 ? 'disabled' : ''}`, 'ghost')}
            ${last ? btn(`<i class="fa-solid fa-paper-plane"></i>${t('submit')}`, 'data-submit') : btn(`${t('next')}<i class="fa-solid fa-arrow-right"></i>`, `data-next`)}
          </div></div></div>`;
    }
    app.onclick = async e => {
      const a = e.target.closest('[data-ans]');
      if (a) { answers[quiz.questions[i].id] = a.dataset.ans; render(); return; }
      const j = e.target.closest('[data-jump]'); if (j) { i = Number(j.dataset.jump); render(); return; }
      if (e.target.closest('[data-prev]')) { i = Math.max(0, i - 1); render(); return; }
      if (e.target.closest('[data-next]')) { i++; render(); return; }
      if (e.target.closest('[data-submit]')) {
        const open = quiz.questions.filter(q => !answers[q.id]).length;
        const ok = await V.dialog({ title: t('submitConfirm'), body: open ? fmt(t('submitUnanswered'), { n: open }) : '', confirm: t('submit') });
        if (!ok) return;
        try {
          const r = await V.api(`/api/courses/${cid}/prequiz/submit`, { method: 'POST', body: { token: quiz.token, answers } });
          state.course = null;
          renderPreResult(c, r);
        } catch (err) { V.toast(err.message, 'error'); }
      }
    };
    cleanup = () => { app.onclick = goHandler; };
    render();
  }

  function topicBars(topics, passMark) {
    return `<div class="space-y-3">${topics.sort((a, b) => a.pct - b.pct).map(tp => `<div><div class="flex justify-between text-sm font-extrabold mb-1"><span>${esc(tp.label)}</span><span class="${tp.pct >= passMark ? 'text-emerald-700' : 'text-red-600'}">${tp.correct}/${tp.total} · ${tp.pct}%</span></div>${bar(tp.pct, tp.pct >= passMark)}</div>`).join('')}</div>`;
  }

  function renderPreResult(c, r) {
    const weakTopics = r.topics.filter(x => r.weak.includes(x.topic));
    app.onclick = e => { if (e.target.closest('[data-retry]')) route(); };
    cleanup = () => { app.onclick = null; };
    app.innerHTML = `<div class="fade-in max-w-4xl mx-auto space-y-6">
      ${breadcrumb([[t('heroTitle'), '#/'], [c.title, `#/course/${c.id}`], [t('prequiz')]])}
      ${card(`<div class="flex flex-col sm:flex-row items-center gap-8">${ring(r.score, 150, 14, r.passed ? '#10b981' : '#ef4444', t('score'))}
        <div class="flex-1 text-center sm:text-left space-y-3">${chip(`<i class="fa-solid ${r.passed ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>${r.passed ? t('resultPassed') : t('resultFailed')}`, r.passed ? 'bg-emerald-500 text-white text-sm' : 'bg-red-500 text-white text-sm')}
          <h1 class="text-3xl font-black">${r.correct}/${r.total} ${V.lang === 'nl' ? 'goed' : 'correct'}</h1>
          <p class="font-semibold text-slate-600">${r.passed ? t('prePassedNext') : fmt(t('weakText'), { p: r.passMark })}</p>
          <div class="flex flex-wrap justify-center sm:justify-start gap-3 pt-1">${btn(`<i class="fa-solid fa-rotate-right"></i>${t('retryPre')}`, 'data-retry', r.passed ? 'light' : 'primary')}${btn(`${t('backToCourse')}`, `data-go="#/course/${c.id}"`, 'ghost')}</div></div></div>`)}
      <div class="grid md:grid-cols-2 gap-6">
        ${card(`<h2 class="text-xl font-black mb-5">${t('perTopic')}</h2>${topicBars(r.topics, r.passMark)}`)}
        ${card(`<h2 class="text-xl font-black mb-3">${t('weakTitle')}</h2>${weakTopics.length ? `<p class="text-sm font-semibold text-slate-600 mb-4">${fmt(t('weakText'), { p: r.passMark })}</p><div class="space-y-3">${weakTopics.map(tp => `<div class="border-2 border-red-100 bg-red-50/50 rounded-2xl p-4"><p class="font-black text-red-900">${esc(tp.label)} <span class="font-bold text-sm">(${tp.pct}%)</span></p>${r.weakModules.filter(m => m.topic === tp.topic).map(m => `<a href="#/course/${c.id}/module/${m.id}" class="inline-flex items-center gap-2 mt-2 text-sm font-extrabold text-[#0082B4] hover:text-[#00A1DE]"><i class="fa-solid fa-book-open"></i>${t('repeatModule')}: ${esc(m.title)}</a>`).join('<br>')}</div>`).join('')}</div>` : `<p class="font-bold text-emerald-700"><i class="fa-solid fa-star mr-1"></i>${t('weakNone')}</p>`}`)}
      </div>
      ${card(`<h2 class="text-xl font-black mb-5">${t('reviewTitle')}</h2><ol class="space-y-4">${r.detail.map((d, k) => `<li class="border-2 ${d.ok ? 'border-emerald-100' : 'border-red-100'} rounded-2xl p-5">
        <div class="flex items-start gap-3"><span class="w-8 h-8 rounded-xl ${d.ok ? 'bg-emerald-500' : 'bg-red-500'} text-white flex items-center justify-center shrink-0"><i class="fa-solid ${d.ok ? 'fa-check' : 'fa-xmark'}"></i></span>
        <div class="flex-1"><p class="font-black mb-2">${k + 1}. ${esc(d.q)}</p>
        ${!d.ok ? `<p class="text-sm font-bold text-red-700"><span class="text-slate-500">${t('yourAnswer')}:</span> ${esc(d.given || t('noAnswer'))}</p>` : ''}
        <p class="text-sm font-bold text-emerald-800"><span class="text-slate-500">${t('correctAnswer')}:</span> ${esc(d.correct)}</p>
        ${d.explain ? `<p class="text-sm font-semibold text-slate-600 mt-2 bg-klm-surface rounded-xl px-3 py-2"><i class="fa-solid fa-lightbulb text-amber-500 mr-1"></i>${esc(d.explain)}</p>` : ''}</div></div></li>`).join('')}</ol>`)}
    </div>`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ------------------------------------------------------------ exam
  async function viewExam(cid) {
    const c = await loadCourse(cid);
    if (c.exam.status !== 'open' && c.exam.status !== 'active') { location.hash = `#/course/${cid}`; return; }
    if (c.exam.status === 'open') {
      const ok = await V.dialog({
        title: t('examRulesTitle'),
        body: `<ul class="space-y-2 text-left">${t('examRules').map(r => `<li class="flex gap-2"><i class="fa-solid fa-circle-check text-[#00A1DE] mt-1"></i><span>${fmt(r, { n: c.exam.questions, m: c.exam.minutes, p: c.exam.passMark })}</span></li>`).join('')}</ul>`,
        confirm: `<i class="fa-solid fa-play mr-1"></i>${t('examStartConfirm')}`,
      });
      if (!ok) { location.hash = `#/course/${cid}`; return; }
    }
    const ex = await V.api(`/api/courses/${cid}/exam/start`, { method: 'POST', body: {} });
    const answers = { ...ex.answers };
    const flagged = new Set();
    const skew = Date.now() - ex.now;
    let i = 0, saving = 0, finished = false;

    const left = () => Math.max(0, ex.deadline - (Date.now() - skew));
    const clock = ms => { const s = Math.ceil(ms / 1000); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };

    function render() {
      const q = ex.questions[i], n = ex.questions.length, last = i === n - 1;
      app.innerHTML = `<div class="grid lg:grid-cols-12 gap-6">
        <div class="lg:col-span-8"><div class="bg-white rounded-[2rem] shadow-card border border-slate-100 overflow-hidden">
          <div class="px-6 sm:px-10 py-8">${questionHtml(q, i, n, answers[q.id], flagged)}</div>
          <div class="px-6 sm:px-10 py-5 bg-klm-surface border-t border-slate-100 flex items-center justify-between gap-3">
            ${btn(`<i class="fa-solid fa-arrow-left"></i>${t('previous')}`, `data-prev ${i === 0 ? 'disabled' : ''}`, 'ghost')}
            ${last ? btn(`<i class="fa-solid fa-paper-plane"></i>${t('submit')}`, 'data-submit') : btn(`${t('next')}<i class="fa-solid fa-arrow-right"></i>`, 'data-next')}
          </div></div></div>
        <aside class="lg:col-span-4"><div class="lg:sticky lg:top-28 space-y-4">
          <div class="bg-klm-navy text-white rounded-[2rem] p-6 shadow-card">
            <p class="text-xs font-extrabold uppercase tracking-wider text-[#00A1DE]">${esc(c.title)} · ${t('exam')}</p>
            <p class="text-sm font-bold text-white/70 mt-3">${t('timeLeft')}</p><p id="exam-clock" class="text-5xl font-black tabular-nums">${clock(left())}</p>
            <p id="save-state" class="text-xs font-bold text-white/60 mt-2"><i class="fa-solid fa-cloud mr-1"></i>${t('savedAll')}</p></div>
          <div class="bg-white rounded-[2rem] p-6 shadow-card border border-slate-100">
            <div class="grid grid-cols-5 gap-2">${ex.questions.map((x, k) => `<button type="button" data-jump="${k}" class="relative h-11 rounded-xl font-black text-sm cursor-pointer border-2 ${k === i ? 'border-[#00A1DE] text-[#00A1DE]' : 'border-transparent'} ${answers[x.id] ? 'bg-[#00A1DE] text-white' : 'bg-klm-surface text-slate-500'}">${k + 1}${flagged.has(x.id) ? '<i class="fa-solid fa-flag text-amber-400 text-[9px] absolute top-1 right-1"></i>' : ''}</button>`).join('')}</div>
            <p class="text-xs font-bold text-slate-500 mt-4">${Object.keys(answers).length}/${n} · ${n - Object.keys(answers).length} ${t('unanswered')}</p>
            <div class="mt-4">${btn(`<i class="fa-solid fa-paper-plane"></i>${t('submit')}`, 'data-submit', 'light')}</div></div>
        </div></aside></div>`;
    }

    async function saveAnswer(qid, key) {
      saving++; setSave();
      try { await V.api(`/api/courses/${cid}/exam/answer`, { method: 'POST', body: { attemptId: ex.attemptId, qid, key } }); }
      catch (e) { if (e.data && e.data.ended) return submit(true); V.toast(e.message, 'error'); }
      finally { saving--; setSave(); }
    }
    function setSave() { const el = document.getElementById('save-state'); if (el) el.innerHTML = saving ? `<i class="fa-solid fa-circle-notch spin mr-1"></i>${t('saving')}` : `<i class="fa-solid fa-cloud mr-1"></i>${t('savedAll')}`; }

    async function submit(auto) {
      if (finished) return; finished = true;
      clearInterval(timer);
      try {
        const r = await V.api(`/api/courses/${cid}/exam/submit`, { method: 'POST', body: { attemptId: ex.attemptId, answers } });
        state.course = null;
        renderExamResult(c, r, auto);
      } catch (e) { finished = false; V.toast(e.message, 'error'); }
    }

    const timer = setInterval(() => {
      const el = document.getElementById('exam-clock');
      const ms = left();
      if (el) { el.textContent = clock(ms); el.classList.toggle('text-red-400', ms < 120000); }
      if (ms <= 0) submit(true);
    }, 500);
    const warn = e => { if (!finished) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);

    app.onclick = async e => {
      const a = e.target.closest('[data-ans]');
      if (a) { const qid = ex.questions[i].id; answers[qid] = a.dataset.ans; render(); saveAnswer(qid, a.dataset.ans); return; }
      if (e.target.closest('[data-flagq]')) { const id = ex.questions[i].id; flagged.has(id) ? flagged.delete(id) : flagged.add(id); render(); return; }
      const j = e.target.closest('[data-jump]'); if (j) { i = Number(j.dataset.jump); render(); return; }
      if (e.target.closest('[data-prev]')) { i = Math.max(0, i - 1); render(); return; }
      if (e.target.closest('[data-next]')) { i++; render(); return; }
      if (e.target.closest('[data-submit]')) {
        const open = ex.questions.filter(q => !answers[q.id]).length;
        const ok = await V.dialog({ title: t('submitConfirm'), body: open ? fmt(t('submitUnanswered'), { n: open }) : '', confirm: t('submit') });
        if (ok) submit(false);
      }
    };
    cleanup = () => { clearInterval(timer); window.removeEventListener('beforeunload', warn); app.onclick = goHandler; };
    render();
  }

  function renderExamResult(c, r, auto) {
    if (cleanup) { cleanup(); cleanup = null; }
    app.innerHTML = `<div class="fade-in max-w-4xl mx-auto space-y-6">
      ${breadcrumb([[t('heroTitle'), '#/'], [c.title, `#/course/${c.id}`], [t('exam')]])}
      ${auto || r.endReason === 'time' ? `<div class="bg-amber-100 text-amber-900 rounded-2xl px-5 py-3 font-bold"><i class="fa-solid fa-clock mr-2"></i>${t('timeUp')}</div>` : ''}
      ${card(`<div class="flex flex-col sm:flex-row items-center gap-8">${ring(r.score, 160, 15, r.passed ? '#10b981' : '#ef4444', t('score'))}
        <div class="flex-1 text-center sm:text-left space-y-3">${chip(`<i class="fa-solid ${r.passed ? 'fa-trophy' : 'fa-circle-xmark'}"></i>${r.passed ? t('resultPassed') : t('resultFailed')}`, r.passed ? 'bg-emerald-500 text-white text-sm' : 'bg-red-500 text-white text-sm')}
          <h1 class="text-3xl font-black">${t('examSubmitted')}</h1><p class="font-bold text-slate-500">${r.correct}/${r.total} · ${V.lang === 'nl' ? 'norm' : 'pass mark'} ${r.passMark}%</p>
          <p class="font-semibold text-slate-600">${r.passed ? t('examPassText') : fmt(t('examFailText'), { p: r.passMark })}</p>
          ${btn(t('backToCourse'), `data-go="#/course/${c.id}"`, 'ghost')}</div></div>`)}
      ${card(`<h2 class="text-xl font-black mb-2">${t('perTopic')}</h2><p class="text-sm font-semibold text-slate-500 mb-5">${t('examTopicsNote')}</p>${topicBars(r.topics, r.passMark)}`)}</div>`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // global click handler for data-go buttons
  const goHandler = null;
  document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g && !g.disabled) location.hash = g.dataset.go; });

  V.boot().then(route);
})();
