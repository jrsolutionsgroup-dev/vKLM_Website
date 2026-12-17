// vAMSYS Operations API (read-only): live flights and airline statistics for the public website.
//
//  - Server to server only: OAuth 2.0 client credentials. The client secret never reaches the browser.
//  - Use an API client with only the scope ops:read (created in vAMSYS Orwell -> Settings -> API).
//  - vAMSYS allows 100 requests per minute per airline. Everything is cached here, so the number of
//    visitors does not matter: the flight map is fetched at most every 30 seconds, statistics every 10 minutes.
//  - Only public fields are passed on (vAMSYS itself never returns e-mail addresses or contact details).
//
// Settings (Cloudflare Secrets / .env):
//   VAMSYS_CLIENT_ID, VAMSYS_CLIENT_SECRET   the Operations API client (ops:read)
//   VAMSYS_WEIGHT_UNIT                      kg (default) or lbs - must match the airline setting in vAMSYS
//   VAMSYS_API_BASE, VAMSYS_TOKEN_URL       only for testing; default is the real vAMSYS API

const clean = v => String(v || '').trim().replace(/^["']+|["']+$/g, '').trim();
const env = () => ({
  // trim spaces, line breaks and quotes that easily come along when pasting into the Cloudflare dashboard
  id: clean(process.env.VAMSYS_CLIENT_ID),
  secret: clean(process.env.VAMSYS_CLIENT_SECRET),
  base: (process.env.VAMSYS_API_BASE || 'https://vamsys.io/api/v3/operations').replace(/\/$/, ''),
  tokenUrl: process.env.VAMSYS_TOKEN_URL || 'https://vamsys.io/oauth/token',
  scope: String(process.env.VAMSYS_SCOPE || 'ops:read').trim(),
  unit: String(process.env.VAMSYS_WEIGHT_UNIT || 'kg').toLowerCase() === 'lbs' ? 'lbs' : 'kg',
});

const LIVE_TTL = 30e3;          // flight map
const STATS_TTL = 10 * 60e3;    // statistics
const RETRY_AFTER_ERROR = 60e3; // after a failure, wait before asking vAMSYS again (serve the last good data)

let token = null;               // { value, exp }
const cache = {};               // key -> { at, data, error, pending }
let demoMode = false;

const configured = () => { const c = env(); return !!(c.id && c.secret); };

// A readable reason for a failed vAMSYS answer (without echoing secrets)
const UA = 'vKLM-website/1.0 (+https://www.klm-virtual.nl)';
async function why(r) {
  const text = await r.text().catch(() => '');
  if (/just a moment|challenge-platform|cf-chl|attention required/i.test(text)) return `HTTP ${r.status}: blocked by the Cloudflare protection of vamsys.io (bot check) - ask vAMSYS support to allow API calls from Cloudflare Workers`;
  let msg = '';
  try { const j = JSON.parse(text); msg = [j.error, j.error_description, j.message, j.hint].filter(Boolean).join(' - '); } catch (e) { msg = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
  return `HTTP ${r.status}${msg ? ': ' + msg.slice(0, 200) : ''}`;
}

async function getToken(force) {
  const c = env();
  if (!force && token && token.exp > Date.now() + 60e3) return token.value;
  const ask = scope => fetch(c.tokenUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json', 'User-Agent': UA },
    body: new URLSearchParams({ grant_type: 'client_credentials', client_id: c.id, client_secret: c.secret, ...(scope ? { scope } : {}) }).toString(),
  });
  // Ask for the read-only scope; if vAMSYS refuses that scope for this client (400), ask once without a scope.
  let r = await ask(c.scope);
  if (r.status === 400 && c.scope) r = await ask(null);
  if (!r.ok) throw new Error(`vAMSYS login failed (${await why(r)}). Check VAMSYS_CLIENT_ID (the numeric client ID) and VAMSYS_CLIENT_SECRET.`);
  const j = await r.json();
  if (!j.access_token) throw new Error('vAMSYS login failed: no access token.');
  token = { value: j.access_token, exp: Date.now() + (Number(j.expires_in) || 86400) * 1000 };
  return token.value;
}

async function get(path) {
  const c = env();
  for (let attempt = 0; attempt < 2; attempt++) {
    const t = await getToken(attempt > 0);
    const r = await fetch(c.base + path, { headers: { Authorization: 'Bearer ' + t, Accept: 'application/json', 'User-Agent': UA } });
    if (r.status === 401 && attempt === 0) { token = null; continue; } // token revoked or expired: log in again once
    if (r.status === 429) throw new Error('vAMSYS rate limit reached; showing the last known data.');
    if (!r.ok) throw new Error(`vAMSYS ${path.split('?')[0]}: ${await why(r)}${r.status === 403 ? ' (does the API client have the scope ops:read?)' : ''}`);
    return r.json();
  }
  throw new Error('vAMSYS login failed.');
}

// Cache with one request in flight at a time; on an error the last good data stays available.
async function cached(key, ttl, load) {
  const e = cache[key] || (cache[key] = {});
  const fresh = e.data && Date.now() - e.at < ttl;
  const cooling = e.error && Date.now() - e.errorAt < RETRY_AFTER_ERROR;
  if (fresh || cooling) return e; // fresh data, or vAMSYS failed less than a minute ago: answer from the cache
  if (!e.pending) {
    e.pending = load().then(data => { e.data = data; e.at = Date.now(); e.error = null; })
      .catch(err => { e.error = err.message; e.errorAt = Date.now(); console.warn('[vamsys]', err.message); })
      .finally(() => { e.pending = null; });
  }
  await e.pending;
  return e;
}

// ---------------------------------------------------------------- mapping to public fields
const num = v => (typeof v === 'number' && isFinite(v) ? v : null);
const s = (v, n = 80) => (v == null ? null : String(v).slice(0, n));
const airport = a => (a ? { icao: s(a.icao, 4), iata: s(a.iata, 3), name: s(a.name, 80), lat: num(a.lat), lon: num(a.lon), country: a.country ? s(a.country.code, 3) : null } : null);

function mapFlight(f) {
  const p = f.progress || {}, b = f.booking || {}, ac = f.aircraft || {}, pi = f.pilot || {};
  const total = num(p.routeDistance), left = num(p.distanceRemaining);
  let pct = total && left != null ? Math.round((1 - left / total) * 100) : null;
  if (pct != null) pct = Math.max(0, Math.min(100, pct));
  return {
    id: f.bookingId,
    callsign: s(b.callsign, 12), flightNumber: s(b.flightNumber, 12), network: s(b.network, 12), type: s(b.type, 20),
    pax: num(b.passengers), cargo: num(b.cargo), cruise: num(b.altitude),
    pilot: s(pi.username, 40), rank: pi.rank ? s(pi.rank.abbreviation || pi.rank.name, 20) : null,
    aircraft: { name: s(ac.name, 60), code: s(ac.code || ac.type, 8), reg: s(ac.registration, 12) },
    dep: airport(f.departureAirport), arr: airport(f.arrivalAirport),
    phase: s(p.currentPhase, 30), phaseCode: num(f.phase),
    lat: num(p.latitude), lon: num(p.longitude), alt: num(p.altitude), gs: num(p.groundSpeed), hdg: num(p.magneticHeading),
    dist: total, left, pct, eta: s(p.estimatedArrivalTime || p.eta, 40), timeLeft: s(p.timeRemaining, 20),
  };
}

const stat = d => (d ? {
  pilots: d.pilots ? { current: num(d.pilots.current), registrations: num(d.pilots.registrations) } : null,
  pireps: d.pireps ? { accepted: num(d.pireps.accepted), total: num(d.pireps.total), landingRate: num(d.pireps.averageLandingRate), landingG: num(d.pireps.averageLandingG) } : null,
  hours: d.flightTime ? Math.round((num(d.flightTime.seconds) || 0) / 3600) : null,
  points: d.points ? num(d.points.total) : null,
  pax: d.transport ? num(d.transport.passengers) : null,
  cargo: d.transport ? num(d.transport.cargo) : null,
  fuel: d.transport ? num(d.transport.fuelUsed) : null,
  distance: d.transport ? num(d.transport.distanceFlown) : null,
  generatedAt: s(d.generatedAt, 40),
} : null);

// ---------------------------------------------------------------- public API
async function liveFlights() {
  if (!configured()) return demoMode ? { configured: false, demo: true, updated: new Date().toISOString(), flights: demoFlights().map(mapFlight) } : { configured: false, flights: [] };
  const e = await cached('live', LIVE_TTL, async () => {
    const j = await get('/flight-map');
    return (Array.isArray(j.data) ? j.data : []).map(mapFlight).filter(f => f.lat != null && f.lon != null || f.dep);
  });
  return { configured: true, updated: e.at ? new Date(e.at).toISOString() : null, stale: !!e.error, flights: e.data || [] };
}

async function statistics() {
  const unit = env().unit;
  if (!configured()) return demoMode ? { configured: false, demo: true, unit, ...demoStats() } : { configured: false, unit };
  const now = new Date();
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString().slice(0, 10);
  const today = now.toISOString().slice(0, 10);
  const [all, month] = await Promise.all([
    cached('stats-all', STATS_TTL, async () => stat((await get('/statistics/general')).data)),
    cached('stats-month-' + monthStart, STATS_TTL, async () => stat((await get(`/statistics/airline?from=${monthStart}&to=${today}`)).data)),
  ]);
  return { configured: true, unit, allTime: all.data || null, month: month.data || null, monthStart, stale: !!(all.error || month.error) };
}

async function check() {
  if (!configured()) return { name: 'vAMSYS (live flights and statistics)', ok: false, info: 'Not set up: add VAMSYS_CLIENT_ID and VAMSYS_CLIENT_SECRET (Operations API client with scope ops:read).' };
  // A fresh test of every step (not from the cache), so the real reason of a problem is shown
  const name = 'vAMSYS (live flights and statistics)';
  try {
    await getToken(true);
    const j = await get('/flight-map');
    const n = Array.isArray(j.data) ? j.data.length : 0;
    await get('/statistics/general');
    _resetCache(); // the next visitor gets fresh data
    return { name, ok: true, info: `Connected - ${n} flight(s) in the air, statistics OK` };
  } catch (e) { return { name, ok: false, info: e.message }; }
}

// ---------------------------------------------------------------- demo data (DEMO_MODE on localhost only)
const AP = {
  EHAM: ['Amsterdam Schiphol', 'AMS', 52.3086, 4.7639, 'NL'], KJFK: ['New York JFK', 'JFK', 40.6398, -73.7789, 'US'], LEMD: ['Madrid Barajas', 'MAD', 40.4719, -3.5626, 'ES'],
  EGLC: ['London City', 'LCY', 51.5053, 0.0553, 'GB'], WSSS: ['Singapore Changi', 'SIN', 1.3502, 103.9940, 'SG'], KMIA: ['Miami', 'MIA', 25.7932, -80.2906, 'US'],
  LIRF: ['Rome Fiumicino', 'FCO', 41.8003, 12.2389, 'IT'], ENGM: ['Oslo Gardermoen', 'OSL', 60.1939, 11.1004, 'NO'], FAOR: ['Johannesburg', 'JNB', -26.1392, 28.2460, 'ZA'],
  EHLE: ['Lelystad', 'LEY', 52.4603, 5.5272, 'NL'], EHGG: ['Groningen Eelde', 'GRQ', 53.1197, 6.5794, 'NL'], OMDB: ['Dubai', 'DXB', 25.2528, 55.3644, 'AE'], SBGR: ['Sao Paulo Guarulhos', 'GRU', -23.4356, -46.4731, 'BR'], ESSA: ['Stockholm Arlanda', 'ARN', 59.6519, 17.9186, 'SE'],
};
const DEMO = [
  ['KLM643', 'KL643', 'EHAM', 'KJFK', 'Boeing 787-9', 'B789', 'PH-BHA', 'J. de Vries', 'CPT', 'VATSIM', 0.45, 270],
  ['KLM1699', 'KL1699', 'EHAM', 'LEMD', 'Airbus A321neo', 'A21N', 'PH-AXA', 'S. Bakker', 'FO', 'VATSIM', 0.7, 140],
  ['KLC1009', 'KL1009', 'EHAM', 'EGLC', 'Embraer E190', 'E190', 'PH-EXA', 'M. Jansen', 'SFO', null, 0.25, 90],
  ['MPH6111', 'MP6111', 'EHAM', 'KMIA', 'Boeing 747-400F', 'B744', 'PH-MPS', 'R. Visser', 'CPT', 'IVAO', 0.6, 270],
  ['KLM835', 'KL835', 'EHAM', 'WSSS', 'Boeing 777-300ER', 'B77W', 'PH-BVA', 'L. Smit', 'SCPT', null, 0.35, 160],
  ['KLM1603', 'KL1603', 'EHAM', 'LIRF', 'Boeing 737-800', 'B738', 'PH-BXA', 'T. Mulder', 'FO', 'VATSIM', 0.3, 0],
  ['KLM427', 'KL427', 'EHAM', 'OMDB', 'Airbus A330-300', 'A333', 'PH-AKA', 'E. de Boer', 'CPT', 'VATSIM', 0.5, 0],
  ['KLM791', 'KL791', 'EHAM', 'SBGR', 'Airbus A350-900', 'A359', 'PH-AMA', 'K. Peters', 'FO', null, 0.55, 0],
  ['KLC1109', 'KL1109', 'EHAM', 'ESSA', 'Embraer E195-E2', 'E295', 'PH-NXA', 'B. Meijer', 'SFO', 'VATSIM', 0.5, 0],
  ['KLM01T', 'KL01T', 'EHLE', 'EHGG', 'Diamond DA40 NG', 'DA40', 'PH-VKA', 'M. de Boer', 'STU', null, 0.4, 0],
];
function gc(a, b, f) { // point at fraction f on the great circle a-b
  const r = Math.PI / 180, [la1, lo1, la2, lo2] = [a[0] * r, a[1] * r, b[0] * r, b[1] * r];
  const d = 2 * Math.asin(Math.sqrt(Math.sin((la2 - la1) / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin((lo2 - lo1) / 2) ** 2));
  if (!d) return [a[0], a[1], d];
  const A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d);
  const x = A * Math.cos(la1) * Math.cos(lo1) + B * Math.cos(la2) * Math.cos(lo2), y = A * Math.cos(la1) * Math.sin(lo1) + B * Math.cos(la2) * Math.sin(lo2), z = A * Math.sin(la1) + B * Math.sin(la2);
  return [Math.atan2(z, Math.hypot(x, y)) / r, Math.atan2(y, x) / r, d * 3440.065];
}
function demoFlights() {
  const t = (Date.now() / 1000 / 3600) % 1; // slow movement so the map changes between refreshes
  return DEMO.map(([cs, fn, d, a, name, code, reg, pilot, rank, net, f0], i) => {
    const f = Math.min(0.98, (f0 + t * 0.15) % 1), A = AP[d], B = AP[a];
    const [lat, lon] = gc([A[2], A[3]], [B[2], B[3]], f), [lat2, lon2] = gc([A[2], A[3]], [B[2], B[3]], Math.min(1, f + 0.01));
    const brg = (Math.atan2(lon2 - lon, lat2 - lat) * 180 / Math.PI + 360) % 360;
    const phase = f < 0.03 ? 'Taxi' : f < 0.1 ? 'Climb' : f > 0.9 ? 'Descent' : 'Cruise';
    const ap = k => ({ name: AP[k][0], icao: k, iata: AP[k][1], lat: AP[k][2], lon: AP[k][3], country: { code: AP[k][4], name: AP[k][4] } });
    const total = Math.round(gc([A[2], A[3]], [B[2], B[3]], 1)[2]);
    return {
      bookingId: 1000 + i, phase: 7, pilot: { username: pilot, airline: 'vKLM', rank: { name: rank, abbreviation: rank } },
      booking: { callsign: cs, flightNumber: fn, costIndex: '30', type: code === 'B744' ? 'cargo' : 'scheduled', altitude: 36000, passengers: code === 'B744' ? 0 : 180, cargo: 12000, network: net },
      aircraft: { name, type: code, code, registration: reg }, route: { userRoute: null, companyRoute: null, routeLines: null },
      departureAirport: ap(d), arrivalAirport: ap(a),
      progress: { routeDistance: total, distanceRemaining: Math.round(total * (1 - f)), currentPhase: phase, groundSpeed: phase === 'Taxi' ? 12 : phase === 'Cruise' ? 480 : 290, magneticHeading: Math.round(brg), altitude: phase === 'Taxi' ? 0 : phase === 'Cruise' ? 36000 : 18000, latitude: lat, longitude: lon, estimatedArrivalTime: new Date(Date.now() + total * (1 - f) / 470 * 3600e3).toISOString(), timeRemaining: null, location: null, posreps: null },
    };
  });
}
function demoStats() {
  const base = { pilots: { current: 128, registrations: 214 }, pireps: { accepted: 3412, total: 3530, landingRate: -182, landingG: 1.21 }, hours: 9874, points: 412000, pax: 486210, cargo: 2104000, fuel: 18450000, distance: 4120400, generatedAt: new Date().toISOString() };
  return { allTime: base, month: { ...base, pilots: null, pireps: { accepted: 286, total: 294, landingRate: -176, landingG: 1.19 }, hours: 812, pax: 40210, cargo: 182000, distance: 341200 }, monthStart: new Date().toISOString().slice(0, 8) + '01' };
}

function _resetCache() { for (const k of Object.keys(cache)) delete cache[k]; }

module.exports = { liveFlights, statistics, check, configured, setDemo: v => { demoMode = !!v; }, _reset: () => { token = null; for (const k of Object.keys(cache)) delete cache[k]; } };
