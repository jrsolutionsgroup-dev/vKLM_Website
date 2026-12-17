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
  Object.assign(V.pageDict.nl, {
    nav: { home: 'Overzicht', agenda: 'Agenda', questions: 'Vragen', file: 'Trainingsdossier', badges: 'Badges' },
    mentor: 'Jouw mentor', noMentor: 'Nog geen mentor gekoppeld. Academy Management koppelt een instructeur na je aanmelding.', mentorText: 'Je vaste aanspreekpunt. Je mentor ziet je voortgang en de stof die je lastig vindt.',
    nextSessions: 'Komende sessies', noSessions: 'Geen sessies gepland. Zet je beschikbaarheid in de agenda.', openAgenda: 'Open agenda',
    myQuestions: 'Vragen aan je mentor', questionsText: '{open} open · {answered} beantwoord', openQuestions: 'Bekijk vragen',
    myFile: 'Trainingsdossier', fileText: '{n} lesverslagen en je oorkondes', openFile: 'Open dossier',
    programs: 'Opleidingen', programsText: 'Je begint met de Single Engine Rating. Daarna volgen de Multi Engine Rating en de type ratings. Academy Management kan een opleiding ook eerder voor je openzetten.',
    pst: { open: 'Aanmelden mogelijk', pending: 'Aanmelding in behandeling', active: 'Actief', completed: 'Afgerond', locked: 'Nog niet beschikbaar' },
    apply: 'Aanmelden', requires: 'Eerst: {r}', withdraw: 'Intrekken', applications: 'Mijn aanmeldingen',
    ast: { pending: 'In behandeling', approved: 'Goedgekeurd', rejected: 'Afgewezen', withdrawn: 'Ingetrokken' },
    welcomeTitle: 'Word piloot bij de vKLM Flight Academy', welcomeText: 'Je bent ingelogd, maar volgt nog geen opleiding. Meld je hieronder aan voor de Single Engine Rating op de DA40 NG: Academy Management bekijkt je aanmelding en koppelt een instructeur aan je.',
    howTitle: 'Zo werkt het', how: [['fa-file-signature', 'Aanmelden', 'Vertel kort wie je bent en wat je ervaring is.'], ['fa-user-check', 'Goedkeuring', 'Academy Management keurt goed en koppelt een mentor.'], ['fa-book-open', 'Theorie en oefenen', 'Interactieve lessen, oefensessies en een pre-quiz per cursus.'], ['fa-plane', 'Lessen in de sim', 'Plan sessies met je instructeur via de agenda.'], ['fa-file-signature', 'Examen en checkride', 'Theorie-examen (80%) en een checkride met een examinator.'], ['fa-award', 'Oorkonde', 'Getekend door de CEO en je examinator.']],
    team: 'Ons academy-team', teamText: 'Deze instructeurs en examinatoren begeleiden je door de opleiding.', teamGroups: { management: 'Academy Management', seniorInstructors: 'Senior Flight Instructors (examinatoren)', instructors: 'Flight Instructors' },
    active: 'actief', students: 'studenten', teamEmpty: 'Nog niemand in deze groep.',
    applyTitle: 'Aanmelden: {p}', applyIntro: 'Vul dit formulier eerlijk in. Er is geen goed of fout: we willen weten waar je staat, zodat je instructeur je goed kan begeleiden.',
    fMotivation: 'Waarom wil je deze opleiding volgen?', fExperience: 'Wat is je ervaring? (sims, vliegtuigen, eerdere opleidingen, echte vliegervaring)', fSims: 'Welke simulator(en) gebruik je?', fHours: 'Ongeveer hoeveel uur sim-ervaring heb je?',
    fAvailability: 'Wanneer ben je meestal beschikbaar?', fAvailabilityPh: 'Bijv. doordeweeks na 19:00, zaterdagochtend', fAgree: 'Ik ken de regels van de academy: ik bereid lessen voor, meld me op tijd af en ga respectvol om met instructeurs en medestudenten.',
    sendApplication: 'Aanmelding versturen', applied: 'Je aanmelding is verstuurd. Je krijgt bericht zodra Academy Management hem heeft bekeken.',
    practice: 'Oefenen', practiceText: 'Oefen onbeperkt met de vragenbank. Vragen die je fout hebt, komen vaker terug tot je ze beheerst.', mastery: 'Beheersing', seen: 'gezien', due: 'te herhalen',
    pmode: { smart: 'Slimme mix', new: 'Alleen nieuwe vragen', wrong: 'Mijn fouten', topic: 'Eén onderwerp' }, pcount: 'Aantal vragen', startPractice: 'Start oefensessie', ptopic: 'Onderwerp',
    practiceSessions: 'Eerdere oefensessies', practiceDone: 'Oefensessie afgerond', checkAnswer: 'Controleren', nextQ: 'Volgende vraag', finish: 'Afronden', stopPractice: 'Stoppen',
    explanation: 'Uitleg', masteryByTopic: 'Beheersing per onderwerp', practiceAgain: 'Nog een sessie',
    flagBtn: 'Lastig? Vraag je mentor', flagTitle: 'Lastige stof markeren', flagText: 'Je mentor ziet dit in het staff-dashboard en reageert. Je vindt het antwoord onder Vragen.', flagKind: 'Soort',
    fk: { difficult: 'Ik vind dit lastig', question: 'Ik heb een vraag', error: 'Ik denk dat hier een fout staat' }, flagPh: 'Wat snap je niet precies? Hoe specifieker, hoe beter je mentor kan helpen.', flagSent: 'Verstuurd naar je mentor',
    qTitle: 'Vragen aan je mentor', qText: 'Alles wat je in de lessen hebt gemarkeerd, met de antwoorden van je instructeurs.', qNone: 'Je hebt nog niets gemarkeerd. Gebruik de knop "Lastig? Vraag je mentor" in een les.',
    reply: 'Reageren', replyPh: 'Typ een reactie...', resolve: 'Opgelost', reopen: 'Heropenen', fst: { open: 'Open', resolved: 'Opgelost' }, inLesson: 'Naar de les',
    fileTitle: 'Trainingsdossier', fileIntro: 'Je lesverslagen met de beoordeling van je instructeurs, en je behaalde oorkondes.', records: 'Lesverslagen', noRecords: 'Nog geen lesverslagen.',
    certificates: 'Oorkondes', noCertificates: 'Nog geen oorkondes. Je krijgt een oorkonde na het theorie-examen én een geslaagde checkride.', viewCert: 'Bekijk oorkonde',
    comp: { APK: 'Toepassen van procedures', COM: 'Communicatie', FPA: 'Vliegbaanbeheer (automatisch)', FPM: 'Vliegbaanbeheer (handmatig)', LTW: 'Leiderschap en teamwork', PSD: 'Probleemoplossing en besluitvorming', SAW: 'Situational awareness', WLM: 'Werklastmanagement', KNO: 'Kennis' },
    grades: ['', 'Onvoldoende', 'Matig', 'Voldoende', 'Goed', 'Uitstekend'], rres: { satisfactory: 'Voldoende', 'needs-work': 'Extra aandacht nodig', unsatisfactory: 'Onvoldoende' },
    rtype: { lesson: 'Les', groundschool: 'Groundschool', briefing: 'Briefing', progress: 'Voortgangsgesprek', checkride: 'Checkride' }, nextSteps: 'Volgende stappen', exercises: 'Oefeningen',
    badgesTitle: 'Badges', badgesText: 'Je verdient een ster per onderdeel: theorie, pre-quiz, examen en checkride. Vier sterren is een gouden badge.', milestones: 'Mijlpalen',
    stage: { theory: 'Theorie', pre: 'Pre-quiz', exam: 'Examen', checkride: 'Checkride' },
    sp: { 'first-flight': ['Eerste vlucht', 'Je eerste les afgerond'], 'first-try': ['In één keer goed', 'Een pre-quiz in één keer gehaald'], perfect: ['Foutloos', '100% op een examen'], 'practice-10': ['Doorzetter', '10 oefensessies'], 'practice-500': ['Kenner', '500 oefenvragen goed'], 'wings-se': ['Single Engine Wings', 'Single Engine Rating afgerond'], 'wings-me': ['Multi Engine Wings', 'Multi Engine Rating afgerond'], 'type-rated': ['Type Rated', 'Eerste type rating-examen gehaald'], certified: ['Gecertificeerd', 'Je eerste oorkonde'] },
    newBadge: 'Nieuwe badge verdiend!', allBadges: 'Alle badges', earnedOn: 'Behaald op',
    certReady: 'Oorkonde behaald', keyFacts: 'Om te onthouden',
    lesson: { page: 'Pagina', of: 'van', resume: 'Je gaat verder op pagina {n}. Je voortgang wordt automatisch opgeslagen, dus je kunt altijd pauzeren.', studied: 'Bestudeerd', est: 'Studietijd ca.', min: 'min', hours: 'uur',
      startTest: 'Start de lestoets (10 vragen)', testTitle: 'Lestoets', testIntro: '10 willekeurige vragen uit de vragenbank van deze les. Je hebt minimaal {p}% nodig om de les af te ronden. Gezakt? Dan krijg je een nieuwe set vragen.',
      submitTest: 'Toets inleveren', passed: 'Les afgerond!', failed: 'Nog niet gehaald', failedText: 'Je had {s}%, minimaal {p}% is nodig. Lees de uitleg bij de fouten, herhaal de stof en probeer het opnieuw met een nieuwe set vragen.',
      retry: 'Nieuwe toets', reread: 'Terug naar de les', review: 'Nakijken', unanswered: 'Beantwoord eerst alle vragen ({n} open).', best: 'Beste score', pages: 'pagina\'s', example: 'Rekenvoorbeeld', summary: 'Samenvatting', figure: 'Figuur', continue: 'Verder', notStarted: 'Nog niet begonnen' },
    trackLocked: { se: 'Meld je aan voor de Single Engine Rating om te beginnen.', me: 'Beschikbaar na de Single Engine Rating, of als Academy Management deze opleiding voor je openzet.', tr: 'Beschikbaar na de Multi Engine Rating, of als Academy Management een type rating voor je openzet.' },
  });
  Object.assign(V.pageDict.en, {
    nav: { home: 'Overview', agenda: 'Agenda', questions: 'Questions', file: 'Training file', badges: 'Badges' },
    mentor: 'Your mentor', noMentor: 'No mentor linked yet. Academy Management links an instructor after your application.', mentorText: 'Your point of contact. Your mentor sees your progress and the material you find difficult.',
    nextSessions: 'Upcoming sessions', noSessions: 'No sessions planned. Add your availability in the agenda.', openAgenda: 'Open agenda',
    myQuestions: 'Questions to your mentor', questionsText: '{open} open · {answered} answered', openQuestions: 'View questions',
    myFile: 'Training file', fileText: '{n} training records and your certificates', openFile: 'Open file',
    programs: 'Programmes', programsText: 'You start with the Single Engine Rating. Then the Multi Engine Rating and the type ratings follow. Academy Management can also open a programme for you earlier.',
    pst: { open: 'Open for application', pending: 'Application in review', active: 'Active', completed: 'Completed', locked: 'Not available yet' },
    apply: 'Apply', requires: 'First: {r}', withdraw: 'Withdraw', applications: 'My applications',
    ast: { pending: 'In review', approved: 'Approved', rejected: 'Rejected', withdrawn: 'Withdrawn' },
    welcomeTitle: 'Become a pilot at the vKLM Flight Academy', welcomeText: 'You are logged in, but you are not following a programme yet. Apply below for the Single Engine Rating on the DA40 NG: Academy Management reviews your application and links an instructor to you.',
    howTitle: 'How it works', how: [['fa-file-signature', 'Apply', 'Tell us who you are and what your experience is.'], ['fa-user-check', 'Approval', 'Academy Management approves and links a mentor.'], ['fa-book-open', 'Theory and practice', 'Interactive lessons, practice sessions and a pre-quiz per course.'], ['fa-plane', 'Sim lessons', 'Plan sessions with your instructor in the agenda.'], ['fa-file-signature', 'Exam and checkride', 'Theory exam (80%) and a checkride with an examiner.'], ['fa-award', 'Certificate', 'Signed by the CEO and your examiner.']],
    team: 'Our academy team', teamText: 'These instructors and examiners guide you through your training.', teamGroups: { management: 'Academy Management', seniorInstructors: 'Senior Flight Instructors (examiners)', instructors: 'Flight Instructors' },
    active: 'active', students: 'students', teamEmpty: 'Nobody in this group yet.',
    applyTitle: 'Apply: {p}', applyIntro: 'Fill in this form honestly. There is no right or wrong: we want to know where you stand, so your instructor can guide you well.',
    fMotivation: 'Why do you want to follow this programme?', fExperience: 'What is your experience? (sims, aircraft, earlier training, real flying)', fSims: 'Which simulator(s) do you use?', fHours: 'About how many hours of sim experience do you have?',
    fAvailability: 'When are you usually available?', fAvailabilityPh: 'E.g. weekdays after 19:00, Saturday morning', fAgree: 'I know the academy rules: I prepare my lessons, cancel in time and treat instructors and fellow students with respect.',
    sendApplication: 'Send application', applied: 'Your application has been sent. You will hear from us once Academy Management has reviewed it.',
    practice: 'Practice', practiceText: 'Practise as much as you like with the question bank. Questions you get wrong come back more often until you master them.', mastery: 'Mastery', seen: 'seen', due: 'to review',
    pmode: { smart: 'Smart mix', new: 'New questions only', wrong: 'My mistakes', topic: 'One subject' }, pcount: 'Number of questions', startPractice: 'Start practice session', ptopic: 'Subject',
    practiceSessions: 'Earlier practice sessions', practiceDone: 'Practice session finished', checkAnswer: 'Check', nextQ: 'Next question', finish: 'Finish', stopPractice: 'Stop',
    explanation: 'Explanation', masteryByTopic: 'Mastery per subject', practiceAgain: 'Another session',
    flagBtn: 'Difficult? Ask your mentor', flagTitle: 'Flag difficult material', flagText: 'Your mentor sees this in the staff dashboard and replies. You find the answer under Questions.', flagKind: 'Type',
    fk: { difficult: 'I find this difficult', question: 'I have a question', error: 'I think there is a mistake here' }, flagPh: 'What exactly do you not understand? The more specific, the better your mentor can help.', flagSent: 'Sent to your mentor',
    qTitle: 'Questions to your mentor', qText: 'Everything you flagged in the lessons, with the answers of your instructors.', qNone: 'You have not flagged anything yet. Use the button "Difficult? Ask your mentor" in a lesson.',
    reply: 'Reply', replyPh: 'Type a reply...', resolve: 'Resolved', reopen: 'Reopen', fst: { open: 'Open', resolved: 'Resolved' }, inLesson: 'Go to the lesson',
    fileTitle: 'Training file', fileIntro: 'Your training records with the assessment of your instructors, and your certificates.', records: 'Training records', noRecords: 'No training records yet.',
    certificates: 'Certificates', noCertificates: 'No certificates yet. You receive a certificate after the theory exam and a passed checkride.', viewCert: 'View certificate',
    comp: { APK: 'Application of procedures', COM: 'Communication', FPA: 'Flight path management (automation)', FPM: 'Flight path management (manual)', LTW: 'Leadership and teamwork', PSD: 'Problem solving and decision making', SAW: 'Situational awareness', WLM: 'Workload management', KNO: 'Knowledge' },
    grades: ['', 'Unsatisfactory', 'Marginal', 'Satisfactory', 'Good', 'Excellent'], rres: { satisfactory: 'Satisfactory', 'needs-work': 'Needs extra attention', unsatisfactory: 'Unsatisfactory' },
    rtype: { lesson: 'Lesson', groundschool: 'Groundschool', briefing: 'Briefing', progress: 'Progress meeting', checkride: 'Checkride' }, nextSteps: 'Next steps', exercises: 'Exercises',
    badgesTitle: 'Badges', badgesText: 'You earn a star per part: theory, pre-quiz, exam and checkride. Four stars make a golden badge.', milestones: 'Milestones',
    stage: { theory: 'Theory', pre: 'Pre-quiz', exam: 'Exam', checkride: 'Checkride' },
    sp: { 'first-flight': ['First flight', 'Finished your first lesson'], 'first-try': ['First time right', 'Passed a pre-quiz at the first try'], perfect: ['Flawless', '100% on an exam'], 'practice-10': ['Persistent', '10 practice sessions'], 'practice-500': ['Expert', '500 practice questions right'], 'wings-se': ['Single Engine Wings', 'Single Engine Rating completed'], 'wings-me': ['Multi Engine Wings', 'Multi Engine Rating completed'], 'type-rated': ['Type Rated', 'First type rating exam passed'], certified: ['Certified', 'Your first certificate'] },
    newBadge: 'New badge earned!', allBadges: 'All badges', earnedOn: 'Earned on',
    certReady: 'Certificate earned', keyFacts: 'To remember',
    lesson: { page: 'Page', of: 'of', resume: 'You continue on page {n}. Your progress is saved automatically, so you can pause at any time.', studied: 'Studied', est: 'Study time approx.', min: 'min', hours: 'h',
      startTest: 'Start the lesson test (10 questions)', testTitle: 'Lesson test', testIntro: '10 random questions from the question bank of this lesson. You need at least {p}% to complete the lesson. Failed? Then you get a new set of questions.',
      submitTest: 'Submit test', passed: 'Lesson completed!', failed: 'Not passed yet', failedText: 'You scored {s}%, at least {p}% is needed. Read the explanations of your mistakes, review the material and try again with a new set of questions.',
      retry: 'New test', reread: 'Back to the lesson', review: 'Review', unanswered: 'Answer all questions first ({n} open).', best: 'Best score', pages: 'pages', example: 'Worked example', summary: 'Summary', figure: 'Figure', continue: 'Continue', notStarted: 'Not started' },
    trackLocked: { se: 'Apply for the Single Engine Rating to get started.', me: 'Available after the Single Engine Rating, or when Academy Management opens this programme for you.', tr: 'Available after the Multi Engine Rating, or when Academy Management opens a type rating for you.' },
  });
  const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => o[k]);
  const isStudent = () => V.me && ['se', 'me', 'tr'].some(r => V.me.roles.includes(r));
  const dur = mins => (mins >= 60 ? `${Math.floor(mins / 60)}${t('lesson.hours')} ${String(Math.round(mins % 60)).padStart(2, '0')}` : `${Math.round(mins)} ${t('lesson.min')}`);

  let state = { data: null, course: null, home: null };
  let cleanup = null; // runs when leaving a view (timers)

  // ------------------------------------------------------------ shared UI pieces
  const card = (inner, cls = '') => `<div class="bg-white rounded-[2rem] p-6 sm:p-8 shadow-card border border-slate-100 ${cls}">${inner}</div>`;
  const chip = (txt, cls = 'bg-klm-light text-[#00A1DE]') => `<span class="inline-flex items-center gap-1.5 ${cls} font-extrabold text-xs px-3 py-1 rounded-full">${txt}</span>`;
  const btn = (label, attrs = '', kind = 'primary') => {
    const k = { primary: 'bg-[#00A1DE] hover:bg-[#0082B4] text-white shadow-pill', light: 'bg-klm-light hover:bg-[#d4effa] text-[#0082B4]', ghost: 'bg-slate-100 hover:bg-slate-200 text-klm-navy', white: 'bg-white text-[#00A1DE] hover:bg-klm-navy hover:text-white shadow-lg' }[kind];
    return `<button ${/\btype=/.test(attrs) ? '' : 'type="button"'} ${attrs} class="inline-flex items-center justify-center gap-2 ${k} font-extrabold px-6 py-3 rounded-full transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">${label}</button>`;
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
    const h = location.hash.replace(/^#\/?/, '').split('/');
    try {
      if (h[0] === 'apply' && h[1]) return await viewApply(h[1]);
      if (!V.me.isStaff && !isStudent()) return await viewWelcome();
      if (h[0] === 'course' && h[1]) {
        if (h[2] === 'module' && h[3]) return await viewModule(h[1], h[3]);
        if (h[2] === 'prequiz') return await viewPreQuiz(h[1]);
        if (h[2] === 'exam') return await viewExam(h[1]);
        if (h[2] === 'practice') return await viewPractice(h[1]);
        return await viewCourse(h[1]);
      }
      if (h[0] === 'docs') return await viewDocs();
      if (h[0] === 'agenda') return await viewAgenda();
      if (h[0] === 'questions') return await viewQuestions();
      if (h[0] === 'file') return await viewFile();
      if (h[0] === 'badges') return await viewBadges();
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
      </div></div></div>`) + `<div id="team-board" class="mt-12"></div>`;
    V.loginNotice();
    loadTeam();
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
    const home = state.home = await V.api('/api/academy/home');
    html += subNav('home') + quickCards(home) + programmesSection(home, true) + badgeStrip(home.badges);
    for (const tk of ['se', 'me', 'tr']) {
      const list = d.courses.filter(c => c.track === tk);
      const hasRole = me.roles.includes(tk) || me.isStaff;
      const visible = list.filter(c => c.access);
      html += `<section class="mt-12">
        <div class="flex flex-wrap items-end justify-between gap-3 mb-5"><div>
          ${chip(`<i class="fa-solid ${tk === 'se' ? 'fa-plane' : tk === 'me' ? 'fa-plane-up' : 'fa-jet-fighter-up'}"></i> ${tk === 'tr' ? 'Airliners' : tk === 'se' ? 'DA40 NG' : 'DA42 NG'}`)}
          <h2 class="text-2xl sm:text-3xl font-black mt-2">${t('tracks.' + tk)}</h2><p class="text-slate-500 font-semibold">${t('trackText.' + tk)}</p></div></div>
        ${!hasRole ? `<div class="bg-white rounded-3xl p-6 border-2 border-dashed border-slate-200 text-slate-500 font-bold flex items-center gap-3"><i class="fa-solid fa-lock"></i>${t('trackLocked.' + tk)}</div>`
          : !visible.length ? `<div class="bg-white rounded-3xl p-6 border-2 border-dashed border-slate-200 text-slate-500 font-bold flex items-center gap-3"><i class="fa-solid fa-hourglass-half"></i>${t('noTypeRatings')}</div>`
          : `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${visible.map(courseCard).join('')}</div>`}
      </section>`;
    }
    const docCount = d.docs.filter(x => x.access).length;
    html += `<section class="mt-12"><a href="#/docs" class="block bg-white rounded-[2rem] p-6 sm:p-8 shadow-card hover:shadow-card-hover transition-all border-2 border-[#00A1DE]/20 group">
      <div class="flex items-center gap-5"><div class="w-14 h-14 rounded-2xl bg-[#00A1DE] text-white flex items-center justify-center text-2xl group-hover:scale-105 transition-transform"><i class="fa-solid fa-book-open"></i></div>
      <div class="flex-1"><h2 class="text-xl font-black">${t('docs')}</h2><p class="text-slate-500 font-semibold">${t('docsText')} (${docCount})</p></div>
      <span class="hidden sm:inline-flex items-center gap-2 text-[#00A1DE] font-extrabold">${t('openDocs')} <i class="fa-solid fa-arrow-right"></i></span></div></a></section>`;
    app.innerHTML = `<div class="fade-in">${html}<div id="team-board" class="mt-12"></div></div>`;
    loadTeam();
    celebrateBadges(home.badges);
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
    if (c.certificateNo) c.certificate = c.certificateNo;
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
            <div class="shrink-0">${ring(Array.isArray(c.modules) ? (c.modules.length ? Math.round(c.modules.filter(m => m.done).length / c.modules.length * 100) : 0) : (c.modules.total ? Math.round(c.modules.done / c.modules.total * 100) : 0), 110, 11, '#ffffff', '', true)}</div></div>`)}
          ${!c.access || V.me.isStaff ? `<div class="bg-klm-navy text-white rounded-2xl px-5 py-3 font-bold text-sm"><i class="fa-solid fa-user-shield mr-2 text-[#00A1DE]"></i>${t('previewNote')}</div>` : ''}
          ${card(`<div class="flex items-center justify-between mb-5"><h2 class="text-2xl font-black">${t('theory')}</h2>${nextMod ? btn(`<i class="fa-solid fa-play"></i>${c.modules.done ? t('continue') : t('start')}`, `data-go="#/course/${c.id}/module/${nextMod.id}"`) : ''}</div>
            <ol class="space-y-3">${c.modules.map((m, i) => `
              <li><a href="#/course/${c.id}/module/${m.id}" class="flex items-center gap-4 p-4 rounded-2xl border ${m.done ? 'border-emerald-200 bg-emerald-50/50' : 'border-slate-200 bg-klm-surface'} hover:border-[#00A1DE] hover:bg-white transition-all group">
                <span class="w-10 h-10 rounded-2xl ${m.done ? 'bg-emerald-500 text-white' : 'bg-white text-[#00A1DE] border border-slate-200'} flex items-center justify-center font-black shrink-0">${m.done ? '<i class="fa-solid fa-check"></i>' : i + 1}</span>
                <span class="flex-1 min-w-0"><span class="block font-black">${esc(m.title)}</span><span class="text-xs font-bold text-slate-500">${esc(c.topics[m.topic])} · ${t('lesson.est')} ${dur(m.minutes || 10)} · ${m.pages} ${t('lesson.pages')}</span>
                  ${!m.done && (m.pos.reached || m.pos.secs) ? `<span class="flex items-center gap-2 mt-1.5"><span class="flex-1 max-w-[14rem] h-1.5 bg-slate-200 rounded-full overflow-hidden"><span class="block h-full bg-[#00A1DE] rounded-full" style="width:${Math.round((m.pos.reached + 1) / m.pages * 100)}%"></span></span><span class="text-[11px] font-bold text-slate-500">${t('lesson.page')} ${m.pos.step + 1}/${m.pages} · ${t('lesson.studied')} ${dur(m.pos.secs / 60)}</span></span>` : ''}
                  ${m.test ? `<span class="block text-[11px] font-bold ${m.done ? 'text-emerald-700' : 'text-amber-700'} mt-1">${t('lesson.testTitle')}: ${t('lesson.best')} ${m.test.best}%</span>` : ''}</span>
                <span class="text-[#00A1DE] font-extrabold text-sm opacity-0 group-hover:opacity-100 transition-opacity">${m.done ? t('review') : t('open')} <i class="fa-solid fa-arrow-right"></i></span></a></li>`).join('')}</ol>`)}
        </div>
        <aside class="lg:col-span-4 space-y-6">
          ${c.certificate ? `<a href="/certificate?no=${encodeURIComponent(c.certificate)}" target="_blank" class="block bg-gradient-to-br from-[#FFC845] to-[#E09B00] text-klm-navy rounded-[2rem] p-6 shadow-card hover:shadow-card-hover"><div class="flex items-center gap-4"><i class="fa-solid fa-award text-4xl"></i><div><p class="font-black text-lg">${t('certReady')}</p><p class="text-sm font-bold">${esc(c.certificate)} · ${t('viewCert')} <i class="fa-solid fa-arrow-up-right-from-square"></i></p></div></div></a>` : ''}
          ${card(`<div class="flex items-center gap-3 mb-3"><div class="w-11 h-11 rounded-2xl bg-[#00A1DE] text-white flex items-center justify-center text-lg"><i class="fa-solid fa-dumbbell"></i></div><h2 class="text-xl font-black">${t('practice')}</h2></div>
            <p class="text-sm text-slate-600 font-semibold mb-4">${t('practiceText')}</p><div id="practice-mini" class="mb-4"></div>
            ${btn(`<i class="fa-solid fa-play"></i>${t('startPractice')}`, `data-go="#/course/${c.id}/practice"`)}`, 'border-2 !border-[#00A1DE]/25')}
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
    V.api(`/api/courses/${c.id}/practice`).then(pm => {
      const el = document.getElementById('practice-mini'); if (!el) return;
      el.innerHTML = `<div class="flex items-center gap-4">${ring(pm.pct, 74, 8, '#00A1DE', '')}<div class="text-sm font-bold text-slate-600"><p class="font-black text-klm-navy">${t('mastery')}</p><p>${pm.mastered}/${pm.total} · ${pm.seen} ${t('seen')}</p>${pm.due ? `<p class="text-amber-700">${pm.due} ${t('due')}</p>` : ''}</div></div>`;
    }).catch(() => {});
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
    const m = await V.api(`/api/courses/${cid}/modules/${mid}`);
    let step = Math.min(m.pos.step || 0, m.steps.length - 1);
    let reached = m.pos.reached || 0, studied = m.pos.secs || 0;
    const resumed = step > 0;
    const solved = {}; // per step: interactive blocks done
    // pages before the furthest page reached count as done (their checks were answered before)
    for (let i = 0; i < reached; i++) solved[i] = new Set(m.steps[i].blocks.map((b, bi) => `${i}-${bi}`));
    // study time: count seconds while the page is visible and the student was active in the last 2 minutes
    let lastActive = Date.now(), pending = 0;
    const activity = () => { lastActive = Date.now(); };
    ['mousemove', 'keydown', 'scroll', 'touchstart', 'click'].forEach(ev => window.addEventListener(ev, activity, { passive: true }));
    const tick = setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - lastActive < 120e3) { pending++; studied++; } }, 1000);
    const save = () => { const secs = Math.min(pending, 120); pending -= secs; return V.api(`/api/courses/${c.id}/modules/${m.id}/position`, { body: { step, secs } }).catch(() => {}); };
    const beat = setInterval(save, 60e3);
    const onHide = () => { if (document.visibilityState === 'hidden') save(); };
    document.addEventListener('visibilitychange', onHide);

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
        case 'chart': return chartSvg(b);
        case 'h': return `<h3 class="text-xl font-black text-klm-navy pt-2">${b.html}</h3>`;
        case 'fig': return `<figure class="bg-white rounded-3xl border border-slate-200 overflow-hidden"><div class="p-3 sm:p-5 bg-gradient-to-b from-klm-surface to-white flex justify-center">${b.svg}</div>${b.caption ? `<figcaption class="px-5 py-3 text-sm font-semibold text-slate-600 border-t border-slate-100"><b class="text-[#0082B4] mr-1">${t('lesson.figure')}.</b>${b.caption}</figcaption>` : ''}</figure>`;
        case 'example': return `<div class="rounded-3xl border-2 border-emerald-300 overflow-hidden"><p class="bg-emerald-50 text-emerald-900 font-black px-5 py-3"><i class="fa-solid fa-calculator mr-2"></i>${t('lesson.example')}${b.title ? ': ' + b.title : ''}</p><div class="px-5 py-4 space-y-3">${b.intro ? `<p class="font-semibold text-slate-700">${b.intro}</p>` : ''}<ol class="space-y-2">${b.steps.map((x, i) => `<li class="flex gap-3"><span class="w-7 h-7 rounded-lg bg-emerald-500 text-white text-sm font-black flex items-center justify-center shrink-0">${i + 1}</span><span class="font-semibold text-slate-700 pt-0.5">${x}</span></li>`).join('')}</ol>${b.result ? `<p class="font-black text-emerald-800 bg-emerald-50 rounded-xl px-4 py-2.5"><i class="fa-solid fa-equals mr-2"></i>${b.result}</p>` : ''}</div></div>`;
        case 'summary': return `<div class="rounded-3xl bg-klm-navy text-white p-6"><p class="font-black text-[#00A1DE] uppercase tracking-wider text-sm mb-3"><i class="fa-solid fa-list-check mr-2"></i>${t('lesson.summary')}</p><ul class="space-y-2">${b.items.map(i => `<li class="flex gap-3"><i class="fa-solid fa-check text-[#00A1DE] mt-1"></i><span class="font-semibold leading-relaxed">${i}</span></li>`).join('')}</ul></div>`;
        case 'facts': return `<div class="rounded-3xl overflow-hidden border-2 border-klm-navy">${b.title ? `<p class="bg-klm-navy text-white font-black px-5 py-2.5 text-sm uppercase tracking-wider"><i class="fa-solid fa-thumbtack mr-2 text-[#00A1DE]"></i>${b.title}</p>` : ''}<dl class="grid sm:grid-cols-2">${b.rows.map(([k, v]) => `<div class="flex justify-between gap-4 px-5 py-2.5 border-t border-slate-100 sm:odd:border-r"><dt class="font-bold text-slate-600 text-sm">${k}</dt><dd class="font-black text-klm-navy text-sm text-right tabular-nums">${v}</dd></div>`).join('')}</dl></div>`;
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
            <div class="flex flex-wrap items-center justify-between gap-3 mb-3">${chip(`${esc(c.topics[m.topic])}`, 'bg-white/20 text-white')}<span class="text-sm font-extrabold text-white/90"><i class="fa-regular fa-clock mr-1"></i>${t('lesson.studied')} <span data-studied>${dur(studied / 60)}</span> / ${t('lesson.est')} ${dur(m.minutes)} · ${t('lesson.page')} ${step + 1} ${t('lesson.of')} ${m.steps.length}</span></div>
            <h1 class="text-2xl sm:text-3xl font-black">${esc(m.title)}</h1>
            <div class="mt-4 h-2 bg-white/25 rounded-full overflow-hidden"><div class="h-full bg-white rounded-full transition-all" style="width:${pct}%"></div></div>
          </div>
          <div class="px-6 sm:px-10 py-8 space-y-6">
            ${resumed && step === Math.min(m.pos.step, m.steps.length - 1) && !render.shown ? `<p class="text-sm font-bold text-[#0082B4] bg-klm-light rounded-2xl px-4 py-3"><i class="fa-solid fa-bookmark mr-2"></i>${fmt(t('lesson.resume'), { n: step + 1 })}</p>` : ''}
            <div class="flex flex-wrap items-start justify-between gap-3">${s.title ? `<h2 class="text-2xl font-black text-klm-navy">${s.title}</h2>` : '<span></span>'}
              ${c.access && !V.me.isStaff ? `<button type="button" data-flagstep class="inline-flex items-center gap-2 text-xs font-extrabold text-amber-700 bg-amber-50 hover:bg-amber-100 px-3 py-2 rounded-full cursor-pointer"><i class="fa-solid fa-flag"></i>${t('flagBtn')}</button>` : ''}</div>
            ${s.blocks.map((b, bi) => blockHtml(b, step, bi)).join('')}
          </div>
          <div class="px-6 sm:px-10 py-5 bg-klm-surface border-t border-slate-100 flex items-center justify-between gap-3">
            ${btn(`<i class="fa-solid fa-arrow-left"></i>${t('previous')}`, `data-prev ${step === 0 ? 'disabled' : ''}`, 'ghost')}
            <div class="hidden md:flex flex-wrap justify-center gap-1.5 max-w-md">${m.steps.map((x, i) => `<button type="button" ${i <= reached ? `data-jump="${i}"` : 'disabled'} title="${esc(x.title || '')}" class="w-2.5 h-2.5 rounded-full ${i === step ? 'bg-[#00A1DE] ring-2 ring-[#00A1DE]/30' : i <= reached ? 'bg-[#00A1DE]/40 cursor-pointer' : 'bg-slate-200'}"></button>`).join('')}</div>
            ${last ? btn(`<i class="fa-solid fa-clipboard-check"></i>${m.done ? t('lesson.retry') : t('lesson.startTest')}`, 'data-finish') : btn(`${t('next')}<i class="fa-solid fa-arrow-right"></i>`, 'data-next')}
          </div></div></div>`;
      render.shown = true;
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
      if (e.target.closest('[data-flagstep]')) return flagStep(c, m, step);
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
      if (e.target.closest('[data-prev]')) { step = Math.max(0, step - 1); save(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      const jump = e.target.closest('[data-jump]'); if (jump) { step = Number(jump.dataset.jump); save(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      if (e.target.closest('[data-next]') || e.target.closest('[data-finish]')) {
        if (!stepDone(step)) { V.toast(m.steps[step].blocks.some(b => b.t === 'order') ? t('orderFirst') : t('answerFirst'), 'warn'); return; }
        if (e.target.closest('[data-next]')) { step++; reached = Math.max(reached, step); save(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        reached = Math.max(reached, step); await save();
        stopTimers();
        return lessonTest(c, m, idx);
      }
    };
    app.onkeydown = e => { const f = e.target.closest('[data-flip]'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); f.classList.toggle('flipped'); } };
    const timeEl = setInterval(() => { const el = app.querySelector('[data-studied]'); if (el) el.textContent = dur(studied / 60); }, 15e3);
    function stopTimers() { clearInterval(tick); clearInterval(beat); clearInterval(timeEl); document.removeEventListener('visibilitychange', onHide); ['mousemove', 'keydown', 'scroll', 'touchstart', 'click'].forEach(ev => window.removeEventListener(ev, activity)); }
    cleanup = () => { save(); stopTimers(); app.onclick = goHandler; app.onkeydown = null; };
    render();
  }

  // ------------------------------------------------------------ lesson test: 10 random questions, 70% to complete the lesson
  async function lessonTest(c, m, idx) {
    let test;
    try { test = await V.api(`/api/courses/${c.id}/modules/${m.id}/test/start`, { method: 'POST', body: {} }); }
    catch (e) { V.toast(e.message, 'error'); return; }
    const answers = {};
    let i = 0;
    const render = () => {
      const q = test.questions[i], open = test.questions.filter(x => !answers[x.id]).length;
      app.innerHTML = `<div class="max-w-3xl mx-auto fade-in">${breadcrumb([[t('heroTitle'), '#/'], [c.title, `#/course/${c.id}`], [m.title, `#/course/${c.id}/module/${m.id}`], [t('lesson.testTitle')]])}
        <div class="bg-white rounded-[2rem] shadow-card border border-slate-100 overflow-hidden">
          <div class="bg-gradient-to-br from-klm-navy to-[#13315C] text-white px-6 sm:px-10 py-6"><p class="text-xs font-extrabold uppercase tracking-wider text-[#00A1DE] mb-1"><i class="fa-solid fa-clipboard-check mr-1"></i>${t('lesson.testTitle')}</p><h1 class="text-2xl font-black">${esc(m.title)}</h1>
            ${i === 0 && !Object.keys(answers).length ? `<p class="text-sm font-semibold text-white/80 mt-2">${fmt(t('lesson.testIntro'), { p: test.passMark })}</p>` : ''}
            <div class="flex gap-1.5 mt-4">${test.questions.map((x, k) => `<button type="button" data-tq="${k}" class="flex-1 h-2.5 rounded-full cursor-pointer ${k === i ? 'bg-white' : answers[x.id] ? 'bg-[#00A1DE]' : 'bg-white/25'}" aria-label="${k + 1}"></button>`).join('')}</div></div>
          <div class="px-6 sm:px-10 py-8">${questionHtml(q, i, test.questions.length, answers[q.id])}</div>
          <div class="px-6 sm:px-10 py-5 bg-klm-surface border-t border-slate-100 flex items-center justify-between gap-3">
            ${btn(`<i class="fa-solid fa-arrow-left"></i>${t('previous')}`, `data-tprev ${i === 0 ? 'disabled' : ''}`, 'ghost')}
            ${i < test.questions.length - 1 ? btn(`${t('next')}<i class="fa-solid fa-arrow-right"></i>`, 'data-tnext') : btn(`<i class="fa-solid fa-paper-plane"></i>${t('lesson.submitTest')}`, `data-tsubmit`, open ? 'ghost' : 'primary')}
          </div></div></div>`;
    };
    const result = r => {
      const nxt = c.modules[idx + 1];
      app.innerHTML = `<div class="fade-in max-w-4xl mx-auto space-y-6">${breadcrumb([[t('heroTitle'), '#/'], [c.title, `#/course/${c.id}`], [m.title]])}
        ${card(`<div class="flex flex-col sm:flex-row items-center gap-8">${ring(r.score, 140, 13, r.passed ? '#10b981' : '#ef4444', t('score'))}
          <div class="flex-1 space-y-3 text-center sm:text-left"><h1 class="text-3xl font-black">${r.passed ? `<i class="fa-solid fa-circle-check text-emerald-500 mr-2"></i>${t('lesson.passed')}` : t('lesson.failed')}</h1>
            <p class="font-bold text-slate-500">${r.correct}/${r.total} · ${r.passed ? esc(m.title) : fmt(t('lesson.failedText'), { s: r.score, p: r.passMark })}</p>
            <div class="flex flex-wrap justify-center sm:justify-start gap-3">${r.passed
              ? `${btn(`<i class="fa-solid fa-arrow-left"></i>${t('backToCourse')}`, `data-go="#/course/${c.id}"`, 'ghost')}${nxt ? btn(`${t('nextModule')}<i class="fa-solid fa-arrow-right"></i>`, `data-go="#/course/${c.id}/module/${nxt.id}"`) : btn(`<i class="fa-solid fa-list-check"></i>${t('startPre')}`, `data-go="#/course/${c.id}/prequiz"`)}`
              : `${btn(`<i class="fa-solid fa-book-open"></i>${t('lesson.reread')}`, `data-go="#/course/${c.id}/module/${m.id}"`, 'ghost')}${btn(`<i class="fa-solid fa-rotate-right"></i>${t('lesson.retry')}`, 'data-retest')}`}</div></div></div>`)}
        ${card(`<h2 class="text-xl font-black mb-5">${t('lesson.review')}</h2><div class="space-y-3">${r.detail.map((d, k) => `<div class="border-2 ${d.ok ? 'border-emerald-200 bg-emerald-50/40' : 'border-red-200 bg-red-50/40'} rounded-2xl p-4"><p class="font-black mb-2"><i class="fa-solid ${d.ok ? 'fa-circle-check text-emerald-500' : 'fa-circle-xmark text-red-500'} mr-2"></i>${k + 1}. ${esc(d.q)}</p>${!d.ok ? `<p class="text-sm font-semibold text-red-800">${t('yourAnswer')}: ${esc(d.given || '-')}</p>` : ''}<p class="text-sm font-bold text-emerald-800">${t('correctAnswer')}: ${esc(d.correct)}</p>${d.explain ? `<p class="text-sm font-semibold text-slate-600 mt-2">${esc(d.explain)}</p>` : ''}</div>`).join('')}</div>`)}</div>`;
      state.course = null; // reload course progress next time
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    app.onclick = async e => {
      const a = e.target.closest('[data-ans]'); if (a) { answers[test.questions[i].id] = a.dataset.ans; render(); return; }
      const j = e.target.closest('[data-tq]'); if (j) { i = Number(j.dataset.tq); render(); return; }
      if (e.target.closest('[data-tprev]')) { i = Math.max(0, i - 1); render(); return; }
      if (e.target.closest('[data-tnext]')) { i++; render(); return; }
      if (e.target.closest('[data-retest]')) return lessonTest(c, m, idx);
      if (e.target.closest('[data-tsubmit]')) {
        const open = test.questions.filter(x => !answers[x.id]).length;
        if (open) { V.toast(fmt(t('lesson.unanswered'), { n: open }), 'warn'); i = test.questions.findIndex(x => !answers[x.id]); render(); return; }
        try { result(await V.api(`/api/courses/${c.id}/modules/${m.id}/test/submit`, { body: { testId: test.testId, answers } })); }
        catch (err) { V.toast(err.message, 'error'); }
        return;
      }
      goHandler(e);
    };
    cleanup = () => { app.onclick = goHandler; };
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

  // ================================================================ navigation inside the learning environment
  function subNav(active) {
    const items = [['home', '#/', 'fa-house'], ['agenda', '#/agenda', 'fa-calendar-days'], ['questions', '#/questions', 'fa-comments'], ['file', '#/file', 'fa-folder-open'], ['badges', '#/badges', 'fa-medal']];
    return `<nav class="mt-6 flex flex-wrap gap-2">${items.map(([k, href, ic]) => `<a href="${href}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-extrabold text-sm transition-all ${active === k ? 'bg-[#00A1DE] text-white shadow-pill' : 'bg-white text-klm-navy hover:bg-klm-light shadow-card border border-slate-100'}"><i class="fa-solid ${ic}"></i>${t('nav.' + k)}</a>`).join('')}</nav>`;
  }
  const pageHead = (title, text, icon) => `<div class="flex items-center gap-4 mt-8 mb-6"><div class="w-14 h-14 rounded-2xl bg-[#00A1DE] text-white flex items-center justify-center text-2xl shadow-pill"><i class="fa-solid ${icon}"></i></div><div><h1 class="text-3xl font-black">${title}</h1>${text ? `<p class="text-slate-500 font-semibold">${text}</p>` : ''}</div></div>`;

  function quickCards(home) {
    const m = home.mentor;
    const tile = (icon, title, body, href, label) => `<a href="${href}" class="bg-white rounded-[2rem] p-6 shadow-card hover:shadow-card-hover transition-all border border-slate-100 flex flex-col justify-between gap-4 group">
      <div><div class="flex items-center gap-3 mb-3"><div class="w-10 h-10 rounded-2xl bg-klm-light text-[#00A1DE] flex items-center justify-center"><i class="fa-solid ${icon}"></i></div><h2 class="font-black text-lg">${title}</h2></div>${body}</div>
      <span class="text-sm font-extrabold text-[#00A1DE]">${label} <i class="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i></span></a>`;
    const sess = home.sessions.slice(0, 3).map(x => `<li class="flex items-center gap-2 text-sm font-bold"><span class="w-2 h-2 rounded-full ${x.status === 'confirmed' ? 'bg-emerald-500' : 'bg-amber-400'}"></span>${V.fmtWeekday(x.start)} ${V.fmtTime(x.start)} · ${esc(x.staffId === V.me.id ? x.studentName : x.staffName)}</li>`).join('');
    return `<section class="mt-8 grid md:grid-cols-2 xl:grid-cols-4 gap-5">
      <div class="bg-klm-navy text-white rounded-[2rem] p-6 shadow-card flex flex-col gap-4"><p class="text-xs font-extrabold uppercase tracking-wider text-[#00A1DE]">${t('mentor')}</p>
        ${m ? `<div class="flex items-center gap-3">${V.avatar(m, 'w-14 h-14 ring-4 ring-white/15')}<div><p class="font-black text-lg leading-tight">${esc(m.displayName)}</p><p class="text-xs font-bold text-white/70">${esc(m.title || '')}</p></div></div><p class="text-xs font-semibold text-white/75">${t('mentorText')}</p>` : `<p class="text-sm font-semibold text-white/80">${t('noMentor')}</p>`}</div>
      ${tile('fa-calendar-days', t('nextSessions'), sess ? `<ul class="space-y-1.5">${sess}</ul>` : `<p class="text-sm font-semibold text-slate-500">${t('noSessions')}</p>`, '#/agenda', t('openAgenda'))}
      ${tile('fa-comments', t('myQuestions'), `<p class="text-3xl font-black text-[#00A1DE]">${home.flags.open}</p><p class="text-sm font-semibold text-slate-500">${fmt(t('questionsText'), home.flags)}</p>`, '#/questions', t('openQuestions'))}
      ${tile('fa-folder-open', t('myFile'), `<p class="text-3xl font-black text-[#00A1DE]">${home.records}</p><p class="text-sm font-semibold text-slate-500">${fmt(t('fileText'), { n: home.records })}</p>`, '#/file', t('openFile'))}
    </section>`;
  }

  // ================================================================ programmes and applications
  function programmesSection(home, onlyRelevant) {
    const ic = { se: 'fa-plane', me: 'fa-plane-up', tr: 'fa-jet-fighter-up' };
    const stCls = { open: 'bg-emerald-100 text-emerald-800', pending: 'bg-amber-100 text-amber-800', active: 'bg-[#00A1DE] text-white', completed: 'bg-emerald-500 text-white', locked: 'bg-slate-100 text-slate-500' };
    let list = home.programs;
    if (onlyRelevant) list = list.filter(p => p.status === 'open' || p.status === 'pending');
    if (!list.length) return '';
    const cardP = p => `<div class="bg-white rounded-[2rem] p-6 shadow-card border ${p.status === 'open' ? 'border-emerald-200' : 'border-slate-100'} flex flex-col justify-between gap-4 ${p.status === 'locked' ? 'opacity-70' : ''}">
      <div><div class="flex items-center justify-between gap-3 mb-4"><div class="w-12 h-12 rounded-2xl ${p.status === 'locked' ? 'bg-slate-200 text-slate-500' : 'bg-[#00A1DE] text-white'} flex items-center justify-center text-xl"><i class="fa-solid ${ic[p.track]}"></i></div>${chip(t('pst.' + p.status), stCls[p.status])}</div>
        <h3 class="text-lg font-black">${esc(p.title)}</h3><p class="text-xs font-bold text-slate-500">${esc(p.aircraft)}</p>
        ${p.status === 'locked' && p.requires ? `<p class="text-xs font-bold text-slate-500 mt-3"><i class="fa-solid fa-lock mr-1"></i>${fmt(t('requires'), { r: esc(p.requires) })}</p>` : ''}</div>
      ${p.status === 'open' ? btn(`<i class="fa-solid fa-file-signature"></i>${t('apply')}`, `data-go="#/apply/${p.id}"`) : p.status === 'pending' ? btn(`<i class="fa-solid fa-rotate-left"></i>${t('withdraw')}`, `data-withdraw="${p.application}"`, 'ghost') : ''}</div>`;
    return `<section class="mt-12"><div class="mb-5"><h2 class="text-2xl sm:text-3xl font-black">${t('programs')}</h2><p class="text-slate-500 font-semibold max-w-3xl">${t('programsText')}</p></div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">${list.map(cardP).join('')}</div></section>`;
  }
  document.addEventListener('click', async e => {
    const w = e.target.closest('[data-withdraw]'); if (!w) return;
    if (!(await V.dialog({ title: t('withdraw'), body: '', confirm: t('withdraw'), danger: true }))) return;
    try { await V.api(`/api/enroll/${w.dataset.withdraw}/withdraw`, { method: 'POST', body: {} }); route(); } catch (err) { V.toast(err.message, 'error'); }
  });

  async function viewWelcome() {
    const home = state.home = await V.api('/api/academy/home');
    const apps = home.applications;
    app.innerHTML = `<div class="fade-in">${hero(`<div class="flex flex-col md:flex-row md:items-center gap-6 justify-between"><div class="space-y-4 max-w-3xl">
        <div class="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-extrabold"><i class="fa-solid fa-graduation-cap"></i> vKLM Flight Academy</div>
        <h1 class="text-3xl sm:text-5xl font-black leading-tight">${t('welcomeTitle')}</h1><p class="text-lg text-white/95 font-medium leading-relaxed">${t('welcomeText')}</p></div>
        <div class="flex items-center gap-3 bg-white/15 rounded-3xl p-4">${V.avatar(V.me, 'w-14 h-14')}<span class="font-black">${esc(V.me.displayName)}</span></div></div>`)}
      ${V.me.needs2fa ? `<p class="mt-6 text-sm font-bold text-amber-800 bg-amber-50 rounded-2xl px-4 py-3"><i class="fa-solid fa-shield-halved mr-1"></i>${V.lang === 'nl' ? 'Je hebt een staff-rol, maar staff-rechten werken pas met twee-factor-authenticatie (2FA) op je Discord-account. Zet 2FA aan en log opnieuw in.' : 'You have a staff role, but staff rights only work with two-factor authentication (2FA) on your Discord account. Turn on 2FA and log in again.'}</p>` : ''}
      ${apps.length ? `<section class="mt-8">${card(`<h2 class="text-xl font-black mb-4">${t('applications')}</h2><ul class="space-y-2">${apps.map(a => `<li class="flex flex-wrap items-center justify-between gap-3 bg-klm-surface rounded-2xl px-4 py-3"><span class="font-extrabold">${esc(a.programTitle)} <span class="text-xs font-bold text-slate-400 ml-1">${V.fmtDate(a.ts)}</span></span><span class="flex items-center gap-2">${a.reason ? `<span class="text-xs font-semibold text-slate-500">${esc(a.reason)}</span>` : ''}${chip(t('ast.' + a.status), { pending: 'bg-amber-100 text-amber-800', approved: 'bg-emerald-100 text-emerald-800', rejected: 'bg-red-100 text-red-700', withdrawn: 'bg-slate-100 text-slate-500' }[a.status])}</span></li>`).join('')}</ul>`)}</section>` : ''}
      ${programmesSection(home, false)}
      <section class="mt-12">${card(`<h2 class="text-2xl font-black mb-6">${t('howTitle')}</h2><ol class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${t('how').map(([ic, h, x], i) => `<li class="flex gap-4 bg-klm-surface rounded-3xl p-5"><span class="w-11 h-11 rounded-2xl bg-[#00A1DE] text-white flex items-center justify-center shrink-0 font-black">${i + 1}</span><div><p class="font-black"><i class="fa-solid ${ic} text-[#00A1DE] mr-1"></i>${h}</p><p class="text-sm font-semibold text-slate-600">${x}</p></div></li>`).join('')}</ol>`)}</section>
      <div id="team-board" class="mt-12"></div></div>`;
    loadTeam();
  }

  async function viewApply(pid) {
    const home = state.home = await V.api('/api/academy/home');
    const p = home.programs.find(x => x.id === pid);
    if (!p) throw new Error('Unknown programme');
    if (p.status !== 'open') { location.hash = '#/'; return; }
    const inp = 'w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-[#00A1DE] outline-none font-semibold';
    const sims = ['MSFS 2020', 'MSFS 2024', 'X-Plane 12', 'Prepar3D', V.lang === 'nl' ? 'Anders' : 'Other'];
    app.innerHTML = `<div class="fade-in max-w-3xl mx-auto">${breadcrumb([[t('heroTitle'), '#/'], [fmt(t('applyTitle'), { p: p.title })]])}
      ${card(`<h1 class="text-3xl font-black mb-2">${fmt(t('applyTitle'), { p: esc(p.title) })}</h1><p class="text-slate-600 font-semibold mb-6">${t('applyIntro')}</p>
      <form id="apply" class="space-y-5">
        <label class="block"><span class="font-extrabold">${t('fMotivation')}</span><textarea name="motivation" required minlength="20" rows="4" class="${inp} mt-2"></textarea></label>
        <label class="block"><span class="font-extrabold">${t('fExperience')}</span><textarea name="experience" rows="4" class="${inp} mt-2"></textarea></label>
        <fieldset><legend class="font-extrabold mb-2">${t('fSims')}</legend><div class="flex flex-wrap gap-2">${sims.map(x => `<label class="inline-flex items-center gap-2 bg-klm-surface rounded-full px-4 py-2 font-bold text-sm cursor-pointer"><input type="checkbox" name="sims" value="${x}" class="accent-[#00A1DE]">${x}</label>`).join('')}</div></fieldset>
        <div class="grid sm:grid-cols-2 gap-4"><label class="block"><span class="font-extrabold">${t('fHours')}</span><input name="hours" type="number" min="0" max="100000" class="${inp} mt-2"></label>
          <label class="block"><span class="font-extrabold">${t('fAvailability')}</span><input name="availability" class="${inp} mt-2" placeholder="${t('fAvailabilityPh')}"></label></div>
        <label class="flex items-start gap-3 bg-klm-light/60 rounded-2xl p-4 cursor-pointer"><input type="checkbox" name="agree" required class="w-5 h-5 mt-0.5 accent-[#00A1DE]"><span class="font-bold text-sm">${t('fAgree')}</span></label>
        <div class="flex justify-end gap-3">${btn(t('cancel'), 'data-go="#/"', 'ghost')}${btn(`<i class="fa-solid fa-paper-plane"></i>${t('sendApplication')}`, 'type="submit"')}</div>
      </form>`)}</div>`;
    document.getElementById('apply').onsubmit = async e => {
      e.preventDefault();
      const f = new FormData(e.target);
      try {
        await V.api('/api/enroll', { body: { program: p.id, motivation: f.get('motivation'), experience: f.get('experience'), sims: f.getAll('sims'), hours: f.get('hours'), availability: f.get('availability'), agree: !!f.get('agree'), timezone: Intl.DateTimeFormat().resolvedOptions().timeZone } });
        await V.dialog({ title: `<i class="fa-solid fa-circle-check text-emerald-500 mr-2"></i>${t('apply')}`, body: t('applied'), confirm: 'OK', cancel: false });
        location.hash = '#/';
      } catch (err) { V.toast(err.message, 'error'); }
    };
  }

  // ================================================================ team board
  async function loadTeam() {
    const el = document.getElementById('team-board'); if (!el) return;
    try {
      const d = await V.api('/api/public/team');
      const person = m => `<li class="flex items-center gap-3 bg-white rounded-2xl p-3 border border-slate-100"><div class="relative">${V.avatar({ avatar: m.avatar, displayName: m.name }, 'w-11 h-11')}${m.active ? '<span class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white"></span>' : ''}</div><div class="min-w-0"><p class="font-black truncate">${esc(m.name)}</p><p class="text-xs font-bold text-slate-500">${m.active ? `<span class="text-emerald-700">${t('active')}</span> · ` : ''}${m.students} ${t('students')}</p></div></li>`;
      const group = (k, icon, cls) => `<div class="bg-klm-surface rounded-[2rem] p-5"><h3 class="font-black mb-3 flex items-center gap-2"><span class="w-8 h-8 rounded-xl ${cls} text-white flex items-center justify-center text-sm"><i class="fa-solid ${icon}"></i></span>${t('teamGroups.' + k)} <span class="text-slate-400 text-sm">(${d[k].length})</span></h3>${d[k].length ? `<ul class="space-y-2">${d[k].map(person).join('')}</ul>` : `<p class="text-sm font-bold text-slate-400">${t('teamEmpty')}</p>`}</div>`;
      el.innerHTML = card(`<div class="flex flex-wrap items-end justify-between gap-3 mb-6"><div><h2 class="text-2xl sm:text-3xl font-black">${t('team')}</h2><p class="text-slate-500 font-semibold">${t('teamText')}</p></div></div>
        <div class="grid md:grid-cols-3 gap-5">${group('management', 'fa-chalkboard-user', 'bg-[#0082B4]')}${group('seniorInstructors', 'fa-user-tie', 'bg-violet-600')}${group('instructors', 'fa-person-chalkboard', 'bg-emerald-600')}</div>`);
    } catch (e) { el.innerHTML = ''; }
  }

  // ================================================================ badges
  function badgeStrip(b) {
    const earned = b.courses.filter(c => Object.values(c.stages).some(Boolean));
    const specials = b.specials.filter(x => x.earned);
    if (!earned.length && !specials.length) return '';
    return `<section class="mt-12"><a href="#/badges" class="block bg-white rounded-[2rem] p-6 shadow-card hover:shadow-card-hover border border-slate-100">
      <div class="flex items-center justify-between gap-3 mb-4"><h2 class="text-xl font-black"><i class="fa-solid fa-medal text-[#FFC845] mr-2"></i>${t('badgesTitle')}</h2><span class="text-sm font-extrabold text-[#00A1DE]">${t('allBadges')} <i class="fa-solid fa-arrow-right"></i></span></div>
      <div class="flex flex-wrap items-center gap-4">${earned.map(c => V.courseBadge(c, 76)).join('')}${specials.map(x => V.specialBadge(x, 66)).join('')}</div></a></section>`;
  }
  function badgeIds(b) {
    const ids = [];
    for (const c of b.courses) for (const [k, v] of Object.entries(c.stages)) if (v) ids.push(`${c.course}:${k}`);
    for (const x of b.specials) if (x.earned) ids.push('sp:' + x.id);
    return ids;
  }
  async function celebrateBadges(b) {
    const key = 'vklm_badges_' + V.me.id;
    let known = null;
    try { known = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
    const now = badgeIds(b);
    try { localStorage.setItem(key, JSON.stringify(now)); } catch (e) {}
    if (!known) return; // first visit on this device: no fireworks for old badges
    const fresh = now.filter(id => !known.includes(id));
    if (!fresh.length) return;
    const html = fresh.slice(0, 6).map(id => {
      if (id.startsWith('sp:')) { const x = b.specials.find(s => 'sp:' + s.id === id); return `<div class="flex flex-col items-center gap-2">${V.specialBadge(x, 90)}<p class="font-black">${esc(t('sp.' + x.id)[0])}</p><p class="text-xs font-bold text-slate-500">${esc(t('sp.' + x.id)[1])}</p></div>`; }
      const [cid, stage] = id.split(':'); const c = b.courses.find(x => x.course === cid);
      return `<div class="flex flex-col items-center gap-2">${V.courseBadge(c, 100)}<p class="font-black">${esc(c.short)}</p><p class="text-xs font-bold text-slate-500">${t('stage.' + stage)} ✓</p></div>`;
    }).join('');
    V.dialog({ title: `<i class="fa-solid fa-medal text-[#FFC845] mr-2"></i>${t('newBadge')}`, body: `<div class="flex flex-wrap justify-center gap-6 py-4 badge-pop">${html}</div>`, confirm: 'OK', cancel: false });
  }
  async function viewBadges() {
    const home = state.home = await V.api('/api/academy/home');
    const b = home.badges;
    const tracks = ['se', 'me', 'tr'].map(tk => [tk, b.courses.filter(c => c.track === tk)]).filter(([, l]) => l.length);
    app.innerHTML = `<div class="fade-in">${subNav('badges')}${pageHead(t('badgesTitle'), t('badgesText'), 'fa-medal')}
      ${tracks.map(([tk, list]) => `<section class="mb-8">${card(`<h2 class="text-xl font-black mb-5">${t('tracks.' + tk)}</h2><div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">${list.map(c => `<div class="flex items-center gap-4 bg-klm-surface rounded-3xl p-4">${V.courseBadge(c, 96)}<div class="min-w-0"><p class="font-black leading-tight">${esc(c.title)}</p><ul class="mt-2 space-y-1">${['theory', 'pre', 'exam', 'checkride'].map(k => `<li class="text-xs font-bold ${c.stages[k] ? 'text-emerald-700' : 'text-slate-400'}"><i class="fa-solid ${c.stages[k] ? 'fa-star text-[#E09B00]' : 'fa-star text-slate-300'} mr-1"></i>${t('stage.' + k)}${c.stages[k] ? ' · ' + V.fmtDay(c.stages[k]) : ''}</li>`).join('')}</ul>${c.certificate ? `<a href="/certificate?no=${encodeURIComponent(c.certificate)}" target="_blank" class="inline-block mt-2 text-xs font-extrabold text-[#0082B4]"><i class="fa-solid fa-award mr-1"></i>${t('viewCert')}</a>` : ''}</div></div>`).join('')}</div>`)}</section>`).join('')}
      ${card(`<h2 class="text-xl font-black mb-5">${t('milestones')}</h2><div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${b.specials.map(x => `<div class="flex items-center gap-4 bg-klm-surface rounded-3xl p-4">${V.specialBadge(x, 72)}<div><p class="font-black">${esc(t('sp.' + x.id)[0])}</p><p class="text-xs font-bold text-slate-500">${esc(t('sp.' + x.id)[1])}</p>${x.earned ? `<p class="text-xs font-bold text-emerald-700 mt-1">${t('earnedOn')} ${V.fmtDay(x.earned)}</p>` : x.progress ? `<div class="mt-2 w-40">${bar(Math.round(x.progress[0] / x.progress[1] * 100))}<p class="text-[11px] font-bold text-slate-400 mt-1">${x.progress[0]}/${x.progress[1]}</p></div>` : ''}</div></div>`).join('')}</div>`)}</div>`;
  }

  // ================================================================ charts in lessons (inline SVG, no libraries)
  function chartSvg(b) {
    const W = 680, H = 320, L = 60, R = 18, T = 22, B = 58;
    const pal = ['#00A1DE', '#0B2545', '#F59E0B', '#10B981', '#8B5CF6', '#EF4444'];
    const xs = b.x || [], n = xs.length, all = b.series.flatMap(s => s.data).filter(v => v !== null && v !== undefined);
    let lo = b.min ?? Math.min(0, ...all), hi = b.max ?? Math.max(...all);
    const step = (() => { const raw = (hi - lo) / 5 || 1, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; })();
    lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
    const y = v => T + (H - T - B) * (1 - (v - lo) / (hi - lo || 1));
    const band = (W - L - R) / Math.max(1, n), x = i => b.kind === 'bar' ? L + band * i + band / 2 : L + (W - L - R) * (n > 1 ? i / (n - 1) : 0.5);
    let g = '';
    for (let v = lo; v <= hi + 1e-9; v += step) g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#e2e8f0"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" font-weight="700" fill="#64748b">${+v.toFixed(4)}</text>`;
    const every = Math.ceil(n / 12);
    xs.forEach((lab, i) => { if (i % every === 0) g += `<text x="${x(i)}" y="${H - B + 18}" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">${esc(lab)}</text>`; });
    (b.marks || []).forEach(mk => { const i = typeof mk.x === 'number' && !xs.includes(mk.x) ? mk.x : xs.indexOf(mk.x); if (i < 0) return; g += `<line x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${H - B}" stroke="#EF4444" stroke-dasharray="4 4" stroke-width="1.5"/><text x="${x(i) + 4}" y="${T + 12}" font-size="11" font-weight="800" fill="#EF4444">${esc(mk.label)}</text>`; });
    b.series.forEach((s, si) => {
      const col = s.color || pal[si % pal.length];
      if (b.kind === 'bar') {
        const bw = band * 0.7 / b.series.length;
        s.data.forEach((v, i) => { if (v == null) return; const x0 = L + band * i + band * 0.15 + bw * si; g += `<rect x="${x0}" y="${Math.min(y(v), y(Math.max(lo, 0)))}" width="${bw - 2}" height="${Math.abs(y(Math.max(lo, 0)) - y(v))}" rx="4" fill="${col}"><title>${esc(s.name || '')} ${esc(xs[i])}: ${v}</title></rect>`; });
      } else {
        const pts = s.data.map((v, i) => (v == null ? null : `${x(i)},${y(v)}`)).filter(Boolean);
        g += `<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
        s.data.forEach((v, i) => { if (v != null) g += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#fff" stroke="${col}" stroke-width="2"><title>${esc(s.name || '')} ${esc(xs[i])}: ${v}</title></circle>`; });
      }
    });
    g += `<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="#94a3b8"/><line x1="${L}" x2="${L}" y1="${T}" y2="${H - B}" stroke="#94a3b8"/>`;
    if (b.xLabel) g += `<text x="${(L + W - R) / 2}" y="${H - 18}" text-anchor="middle" font-size="12" font-weight="800" fill="#0B2545">${esc(b.xLabel)}</text>`;
    if (b.yLabel) g += `<text transform="translate(16 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle" font-size="12" font-weight="800" fill="#0B2545">${esc(b.yLabel)}</text>`;
    const legend = b.series.length > 1 ? `<div class="flex flex-wrap gap-3 px-4 pb-3">${b.series.map((s, si) => `<span class="inline-flex items-center gap-1.5 text-xs font-extrabold"><span class="w-3 h-3 rounded-sm" style="background:${s.color || pal[si % pal.length]}"></span>${esc(s.name)}</span>`).join('')}</div>` : '';
    return `<figure class="bg-white rounded-3xl border border-slate-200 overflow-hidden">${b.title ? `<figcaption class="font-black px-5 pt-4">${b.title}</figcaption>` : ''}<svg viewBox="0 0 ${W} ${H}" class="w-full h-auto" role="img" aria-label="${esc(b.title || 'chart')}">${g}</svg>${legend}${b.note ? `<p class="text-xs font-semibold text-slate-500 px-5 pb-4">${b.note}</p>` : ''}</figure>`;
  }

  // ================================================================ flag difficult material
  async function flagStep(c, m, step) {
    const s = m.steps[step];
    const ok = await V.dialog({
      title: `<i class="fa-solid fa-flag text-amber-500 mr-2"></i>${t('flagTitle')}`, confirm: `<i class="fa-solid fa-paper-plane mr-1"></i>${t('reply') === 'Reply' ? 'Send' : 'Versturen'}`,
      body: `<p class="text-sm mb-4">${t('flagText')}</p><p class="text-xs font-extrabold uppercase tracking-wide text-slate-500 mb-1">${esc(m.title)} · ${t('step')} ${step + 1}${s.title ? ': ' + esc(s.title) : ''}</p>
        <div class="flex flex-wrap gap-2 my-3">${Object.keys(t('fk')).map((k, i) => `<label class="inline-flex items-center gap-2 bg-klm-surface rounded-full px-3 py-2 text-xs font-extrabold cursor-pointer"><input type="radio" name="fk" value="${k}" ${i ? '' : 'checked'} class="accent-[#00A1DE]">${t('fk.' + k)}</label>`).join('')}</div>
        <textarea id="flag-text" rows="4" class="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-[#00A1DE] outline-none font-semibold text-sm" placeholder="${t('flagPh')}"></textarea>`,
    });
    if (!ok) return;
    try {
      await V.api('/api/flags', { body: { courseId: c.id, moduleId: m.id, step, kind: (document.querySelector('input[name=fk]:checked') || {}).value, text: document.getElementById('flag-text').value } });
      V.toast(t('flagSent'));
    } catch (e) { V.toast(e.message, 'error'); }
  }

  async function viewQuestions() {
    const list = await V.api('/api/flags');
    const thread = f => `<article class="bg-white rounded-[2rem] p-6 shadow-card border ${f.status === 'open' ? 'border-amber-200' : 'border-slate-100'}" data-flag="${f.id}">
      <div class="flex flex-wrap items-start justify-between gap-3 mb-3"><div><p class="text-xs font-extrabold uppercase tracking-wide text-[#00A1DE]">${esc(f.courseTitle)} · ${esc(f.moduleTitle)}${f.stepTitle ? ' · ' + esc(f.stepTitle) : ''}</p><p class="text-xs font-bold text-slate-400">${t('fk.' + f.kind)} · ${V.fmtDate(f.ts)}</p></div>${chip(t('fst.' + f.status), f.status === 'open' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800')}</div>
      <p class="font-semibold text-slate-700 bg-klm-surface rounded-2xl px-4 py-3">${esc(f.text)}</p>
      ${f.replies.length ? `<ul class="mt-3 space-y-2">${f.replies.map(r => `<li class="flex gap-3 ${r.staff ? '' : 'flex-row-reverse text-right'}">${r.staff ? V.avatar({ avatar: r.avatar, displayName: r.by }, 'w-9 h-9') : V.avatar(V.me, 'w-9 h-9')}<div class="${r.staff ? 'bg-klm-navy text-white' : 'bg-klm-light text-klm-navy'} rounded-2xl px-4 py-2.5 max-w-[85%]"><p class="text-[11px] font-extrabold ${r.staff ? 'text-[#00A1DE]' : 'text-slate-500'}">${esc(r.by)}${r.title ? ' · ' + esc(r.title) : ''} · ${V.fmtDate(r.ts)}</p><p class="font-semibold text-sm whitespace-pre-line">${esc(r.text)}</p></div></li>`).join('')}</ul>` : ''}
      <div class="mt-4 flex flex-col sm:flex-row gap-2"><input data-reply-text placeholder="${t('replyPh')}" class="flex-1 px-4 py-2.5 rounded-full border border-slate-200 focus:border-[#00A1DE] outline-none font-semibold text-sm">
        ${btn(`<i class="fa-solid fa-reply"></i>${t('reply')}`, 'data-reply', 'light')}${f.status === 'open' ? btn(`<i class="fa-solid fa-check"></i>${t('resolve')}`, 'data-resolve', 'ghost') : ''}
        <a href="#/course/${f.courseId}/module/${f.moduleId}" class="inline-flex items-center justify-center gap-2 text-sm font-extrabold text-[#0082B4] px-4">${t('inLesson')} <i class="fa-solid fa-arrow-right"></i></a></div></article>`;
    app.innerHTML = `<div class="fade-in">${subNav('questions')}${pageHead(t('qTitle'), t('qText'), 'fa-comments')}
      ${list.length ? `<div class="space-y-5">${list.map(thread).join('')}</div>` : card(`<p class="text-center font-bold text-slate-400 py-8"><i class="fa-regular fa-comments text-4xl block mb-3"></i>${t('qNone')}</p>`)}</div>`;
    app.onclick = async e => {
      const art = e.target.closest('[data-flag]'); if (!art) return;
      const id = art.dataset.flag;
      try {
        if (e.target.closest('[data-reply]')) { const text = art.querySelector('[data-reply-text]').value.trim(); if (!text) return; await V.api(`/api/flags/${id}/reply`, { body: { text } }); return viewQuestions(); }
        if (e.target.closest('[data-resolve]')) { await V.api(`/api/flags/${id}/reply`, { body: { resolve: true } }); return viewQuestions(); }
      } catch (err) { V.toast(err.message, 'error'); }
    };
    cleanup = () => { app.onclick = goHandler; };
  }

  // ================================================================ agenda
  async function viewAgenda() {
    const d = state.data || await V.api('/api/courses');
    app.innerHTML = `<div class="fade-in">${subNav('agenda')}${pageHead(V.lang === 'nl' ? 'Agenda' : 'Agenda', V.lang === 'nl' ? 'Zet je beschikbaarheid in, vraag sessies aan bij je instructeur en zie je geplande lessen. Dubbelklik in de week om snel beschikbaarheid toe te voegen.' : 'Add your availability, request sessions with your instructor and see your planned lessons. Double-click in the week to add availability quickly.', 'fa-calendar-days')}
      <div class="bg-white rounded-[2rem] p-5 sm:p-7 shadow-card border border-slate-100"><div id="agenda"></div></div></div>`;
    const ag = V.agenda(document.getElementById('agenda'), { staff: false, courses: d.courses.filter(c => c.access).map(c => ({ id: c.id, short: c.short, title: c.title })) });
    cleanup = () => ag.destroy();
  }

  // ================================================================ training file (records + certificates)
  function recordHtml(r) {
    const comps = Object.entries(r.competencies || {});
    const resCls = { satisfactory: 'bg-emerald-100 text-emerald-800', 'needs-work': 'bg-amber-100 text-amber-800', unsatisfactory: 'bg-red-100 text-red-700' }[r.result];
    return `<article class="border border-slate-200 rounded-3xl p-5 bg-white">
      <div class="flex flex-wrap items-start justify-between gap-3 mb-3"><div><p class="font-black text-lg">${esc(t('rtype.' + r.type))}${r.course ? ' · ' + esc(r.course) : ''}</p><p class="text-xs font-bold text-slate-500">${V.fmtDate(r.date)}${r.minutes ? ` · ${r.minutes} min` : ''}${r.sim ? ' · ' + esc(r.sim) : ''}${r.route ? ' · ' + esc(r.route) : ''} · ${esc(r.by)} (${esc(r.byTitle || '')})</p></div>${chip(t('rres.' + r.result), resCls)}</div>
      ${r.exercises ? `<p class="text-sm font-semibold text-slate-700 mb-3"><b>${t('exercises')}:</b> ${esc(r.exercises)}</p>` : ''}
      ${comps.length ? `<div class="grid sm:grid-cols-3 gap-2 mb-3">${comps.map(([k, v]) => `<div class="bg-klm-surface rounded-xl px-3 py-2"><p class="text-[11px] font-extrabold text-slate-500" title="${esc(t('comp.' + k))}">${k} · ${esc(t('comp.' + k))}</p><div class="flex items-center gap-1 mt-1">${[1, 2, 3, 4, 5].map(i => `<span class="h-1.5 flex-1 rounded-full ${i <= v ? (v >= 4 ? 'bg-emerald-500' : v === 3 ? 'bg-[#00A1DE]' : 'bg-amber-500') : 'bg-slate-200'}"></span>`).join('')}</div><p class="text-[11px] font-bold mt-0.5">${t('grades')[v]}</p></div>`).join('')}</div>` : ''}
      ${r.remarks ? `<p class="text-sm font-semibold text-slate-700 whitespace-pre-line">${esc(r.remarks)}</p>` : ''}
      ${r.next ? `<p class="text-sm font-bold text-[#0082B4] mt-3"><i class="fa-solid fa-forward mr-1"></i>${t('nextSteps')}: ${esc(r.next)}</p>` : ''}</article>`;
  }
  async function viewFile() {
    const [records, home] = await Promise.all([V.api('/api/records'), V.api('/api/academy/home')]);
    const certs = home.badges.courses.filter(c => c.certificate);
    app.innerHTML = `<div class="fade-in">${subNav('file')}${pageHead(t('fileTitle'), t('fileIntro'), 'fa-folder-open')}
      <div class="grid lg:grid-cols-3 gap-6"><div class="lg:col-span-2">${card(`<h2 class="text-xl font-black mb-4">${t('records')}</h2>${records.length ? `<div class="space-y-4">${records.map(recordHtml).join('')}</div>` : `<p class="font-bold text-slate-400">${t('noRecords')}</p>`}`)}</div>
      <aside class="space-y-6">${card(`<h2 class="text-xl font-black mb-4">${t('certificates')}</h2>${certs.length ? `<ul class="space-y-3">${certs.map(c => `<li><a href="/certificate?no=${encodeURIComponent(c.certificate)}" target="_blank" class="flex items-center gap-3 bg-gradient-to-r from-[#FFF6DB] to-white border border-[#FFC845] rounded-2xl p-3 hover:shadow-md">${V.courseBadge(c, 52)}<span class="flex-1"><span class="block font-black text-sm">${esc(c.title)}</span><span class="text-xs font-bold text-slate-500">${esc(c.certificate)}</span></span><i class="fa-solid fa-arrow-up-right-from-square text-[#0082B4]"></i></a></li>`).join('')}</ul>` : `<p class="text-sm font-bold text-slate-400">${t('noCertificates')}</p>`}`)}
      ${home.mentor ? card(`<p class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">${t('mentor')}</p><div class="flex items-center gap-3">${V.avatar(home.mentor, 'w-12 h-12')}<div><p class="font-black">${esc(home.mentor.displayName)}</p><p class="text-xs font-bold text-slate-500">${esc(home.mentor.title || '')}</p></div></div>`) : ''}</aside></div></div>`;
  }

  // ================================================================ practice sessions
  async function viewPractice(cid) {
    const c = state.course && state.course.id === cid ? state.course : await loadCourse(cid);
    const stats = await V.api(`/api/courses/${cid}/practice`);
    let mode = 'smart', count = 20, topic = Object.keys(c.topics)[0];
    const setup = () => {
      app.innerHTML = `<div class="fade-in max-w-5xl mx-auto">${breadcrumb([[t('heroTitle'), '#/'], [c.title, `#/course/${c.id}`], [t('practice')]])}
        <div class="grid lg:grid-cols-5 gap-6"><div class="lg:col-span-3">${card(`<h1 class="text-3xl font-black mb-2"><i class="fa-solid fa-dumbbell text-[#00A1DE] mr-2"></i>${t('practice')}</h1><p class="text-slate-600 font-semibold mb-6">${t('practiceText')}</p>
          <p class="font-extrabold mb-2">Mode</p><div class="grid sm:grid-cols-2 gap-2 mb-5">${Object.keys(t('pmode')).map(k => `<label class="flex items-center gap-3 border-2 ${mode === k ? 'border-[#00A1DE] bg-klm-light/50' : 'border-slate-200'} rounded-2xl px-4 py-3 cursor-pointer font-bold"><input type="radio" name="pm" value="${k}" ${mode === k ? 'checked' : ''} class="accent-[#00A1DE]">${t('pmode.' + k)}</label>`).join('')}</div>
          ${mode === 'topic' ? `<label class="block mb-5"><span class="font-extrabold">${t('ptopic')}</span><select id="ptopic" class="mt-2 w-full px-4 py-3 rounded-2xl border border-slate-200 font-bold bg-white">${Object.entries(c.topics).map(([k, v]) => `<option value="${k}" ${k === topic ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></label>` : ''}
          <p class="font-extrabold mb-2">${t('pcount')}</p><div class="flex flex-wrap gap-2 mb-6">${[10, 20, 30, 50].map(n => `<button type="button" data-count="${n}" class="px-5 py-2.5 rounded-full font-extrabold cursor-pointer ${count === n ? 'bg-[#00A1DE] text-white' : 'bg-slate-100'}">${n}</button>`).join('')}</div>
          ${btn(`<i class="fa-solid fa-play"></i>${t('startPractice')}`, 'data-start')}`)}</div>
        <aside class="lg:col-span-2 space-y-6">${card(`<div class="flex items-center gap-4 mb-5">${ring(stats.pct, 96, 10, '#00A1DE', t('mastery'))}<div class="text-sm font-bold text-slate-600"><p>${stats.mastered}/${stats.total}</p><p>${stats.seen} ${t('seen')}</p>${stats.due ? `<p class="text-amber-700">${stats.due} ${t('due')}</p>` : ''}</div></div>
          <h3 class="font-black mb-3">${t('masteryByTopic')}</h3>${topicBars(stats.topics.map(x => ({ ...x, correct: x.mastered })), 60)}`)}
          ${stats.sessions.length ? card(`<h3 class="font-black mb-3">${t('practiceSessions')}</h3><ul class="space-y-2">${stats.sessions.map(x => `<li class="flex items-center justify-between bg-klm-surface rounded-2xl px-4 py-2 text-sm font-bold"><span>${V.fmtDate(x.ts)} · ${t('pmode.' + x.mode)}</span>${chip(`${x.correct}/${x.total}`, x.score >= 70 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800')}</li>`).join('')}</ul>`) : ''}</aside></div></div>`;
    };
    setup();
    app.onclick = async e => {
      const pm = e.target.closest('input[name=pm]'); if (pm) { mode = pm.value; return setup(); }
      const cn = e.target.closest('[data-count]'); if (cn) { count = Number(cn.dataset.count); return setup(); }
      if (e.target.closest('[data-start]')) {
        topic = (document.getElementById('ptopic') || {}).value || topic;
        try { const sess = await V.api(`/api/courses/${cid}/practice/start`, { body: { mode, count, topic } }); runPractice(c, sess); }
        catch (err) { V.toast(err.message, 'error'); }
      }
    };
    cleanup = () => { app.onclick = goHandler; };
  }

  function runPractice(c, sess) {
    let i = 0, chosen = null, result = null, right = 0;
    const answered = {};
    const render = () => {
      const q = sess.questions[i], n = sess.questions.length, last = i === n - 1;
      app.innerHTML = `<div class="max-w-3xl mx-auto fade-in">${breadcrumb([[t('heroTitle'), '#/'], [c.title, `#/course/${c.id}`], [t('practice')]])}
        <div class="bg-white rounded-[2rem] shadow-card border border-slate-100 overflow-hidden">
          <div class="px-6 sm:px-10 pt-6 flex items-center gap-3"><div class="flex-1 flex gap-1">${sess.questions.map((x, k) => `<span class="flex-1 h-2.5 rounded-full ${answered[x.id] === true ? 'bg-emerald-500' : answered[x.id] === false ? 'bg-red-500' : k === i ? 'bg-[#00A1DE]' : 'bg-slate-200'}"></span>`).join('')}</div><span class="text-sm font-black text-emerald-700">${right}/${Object.keys(answered).length}</span></div>
          <div class="px-6 sm:px-10 py-8"><div class="flex flex-wrap items-center justify-between gap-3 mb-4"><span class="text-sm font-extrabold text-slate-500">${t('question')} ${i + 1} ${t('of')} ${n}</span>${chip(esc(q.topicLabel))}</div>
            <h2 class="text-xl sm:text-2xl font-black mb-6 leading-snug">${esc(q.q)}</h2>
            <div class="space-y-3">${q.options.map((o, oi) => { let cls = chosen === o.k ? 'selected' : 'border-slate-200'; if (result) cls = o.k === result.correctKey ? 'correct' : o.k === chosen ? 'wrong' : 'border-slate-200 opacity-70'; return `<button type="button" data-pa="${o.k}" ${result ? 'disabled' : ''} class="opt w-full text-left border-2 ${cls} rounded-2xl px-5 py-4 font-bold flex gap-4 items-start cursor-pointer"><span class="w-8 h-8 rounded-xl bg-klm-surface text-[#0082B4] flex items-center justify-center font-black shrink-0">${'ABCDEF'[oi]}</span><span class="pt-1">${esc(o.t)}</span></button>`; }).join('')}</div>
            ${result ? `<div class="mt-5 rounded-2xl px-5 py-4 ${result.ok ? 'bg-emerald-50 text-emerald-900' : 'bg-red-50 text-red-900'}"><p class="font-black mb-1"><i class="fa-solid ${result.ok ? 'fa-circle-check' : 'fa-circle-xmark'} mr-1"></i>${result.ok ? t('correct') : t('wrong')}</p>${result.explain ? `<p class="font-semibold text-sm">${esc(result.explain)}</p>` : ''}</div>` : ''}</div>
          <div class="px-6 sm:px-10 py-5 bg-klm-surface border-t border-slate-100 flex items-center justify-between gap-3">
            ${btn(`<i class="fa-solid fa-flag-checkered"></i>${t('stopPractice')}`, 'data-finish', 'ghost')}
            ${!result ? btn(`<i class="fa-solid fa-check"></i>${t('checkAnswer')}`, `data-check ${chosen ? '' : 'disabled'}`) : last ? btn(`<i class="fa-solid fa-flag-checkered"></i>${t('finish')}`, 'data-finish') : btn(`${t('nextQ')}<i class="fa-solid fa-arrow-right"></i>`, 'data-nextq')}
          </div></div></div>`;
    };
    const finish = async () => {
      try {
        const r = await V.api(`/api/courses/${c.id}/practice/finish`, { body: { sessionId: sess.sessionId } });
        app.innerHTML = `<div class="fade-in max-w-4xl mx-auto space-y-6">${breadcrumb([[t('heroTitle'), '#/'], [c.title, `#/course/${c.id}`], [t('practice')]])}
          ${card(`<div class="flex flex-col sm:flex-row items-center gap-8">${ring(r.score, 140, 13, r.score >= 70 ? '#10b981' : '#F59E0B', t('score'))}<div class="flex-1 space-y-3 text-center sm:text-left"><h1 class="text-3xl font-black">${t('practiceDone')}</h1><p class="font-bold text-slate-500">${r.correct}/${r.total} · ${t('mastery')} ${r.mastery.pct}%</p>
            <div class="flex flex-wrap justify-center sm:justify-start gap-3">${btn(`<i class="fa-solid fa-rotate-right"></i>${t('practiceAgain')}`, `data-go="#/course/${c.id}/practice"`)}${btn(t('backToCourse'), `data-go="#/course/${c.id}"`, 'ghost')}</div></div></div>`)}
          ${r.topics.length ? card(`<h2 class="text-xl font-black mb-5">${t('perTopic')}</h2>${topicBars(r.topics, 70)}`) : ''}</div>`;
        if (location.hash === `#/course/${c.id}/practice`) { /* stay; data-go reloads */ }
      } catch (e) { V.toast(e.message, 'error'); location.hash = `#/course/${c.id}`; }
    };
    app.onclick = async e => {
      const a = e.target.closest('[data-pa]'); if (a && !result) { chosen = a.dataset.pa; return render(); }
      if (e.target.closest('[data-check]') && chosen && !result) {
        const q = sess.questions[i];
        try { result = await V.api(`/api/courses/${c.id}/practice/answer`, { body: { sessionId: sess.sessionId, qid: q.id, key: chosen } }); answered[q.id] = result.ok; if (result.ok) right++; render(); }
        catch (err) { V.toast(err.message, 'error'); }
        return;
      }
      if (e.target.closest('[data-nextq]')) { i++; chosen = null; result = null; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      if (e.target.closest('[data-finish]')) return finish();
    };
    render();
  }

  // global click handler for data-go buttons
  const goHandler = null;
  document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g && !g.disabled) location.hash = g.dataset.go; });

  V.boot().then(route);
})();
