// vKLM Virtual Airline - public website data
//
//  Live flights     /api/public/live-flights   flight map + table (from vAMSYS, cached, public fields only)
//  Statistics       /api/public/stats          all-time and this-month airline statistics (from vAMSYS)
//  Airline staff    /api/public/airline-staff  the staff shown on the homepage
//                   /api/admin/airline-staff   managed by Executive Staff (Executive Management) in the staff dashboard

const vamsys = require('./vamsys');

// The three columns on the homepage (Flight Instructors are only shown in the academy)
const DEPARTMENTS = [
  { id: 'executive', nl: 'Executive Management', en: 'Executive Management' },
  { id: 'management', nl: 'Management', en: 'Management' },
  { id: 'academy', nl: 'Academy Management', en: 'Academy Management' },
];
const deptOf = d => (DEPARTMENTS.some(x => x.id === d) ? d : 'management'); // older departments move to Management
const MAX_STAFF = 60;

module.exports = function airline({ app, store, discord, crypto, wrap, requireAuth }) {
  vamsys.setDemo(discord.isDemo());
  const str = (v, n) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
  const list = () => (store.db.settings.airlineStaff || []).map(s => ({ ...s, department: deptOf(s.department), hidden: !!s.hidden }));
  const publicStaff = s => ({ id: s.id, name: s.name, position: s.position, department: s.department, callsign: s.callsign || null, avatar: s.avatar || null });

  // Public: short browser cache, the server cache protects vAMSYS
  const noStore = res => res.set('Cache-Control', 'public, max-age=15');

  // Map background: CARTO Voyager when a (free) CARTO basemaps key is set, otherwise the standard OpenStreetMap tiles.
  // CARTO keys are meant to be used in the browser; restrict the key to your domain in the CARTO dashboard.
  const tiles = () => { const key = String(process.env.MAP_TILES_KEY || '').trim(); return /^[\w-]{8,200}$/.test(key) ? { provider: 'carto', key } : { provider: 'osm' }; };
  app.get('/api/public/live-flights', wrap(async (req, res) => { noStore(res); res.json({ ...(await vamsys.liveFlights()), tiles: tiles() }); }));
  app.get('/api/public/stats', wrap(async (req, res) => { noStore(res); res.json(await vamsys.statistics()); }));
  app.get('/api/public/airline-staff', (req, res) => {
    res.set('Cache-Control', 'public, max-age=60');
    res.json({ departments: DEPARTMENTS, staff: list().filter(s => !s.hidden).map(publicStaff) });
  });

  // Executive Staff: read and replace the whole list (the order of the list is the order on the homepage)
  app.get('/api/admin/airline-staff', requireAuth('exec'), (req, res) => res.json({ departments: DEPARTMENTS, staff: list() }));

  app.post('/api/admin/airline-staff', requireAuth('exec'), wrap(async (req, res) => {
    const input = Array.isArray(req.body.staff) ? req.body.staff.slice(0, MAX_STAFF) : null;
    if (!input) return res.status(400).json({ error: 'Invalid list' });
    const old = Object.fromEntries(list().map(s => [s.id, s]));
    const out = [];
    for (const r of input) {
      const name = str(r.name, 60), position = str(r.position, 60);
      if (!name || !position) return res.status(400).json({ error: 'Every staff member needs a name and a position.' });
      const department = deptOf(r.department);
      const discordId = /^\d{15,22}$/.test(String(r.discordId || '')) ? String(r.discordId) : null;
      let avatar = null;
      if (discordId) {
        // Take the current Discord avatar (only images from Discord's own CDN are allowed on the page)
        const m = await discord.getMember(discordId).catch(() => null);
        avatar = m && m.avatar ? m.avatar : (old[r.id] && old[r.id].discordId === discordId ? old[r.id].avatar : null);
      }
      if (avatar && !/^https:\/\/cdn\.discordapp\.com\//.test(avatar)) avatar = null;
      out.push({ id: old[r.id] ? r.id : crypto.randomBytes(6).toString('hex'), name, position, department, discordId, avatar, callsign: str(r.callsign, 12).toUpperCase() || null, hidden: r.hidden === true });
    }
    store.db.settings.airlineStaff = out;
    store.save();
    store.audit(req.user, 'airline.staff', `${out.filter(s => !s.hidden).length} shown, ${out.filter(s => s.hidden).length} hidden`);
    res.json({ ok: true, staff: out });
  }));

  return { check: vamsys.check };
};
