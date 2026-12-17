// vKLM Virtual Airline website + Flight Academy learning environment + Staff backend
// Runs two ways with the same code:
//  - Node.js:            "npm start" (settings from .env, data in data/db.json)
//  - Cloudflare Workers: worker.js loads this file (settings from Cloudflare Secrets, data in a Durable Object)
const IS_WORKER = !!globalThis.__VKLM_WORKER__;
if (!IS_WORKER) require('dotenv').config();
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const express = require('express');
const cookieSession = require('cookie-session');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');

const store = require('./lib/store');
const discord = require('./lib/discord');
const courses = require('./lib/courses');
const DOCS = require('./lib/docs');

const PORT = process.env.PORT || 3000;
const PRE_PASS = 70;   // pre-quiz pass mark (%)
const EXAM_PASS = 80;  // exam pass mark (%)
// ---------------------------------------------------------------- security settings (see HANDLEIDING.md, chapter 10)
// On Cloudflare, read NODE_ENV from the Worker settings (the bundler fills process.env.NODE_ENV in by itself)
const PROD = (IS_WORKER ? globalThis.__VKLM_ENV__.NODE_ENV : process.env.NODE_ENV) === 'production';
const COOKIE_SECURE = String(process.env.COOKIE_SECURE).toLowerCase() === 'true';
const REQUIRE_STAFF_2FA = String(process.env.REQUIRE_STAFF_2FA).toLowerCase() !== 'false';   // default: on
const STAFF_SESSION_MS = (parseFloat(process.env.STAFF_SESSION_HOURS) || 12) * 3600e3;         // default: 12 hours
const ALLOW_BOT_STAFF_ROLES = String(process.env.ALLOW_BOT_STAFF_ROLES).toLowerCase() === 'true'; // default: off
const ROLE_TTL_STUDENT = 5 * 60 * 1000; // students: re-check Discord roles every 5 minutes
const ROLE_TTL_STAFF = 60 * 1000;       // staff: every minute
const SECRET = process.env.SESSION_SECRET || '';
const WEAK_SECRET = SECRET.length < 32 || /change|secret|test/i.test(SECRET);

function fatal(msg) {
  console.error('\n[security] ' + msg + ' The server will not start.\n');
  if (IS_WORKER) throw new Error(msg);
  process.exit(1);
}
if (PROD && discord.isDemo()) fatal('DEMO_MODE=true is not allowed with NODE_ENV=production. Set DEMO_MODE=false.');
if (PROD && WEAK_SECRET) fatal('SESSION_SECRET is missing or too weak (use at least 32 random characters).');
if (WEAK_SECRET) console.warn('[security] Warning: SESSION_SECRET is weak. Fine for local testing, not for production.');

store.load();
courses.load();
if (discord.isDemo()) seedDemo();

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
// Security headers. The CSP only allows our own scripts; fonts and icons come from Google Fonts and cdnjs.
// 'unsafe-inline' for scripts is needed for the onclick handlers in the existing website (index.html).
app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      scriptSrcAttr: ["'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://cdnjs.cloudflare.com', 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'data:', 'https://cdnjs.cloudflare.com', 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'https://cdn.discordapp.com', 'https://basemaps.cartocdn.com', 'https://*.basemaps.cartocdn.com', 'https://tile.openstreetmap.org'],
      connectSrc: ["'self'"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      upgradeInsecureRequests: COOKIE_SECURE ? [] : null,
    },
  },
  crossOriginEmbedderPolicy: false,
  hsts: COOKIE_SECURE ? { maxAge: 15552000 } : false,
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' }, // map tiles (OpenStreetMap) need the site origin as referer
}));
app.use('/api/admin/restore', express.json({ limit: '50mb' }));
app.use(express.json({ limit: '200kb' }));
app.use((req, res, next) => { if (req.body === undefined) req.body = {}; next(); });
app.use(cookieSession({
  name: 'vklm_session',
  keys: [SECRET || 'local-demo-only-secret'],
  maxAge: 7 * 24 * 60 * 60 * 1000,
  sameSite: 'lax',
  httpOnly: true,
  secure: COOKIE_SECURE,
}));

// Rate limiting: protects login and the API against abuse. Not applied to local demo testing.
const isLoopback = req => ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.ip);
const skipLocalDemo = req => discord.isDemo() && isLoopback(req);
const limitMsg = msg => ({ error: msg });
app.use('/auth', rateLimit({ windowMs: 15 * 60e3, limit: 30, standardHeaders: 'draft-7', legacyHeaders: false, skip: skipLocalDemo, message: limitMsg('Too many login attempts. Try again in 15 minutes.') }));
app.use('/api', rateLimit({ windowMs: 60e3, limit: 150, standardHeaders: 'draft-7', legacyHeaders: false, skip: skipLocalDemo, message: limitMsg('Too many requests. Wait a minute and try again.') }));


// ---------------------------------------------------------------- helpers
// Staff rights need the Discord role AND (by default) two-factor authentication on the Discord account.
//  exec    Executive Staff           - everything, incl. Beheer (administration)
//  academy Academy Management        - applications, roles, instructors, type ratings, exams
//  sfi     Senior Flight Instructor  - examiner: opens exams, checkrides, signs certificates, teaches
//  fi      Flight Instructor         - teaches: students, questions, agenda, training records
const STAFF_ROLES = ['exec', 'academy', 'sfi', 'fi'];
const STUDENT_ROLES = ['se', 'me', 'tr'];
const hasStaffRole = u => !!u && u.roles.some(r => STAFF_ROLES.includes(r));
const staff2faOk = u => !REQUIRE_STAFF_2FA || !!u.mfa;
const isStaff = u => hasStaffRole(u) && staff2faOk(u);
const isExec = u => isStaff(u) && u.roles.includes('exec');
const isManagement = u => isStaff(u) && (u.roles.includes('exec') || u.roles.includes('academy'));
const isExaminer = u => isStaff(u) && u.roles.some(r => ['exec', 'academy', 'sfi'].includes(r));
const studentView = u => ({ ...u, roles: u.roles.filter(r => !STAFF_ROLES.includes(r)) }); // a member as a student, without staff rights

function staffTitle(u) {
  if (u.roles.includes('exec')) return 'Executive Staff';
  if (u.roles.includes('academy')) return 'Academy Management';
  if (u.roles.includes('sfi')) return 'Senior Flight Instructor';
  if (u.roles.includes('fi')) return 'Flight Instructor';
  return '';
}

function publicUser(u) {
  return {
    id: u.id, username: u.username, displayName: u.displayName, avatar: u.avatar, roles: u.roles, typeRatings: u.typeRatings || [],
    isStaff: isStaff(u), isExec: isExec(u), isManagement: isManagement(u), isExaminer: isExaminer(u), title: staffTitle(u),
    needs2fa: hasStaffRole(u) && !staff2faOk(u), mentor: u.mentor || null,
  };
}

function upsertUser(profile) {
  const db = store.db;
  const u = db.users[profile.id] || { id: profile.id, typeRatings: [], notes: '', firstSeen: Date.now() };
  Object.assign(u, { username: profile.username, displayName: profile.displayName, avatar: profile.avatar, roles: profile.roles, rolesSyncedAt: Date.now() });
  db.users[profile.id] = u;
  store.save();
  return u;
}

async function syncUser(uid, force) {
  const u = store.db.users[uid];
  if (!u) return null;
  const ttl = hasStaffRole(u) ? ROLE_TTL_STAFF : ROLE_TTL_STUDENT;
  if (!force && Date.now() - (u.rolesSyncedAt || 0) < ttl) return u;
  try {
    const m = await discord.getMember(uid);
    if (m) upsertUser(m);
    else { u.roles = []; u.rolesSyncedAt = Date.now(); store.save(); }
  } catch (e) {
    console.warn('[roles] sync failed for', uid, e.message);
  }
  return store.db.users[uid];
}

async function currentUser(req) {
  if (!req.session || !req.session.uid) return null;
  const u = await syncUser(req.session.uid, false);
  if (!u) return null;
  // Staff sessions are short: after STAFF_SESSION_HOURS the staff member must log in again
  if (hasStaffRole(u) && (!req.session.loginAt || Date.now() - req.session.loginAt > STAFF_SESSION_MS)) {
    req.session = null;
    return null;
  }
  if (Date.now() - (u.lastSeen || 0) > 60000) { u.lastSeen = Date.now(); store.save(); }
  return u;
}

const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

function requireAuth(level) {
  return wrap(async (req, res, next) => {
    // Simple CSRF protection: state-changing API calls must come from our own pages.
    if (req.method !== 'GET' && req.get('X-Requested-With') !== 'vKLM') return res.status(403).json({ error: 'Bad request origin' });
    const u = await currentUser(req);
    if (!u) return res.status(401).json({ error: 'Not logged in' });
    if (level === 'staff' && !isStaff(u)) return res.status(403).json({ error: 'Staff only' });
    if (level === 'exec' && !isExec(u)) return res.status(403).json({ error: 'Executive Staff only' });
    if (level === 'management' && !isManagement(u)) return res.status(403).json({ error: 'Academy Management only' });
    if (level === 'examiner' && !isExaminer(u)) return res.status(403).json({ error: 'Examiners only (Senior Flight Instructor or Academy Management)' });
    req.user = u;
    next();
  });
}

// ---------------------------------------------------------------- site status: academy closed / maintenance mode
// Set by Executive Staff (staff dashboard > Website). Staff keep full access, so they can prepare and switch it off again.
const siteStatus = () => {
  const st = store.db.settings, pick = v => ({ on: !!(v && v.on), message: (v && v.message) || '' });
  return { maintenance: pick(st.maintenance), academyClosed: pick(st.academyClosed) };
};
const ACADEMY_API = /^\/api\/(courses|enroll|academy|flags|agenda|records)(\/|$)/;
app.use(wrap(async (req, res, next) => {
  if (!ACADEMY_API.test(req.path)) return next();
  const st = siteStatus();
  if (!st.maintenance.on && !st.academyClosed.on) return next();
  if (isStaff(await currentUser(req))) return next();
  res.status(503).json({ error: st.maintenance.on ? 'The website is in maintenance. Please try again later.' : 'The academy is temporarily unavailable.', code: st.maintenance.on ? 'maintenance' : 'academy_closed' });
}));
app.get('/api/public/site-status', wrap(async (req, res) => {
  res.set('Cache-Control', 'no-store');
  const st = siteStatus();
  const bypass = (st.maintenance.on || st.academyClosed.on) && req.session && req.session.uid ? isStaff(await currentUser(req)) : false;
  res.json({ ...st, bypass });
}));
app.post('/api/admin/site-status', requireAuth('exec'), (req, res) => {
  const clean = v => ({ on: !!(v && v.on === true), message: String((v && v.message) || '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, 500) });
  const db = store.db.settings;
  if (req.body.maintenance) db.maintenance = clean(req.body.maintenance);
  if (req.body.academyClosed) db.academyClosed = clean(req.body.academyClosed);
  store.save();
  const st = siteStatus();
  store.audit(req.user, 'site.status', `maintenance ${st.maintenance.on ? 'ON' : 'off'}, academy ${st.academyClosed.on ? 'CLOSED' : 'open'}`);
  res.json(st);
});

function courseEnabled(c) {
  const s = store.db.settings.courses[c.id];
  return !s || s.enabled !== false;
}

function hasCourseAccess(u, c) {
  if (isStaff(u)) return true;
  if (!courseEnabled(c)) return false;
  if (c.track === 'tr') return u.roles.includes('tr') && (u.typeRatings || []).includes(c.id);
  return u.roles.includes(c.track);
}

function hasDocAccess(u, d) {
  if (isStaff(u)) return true;
  const academy = ['se', 'me', 'tr'].some(r => u.roles.includes(r));
  if (d.access === 'all') return academy;
  if (typeof d.access === 'string') return u.roles.includes(d.access);
  return u.roles.includes('tr') && d.access.some(cid => (u.typeRatings || []).includes(cid));
}

function examState(u, c, p) {
  const s = store.db.settings;
  const open = p.exam.open && (!p.exam.open.expires || p.exam.open.expires > Date.now()) ? p.exam.open : null;
  const passed = p.exam.attempts.some(a => a.passed);
  let status = 'locked';
  if (passed) status = 'passed';
  else if (p.exam.active) status = 'active';
  else if (!p.pre.passed) status = 'needs-prequiz';
  else if (open) status = 'open';
  else status = 'waiting';
  return { status, open, passed, questions: s.examQuestions, minutes: s.examMinutes, passMark: EXAM_PASS };
}

function courseSummary(u, c) {
  const p = store.progressFor(u.id, c.id);
  const done = c.modules.filter(m => p.modules[m.id]).length;
  return {
    id: c.id, track: c.track, title: c.title, short: c.short, aircraft: c.aircraft, icon: c.icon, description: c.description,
    prerequisite: c.prerequisite || null, enabled: courseEnabled(c),
    access: hasCourseAccess(u, c),
    modules: { done, total: c.modules.length },
    pre: { best: p.pre.best, passed: p.pre.passed, attempts: p.pre.attempts.length, passMark: PRE_PASS },
    exam: examState(u, c, p),
    checkride: p.checkride || null,
    certificateNo: p.certificate ? p.certificate.no : null,
  };
}

// Finish an exam attempt (on submit or when the time is up)
function finishExam(uid, c, p, reason) {
  const a = p.exam.attempts.find(x => x.id === p.exam.active);
  if (!a) { p.exam.active = null; return null; }
  const r = courses.grade(c, a.qids, a.keys, a.answers || {});
  Object.assign(a, { end: Date.now(), score: r.score, correct: r.correct, total: r.total, topics: r.topics, passed: r.score >= EXAM_PASS, endReason: reason });
  p.exam.active = null;
  p.exam.open = null; // one attempt per opening: the trainer opens the exam again for a retake
  store.save();
  const u = store.db.users[uid];
  store.audit(u, a.passed ? 'exam.passed' : 'exam.failed', `${c.title}: ${r.score}%`);
  return a;
}

function checkExamTimeout(uid, c, p) {
  if (!p.exam.active) return;
  const a = p.exam.attempts.find(x => x.id === p.exam.active);
  if (a && Date.now() > a.deadline + 15000) finishExam(uid, c, p, 'time');
}

// ---------------------------------------------------------------- auth routes
const safeNext = n => (typeof n === 'string' && /^\/(academy|staff)?$/.test(n.split('?')[0]) ? n : '/academy');

app.get('/auth/login', (req, res) => {
  const next = safeNext(req.query.next);
  if (discord.isDemo()) return res.redirect('/auth/demo?next=' + encodeURIComponent(next));
  const state = crypto.randomBytes(16).toString('hex');
  req.session.oauthState = state;
  req.session.next = next;
  res.redirect(discord.authorizeUrl(state));
});

app.get('/auth/callback', wrap(async (req, res) => {
  const { code, state, error } = req.query;
  const next = safeNext(req.session.next);
  if (error) return res.redirect(next + '?login=cancelled');
  if (!code || !state || state !== req.session.oauthState) return res.redirect(next + '?login=invalid');
  req.session.oauthState = null;
  const du = await discord.exchangeCode(code);
  const member = await discord.getMember(du.id);
  if (!member) {
    req.session = null;
    return res.redirect(next + '?login=not-in-server');
  }
  const u = upsertUser(member);
  u.mfa = !!du.mfa_enabled; // Discord tells us whether the account has two-factor authentication
  store.save();
  req.session.uid = member.id;
  req.session.loginAt = Date.now();
  store.audit(u, 'login', `${next}${hasStaffRole(u) && !u.mfa ? ' (staff without 2FA: no staff rights)' : ''}`);
  res.redirect(next);
}));

// Demo login: only when DEMO_MODE=true AND the request comes from this computer (localhost)
function demoGuard(req, res, next) {
  if (!discord.isDemo()) return res.status(404).send('Not found');
  if (!isLoopback(req)) return res.status(403).send('Demo mode only works on localhost.');
  next();
}
app.get('/auth/demo', demoGuard, wrap(async (req, res) => sendPage(res, 'demo-login.html')));
app.get('/api/demo/members', demoGuard, (req, res) => res.json(Object.values(store.db.demoMembers)));
app.post('/auth/demo', demoGuard, (req, res) => {
  const m = store.db.demoMembers[req.body.id];
  if (!m) return res.status(400).json({ error: 'Unknown demo member' });
  const u = upsertUser(m);
  u.mfa = m.mfa !== false;
  store.save();
  req.session.uid = m.id;
  req.session.loginAt = Date.now();
  res.json({ ok: true, next: safeNext(req.body.next) });
});

app.post('/auth/logout', (req, res) => { req.session = null; res.json({ ok: true }); });

// ---------------------------------------------------------------- student API
app.get('/api/me', wrap(async (req, res) => {
  const u = await currentUser(req);
  res.json({ user: u ? publicUser(u) : null, demo: discord.isDemo(), features: { botStaffRoles: ALLOW_BOT_STAFF_ROLES } });
}));

app.get('/api/courses', requireAuth(), (req, res) => {
  const list = courses.list.filter(c => isStaff(req.user) || courseEnabled(c)).map(c => courseSummary(req.user, c));
  const docs = DOCS.map(d => ({ id: d.id, title: d.title, group: d.group, access: hasDocAccess(req.user, d) }));
  res.json({ tracks: courses.TRACKS, courses: list, docs, passMarks: { pre: PRE_PASS, exam: EXAM_PASS } });
});

app.get('/api/courses/:id', requireAuth(), (req, res) => {
  const c = courses.get(req.params.id);
  if (!c) return res.status(404).json({ error: 'Course not found' });
  if (!hasCourseAccess(req.user, c)) return res.status(403).json({ error: 'No access to this course' });
  const p = store.progressFor(req.user.id, c.id);
  checkExamTimeout(req.user.id, c, p);
  res.json({
    ...courseSummary(req.user, c),
    topics: c.topics,
    modules: c.modules.map(m => lessonSummary(c, m, p)),
    documents: DOCS.filter(d => (c.documents || []).includes(d.id)).map(d => ({ id: d.id, title: d.title, access: hasDocAccess(req.user, d) })),
    preHistory: p.pre.attempts.slice(-10).reverse().map(a => ({ ts: a.ts, score: a.score, weak: a.weak })),
    examHistory: p.exam.attempts.filter(a => a.end).map(a => ({ ts: a.end, score: a.score, passed: a.passed, topics: a.topics })).reverse(),
  });
});

// ---------------------------------------------------------------- lessons
// A lesson (module) is a long study text over several pages. The student's page and study time are saved,
// so they can pause and continue later. A lesson is completed with a test of 10 random questions (70%).
const LESSON_TEST_QUESTIONS = 10;
const LESSON_PASS = 70;
const lessonPool = (c, m) => c.questions.filter(q => q.topic === m.topic && (q.pool === 'pre' || q.pool === 'practice'));
function lessonSummary(c, m, p) {
  const pos = (p.pos || {})[m.id] || {};
  const test = (p.tests || {})[m.id] || null;
  return {
    id: m.id, title: m.title, topic: m.topic, minutes: m.minutes, pages: m.steps.length, words: m.words || 0, done: !!p.modules[m.id],
    pos: { step: pos.step || 0, reached: pos.reached || 0, secs: pos.secs || 0 }, test: test ? { best: test.best, tries: test.attempts.length } : null,
    poolSize: lessonPool(c, m).length,
  };
}
function lessonAccess(req, res) {
  const c = courses.get(req.params.id);
  if (!c || !hasCourseAccess(req.user, c)) { res.status(403).json({ error: 'No access' }); return null; }
  const m = c.modules.find(x => x.id === req.params.mid);
  if (!m) { res.status(404).json({ error: 'Lesson not found' }); return null; }
  return { c, m, p: store.progressFor(req.user.id, c.id) };
}

app.get('/api/courses/:id/modules/:mid', requireAuth(), (req, res) => {
  const a = lessonAccess(req, res); if (!a) return;
  res.json({ ...lessonSummary(a.c, a.m, a.p), steps: a.m.steps });
});

// Save the page the student is on and the active study time (sent every minute and on every page change)
app.post('/api/courses/:id/modules/:mid/position', requireAuth(), (req, res) => {
  const a = lessonAccess(req, res); if (!a) return;
  const { m, p } = a;
  p.pos = p.pos || {};
  const pos = p.pos[m.id] = p.pos[m.id] || { step: 0, reached: 0, secs: 0 };
  const step = Math.max(0, Math.min(m.steps.length - 1, parseInt(req.body.step, 10) || 0));
  pos.step = step;
  pos.reached = Math.max(pos.reached || 0, step);
  pos.secs = (pos.secs || 0) + Math.max(0, Math.min(120, parseInt(req.body.secs, 10) || 0));
  pos.ts = Date.now();
  store.save();
  res.json({ ok: true, pos });
});

app.post('/api/courses/:id/modules/:mid/test/start', requireAuth(), (req, res) => {
  const a = lessonAccess(req, res); if (!a) return;
  const { c, m, p } = a;
  const pos = (p.pos || {})[m.id] || {};
  if ((pos.reached || 0) < m.steps.length - 1) return res.status(400).json({ error: 'Read the whole lesson first: the test unlocks on the last page.' });
  let pool = lessonPool(c, m);
  if (pool.length < LESSON_TEST_QUESTIONS) pool = pool.concat(courses.shuffle(courses.practicePool(c).filter(q => !pool.includes(q))).slice(0, LESSON_TEST_QUESTIONS - pool.length));
  // prefer questions this student has not seen in earlier lesson tests, then random
  const seen = new Set(((p.tests || {})[m.id] || { seenQ: [] }).seenQ || []);
  const qs = courses.shuffle(pool).sort((x, y) => seen.has(x.id) - seen.has(y.id)).slice(0, LESSON_TEST_QUESTIONS);
  const keys = courses.makeKeys(qs);
  const ordered = courses.shuffle(qs);
  p.lessonTest = { mid: m.id, id: crypto.randomBytes(8).toString('hex'), qids: ordered.map(q => q.id), keys, ts: Date.now() };
  store.save();
  res.json({ testId: p.lessonTest.id, passMark: LESSON_PASS, questions: courses.publicQuestions(c, p.lessonTest.qids, keys) });
});

app.post('/api/courses/:id/modules/:mid/test/submit', requireAuth(), (req, res) => {
  const a = lessonAccess(req, res); if (!a) return;
  const { c, m, p } = a;
  const t = p.lessonTest;
  if (!t || t.mid !== m.id || t.id !== req.body.testId) return res.status(409).json({ error: 'This test has expired. Start the lesson test again.' });
  p.lessonTest = null;
  const r = courses.grade(c, t.qids, t.keys, req.body.answers || {});
  const passed = r.score >= LESSON_PASS;
  p.tests = p.tests || {};
  const rec = p.tests[m.id] = p.tests[m.id] || { best: 0, attempts: [], seenQ: [] };
  rec.attempts.push({ ts: Date.now(), score: r.score });
  if (rec.attempts.length > 30) rec.attempts.shift();
  rec.best = Math.max(rec.best || 0, r.score);
  rec.seenQ = [...new Set([...(rec.seenQ || []), ...t.qids])].slice(-300);
  // feed the answers into the practice mastery (spaced repetition)
  p.practice = p.practice || { mastery: {}, sessions: [], active: null, answered: 0, correct: 0 };
  for (const d of r.detail) { const mm = p.practice.mastery[d.id] = p.practice.mastery[d.id] || { b: 0, r: 0, w: 0, t: 0 }; if (d.ok) { mm.r++; mm.b = Math.min(5, mm.b + 1); } else { mm.w++; mm.b = 0; } mm.t = Date.now(); }
  const first = passed && !p.modules[m.id];
  if (passed && !p.modules[m.id]) p.modules[m.id] = Date.now();
  store.save();
  if (first) store.audit(req.user, 'lesson.passed', `${c.title} - ${m.title}: ${r.score}%`);
  res.json({ ...r, passed, passMark: LESSON_PASS, done: c.modules.filter(x => p.modules[x.id]).length, total: c.modules.length });
});

// Pre-quiz: unlimited attempts, graded on the server, full feedback
app.post('/api/courses/:id/prequiz/start', requireAuth(), (req, res) => {
  const c = courses.get(req.params.id);
  if (!c || !hasCourseAccess(req.user, c)) return res.status(403).json({ error: 'No access' });
  const qs = courses.pickQuestions(c, 'pre', store.db.settings.preQuestions);
  const keys = courses.makeKeys(qs);
  const token = crypto.randomBytes(12).toString('hex');
  const pending = store.db.pending;
  for (const [k, v] of Object.entries(pending)) if (Date.now() - v.ts > 6 * 3600e3) delete pending[k];
  pending[token] = { uid: req.user.id, courseId: c.id, qids: qs.map(q => q.id), keys, ts: Date.now() };
  store.save();
  res.json({ token, passMark: PRE_PASS, questions: courses.publicQuestions(c, qs.map(q => q.id), keys) });
});

app.post('/api/courses/:id/prequiz/submit', requireAuth(), (req, res) => {
  const c = courses.get(req.params.id);
  const pend = store.db.pending[req.body.token];
  if (!c || !pend || pend.uid !== req.user.id || pend.courseId !== c.id) return res.status(400).json({ error: 'Quiz session expired. Start the pre-quiz again.' });
  delete store.db.pending[req.body.token];
  const r = courses.grade(c, pend.qids, pend.keys, req.body.answers || {});
  const weak = r.topics.filter(t => t.pct < PRE_PASS).map(t => t.topic);
  const p = store.progressFor(req.user.id, c.id);
  const passed = r.score >= PRE_PASS;
  p.pre.attempts.push({ ts: Date.now(), score: r.score, weak });
  if (p.pre.attempts.length > 50) p.pre.attempts.shift();
  p.pre.best = Math.max(p.pre.best || 0, r.score);
  const first = passed && !p.pre.passed;
  if (passed) p.pre.passed = true;
  store.save();
  if (first) store.audit(req.user, 'prequiz.passed', `${c.title}: ${r.score}%`);
  const weakModules = c.modules.filter(m => weak.includes(m.topic)).map(m => ({ id: m.id, title: m.title, topic: m.topic }));
  res.json({ ...r, passed, passMark: PRE_PASS, weak, weakModules });
});

// Exam: only when the trainer has opened it, one attempt per opening, timed, graded on the server
app.post('/api/courses/:id/exam/start', requireAuth(), (req, res) => {
  const c = courses.get(req.params.id);
  if (!c || !hasCourseAccess(req.user, c)) return res.status(403).json({ error: 'No access' });
  const p = store.progressFor(req.user.id, c.id);
  checkExamTimeout(req.user.id, c, p);
  let a = p.exam.active && p.exam.attempts.find(x => x.id === p.exam.active);
  if (!a) {
    const st = examState(req.user, c, p);
    if (st.status === 'passed') return res.status(400).json({ error: 'You already passed this exam.' });
    if (st.status === 'needs-prequiz') return res.status(400).json({ error: `Pass the pre-quiz (${PRE_PASS}% or more) first.` });
    if (st.status !== 'open') return res.status(400).json({ error: 'The exam is not open. Ask your trainer to open it.' });
    const s = store.db.settings;
    const qs = courses.pickQuestions(c, 'exam', s.examQuestions);
    a = { id: crypto.randomBytes(8).toString('hex'), start: Date.now(), deadline: Date.now() + s.examMinutes * 60000, qids: qs.map(q => q.id), keys: courses.makeKeys(qs), answers: {}, openedBy: p.exam.open.byName };
    p.exam.attempts.push(a);
    p.exam.active = a.id;
    store.save();
    store.audit(req.user, 'exam.started', c.title);
  }
  res.json({ attemptId: a.id, deadline: a.deadline, now: Date.now(), passMark: EXAM_PASS, answers: a.answers, questions: courses.publicQuestions(c, a.qids, a.keys) });
});

app.post('/api/courses/:id/exam/answer', requireAuth(), (req, res) => {
  const c = courses.get(req.params.id);
  if (!c) return res.status(404).json({ error: 'Course not found' });
  const p = store.progressFor(req.user.id, c.id);
  checkExamTimeout(req.user.id, c, p);
  const a = p.exam.active && p.exam.attempts.find(x => x.id === p.exam.active);
  if (!a || a.id !== req.body.attemptId) return res.status(409).json({ error: 'This exam attempt has ended.', ended: true });
  const { qid, key } = req.body;
  if (!a.keys[qid] || !a.keys[qid].includes(key)) return res.status(400).json({ error: 'Invalid answer' });
  a.answers[qid] = key;
  store.save();
  res.json({ ok: true, saved: Object.keys(a.answers).length });
});

app.post('/api/courses/:id/exam/submit', requireAuth(), (req, res) => {
  const c = courses.get(req.params.id);
  if (!c) return res.status(404).json({ error: 'Course not found' });
  const p = store.progressFor(req.user.id, c.id);
  const active = p.exam.active && p.exam.attempts.find(x => x.id === p.exam.active);
  let a;
  if (active && active.id === req.body.attemptId) {
    for (const [qid, key] of Object.entries(req.body.answers || {})) if (active.keys[qid] && active.keys[qid].includes(key) && Date.now() <= active.deadline + 15000) active.answers[qid] = key;
    a = finishExam(req.user.id, c, p, Date.now() > active.deadline ? 'time' : 'submitted');
  } else {
    a = p.exam.attempts.find(x => x.id === req.body.attemptId && x.end);
  }
  if (!a) return res.status(400).json({ error: 'Exam attempt not found' });
  // Students see their score and topics, not the correct answers (protects the exam pool)
  res.json({ score: a.score, correct: a.correct, total: a.total, passed: a.passed, passMark: EXAM_PASS, topics: a.topics, endReason: a.endReason });
});

app.get('/api/docs/:id', requireAuth(), wrap(async (req, res) => {
  const d = DOCS.find(x => x.id === req.params.id);
  if (!d) return res.status(404).send('Not found');
  if (!hasDocAccess(req.user, d)) return res.status(403).send('No access');
  const disposition = `${req.query.download ? 'attachment' : 'inline'}; filename="${d.file}"`;
  if (IS_WORKER) {
    // On Cloudflare the handbooks live in dist/docs-private: not reachable from outside, only through this check
    const r = await globalThis.__VKLM_ENV__.ASSETS.fetch(new Request('https://assets.local/docs-private/' + encodeURIComponent(d.file)));
    if (!r.ok) return res.status(404).send('File missing on the server: ' + d.file);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', disposition);
    res.setHeader('Cache-Control', 'private, no-store');
    return res.end(Buffer.from(await r.arrayBuffer()));
  }
  const f = path.join(__dirname, 'documents', d.file);
  if (!fs.existsSync(f)) return res.status(404).send('File missing on the server: ' + d.file);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', disposition);
  res.setHeader('Cache-Control', 'private, no-store');
  fs.createReadStream(f).pipe(res);
}));

// ---------------------------------------------------------------- staff API (Executive Staff + Academy)
function studentRow(u) {
  const per = courses.list.filter(c => hasCourseAccess(studentView(u), c) || (store.db.progress[u.id] || {})[c.id]).map(c => {
    const s = courseSummary(u, c);
    return { id: c.id, short: c.short, modules: s.modules, pre: s.pre, exam: s.exam.status, checkride: s.checkride };
  });
  return { ...publicUser(u), notes: u.notes || '', firstSeen: u.firstSeen, lastSeen: u.lastSeen, rolesSyncedAt: u.rolesSyncedAt, unlocked: u.unlocked || [], courses: per,
    openFlags: (store.db.flags[u.id] || []).filter(f => f.status === 'open').length };
}

app.get('/api/staff/overview', requireAuth('staff'), (req, res) => res.json(store.peek(() => {
  const users = Object.values(store.db.users);
  const students = users.filter(u => ['se', 'me', 'tr'].some(r => u.roles.includes(r)));
  const ready = [], openExams = [], recent = [];
  for (const u of students) {
    for (const c of courses.list) {
      const p = (store.db.progress[u.id] || {})[c.id];
      if (!p) continue;
      const st = examState(u, c, store.progressFor(u.id, c.id));
      if (st.status === 'waiting') ready.push({ uid: u.id, name: u.displayName, avatar: u.avatar, course: c.short, courseId: c.id, pre: p.pre.best });
      if (st.status === 'open' || st.status === 'active') openExams.push({ uid: u.id, name: u.displayName, avatar: u.avatar, course: c.short, courseId: c.id, status: st.status, expires: st.open && st.open.expires });
      for (const a of p.exam.attempts.filter(x => x.end)) recent.push({ uid: u.id, name: u.displayName, avatar: u.avatar, course: c.short, courseId: c.id, score: a.score, passed: a.passed, ts: a.end });
    }
  }
  recent.sort((a, b) => b.ts - a.ts);
  return {
    counts: {
      students: students.length,
      se: students.filter(u => u.roles.includes('se')).length,
      me: students.filter(u => u.roles.includes('me')).length,
      tr: students.filter(u => u.roles.includes('tr')).length,
      ready: ready.length, open: openExams.length,
    },
    ready, openExams, recent: recent.slice(0, 15),
  };
})));

app.get('/api/staff/students', requireAuth('staff'), (req, res) => {
  res.json(store.peek(() => {
    const all = Object.values(store.db.users).filter(u => STUDENT_ROLES.some(r => u.roles.includes(r)) || store.db.progress[u.id] || store.db.enroll[u.id]);
    return all.sort((a, b) => a.displayName.localeCompare(b.displayName)).map(studentRow);
  }));
});

app.get('/api/staff/students/:uid', requireAuth('staff'), wrap(async (req, res) => {
  const u = await syncUser(req.params.uid, !!req.query.sync);
  if (!u) return res.status(404).json({ error: 'Student not found' });
  const detail = courses.list.map(c => {
    const p = store.progressFor(u.id, c.id);
    checkExamTimeout(u.id, c, p);
    const s = courseSummary(u, c);
    return {
      ...s, studentAccess: hasCourseAccess(studentView(u), c), certificate: p.certificate || null,
      typeRatingEnabled: (u.typeRatings || []).includes(c.id),
      preAttempts: p.pre.attempts.slice(-10).reverse(),
      examAttempts: p.exam.attempts.filter(a => a.end).map(a => ({ id: a.id, start: a.start, end: a.end, score: a.score, passed: a.passed, topics: a.topics, endReason: a.endReason, openedBy: a.openedBy })).reverse(),
      moduleList: c.modules.map(m => ({ id: m.id, title: m.title, done: p.modules[m.id] || null })),
    };
  });
  res.json({ student: studentRow(u), courses: detail });
}));

app.get('/api/staff/students/:uid/attempts/:courseId/:aid', requireAuth('staff'), (req, res) => {
  const c = courses.get(req.params.courseId);
  const p = c && (store.db.progress[req.params.uid] || {})[c.id];
  const a = p && p.exam.attempts.find(x => x.id === req.params.aid && x.end);
  if (!a) return res.status(404).json({ error: 'Attempt not found' });
  const r = courses.grade(c, a.qids, a.keys, a.answers || {});
  res.json({ course: c.title, ...r, start: a.start, end: a.end, passed: a.passed, endReason: a.endReason });
});

app.post('/api/staff/students/:uid/exam', requireAuth('examiner'), (req, res) => {
  const u = store.db.users[req.params.uid];
  const c = courses.get(req.body.courseId);
  if (!u || !c) return res.status(404).json({ error: 'Not found' });
  const p = store.progressFor(u.id, c.id);
  if (req.body.action === 'open') {
    if (!p.pre.passed) return res.status(400).json({ error: `The student has not passed the pre-quiz (${PRE_PASS}%) yet.` });
    if (p.exam.attempts.some(a => a.passed)) return res.status(400).json({ error: 'The student already passed this exam.' });
    const days = Math.min(Math.max(parseInt(req.body.days, 10) || store.db.settings.examOpenDays, 1), 60);
    p.exam.open = { by: req.user.id, byName: req.user.displayName, ts: Date.now(), expires: Date.now() + days * 86400e3 };
    store.audit(req.user, 'exam.opened', `${u.displayName} - ${c.title} (${days} days)`);
  } else if (req.body.action === 'close') {
    p.exam.open = null;
    store.audit(req.user, 'exam.closed', `${u.displayName} - ${c.title}`);
  } else if (req.body.action === 'end-active') {
    if (p.exam.active) finishExam(u.id, c, p, 'ended-by-staff');
    store.audit(req.user, 'exam.ended', `${u.displayName} - ${c.title}`);
  } else return res.status(400).json({ error: 'Unknown action' });
  store.save();
  res.json({ ok: true });
});

app.post('/api/staff/students/:uid/typeratings', requireAuth('management'), (req, res) => {
  const u = store.db.users[req.params.uid];
  if (!u) return res.status(404).json({ error: 'Student not found' });
  const valid = courses.list.filter(c => c.track === 'tr').map(c => c.id);
  const before = new Set(u.typeRatings || []);
  u.typeRatings = (req.body.courseIds || []).filter(id => valid.includes(id));
  const added = u.typeRatings.filter(x => !before.has(x)), removed = [...before].filter(x => !u.typeRatings.includes(x));
  store.save();
  const name = id => (courses.get(id) || {}).short || id;
  if (added.length || removed.length) store.audit(req.user, 'typerating.changed', `${u.displayName}: +[${added.map(name).join(', ')}] -[${removed.map(name).join(', ')}]`);
  res.json({ ok: true, typeRatings: u.typeRatings });
});

app.post('/api/staff/students/:uid/checkride', requireAuth('examiner'), (req, res) => {
  const u = store.db.users[req.params.uid];
  const c = courses.get(req.body.courseId);
  if (!u || !c) return res.status(404).json({ error: 'Not found' });
  const p = store.progressFor(u.id, c.id);
  if (p.certificate && req.body.result !== 'passed') return res.status(400).json({ error: 'A certificate has already been issued for this course.' });
  p.checkride = req.body.result === 'clear' ? null : { result: req.body.result === 'passed' ? 'passed' : 'failed', notes: String(req.body.notes || '').slice(0, 1000), by: req.user.displayName, byId: req.user.id, ts: Date.now() };
  store.save();
  store.audit(req.user, 'checkride.' + (req.body.result || 'set'), `${u.displayName} - ${c.title}`);
  res.json({ ok: true });
});

app.post('/api/staff/students/:uid/notes', requireAuth('staff'), (req, res) => {
  const u = store.db.users[req.params.uid];
  if (!u) return res.status(404).json({ error: 'Student not found' });
  u.notes = String(req.body.notes || '').slice(0, 4000);
  store.save();
  res.json({ ok: true });
});

// Search Discord members and give or take academy roles through the bot
app.get('/api/staff/members/search', requireAuth('management'), wrap(async (req, res) => {
  const q = String(req.query.q || '').trim();
  if (q.length < 2) return res.json([]);
  const list = await discord.searchMembers(q);
  res.json(list.map(m => ({ ...m, known: !!store.db.users[m.id] })));
}));

app.post('/api/staff/members/:uid/roles', requireAuth('management'), wrap(async (req, res) => {
  const { role, action } = req.body;
  // Academy Management gives ratings (se/me/tr) and appoints instructors (fi/sfi) through the bot.
  // Academy Management / Executive Staff roles are only given in Discord, unless ALLOW_BOT_STAFF_ROLES=true (then only by Executive Staff).
  if (![...STUDENT_ROLES, 'fi', 'sfi'].includes(role)) {
    if (!(role === 'academy' && isExec(req.user) && ALLOW_BOT_STAFF_ROLES)) return res.status(403).json({ error: 'Staff roles can only be changed in Discord itself.' });
  }
  if (req.params.uid === req.user.id && ['fi', 'sfi', 'academy'].includes(role)) return res.status(403).json({ error: 'You cannot change your own staff roles.' });
  const add = action === 'add';
  await discord.setRole(req.params.uid, role, add, `vKLM Academy: ${req.user.displayName}`);
  const m = await discord.getMember(req.params.uid);
  if (m) upsertUser(m);
  if (['fi', 'sfi', 'academy'].includes(role)) discord.clearRosterCache();
  store.audit(req.user, add ? 'role.added' : 'role.removed', `${m ? m.displayName : req.params.uid}: ${discord.ROLE_LABELS[role]}`);
  res.json({ ok: true, member: m });
}));

// ---------------------------------------------------------------- Executive Staff API
app.get('/api/admin/settings', requireAuth('exec'), (req, res) => {
  res.json({
    settings: store.db.settings,
    courses: courses.list.map(c => ({ id: c.id, title: c.title, short: c.short, track: c.track, enabled: courseEnabled(c), modules: c.modules.length, pre: c.questions.filter(q => q.pool !== 'exam').length, exam: c.questions.filter(q => q.pool !== 'pre').length })),
    passMarks: { pre: PRE_PASS, exam: EXAM_PASS },
  });
});

app.post('/api/admin/settings', requireAuth('exec'), (req, res) => {
  const s = store.db.settings;
  const num = (v, lo, hi, d) => { const n = parseInt(v, 10); return Number.isFinite(n) ? Math.min(Math.max(n, lo), hi) : d; };
  if (req.body.examQuestions !== undefined) s.examQuestions = num(req.body.examQuestions, 5, 50, s.examQuestions);
  if (req.body.examMinutes !== undefined) s.examMinutes = num(req.body.examMinutes, 5, 180, s.examMinutes);
  if (req.body.examOpenDays !== undefined) s.examOpenDays = num(req.body.examOpenDays, 1, 60, s.examOpenDays);
  if (req.body.preQuestions !== undefined) s.preQuestions = num(req.body.preQuestions, 5, 40, s.preQuestions);
  if (req.body.courses) for (const [id, v] of Object.entries(req.body.courses)) if (courses.get(id)) s.courses[id] = { enabled: !!v.enabled };
  store.save();
  store.audit(req.user, 'settings.changed', JSON.stringify(req.body).slice(0, 300));
  res.json({ ok: true, settings: s });
});

app.get('/api/admin/status', requireAuth('exec'), wrap(async (req, res) => {
  const st = await discord.status({ allowBotStaffRoles: ALLOW_BOT_STAFF_ROLES });
  const sec = [
    { name: 'Demo mode', ok: !discord.isDemo(), info: discord.isDemo() ? 'DEMO_MODE=true - only works on localhost. Set DEMO_MODE=false online.' : 'Off' },
    { name: 'SESSION_SECRET', ok: !WEAK_SECRET, info: WEAK_SECRET ? 'Too short or a placeholder: use at least 32 random characters' : 'Strong' },
    { name: 'HTTPS cookies (COOKIE_SECURE)', ok: COOKIE_SECURE, info: COOKIE_SECURE ? 'On' : 'Off - turn on when the site runs on https' },
    { name: 'Two-factor authentication for staff', ok: REQUIRE_STAFF_2FA, info: REQUIRE_STAFF_2FA ? 'Required (REQUIRE_STAFF_2FA)' : 'NOT required - staff without 2FA have full rights' },
    { name: 'Staff session length', ok: STAFF_SESSION_MS <= 24 * 3600e3, info: `${STAFF_SESSION_MS / 3600e3} hours, roles re-checked every minute` },
    { name: 'Staff roles via the bot', ok: !ALLOW_BOT_STAFF_ROLES, info: ALLOW_BOT_STAFF_ROLES ? 'On: the bot can give the Academy role (bot must be above Academy)' : 'Off: staff roles are only given in Discord' },
  ];
  st.checks = [...(st.checks || []), await airline.check()];
  res.json({ ...st, security: sec, platform: IS_WORKER ? 'Cloudflare Workers' : 'Node.js', storage: store.backendName === 'cloudflare' ? 'Cloudflare Durable Object' : 'data/db.json' });
}));

// Back-up: a complete copy of all progress, results, settings and the audit log
app.get('/api/admin/backup.json', requireAuth('exec'), (req, res) => {
  const data = store.snapshot();
  data.pending = {};
  const stamp = new Date().toISOString().slice(0, 10);
  store.audit(req.user, 'backup.download', '');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="vklm-academy-backup-${stamp}.json"`);
  res.send(JSON.stringify({ app: 'vklm-academy', version: 1, created: Date.now(), data }));
});

// Restore a back-up. Replaces ALL current data.
app.post('/api/admin/restore', requireAuth('exec'), (req, res) => {
  const b = req.body || {};
  const data = b.data;
  if (b.app !== 'vklm-academy' || !data || typeof data !== 'object' || typeof data.users !== 'object' || typeof data.progress !== 'object') {
    return res.status(400).json({ error: 'This is not a vKLM Academy back-up file.' });
  }
  if (b.confirm !== 'RESTORE') return res.status(400).json({ error: 'Confirmation missing.' });
  const me = req.user;
  store.replaceAll(data);
  store.audit(me, 'backup.restore', `${Object.keys(data.users).length} members, made ${new Date(b.created || 0).toISOString().slice(0, 16)}`);
  res.json({ ok: true, members: Object.keys(data.users).length });
});

app.get('/api/admin/audit', requireAuth('exec'), (req, res) => res.json(store.db.audit.slice(0, 300)));

app.post('/api/admin/students/:uid/reset', requireAuth('exec'), (req, res) => {
  const u = store.db.users[req.params.uid];
  const c = courses.get(req.body.courseId);
  if (!u || !c) return res.status(404).json({ error: 'Not found' });
  if (store.db.progress[u.id]) delete store.db.progress[u.id][c.id];
  store.save();
  store.audit(req.user, 'progress.reset', `${u.displayName} - ${c.title}`);
  res.json({ ok: true });
});

app.get('/api/admin/export.csv', requireAuth('exec'), (req, res) => {
  const rows = [['Discord ID', 'Name', 'Roles', 'Course', 'Modules done', 'Modules total', 'Pre-quiz best %', 'Pre-quiz passed', 'Exam status', 'Best exam %', 'Checkride']];
  store.peek(() => { for (const u of Object.values(store.db.users)) {
    for (const c of courses.list) {
      const p = (store.db.progress[u.id] || {})[c.id];
      if (!p) continue;
      const s = courseSummary(u, c);
      const best = Math.max(-1, ...p.exam.attempts.filter(a => a.end).map(a => a.score));
      rows.push([u.id, u.displayName, u.roles.join(' '), c.title, s.modules.done, s.modules.total, p.pre.best ?? '', p.pre.passed ? 'yes' : 'no', s.exam.status, best >= 0 ? best : '', p.checkride ? p.checkride.result : '']);
    }
  } });
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="vklm-academy-export.csv"');
  res.send('﻿' + csv);
});

// ---------------------------------------------------------------- academy features (applications, mentors, questions, agenda,
// training records, practice sessions, badges, certificates, team board) - see lib/features.js
require('./lib/features')({
  app, store, courses, discord, crypto, DOCS, wrap, requireAuth, syncUser, upsertUser, publicUser, staffTitle, studentView,
  isStaff, isExec, isManagement, isExaminer, hasCourseAccess, courseSummary, examState, STAFF_ROLES, STUDENT_ROLES, PRE_PASS, EXAM_PASS,
});

// ---------------------------------------------------------------- website: live flights and statistics (vAMSYS), airline staff - see lib/airline.js
const airline = require('./lib/airline')({ app, store, discord, crypto, wrap, requireAuth });

// ---------------------------------------------------------------- pages
// On Cloudflare the pages are served directly from dist/ (see wrangler.jsonc); here only for Node.js.
async function sendPage(res, file) {
  if (!IS_WORKER) return res.sendFile(path.join(__dirname, 'public', file));
  const r = await globalThis.__VKLM_ENV__.ASSETS.fetch(new Request('https://assets.local/' + file));
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(await r.text());
}
if (!IS_WORKER) {
  app.get('/academy', (req, res) => res.sendFile(path.join(__dirname, 'public', 'academy.html')));
  app.get('/staff', (req, res) => res.sendFile(path.join(__dirname, 'public', 'staff.html')));
  app.get('/certificate', (req, res) => res.sendFile(path.join(__dirname, 'public', 'certificate.html')));
  app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'], maxAge: '1h' }));
}

app.use((err, req, res, next) => {
  console.error('[error]', err);
  if (req.path.startsWith('/api/') || req.method !== 'GET') return res.status(500).json({ error: err.message || 'Server error' });
  res.status(500).send('Something went wrong: ' + (err.message || 'server error'));
});

module.exports = { app };

if (!IS_WORKER) app.listen(PORT, () => {
  console.log(`vKLM website running on http://localhost:${PORT}`);
  console.log(`  Lesomgeving: http://localhost:${PORT}/academy`);
  console.log(`  Staff:       http://localhost:${PORT}/staff`);
  console.log(`  Courses loaded: ${courses.list.length}, Discord mode: ${discord.isDemo() ? 'DEMO (simulated)' : 'live'}`);
});

// ---------------------------------------------------------------- demo data
function seedDemo() {
  const db = store.db;
  const people = [
    ['100000000000000001', 'jeroen.exec', 'Jeroen (Executive Staff)', ['exec']],
    ['100000000000000002', 'sanne.management', 'Sanne (Academy Management)', ['academy']],
    ['100000000000000010', 'pieter.sfi', 'Pieter (Senior Flight Instructor)', ['sfi']],
    ['100000000000000011', 'fleur.fi', 'Fleur (Flight Instructor)', ['fi']],
    ['100000000000000003', 'mila.se', 'Mila de Boer', ['se']],
    ['100000000000000004', 'daan.seme', 'Daan Visser', ['se', 'me']],
    ['100000000000000005', 'lotte.tr', 'Lotte Jansen', ['se', 'me', 'tr']],
    ['100000000000000006', 'noah.new', 'Noah Bakker', []],
    ['100000000000000007', 'emma.new', 'Emma Smit', []],
    ['100000000000000008', 'luuk.new', 'Luuk Mulder', []],
    ['100000000000000009', 'kees.no2fa', 'Kees (Academy, no 2FA)', ['academy'], false],
    ['100000000000000012', 'sophie.new', 'Sophie de Vries', []],
  ];
  for (const [id, username, displayName, roles, mfa = true] of people) {
    if (!db.demoMembers[id]) db.demoMembers[id] = { id, username, displayName, avatar: `https://cdn.discordapp.com/embed/avatars/${Number(id.slice(-2)) % 6}.png`, roles, mfa };
  }
  const lotte = db.users['100000000000000005'];
  if (!lotte) {
    upsertUser(db.demoMembers['100000000000000005']);
    db.users['100000000000000005'].typeRatings = ['tr-a321', 'tr-b737'];
  }
  store.save();
}
