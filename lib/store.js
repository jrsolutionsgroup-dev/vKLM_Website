// Database for the academy. Two storage backends, same data:
//  - file:       data/db.json (when you run "npm start" on your own computer or server)
//  - cloudflare: SQLite inside a Cloudflare Durable Object (see lib/store-sql.js and worker.js)
// The rest of the code just uses store.db and calls store.save() after a change.

const DEFAULTS = {
  users: {},        // discordId -> { id, username, displayName, avatar, roles[], typeRatings[], notes, firstSeen, lastSeen, rolesSyncedAt }
  progress: {},     // discordId -> courseId -> { modules:{}, pre:{best, passed, attempts[]}, exam:{ open, active, attempts[] }, checkride }
  pending: {},      // pre-quiz attempts in progress: token -> { uid, courseId, qids, keys, ts }
  flags: {},        // discordId -> [ { id, courseId, moduleId, step, stepTitle, text, ts, status, replies[] } ]  (difficult material + questions to the mentor)
  enroll: {},       // discordId -> [ { id, program, motivation, experience, sims, hours, availability, status, ts, ... } ]
  agenda: {},       // itemId -> availability or session (see lib/features.js)
  records: {},      // discordId -> [ training records (lesson reports with competency grades) ]
  certs: {},        // certificate number -> { uid, courseId } (for verification)
  settings: {
    examQuestions: 20,
    examMinutes: 30,
    examOpenDays: 7,
    preQuestions: 12,
    courses: {},    // courseId -> { enabled: true }
    ceo: { name: 'Jeroen R.', title: 'CEO of vKLM', signature: null }, // signature on every certificate
    certSeq: 0,     // last certificate number
  },
  demoMembers: {},  // demo mode only: fake Discord directory
  audit: [],        // { ts, actor, actorName, action, detail } - newest first
};
const AUDIT_KEEP = 2000;

let db = null;
let backend = null;
let saveTimer = null;

// ---------------------------------------------------------------- file backend (Node.js)
function fileBackend() {
  const fs = require('fs');
  const path = require('path');
  const DATA_DIR = path.join(__dirname, '..', 'data');
  const DB_FILE = path.join(DATA_DIR, 'db.json');
  const write = data => {
    const tmp = DB_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(data, null, 1));
    fs.renameSync(tmp, DB_FILE);
  };
  const b = {
    name: 'file',
    read() {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      if (!fs.existsSync(DB_FILE)) return {};
      try {
        return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
      } catch (e) {
        const bad = DB_FILE + '.corrupt-' + Date.now();
        fs.copyFileSync(DB_FILE, bad);
        console.error('[store] db.json was unreadable, saved a copy as', bad);
        return {};
      }
    },
    flush: write,
    replace: write,
    delay: 150, // group many quick changes into one write
  };
  process.on('SIGINT', () => { flush(); process.exit(0); });
  process.on('SIGTERM', () => { flush(); process.exit(0); });
  return b;
}

function useBackend(b) {
  backend = b;
  db = null;
}

function withDefaults(data) {
  const out = data && typeof data === 'object' ? data : {};
  for (const [k, v] of Object.entries(DEFAULTS)) {
    if (out[k] === undefined || out[k] === null) out[k] = JSON.parse(JSON.stringify(v));
  }
  for (const [k, v] of Object.entries(DEFAULTS.settings)) {
    if (out.settings[k] === undefined) out.settings[k] = JSON.parse(JSON.stringify(v));
  }
  return out;
}

function load() {
  if (db) return db;
  if (!backend) backend = fileBackend();
  db = withDefaults(backend.read());
  if (backend.wrap) db = backend.wrap(db);
  return db;
}

function flush() {
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  if (db && backend) backend.flush(db);
}

function save() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try { flush(); } catch (e) { console.error('[store] save failed', e); }
  }, backend && backend.delay != null ? backend.delay : 150);
}

// Replace everything (used when restoring a back-up)
function replaceAll(data) {
  load();
  const fresh = withDefaults(JSON.parse(JSON.stringify(data)));
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  backend.replace(fresh);
  db = null;
  return load();
}

// Plain copy of all data (used for the back-up download)
function snapshot() {
  load();
  return JSON.parse(JSON.stringify(db));
}

// Run a read-only piece of code (staff overviews over all members) without marking every member as changed.
// Only for code that does not change data.
function peek(fn) {
  load();
  if (!backend.pause) return fn();
  backend.pause(true);
  try { return fn(); } finally { backend.pause(false); }
}

function audit(actor, action, detail) {
  load();
  const entry = { ts: Date.now(), actor: actor ? actor.id : 'system', actorName: actor ? actor.displayName : 'system', action, detail };
  db.audit.unshift(entry);
  if (db.audit.length > AUDIT_KEEP) db.audit.length = AUDIT_KEEP;
  if (backend.appendAudit) backend.appendAudit(entry);
  save();
}

function progressFor(uid, courseId) {
  load();
  db.progress[uid] = db.progress[uid] || {};
  const p = db.progress[uid][courseId] = db.progress[uid][courseId] || {};
  p.modules = p.modules || {};
  p.pre = p.pre || { best: null, passed: false, attempts: [] };
  p.exam = p.exam || { open: null, active: null, attempts: [] };
  return p;
}

module.exports = {
  load, save, flush, audit, progressFor, peek, useBackend, replaceAll, snapshot, AUDIT_KEEP,
  get db() { return load(); },
  get backendName() { load(); return backend.name; },
};
