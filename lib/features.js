// vKLM Flight Academy - training organisation features
//
//  Programmes & applications  Students apply for a programme (Single Engine first). Academy Management approves:
//                             the bot gives the rating role and a mentor (instructor) is linked.
//  Questions to the mentor    Students flag difficult material in a lesson with a comment; instructors answer.
//  Agenda                     Availability of students, instructors and examiners + planned/requested sessions.
//  Training records           Lesson reports with ICAO core competency grades (the student's training file).
//  Practice sessions          Unlimited practice from the practice bank, with spaced repetition per question.
//  Badges                     Earned per part of a course (theory, pre-quiz, exam, checkride) + milestones.
//  Certificates               Signed by the CEO (drawn once in Beheer) and the examiner (drawn when issuing).
//  Team board                 Academy Management, Senior Flight Instructors and Flight Instructors.

module.exports = function features(ctx) {
  const {
    app, store, courses, discord, crypto, wrap, requireAuth, syncUser, upsertUser, publicUser, staffTitle, studentView,
    isStaff, isExec, isManagement, isExaminer, hasCourseAccess, STUDENT_ROLES,
  } = ctx;
  const db = () => store.db;
  const newId = () => crypto.randomBytes(8).toString('hex');
  const str = (v, n) => String(v ?? '').replace(/\u0000/g, '').trim().slice(0, n);
  const DAY = 86400e3;
  const bad = (res, msg, code = 400) => res.status(code).json({ error: msg });

  // ================================================================ programmes
  // A type rating normally follows the Multi Engine Rating; difference courses follow their base type.
  const TR_REQUIRES = { 'tr-a350': 'tr-a330', 'tr-e295': 'tr-e190' };
  let programCache = null;
  function programs() {
    if (programCache) return programCache;
    const byTrack = t => courses.list.filter(c => c.track === t).map(c => c.id);
    programCache = [
      { id: 'se', track: 'se', role: 'se', title: 'Single Engine Rating', aircraft: 'DA40 NG', courses: byTrack('se'), requires: null },
      { id: 'me', track: 'me', role: 'me', title: 'Multi Engine Rating', aircraft: 'DA42 NG', courses: byTrack('me'), requires: 'se' },
      ...courses.list.filter(c => c.track === 'tr').map(c => ({ id: c.id, track: 'tr', role: 'tr', title: c.title, aircraft: c.aircraft, courses: [c.id], requires: TR_REQUIRES[c.id] || 'me' })),
    ];
    return programCache;
  }
  const programById = id => programs().find(p => p.id === id);

  const prog = (uid, cid) => (db().progress[uid] || {})[cid];
  const examPassed = (uid, cid) => { const p = prog(uid, cid); return !!(p && p.exam && p.exam.attempts.some(a => a.passed)); };
  const courseCompleted = (uid, cid) => { const p = prog(uid, cid); return examPassed(uid, cid) && !!(p.checkride && p.checkride.result === 'passed'); };
  const programCompleted = (uid, pid) => { const pr = programById(pid); return !!pr && pr.courses.every(cid => courseCompleted(uid, cid)); };
  function hasProgram(u, pr) {
    if (!u.roles.includes(pr.role)) return false;
    return pr.track !== 'tr' || (u.typeRatings || []).includes(pr.id);
  }
  function programStatus(u, pr) {
    const apps = db().enroll[u.id] || [];
    const pending = apps.find(a => a.program === pr.id && a.status === 'pending');
    if (programCompleted(u.id, pr.id)) return { status: 'completed' };
    if (hasProgram(u, pr)) return { status: 'active' };
    if (pending) return { status: 'pending', application: pending.id };
    if (!pr.requires || (u.unlocked || []).includes(pr.id) || programCompleted(u.id, pr.requires)) return { status: 'open' };
    return { status: 'locked', requires: programById(pr.requires) ? programById(pr.requires).title : pr.requires };
  }

  function userSummary(u) {
    return u ? { id: u.id, displayName: u.displayName, username: u.username, avatar: u.avatar } : null;
  }

  // ================================================================ team (staff roster)
  const TEAM_ROLES = ['academy', 'sfi', 'fi'];
  async function roster() {
    let list;
    try { list = await discord.membersWithRoles(['exec', ...TEAM_ROLES]); }
    catch (e) {
      console.warn('[team] Discord roster failed, using known members:', e.message);
      list = Object.values(db().users).filter(u => u.roles.some(r => ['exec', ...TEAM_ROLES].includes(r)));
    }
    return list.map(m => {
      const known = db().users[m.id];
      return { id: m.id, displayName: m.displayName, avatar: m.avatar, roles: m.roles, title: staffTitle(m), lastSeen: known ? known.lastSeen : null };
    });
  }
  function menteeCount(staffId) {
    return Object.values(db().users).filter(u => u.mentor && u.mentor.id === staffId).length;
  }

  // Public: who is active in the academy (shown on the website and the academy page)
  app.get('/api/public/team', wrap(async (req, res) => {
    const list = await roster();
    const active = m => !!(m.lastSeen && Date.now() - m.lastSeen < 14 * DAY);
    const group = role => list.filter(m => m.roles.includes(role) && (role !== 'fi' || !m.roles.includes('sfi')) && (role === 'academy' || !m.roles.includes('academy')))
      .map(m => ({ name: m.displayName, avatar: m.avatar, active: active(m), students: store.peek(() => menteeCount(m.id)) }))
      .sort((a, b) => (b.active - a.active) || a.name.localeCompare(b.name));
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({ management: group('academy'), seniorInstructors: group('sfi'), instructors: group('fi'), updated: Date.now() });
  }));

  // Staff: the full team with ids (mentor choice, appointments)
  app.get('/api/staff/team', requireAuth('staff'), wrap(async (req, res) => {
    const list = await roster();
    const upcoming = store.peek(() => Object.values(db().agenda).filter(x => x.kind === 'session' && x.status === 'confirmed' && x.end > Date.now()));
    res.json(store.peek(() => list.map(m => ({
      ...m, mentees: Object.values(db().users).filter(u => u.mentor && u.mentor.id === m.id).map(userSummary),
      sessions: upcoming.filter(s => s.staffId === m.id).length,
    }))));
  }));

  // ================================================================ home data for the learning environment
  app.get('/api/academy/home', requireAuth(), (req, res) => {
    const u = req.user;
    const now = Date.now();
    const sessions = Object.values(db().agenda).filter(x => x.kind === 'session' && (x.studentId === u.id || x.staffId === u.id) && x.end > now && x.status !== 'cancelled' && x.status !== 'declined')
      .sort((a, b) => a.start - b.start).slice(0, 5);
    const flags = db().flags[u.id] || [];
    res.json({
      programs: programs().map(pr => ({ id: pr.id, track: pr.track, title: pr.title, aircraft: pr.aircraft, courses: pr.courses, ...programStatus(u, pr) })),
      applications: (db().enroll[u.id] || []).slice(-10).reverse(),
      mentor: u.mentor || null,
      sessions,
      flags: { open: flags.filter(f => f.status === 'open').length, answered: flags.filter(f => f.status === 'open' && f.replies.length && f.replies[f.replies.length - 1].staff).length, total: flags.length },
      records: (db().records[u.id] || []).length,
      badges: badgesFor(u),
    });
  });

  // ================================================================ applications (enrolment)
  app.post('/api/enroll', requireAuth(), (req, res) => {
    const u = req.user;
    const pr = programById(req.body.program);
    if (!pr) return bad(res, 'Unknown programme');
    const st = programStatus(u, pr);
    if (st.status !== 'open') return bad(res, st.status === 'locked' ? `Complete ${st.requires} first, or ask Academy Management to open this programme for you.` : 'You cannot apply for this programme right now.');
    const b = req.body;
    if (!b.agree) return bad(res, 'Please accept the academy rules.');
    const motivation = str(b.motivation, 1500);
    if (motivation.length < 20) return bad(res, 'Tell us a bit more about your motivation (at least 20 characters).');
    const a = {
      id: newId(), program: pr.id, programTitle: pr.title, ts: Date.now(), status: 'pending',
      motivation, experience: str(b.experience, 1500), sims: (Array.isArray(b.sims) ? b.sims : []).map(x => str(x, 30)).slice(0, 6),
      hours: Math.max(0, Math.min(100000, parseInt(b.hours, 10) || 0)), availability: str(b.availability, 500), timezone: str(b.timezone, 60),
    };
    const list = db().enroll[u.id] = db().enroll[u.id] || [];
    list.push(a);
    if (list.length > 30) list.shift();
    store.save();
    store.audit(u, 'enroll.applied', pr.title);
    res.json({ ok: true, application: a });
  });

  app.post('/api/enroll/:id/withdraw', requireAuth(), (req, res) => {
    const a = (db().enroll[req.user.id] || []).find(x => x.id === req.params.id && x.status === 'pending');
    if (!a) return bad(res, 'Application not found', 404);
    a.status = 'withdrawn'; a.decidedAt = Date.now();
    store.save();
    res.json({ ok: true });
  });

  app.get('/api/staff/enrollments', requireAuth('staff'), (req, res) => {
    res.json(store.peek(() => {
      const out = [];
      for (const [uid, list] of Object.entries(db().enroll)) {
        const u = db().users[uid];
        for (const a of list) out.push({ ...a, uid, student: userSummary(u), roles: u ? u.roles : [], mentor: u && u.mentor });
      }
      return out.sort((a, b) => (a.status === 'pending' ? 0 : 1) - (b.status === 'pending' ? 0 : 1) || b.ts - a.ts).slice(0, 300);
    }));
  });

  app.post('/api/staff/enrollments/:uid/:id', requireAuth('management'), wrap(async (req, res) => {
    const u = db().users[req.params.uid];
    const a = u && (db().enroll[u.id] || []).find(x => x.id === req.params.id);
    if (!a) return bad(res, 'Application not found', 404);
    if (a.status !== 'pending') return bad(res, 'This application has already been handled.');
    const pr = programById(a.program);
    if (req.body.action === 'reject') {
      Object.assign(a, { status: 'rejected', reason: str(req.body.reason, 800), decidedBy: req.user.displayName, decidedAt: Date.now() });
      store.save();
      store.audit(req.user, 'enroll.rejected', `${u.displayName}: ${a.programTitle}`);
      return res.json({ ok: true });
    }
    if (req.body.action !== 'approve') return bad(res, 'Unknown action');
    // Give the rating role through the bot (Discord is the source of truth for access)
    if (!u.roles.includes(pr.role)) await discord.setRole(u.id, pr.role, true, `vKLM Academy: application approved by ${req.user.displayName}`);
    if (pr.track === 'tr') u.typeRatings = [...new Set([...(u.typeRatings || []), pr.id])];
    const m = await discord.getMember(u.id);
    if (m) upsertUser(m);
    if (req.body.mentorId) {
      const team = await roster();
      const mentor = team.find(x => x.id === req.body.mentorId);
      if (mentor) db().users[u.id].mentor = { id: mentor.id, displayName: mentor.displayName, avatar: mentor.avatar, title: mentor.title, since: Date.now() };
    }
    Object.assign(a, { status: 'approved', note: str(req.body.reason, 800), decidedBy: req.user.displayName, decidedAt: Date.now() });
    store.save();
    store.audit(req.user, 'enroll.approved', `${u.displayName}: ${a.programTitle}`);
    res.json({ ok: true });
  }));

  // Academy Management can open a later programme for a member (for example a type rating for an experienced pilot)
  app.post('/api/staff/students/:uid/unlock', requireAuth('management'), (req, res) => {
    const u = db().users[req.params.uid];
    if (!u) return bad(res, 'Member not found', 404);
    const valid = programs().map(p => p.id).filter(id => id !== 'se');
    const before = u.unlocked || [];
    u.unlocked = (req.body.programs || []).filter(id => valid.includes(id));
    store.save();
    const added = u.unlocked.filter(x => !before.includes(x)), removed = before.filter(x => !u.unlocked.includes(x));
    if (added.length || removed.length) store.audit(req.user, 'programme.unlocked', `${u.displayName}: +[${added.join(', ')}] -[${removed.join(', ')}]`);
    res.json({ ok: true, unlocked: u.unlocked });
  });

  app.post('/api/staff/students/:uid/mentor', requireAuth('management'), wrap(async (req, res) => {
    const u = db().users[req.params.uid];
    if (!u) return bad(res, 'Member not found', 404);
    if (!req.body.mentorId) { u.mentor = null; store.save(); store.audit(req.user, 'mentor.removed', u.displayName); return res.json({ ok: true }); }
    const mentor = (await roster()).find(x => x.id === req.body.mentorId);
    if (!mentor) return bad(res, 'This person is not an instructor.');
    u.mentor = { id: mentor.id, displayName: mentor.displayName, avatar: mentor.avatar, title: mentor.title, since: Date.now() };
    store.save();
    store.audit(req.user, 'mentor.set', `${u.displayName}: ${mentor.displayName}`);
    res.json({ ok: true, mentor: u.mentor });
  }));

  // ================================================================ questions to the mentor (flagged material)
  function flagOut(uid, f) {
    const c = courses.get(f.courseId);
    const m = c && c.modules.find(x => x.id === f.moduleId);
    return { ...f, uid, courseTitle: c ? c.title : f.courseId, moduleTitle: m ? m.title : f.moduleId };
  }

  app.post('/api/flags', requireAuth(), (req, res) => {
    const c = courses.get(req.body.courseId);
    if (!c || !hasCourseAccess(req.user, c)) return bad(res, 'No access', 403);
    const m = c.modules.find(x => x.id === req.body.moduleId);
    if (!m) return bad(res, 'Module not found', 404);
    const text = str(req.body.text, 1500);
    if (text.length < 3) return bad(res, 'Write a short comment or question.');
    const step = Math.max(0, Math.min(m.steps.length - 1, parseInt(req.body.step, 10) || 0));
    const f = { id: newId(), courseId: c.id, moduleId: m.id, step, stepTitle: str(m.steps[step].title || '', 120), kind: ['difficult', 'question', 'error'].includes(req.body.kind) ? req.body.kind : 'difficult', text, ts: Date.now(), status: 'open', replies: [] };
    const list = db().flags[req.user.id] = db().flags[req.user.id] || [];
    list.push(f);
    if (list.length > 300) list.shift();
    store.save();
    res.json({ ok: true, flag: flagOut(req.user.id, f) });
  });

  app.get('/api/flags', requireAuth(), (req, res) => {
    res.json((db().flags[req.user.id] || []).slice().reverse().map(f => flagOut(req.user.id, f)));
  });

  app.post('/api/flags/:id/reply', requireAuth(), (req, res) => {
    const f = (db().flags[req.user.id] || []).find(x => x.id === req.params.id);
    if (!f) return bad(res, 'Not found', 404);
    const text = str(req.body.text, 1500);
    if (req.body.resolve) { f.status = 'resolved'; f.resolvedAt = Date.now(); }
    if (text) { f.replies.push({ by: req.user.displayName, byId: req.user.id, staff: false, text, ts: Date.now() }); f.status = 'open'; }
    store.save();
    res.json({ ok: true, flag: flagOut(req.user.id, f) });
  });

  app.get('/api/staff/flags', requireAuth('staff'), (req, res) => {
    const status = req.query.status || 'open';
    const mine = req.query.mine === '1';
    res.json(store.peek(() => {
      const out = [], hot = {};
      for (const [uid, list] of Object.entries(db().flags)) {
        const u = db().users[uid];
        if (mine && !(u && u.mentor && u.mentor.id === req.user.id)) continue;
        for (const f of list) {
          const key = f.courseId + '/' + f.moduleId;
          hot[key] = (hot[key] || 0) + 1;
          if (status !== 'all' && f.status !== status) continue;
          out.push({ ...flagOut(uid, f), student: userSummary(u), mentor: u && u.mentor });
        }
      }
      const hotspots = Object.entries(hot).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, n]) => {
        const [cid, mid] = k.split('/'); const c = courses.get(cid); const m = c && c.modules.find(x => x.id === mid);
        return { courseId: cid, moduleId: mid, course: c ? c.short : cid, module: m ? m.title : mid, count: n };
      });
      return { flags: out.sort((a, b) => b.ts - a.ts).slice(0, 300), hotspots };
    }));
  });

  app.post('/api/staff/flags/:uid/:id', requireAuth('staff'), (req, res) => {
    const f = (db().flags[req.params.uid] || []).find(x => x.id === req.params.id);
    if (!f) return bad(res, 'Not found', 404);
    const text = str(req.body.text, 2000);
    if (text) f.replies.push({ by: req.user.displayName, byId: req.user.id, avatar: req.user.avatar, title: staffTitle(req.user), staff: true, text, ts: Date.now() });
    if (req.body.status === 'resolved' || req.body.status === 'open') { f.status = req.body.status; f.resolvedAt = req.body.status === 'resolved' ? Date.now() : null; }
    store.save();
    res.json({ ok: true, flag: flagOut(req.params.uid, f) });
  });

  // ================================================================ agenda
  const SESSION_TYPES = ['lesson', 'groundschool', 'briefing', 'progress', 'checkride'];
  function agendaVisible(u, x) {
    if (isStaff(u)) return true;
    if (x.kind === 'avail') return x.uid === u.id || x.who === 'staff';
    return x.studentId === u.id || x.staffId === u.id;
  }
  function pruneAgenda() {
    for (const [id, x] of Object.entries(db().agenda)) if (x.end < Date.now() - 180 * DAY) delete db().agenda[id];
  }
  function checkTimes(start, end) {
    start = Number(start); end = Number(end);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return 'Choose a valid start and end time.';
    if (end - start > 12 * 3600e3) return 'A block can be 12 hours at most.';
    if (end < Date.now()) return 'This time is in the past.';
    if (start > Date.now() + 366 * DAY) return 'You can plan up to one year ahead.';
    return null;
  }
  const overlaps = (a, b) => a.start < b.end && b.start < a.end;
  function clash(personId, start, end, ignoreId) {
    return Object.values(db().agenda).find(x => x.id !== ignoreId && x.kind === 'session' && ['requested', 'confirmed'].includes(x.status) && (x.studentId === personId || x.staffId === personId) && overlaps(x, { start, end }));
  }

  app.get('/api/agenda', requireAuth(), (req, res) => {
    const from = Number(req.query.from) || Date.now() - 7 * DAY;
    const to = Number(req.query.to) || from + 35 * DAY;
    const u = req.user;
    res.json(store.peek(() => Object.values(db().agenda).filter(x => x.end > from && x.start < to && agendaVisible(u, x)).sort((a, b) => a.start - b.start)));
  });

  app.post('/api/agenda/availability', requireAuth(), (req, res) => {
    const u = req.user;
    const student = STUDENT_ROLES.some(r => u.roles.includes(r));
    if (!isStaff(u) && !student) return bad(res, 'Only academy students and instructors can use the agenda.', 403);
    const err = checkTimes(req.body.start, req.body.end);
    if (err) return bad(res, err);
    const c = req.body.courseId ? courses.get(req.body.courseId) : null;
    pruneAgenda();
    const x = {
      id: newId(), kind: 'avail', uid: u.id, name: u.displayName, avatar: u.avatar, who: isStaff(u) ? 'staff' : 'student', title: staffTitle(u) || 'Student',
      examiner: isExaminer(u), start: Number(req.body.start), end: Number(req.body.end), courseId: c ? c.id : null, course: c ? c.short : null,
      topics: str(req.body.topics, 600), note: str(req.body.note, 600), ts: Date.now(),
    };
    db().agenda[x.id] = x;
    store.save();
    res.json({ ok: true, item: x });
  });

  app.post('/api/agenda/session', requireAuth(), wrap(async (req, res) => {
    const u = req.user, b = req.body;
    const type = SESSION_TYPES.includes(b.type) ? b.type : 'lesson';
    const err = checkTimes(b.start, b.end);
    if (err) return bad(res, err);
    const start = Number(b.start), end = Number(b.end);
    let studentId, staffId, status;
    if (isStaff(u) && b.studentId) {
      // Staff plans a session with a student: confirmed straight away
      studentId = b.studentId; staffId = b.staffId && isManagement(u) ? b.staffId : u.id; status = 'confirmed';
    } else {
      // A student requests a session with an instructor (usually from the instructor's availability)
      if (!STUDENT_ROLES.some(r => u.roles.includes(r))) return bad(res, 'Only academy students can request a session.', 403);
      studentId = u.id; staffId = b.staffId; status = 'requested';
    }
    const student = db().users[studentId];
    const staff = db().users[staffId] || (await roster()).find(x => x.id === staffId);
    if (!student) return bad(res, 'Student not found');
    if (!staff || !staff.roles.some(r => ['exec', 'academy', 'sfi', 'fi'].includes(r))) return bad(res, 'Choose an instructor.');
    if (type === 'checkride' && !staff.roles.some(r => ['exec', 'academy', 'sfi'].includes(r))) return bad(res, 'A checkride is taken by an examiner (Senior Flight Instructor).');
    const c1 = clash(studentId, start, end), c2 = clash(staffId, start, end);
    if (c1 || c2) return bad(res, `There is already a session at this time (${new Date((c1 || c2).start).toISOString().slice(11, 16)} UTC).`, 409);
    const c = b.courseId ? courses.get(b.courseId) : null;
    pruneAgenda();
    const x = {
      id: newId(), kind: 'session', type, status, start, end, courseId: c ? c.id : null, course: c ? c.short : null,
      studentId, studentName: student.displayName, studentAvatar: student.avatar, staffId, staffName: staff.displayName, staffAvatar: staff.avatar, staffTitle: staffTitle(staff),
      note: str(b.note, 800), createdBy: u.id, ts: Date.now(), fromAvailability: b.availabilityId || null,
    };
    db().agenda[x.id] = x;
    store.save();
    store.audit(u, 'agenda.' + status, `${type}: ${student.displayName} / ${staff.displayName} ${new Date(start).toISOString().slice(0, 16)}Z`);
    res.json({ ok: true, item: x });
  }));

  app.post('/api/agenda/:id/status', requireAuth(), (req, res) => {
    const x = db().agenda[req.params.id];
    if (!x || x.kind !== 'session') return bad(res, 'Not found', 404);
    const u = req.user, st = req.body.status;
    const isStaffSide = x.staffId === u.id || isManagement(u);
    const isStudent = x.studentId === u.id;
    if (st === 'confirmed' || st === 'declined') { if (!isStaffSide || x.status !== 'requested') return bad(res, 'Not allowed', 403); }
    else if (st === 'cancelled') { if (!isStaffSide && !isStudent) return bad(res, 'Not allowed', 403); }
    else if (st === 'done') { if (!(isStaffSide || (isStaff(u) && x.staffId === u.id)) || x.status !== 'confirmed') return bad(res, 'Not allowed', 403); }
    else return bad(res, 'Unknown status');
    x.status = st; x.statusBy = u.displayName; x.statusAt = Date.now();
    if (req.body.reason) x.reason = str(req.body.reason, 400);
    store.save();
    res.json({ ok: true, item: x });
  });

  app.post('/api/agenda/:id/delete', requireAuth(), (req, res) => {
    const x = db().agenda[req.params.id];
    if (!x) return bad(res, 'Not found', 404);
    if (x.kind !== 'avail') return bad(res, 'Cancel a session instead of deleting it.');
    if (x.uid !== req.user.id && !isManagement(req.user)) return bad(res, 'Not allowed', 403);
    delete db().agenda[x.id];
    store.save();
    res.json({ ok: true });
  });

  // ================================================================ training records (lesson reports)
  const COMPETENCIES = ['APK', 'COM', 'FPA', 'FPM', 'LTW', 'PSD', 'SAW', 'WLM', 'KNO'];
  app.get('/api/records', requireAuth(), (req, res) => res.json((db().records[req.user.id] || []).slice().reverse()));
  app.get('/api/staff/students/:uid/records', requireAuth('staff'), (req, res) => res.json((db().records[req.params.uid] || []).slice().reverse()));
  app.get('/api/staff/students/:uid/flags', requireAuth('staff'), (req, res) => res.json((db().flags[req.params.uid] || []).slice().reverse().map(f => flagOut(req.params.uid, f))));

  app.post('/api/staff/students/:uid/records', requireAuth('staff'), (req, res) => {
    const u = db().users[req.params.uid];
    if (!u) return bad(res, 'Student not found', 404);
    const b = req.body;
    const c = b.courseId ? courses.get(b.courseId) : null;
    const comp = {};
    for (const k of COMPETENCIES) { const v = parseInt((b.competencies || {})[k], 10); if (v >= 1 && v <= 5) comp[k] = v; }
    const r = {
      id: newId(), date: Number(b.date) || Date.now(), type: SESSION_TYPES.includes(b.type) ? b.type : 'lesson', courseId: c ? c.id : null, course: c ? c.title : null,
      minutes: Math.max(0, Math.min(600, parseInt(b.minutes, 10) || 0)), sim: str(b.sim, 60), route: str(b.route, 120),
      exercises: str(b.exercises, 2000), competencies: comp, result: ['satisfactory', 'needs-work', 'unsatisfactory'].includes(b.result) ? b.result : 'satisfactory',
      remarks: str(b.remarks, 3000), next: str(b.next, 1500), by: req.user.displayName, byId: req.user.id, byTitle: staffTitle(req.user), ts: Date.now(), sessionId: b.sessionId || null,
    };
    const list = db().records[u.id] = db().records[u.id] || [];
    list.push(r);
    if (list.length > 500) list.shift();
    if (b.sessionId && db().agenda[b.sessionId]) { db().agenda[b.sessionId].status = 'done'; db().agenda[b.sessionId].record = r.id; }
    store.save();
    store.audit(req.user, 'record.added', `${u.displayName}: ${r.type}${r.course ? ' - ' + r.course : ''}`);
    res.json({ ok: true, record: r });
  });

  // ================================================================ practice sessions (spaced repetition)
  const BOX_DAYS = [0, 1, 3, 7, 14, 30];
  function practiceState(p) {
    p.practice = p.practice || { mastery: {}, sessions: [], active: null, answered: 0, correct: 0 };
    return p.practice;
  }
  function masteryStats(c, pr) {
    const pool = courses.practicePool(c);
    const topics = {};
    for (const q of pool) {
      const t = topics[q.topic] = topics[q.topic] || { topic: q.topic, label: c.topics[q.topic], total: 0, seen: 0, mastered: 0 };
      const m = pr.mastery[q.id];
      t.total++;
      if (m) { t.seen++; if (m.b >= 3) t.mastered++; }
    }
    const list = Object.values(topics).map(t => ({ ...t, pct: t.total ? Math.round(t.mastered / t.total * 100) : 0 }));
    const total = pool.length, mastered = list.reduce((a, t) => a + t.mastered, 0), seen = list.reduce((a, t) => a + t.seen, 0);
    const due = pool.filter(q => { const m = pr.mastery[q.id]; return m && Date.now() - m.t >= BOX_DAYS[m.b] * DAY; }).length;
    return { total, seen, mastered, due, pct: total ? Math.round(mastered / total * 100) : 0, topics: list };
  }

  app.get('/api/courses/:id/practice', requireAuth(), (req, res) => {
    const c = courses.get(req.params.id);
    if (!c || !hasCourseAccess(req.user, c)) return bad(res, 'No access', 403);
    const pr = practiceState(store.progressFor(req.user.id, c.id));
    res.json({ ...masteryStats(c, pr), sessions: pr.sessions.slice(-12).reverse(), answered: pr.answered, correct: pr.correct });
  });

  app.post('/api/courses/:id/practice/start', requireAuth(), (req, res) => {
    const c = courses.get(req.params.id);
    if (!c || !hasCourseAccess(req.user, c)) return bad(res, 'No access', 403);
    const pr = practiceState(store.progressFor(req.user.id, c.id));
    const n = [10, 20, 30, 50].includes(Number(req.body.count)) ? Number(req.body.count) : 20;
    const mode = ['smart', 'topic', 'wrong', 'new'].includes(req.body.mode) ? req.body.mode : 'smart';
    let pool = courses.practicePool(c);
    if (mode === 'topic' && c.topics[req.body.topic]) pool = pool.filter(q => q.topic === req.body.topic);
    if (mode === 'wrong') pool = pool.filter(q => { const m = pr.mastery[q.id]; return m && (m.b === 0 || m.w > m.r); });
    if (mode === 'new') pool = pool.filter(q => !pr.mastery[q.id]);
    if (!pool.length) return bad(res, mode === 'wrong' ? 'You have no wrong answers to practise. Well done!' : mode === 'new' ? 'You have seen every question. Try the smart mix.' : 'No practice questions available.');
    // Smart order: due and weak questions first, then new ones, then the rest (spaced repetition, Leitner boxes)
    const rank = q => {
      const m = pr.mastery[q.id];
      if (!m) return 1 + Math.random();
      const overdue = (Date.now() - m.t) / DAY - BOX_DAYS[m.b];
      return overdue >= 0 ? m.b * 0.2 + Math.random() * 0.5 : 3 + m.b + Math.random();
    };
    const picked = courses.shuffle(pool).map(q => [rank(q), q]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
    const qs = courses.shuffle(picked);
    const keys = courses.makeKeys(qs);
    pr.active = { id: newId(), mode, topic: mode === 'topic' ? req.body.topic : null, qids: qs.map(q => q.id), keys, answers: {}, results: {}, ts: Date.now() };
    store.save();
    res.json({ sessionId: pr.active.id, mode, questions: courses.publicQuestions(c, pr.active.qids, keys) });
  });

  app.post('/api/courses/:id/practice/answer', requireAuth(), (req, res) => {
    const c = courses.get(req.params.id);
    if (!c) return bad(res, 'Course not found', 404);
    const pr = practiceState(store.progressFor(req.user.id, c.id));
    const a = pr.active;
    if (!a || a.id !== req.body.sessionId) return bad(res, 'This practice session has ended. Start a new one.', 409);
    const { qid, key } = req.body;
    if (!a.keys[qid] || !a.keys[qid].includes(key)) return bad(res, 'Invalid answer');
    if (a.results[qid] !== undefined) return bad(res, 'Already answered');
    const ok = key === a.keys[qid][0];
    a.answers[qid] = key; a.results[qid] = ok;
    const m = pr.mastery[qid] = pr.mastery[qid] || { b: 0, r: 0, w: 0, t: 0 };
    if (ok) { m.r++; m.b = Math.min(5, m.b + 1); } else { m.w++; m.b = 0; }
    m.t = Date.now();
    pr.answered++; if (ok) pr.correct++;
    store.save();
    const q = c.qById[qid];
    res.json({ ok, correctKey: a.keys[qid][0], explain: q.explain || '', box: m.b });
  });

  app.post('/api/courses/:id/practice/finish', requireAuth(), (req, res) => {
    const c = courses.get(req.params.id);
    if (!c) return bad(res, 'Course not found', 404);
    const pr = practiceState(store.progressFor(req.user.id, c.id));
    const a = pr.active;
    if (!a || a.id !== req.body.sessionId) return bad(res, 'This practice session has ended.', 409);
    const done = Object.keys(a.results);
    const correct = done.filter(q => a.results[q]).length;
    const topics = {};
    for (const qid of done) { const q = c.qById[qid]; if (!q) continue; const t = topics[q.topic] = topics[q.topic] || { topic: q.topic, label: c.topics[q.topic], total: 0, correct: 0 }; t.total++; if (a.results[qid]) t.correct++; }
    const s = { ts: Date.now(), mode: a.mode, topic: a.topic, total: done.length, correct, score: done.length ? Math.round(correct / done.length * 100) : 0 };
    if (done.length) { pr.sessions.push(s); if (pr.sessions.length > 60) pr.sessions.shift(); }
    pr.active = null;
    store.save();
    res.json({ ...s, topics: Object.values(topics).map(t => ({ ...t, pct: Math.round(t.correct / t.total * 100) })), mastery: masteryStats(c, pr) });
  });

  // ================================================================ badges
  const SPECIALS = [
    ['first-flight', 'fa-plane-departure'], ['first-try', 'fa-bullseye'], ['perfect', 'fa-star'], ['practice-10', 'fa-dumbbell'],
    ['practice-500', 'fa-brain'], ['wings-se', 'fa-feather'], ['wings-me', 'fa-feather-pointed'], ['type-rated', 'fa-plane'], ['certified', 'fa-award'],
  ];
  function badgesFor(u) {
    const all = db().progress[u.id] || {};
    const list = [];
    let firstModule = null, firstTry = null, perfect = null, practiceSessions = 0, practiceCorrect = 0, typeRated = null, certified = null;
    const earliest = (a, b) => (a && b ? Math.min(a, b) : a || b || null);
    for (const c of courses.list) {
      const p = all[c.id];
      const started = p && ((p.modules && Object.keys(p.modules).length) || (p.pre && p.pre.attempts.length) || (p.exam && p.exam.attempts.length) || p.checkride);
      if (!started && !hasCourseAccess(studentView(u), c)) continue;
      const mods = p ? c.modules.map(m => p.modules && p.modules[m.id]).filter(Boolean) : [];
      const theory = mods.length === c.modules.length && mods.length ? Math.max(...mods) : null;
      if (mods.length) firstModule = earliest(firstModule, Math.min(...mods));
      const preOk = p && p.pre ? (p.pre.attempts.find(a => a.score >= ctx.PRE_PASS) || {}).ts || (p.pre.passed ? p.pre.attempts[0] && p.pre.attempts[0].ts : null) : null;
      if (p && p.pre && p.pre.attempts.length && p.pre.attempts[0].score >= ctx.PRE_PASS) firstTry = earliest(firstTry, p.pre.attempts[0].ts);
      const ex = p && p.exam ? p.exam.attempts.find(a => a.passed) : null;
      if (p && p.exam) for (const a of p.exam.attempts) if (a.end && a.score === 100) perfect = earliest(perfect, a.end);
      const cr = p && p.checkride && p.checkride.result === 'passed' ? p.checkride.ts : null;
      if (c.track === 'tr' && ex) typeRated = earliest(typeRated, ex.end);
      if (p && p.certificate) certified = earliest(certified, p.certificate.issuedAt);
      if (p && p.practice) { practiceSessions += p.practice.sessions.length; practiceCorrect += p.practice.correct; }
      list.push({ course: c.id, short: c.short, title: c.title, track: c.track, aircraft: c.aircraft, icon: c.icon, stages: { theory, pre: preOk || null, exam: ex ? ex.end : null, checkride: cr }, certificate: p && p.certificate ? p.certificate.no : null });
    }
    const progDone = pid => { const pr = programById(pid); if (!pr || !pr.courses.every(cid => courseCompleted(u.id, cid))) return null; return Math.max(...pr.courses.map(cid => prog(u.id, cid).checkride.ts)); };
    const specialVal = {
      'first-flight': firstModule, 'first-try': firstTry, perfect, 'practice-10': practiceSessions >= 10 ? Date.now() : null, 'practice-500': practiceCorrect >= 500 ? Date.now() : null,
      'wings-se': progDone('se'), 'wings-me': progDone('me'), 'type-rated': typeRated, certified,
    };
    const progress = { 'practice-10': [Math.min(practiceSessions, 10), 10], 'practice-500': [Math.min(practiceCorrect, 500), 500] };
    return { courses: list, specials: SPECIALS.map(([id, icon]) => ({ id, icon, earned: specialVal[id] || null, progress: progress[id] || null })) };
  }

  app.get('/api/staff/students/:uid/badges', requireAuth('staff'), (req, res) => {
    const u = db().users[req.params.uid];
    if (!u) return bad(res, 'Not found', 404);
    res.json(badgesFor(u));
  });

  // ================================================================ certificates
  const SIG_OK = s => typeof s === 'string' && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(s) && s.length < 180000;

  app.post('/api/admin/ceo', requireAuth('exec'), (req, res) => {
    const s = db().settings;
    s.ceo = s.ceo || {};
    if (req.body.name !== undefined) s.ceo.name = str(req.body.name, 60) || 'Jeroen R.';
    if (req.body.title !== undefined) s.ceo.title = str(req.body.title, 60) || 'CEO of vKLM';
    if (req.body.signature === null) s.ceo.signature = null;
    else if (req.body.signature !== undefined) { if (!SIG_OK(req.body.signature)) return bad(res, 'Invalid signature image'); s.ceo.signature = req.body.signature; }
    store.save();
    store.audit(req.user, 'ceo.signature', s.ceo.signature ? 'set' : 'cleared');
    res.json({ ok: true, ceo: s.ceo });
  });

  app.get('/api/staff/my-signature', requireAuth('examiner'), (req, res) => res.json({ signature: req.user.signature || null }));
  app.get('/api/academy/certificate-info', requireAuth('staff'), (req, res) => {
    const c = db().settings.ceo || {};
    res.json({ ceo: { name: c.name, title: c.title }, ceoSigned: !!c.signature });
  });

  app.post('/api/staff/students/:uid/certificate', requireAuth('examiner'), (req, res) => {
    const u = db().users[req.params.uid];
    const c = courses.get(req.body.courseId);
    if (!u || !c) return bad(res, 'Not found', 404);
    const p = store.progressFor(u.id, c.id);
    if (!examPassed(u.id, c.id)) return bad(res, 'The student has not passed the theory exam yet.');
    if (!p.checkride || p.checkride.result !== 'passed') return bad(res, 'Record a passed checkride first.');
    if (p.certificate) return bad(res, 'A certificate has already been issued: ' + p.certificate.no);
    if (u.id === req.user.id) return bad(res, 'You cannot sign your own certificate.');
    const sig = req.body.signature;
    if (!SIG_OK(sig)) return bad(res, 'Please sign in the signature box.');
    const s = db().settings;
    if (!s.ceo || !s.ceo.signature) return bad(res, 'The CEO signature has not been set yet (Beheer → Certificate).');
    s.certSeq = (s.certSeq || 0) + 1;
    const no = `VKLM-FA-${new Date().getFullYear()}-${String(s.certSeq).padStart(4, '0')}`;
    const ex = p.exam.attempts.filter(a => a.passed).sort((a, b) => a.end - b.end)[0];
    p.certificate = {
      no, issuedAt: Date.now(), studentName: u.displayName, studentId: u.id, courseId: c.id, course: c.title, track: c.track, aircraft: c.aircraft,
      examScore: ex ? ex.score : null, examDate: ex ? ex.end : null, checkrideDate: p.checkride.ts,
      examiner: { id: req.user.id, name: req.user.displayName, title: staffTitle(req.user), signature: sig },
      ceo: { name: s.ceo.name, title: s.ceo.title, signature: s.ceo.signature },
    };
    db().certs[no] = { uid: u.id, courseId: c.id };
    if (req.body.remember) req.user.signature = sig;
    store.save();
    store.audit(req.user, 'certificate.issued', `${no} ${u.displayName} - ${c.title}`);
    res.json({ ok: true, no });
  });

  app.post('/api/admin/certificates/:no/revoke', requireAuth('exec'), (req, res) => {
    const ref = db().certs[req.params.no];
    const p = ref && prog(ref.uid, ref.courseId);
    if (!p || !p.certificate) return bad(res, 'Not found', 404);
    p.certificate = null;
    db().certs[req.params.no] = { ...ref, revoked: Date.now(), by: req.user.displayName };
    store.save();
    store.audit(req.user, 'certificate.revoked', req.params.no);
    res.json({ ok: true });
  });

  // Full certificate for the student and staff; anyone can verify a number (without signatures)
  app.get('/api/certificates/:no', wrap(async (req, res) => {
    const ref = db().certs[req.params.no];
    const p = ref && prog(ref.uid, ref.courseId);
    if (!ref) return res.status(404).json({ valid: false, error: 'Certificate not found' });
    if (ref.revoked || !p || !p.certificate) return res.json({ valid: false, revoked: true, no: req.params.no });
    const cert = p.certificate;
    const u = req.session && req.session.uid ? await syncUser(req.session.uid, false) : null;
    if (u && (u.id === ref.uid || isStaff(u))) return res.json({ valid: true, full: true, ...cert });
    res.json({ valid: true, full: false, no: cert.no, studentName: cert.studentName, course: cert.course, issuedAt: cert.issuedAt, examiner: cert.examiner.name });
  }));

  // Seed demo data: a mentor for the demo students
  if (discord.isDemo()) {
    const d = db();
    for (const [sid, mid] of [['100000000000000003', '100000000000000011'], ['100000000000000004', '100000000000000011'], ['100000000000000005', '100000000000000010']]) {
      const m = d.demoMembers[mid];
      if (d.users[sid] && !d.users[sid].mentor && m) d.users[sid].mentor = { id: m.id, displayName: m.displayName, avatar: m.avatar, title: m.roles.includes('sfi') ? 'Senior Flight Instructor' : 'Flight Instructor', since: Date.now() };
    }
    store.save();
  }
};
