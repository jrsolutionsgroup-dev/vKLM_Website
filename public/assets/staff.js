// vKLM Flight Academy - Staff backend (Executive Staff and Academy)
(function () {
  const V = window.VKLM, esc = V.esc, t = k => V.t(k);
  const app = document.getElementById('app');

  V.pageDict = {
    nl: {
      title: 'Staff dashboard', loginTitle: 'Staff login', loginText: 'Log in met Discord. Alleen leden met de rol Executive Staff of Academy krijgen toegang tot dit scherm.',
      denied: 'Geen toegang', deniedText: 'Je account heeft geen Executive Staff- of Academy-rol in de vKLM Discord-server.',
      mfaTitle: 'Zet eerst twee-factor-authenticatie aan', mfaText: 'Je hebt een staff-rol, maar je Discord-account heeft geen twee-factor-authenticatie (2FA). Voor de veiligheid van de academy is 2FA verplicht voor staff.',
      mfaSteps: ['Open Discord en ga naar Gebruikersinstellingen → Mijn account.', 'Klik op "Twee-factor-authenticatie inschakelen" en volg de stappen met een authenticator-app.', 'Kom terug, log uit en log opnieuw in met Discord.'], relogin: 'Uitloggen en opnieuw inloggen',
      security: 'Beveiliging',
      tabs: { overview: 'Overzicht', students: 'Studenten', add: 'Lid toevoegen', admin: 'Beheer' },
      stats: { students: 'Studenten', se: 'Single Engine', me: 'Multi Engine', tr: 'Type Rating', ready: 'Klaar voor examen', open: 'Open examens' },
      ready: 'Klaar voor examen', readyText: 'Pre-quiz gehaald, wachten tot jij het examen openzet.', openExams: 'Open examens', recent: 'Recente examenresultaten', none: 'Niets te tonen.',
      openExam: 'Examen openzetten', closeExam: 'Examen sluiten', endActive: 'Lopend examen beëindigen', days: 'dagen geldig', search: 'Zoek op naam...', allRoles: 'Alle rollen',
      student: 'Student', roles: 'Rollen', courses: 'Cursussen', lastSeen: 'Laatst gezien', view: 'Bekijken', back: 'Terug naar studenten',
      sync: 'Rollen synchroniseren met Discord', synced: 'Rollen bijgewerkt vanuit Discord', addRole: 'Rol geven', removeRole: 'Rol afnemen',
      rolesHelp: 'Rollen worden via de Discord-bot gegeven en afgenomen. Ze bepalen direct de toegang in de lesomgeving.',
      typeRatings: 'Type ratings vrijgeven', typeHelp: 'Een student met de rol Type Rating ziet alleen de type ratings die jij hier aanzet.', needTr: 'Let op: deze student heeft de Discord-rol Type Rating nog niet.',
      notes: 'Notities (alleen zichtbaar voor staff)', progress: 'Voortgang per cursus', theory: 'Theorie', prequiz: 'Pre-quiz', exam: 'Examen', checkride: 'Checkride', best: 'beste',
      noAccessCourse: 'geen toegang', attempts: 'Examenpogingen', details: 'Details', crPassed: 'Checkride geslaagd', crFailed: 'Checkride niet geslaagd', crClear: 'Wissen', crNotes: 'Opmerkingen checkride',
      reset: 'Voortgang resetten', resetConfirm: 'Alle voortgang van deze cursus (modules, pre-quiz, examens) wordt gewist. Doorgaan?',
      st: { locked: 'Vergrendeld', 'needs-prequiz': 'Pre-quiz nog niet gehaald', waiting: 'Wacht op opening', open: 'Open', active: 'Bezig', passed: 'Geslaagd' },
      addTitle: 'Lid toevoegen aan de academy', addText: 'Zoek een lid van de vKLM Discord-server op gebruikersnaam of Discord ID en geef de juiste academy-rol. De bot zet de rol direct in Discord.', searchPh: 'Gebruikersnaam of Discord ID', searchBtn: 'Zoeken',
      known: 'heeft al ingelogd', profile: 'Profiel', noResults: 'Geen leden gevonden.',
      settings: 'Instellingen', examQuestions: 'Vragen per examen', examMinutes: 'Examentijd (minuten)', examOpenDays: 'Examen standaard open (dagen)', preQuestions: 'Vragen per pre-quiz',
      passNote: 'Slagingsnormen liggen vast: pre-quiz {pre}%, examen {exam}%.', courseToggle: 'Cursussen aan/uit', courseHelp: 'Een uitgezette cursus is onzichtbaar voor studenten (staff ziet hem nog wel).',
      discord: 'Discord-koppeling', check: 'Opnieuw controleren', audit: 'Logboek', export: 'Exporteer resultaten (CSV)',
      backup: 'Back-up', backupText: 'Download regelmatig een back-up van alle voortgang, resultaten, instellingen en het logboek, en bewaar die op een veilige plek.', backupBtn: 'Download back-up', restoreTitle: 'Back-up terugzetten', restoreText: 'Dit vervangt ALLE huidige gegevens door de back-up. Kies het bestand en typ HERSTEL ter bevestiging.', restoreWord: 'HERSTEL', restoreBtn: 'Terugzetten', restoreDone: 'Back-up teruggezet: {n} leden', restoreNeed: 'Kies een bestand en typ HERSTEL', platform: 'Draait op', questions: 'vragen', modules: 'modules',
      attemptTitle: 'Examenpoging', yourAnswer: 'Antwoord student', correctAnswer: 'Juiste antwoord', noAnswer: 'Geen antwoord', endReason: { submitted: 'ingeleverd', time: 'tijd om', 'ended-by-staff': 'beëindigd door staff' },
      openConfirm: 'Examen openzetten voor {n} - {c}?', opened: 'Examen opengezet', closed: 'Examen gesloten', saved: 'Opgeslagen', roleDone: 'Rol bijgewerkt in Discord',
    },
    en: {
      title: 'Staff dashboard', loginTitle: 'Staff login', loginText: 'Log in with Discord. Only members with the Executive Staff or Academy role can open this screen.',
      denied: 'No access', deniedText: 'Your account does not have the Executive Staff or Academy role in the vKLM Discord server.',
      mfaTitle: 'Turn on two-factor authentication first', mfaText: 'You have a staff role, but your Discord account does not have two-factor authentication (2FA). For the safety of the academy, 2FA is required for staff.',
      mfaSteps: ['Open Discord and go to User Settings → My Account.', 'Click "Enable Two-Factor Auth" and follow the steps with an authenticator app.', 'Come back, log out and log in again with Discord.'], relogin: 'Log out and log in again',
      security: 'Security',
      tabs: { overview: 'Overview', students: 'Students', add: 'Add member', admin: 'Administration' },
      stats: { students: 'Students', se: 'Single Engine', me: 'Multi Engine', tr: 'Type Rating', ready: 'Ready for exam', open: 'Open exams' },
      ready: 'Ready for exam', readyText: 'Passed the pre-quiz, waiting for you to open the exam.', openExams: 'Open exams', recent: 'Recent exam results', none: 'Nothing to show.',
      openExam: 'Open exam', closeExam: 'Close exam', endActive: 'End running exam', days: 'days valid', search: 'Search by name...', allRoles: 'All roles',
      student: 'Student', roles: 'Roles', courses: 'Courses', lastSeen: 'Last seen', view: 'View', back: 'Back to students',
      sync: 'Sync roles with Discord', synced: 'Roles updated from Discord', addRole: 'Give role', removeRole: 'Remove role',
      rolesHelp: 'Roles are given and removed through the Discord bot. They set the access in the learning environment straight away.',
      typeRatings: 'Enable type ratings', typeHelp: 'A student with the Type Rating role only sees the type ratings you switch on here.', needTr: 'Note: this student does not have the Type Rating Discord role yet.',
      notes: 'Notes (staff only)', progress: 'Progress per course', theory: 'Theory', prequiz: 'Pre-quiz', exam: 'Exam', checkride: 'Checkride', best: 'best',
      noAccessCourse: 'no access', attempts: 'Exam attempts', details: 'Details', crPassed: 'Checkride passed', crFailed: 'Checkride failed', crClear: 'Clear', crNotes: 'Checkride remarks',
      reset: 'Reset progress', resetConfirm: 'All progress for this course (modules, pre-quiz, exams) will be deleted. Continue?',
      st: { locked: 'Locked', 'needs-prequiz': 'Pre-quiz not passed', waiting: 'Waiting to be opened', open: 'Open', active: 'In progress', passed: 'Passed' },
      addTitle: 'Add a member to the academy', addText: 'Search a member of the vKLM Discord server by username or Discord ID and give the right academy role. The bot sets the role in Discord straight away.', searchPh: 'Username or Discord ID', searchBtn: 'Search',
      known: 'has logged in', profile: 'Profile', noResults: 'No members found.',
      settings: 'Settings', examQuestions: 'Questions per exam', examMinutes: 'Exam time (minutes)', examOpenDays: 'Exam open by default (days)', preQuestions: 'Questions per pre-quiz',
      passNote: 'Pass marks are fixed: pre-quiz {pre}%, exam {exam}%.', courseToggle: 'Courses on/off', courseHelp: 'A course that is switched off is hidden from students (staff can still see it).',
      discord: 'Discord connection', check: 'Check again', audit: 'Audit log', export: 'Export results (CSV)',
      backup: 'Back-up', backupText: 'Download a back-up of all progress, results, settings and the audit log regularly, and keep it somewhere safe.', backupBtn: 'Download back-up', restoreTitle: 'Restore a back-up', restoreText: 'This replaces ALL current data with the back-up. Choose the file and type RESTORE to confirm.', restoreWord: 'RESTORE', restoreBtn: 'Restore', restoreDone: 'Back-up restored: {n} members', restoreNeed: 'Choose a file and type RESTORE', platform: 'Running on', questions: 'questions', modules: 'modules',
      attemptTitle: 'Exam attempt', yourAnswer: 'Student answer', correctAnswer: 'Correct answer', noAnswer: 'No answer', endReason: { submitted: 'submitted', time: 'time up', 'ended-by-staff': 'ended by staff' },
      openConfirm: 'Open the exam for {n} - {c}?', opened: 'Exam opened', closed: 'Exam closed', saved: 'Saved', roleDone: 'Role updated in Discord',
    },
  };
  const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => o[k]);
  const card = (inner, cls = '') => `<div class="bg-white rounded-[2rem] p-6 sm:p-8 shadow-card border border-slate-100 ${cls}">${inner}</div>`;
  const chip = (txt, cls = 'bg-klm-light text-[#00A1DE]') => `<span class="inline-flex items-center gap-1.5 ${cls} font-extrabold text-xs px-3 py-1 rounded-full whitespace-nowrap">${txt}</span>`;
  const btn = (label, attrs = '', kind = 'primary', size = 'px-5 py-2.5 text-sm') => {
    const k = { primary: 'bg-[#00A1DE] hover:bg-[#0082B4] text-white shadow-pill', light: 'bg-klm-light hover:bg-[#d4effa] text-[#0082B4]', ghost: 'bg-slate-100 hover:bg-slate-200 text-klm-navy', danger: 'bg-red-50 hover:bg-red-100 text-red-700', ok: 'bg-emerald-500 hover:bg-emerald-600 text-white' }[kind];
    return `<button ${/\btype=/.test(attrs) ? '' : 'type="button"'} ${attrs} class="inline-flex items-center justify-center gap-2 ${k} font-extrabold ${size} rounded-full transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">${label}</button>`;
  };
  const stChip = st => {
    const m = { locked: 'bg-slate-100 text-slate-500', 'needs-prequiz': 'bg-slate-100 text-slate-600', waiting: 'bg-amber-100 text-amber-800', open: 'bg-emerald-100 text-emerald-800', active: 'bg-blue-100 text-blue-800', passed: 'bg-emerald-500 text-white' }[st];
    return chip(t('st.' + st), m);
  };
  let cleanup = null;

  // ------------------------------------------------------------ router
  async function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    V.header('staff'); V.footer();
    if (!V.me) return viewLogin();
    if (V.me.needs2fa) return viewNeeds2fa();
    if (!V.me.isStaff) return viewDenied();
    const h = location.hash.replace(/^#\/?/, '').split('/');
    const tab = h[0] || 'overview';
    app.innerHTML = shell(tab === 'student' ? 'students' : tab) + `<div id="view" class="mt-8"><div class="flex justify-center py-16 text-[#00A1DE] text-2xl"><i class="fa-solid fa-circle-notch spin"></i></div></div>`;
    const view = document.getElementById('view');
    try {
      if (tab === 'students') await viewStudents(view);
      else if (tab === 'student' && h[1]) await viewStudent(view, h[1]);
      else if (tab === 'add') await viewAdd(view);
      else if (tab === 'admin' && V.me.isExec) await viewAdmin(view);
      else await viewOverview(view);
    } catch (e) {
      if (e.status === 401) { V.me = null; return viewLogin(); }
      view.innerHTML = card(`<p class="font-black text-red-600"><i class="fa-solid fa-triangle-exclamation mr-2"></i>${esc(e.message)}</p>`);
    }
  }
  window.addEventListener('hashchange', route);
  V.onLang = route;

  function shell(active) {
    const tabs = [['overview', 'fa-gauge-high'], ['students', 'fa-user-graduate'], ['add', 'fa-user-plus']].concat(V.me.isExec ? [['admin', 'fa-sliders']] : []);
    return `<section class="relative overflow-hidden bg-klm-navy rounded-[2.25rem] p-6 sm:p-8 text-white shadow-card">
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-[#00A1DE]/20 rounded-full blur-2xl pointer-events-none"></div>
      <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div class="flex items-center gap-4">${V.avatar(V.me, 'w-14 h-14 ring-4 ring-white/20')}<div>
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#00A1DE]">vKLM Flight Academy</p><h1 class="text-2xl sm:text-3xl font-black">${t('title')}</h1>
          <div class="flex flex-wrap gap-1.5 mt-1">${V.me.roles.filter(r => ['exec', 'academy'].includes(r)).map(V.roleChip).join('')}</div></div></div>
        <nav class="flex flex-wrap gap-2">${tabs.map(([k, i]) => `<a href="#/${k}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-extrabold text-sm transition-all ${active === k ? 'bg-[#00A1DE] text-white shadow-pill' : 'bg-white/10 hover:bg-white/20'}"><i class="fa-solid ${i}"></i>${t('tabs.' + k)}</a>`).join('')}</nav>
      </div></section>`;
  }

  function viewLogin() {
    app.innerHTML = `<div class="max-w-xl mx-auto fade-in">${card(`<div class="text-center space-y-5 py-4">
      <div class="w-20 h-20 rounded-3xl bg-klm-navy text-white flex items-center justify-center text-4xl mx-auto"><i class="fa-solid fa-user-shield"></i></div>
      <h1 class="text-3xl font-black">${t('loginTitle')}</h1><p class="text-slate-600 font-semibold">${t('loginText')}</p>
      <a href="${V.loginUrl('/staff')}" class="inline-flex items-center gap-3 bg-[#5865F2] hover:bg-[#4752c4] text-white font-extrabold text-lg px-7 py-4 rounded-full shadow-lg transition-all"><i class="fa-brands fa-discord text-2xl"></i>${t('login')}</a></div>`, 'border-2 !border-[#00A1DE]/25')}</div>`;
    V.loginNotice();
  }
  function viewNeeds2fa() {
    app.innerHTML = `<div class="max-w-xl mx-auto fade-in">${card(`<div class="space-y-5 py-2">
      <div class="w-20 h-20 rounded-3xl bg-amber-100 text-amber-600 flex items-center justify-center text-4xl mx-auto"><i class="fa-solid fa-shield-halved"></i></div>
      <h1 class="text-2xl sm:text-3xl font-black text-center">${t('mfaTitle')}</h1><p class="text-slate-600 font-semibold">${t('mfaText')}</p>
      <ol class="space-y-2">${t('mfaSteps').map((x, i) => `<li class="flex gap-3 bg-klm-surface rounded-2xl px-4 py-3 font-bold text-sm"><span class="w-6 h-6 rounded-full bg-[#00A1DE] text-white flex items-center justify-center text-xs shrink-0">${i + 1}</span>${esc(x)}</li>`).join('')}</ol>
      <div class="text-center">${btn(`<i class="fa-brands fa-discord"></i>${t('relogin')}`, 'id="relogin"', 'primary', 'px-6 py-3')}</div></div>`, 'border-2 !border-amber-200')}</div>`;
    document.getElementById('relogin').onclick = async () => { await V.api('/auth/logout', { method: 'POST' }); location.href = V.loginUrl('/staff'); };
  }
  function viewDenied() {
    app.innerHTML = `<div class="max-w-xl mx-auto fade-in">${card(`<div class="text-center space-y-4 py-4"><div class="w-20 h-20 rounded-3xl bg-red-50 text-red-500 flex items-center justify-center text-4xl mx-auto"><i class="fa-solid fa-ban"></i></div>
      <h1 class="text-3xl font-black">${t('denied')}</h1><p class="text-slate-600 font-semibold">${t('deniedText')}</p><a href="/academy" class="inline-block text-[#00A1DE] font-extrabold">${t('learning')} <i class="fa-solid fa-arrow-right"></i></a></div>`)}</div>`;
  }

  // ------------------------------------------------------------ overview
  async function viewOverview(view) {
    const d = await V.api('/api/staff/overview');
    const stat = (k, i, v) => `<div class="bg-white rounded-3xl p-5 shadow-card border border-slate-100"><div class="w-10 h-10 rounded-2xl bg-klm-light text-[#00A1DE] flex items-center justify-center mb-3"><i class="fa-solid ${i}"></i></div><p class="text-3xl font-black text-[#00A1DE]">${v}</p><p class="text-sm font-bold text-slate-600">${t('stats.' + k)}</p></div>`;
    const person = (r, right) => `<li class="flex items-center gap-3 bg-klm-surface rounded-2xl px-4 py-3"><a href="#/student/${r.uid}" class="flex items-center gap-3 flex-1 min-w-0">${V.avatar({ avatar: r.avatar, displayName: r.name }, 'w-9 h-9')}<span class="min-w-0"><span class="block font-extrabold truncate">${esc(r.name)}</span><span class="text-xs font-bold text-slate-500">${esc(r.course)}</span></span></a>${right}</li>`;
    view.innerHTML = `<div class="fade-in space-y-8">
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">${stat('students', 'fa-user-graduate', d.counts.students)}${stat('se', 'fa-plane', d.counts.se)}${stat('me', 'fa-plane-up', d.counts.me)}${stat('tr', 'fa-jet-fighter-up', d.counts.tr)}${stat('ready', 'fa-hourglass-half', d.counts.ready)}${stat('open', 'fa-lock-open', d.counts.open)}</div>
      <div class="grid lg:grid-cols-3 gap-6">
        ${card(`<h2 class="text-xl font-black mb-1">${t('ready')}</h2><p class="text-sm font-semibold text-slate-500 mb-4">${t('readyText')}</p>${d.ready.length ? `<ul class="space-y-2">${d.ready.map(r => person(r, btn('<i class="fa-solid fa-lock-open"></i>', `data-open="${r.uid}|${r.courseId}|${esc(r.name)}|${esc(r.course)}" title="${t('openExam')}"`, 'ok', 'w-9 h-9'))).join('')}</ul>` : `<p class="text-sm font-bold text-slate-400">${t('none')}</p>`}`, 'border-2 !border-amber-200')}
        ${card(`<h2 class="text-xl font-black mb-4">${t('openExams')}</h2>${d.openExams.length ? `<ul class="space-y-2">${d.openExams.map(r => person(r, stChip(r.status))).join('')}</ul>` : `<p class="text-sm font-bold text-slate-400">${t('none')}</p>`}`)}
        ${card(`<h2 class="text-xl font-black mb-4">${t('recent')}</h2>${d.recent.length ? `<ul class="space-y-2">${d.recent.map(r => person(r, chip(r.score + '%', r.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'))).join('')}</ul>` : `<p class="text-sm font-bold text-slate-400">${t('none')}</p>`}`)}
      </div></div>`;
    view.onclick = async e => {
      const b = e.target.closest('[data-open]'); if (!b) return;
      const [uid, courseId, n, c] = b.dataset.open.split('|');
      if (await openExam(uid, courseId, n, c)) route();
    };
    cleanup = () => { view.onclick = null; };
  }

  async function openExam(uid, courseId, name, course) {
    const ok = await V.dialog({ title: fmt(t('openConfirm'), { n: name, c: course }), body: `<label class="flex items-center gap-3 font-bold">${t('days')}: <input id="dlg-days" type="number" min="1" max="60" value="7" class="w-24 px-3 py-2 rounded-xl border border-slate-200"></label>`, confirm: t('openExam') });
    if (!ok) return false;
    const days = (document.getElementById('dlg-days') || {}).value;
    try { await V.api(`/api/staff/students/${uid}/exam`, { body: { courseId, action: 'open', days } }); V.toast(t('opened')); return true; }
    catch (e) { V.toast(e.message, 'error'); return false; }
  }

  // ------------------------------------------------------------ students
  async function viewStudents(view) {
    const list = await V.api('/api/staff/students');
    let q = '', role = '';
    function render() {
      const rows = list.filter(s => (!q || s.displayName.toLowerCase().includes(q) || s.username.toLowerCase().includes(q)) && (!role || s.roles.includes(role)));
      document.getElementById('rows').innerHTML = rows.length ? rows.map(s => `<tr class="hover:bg-klm-surface/70 cursor-pointer" data-href="#/student/${s.id}">
        <td class="py-3 px-4"><div class="flex items-center gap-3">${V.avatar(s, 'w-9 h-9')}<div><p class="font-black">${esc(s.displayName)}</p><p class="text-xs font-bold text-slate-400">@${esc(s.username)}</p></div></div></td>
        <td class="py-3 px-4"><div class="flex flex-wrap gap-1">${s.roles.map(V.roleChip).join('')}</div></td>
        <td class="py-3 px-4"><div class="flex flex-wrap gap-1">${s.courses.map(c => chip(`${esc(c.short)} ${c.exam === 'passed' ? '<i class="fa-solid fa-check"></i>' : c.pre.passed ? '<i class="fa-solid fa-list-check"></i>' : `${c.modules.done}/${c.modules.total}`}`, c.exam === 'passed' ? 'bg-emerald-100 text-emerald-800' : c.exam === 'waiting' ? 'bg-amber-100 text-amber-800' : c.exam === 'open' || c.exam === 'active' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-600')).join('') || '-'}</div></td>
        <td class="py-3 px-4 text-sm font-bold text-slate-500 whitespace-nowrap">${V.fmtDay(s.lastSeen)}</td>
        <td class="py-3 px-4 text-right"><span class="text-[#00A1DE] font-extrabold text-sm">${t('view')} <i class="fa-solid fa-arrow-right"></i></span></td></tr>`).join('') : `<tr><td colspan="5" class="py-8 text-center font-bold text-slate-400">${t('none')}</td></tr>`;
    }
    view.innerHTML = `<div class="fade-in">${card(`<div class="flex flex-col sm:flex-row gap-3 mb-6">
        <div class="relative flex-1"><i class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i><input id="q" type="search" placeholder="${t('search')}" class="w-full pl-11 pr-4 py-3 rounded-full border border-slate-200 focus:border-[#00A1DE] outline-none font-semibold"></div>
        <select id="role" class="px-4 py-3 rounded-full border border-slate-200 font-bold bg-white"><option value="">${t('allRoles')}</option>${['se', 'me', 'tr'].map(r => `<option value="${r}">${t('roles.' + r)}</option>`).join('')}</select></div>
      <div class="overflow-x-auto rounded-2xl border border-slate-200"><table class="w-full text-left border-collapse"><thead><tr class="bg-klm-surface text-xs uppercase tracking-wider font-extrabold border-b border-slate-200"><th class="py-3.5 px-4">${t('student')}</th><th class="py-3.5 px-4">${t('roles')}</th><th class="py-3.5 px-4">${t('courses')}</th><th class="py-3.5 px-4">${t('lastSeen')}</th><th></th></tr></thead><tbody id="rows" class="divide-y divide-slate-100"></tbody></table></div>`)}</div>`;
    document.getElementById('q').oninput = e => { q = e.target.value.toLowerCase(); render(); };
    document.getElementById('role').onchange = e => { role = e.target.value; render(); };
    view.onclick = e => { const r = e.target.closest('[data-href]'); if (r) location.hash = r.dataset.href; };
    cleanup = () => { view.onclick = null; };
    render();
  }

  // ------------------------------------------------------------ student detail
  async function viewStudent(view, uid, sync) {
    const d = await V.api(`/api/staff/students/${uid}${sync ? '?sync=1' : ''}`);
    const s = d.student;
    const trCourses = d.courses.filter(c => c.track === 'tr');
    const roleBtns = ['se', 'me', 'tr'].concat(V.me.isExec && V.features.botStaffRoles ? ['academy'] : []).map(r => {
      const has = s.roles.includes(r);
      return `<div class="flex items-center justify-between gap-3 bg-klm-surface rounded-2xl px-4 py-3"><span class="font-extrabold text-sm">${t('roles.' + r)}</span>${has ? btn(`<i class="fa-solid fa-minus"></i>${t('removeRole')}`, `data-role="${r}|remove"`, 'danger', 'px-4 py-2 text-xs') : btn(`<i class="fa-solid fa-plus"></i>${t('addRole')}`, `data-role="${r}|add"`, 'light', 'px-4 py-2 text-xs')}</div>`;
    }).join('');

    const courseCard = c => {
      const crs = c.checkride;
      return `<div class="border ${c.studentAccess ? 'border-slate-200' : 'border-dashed border-slate-200 opacity-70'} rounded-3xl p-5 bg-white">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4"><div><p class="font-black text-lg">${esc(c.title)}</p><p class="text-xs font-bold text-slate-500">${esc(t('roles.' + c.track))}${c.studentAccess ? '' : ' · ' + t('noAccessCourse')}</p></div>${stChip(c.exam.status)}</div>
        <div class="grid sm:grid-cols-3 gap-3 mb-4 text-sm">
          <div class="bg-klm-surface rounded-2xl p-3"><p class="text-xs font-extrabold text-slate-500">${t('theory')}</p><p class="font-black text-[#00A1DE] text-lg">${c.modules.done}/${c.modules.total}</p></div>
          <div class="bg-klm-surface rounded-2xl p-3"><p class="text-xs font-extrabold text-slate-500">${t('prequiz')}</p><p class="font-black text-lg ${c.pre.passed ? 'text-emerald-600' : 'text-slate-700'}">${c.pre.best !== null ? c.pre.best + '%' : '-'} <span class="text-xs font-bold text-slate-400">(${c.pre.attempts}x)</span></p></div>
          <div class="bg-klm-surface rounded-2xl p-3"><p class="text-xs font-extrabold text-slate-500">${t('exam')}</p><p class="font-black text-lg">${c.examAttempts.length ? Math.max(...c.examAttempts.map(a => a.score)) + '%' : '-'} <span class="text-xs font-bold text-slate-400">${c.exam.open && c.exam.open.expires ? '→ ' + V.fmtDay(c.exam.open.expires) : ''}</span></p></div></div>
        ${c.preAttempts.length && c.preAttempts[0].weak && c.preAttempts[0].weak.length ? `<p class="text-xs font-bold text-red-700 bg-red-50 rounded-xl px-3 py-2 mb-4"><i class="fa-solid fa-triangle-exclamation mr-1"></i>${V.lang === 'nl' ? 'Zwakke onderwerpen laatste pre-quiz' : 'Weak subjects last pre-quiz'}: ${c.preAttempts[0].weak.join(', ')}</p>` : ''}
        <div class="flex flex-wrap gap-2 mb-4">
          ${c.exam.status === 'waiting' ? btn(`<i class="fa-solid fa-lock-open"></i>${t('openExam')}`, `data-exam="${c.id}|open"`, 'ok') : ''}
          ${c.exam.status === 'open' ? btn(`<i class="fa-solid fa-lock"></i>${t('closeExam')}`, `data-exam="${c.id}|close"`, 'ghost') : ''}
          ${c.exam.status === 'active' ? btn(`<i class="fa-solid fa-stop"></i>${t('endActive')}`, `data-exam="${c.id}|end-active"`, 'danger') : ''}
          ${btn(`<i class="fa-solid fa-plane-circle-check"></i>${t('crPassed')}`, `data-cr="${c.id}|passed"`, crs && crs.result === 'passed' ? 'ok' : 'light')}
          ${btn(`<i class="fa-solid fa-plane-circle-xmark"></i>${t('crFailed')}`, `data-cr="${c.id}|failed"`, crs && crs.result === 'failed' ? 'danger' : 'ghost')}
          ${crs ? btn(t('crClear'), `data-cr="${c.id}|clear"`, 'ghost') : ''}
          ${V.me.isExec ? btn(`<i class="fa-solid fa-rotate-left"></i>${t('reset')}`, `data-reset="${c.id}"`, 'danger') : ''}
        </div>
        ${crs ? `<p class="text-xs font-bold text-slate-500 mb-3">${t('checkride')}: ${crs.result} · ${esc(crs.by)} · ${V.fmtDay(crs.ts)}${crs.notes ? ' · ' + esc(crs.notes) : ''}</p>` : ''}
        ${c.examAttempts.length ? `<p class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">${t('attempts')}</p><ul class="space-y-2">${c.examAttempts.map(a => `<li class="flex items-center justify-between gap-3 bg-klm-surface rounded-2xl px-4 py-2.5 text-sm"><span class="font-bold">${V.fmtDate(a.end)} · ${t('endReason.' + (a.endReason || 'submitted'))}${a.openedBy ? ` · ${esc(a.openedBy)}` : ''}</span><span class="flex items-center gap-2">${chip(a.score + '%', a.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700')}<button type="button" data-attempt="${c.id}|${a.id}" class="text-[#00A1DE] font-extrabold text-xs cursor-pointer hover:underline">${t('details')}</button></span></li>`).join('')}</ul>` : ''}
      </div>`;
    };
    const relevant = d.courses.filter(c => c.studentAccess || c.modules.done || c.pre.attempts || c.examAttempts.length);
    view.innerHTML = `<div class="fade-in space-y-6">
      <a href="#/students" class="inline-flex items-center gap-2 text-sm font-extrabold text-slate-500 hover:text-[#00A1DE]"><i class="fa-solid fa-arrow-left"></i>${t('back')}</a>
      ${card(`<div class="flex flex-col md:flex-row md:items-center gap-5 justify-between"><div class="flex items-center gap-4">${V.avatar(s, 'w-16 h-16')}<div><h2 class="text-2xl font-black">${esc(s.displayName)}</h2><p class="text-sm font-bold text-slate-400">@${esc(s.username)} · ${esc(s.id)}</p><div class="flex flex-wrap gap-1.5 mt-2">${s.roles.map(V.roleChip).join('')}</div></div></div>
        ${btn(`<i class="fa-solid fa-rotate"></i>${t('sync')}`, 'data-sync', 'ghost')}</div>`)}
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="space-y-6">
          ${card(`<h3 class="text-lg font-black mb-1">${t('roles')}</h3><p class="text-xs font-semibold text-slate-500 mb-4">${t('rolesHelp')}</p><div class="space-y-2">${roleBtns}</div>`)}
          ${card(`<h3 class="text-lg font-black mb-1">${t('typeRatings')}</h3><p class="text-xs font-semibold text-slate-500 mb-4">${t('typeHelp')}</p>${!s.roles.includes('tr') ? `<p class="text-xs font-bold text-amber-800 bg-amber-50 rounded-xl px-3 py-2 mb-3">${t('needTr')}</p>` : ''}
            <div class="space-y-2">${trCourses.map(c => `<label class="flex items-center gap-3 bg-klm-surface rounded-2xl px-4 py-3 cursor-pointer"><input type="checkbox" data-tr="${c.id}" ${c.typeRatingEnabled ? 'checked' : ''} class="w-5 h-5 accent-[#00A1DE]"><span class="font-extrabold text-sm flex-1">${esc(c.title)}</span>${c.prerequisite ? `<i class="fa-solid fa-circle-info text-slate-400" title="${esc(c.prerequisite)}"></i>` : ''}</label>`).join('')}</div>`)}
          ${card(`<h3 class="text-lg font-black mb-3">${t('notes')}</h3><textarea id="notes" rows="5" class="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-[#00A1DE] outline-none font-semibold text-sm">${esc(s.notes)}</textarea><div class="mt-3">${btn(`<i class="fa-solid fa-floppy-disk"></i>${t('save')}`, 'data-notes')}</div>`)}
        </div>
        <div class="lg:col-span-2">${card(`<h3 class="text-lg font-black mb-4">${t('progress')}</h3><div class="space-y-4">${relevant.map(courseCard).join('') || `<p class="font-bold text-slate-400">${t('none')}</p>`}</div>`)}</div>
      </div></div>`;

    view.onclick = async e => {
      const el = e.target.closest('button,[data-tr]');
      if (!el) return;
      try {
        if (el.matches('[data-sync]')) { await viewStudent(view, uid, true); V.toast(t('synced')); return; }
        if (el.dataset.role) {
          const [role, action] = el.dataset.role.split('|');
          el.disabled = true;
          await V.api(`/api/staff/members/${uid}/roles`, { body: { role, action } });
          V.toast(t('roleDone')); return viewStudent(view, uid);
        }
        if (el.dataset.exam) {
          const [courseId, action] = el.dataset.exam.split('|');
          const c = d.courses.find(x => x.id === courseId);
          if (action === 'open') { if (await openExam(uid, courseId, s.displayName, c.title)) viewStudent(view, uid); return; }
          if (action === 'end-active' && !(await V.dialog({ title: t('endActive'), body: c.title, confirm: t('confirm'), danger: true }))) return;
          await V.api(`/api/staff/students/${uid}/exam`, { body: { courseId, action } });
          V.toast(action === 'close' ? t('closed') : t('saved')); return viewStudent(view, uid);
        }
        if (el.dataset.cr) {
          const [courseId, result] = el.dataset.cr.split('|');
          let notes = '';
          if (result !== 'clear') {
            if (!(await V.dialog({ title: result === 'passed' ? t('crPassed') : t('crFailed'), body: `<label class="block font-bold text-sm mb-2">${t('crNotes')}</label><textarea id="dlg-notes" rows="4" class="w-full px-4 py-3 rounded-2xl border border-slate-200"></textarea>`, confirm: t('save') }))) return;
            notes = (document.getElementById('dlg-notes') || {}).value || '';
          }
          await V.api(`/api/staff/students/${uid}/checkride`, { body: { courseId, result, notes } });
          V.toast(t('saved')); return viewStudent(view, uid);
        }
        if (el.dataset.reset) {
          if (!(await V.dialog({ title: t('reset'), body: t('resetConfirm'), confirm: t('reset'), danger: true }))) return;
          await V.api(`/api/admin/students/${uid}/reset`, { body: { courseId: el.dataset.reset } });
          V.toast(t('saved')); return viewStudent(view, uid);
        }
        if (el.dataset.attempt) { const [cid, aid] = el.dataset.attempt.split('|'); return showAttempt(uid, cid, aid); }
        if (el.matches('[data-notes]')) { await V.api(`/api/staff/students/${uid}/notes`, { body: { notes: document.getElementById('notes').value } }); V.toast(t('saved')); }
      } catch (err) { V.toast(err.message, 'error'); el.disabled = false; }
    };
    view.onchange = async e => {
      if (!e.target.dataset.tr) return;
      const ids = [...view.querySelectorAll('[data-tr]')].filter(x => x.checked).map(x => x.dataset.tr);
      try { await V.api(`/api/staff/students/${uid}/typeratings`, { body: { courseIds: ids } }); V.toast(t('saved')); }
      catch (err) { V.toast(err.message, 'error'); }
    };
    cleanup = () => { view.onclick = null; view.onchange = null; };
  }

  async function showAttempt(uid, cid, aid) {
    const r = await V.api(`/api/staff/students/${uid}/attempts/${cid}/${aid}`);
    V.dialog({
      title: `${t('attemptTitle')}: ${esc(r.course)} · ${r.score}%`, wide: true, cancel: t('close'),
      body: `<p class="text-sm font-bold text-slate-500 mb-4">${V.fmtDate(r.start)} → ${V.fmtDate(r.end)} · ${r.correct}/${r.total}</p>
        <div class="grid sm:grid-cols-2 gap-2 mb-5">${r.topics.map(tp => `<div class="bg-klm-surface rounded-xl px-3 py-2 text-sm font-bold flex justify-between"><span>${esc(tp.label)}</span><span class="${tp.pct >= 80 ? 'text-emerald-700' : 'text-red-600'}">${tp.pct}%</span></div>`).join('')}</div>
        <ol class="space-y-3">${r.detail.map((q, i) => `<li class="border-2 ${q.ok ? 'border-emerald-100' : 'border-red-100'} rounded-2xl p-4 text-sm"><p class="font-black text-klm-navy mb-1">${i + 1}. ${esc(q.q)}</p>${!q.ok ? `<p class="font-bold text-red-700">${t('yourAnswer')}: ${esc(q.given || t('noAnswer'))}</p>` : ''}<p class="font-bold text-emerald-800">${t('correctAnswer')}: ${esc(q.correct)}</p></li>`).join('')}</ol>`,
    });
  }

  // ------------------------------------------------------------ add member (Discord search + bot roles)
  async function viewAdd(view) {
    view.innerHTML = `<div class="fade-in max-w-4xl">${card(`<h2 class="text-2xl font-black mb-2">${t('addTitle')}</h2><p class="text-slate-600 font-semibold mb-6">${t('addText')}</p>
      <form id="sf" class="flex flex-col sm:flex-row gap-3"><div class="relative flex-1"><i class="fa-brands fa-discord absolute left-4 top-1/2 -translate-y-1/2 text-[#5865F2]"></i><input id="sq" required minlength="2" placeholder="${t('searchPh')}" class="w-full pl-11 pr-4 py-3 rounded-full border border-slate-200 focus:border-[#00A1DE] outline-none font-semibold"></div>${btn(`<i class="fa-solid fa-magnifying-glass"></i>${t('searchBtn')}`, 'type="submit"', 'primary', 'px-6 py-3')}</form>
      <div id="results" class="mt-6 space-y-3"></div>`)}</div>`;
    let results = [];
    const render = () => {
      document.getElementById('results').innerHTML = results.length ? results.map(m => `<div class="flex flex-col md:flex-row md:items-center gap-4 bg-klm-surface rounded-3xl p-4">
        <div class="flex items-center gap-3 flex-1 min-w-0">${V.avatar(m, 'w-12 h-12')}<div class="min-w-0"><p class="font-black truncate">${esc(m.displayName)}</p><p class="text-xs font-bold text-slate-400">@${esc(m.username)} ${m.known ? '· ' + t('known') : ''}</p><div class="flex flex-wrap gap-1 mt-1">${m.roles.map(V.roleChip).join('')}</div></div></div>
        <div class="flex flex-wrap gap-2">${['se', 'me', 'tr'].map(r => m.roles.includes(r) ? btn(`<i class="fa-solid fa-check"></i>${t('roles.' + r)}`, `data-r="${m.id}|${r}|remove" title="${t('removeRole')}"`, 'ok', 'px-3 py-2 text-xs') : btn(`<i class="fa-solid fa-plus"></i>${t('roles.' + r)}`, `data-r="${m.id}|${r}|add"`, 'light', 'px-3 py-2 text-xs')).join('')}
          ${m.known || m.roles.some(r => ['se', 'me', 'tr'].includes(r)) ? `<a href="#/student/${m.id}" class="inline-flex items-center gap-1 px-3 py-2 text-xs font-extrabold text-[#0082B4] hover:text-[#00A1DE]">${t('profile')} <i class="fa-solid fa-arrow-right"></i></a>` : ''}</div></div>`).join('') : `<p class="font-bold text-slate-400">${t('noResults')}</p>`;
    };
    document.getElementById('sf').onsubmit = async e => {
      e.preventDefault();
      try { results = await V.api('/api/staff/members/search?q=' + encodeURIComponent(document.getElementById('sq').value.trim())); render(); }
      catch (err) { V.toast(err.message, 'error'); }
    };
    view.onclick = async e => {
      const b = e.target.closest('[data-r]'); if (!b) return;
      const [id, role, action] = b.dataset.r.split('|');
      b.disabled = true;
      try {
        const r = await V.api(`/api/staff/members/${id}/roles`, { body: { role, action } });
        const i = results.findIndex(x => x.id === id);
        if (r.member) results[i] = { ...r.member, known: true };
        V.toast(t('roleDone')); render();
      } catch (err) { V.toast(err.message, 'error'); b.disabled = false; }
    };
    cleanup = () => { view.onclick = null; };
  }

  // ------------------------------------------------------------ Executive Staff administration
  async function viewAdmin(view) {
    const [s, audit] = await Promise.all([V.api('/api/admin/settings'), V.api('/api/admin/audit')]);
    const num = (k, v) => `<label class="block"><span class="text-sm font-extrabold text-slate-600">${t(k)}</span><input data-set="${k}" type="number" value="${v}" class="mt-1 w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-[#00A1DE] outline-none font-bold"></label>`;
    view.innerHTML = `<div class="fade-in space-y-6">
      <div class="grid lg:grid-cols-2 gap-6">
        ${card(`<div class="flex items-center justify-between gap-3 mb-4"><h2 class="text-xl font-black">${t('discord')}</h2>${btn(`<i class="fa-solid fa-rotate"></i>${t('check')}`, 'data-check', 'ghost')}</div><div id="status" class="space-y-2"><p class="text-sm font-bold text-slate-400"><i class="fa-solid fa-circle-notch spin mr-1"></i>${t('loading')}</p></div>`)}
        ${card(`<h2 class="text-xl font-black mb-4">${t('settings')}</h2><div class="grid sm:grid-cols-2 gap-4">${num('examQuestions', s.settings.examQuestions)}${num('examMinutes', s.settings.examMinutes)}${num('examOpenDays', s.settings.examOpenDays)}${num('preQuestions', s.settings.preQuestions)}</div>
          <p class="text-xs font-bold text-slate-500 mt-4"><i class="fa-solid fa-lock mr-1"></i>${fmt(t('passNote'), s.passMarks)}</p><div class="mt-4 flex flex-wrap gap-3">${btn(`<i class="fa-solid fa-floppy-disk"></i>${t('save')}`, 'data-save')}<a href="/api/admin/export.csv" class="inline-flex items-center gap-2 bg-klm-light text-[#0082B4] font-extrabold px-5 py-2.5 text-sm rounded-full"><i class="fa-solid fa-file-csv"></i>${t('export')}</a></div>`)}
      </div>
      ${card(`<div class="grid lg:grid-cols-2 gap-6"><div><h2 class="text-xl font-black mb-1"><i class="fa-solid fa-box-archive text-[#00A1DE] mr-2"></i>${t('backup')}</h2><p class="text-sm font-semibold text-slate-500 mb-4">${t('backupText')}</p><a href="/api/admin/backup.json" class="inline-flex items-center gap-2 bg-[#00A1DE] text-white font-extrabold px-5 py-2.5 text-sm rounded-full shadow-pill"><i class="fa-solid fa-download"></i>${t('backupBtn')}</a><p id="platform" class="text-xs font-bold text-slate-400 mt-4"></p></div>
        <div><h3 class="font-black mb-1">${t('restoreTitle')}</h3><p class="text-sm font-semibold text-slate-500 mb-3">${t('restoreText')}</p><div class="flex flex-wrap items-center gap-3"><input id="restore-file" type="file" accept="application/json,.json" class="text-sm font-bold max-w-full"><input id="restore-word" type="text" placeholder="${t('restoreWord')}" class="w-36 px-4 py-2.5 rounded-full border border-slate-200 focus:border-red-400 outline-none font-extrabold text-sm">${btn(`<i class="fa-solid fa-clock-rotate-left"></i>${t('restoreBtn')}`, 'data-restore', 'ghost')}</div></div></div>`)}
      ${card(`<h2 class="text-xl font-black mb-1">${t('courseToggle')}</h2><p class="text-sm font-semibold text-slate-500 mb-4">${t('courseHelp')}</p>
        <div class="grid md:grid-cols-2 gap-3">${s.courses.map(c => `<label class="flex items-center gap-3 bg-klm-surface rounded-2xl px-4 py-3 cursor-pointer"><input type="checkbox" data-course="${c.id}" ${c.enabled ? 'checked' : ''} class="w-5 h-5 accent-[#00A1DE]"><span class="flex-1"><span class="block font-extrabold text-sm">${esc(c.title)}</span><span class="text-xs font-bold text-slate-400">${t('roles.' + c.track)} · ${c.modules} ${t('modules')} · ${c.pre}+${c.exam} ${t('questions')}</span></span></label>`).join('')}</div>`)}
      ${card(`<h2 class="text-xl font-black mb-4">${t('audit')}</h2><div class="overflow-x-auto max-h-[28rem] overflow-y-auto rounded-2xl border border-slate-200"><table class="w-full text-left text-sm"><tbody class="divide-y divide-slate-100">${audit.map(a => `<tr><td class="py-2.5 px-4 font-bold text-slate-400 whitespace-nowrap">${V.fmtDate(a.ts)}</td><td class="py-2.5 px-4 font-extrabold whitespace-nowrap">${esc(a.actorName)}</td><td class="py-2.5 px-4">${chip(esc(a.action), 'bg-slate-100 text-slate-600')}</td><td class="py-2.5 px-4 font-semibold text-slate-600">${esc(a.detail || '')}</td></tr>`).join('') || `<tr><td class="p-6 text-slate-400 font-bold">${t('none')}</td></tr>`}</tbody></table></div>`)}
    </div>`;
    const loadStatus = async () => {
      const box = document.getElementById('status');
      try {
        const st = await V.api('/api/admin/status');
        const row = c => `<div class="flex items-start gap-3 bg-klm-surface rounded-2xl px-4 py-3"><i class="fa-solid ${c.ok ? 'fa-circle-check text-emerald-500' : 'fa-circle-xmark text-red-500'} mt-0.5"></i><div><p class="font-extrabold text-sm">${esc(c.name)}</p><p class="text-xs font-semibold text-slate-500">${esc(c.info || '')}</p></div></div>`;
        if (st.platform) document.getElementById('platform').textContent = `${t('platform')}: ${st.platform} · ${st.storage}`;
        box.innerHTML = st.checks.map(row).join('') + (st.security ? `<p class="text-xs font-extrabold uppercase tracking-wider text-slate-500 pt-3"><i class="fa-solid fa-shield-halved mr-1"></i>${t('security')}</p>` + st.security.map(row).join('') : '');
      } catch (e) { box.innerHTML = `<p class="text-red-600 font-bold">${esc(e.message)}</p>`; }
    };
    loadStatus();
    view.onclick = async e => {
      if (e.target.closest('[data-check]')) return loadStatus();
      if (e.target.closest('[data-restore]')) {
        const file = document.getElementById('restore-file').files[0];
        if (!file || document.getElementById('restore-word').value.trim().toUpperCase() !== t('restoreWord')) return V.toast(t('restoreNeed'), 'error');
        try {
          const backup = JSON.parse(await file.text());
          const r = await V.api('/api/admin/restore', { body: { ...backup, confirm: 'RESTORE' } });
          V.toast(fmt(t('restoreDone'), { n: r.members }));
          setTimeout(() => location.reload(), 1200);
        } catch (err) { V.toast(err.message, 'error'); }
      }
      if (e.target.closest('[data-save]')) {
        const body = {}; view.querySelectorAll('[data-set]').forEach(i => body[i.dataset.set] = i.value);
        try { await V.api('/api/admin/settings', { body }); V.toast(t('saved')); } catch (err) { V.toast(err.message, 'error'); }
      }
    };
    view.onchange = async e => {
      if (!e.target.dataset.course) return;
      try { await V.api('/api/admin/settings', { body: { courses: { [e.target.dataset.course]: { enabled: e.target.checked } } } }); V.toast(t('saved')); } catch (err) { V.toast(err.message, 'error'); }
    };
    cleanup = () => { view.onclick = null; view.onchange = null; };
  }

  V.boot().then(route);
})();
