// Cloudflare storage backend: SQLite inside the academy's Durable Object.
//
// Layout (table kv):
//   settings, demoMembers, pending   -> one row each
//   u:<discordId>                    -> one row per member   (store.db.users)
//   p:<discordId>                    -> one row per member   (store.db.progress)
//   f:<discordId>, e:<discordId>,    -> flags, enrolments and training records per member
//   r:<discordId>, a:<itemId>,          one row per agenda item and per certificate number
//   c:<certificateNo>
// Audit log: its own table, one row per event.
//
// Only rows that were touched during a request are compared and written, so a request
// from one student never rewrites the data of all other students.

module.exports = function sqlBackend(sql) {
  sql.exec('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)');
  sql.exec('CREATE TABLE IF NOT EXISTS audit (id INTEGER PRIMARY KEY AUTOINCREMENT, e TEXT NOT NULL)');

  const SINGLE = ['settings', 'demoMembers', 'pending'];
  const MAPS = { users: 'u:', progress: 'p:', flags: 'f:', enroll: 'e:', records: 'r:', agenda: 'a:', certs: 'c:' };
  const PREFIX_TO_MAP = Object.fromEntries(Object.entries(MAPS).map(([k, v]) => [v, k]));
  const mapOfKey = k => PREFIX_TO_MAP[k.slice(0, 2)];
  const saved = new Map();   // row key -> last written JSON (to skip unchanged rows)
  const touched = new Set(); // row keys that may have changed since the last flush
  let raw = null;            // the un-proxied users/progress objects
  let auditCount = 0;
  let paused = 0;            // >0 while a read-only staff overview runs (see store.peek)

  function writeRow(k, value) {
    const s = JSON.stringify(value);
    if (saved.get(k) === s) return;
    sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', k, s);
    saved.set(k, s);
  }
  function deleteRow(k) {
    if (!saved.has(k)) return;
    sql.exec('DELETE FROM kv WHERE k = ?', k);
    saved.delete(k);
  }
  // Remember which members were read or changed: their rows are checked on the next flush
  function track(target, prefix) {
    return new Proxy(target, {
      get(t, key, r) { if (!paused && typeof key === 'string') touched.add(prefix + key); return Reflect.get(t, key, r); },
      set(t, key, v, r) { if (!paused && typeof key === 'string') touched.add(prefix + key); return Reflect.set(t, key, v, r); },
      deleteProperty(t, key) { if (!paused && typeof key === 'string') touched.add(prefix + key); return Reflect.deleteProperty(t, key); },
    });
  }

  return {
    name: 'cloudflare',
    delay: 0,
    read() {
      saved.clear();
      touched.clear();
      const data = Object.fromEntries(Object.keys(MAPS).map(k => [k, {}]));
      for (const row of sql.exec('SELECT k, v FROM kv')) {
        saved.set(row.k, row.v);
        const value = JSON.parse(row.v);
        const map = mapOfKey(row.k);
        if (map) data[map][row.k.slice(2)] = value;
        else data[row.k] = value;
      }
      data.audit = sql.exec('SELECT e FROM audit ORDER BY id DESC LIMIT ?', 2000).toArray().map(r => JSON.parse(r.e));
      auditCount = sql.exec('SELECT COUNT(*) AS n FROM audit').one().n;
      return data;
    },
    wrap(db) {
      raw = {};
      for (const [name, prefix] of Object.entries(MAPS)) { raw[name] = db[name]; db[name] = track(db[name], prefix); }
      return db;
    },
    flush(db) {
      for (const k of SINGLE) writeRow(k, db[k]);
      for (const k of touched) {
        const value = raw[mapOfKey(k)][k.slice(2)];
        if (value === undefined) deleteRow(k); else writeRow(k, value);
      }
      touched.clear();
    },
    pause(on) { paused += on ? 1 : -1; },
    appendAudit(entry) {
      sql.exec('INSERT INTO audit (e) VALUES (?)', JSON.stringify(entry));
      // keep the table small: above 5000 events, remove all but the newest 2000
      if (++auditCount > 5000) {
        sql.exec('DELETE FROM audit WHERE id <= (SELECT id FROM audit ORDER BY id DESC LIMIT 1 OFFSET 2000)');
        auditCount = sql.exec('SELECT COUNT(*) AS n FROM audit').one().n;
      }
    },
    replace(data) {
      sql.exec('DELETE FROM kv');
      sql.exec('DELETE FROM audit');
      saved.clear();
      touched.clear();
      for (const k of SINGLE) writeRow(k, data[k]);
      for (const [name, prefix] of Object.entries(MAPS)) {
        for (const [id, value] of Object.entries(data[name] || {})) writeRow(prefix + id, value);
      }
      for (const e of (data.audit || []).slice(0, 2000).reverse()) sql.exec('INSERT INTO audit (e) VALUES (?)', JSON.stringify(e));
    },
  };
};
