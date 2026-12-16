// Simple JSON file database with atomic writes.
// Good for a virtual airline academy (hundreds of members). All data lives in data/db.json.
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

const DEFAULTS = {
  users: {},        // discordId -> { id, username, displayName, avatar, roles[], typeRatings[], notes, firstSeen, lastSeen, rolesSyncedAt }
  progress: {},     // discordId -> courseId -> { modules:{}, pre:{best, passed, attempts[]}, exam:{ open, active, attempts[] }, checkride }
  pending: {},      // pre-quiz attempts in progress: token -> { uid, courseId, qids, keys, ts }
  settings: {
    examQuestions: 20,
    examMinutes: 30,
    examOpenDays: 7,
    preQuestions: 12,
    courses: {},    // courseId -> { enabled: true }
  },
  demoMembers: {},  // demo mode only: fake Discord directory
  audit: [],        // { ts, actor, actorName, action, detail }
};

let db = null;
let saveTimer = null;

function load() {
  if (db) return db;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(DB_FILE)) {
    try {
      db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    } catch (e) {
      const bad = DB_FILE + '.corrupt-' + Date.now();
      fs.copyFileSync(DB_FILE, bad);
      console.error('[store] db.json was unreadable, saved a copy as', bad);
      db = {};
    }
  } else {
    db = {};
  }
  for (const [k, v] of Object.entries(DEFAULTS)) {
    if (db[k] === undefined) db[k] = JSON.parse(JSON.stringify(v));
  }
  for (const [k, v] of Object.entries(DEFAULTS.settings)) {
    if (db.settings[k] === undefined) db.settings[k] = JSON.parse(JSON.stringify(v));
  }
  return db;
}

function saveNow() {
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db, null, 1));
  fs.renameSync(tmp, DB_FILE);
}

function save() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try { saveNow(); } catch (e) { console.error('[store] save failed', e); }
  }, 150);
}

function flush() {
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  if (db) saveNow();
}

function audit(actor, action, detail) {
  load();
  db.audit.unshift({ ts: Date.now(), actor: actor ? actor.id : 'system', actorName: actor ? actor.displayName : 'system', action, detail });
  if (db.audit.length > 2000) db.audit.length = 2000;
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

process.on('SIGINT', () => { flush(); process.exit(0); });
process.on('SIGTERM', () => { flush(); process.exit(0); });

module.exports = { load, save, flush, audit, progressFor, get db() { return load(); } };
