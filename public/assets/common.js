// Shared helpers for the Lesomgeving and Staff pages: language, API calls, header, toasts and dialogs.
(function () {
  const LOGO = (color) => `<svg class="h-11 sm:h-12 w-auto" viewBox="0 0 340 135" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="vKLM Virtual Airline"><rect x="165" y="4" width="10" height="24" fill="${color}"/><rect x="158" y="11" width="24" height="10" fill="${color}"/><circle cx="129" cy="36" r="12" fill="${color}"/><circle cx="156" cy="36" r="12" fill="${color}"/><circle cx="184" cy="36" r="12" fill="${color}"/><circle cx="211" cy="36" r="12" fill="${color}"/><rect x="126" y="51" width="88" height="10" rx="1" fill="${color}"/><text x="170" y="106" text-anchor="middle" fill="${color}" font-family="Arial Black, Nunito, sans-serif" font-weight="900" font-size="54" letter-spacing="-1.5">vKLM</text><text x="170" y="128" text-anchor="middle" fill="${color}" font-family="Nunito, Arial, sans-serif" font-weight="700" font-size="16.5" letter-spacing="4.2">VIRTUAL AIRLINE</text></svg>`;

  const DICT = {
    nl: {
      operations: 'Operaties', fleet: 'Vloot', schedule: 'Rooster', live: 'Live', about: 'Over Ons', learning: 'Lesomgeving', staff: 'Staff',
      login: 'Inloggen met Discord', logout: 'Uitloggen', loading: 'Laden...', back: 'Terug', next: 'Volgende', previous: 'Vorige',
      close: 'Sluiten', cancel: 'Annuleren', confirm: 'Bevestigen', save: 'Opslaan', saved: 'Opgeslagen', error: 'Er ging iets mis',
      demoBanner: 'DEMO-MODUS: Discord wordt gesimuleerd. Zet DEMO_MODE=false in .env voor de echte Discord-koppeling.',
      roles: { exec: 'Executive Staff', academy: 'Academy Management', sfi: 'Senior Flight Instructor', fi: 'Flight Instructor', se: 'Single Engine Rating', me: 'Multi Engine Rating', tr: 'Type Rating' },
    },
    en: {
      operations: 'Operations', fleet: 'Fleet', schedule: 'Schedule', live: 'Live', about: 'About Us', learning: 'Learning Environment', staff: 'Staff',
      login: 'Log in with Discord', logout: 'Log out', loading: 'Loading...', back: 'Back', next: 'Next', previous: 'Previous',
      close: 'Close', cancel: 'Cancel', confirm: 'Confirm', save: 'Save', saved: 'Saved', error: 'Something went wrong',
      demoBanner: 'DEMO MODE: Discord is simulated. Set DEMO_MODE=false in .env for the real Discord connection.',
      roles: { exec: 'Executive Staff', academy: 'Academy Management', sfi: 'Senior Flight Instructor', fi: 'Flight Instructor', se: 'Single Engine Rating', me: 'Multi Engine Rating', tr: 'Type Rating' },
    },
  };

  const V = window.VKLM = {
    lang: localStorage.getItem('vklm_lang') || 'nl',
    dict: DICT,
    me: null,
    demo: false,
    features: {},
    pageDict: {},
    t(key) {
      const parts = key.split('.');
      for (const d of [V.pageDict[V.lang], DICT[V.lang], V.pageDict.nl, DICT.nl]) {
        let v = d; for (const p of parts) v = v && v[p];
        if (v !== undefined) return v;
      }
      return key;
    },
    esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
    async api(url, opts = {}) {
      const res = await fetch(url, {
        method: opts.method || (opts.body ? 'POST' : 'GET'),
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'vKLM' },
        body: opts.body ? JSON.stringify(opts.body) : undefined,
        credentials: 'same-origin',
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { const e = new Error(data.error || `${V.t('error')} (${res.status})`); e.status = res.status; e.data = data; throw e; }
      return data;
    },
    fmtDate(ts) { return ts ? new Date(ts).toLocaleString(V.lang === 'nl' ? 'nl-NL' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '-'; },
    fmtDay(ts) { return ts ? new Date(ts).toLocaleDateString(V.lang === 'nl' ? 'nl-NL' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '-'; },
    shuffle(a) { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; },

    toast(msg, kind = 'ok') {
      let box = document.getElementById('toasts');
      if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.className = 'fixed bottom-5 right-5 z-[70] space-y-2 max-w-sm'; document.body.appendChild(box); }
      const el = document.createElement('div');
      const col = kind === 'error' ? 'bg-red-600' : kind === 'warn' ? 'bg-amber-500' : 'bg-klm-navy';
      el.className = `${col} text-white font-bold text-sm px-5 py-3 rounded-2xl shadow-xl fade-in flex items-start gap-2`;
      el.innerHTML = `<i class="fa-solid ${kind === 'error' ? 'fa-circle-exclamation' : kind === 'warn' ? 'fa-triangle-exclamation' : 'fa-circle-check'} mt-0.5"></i><span>${V.esc(msg)}</span>`;
      box.appendChild(el);
      setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 300); }, kind === 'error' ? 6000 : 3500);
    },

    // Simple dialog. Returns a promise: true when confirmed.
    dialog({ title, body, confirm, cancel, danger, wide }) {
      return new Promise(resolve => {
        const wrap = document.createElement('div');
        wrap.className = 'fixed inset-0 z-[60] flex items-center justify-center bg-klm-navy/60 p-4 fade-in';
        wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true');
        wrap.innerHTML = `<div class="bg-white rounded-[2rem] ${wide ? 'max-w-3xl' : 'max-w-lg'} w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
          <button type="button" data-x class="absolute top-5 right-5 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center" aria-label="${V.t('close')}"><i class="fa-solid fa-xmark text-lg"></i></button>
          <h2 class="text-2xl font-black text-klm-navy mb-3 pr-10">${title || ''}</h2>
          <div class="text-slate-600 font-semibold">${body || ''}</div>
          <div class="flex flex-wrap justify-end gap-3 mt-6">
            ${cancel !== false ? `<button type="button" data-no class="px-6 py-3 rounded-full font-extrabold bg-slate-100 hover:bg-slate-200">${cancel || V.t('cancel')}</button>` : ''}
            ${confirm ? `<button type="button" data-yes class="px-6 py-3 rounded-full font-extrabold text-white ${danger ? 'bg-red-600 hover:bg-red-700' : 'bg-[#00A1DE] hover:bg-[#0082B4] shadow-pill'}">${confirm}</button>` : ''}
          </div></div>`;
        // Hide first and remove a moment later, so the code after "await V.dialog()" can still read the inputs
        const done = v => { wrap.style.display = 'none'; document.removeEventListener('keydown', esc); resolve(v); setTimeout(() => wrap.remove(), 0); };
        const esc = e => { if (e.key === 'Escape') done(false); };
        wrap.addEventListener('click', e => { if (e.target === wrap || e.target.closest('[data-x],[data-no]')) done(false); if (e.target.closest('[data-yes]')) done(true); });
        document.addEventListener('keydown', esc);
        document.body.appendChild(wrap);
        (wrap.querySelector('[data-yes]') || wrap.querySelector('[data-x]')).focus();
      });
    },

    avatar(u, size = 'w-10 h-10') {
      return u && u.avatar ? `<img src="${V.esc(u.avatar)}" alt="" class="${size} rounded-full object-cover bg-klm-light">` : `<div class="${size} rounded-full bg-klm-light text-klm-blue flex items-center justify-center font-black">${V.esc((u && u.displayName || '?')[0])}</div>`;
    },
    roleChip(r) {
      const col = { exec: 'bg-klm-navy text-white', academy: 'bg-[#0082B4] text-white', sfi: 'bg-violet-600 text-white', fi: 'bg-emerald-600 text-white', se: 'bg-klm-light text-[#0082B4]', me: 'bg-klm-light text-[#0082B4]', tr: 'bg-klm-light text-[#0082B4]' }[r] || 'bg-slate-100';
      const icon = { exec: 'fa-crown', academy: 'fa-chalkboard-user', sfi: 'fa-user-tie', fi: 'fa-person-chalkboard', se: 'fa-plane', me: 'fa-plane-up', tr: 'fa-jet-fighter-up' }[r] || 'fa-tag';
      return `<span class="${col} inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full"><i class="fa-solid ${icon} text-[10px]"></i>${V.t('roles.' + r)}</span>`;
    },

    header(active) {
      const nav = [['/#live', 'live'], ['/#operaties', 'operations'], ['/#vloot', 'fleet'], ['/#over-ons', 'about']];
      const me = V.me;
      const userBox = me ? `
        <div class="relative" id="user-menu-wrap">
          <button type="button" id="user-menu-btn" class="flex items-center gap-2 bg-white/15 hover:bg-white/25 rounded-full pl-1 pr-3 py-1 cursor-pointer" aria-haspopup="true" aria-expanded="false">
            ${V.avatar(me, 'w-8 h-8')}<span class="hidden md:inline font-extrabold text-sm max-w-[9rem] truncate">${V.esc(me.displayName)}</span><i class="fa-solid fa-chevron-down text-xs"></i>
          </button>
          <div id="user-menu" class="hidden absolute right-0 mt-2 w-64 bg-white text-klm-navy rounded-3xl shadow-xl p-3 border border-slate-100">
            <div class="px-3 py-2"><p class="font-black truncate">${V.esc(me.displayName)}</p><p class="text-xs text-slate-500 truncate">@${V.esc(me.username)}</p></div>
            <div class="flex flex-wrap gap-1.5 px-3 pb-3">${me.roles.map(V.roleChip).join('') || '<span class="text-xs text-slate-400 font-bold">-</span>'}</div>
            <a href="/academy" class="block px-3 py-2 rounded-2xl hover:bg-klm-light font-bold text-sm"><i class="fa-solid fa-graduation-cap w-5"></i> ${V.t('learning')}</a>
            ${me.isStaff ? `<a href="/staff" class="block px-3 py-2 rounded-2xl hover:bg-klm-light font-bold text-sm"><i class="fa-solid fa-user-shield w-5"></i> Staff</a>` : ''}
            <button type="button" id="logout-btn" class="w-full text-left px-3 py-2 rounded-2xl hover:bg-red-50 text-red-600 font-bold text-sm cursor-pointer"><i class="fa-solid fa-right-from-bracket w-5"></i> ${V.t('logout')}</button>
          </div>
        </div>` : '';
      const html = `
      ${V.demo ? `<div class="bg-amber-400 text-klm-navy text-xs sm:text-sm font-extrabold text-center px-4 py-2"><i class="fa-solid fa-flask mr-1"></i>${V.t('demoBanner')}</div>` : ''}
      <header class="sticky top-4 z-40 px-4 sm:px-6 lg:px-10 mt-4">
        <nav aria-label="Hoofdnavigatie" class="max-w-6xl mx-auto bg-[#00A1DE] text-white rounded-full shadow-lg px-5 sm:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-4 border border-white/20">
          <a href="/" class="flex items-center shrink-0" aria-label="vKLM Virtual Airline Home">${LOGO('#FFFFFF')}</a>
          <div class="hidden lg:flex items-center gap-1 xl:gap-2 font-extrabold text-[15px]">
            ${nav.map(([h, k]) => `<a href="${h}" class="${active === 'staff' ? 'hidden xl:inline-block px-3' : 'px-4'} py-2 rounded-full hover:bg-white/15 transition-colors whitespace-nowrap">${V.t(k)}</a>`).join('')}
            <a href="/academy" class="px-4 py-2 rounded-full transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${active === 'academy' ? 'bg-white/20' : 'hover:bg-white/15'}"><i class="fa-solid fa-graduation-cap text-xs"></i>${V.t('learning')}</a>
            ${active === 'staff' ? `<a href="/staff" class="px-4 py-2 rounded-full bg-white/20 inline-flex items-center gap-1.5 whitespace-nowrap"><i class="fa-solid fa-user-shield text-xs"></i>Staff</a>` : ''}
          </div>
          <div class="flex items-center gap-2 sm:gap-3">
            <div class="inline-flex items-center bg-black/15 p-1 rounded-full" role="group" aria-label="Taal / Language">
              ${['nl', 'en'].map(l => `<button type="button" data-lang="${l}" aria-pressed="${V.lang === l}" class="px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer ${V.lang === l ? 'bg-white text-[#00A1DE] shadow-sm' : 'text-white hover:bg-white/15'}">${l.toUpperCase()}</button>`).join('')}
            </div>
            ${userBox}
          </div>
        </nav>
      </header>`;
      const el = document.getElementById('site-header');
      el.innerHTML = html;
      el.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { V.lang = b.dataset.lang; localStorage.setItem('vklm_lang', V.lang); document.documentElement.lang = V.lang; V.onLang && V.onLang(); });
      const btn = document.getElementById('user-menu-btn');
      if (btn) {
        const menu = document.getElementById('user-menu');
        btn.onclick = e => { e.stopPropagation(); menu.classList.toggle('hidden'); btn.setAttribute('aria-expanded', !menu.classList.contains('hidden')); };
        document.addEventListener('click', e => { if (!e.target.closest('#user-menu-wrap')) menu.classList.add('hidden'); });
        document.getElementById('logout-btn').onclick = async () => { await V.api('/auth/logout', { method: 'POST' }); location.href = '/'; };
      }
    },

    footer() {
      const el = document.getElementById('site-footer');
      if (!el) return;
      el.innerHTML = `<footer class="bg-white border-t border-slate-200/80 mt-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-semibold">
          <p>&copy; ${new Date().getFullYear()} vKLM Virtual Airline &bull; vKLM Flight Academy</p>
          <p class="text-center">${V.lang === 'nl' ? 'Alleen voor flight simulation. Niet verbonden met KLM of de KLM Flight Academy.' : 'For flight simulation only. Not affiliated with KLM or the KLM Flight Academy.'}</p>
          <a href="/staff" class="inline-flex items-center gap-1.5 font-extrabold text-[#0082B4] hover:text-[#00A1DE]"><i class="fa-solid fa-user-shield"></i> Staff login</a>
        </div></footer>`;
    },

    async boot() {
      document.documentElement.lang = V.lang;
      try {
        const r = await V.api('/api/me');
        V.me = r.user; V.demo = r.demo; V.features = r.features || {};
      } catch (e) { V.me = null; }
      return V.me;
    },

    loginUrl(next) { return '/auth/login?next=' + encodeURIComponent(next); },
    fmtTime(ts) { return new Date(ts).toLocaleTimeString(V.lang === 'nl' ? 'nl-NL' : 'en-GB', { hour: '2-digit', minute: '2-digit' }); },
    fmtUtc(ts) { const d = new Date(ts); return `${String(d.getUTCHours()).padStart(2, '0')}${String(d.getUTCMinutes()).padStart(2, '0')}Z`; },
    fmtWeekday(ts) { return new Date(ts).toLocaleDateString(V.lang === 'nl' ? 'nl-NL' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); },
    fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, (_, k) => (o[k] ?? '')); },

    // ---------- signature pad: draw with mouse, pen or finger. Returns { get(): dataURL|null, clear(), set(dataURL) }
    signaturePad(host, { height = 170 } = {}) {
      host.innerHTML = `<div class="relative bg-white rounded-2xl border-2 border-dashed border-slate-300"><canvas class="block w-full touch-none cursor-crosshair rounded-2xl" style="height:${height}px"></canvas>
        <div class="absolute left-6 right-6 bottom-8 border-b border-slate-300 pointer-events-none"></div><span class="absolute left-6 bottom-2 text-[11px] font-bold text-slate-400 pointer-events-none">${V.lang === 'nl' ? 'Teken hier je handtekening' : 'Sign here'}</span>
        <button type="button" data-sig-clear class="absolute top-2 right-2 text-xs font-extrabold bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full cursor-pointer"><i class="fa-solid fa-eraser mr-1"></i>${V.lang === 'nl' ? 'Wissen' : 'Clear'}</button></div>`;
      const cv = host.querySelector('canvas'), ctx = cv.getContext('2d');
      let drawing = false, dirty = false, last = null;
      const fit = () => { const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1; const img = dirty ? cv.toDataURL() : null; cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.scale(dpr, dpr); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#0B2545'; if (img) { const i = new Image(); i.onload = () => ctx.drawImage(i, 0, 0, r.width, r.height); i.src = img; } };
      requestAnimationFrame(fit);
      const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, p: e.pressure || 0.5 }; };
      cv.addEventListener('pointerdown', e => { drawing = true; last = pos(e); cv.setPointerCapture(e.pointerId); });
      cv.addEventListener('pointermove', e => { if (!drawing) return; const p = pos(e); ctx.lineWidth = 1.6 + p.p * 2.2; ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p; dirty = true; });
      const stop = () => { drawing = false; };
      cv.addEventListener('pointerup', stop); cv.addEventListener('pointercancel', stop);
      host.querySelector('[data-sig-clear]').onclick = () => { ctx.clearRect(0, 0, cv.width, cv.height); dirty = false; };
      // Trim the empty space around the signature so it sits nicely on the certificate
      const trimmed = () => {
        const w = cv.width, h = cv.height, data = ctx.getImageData(0, 0, w, h).data;
        let x0 = w, y0 = h, x1 = 0, y1 = 0;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] > 10) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        if (x1 <= x0 || y1 <= y0) return null;
        const pad = 12, out = document.createElement('canvas');
        out.width = Math.min(900, x1 - x0 + pad * 2); out.height = Math.min(320, y1 - y0 + pad * 2);
        const scale = Math.min(1, 900 / (x1 - x0 + pad * 2), 320 / (y1 - y0 + pad * 2));
        out.width = Math.round((x1 - x0 + pad * 2) * scale); out.height = Math.round((y1 - y0 + pad * 2) * scale);
        out.getContext('2d').drawImage(cv, x0 - pad, y0 - pad, x1 - x0 + pad * 2, y1 - y0 + pad * 2, 0, 0, out.width, out.height);
        return out.toDataURL('image/png');
      };
      return {
        get: () => (dirty ? trimmed() : null), clear: () => { ctx.clearRect(0, 0, cv.width, cv.height); dirty = false; },
        set: url => { const i = new Image(); i.onload = () => { const r = cv.getBoundingClientRect(); const sc = Math.min(r.width / i.width, r.height / i.height, 1); ctx.drawImage(i, (r.width - i.width * sc) / 2, (r.height - i.height * sc) / 2, i.width * sc, i.height * sc); dirty = true; }; i.src = url; },
      };
    },

    // ---------- badges
    trackColor(track) { return { se: ['#00A1DE', '#0073A8'], me: ['#0082B4', '#003D5C'], tr: ['#0B2545', '#13315C'] }[track] || ['#00A1DE', '#0073A8']; },
    courseBadge(b, size = 112) {
      const st = b.stages, n = ['theory', 'pre', 'exam', 'checkride'].filter(k => st[k]).length, full = n === 4;
      const [c1, c2] = V.trackColor(b.track), id = 'g' + b.course.replace(/\W/g, '');
      // four stars on the lower ring: theory, pre-quiz, exam, checkride
      const star = (cx, cy, r, on) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`; } return `<path d="${d}Z" fill="${on ? '#FFC845' : '#ffffff'}" stroke="${on ? '#B8860B' : 'none'}" stroke-width=".8" opacity="${on ? 1 : 0.4}"/>`; };
      const pip = (k, i) => { const a = (148 - i * 38.7) * Math.PI / 180; return star(60 + 47.5 * Math.cos(a), 60 + 47.5 * Math.sin(a), 6.2, !!st[k]); };
      return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" role="img" aria-label="${V.esc(b.title)}" class="${n ? '' : 'grayscale opacity-40'} drop-shadow-md">
        <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
        <circle cx="60" cy="60" r="57" fill="url(#${id})"/><circle cx="60" cy="60" r="57" fill="none" stroke="${full ? '#FFC845' : 'rgba(255,255,255,.35)'}" stroke-width="${full ? 3.5 : 2}"/>
        <circle cx="60" cy="60" r="38" fill="#ffffff"/><circle cx="60" cy="60" r="38" fill="none" stroke="${c1}" stroke-width="1.5" stroke-dasharray="2 3"/>
        <text x="60" y="56" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="900" font-size="${b.short.length > 8 ? 11 : 14}" fill="${c2}">${V.esc(b.short)}</text>
        <text x="60" y="72" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="800" font-size="8.5" fill="${c1}">${V.esc(b.aircraft)}</text>
        <text x="60" y="15.5" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="900" font-size="6.5" letter-spacing="1" fill="#ffffff">vKLM ACADEMY</text>
        ${['theory', 'pre', 'exam', 'checkride'].map(pip).join('')}
        ${full ? `<circle cx="60" cy="60" r="38" fill="none" stroke="#FFC845" stroke-width="2.5"/>` : ''}</svg>`;
    },
    specialBadge(s, size = 88) {
      const on = !!s.earned;
      return `<div class="relative flex items-center justify-center ${on ? '' : 'grayscale opacity-40'}" style="width:${size}px;height:${size}px">
        <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="absolute inset-0 drop-shadow-md"><defs><linearGradient id="sp${s.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${on ? '#FFC845' : '#cbd5e1'}"/><stop offset="1" stop-color="${on ? '#E09B00' : '#94a3b8'}"/></linearGradient></defs>
        <polygon points="50,3 91,26 91,74 50,97 9,74 9,26" fill="url(#sp${s.id})"/><polygon points="50,12 83,31 83,69 50,88 17,69 17,31" fill="#0B2545"/></svg>
        <i class="fa-solid ${s.icon} relative text-[#FFC845]" style="font-size:${size / 3.2}px"></i></div>`;
    },


    loginNotice() {
      const p = new URLSearchParams(location.search).get('login');
      if (!p) return;
      const msg = {
        'not-in-server': V.lang === 'nl' ? 'Je bent geen lid van de vKLM Discord-server. Word eerst lid en probeer het opnieuw.' : 'You are not a member of the vKLM Discord server. Join first and try again.',
        cancelled: V.lang === 'nl' ? 'Inloggen geannuleerd.' : 'Login cancelled.',
        invalid: V.lang === 'nl' ? 'De login is verlopen. Probeer het opnieuw.' : 'The login expired. Please try again.',
      }[p];
      if (msg) V.toast(msg, 'warn');
      history.replaceState(null, '', location.pathname);
    },
  };
})();
