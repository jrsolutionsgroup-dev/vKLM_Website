// vKLM website: live flight map + table, airline statistics and airline staff (homepage)
// Data: /api/public/live-flights and /api/public/stats (vAMSYS, cached on the server), /api/public/airline-staff
(function () {
  const REFRESH = 30e3;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'nl');
  const T = {
    nl: {
      inAir: n => n === 1 ? '1 vlucht in de lucht' : `${n} vluchten in de lucht`, updated: 'Bijgewerkt', stale: 'vAMSYS tijdelijk niet bereikbaar: laatst bekende gegevens',
      none: 'Op dit moment is er geen vKLM-vlucht in de lucht. Kijk later nog eens, of boek zelf een vlucht!', notSet: 'De live kaart wordt binnenkort gekoppeld aan vAMSYS.',
      demo: 'Voorbeeldgegevens (demo-modus)', loading: 'Live vluchten laden...',
      th: ['Vlucht', 'Piloot', 'Route', 'Toestel', 'Fase', 'Hoogte', 'Snelheid', 'Voortgang', 'ETA'],
      alt: 'Hoogte', gs: 'Grondsnelheid', hdg: 'Koers', left: 'nog', eta: 'Verwachte aankomst', network: 'Netwerk', offline: 'Offline', pax: 'passagiers', cargo: 'vracht',
      zoom: 'Klik op de kaart om te zoomen met je muiswiel', showAll: 'Alle vluchten tonen',
      sAll: 'Sinds de start', sMonth: 'Deze maand', pilots: 'Actieve piloten', flights: 'Vluchten', hours: 'Vlieguren', paxL: 'Passagiers', cargoL: 'Vracht', distance: 'Gevlogen afstand', landing: 'Gem. landing', points: 'Punten',
      statsNote: 'Statistieken uit vAMSYS, elke 10 minuten bijgewerkt. Invite- en rank-transfer-PIREPs tellen niet mee.', statsNone: 'De statistieken worden binnenkort gekoppeld aan vAMSYS.',
      phases: { boarding: 'Boarding', pushback: 'Pushback', taxi: 'Taxiën', 'taxi out': 'Taxiën', 'taxi in': 'Taxiën naar gate', takeoff: 'Start', 'take off': 'Start', departure: 'Vertrek', climb: 'Klimmen', cruise: 'Kruisvlucht', descent: 'Daling', approach: 'Nadering', final: 'Eindnadering', landing: 'Landing', landed: 'Geland', arrived: 'Aangekomen', parked: 'Aan de gate', 'go around': 'Doorstart', holding: 'Wachtpatroon' },
    },
    en: {
      inAir: n => n === 1 ? '1 flight in the air' : `${n} flights in the air`, updated: 'Updated', stale: 'vAMSYS temporarily unreachable: last known data',
      none: 'There is no vKLM flight in the air right now. Check back later, or book a flight yourself!', notSet: 'The live map will be connected to vAMSYS soon.',
      demo: 'Sample data (demo mode)', loading: 'Loading live flights...',
      th: ['Flight', 'Pilot', 'Route', 'Aircraft', 'Phase', 'Altitude', 'Speed', 'Progress', 'ETA'],
      alt: 'Altitude', gs: 'Ground speed', hdg: 'Heading', left: 'to go', eta: 'Estimated arrival', network: 'Network', offline: 'Offline', pax: 'passengers', cargo: 'cargo',
      zoom: 'Click the map to zoom with your mouse wheel', showAll: 'Show all flights',
      sAll: 'Since the start', sMonth: 'This month', pilots: 'Active pilots', flights: 'Flights', hours: 'Flight hours', paxL: 'Passengers', cargoL: 'Cargo', distance: 'Distance flown', landing: 'Avg. landing', points: 'Points',
      statsNote: 'Statistics from vAMSYS, updated every 10 minutes. Invite and rank transfer PIREPs are not included.', statsNone: 'The statistics will be connected to vAMSYS soon.',
      phases: {},
    },
  };
  const t = k => T[lang()][k];
  const nf = (v, d = 0) => (v == null ? '-' : new Intl.NumberFormat(lang() === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: d }).format(v));
  const compact = v => (v == null ? '-' : v >= 1e6 ? nf(v / 1e6, 1) + (lang() === 'en' ? 'M' : ' mln') : v >= 1e4 ? nf(Math.round(v / 1e3)) + 'k' : nf(v));
  const phase = p => { if (!p) return '-'; const k = String(p).toLowerCase().replace(/[_-]+/g, ' ').trim(); return (lang() === 'nl' && T.nl.phases[k]) || k.replace(/\b\w/g, c => c.toUpperCase()); };
  const utc = iso => { const d = new Date(iso); return iso && !isNaN(d) ? d.toISOString().slice(11, 16) + 'Z' : (iso ? esc(iso) : '-'); };
  const fl = a => (a == null ? '-' : a >= 10000 ? 'FL' + String(Math.round(a / 100)).padStart(3, '0') : nf(a) + ' ft');

  // ---------------------------------------------------------------- great circle (route line)
  function gcPath(a, b, n = 64) {
    const r = Math.PI / 180, la1 = a[0] * r, lo1 = a[1] * r, la2 = b[0] * r, lo2 = b[1] * r;
    const d = 2 * Math.asin(Math.sqrt(Math.sin((la2 - la1) / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin((lo2 - lo1) / 2) ** 2));
    if (!d) return [a, b];
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const f = i / n, A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d);
      const x = A * Math.cos(la1) * Math.cos(lo1) + B * Math.cos(la2) * Math.cos(lo2), y = A * Math.cos(la1) * Math.sin(lo1) + B * Math.cos(la2) * Math.sin(lo2), z = A * Math.sin(la1) + B * Math.sin(la2);
      pts.push([Math.atan2(z, Math.hypot(x, y)) / r, Math.atan2(y, x) / r]);
    }
    for (let i = 1; i < pts.length; i++) { while (pts[i][1] - pts[i - 1][1] > 180) pts[i][1] -= 360; while (pts[i][1] - pts[i - 1][1] < -180) pts[i][1] += 360; } // no jump over the date line
    return pts;
  }

  // ---------------------------------------------------------------- live flights
  let map = null, markers = {}, routeLayer = null, live = null, selected = null, timer = null;
  // ---------------------------------------------------------------- aircraft icons per type (top view, nose up)
  const KIND = {
    A21N: 'narrow', A320: 'narrow', A20N: 'narrow', A321: 'narrow', B737: 'narrow', B738: 'narrow', B739: 'narrow', B38M: 'narrow', B39M: 'narrow',
    A332: 'wide', A333: 'wide', A339: 'wide', A359: 'wide', A35K: 'wide', B772: 'wide', B77W: 'wide', B77L: 'wide', B788: 'wide', B789: 'wide', B78X: 'wide',
    B744: 'quad', B748: 'quad', E75L: 'regional', E75S: 'regional', E170: 'regional', E190: 'regional', E195: 'regional', E290: 'regional', E295: 'regional',
    DA40: 'da40', DA42: 'da42', DA62: 'da42',
  };
  const kindOf = code => { const c = String(code || '').toUpperCase(); return KIND[c] || (/^DA4/.test(c) ? 'da40' : /^E\d/.test(c) ? 'regional' : /^(B74|A38)/.test(c) ? 'quad' : /^(A3[3-5]|B7[6-8])/.test(c) ? 'wide' : 'narrow'); };
  // Icons: public/assets/aircraft-icons.js (from content/aircraft-icons/*.svg, one per ICAO type, nose up)
  const ICON_ALIAS = { A20N: 'A20N', A320: 'A20N', A21N: 'A321', A321: 'A321', A332: 'A332', A333: 'A333', A339: 'A333', A359: 'A359', A35K: 'A359',
    B737: 'B737', B738: 'B738', B38M: 'B738', B739: 'B739', B39M: 'B739', B744: 'B744', B748: 'B744', B772: 'B772', B77L: 'B772', B77W: 'B77W',
    B788: 'B789', B789: 'B789', B78X: 'B78X', E170: 'E175', E75L: 'E175', E75S: 'E175', E175: 'E175', E190: 'E190', E195: 'E190', E290: 'E295', E295: 'E295',
    DA40: 'DA40', DA42: 'DA42', DA62: 'DA42' };
  const KIND_ICON = { narrow: 'B738', wide: 'B789', quad: 'B744', regional: 'E190', da40: 'DA40', da42: 'DA42' };
  const iconFor = f => {
    const A = window.VKLM_AIRCRAFT || {}, c = String(f.aircraft && f.aircraft.code || '').toUpperCase();
    return A[ICON_ALIAS[c] || c] || A[KIND_ICON[kindOf(c)]] || null;
  };
  const iconSize = f => { const a = iconFor(f); return a ? Math.round(20 + Math.max(a.w, a.h) * 0.025) : 30; };
  const planeSvg = (f, sel) => {
    const a = iconFor(f), px = iconSize(f), fill = sel ? '#0B2545' : '#00A1DE';
    const rot = `transform:rotate(${f.hdg || 0}deg)`;
    if (!a) return `<div class="vklm-plane${sel ? ' sel' : ''}" style="width:${px}px;height:${px}px;${rot}"><svg viewBox="0 0 64 64" width="${px}" height="${px}" aria-hidden="true"><path d="M32 3c2.6 0 4 3 4 7v14l22 13v6l-22-6v13l7 5v5l-11-3-11 3v-5l7-5V37L6 43v-6l22-13V10c0-4 1.4-7 4-7z" fill="${fill}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg></div>`;
    const m = Math.max(a.w, a.h), halo = (m * 0.035).toFixed(1); // white edge so the plane stands out on any map colour
    const body = a.body.map(b => b.d);
    return `<div class="vklm-plane${sel ? ' sel' : ''}" style="width:${px}px;height:${px}px;${rot}"><svg viewBox="${(a.w - m) / 2} ${(a.h - m) / 2} ${m} ${m}" width="${px}" height="${px}" aria-hidden="true">`
      + `<g fill="#fff" stroke="#fff" stroke-width="${halo}" stroke-linejoin="round">${body.map(d => `<path d="${d}"/>`).join('')}</g>`
      + `<g fill="${fill}">${body.map(d => `<path d="${d}"/>`).join('')}</g>`
      + `<g fill="#fff" opacity=".85">${a.line.map(d => `<path d="${d}"/>`).join('')}</g></svg></div>`;
  };

  // ---------------------------------------------------------------- airline per flight (logos come from the page itself: brandSvgs)
  const airlineOf = f => {
    const k = kindOf(f.aircraft && f.aircraft.code), cs = String(f.callsign || f.flightNumber || '').toUpperCase();
    if (k === 'da40' || k === 'da42') return 'academy';
    if (/^(KLC|WA)/.test(cs)) return 'cityhopper';
    if (/^(MPH|MP)/.test(cs)) return 'martinair';
    if (/^(KLM|KL)/.test(cs)) return k === 'regional' ? 'cityhopper' : 'klm';
    return null;
  };
  const AIRLINE_NAME = { klm: 'KLM Royal Dutch Airlines', cityhopper: 'KLM Cityhopper', martinair: 'Martinair Cargo', academy: 'KLM Flight Academy' };
  const logo = (f, h) => {
    const a = airlineOf(f), svg = a && typeof brandSvgs !== 'undefined' && brandSvgs[a];
    return svg ? svg.replace(/class="[^"]*"/, `class="${h} w-auto" aria-label="${AIRLINE_NAME[a]}"`).replace(/aria-label="[^"]*Logo"/, '') : '';
  };

  function initMap() {
    if (map || !window.L || !$('live-map')) return;
    map = L.map('live-map', { worldCopyJump: true, scrollWheelZoom: false, minZoom: 2, maxZoom: 12, zoomControl: true, attributionControl: true }).setView([42, 0], 2.4);
    // the background map is added after the first data load (see setTiles)
    map.on('click', () => map.scrollWheelZoom.enable());
    map.on('mouseout', () => map.scrollWheelZoom.disable());
    routeLayer = L.layerGroup().addTo(map);
    // the vKLM logo in the corner of the map (a copy of the logo on this page)
    const src = document.querySelector('svg[aria-label="vKLM Virtual Airline Blauw Logo"]');
    if (src) {
      const Brand = L.Control.extend({ onAdd() { const d = L.DomUtil.create('div', 'vklm-map-logo'); const c = src.cloneNode(true); c.removeAttribute('class'); c.setAttribute('aria-hidden', 'true'); d.appendChild(c); return d; } });
      new Brand({ position: 'topright' }).addTo(map);
    }
  }

  function popupHtml(f) {
    const lg = logo(f, 'h-6');
    return `<div class="min-w-[220px]">${lg ? `<div class="mb-1.5">${lg}</div>` : ''}<p class="font-black text-[#0B2545] text-base">${esc(f.callsign || f.flightNumber)} <span class="text-xs font-extrabold text-slate-400">${esc(f.aircraft.code || '')}</span></p>
      <p class="font-extrabold text-[#0082B4]">${esc(f.dep ? f.dep.icao : '?')} → ${esc(f.arr ? f.arr.icao : '?')}</p>
      <p class="text-xs font-bold text-slate-500 mb-1">${esc(f.dep ? f.dep.name : '')} - ${esc(f.arr ? f.arr.name : '')}</p>
      <p class="text-xs font-bold">${esc(f.pilot || '')}${f.rank ? ' · ' + esc(f.rank) : ''}</p>
      <p class="text-xs font-bold">${t('alt')}: ${fl(f.alt)} · ${t('gs')}: ${f.gs == null ? '-' : nf(f.gs) + ' kt'}</p>
      <p class="text-xs font-bold">${phase(f.phase)}${f.left != null ? ` · ${nf(f.left)} NM ${t('left')}` : ''}${f.eta ? ` · ETA ${utc(f.eta)}` : ''}</p></div>`;
  }

  function drawRoute(f) {
    routeLayer.clearLayers();
    if (!f || !f.dep || !f.arr || f.dep.lat == null || f.arr.lat == null) return;
    const dep = [f.dep.lat, f.dep.lon], arr = [f.arr.lat, f.arr.lon], here = f.lat != null ? [f.lat, f.lon] : null;
    if (here) {
      L.polyline(gcPath(dep, here), { color: '#00A1DE', weight: 3, opacity: 0.95 }).addTo(routeLayer);
      L.polyline(gcPath(here, arr), { color: '#0B2545', weight: 2, opacity: 0.6, dashArray: '6 8' }).addTo(routeLayer);
    } else L.polyline(gcPath(dep, arr), { color: '#0B2545', weight: 2, opacity: 0.6, dashArray: '6 8' }).addTo(routeLayer);
    [[f.dep, '#00A1DE'], [f.arr, '#0B2545']].forEach(([a, c]) => L.circleMarker([a.lat, a.lon], { radius: 6, color: '#fff', weight: 2, fillColor: c, fillOpacity: 1 }).bindTooltip(`${esc(a.icao)} · ${esc(a.name)}`, { direction: 'top' }).addTo(routeLayer));
  }

  function select(id, fly) {
    selected = id;
    const f = live && live.flights.find(x => String(x.id) === String(id));
    Object.entries(markers).forEach(([k, m]) => { const g = live.flights.find(x => String(x.id) === k); if (g) m.setIcon(icon(g)); });
    document.querySelectorAll('[data-flight]').forEach(r => r.classList.toggle('bg-[#E6F6FC]', r.dataset.flight === String(id)));
    drawRoute(f);
    if (f && map) {
      if (markers[f.id]) markers[f.id].openPopup();
      if (fly) {
        const pts = [f.dep, f.arr].filter(a => a && a.lat != null).map(a => [a.lat, a.lon]).concat(f.lat != null ? [[f.lat, f.lon]] : []);
        if (pts.length > 1) map.fitBounds(L.latLngBounds(pts).pad(0.25), { maxZoom: 7 }); else if (pts.length) map.setView(pts[0], 6);
        $('live-map').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    $('live-showall').classList.toggle('hidden', !f);
  }
  const icon = f => { const px = iconSize(f); return L.divIcon({ className: 'vklm-plane-icon', html: planeSvg(f, String(f.id) === String(selected)), iconSize: [px, px], iconAnchor: [px / 2, px / 2], popupAnchor: [0, -px / 2] }); };

  function renderLive() {
    if (!live) return;
    const flights = live.flights || [];
    $('live-count').textContent = t('inAir')(flights.length);
    $('live-updated').textContent = live.demo ? t('demo') : live.stale ? t('stale') : live.updated ? `${t('updated')} ${new Date(live.updated).toLocaleTimeString(lang() === 'en' ? 'en-GB' : 'nl-NL', { hour: '2-digit', minute: '2-digit' })}` : '';
    $('live-updated').className = 'text-xs font-extrabold ' + (live.stale ? 'text-amber-700' : 'text-slate-500');
    const empty = $('live-empty');
    if (!live.configured && !live.demo) { empty.textContent = t('notSet'); empty.classList.remove('hidden'); }
    else if (!flights.length) { empty.textContent = t('none'); empty.classList.remove('hidden'); }
    else empty.classList.add('hidden');

    // map markers
    if (map) {
      const keep = new Set();
      flights.filter(f => f.lat != null && f.lon != null).forEach(f => {
        keep.add(String(f.id));
        if (markers[f.id]) { markers[f.id].setLatLng([f.lat, f.lon]).setIcon(icon(f)); markers[f.id].getPopup().setContent(popupHtml(f)); }
        else markers[f.id] = L.marker([f.lat, f.lon], { icon: icon(f), title: f.callsign || '' }).bindPopup(popupHtml(f)).on('click', () => select(f.id)).addTo(map);
      });
      Object.keys(markers).forEach(k => { if (!keep.has(k)) { map.removeLayer(markers[k]); delete markers[k]; } });
      if (selected != null) { const f = flights.find(x => String(x.id) === String(selected)); if (f) drawRoute(f); else { selected = null; routeLayer.clearLayers(); } }
    }

    // table
    const th = t('th');
    $('live-table').innerHTML = flights.length ? `<table class="w-full text-left border-collapse min-w-[880px]"><thead><tr class="bg-[#F4FAFD] text-klm-navy text-xs uppercase tracking-wider font-extrabold border-b border-slate-200">${th.map((h, i) => `<th class="py-3 px-4${i >= 5 && i !== 7 ? ' text-right' : ''}">${h}</th>`).join('')}</tr></thead>
      <tbody class="divide-y divide-slate-100 text-sm font-semibold">${flights.map(f => `<tr data-flight="${esc(f.id)}" tabindex="0" class="hover:bg-[#F4FAFD] cursor-pointer transition-colors${String(f.id) === String(selected) ? ' bg-[#E6F6FC]' : ''}">
        <td class="py-3 px-4">${logo(f, 'h-5') ? `<span class="block mb-1">${logo(f, 'h-5')}</span>` : ''}<span class="font-black text-[#00A1DE]">${esc(f.callsign || f.flightNumber || '-')}</span>${f.flightNumber && f.callsign !== f.flightNumber ? `<span class="block text-xs font-bold text-slate-400">${esc(f.flightNumber)}</span>` : ''}</td>
        <td class="py-3 px-4"><span class="font-extrabold">${esc(f.pilot || '-')}</span>${f.rank ? `<span class="block text-xs font-bold text-slate-400">${esc(f.rank)}</span>` : ''}</td>
        <td class="py-3 px-4 whitespace-nowrap"><span class="font-black">${esc(f.dep ? f.dep.icao : '?')}</span> <i class="fa-solid fa-plane text-[10px] text-[#00A1DE] mx-1"></i> <span class="font-black">${esc(f.arr ? f.arr.icao : '?')}</span><span class="block text-xs font-bold text-slate-400 truncate max-w-[14rem]">${esc(f.arr ? f.arr.name : '')}</span></td>
        <td class="py-3 px-4"><span class="bg-slate-100 px-2.5 py-1 rounded-full text-xs font-extrabold">${esc(f.aircraft.code || '-')}</span>${f.aircraft.reg ? `<span class="block text-xs font-bold text-slate-400 mt-1">${esc(f.aircraft.reg)}</span>` : ''}</td>
        <td class="py-3 px-4">${esc(phase(f.phase))}${f.network ? `<span class="block text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">${esc(f.network)}</span>` : ''}</td>
        <td class="py-3 px-4 text-right whitespace-nowrap">${fl(f.alt)}</td>
        <td class="py-3 px-4 text-right whitespace-nowrap">${f.gs == null ? '-' : nf(f.gs) + ' kt'}</td>
        <td class="py-3 px-4 min-w-[9rem]">${f.pct == null ? '-' : `<div class="flex items-center gap-2"><div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-[#00A1DE] rounded-full" style="width:${f.pct}%"></div></div><span class="text-xs font-extrabold text-slate-500 w-9 text-right">${f.pct}%</span></div>`}</td>
        <td class="py-3 px-4 text-right whitespace-nowrap font-extrabold">${f.eta ? utc(f.eta) : '-'}</td></tr>`).join('')}</tbody></table>` : '';
  }

  let tilesSet = false;
  function setTiles(cfg) { // CARTO Voyager with a key, otherwise OpenStreetMap
    if (tilesSet || !map) return; tilesSet = true;
    const osm = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';
    if (cfg && cfg.provider === 'carto' && cfg.key) L.tileLayer('https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=' + encodeURIComponent(cfg.key), { maxZoom: 19, attribution: osm + ' &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener">CARTO</a>' }).addTo(map);
    else L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: osm }).addTo(map);
  }
  async function loadLive() {
    try {
      const r = await fetch('/api/public/live-flights', { headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(r.status);
      live = await r.json();
      setTiles(live.tiles);
    } catch (e) { if (!live) live = { configured: true, stale: true, flights: [] }; else live.stale = true; }
    setTiles(live && live.tiles);
    renderLive();
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(async () => { if (!document.hidden) await loadLive(); schedule(); }, REFRESH); }

  // ---------------------------------------------------------------- statistics
  let stats = null;
  function renderStats() {
    const box = $('stats-grid'); if (!box || !stats) return;
    if (!stats.configured && !stats.demo) { box.innerHTML = `<p class="col-span-full text-center font-bold text-slate-400 py-6">${t('statsNone')}</p>`; $('stats-month').innerHTML = ''; return; }
    const a = stats.allTime || {}, m = stats.month || {}, u = stats.unit || 'kg';
    const tile = (icon, value, label, sub) => `<div class="bg-white rounded-3xl p-5 sm:p-6 shadow-card border border-slate-100"><div class="w-11 h-11 rounded-2xl bg-[#E6F6FC] text-[#00A1DE] flex items-center justify-center text-lg mb-3"><i class="fa-solid ${icon}"></i></div><p class="text-2xl sm:text-3xl font-black text-klm-navy">${value}</p><p class="text-sm font-extrabold text-slate-500">${label}</p>${sub ? `<p class="text-xs font-bold text-slate-400 mt-1">${sub}</p>` : ''}</div>`;
    box.innerHTML = [
      tile('fa-id-badge', nf(a.pilots && a.pilots.current), t('pilots')),
      tile('fa-plane-circle-check', nf(a.pireps && a.pireps.accepted), t('flights')),
      tile('fa-clock', nf(a.hours), t('hours')),
      tile('fa-people-group', compact(a.pax), t('paxL')),
      tile('fa-box', compact(a.cargo) + ' ' + u, t('cargoL')),
      tile('fa-route', compact(a.distance) + ' NM', t('distance')),
      tile('fa-plane-arrival', a.pireps && a.pireps.landingRate != null ? nf(Math.round(a.pireps.landingRate)) + ' fpm' : '-', t('landing'), a.pireps && a.pireps.landingG != null ? nf(a.pireps.landingG, 2) + ' G' : ''),
      tile('fa-satellite-dish', live ? nf((live.flights || []).length) : '-', lang() === 'en' ? 'In the air now' : 'Nu in de lucht'),
    ].join('');
    const mi = (v, l) => `<div class="bg-white/15 rounded-2xl px-4 py-3"><p class="text-xl font-black">${v}</p><p class="text-xs font-extrabold text-white/80">${l}</p></div>`;
    $('stats-month').innerHTML = stats.month ? `<p class="text-xs font-extrabold uppercase tracking-wider text-white/80 mb-3"><i class="fa-solid fa-calendar-days mr-1"></i>${t('sMonth')}</p><div class="grid grid-cols-2 gap-3">${mi(nf(m.pireps && m.pireps.accepted), t('flights'))}${mi(nf(m.hours), t('hours'))}${mi(compact(m.pax), t('paxL'))}${mi(compact(m.distance) + ' NM', t('distance'))}</div>` : '';
    $('stats-note').textContent = t('statsNote');
  }
  async function loadStats() {
    try { const r = await fetch('/api/public/stats'); if (r.ok) stats = await r.json(); } catch (e) {}
    renderStats();
  }

  // ---------------------------------------------------------------- airline staff
  let staff = null;
  const initials = n => String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
  function renderStaff() {
    const sec = $('airline-staff'); if (!sec || !staff) return;
    if (!staff.staff.length) { sec.classList.add('hidden'); return; }
    const card = s => `<li class="bg-[#F4FAFD] rounded-3xl p-4 flex items-center gap-4">
        <span class="relative w-14 h-14 rounded-full bg-[#00A1DE] text-white font-black text-lg flex items-center justify-center ring-4 ring-white shrink-0">${esc(initials(s.name))}${s.avatar ? `<img src="${esc(s.avatar)}" alt="" class="absolute inset-0 w-14 h-14 rounded-full object-cover bg-white" loading="lazy" onerror="this.remove()">` : ''}</span>
        <div class="min-w-0"><p class="font-black text-klm-navy truncate">${esc(s.name)}</p><p class="text-sm font-bold text-slate-600">${esc(s.position)}</p>${s.callsign ? `<span class="inline-block mt-1 bg-white text-[#0082B4] text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border border-[#00A1DE]/20">${esc(s.callsign)}</span>` : ''}</div></li>`;
    $('airline-staff-groups').innerHTML = staff.departments.map(d => { const people = staff.staff.filter(s => s.department === d.id);
      return `<div><h3 class="text-sm font-extrabold uppercase tracking-wider text-[#00A1DE] mb-3 pb-2 border-b-2 border-[#E6F6FC]">${esc(d[lang()])}</h3>
        ${people.length ? `<ul class="space-y-3">${people.map(card).join('')}</ul>` : `<p class="text-sm font-bold text-slate-400">-</p>`}</div>`; }).join('');
    sec.classList.remove('hidden');
  }
  async function loadStaff() {
    try { const r = await fetch('/api/public/airline-staff'); if (r.ok) staff = await r.json(); } catch (e) {}
    renderStaff();
  }

  // ---------------------------------------------------------------- start
  window.vklmSite = { render() { renderLive(); renderStats(); renderStaff(); } };
  document.addEventListener('DOMContentLoaded', () => {
    initMap();
    const tb = $('live-table');
    if (tb) {
      tb.addEventListener('click', e => { const r = e.target.closest('[data-flight]'); if (r) select(r.dataset.flight, true); });
      tb.addEventListener('keydown', e => { const r = e.target.closest('[data-flight]'); if (r && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(r.dataset.flight, true); } });
    }
    const all = $('live-showall');
    if (all) all.onclick = () => { select(null); if (map) { map.closePopup(); const pts = (live.flights || []).filter(f => f.lat != null).map(f => [f.lat, f.lon]); if (pts.length) map.fitBounds(L.latLngBounds(pts).pad(0.3), { maxZoom: 5 }); } };
    loadLive().then(() => { renderStats(); if (map && live && live.flights.length) { const pts = live.flights.filter(f => f.lat != null).map(f => [f.lat, f.lon]); if (pts.length > 1) map.fitBounds(L.latLngBounds(pts).pad(0.3), { maxZoom: 5 }); } });
    loadStats(); loadStaff(); schedule();
    document.addEventListener('visibilitychange', () => { if (!document.hidden) loadLive(); });
  });
})();
