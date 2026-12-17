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
  Object.assign(V.pageDict.nl, {
    loginText: 'Log in met Discord. Alleen Executive Staff, Academy Management, Senior Flight Instructors en Flight Instructors krijgen toegang tot dit scherm.',
    deniedText: 'Je account heeft geen staff-rol (Executive Staff, Academy Management, Senior Flight Instructor of Flight Instructor) in de vKLM Discord-server.',
    tabs: { overview: 'Overzicht', students: 'Studenten', applications: 'Aanmeldingen', questions: 'Vragen', agenda: 'Agenda', team: 'Team', add: 'Lid toevoegen', website: 'Website', admin: 'Beheer' },
    ws: { title: 'Airline staff op de homepage', text: 'Deze mensen staan op de homepage van vKLM, in drie kolommen en in deze volgorde. Flight Instructors staan alleen in de lesomgeving. Vul bij een Discord-ID in om automatisch de Discord-foto te tonen (rechtsklik op het lid in Discord, "Gebruikers-ID kopiëren").', name: 'Naam', position: 'Functie', department: 'Afdeling', callsign: 'Callsign (optioneel)', discordId: 'Discord-ID (optioneel)', add: 'Persoon toevoegen', saved: 'Opgeslagen: de homepage is bijgewerkt', empty: 'Nog niemand in deze kolom.', up: 'Omhoog', down: 'Omlaag', remove: 'Verwijderen', hide: 'Verbergen op de homepage', show: 'Weer tonen op de homepage', hiddenChip: 'Verborgen', confirmDel: 'Weet je zeker dat je {name} wilt verwijderen?', dirty: 'Niet-opgeslagen wijzigingen', column: 'Kolom', avTitle: 'Beschikbaarheid van de website', avText: 'Zet hier de academy tijdelijk uit of de hele website in onderhoud. Staff die is ingelogd, ziet de site gewoon (met een melding onderin), zodat je kunt blijven werken.', acOff: 'Academy tijdelijk uitzetten', acHelp: 'Wie op Lesomgeving klikt, krijgt de melding dat de academy tijdelijk niet beschikbaar is. Voortgang blijft bewaard.', mOn: 'Website in onderhoudsmodus', mHelp: 'Bezoekers zien alleen een onderhoudspagina met een link naar Discord. Het staff-dashboard blijft bereikbaar.', msg: 'Eigen tekst (optioneel; leeg = standaardtekst)', avSaved: 'Beschikbaarheid opgeslagen', avConfirm: 'De hele website gaat in onderhoudsmodus. Bezoekers zien alleen nog de onderhoudspagina. Doorgaan?', view: 'Bekijk de homepage', vTitle: 'vAMSYS: live vluchten en statistieken', vText: 'De live kaart en de statistieken op de homepage komen uit vAMSYS. De koppeling stel je in met de Cloudflare Secrets VAMSYS_CLIENT_ID en VAMSYS_CLIENT_SECRET (zie de handleiding).', need: 'Naam en functie zijn verplicht.' },
    myStudents: 'Mijn studenten (mentor)', noMentees: 'Je bent nog geen mentor van studenten.', pendingApps: 'Nieuwe aanmeldingen', openQuestions: 'Open vragen', requests: 'Sessie-aanvragen', thisWeek: 'Sessies deze week',
    mentor: 'Mentor', noMentor: 'Geen mentor', setMentor: 'Mentor koppelen', mentorHelp: 'De mentor is het vaste aanspreekpunt van de student en ziet diens vragen als eerste.',
    unlock: 'Opleidingen openzetten', unlockHelp: 'Normaal begint iedereen met de Single Engine Rating. Zet hier een latere opleiding open, zodat de student zich daarvoor kan aanmelden.',
    records: 'Lesverslagen', addRecord: 'Lesverslag schrijven', noRecords: 'Nog geen lesverslagen.', questions: 'Vragen van de student', noQuestions: 'Geen vragen.',
    recTitle: 'Lesverslag', recDate: 'Datum', recType: 'Soort', recCourse: 'Cursus', recMinutes: 'Duur (minuten)', recSim: 'Simulator / toestel', recRoute: 'Route / vliegveld', recEx: 'Geoefend', recExPh: 'Bijv. circuits EHLE RWY 23, PFL, steep turns, VOR-tracking...',
    recComp: 'Beoordeling per competentie (ICAO core competencies)', recNa: 'n.v.t.', recResult: 'Eindoordeel', recRemarks: 'Toelichting voor de student', recNext: 'Volgende stappen / huiswerk', recSaved: 'Lesverslag opgeslagen',
    issueCert: 'Oorkonde uitreiken', certIssued: 'Oorkonde uitgereikt', viewCert: 'Oorkonde bekijken', certTitle: 'Oorkonde uitreiken', certText: 'Je tekent als examinator. De oorkonde krijgt automatisch ook de handtekening van {ceo}.',
    certNeed: 'Mogelijk na een gehaald theorie-examen én een geslaagde checkride.', rememberSig: 'Onthoud mijn handtekening voor de volgende keer', useSaved: 'Gebruik opgeslagen handtekening', noCeoSig: 'Let op: de CEO-handtekening is nog niet ingesteld (Beheer).',
    appsTitle: 'Aanmeldingen', appsText: 'Keur aanmeldingen goed of af. Bij goedkeuring geeft de bot direct de rating-rol in Discord en koppel je een mentor.', approve: 'Goedkeuren', reject: 'Afwijzen', rejectReason: 'Reden (de student ziet dit)',
    approveTitle: 'Aanmelding goedkeuren', chooseMentor: 'Kies een mentor', approved: 'Goedgekeurd: rol gegeven in Discord', rejected: 'Afgewezen', motivation: 'Motivatie', experience: 'Ervaring', sims: 'Simulators', hours: 'Sim-uren', availability: 'Beschikbaarheid',
    ast: { pending: 'In behandeling', approved: 'Goedgekeurd', rejected: 'Afgewezen', withdrawn: 'Ingetrokken' }, onlyMgmt: 'Alleen Academy Management kan aanmeldingen afhandelen.',
    qTitle: 'Vragen en lastige stof', qText: 'Wat studenten in de lessen markeren. Beantwoord de vraag en zet hem op opgelost.', qFilter: { open: 'Open', resolved: 'Opgelost', all: 'Alles' }, onlyMine: 'Alleen mijn studenten',
    hotspots: 'Meest gemarkeerde lessen', reply: 'Antwoorden', replyPh: 'Typ je antwoord...', resolve: 'Opgelost', reopen: 'Heropenen', fk: { difficult: 'Lastig', question: 'Vraag', error: 'Mogelijke fout' },
    teamTitle: 'Academy-team', teamText: 'Academy Management wijst instructeurs en examinatoren aan. De bot geeft of neemt de Discord-rol meteen.', appoint: 'Instructeur aanwijzen', appointText: 'Zoek een lid en geef de rol Flight Instructor of Senior Flight Instructor (examinator).',
    mentees: 'studenten', sessions: 'sessies gepland', groups: { academy: 'Academy Management', sfi: 'Senior Flight Instructors', fi: 'Flight Instructors', exec: 'Executive Staff' },
    ceoTitle: 'Oorkonde: handtekening CEO', ceoText: 'Deze handtekening staat op elke oorkonde. Laat de CEO hier één keer tekenen.', ceoName: 'Naam', ceoRole: 'Functie', ceoSaved: 'Handtekening opgeslagen', ceoCurrent: 'Huidige handtekening', ceoNone: 'Nog geen handtekening.',
    agendaText: 'Beschikbaarheid van studenten, instructeurs en examinatoren. Plan sessies, bevestig aanvragen en rond sessies af met een lesverslag.',
  });
  Object.assign(V.pageDict.en, {
    loginText: 'Log in with Discord. Only Executive Staff, Academy Management, Senior Flight Instructors and Flight Instructors can open this screen.',
    deniedText: 'Your account does not have a staff role (Executive Staff, Academy Management, Senior Flight Instructor or Flight Instructor) in the vKLM Discord server.',
    tabs: { overview: 'Overview', students: 'Students', applications: 'Applications', questions: 'Questions', agenda: 'Agenda', team: 'Team', add: 'Add member', website: 'Website', admin: 'Administration' },
    ws: { title: 'Airline staff on the homepage', text: 'These people are shown on the vKLM homepage, in three columns and in this order. Flight Instructors are only shown in the academy. Add a Discord ID to show their Discord picture automatically (right-click the member in Discord, "Copy User ID").', name: 'Name', position: 'Position', department: 'Department', callsign: 'Callsign (optional)', discordId: 'Discord ID (optional)', add: 'Add person', saved: 'Saved: the homepage has been updated', empty: 'Nobody in this column yet.', up: 'Up', down: 'Down', remove: 'Remove', hide: 'Hide on the homepage', show: 'Show on the homepage again', hiddenChip: 'Hidden', confirmDel: 'Are you sure you want to remove {name}?', dirty: 'Unsaved changes', column: 'Column', avTitle: 'Website availability', avText: 'Switch the academy off for a while, or put the whole website in maintenance. Logged-in staff still see the site (with a notice at the bottom), so you can keep working.', acOff: 'Switch the academy off temporarily', acHelp: 'Anyone who clicks Learning Environment sees that the academy is temporarily unavailable. Progress is kept.', mOn: 'Website in maintenance mode', mHelp: 'Visitors only see a maintenance page with a link to Discord. The staff dashboard stays available.', msg: 'Your own text (optional; empty = standard text)', avSaved: 'Availability saved', avConfirm: 'The whole website goes into maintenance mode. Visitors will only see the maintenance page. Continue?', view: 'View the homepage', vTitle: 'vAMSYS: live flights and statistics', vText: 'The live map and the statistics on the homepage come from vAMSYS. Set up the connection with the Cloudflare Secrets VAMSYS_CLIENT_ID and VAMSYS_CLIENT_SECRET (see the manual).', need: 'Name and position are required.' },
    myStudents: 'My students (mentor)', noMentees: 'You are not a mentor of any students yet.', pendingApps: 'New applications', openQuestions: 'Open questions', requests: 'Session requests', thisWeek: 'Sessions this week',
    mentor: 'Mentor', noMentor: 'No mentor', setMentor: 'Link mentor', mentorHelp: 'The mentor is the student\'s point of contact and sees their questions first.',
    unlock: 'Open programmes', unlockHelp: 'Normally everyone starts with the Single Engine Rating. Open a later programme here so the student can apply for it.',
    records: 'Training records', addRecord: 'Write training record', noRecords: 'No training records yet.', questions: 'Questions from the student', noQuestions: 'No questions.',
    recTitle: 'Training record', recDate: 'Date', recType: 'Type', recCourse: 'Course', recMinutes: 'Duration (minutes)', recSim: 'Simulator / aircraft', recRoute: 'Route / airfield', recEx: 'Practised', recExPh: 'E.g. circuits EHLE RWY 23, PFL, steep turns, VOR tracking...',
    recComp: 'Assessment per competency (ICAO core competencies)', recNa: 'n/a', recResult: 'Overall result', recRemarks: 'Explanation for the student', recNext: 'Next steps / homework', recSaved: 'Training record saved',
    issueCert: 'Issue certificate', certIssued: 'Certificate issued', viewCert: 'View certificate', certTitle: 'Issue certificate', certText: 'You sign as the examiner. The certificate also carries the signature of {ceo}.',
    certNeed: 'Possible after a passed theory exam and a passed checkride.', rememberSig: 'Remember my signature for next time', useSaved: 'Use saved signature', noCeoSig: 'Note: the CEO signature has not been set yet (Administration).',
    appsTitle: 'Applications', appsText: 'Approve or reject applications. When you approve, the bot gives the rating role in Discord straight away and you link a mentor.', approve: 'Approve', reject: 'Reject', rejectReason: 'Reason (the student sees this)',
    approveTitle: 'Approve application', chooseMentor: 'Choose a mentor', approved: 'Approved: role given in Discord', rejected: 'Rejected', motivation: 'Motivation', experience: 'Experience', sims: 'Simulators', hours: 'Sim hours', availability: 'Availability',
    ast: { pending: 'In review', approved: 'Approved', rejected: 'Rejected', withdrawn: 'Withdrawn' }, onlyMgmt: 'Only Academy Management can handle applications.',
    qTitle: 'Questions and difficult material', qText: 'What students flag in the lessons. Answer the question and mark it as resolved.', qFilter: { open: 'Open', resolved: 'Resolved', all: 'All' }, onlyMine: 'Only my students',
    hotspots: 'Most flagged lessons', reply: 'Answer', replyPh: 'Type your answer...', resolve: 'Resolved', reopen: 'Reopen', fk: { difficult: 'Difficult', question: 'Question', error: 'Possible mistake' },
    teamTitle: 'Academy team', teamText: 'Academy Management appoints instructors and examiners. The bot gives or removes the Discord role straight away.', appoint: 'Appoint instructor', appointText: 'Search a member and give the role Flight Instructor or Senior Flight Instructor (examiner).',
    mentees: 'students', sessions: 'sessions planned', groups: { academy: 'Academy Management', sfi: 'Senior Flight Instructors', fi: 'Flight Instructors', exec: 'Executive Staff' },
    ceoTitle: 'Certificate: CEO signature', ceoText: 'This signature is on every certificate. Let the CEO sign here once.', ceoName: 'Name', ceoRole: 'Title', ceoSaved: 'Signature saved', ceoCurrent: 'Current signature', ceoNone: 'No signature yet.',
    agendaText: 'Availability of students, instructors and examiners. Plan sessions, confirm requests and complete sessions with a training record.',
  });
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
      else if (tab === 'applications') await viewApplications(view);
      else if (tab === 'questions') await viewQuestionsStaff(view);
      else if (tab === 'agenda') await viewAgendaStaff(view);
      else if (tab === 'team') await viewTeam(view);
      else if (tab === 'add' && V.me.isManagement) await viewAdd(view);
      else if (tab === 'website' && V.me.isExec) await viewWebsite(view);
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
    const tabs = [['overview', 'fa-gauge-high'], ['students', 'fa-user-graduate'], ['applications', 'fa-file-signature'], ['questions', 'fa-comments'], ['agenda', 'fa-calendar-days'], ['team', 'fa-people-group']]
      .concat(V.me.isManagement ? [['add', 'fa-user-plus']] : []).concat(V.me.isExec ? [['website', 'fa-globe'], ['admin', 'fa-sliders']] : []);
    return `<section class="relative overflow-hidden bg-klm-navy rounded-[2.25rem] p-6 sm:p-8 text-white shadow-card">
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-[#00A1DE]/20 rounded-full blur-2xl pointer-events-none"></div>
      <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div class="flex items-center gap-4">${V.avatar(V.me, 'w-14 h-14 ring-4 ring-white/20')}<div>
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#00A1DE]">vKLM Flight Academy</p><h1 class="text-2xl sm:text-3xl font-black">${t('title')}</h1>
          <div class="flex flex-wrap gap-1.5 mt-1">${V.me.roles.filter(r => ['exec', 'academy', 'sfi', 'fi'].includes(r)).map(V.roleChip).join('')}</div></div></div>
        <nav class="flex flex-wrap gap-2 lg:justify-end lg:max-w-[60%]">${tabs.map(([k, i]) => `<a href="#/${k}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-extrabold text-sm transition-all ${active === k ? 'bg-[#00A1DE] text-white shadow-pill' : 'bg-white/10 hover:bg-white/20'}"><i class="fa-solid ${i}"></i>${t('tabs.' + k)}</a>`).join('')}</nav>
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
    const [d, extra] = await Promise.all([V.api('/api/staff/overview'), Promise.all([V.api('/api/staff/enrollments'), V.api('/api/staff/flags?status=open'), V.api(`/api/agenda?from=${Date.now() - 3600e3}&to=${Date.now() + 7 * 86400e3}`), V.api('/api/staff/students')])]);
    const [apps, flagsD, agenda, students] = extra;
    const stat = (k, i, v) => `<div class="bg-white rounded-3xl p-5 shadow-card border border-slate-100"><div class="w-10 h-10 rounded-2xl bg-klm-light text-[#00A1DE] flex items-center justify-center mb-3"><i class="fa-solid ${i}"></i></div><p class="text-3xl font-black text-[#00A1DE]">${v}</p><p class="text-sm font-bold text-slate-600">${t('stats.' + k)}</p></div>`;
    const person = (r, right) => `<li class="flex items-center gap-3 bg-klm-surface rounded-2xl px-4 py-3"><a href="#/student/${r.uid}" class="flex items-center gap-3 flex-1 min-w-0">${V.avatar({ avatar: r.avatar, displayName: r.name }, 'w-9 h-9')}<span class="min-w-0"><span class="block font-extrabold truncate">${esc(r.name)}</span><span class="text-xs font-bold text-slate-500">${esc(r.course)}</span></span></a>${right}</li>`;
    view.innerHTML = `<div class="fade-in space-y-8">
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">${stat('students', 'fa-user-graduate', d.counts.students)}${stat('se', 'fa-plane', d.counts.se)}${stat('me', 'fa-plane-up', d.counts.me)}${stat('tr', 'fa-jet-fighter-up', d.counts.tr)}${stat('ready', 'fa-hourglass-half', d.counts.ready)}${stat('open', 'fa-lock-open', d.counts.open)}</div>
      ${(() => {
        const pend = apps.filter(a => a.status === 'pending'), reqs = agenda.filter(x => x.kind === 'session' && x.status === 'requested' && (x.staffId === V.me.id || V.me.isManagement)), week = agenda.filter(x => x.kind === 'session' && x.status === 'confirmed');
        const mine = students.filter(s => s.mentor && s.mentor.id === V.me.id);
        const tile = (href, icon, n, label, warn) => `<a href="${href}" class="bg-white rounded-3xl p-5 shadow-card border ${warn && n ? 'border-amber-300' : 'border-slate-100'} hover:shadow-card-hover flex items-center gap-4"><div class="w-12 h-12 rounded-2xl ${warn && n ? 'bg-amber-100 text-amber-700' : 'bg-klm-light text-[#00A1DE]'} flex items-center justify-center text-xl"><i class="fa-solid ${icon}"></i></div><div><p class="text-3xl font-black">${n}</p><p class="text-sm font-bold text-slate-600">${label}</p></div></a>`;
        return `<div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">${tile('#/applications', 'fa-file-signature', pend.length, t('pendingApps'), true)}${tile('#/questions', 'fa-comments', flagsD.flags.length, t('openQuestions'), true)}${tile('#/agenda', 'fa-hourglass-half', reqs.length, t('requests'), true)}${tile('#/agenda', 'fa-calendar-check', week.length, t('thisWeek'))}</div>
          ${card(`<h2 class="text-xl font-black mb-4"><i class="fa-solid fa-user-graduate text-[#00A1DE] mr-2"></i>${t('myStudents')}</h2>${mine.length ? `<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">${mine.map(s => `<a href="#/student/${s.id}" class="flex items-center gap-3 bg-klm-surface hover:bg-klm-light rounded-2xl p-3">${V.avatar(s, 'w-11 h-11')}<div class="min-w-0 flex-1"><p class="font-black truncate">${esc(s.displayName)}</p><p class="text-xs font-bold text-slate-500 truncate">${s.courses.map(c => `${esc(c.short)} ${c.modules.done}/${c.modules.total}`).join(' · ') || '-'}</p></div>${s.openFlags ? chip(`<i class="fa-solid fa-comment"></i>${s.openFlags}`, 'bg-amber-100 text-amber-800') : ''}</a>`).join('')}</div>` : `<p class="text-sm font-bold text-slate-400">${t('noMentees')}</p>`}`)}`;
      })()}
      <div class="grid lg:grid-cols-3 gap-6">
        ${card(`<h2 class="text-xl font-black mb-1">${t('ready')}</h2><p class="text-sm font-semibold text-slate-500 mb-4">${t('readyText')}</p>${d.ready.length ? `<ul class="space-y-2">${d.ready.map(r => person(r, V.me.isExaminer ? btn('<i class="fa-solid fa-lock-open"></i>', `data-open="${r.uid}|${r.courseId}|${esc(r.name)}|${esc(r.course)}" title="${t('openExam')}"`, 'ok', 'w-9 h-9') : '')).join('')}</ul>` : `<p class="text-sm font-bold text-slate-400">${t('none')}</p>`}`, 'border-2 !border-amber-200')}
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
    const [d, records, flags, home] = await Promise.all([V.api(`/api/staff/students/${uid}${sync ? '?sync=1' : ''}`), V.api(`/api/staff/students/${uid}/records`), V.api(`/api/staff/students/${uid}/flags`), V.api('/api/staff/team')]);
    const s = d.student;
    const team = home;
    const programmes = [['me', 'Multi Engine Rating']].concat(d.courses.filter(c => c.track === 'tr').map(c => [c.id, c.title]));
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
          ${V.me.isExaminer && c.exam.status === 'waiting' ? btn(`<i class="fa-solid fa-lock-open"></i>${t('openExam')}`, `data-exam="${c.id}|open"`, 'ok') : ''}
          ${V.me.isExaminer && c.exam.status === 'open' ? btn(`<i class="fa-solid fa-lock"></i>${t('closeExam')}`, `data-exam="${c.id}|close"`, 'ghost') : ''}
          ${V.me.isExaminer && c.exam.status === 'active' ? btn(`<i class="fa-solid fa-stop"></i>${t('endActive')}`, `data-exam="${c.id}|end-active"`, 'danger') : ''}
          ${V.me.isExaminer && !c.certificate ? btn(`<i class="fa-solid fa-plane-circle-check"></i>${t('crPassed')}`, `data-cr="${c.id}|passed"`, crs && crs.result === 'passed' ? 'ok' : 'light') : ''}
          ${V.me.isExaminer && !c.certificate ? btn(`<i class="fa-solid fa-plane-circle-xmark"></i>${t('crFailed')}`, `data-cr="${c.id}|failed"`, crs && crs.result === 'failed' ? 'danger' : 'ghost') : ''}
          ${V.me.isExaminer && crs && !c.certificate ? btn(t('crClear'), `data-cr="${c.id}|clear"`, 'ghost') : ''}
          ${c.certificate ? `<a href="/certificate?no=${encodeURIComponent(c.certificate.no)}" target="_blank" class="inline-flex items-center gap-2 bg-gradient-to-r from-[#FFC845] to-[#E09B00] text-klm-navy font-extrabold px-5 py-2.5 text-sm rounded-full"><i class="fa-solid fa-award"></i>${esc(c.certificate.no)}</a>`
            : V.me.isExaminer && c.exam.status === 'passed' && crs && crs.result === 'passed' ? btn(`<i class="fa-solid fa-award"></i>${t('issueCert')}`, `data-cert="${c.id}"`, 'ok') : ''}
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
        <div class="flex flex-wrap items-center gap-3">${s.mentor ? `<span class="inline-flex items-center gap-2 bg-klm-surface rounded-full pl-1 pr-4 py-1 font-extrabold text-sm">${V.avatar(s.mentor, 'w-8 h-8')}${t('mentor')}: ${esc(s.mentor.displayName)}</span>` : chip(t('noMentor'), 'bg-amber-100 text-amber-800')}
        ${btn(`<i class="fa-solid fa-file-pen"></i>${t('addRecord')}`, 'data-record', 'primary')}${btn(`<i class="fa-solid fa-rotate"></i>${t('sync')}`, 'data-sync', 'ghost')}</div></div>`)}
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="space-y-6">
          ${V.me.isManagement ? card(`<h3 class="text-lg font-black mb-1">${t('setMentor')}</h3><p class="text-xs font-semibold text-slate-500 mb-4">${t('mentorHelp')}</p><select data-mentor class="w-full px-4 py-3 rounded-2xl border border-slate-200 font-bold bg-white"><option value="">${t('noMentor')}</option>${team.filter(m => m.roles.some(r => ['fi', 'sfi', 'academy'].includes(r)) && m.id !== s.id).map(m => `<option value="${m.id}" ${s.mentor && s.mentor.id === m.id ? 'selected' : ''}>${esc(m.displayName)} · ${esc(m.title)} (${m.mentees.length})</option>`).join('')}</select>`) : ''}
          ${V.me.isManagement ? card(`<h3 class="text-lg font-black mb-1">${t('roles')}</h3><p class="text-xs font-semibold text-slate-500 mb-4">${t('rolesHelp')}</p><div class="space-y-2">${roleBtns}</div>`) : ''}
          ${V.me.isManagement ? card(`<h3 class="text-lg font-black mb-1">${t('unlock')}</h3><p class="text-xs font-semibold text-slate-500 mb-4">${t('unlockHelp')}</p><div class="space-y-2 max-h-80 overflow-y-auto pr-1">${programmes.map(([id, title]) => `<label class="flex items-center gap-3 bg-klm-surface rounded-2xl px-4 py-2.5 cursor-pointer"><input type="checkbox" data-unlock="${id}" ${(s.unlocked || []).includes(id) ? 'checked' : ''} class="w-5 h-5 accent-[#00A1DE]"><span class="font-extrabold text-sm">${esc(title)}</span></label>`).join('')}</div>`) : ''}
          ${!V.me.isManagement ? '' : card(`<h3 class="text-lg font-black mb-1">${t('typeRatings')}</h3><p class="text-xs font-semibold text-slate-500 mb-4">${t('typeHelp')}</p>${!s.roles.includes('tr') ? `<p class="text-xs font-bold text-amber-800 bg-amber-50 rounded-xl px-3 py-2 mb-3">${t('needTr')}</p>` : ''}
            <div class="space-y-2">${trCourses.map(c => `<label class="flex items-center gap-3 bg-klm-surface rounded-2xl px-4 py-3 cursor-pointer"><input type="checkbox" data-tr="${c.id}" ${c.typeRatingEnabled ? 'checked' : ''} class="w-5 h-5 accent-[#00A1DE]"><span class="font-extrabold text-sm flex-1">${esc(c.title)}</span>${c.prerequisite ? `<i class="fa-solid fa-circle-info text-slate-400" title="${esc(c.prerequisite)}"></i>` : ''}</label>`).join('')}</div>`)}
          ${card(`<h3 class="text-lg font-black mb-3">${t('questions')} <span class="text-slate-400 text-sm">(${flags.filter(f => f.status === 'open').length})</span></h3>${flags.length ? `<ul class="space-y-2 max-h-96 overflow-y-auto">${flags.slice(0, 15).map(f => `<li class="bg-klm-surface rounded-2xl px-4 py-3"><p class="text-[11px] font-extrabold text-[#0082B4]">${esc(f.courseTitle)} · ${esc(f.moduleTitle)}</p><p class="text-sm font-semibold">${esc(f.text)}</p><p class="text-[11px] font-bold ${f.status === 'open' ? 'text-amber-700' : 'text-emerald-700'}">${f.status === 'open' ? 'open' : 'resolved'} · ${f.replies.length} ↩ · ${V.fmtDay(f.ts)}</p></li>`).join('')}</ul><a href="#/questions" class="inline-block mt-3 text-sm font-extrabold text-[#0082B4]">${t('tabs.questions')} <i class="fa-solid fa-arrow-right"></i></a>` : `<p class="text-sm font-bold text-slate-400">${t('noQuestions')}</p>`}`)}
          ${card(`<h3 class="text-lg font-black mb-3">${t('notes')}</h3><textarea id="notes" rows="5" class="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-[#00A1DE] outline-none font-semibold text-sm">${esc(s.notes)}</textarea><div class="mt-3">${btn(`<i class="fa-solid fa-floppy-disk"></i>${t('save')}`, 'data-notes')}</div>`)}
        </div>
        <div class="lg:col-span-2 space-y-6">${card(`<h3 class="text-lg font-black mb-4">${t('progress')}</h3><div class="space-y-4">${relevant.map(courseCard).join('') || `<p class="font-bold text-slate-400">${t('none')}</p>`}</div>`)}
          ${card(`<div class="flex items-center justify-between gap-3 mb-4"><h3 class="text-lg font-black">${t('records')}</h3>${btn(`<i class="fa-solid fa-plus"></i>${t('addRecord')}`, 'data-record', 'light')}</div>${records.length ? `<div class="space-y-3">${records.map(recordView).join('')}</div>` : `<p class="text-sm font-bold text-slate-400">${t('noRecords')}</p>`}`)}</div>
      </div></div>`;

    view.onclick = async e => {
      const el = e.target.closest('button,[data-tr]');
      if (!el) return;
      try {
        if (el.matches('[data-sync]')) { await viewStudent(view, uid, true); V.toast(t('synced')); return; }
        if (el.matches('[data-record]')) { if (await recordDialog(s, d.courses)) viewStudent(view, uid); return; }
        if (el.dataset.cert) { if (await issueCertificate(s, d.courses.find(c => c.id === el.dataset.cert))) viewStudent(view, uid); return; }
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
      if (e.target.matches('[data-mentor]')) { try { await V.api(`/api/staff/students/${uid}/mentor`, { body: { mentorId: e.target.value } }); V.toast(t('saved')); viewStudent(view, uid); } catch (err) { V.toast(err.message, 'error'); } return; }
      if (e.target.dataset.unlock) { const ids = [...view.querySelectorAll('[data-unlock]')].filter(x => x.checked).map(x => x.dataset.unlock); try { await V.api(`/api/staff/students/${uid}/unlock`, { body: { programs: ids } }); V.toast(t('saved')); } catch (err) { V.toast(err.message, 'error'); } return; }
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

  // ------------------------------------------------------------ training records (lesson reports)
  const COMP = ['APK', 'COM', 'FPA', 'FPM', 'LTW', 'PSD', 'SAW', 'WLM', 'KNO'];
  const tx = (nl, en) => (V.lang === 'nl' ? nl : en);
  const compName = k => ({ APK: tx('Toepassen van procedures', 'Application of procedures'), COM: tx('Communicatie', 'Communication'), FPA: tx('Vliegbaan (automatisch)', 'Flight path (automation)'), FPM: tx('Vliegbaan (handmatig)', 'Flight path (manual)'), LTW: tx('Leiderschap en teamwork', 'Leadership and teamwork'), PSD: tx('Probleemoplossing en besluitvorming', 'Problem solving and decision making'), SAW: 'Situational awareness', WLM: tx('Werklastmanagement', 'Workload management'), KNO: tx('Kennis', 'Knowledge') }[k]);
  const typeName = k => ({ lesson: tx('Les (simulator)', 'Lesson (simulator)'), groundschool: 'Groundschool', briefing: 'Briefing / debriefing', progress: tx('Voortgangsgesprek', 'Progress meeting'), checkride: 'Checkride' }[k]);
  const resName = k => ({ satisfactory: tx('Voldoende', 'Satisfactory'), 'needs-work': tx('Extra aandacht nodig', 'Needs extra attention'), unsatisfactory: tx('Onvoldoende', 'Unsatisfactory') }[k]);
  const gradeName = v => [tx('n.v.t.', 'n/a'), tx('Onvoldoende', 'Unsatisfactory'), tx('Matig', 'Marginal'), tx('Voldoende', 'Satisfactory'), tx('Goed', 'Good'), tx('Uitstekend', 'Excellent')][v];

  function recordView(r) {
    const comps = Object.entries(r.competencies || {});
    return `<article class="border border-slate-200 rounded-3xl p-4 bg-white"><div class="flex flex-wrap items-start justify-between gap-2 mb-2"><div><p class="font-black">${esc(typeName(r.type))}${r.course ? ' · ' + esc(r.course) : ''}</p><p class="text-xs font-bold text-slate-500">${V.fmtDate(r.date)}${r.minutes ? ` · ${r.minutes} min` : ''}${r.sim ? ' · ' + esc(r.sim) : ''} · ${esc(r.by)}</p></div>${chip(resName(r.result), { satisfactory: 'bg-emerald-100 text-emerald-800', 'needs-work': 'bg-amber-100 text-amber-800', unsatisfactory: 'bg-red-100 text-red-700' }[r.result])}</div>
      ${r.exercises ? `<p class="text-sm font-semibold text-slate-700 mb-2">${esc(r.exercises)}</p>` : ''}
      ${comps.length ? `<div class="flex flex-wrap gap-1.5 mb-2">${comps.map(([k, v]) => chip(`${k} ${v}/5`, v >= 4 ? 'bg-emerald-100 text-emerald-800' : v === 3 ? 'bg-klm-light text-[#0082B4]' : 'bg-amber-100 text-amber-800')).join('')}</div>` : ''}
      ${r.remarks ? `<p class="text-sm font-semibold text-slate-600 whitespace-pre-line">${esc(r.remarks)}</p>` : ''}${r.next ? `<p class="text-sm font-bold text-[#0082B4] mt-2"><i class="fa-solid fa-forward mr-1"></i>${esc(r.next)}</p>` : ''}</article>`;
  }

  async function recordDialog(student, courseList, session) {
    const inp = 'w-full px-4 py-2.5 rounded-2xl border border-slate-200 focus:border-[#00A1DE] outline-none font-bold text-sm bg-white';
    const now = session ? session.start : Date.now(), dt = new Date(now);
    const dv = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}T${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
    const f = (l, h) => `<label class="block text-left"><span class="text-xs font-extrabold text-slate-500 uppercase tracking-wide">${l}</span><div class="mt-1">${h}</div></label>`;
    const ok = await V.dialog({
      title: `<i class="fa-solid fa-file-pen text-[#00A1DE] mr-2"></i>${t('recTitle')}: ${esc(student.displayName)}`, wide: true, confirm: `<i class="fa-solid fa-floppy-disk mr-1"></i>${t('save')}`,
      body: `<div class="grid sm:grid-cols-3 gap-3">${f(t('recDate'), `<input id="r-date" type="datetime-local" value="${dv}" class="${inp}">`)}${f(t('recType'), `<select id="r-type" class="${inp}">${['lesson', 'groundschool', 'briefing', 'progress', 'checkride'].map(k => `<option value="${k}" ${session && session.type === k ? 'selected' : ''}>${typeName(k)}</option>`).join('')}</select>`)}
          ${f(t('recCourse'), `<select id="r-course" class="${inp}"><option value="">-</option>${courseList.map(c => `<option value="${c.id}" ${session && session.courseId === c.id ? 'selected' : ''}>${esc(c.short)} - ${esc(c.title)}</option>`).join('')}</select>`)}
          ${f(t('recMinutes'), `<input id="r-min" type="number" min="0" max="600" value="${session ? Math.round((session.end - session.start) / 60000) : 60}" class="${inp}">`)}${f(t('recSim'), `<input id="r-sim" class="${inp}" placeholder="MSFS 2024 · DA40 NG">`)}${f(t('recRoute'), `<input id="r-route" class="${inp}" placeholder="EHLE - EHRD">`)}</div>
        <div class="mt-3">${f(t('recEx'), `<textarea id="r-ex" rows="2" class="${inp}" placeholder="${t('recExPh')}"></textarea>`)}</div>
        <p class="text-xs font-extrabold text-slate-500 uppercase tracking-wide mt-4 mb-2 text-left">${t('recComp')}</p>
        <div class="grid sm:grid-cols-3 gap-2">${COMP.map(k => `<label class="bg-klm-surface rounded-xl px-3 py-2 text-left"><span class="block text-[11px] font-extrabold text-slate-600">${k} · ${esc(compName(k))}</span><select data-comp="${k}" class="mt-1 w-full bg-white rounded-lg border border-slate-200 px-2 py-1 text-sm font-bold">${[0, 1, 2, 3, 4, 5].map(v => `<option value="${v || ''}">${v ? v + ' - ' : ''}${gradeName(v)}</option>`).join('')}</select></label>`).join('')}</div>
        <div class="grid sm:grid-cols-3 gap-3 mt-3">${f(t('recResult'), `<select id="r-res" class="${inp}">${['satisfactory', 'needs-work', 'unsatisfactory'].map(k => `<option value="${k}">${resName(k)}</option>`).join('')}</select>`)}</div>
        <div class="grid sm:grid-cols-2 gap-3 mt-3">${f(t('recRemarks'), `<textarea id="r-rem" rows="4" class="${inp}"></textarea>`)}${f(t('recNext'), `<textarea id="r-next" rows="4" class="${inp}"></textarea>`)}</div>`,
    });
    if (!ok) return false;
    const g = id => document.getElementById(id).value;
    const competencies = {}; document.querySelectorAll('[data-comp]').forEach(sel => { if (sel.value) competencies[sel.dataset.comp] = sel.value; });
    try {
      await V.api(`/api/staff/students/${student.id}/records`, { body: { date: new Date(g('r-date')).getTime(), type: g('r-type'), courseId: g('r-course'), minutes: g('r-min'), sim: g('r-sim'), route: g('r-route'), exercises: g('r-ex'), competencies, result: g('r-res'), remarks: g('r-rem'), next: g('r-next'), sessionId: session ? session.id : null } });
      V.toast(t('recSaved')); return true;
    } catch (e) { V.toast(e.message, 'error'); return false; }
  }

  // ------------------------------------------------------------ certificates
  async function issueCertificate(student, course) {
    const [settings, mine] = await Promise.all([V.api('/api/academy/certificate-info').catch(() => null), V.api('/api/staff/my-signature').catch(() => ({}))]);
    let pad;
    const p = V.dialog({
      title: `<i class="fa-solid fa-award text-[#E09B00] mr-2"></i>${t('certTitle')}`, confirm: `<i class="fa-solid fa-signature mr-1"></i>${t('issueCert')}`,
      body: `<div class="text-left space-y-3"><div class="bg-klm-surface rounded-2xl p-4"><p class="font-black">${esc(student.displayName)}</p><p class="text-sm font-bold text-slate-600">${esc(course.title)}</p></div>
        <p class="text-sm">${fmt(t('certText'), { ceo: settings && settings.ceo ? esc(settings.ceo.name) : 'CEO' })}</p>${settings && !settings.ceoSigned ? `<p class="text-sm font-bold text-red-700 bg-red-50 rounded-xl px-3 py-2">${t('noCeoSig')}</p>` : ''}
        <div id="cert-pad"></div>${mine.signature ? `<button type="button" id="use-saved" class="text-xs font-extrabold text-[#0082B4] cursor-pointer"><i class="fa-solid fa-clock-rotate-left mr-1"></i>${t('useSaved')}</button>` : ''}
        <label class="flex items-center gap-2 text-sm font-bold"><input id="remember-sig" type="checkbox" class="accent-[#00A1DE]">${t('rememberSig')}</label>
        <p class="text-sm font-black">${esc(V.me.displayName)} · ${esc(V.me.title)}</p></div>`,
    });
    setTimeout(() => { pad = V.signaturePad(document.getElementById('cert-pad')); const u = document.getElementById('use-saved'); if (u) u.onclick = () => { pad.clear(); pad.set(mine.signature); }; }, 0);
    const remember = () => (document.getElementById('remember-sig') || {}).checked;
    let sig = null, rem = false;
    const wait = new Promise(r => { const iv = setInterval(() => { const yes = document.querySelector('[data-yes]'); if (yes && !yes._hooked) { yes._hooked = true; yes.addEventListener('click', () => { sig = pad && pad.get(); rem = remember(); }, true); } if (!document.getElementById('cert-pad')) { clearInterval(iv); r(); } }, 50); });
    const ok = await p; await wait;
    if (!ok) return false;
    try {
      const r = await V.api(`/api/staff/students/${student.id}/certificate`, { body: { courseId: course.id, signature: sig, remember: rem } });
      V.toast(t('certIssued') + ': ' + r.no);
      window.open('/certificate?no=' + encodeURIComponent(r.no), '_blank');
      return true;
    } catch (e) { V.toast(e.message, 'error'); return false; }
  }

  // ------------------------------------------------------------ applications
  async function viewApplications(view) {
    const [list, team] = await Promise.all([V.api('/api/staff/enrollments'), V.api('/api/staff/team')]);
    const instructors = team.filter(m => m.roles.some(r => ['fi', 'sfi', 'academy'].includes(r)));
    const item = a => `<article class="bg-white rounded-[2rem] p-6 shadow-card border ${a.status === 'pending' ? 'border-amber-200' : 'border-slate-100'}" data-app="${a.uid}|${a.id}">
      <div class="flex flex-wrap items-start justify-between gap-3 mb-4"><a href="#/student/${a.uid}" class="flex items-center gap-3">${V.avatar(a.student || {}, 'w-12 h-12')}<div><p class="font-black text-lg">${esc(a.student ? a.student.displayName : a.uid)}</p><p class="text-xs font-bold text-slate-500">${esc(a.programTitle)} · ${V.fmtDate(a.ts)}${a.timezone ? ' · ' + esc(a.timezone) : ''}</p></div></a>
        ${chip(t('ast.' + a.status), { pending: 'bg-amber-100 text-amber-800', approved: 'bg-emerald-100 text-emerald-800', rejected: 'bg-red-100 text-red-700', withdrawn: 'bg-slate-100 text-slate-500' }[a.status])}</div>
      <dl class="grid sm:grid-cols-2 gap-3 text-sm"><div class="sm:col-span-2 bg-klm-surface rounded-2xl p-3"><dt class="text-xs font-extrabold text-slate-500">${t('motivation')}</dt><dd class="font-semibold whitespace-pre-line">${esc(a.motivation)}</dd></div>
        ${a.experience ? `<div class="sm:col-span-2 bg-klm-surface rounded-2xl p-3"><dt class="text-xs font-extrabold text-slate-500">${t('experience')}</dt><dd class="font-semibold whitespace-pre-line">${esc(a.experience)}</dd></div>` : ''}
        <div class="bg-klm-surface rounded-2xl p-3"><dt class="text-xs font-extrabold text-slate-500">${t('sims')} · ${t('hours')}</dt><dd class="font-semibold">${esc((a.sims || []).join(', ') || '-')} · ${a.hours || 0}</dd></div>
        <div class="bg-klm-surface rounded-2xl p-3"><dt class="text-xs font-extrabold text-slate-500">${t('availability')}</dt><dd class="font-semibold">${esc(a.availability || '-')}</dd></div></dl>
      ${a.status === 'pending' ? (V.me.isManagement ? `<div class="flex flex-wrap items-end gap-3 mt-5"><label class="flex-1 min-w-[14rem]"><span class="text-xs font-extrabold text-slate-500">${t('chooseMentor')}</span><select data-mentor-for class="mt-1 w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-bold bg-white"><option value="">-</option>${instructors.map(m => `<option value="${m.id}">${esc(m.displayName)} · ${esc(m.title)} (${m.mentees.length} ${t('mentees')})</option>`).join('')}</select></label>
          ${btn(`<i class="fa-solid fa-check"></i>${t('approve')}`, 'data-approve', 'ok', 'px-5 py-3 text-sm')}${btn(`<i class="fa-solid fa-xmark"></i>${t('reject')}`, 'data-reject', 'danger', 'px-5 py-3 text-sm')}</div>` : `<p class="text-xs font-bold text-slate-400 mt-4">${t('onlyMgmt')}</p>`)
        : `<p class="text-xs font-bold text-slate-500 mt-4">${esc(a.decidedBy || '')} ${a.decidedAt ? '· ' + V.fmtDate(a.decidedAt) : ''}${a.reason ? ' · ' + esc(a.reason) : ''}</p>`}</article>`;
    const pending = list.filter(a => a.status === 'pending'), done = list.filter(a => a.status !== 'pending');
    view.innerHTML = `<div class="fade-in space-y-6">${card(`<h2 class="text-2xl font-black mb-1">${t('appsTitle')}</h2><p class="text-slate-600 font-semibold">${t('appsText')}</p>`)}
      ${pending.length ? `<div class="grid lg:grid-cols-2 gap-6">${pending.map(item).join('')}</div>` : card(`<p class="font-bold text-slate-400">${t('none')}</p>`)}
      ${done.length ? `<details class="bg-white rounded-[2rem] p-6 shadow-card border border-slate-100"><summary class="font-black cursor-pointer">${V.lang === 'nl' ? 'Afgehandeld' : 'Handled'} (${done.length})</summary><div class="grid lg:grid-cols-2 gap-6 mt-5">${done.map(item).join('')}</div></details>` : ''}</div>`;
    view.onclick = async e => {
      const art = e.target.closest('[data-app]'); if (!art) return;
      const [uid, id] = art.dataset.app.split('|');
      try {
        if (e.target.closest('[data-approve]')) {
          e.target.closest('button').disabled = true;
          await V.api(`/api/staff/enrollments/${uid}/${id}`, { body: { action: 'approve', mentorId: art.querySelector('[data-mentor-for]').value } });
          V.toast(t('approved')); return route();
        }
        if (e.target.closest('[data-reject]')) {
          if (!(await V.dialog({ title: t('reject'), body: `<textarea id="rej" rows="3" class="w-full px-4 py-3 rounded-2xl border border-slate-200" placeholder="${t('rejectReason')}"></textarea>`, confirm: t('reject'), danger: true }))) return;
          await V.api(`/api/staff/enrollments/${uid}/${id}`, { body: { action: 'reject', reason: (document.getElementById('rej') || {}).value } });
          V.toast(t('rejected')); return route();
        }
      } catch (err) { V.toast(err.message, 'error'); const b = e.target.closest('button'); if (b) b.disabled = false; }
    };
    cleanup = () => { view.onclick = null; };
  }

  // ------------------------------------------------------------ questions inbox
  async function viewQuestionsStaff(view, status = 'open', mine = false) {
    const d = await V.api(`/api/staff/flags?status=${status}${mine ? '&mine=1' : ''}`);
    const fkCls = { difficult: 'bg-amber-100 text-amber-800', question: 'bg-klm-light text-[#0082B4]', error: 'bg-red-100 text-red-700' };
    const thread = f => `<article class="bg-white rounded-[2rem] p-6 shadow-card border ${f.status === 'open' ? 'border-amber-200' : 'border-slate-100'}" data-flag="${f.uid}|${f.id}">
      <div class="flex flex-wrap items-start justify-between gap-3 mb-3"><a href="#/student/${f.uid}" class="flex items-center gap-3">${V.avatar(f.student || {}, 'w-10 h-10')}<div><p class="font-black">${esc(f.student ? f.student.displayName : '')}</p><p class="text-xs font-bold text-slate-500">${f.mentor ? `${t('mentor')}: ${esc(f.mentor.displayName)} · ` : ''}${V.fmtDate(f.ts)}</p></div></a><span class="flex gap-2">${chip(t('fk.' + f.kind), fkCls[f.kind])}${chip(f.status, f.status === 'open' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800')}</span></div>
      <p class="text-xs font-extrabold uppercase tracking-wide text-[#00A1DE] mb-1"><a href="/academy#/course/${f.courseId}/module/${f.moduleId}" target="_blank" class="hover:underline">${esc(f.courseTitle)} · ${esc(f.moduleTitle)}${f.stepTitle ? ' · ' + esc(f.stepTitle) : ''} <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i></a></p>
      <p class="font-semibold bg-klm-surface rounded-2xl px-4 py-3">${esc(f.text)}</p>
      ${f.replies.length ? `<ul class="mt-3 space-y-2">${f.replies.map(r => `<li class="text-sm rounded-2xl px-4 py-2.5 ${r.staff ? 'bg-klm-navy text-white ml-8' : 'bg-klm-light mr-8'}"><p class="text-[11px] font-extrabold ${r.staff ? 'text-[#00A1DE]' : 'text-slate-500'}">${esc(r.by)} · ${V.fmtDate(r.ts)}</p><p class="font-semibold whitespace-pre-line">${esc(r.text)}</p></li>`).join('')}</ul>` : ''}
      <div class="mt-4 flex flex-col gap-2"><textarea data-reply-text rows="2" placeholder="${t('replyPh')}" class="w-full px-4 py-2.5 rounded-2xl border border-slate-200 focus:border-[#00A1DE] outline-none font-semibold text-sm"></textarea>
        <div class="flex flex-wrap gap-2">${btn(`<i class="fa-solid fa-reply"></i>${t('reply')}`, 'data-reply')}${btn(`<i class="fa-solid fa-check-double"></i>${t('reply')} + ${t('resolve')}`, 'data-reply-resolve', 'ok')}${f.status === 'open' ? btn(t('resolve'), 'data-st="resolved"', 'ghost') : btn(t('reopen'), 'data-st="open"', 'ghost')}</div></div></article>`;
    view.innerHTML = `<div class="fade-in space-y-6">${card(`<div class="flex flex-col md:flex-row md:items-end justify-between gap-4"><div><h2 class="text-2xl font-black mb-1">${t('qTitle')}</h2><p class="text-slate-600 font-semibold">${t('qText')}</p></div>
        <div class="flex flex-wrap items-center gap-3"><div class="inline-flex bg-slate-100 rounded-full p-1">${['open', 'resolved', 'all'].map(k => `<button type="button" data-filter="${k}" class="px-4 py-2 rounded-full text-sm font-extrabold cursor-pointer ${status === k ? 'bg-white shadow-sm text-[#00A1DE]' : 'text-slate-500'}">${t('qFilter.' + k)}</button>`).join('')}</div>
        <label class="inline-flex items-center gap-2 font-bold text-sm"><input type="checkbox" data-mine ${mine ? 'checked' : ''} class="w-5 h-5 accent-[#00A1DE]">${t('onlyMine')}</label></div></div>`)}
      <div class="grid lg:grid-cols-3 gap-6"><div class="lg:col-span-2 space-y-5">${d.flags.length ? d.flags.map(thread).join('') : card(`<p class="font-bold text-slate-400">${t('none')}</p>`)}</div>
        <aside>${card(`<h3 class="font-black mb-3"><i class="fa-solid fa-fire text-red-500 mr-1"></i>${t('hotspots')}</h3>${d.hotspots.length ? `<ol class="space-y-2">${d.hotspots.map(h => `<li class="flex items-center justify-between gap-2 bg-klm-surface rounded-2xl px-4 py-2.5 text-sm"><span class="font-bold"><span class="text-[#0082B4]">${esc(h.course)}</span> · ${esc(h.module)}</span>${chip(h.count, 'bg-red-100 text-red-700')}</li>`).join('')}</ol>` : `<p class="text-sm font-bold text-slate-400">${t('none')}</p>`}`)}</aside></div></div>`;
    view.onclick = async e => {
      const fl = e.target.closest('[data-filter]'); if (fl) return viewQuestionsStaff(view, fl.dataset.filter, mine);
      const art = e.target.closest('[data-flag]'); if (!art) return;
      const [uid, id] = art.dataset.flag.split('|');
      const text = (art.querySelector('[data-reply-text]') || {}).value || '';
      let body = null;
      if (e.target.closest('[data-reply]')) body = { text };
      else if (e.target.closest('[data-reply-resolve]')) body = { text, status: 'resolved' };
      else if (e.target.closest('[data-st]')) body = { status: e.target.closest('[data-st]').dataset.st };
      if (!body) return;
      try { await V.api(`/api/staff/flags/${uid}/${id}`, { body }); V.toast(t('saved')); viewQuestionsStaff(view, status, mine); } catch (err) { V.toast(err.message, 'error'); }
    };
    view.onchange = e => { if (e.target.matches('[data-mine]')) viewQuestionsStaff(view, status, e.target.checked); };
    cleanup = () => { view.onclick = null; view.onchange = null; };
  }

  // ------------------------------------------------------------ agenda
  async function viewAgendaStaff(view) {
    const cl = await V.api('/api/courses');
    view.innerHTML = `<div class="fade-in space-y-6">${card(`<h2 class="text-2xl font-black mb-1">${t('tabs.agenda')}</h2><p class="text-slate-600 font-semibold">${t('agendaText')}</p>`)}
      <div class="bg-white rounded-[2rem] p-5 sm:p-7 shadow-card border border-slate-100"><div id="agenda"></div></div></div>`;
    const courseList = cl.courses.map(c => ({ id: c.id, short: c.short, title: c.title }));
    const ag = V.agenda(document.getElementById('agenda'), {
      staff: true, management: V.me.isManagement, courses: courseList,
      onRecord: async (session, reload) => { const st = { id: session.studentId, displayName: session.studentName }; if (await recordDialog(st, courseList, session)) reload(); },
    });
    cleanup = () => ag.destroy();
  }

  // ------------------------------------------------------------ team (appoint instructors and examiners)
  async function viewTeam(view) {
    const team = await V.api('/api/staff/team');
    const group = role => team.filter(m => m.roles.includes(role) && (role !== 'fi' || !m.roles.includes('sfi')));
    const person = m => `<li class="bg-klm-surface rounded-2xl p-4"><div class="flex items-center gap-3">${V.avatar(m, 'w-11 h-11')}<div class="flex-1 min-w-0"><p class="font-black truncate">${esc(m.displayName)}</p><p class="text-xs font-bold text-slate-500">${m.mentees.length} ${t('mentees')} · ${m.sessions} ${t('sessions')}${m.lastSeen ? ' · ' + V.fmtDay(m.lastSeen) : ''}</p></div>
      ${V.me.isManagement && m.id !== V.me.id && !m.roles.includes('academy') && !m.roles.includes('exec') ? `<div class="flex gap-1.5">${['fi', 'sfi'].map(r => btn(`<i class="fa-solid ${m.roles.includes(r) ? 'fa-minus' : 'fa-plus'}"></i>${r.toUpperCase()}`, `data-tr-role="${m.id}|${r}|${m.roles.includes(r) ? 'remove' : 'add'}"`, m.roles.includes(r) ? 'danger' : 'light', 'px-3 py-1.5 text-xs')).join('')}</div>` : ''}</div>
      ${m.mentees.length ? `<div class="flex flex-wrap gap-1.5 mt-3">${m.mentees.map(s => `<a href="#/student/${s.id}" class="inline-flex items-center gap-1.5 bg-white rounded-full pl-1 pr-3 py-1 text-xs font-extrabold hover:text-[#00A1DE]">${V.avatar(s, 'w-6 h-6')}${esc(s.displayName)}</a>`).join('')}</div>` : ''}</li>`;
    view.innerHTML = `<div class="fade-in space-y-6">${card(`<h2 class="text-2xl font-black mb-1">${t('teamTitle')}</h2><p class="text-slate-600 font-semibold">${t('teamText')}</p>`)}
      <div class="grid lg:grid-cols-3 gap-6">${['academy', 'sfi', 'fi'].map(r => card(`<h3 class="text-lg font-black mb-4 flex items-center gap-2">${V.roleChip(r)} <span class="text-slate-400 text-sm">(${group(r).length})</span></h3>${group(r).length ? `<ul class="space-y-3">${group(r).map(person).join('')}</ul>` : `<p class="text-sm font-bold text-slate-400">${t('none')}</p>`}`)).join('')}</div>
      ${V.me.isManagement ? card(`<h3 class="text-xl font-black mb-1">${t('appoint')}</h3><p class="text-slate-600 font-semibold mb-5">${t('appointText')}</p>
        <form id="tf" class="flex flex-col sm:flex-row gap-3"><div class="relative flex-1"><i class="fa-brands fa-discord absolute left-4 top-1/2 -translate-y-1/2 text-[#5865F2]"></i><input id="tq" required minlength="2" placeholder="${t('searchPh')}" class="w-full pl-11 pr-4 py-3 rounded-full border border-slate-200 focus:border-[#00A1DE] outline-none font-semibold"></div>${btn(`<i class="fa-solid fa-magnifying-glass"></i>${t('searchBtn')}`, 'type="submit"', 'primary', 'px-6 py-3')}</form><div id="tres" class="mt-5 space-y-3"></div>`) : ''}</div>`;
    const tf = document.getElementById('tf');
    if (tf) tf.onsubmit = async e => {
      e.preventDefault();
      try {
        const res = await V.api('/api/staff/members/search?q=' + encodeURIComponent(document.getElementById('tq').value.trim()));
        document.getElementById('tres').innerHTML = res.length ? res.map(m => `<div class="flex flex-col md:flex-row md:items-center gap-3 bg-klm-surface rounded-3xl p-4"><div class="flex items-center gap-3 flex-1">${V.avatar(m, 'w-11 h-11')}<div><p class="font-black">${esc(m.displayName)}</p><div class="flex flex-wrap gap-1 mt-1">${m.roles.map(V.roleChip).join('')}</div></div></div>
          <div class="flex gap-2">${['fi', 'sfi'].map(r => btn(`<i class="fa-solid ${m.roles.includes(r) ? 'fa-minus' : 'fa-plus'}"></i>${t('roles.' + r)}`, `data-tr-role="${m.id}|${r}|${m.roles.includes(r) ? 'remove' : 'add'}"`, m.roles.includes(r) ? 'danger' : 'light', 'px-3 py-2 text-xs')).join('')}</div></div>`).join('') : `<p class="font-bold text-slate-400">${t('noResults')}</p>`;
      } catch (err) { V.toast(err.message, 'error'); }
    };
    view.onclick = async e => {
      const b = e.target.closest('[data-tr-role]'); if (!b) return;
      const [id, role, action] = b.dataset.trRole.split('|');
      if (action === 'remove' && !(await V.dialog({ title: `${t('removeRole')}: ${t('roles.' + role)}`, body: '', confirm: t('removeRole'), danger: true }))) return;
      b.disabled = true;
      try { await V.api(`/api/staff/members/${id}/roles`, { body: { role, action } }); V.toast(t('roleDone')); viewTeam(view); }
      catch (err) { V.toast(err.message, 'error'); b.disabled = false; }
    };
    cleanup = () => { view.onclick = null; };
  }

  // ------------------------------------------------------------ Executive Staff administration
  // Executive Staff: the airline staff on the homepage + the vAMSYS connection
  async function viewWebsite(view) {
    const d = await V.api('/api/admin/airline-staff');
    if (!view.isConnected) return; // the user already went to another tab
    let rows = d.staff.map(x => ({ ...x })), dirty = false;
    const depName = dep => esc(V.lang === 'en' ? dep.en : dep.nl);
    const inp = (i, k, ph, cls = '') => `<input data-i="${i}" data-k="${k}" value="${esc(rows[i][k] || '')}" placeholder="${esc(ph)}" aria-label="${esc(ph)}" class="w-full px-3 py-2.5 rounded-2xl border border-slate-200 focus:border-[#00A1DE] outline-none font-bold text-sm bg-white ${cls}">`;
    const iconBtn = (attr, icon, title, cls = '') => `<button type="button" ${attr} title="${esc(title)}" aria-label="${esc(title)}" class="w-9 h-9 rounded-full bg-white hover:bg-[#E6F6FC] ${cls}"><i class="fa-solid ${icon}"></i></button>`;
    const setDirty = v => { dirty = v; const el = view.querySelector('#ws-dirty'); if (el) el.classList.toggle('hidden', !v); };
    const row = i => {
      const r = rows[i], same = rows.map((x, j) => j).filter(j => rows[j].department === r.department), pos = same.indexOf(i);
      return `<div class="grid grid-cols-1 md:grid-cols-12 gap-2 items-center rounded-2xl p-3 ${r.hidden ? 'bg-slate-100 opacity-60' : 'bg-klm-surface'}">
        <div class="md:col-span-3">${inp(i, 'name', t('ws.name'))}</div>
        <div class="md:col-span-3">${inp(i, 'position', t('ws.position'))}</div>
        <div class="md:col-span-2"><select data-i="${i}" data-k="department" aria-label="${t('ws.column')}" class="w-full px-3 py-2.5 rounded-2xl border border-slate-200 font-bold text-sm bg-white">${d.departments.map(dep => `<option value="${dep.id}" ${r.department === dep.id ? 'selected' : ''}>${depName(dep)}</option>`).join('')}</select></div>
        <div class="md:col-span-1">${inp(i, 'callsign', t('ws.callsign'), 'uppercase')}</div>
        <div class="md:col-span-1">${inp(i, 'discordId', t('ws.discordId'))}</div>
        <div class="md:col-span-2 flex justify-end items-center gap-1 flex-wrap">${r.hidden ? `<span class="text-[11px] font-extrabold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full mr-1">${t('ws.hiddenChip')}</span>` : ''}
          ${iconBtn(`data-move="${i}" data-dir="-1"`, 'fa-arrow-up', t('ws.up'), pos > 0 ? '' : 'opacity-30 pointer-events-none')}
          ${iconBtn(`data-move="${i}" data-dir="1"`, 'fa-arrow-down', t('ws.down'), pos < same.length - 1 ? '' : 'opacity-30 pointer-events-none')}
          ${iconBtn(`data-hide="${i}"`, r.hidden ? 'fa-eye' : 'fa-eye-slash', r.hidden ? t('ws.show') : t('ws.hide'))}
          ${iconBtn(`data-del="${i}"`, 'fa-trash', t('ws.remove'), 'text-red-600 hover:!bg-red-50')}</div></div>`;
    };
    const draw = () => {
      view.querySelector('#ws-cols').innerHTML = d.departments.map(dep => {
        const idx = rows.map((x, i) => i).filter(i => rows[i].department === dep.id);
        return `<div><div class="flex items-center justify-between gap-3 mb-2"><h3 class="text-sm font-extrabold uppercase tracking-wider text-[#00A1DE]">${depName(dep)} <span class="text-slate-400">(${idx.filter(i => !rows[i].hidden).length})</span></h3>${btn(`<i class="fa-solid fa-user-plus"></i>${t('ws.add')}`, `data-add="${dep.id}"`, 'ghost')}</div>
          <div class="space-y-2">${idx.length ? idx.map(row).join('') : `<p class="text-sm font-bold text-slate-400 py-2">${t('ws.empty')}</p>`}</div></div>`;
      }).join('');
    };
    const ss = await V.api('/api/public/site-status');
    if (!view.isConnected) return;
    const toggle = (k, label, help, v) => `<div class="rounded-2xl p-4 ${v.on ? 'bg-amber-50 border border-amber-200' : 'bg-klm-surface'}"><label class="flex items-start gap-3 cursor-pointer"><input type="checkbox" data-av="${k}" ${v.on ? 'checked' : ''} class="w-5 h-5 mt-0.5 accent-[#00A1DE]"><span><span class="block font-extrabold">${label}</span><span class="block text-xs font-semibold text-slate-500">${help}</span></span></label>
        <textarea data-avmsg="${k}" rows="2" maxlength="500" placeholder="${esc(t('ws.msg'))}" aria-label="${esc(t('ws.msg'))}" class="mt-3 w-full px-3 py-2 rounded-2xl border border-slate-200 focus:border-[#00A1DE] outline-none text-sm font-semibold bg-white">${esc(v.message)}</textarea></div>`;
    view.innerHTML = `<div class="fade-in space-y-6">
      ${card(`<h2 class="text-xl font-black"><i class="fa-solid fa-power-off text-[#00A1DE] mr-2"></i>${t('ws.avTitle')}</h2><p class="text-sm font-semibold text-slate-500 mt-1 mb-4 max-w-3xl">${t('ws.avText')}</p>
        <div class="grid md:grid-cols-2 gap-4">${toggle('academyClosed', t('ws.acOff'), t('ws.acHelp'), ss.academyClosed)}${toggle('maintenance', t('ws.mOn'), t('ws.mHelp'), ss.maintenance)}</div>
        <div class="mt-4">${btn(`<i class="fa-solid fa-floppy-disk"></i>${t('save')}`, 'data-save-av')}</div>`)}
      ${card(`<div class="flex flex-wrap items-start justify-between gap-3 mb-2"><div><h2 class="text-xl font-black"><i class="fa-solid fa-people-group text-[#00A1DE] mr-2"></i>${t('ws.title')}</h2><p class="text-sm font-semibold text-slate-500 mt-1 max-w-3xl">${t('ws.text')}</p></div>
          <a href="/#airline-staff" target="_blank" rel="noopener" class="inline-flex items-center gap-2 bg-klm-light text-[#0082B4] font-extrabold px-4 py-2 text-sm rounded-full"><i class="fa-solid fa-arrow-up-right-from-square"></i>${t('ws.view')}</a></div>
        <div id="ws-cols" class="space-y-8 mt-6"></div>
        <div class="mt-6 flex flex-wrap items-center gap-3">${btn(`<i class="fa-solid fa-floppy-disk"></i>${t('save')}`, 'data-save-staff')}<span id="ws-dirty" class="hidden text-sm font-extrabold text-amber-700 bg-amber-50 px-3 py-1.5 rounded-full"><i class="fa-solid fa-circle-exclamation mr-1"></i>${t('ws.dirty')}</span></div>`)}
      ${card(`<div class="flex items-center justify-between gap-3 mb-2"><h2 class="text-xl font-black"><i class="fa-solid fa-satellite-dish text-[#00A1DE] mr-2"></i>${t('ws.vTitle')}</h2>${btn(`<i class="fa-solid fa-rotate"></i>${t('check')}`, 'data-vcheck', 'ghost')}</div><p class="text-sm font-semibold text-slate-500 mb-4">${t('ws.vText')}</p><div id="ws-vamsys"></div>`)}
    </div>`;
    draw();
    const vcheck = async () => {
      const box = view.querySelector('#ws-vamsys'); if (!box) return;
      box.innerHTML = `<p class="text-sm font-bold text-slate-400"><i class="fa-solid fa-circle-notch spin mr-1"></i>${t('loading')}</p>`;
      try {
        const st = await V.api('/api/admin/status');
        box.innerHTML = st.checks.filter(c => /vAMSYS/.test(c.name)).map(c => `<div class="flex items-start gap-3 bg-klm-surface rounded-2xl px-4 py-3"><i class="fa-solid ${c.ok ? 'fa-circle-check text-emerald-500' : 'fa-circle-xmark text-red-500'} mt-0.5"></i><div><p class="font-extrabold text-sm">${esc(c.name)}</p><p class="text-xs font-semibold text-slate-500">${esc(c.info || '')}</p></div></div>`).join('');
      } catch (e) { box.innerHTML = `<p class="text-red-600 font-bold">${esc(e.message)}</p>`; }
    };
    vcheck();
    view.oninput = e => { const i = e.target.dataset.i; if (i == null) return; rows[i][e.target.dataset.k] = e.target.value; setDirty(true); };
    view.onchange = e => { const i = e.target.dataset.i; if (i == null) return; rows[i][e.target.dataset.k] = e.target.value; setDirty(true); if (e.target.dataset.k === 'department') draw(); };
    view.onclick = async e => {
      const mv = e.target.closest('[data-move]'), del = e.target.closest('[data-del]'), hide = e.target.closest('[data-hide]'), add = e.target.closest('[data-add]');
      if (mv) { // swap with the previous/next person in the same column
        const i = +mv.dataset.move, dir = +mv.dataset.dir, same = rows.map((x, j) => j).filter(j => rows[j].department === rows[i].department), k = same[same.indexOf(i) + dir];
        if (k != null) { [rows[i], rows[k]] = [rows[k], rows[i]]; setDirty(true); draw(); } return;
      }
      if (hide) { const r = rows[+hide.dataset.hide]; r.hidden = !r.hidden; setDirty(true); return draw(); }
      if (del) { const i = +del.dataset.del; if (!confirm(fmt(t('ws.confirmDel'), { name: rows[i].name || '?' }))) return; rows.splice(i, 1); setDirty(true); return draw(); }
      if (add) { rows.push({ name: '', position: '', department: add.dataset.add, callsign: '', discordId: '', hidden: false }); setDirty(true); draw(); const n = view.querySelectorAll(`[data-k="name"]`); const last = [...n].find(x => +x.dataset.i === rows.length - 1); if (last) last.focus(); return; }
      if (e.target.closest('[data-vcheck]')) return vcheck();
      if (e.target.closest('[data-save-av]')) {
        const val = k => ({ on: view.querySelector(`[data-av="${k}"]`).checked, message: view.querySelector(`[data-avmsg="${k}"]`).value });
        const body = { academyClosed: val('academyClosed'), maintenance: val('maintenance') };
        if (body.maintenance.on && !ss.maintenance.on && !confirm(t('ws.avConfirm'))) return;
        try { await V.api('/api/admin/site-status', { body }); V.toast(t('ws.avSaved')); route(); } catch (err) { V.toast(err.message, 'error'); }
        return;
      }
      if (e.target.closest('[data-save-staff]')) {
        if (rows.some(r => !String(r.name || '').trim() || !String(r.position || '').trim())) return V.toast(t('ws.need'), 'error');
        try { const r = await V.api('/api/admin/airline-staff', { body: { staff: rows } }); rows = r.staff.map(x => ({ ...x })); setDirty(false); draw(); V.toast(t('ws.saved')); }
        catch (err) { V.toast(err.message, 'error'); }
      }
    };
    const leave = e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', leave);
    cleanup = () => { view.onclick = null; view.oninput = null; view.onchange = null; window.removeEventListener('beforeunload', leave); };
  }

  async function viewAdmin(view) {
    const [s, audit] = await Promise.all([V.api('/api/admin/settings'), V.api('/api/admin/audit')]);
    const num = (k, v) => `<label class="block"><span class="text-sm font-extrabold text-slate-600">${t(k)}</span><input data-set="${k}" type="number" value="${v}" class="mt-1 w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-[#00A1DE] outline-none font-bold"></label>`;
    view.innerHTML = `<div class="fade-in space-y-6">
      <div class="grid lg:grid-cols-2 gap-6">
        ${card(`<div class="flex items-center justify-between gap-3 mb-4"><h2 class="text-xl font-black">${t('discord')}</h2>${btn(`<i class="fa-solid fa-rotate"></i>${t('check')}`, 'data-check', 'ghost')}</div><div id="status" class="space-y-2"><p class="text-sm font-bold text-slate-400"><i class="fa-solid fa-circle-notch spin mr-1"></i>${t('loading')}</p></div>`)}
        ${card(`<h2 class="text-xl font-black mb-4">${t('settings')}</h2><div class="grid sm:grid-cols-2 gap-4">${num('examQuestions', s.settings.examQuestions)}${num('examMinutes', s.settings.examMinutes)}${num('examOpenDays', s.settings.examOpenDays)}${num('preQuestions', s.settings.preQuestions)}</div>
          <p class="text-xs font-bold text-slate-500 mt-4"><i class="fa-solid fa-lock mr-1"></i>${fmt(t('passNote'), s.passMarks)}</p><div class="mt-4 flex flex-wrap gap-3">${btn(`<i class="fa-solid fa-floppy-disk"></i>${t('save')}`, 'data-save')}<a href="/api/admin/export.csv" class="inline-flex items-center gap-2 bg-klm-light text-[#0082B4] font-extrabold px-5 py-2.5 text-sm rounded-full"><i class="fa-solid fa-file-csv"></i>${t('export')}</a></div>`)}
      </div>
      ${card(`<div class="grid lg:grid-cols-2 gap-6"><div><h2 class="text-xl font-black mb-1"><i class="fa-solid fa-signature text-[#00A1DE] mr-2"></i>${t('ceoTitle')}</h2><p class="text-sm font-semibold text-slate-500 mb-4">${t('ceoText')}</p>
          <div class="grid sm:grid-cols-2 gap-3 mb-3"><label class="block"><span class="text-xs font-extrabold text-slate-500">${t('ceoName')}</span><input id="ceo-name" value="${esc(s.settings.ceo ? s.settings.ceo.name : 'Jeroen R.')}" class="mt-1 w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-bold"></label><label class="block"><span class="text-xs font-extrabold text-slate-500">${t('ceoRole')}</span><input id="ceo-title" value="${esc(s.settings.ceo ? s.settings.ceo.title : 'CEO of vKLM')}" class="mt-1 w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-bold"></label></div>
          <div id="ceo-pad"></div><div class="mt-3">${btn(`<i class="fa-solid fa-floppy-disk"></i>${t('save')}`, 'data-ceo')}</div></div>
        <div><p class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">${t('ceoCurrent')}</p><div class="bg-klm-surface rounded-2xl p-6 flex items-center justify-center min-h-[10rem]">${s.settings.ceo && s.settings.ceo.signature ? `<img src="${s.settings.ceo.signature}" alt="" class="max-h-32">` : `<p class="text-sm font-bold text-slate-400">${t('ceoNone')}</p>`}</div>
          <p class="text-center font-black mt-2">${esc(s.settings.ceo ? s.settings.ceo.name : '')}</p><p class="text-center text-xs font-bold text-slate-500">${esc(s.settings.ceo ? s.settings.ceo.title : '')}</p></div></div>`)}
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
    const ceoPad = V.signaturePad(document.getElementById('ceo-pad'));
    view.onclick = async e => {
      if (e.target.closest('[data-check]')) return loadStatus();
      if (e.target.closest('[data-ceo]')) {
        const sig = ceoPad.get();
        try { await V.api('/api/admin/ceo', { body: { name: document.getElementById('ceo-name').value, title: document.getElementById('ceo-title').value, ...(sig ? { signature: sig } : {}) } }); V.toast(t('ceoSaved')); route(); }
        catch (err) { V.toast(err.message, 'error'); }
        return;
      }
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
