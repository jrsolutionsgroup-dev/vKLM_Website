// vKLM site status: maintenance mode and "academy temporarily unavailable" (set by Executive Staff in the staff dashboard).
// Staff members who are logged in see the site as normal, with a small banner that the mode is on.
// Include on every page with <script src="/assets/status.js" data-page="home|academy|staff|certificate"></script>
(function () {
  const me = document.currentScript, page = (me && me.dataset.page) || 'home';
  const lang = () => { try { if (localStorage.getItem('vklm_lang') === 'en') return 'en'; } catch (e) {} return document.documentElement.lang === 'en' ? 'en' : 'nl'; };
  const T = {
    nl: { mTitle: 'We zijn even aan het onderhouden', mText: 'De website van vKLM is tijdelijk niet beschikbaar door onderhoud. Probeer het later nog eens. Op Discord houden we je op de hoogte.',
      aTitle: 'De academy is tijdelijk niet beschikbaar', aText: 'De vKLM Flight Academy is op dit moment gesloten. Je voortgang blijft bewaard. Kijk later nog eens, of volg het nieuws op Discord.',
      discord: 'Naar onze Discord', close: 'Sluiten', home: 'Naar de homepage', staff: 'Staff login', bannerM: 'Onderhoudsmodus staat AAN: bezoekers zien de onderhoudspagina.', bannerA: 'De academy staat UIT: studenten zien de melding "tijdelijk niet beschikbaar".', manage: 'Wijzigen' },
    en: { mTitle: 'We are doing some maintenance', mText: 'The vKLM website is temporarily unavailable for maintenance. Please try again later. We keep you posted on Discord.',
      aTitle: 'The academy is temporarily unavailable', aText: 'The vKLM Flight Academy is closed at the moment. Your progress is kept. Check back later, or follow the news on Discord.',
      discord: 'Go to our Discord', close: 'Close', home: 'Go to the homepage', staff: 'Staff login', bannerM: 'Maintenance mode is ON: visitors see the maintenance page.', bannerA: 'The academy is OFF: students see the "temporarily unavailable" message.', manage: 'Change' },
  };
  const t = k => T[lang()][k];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DISCORD = 'https://discord.gg/z7mdS7jq3H';
  const css = `.vk-st{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Nunito,system-ui,sans-serif}
    .vk-st.full{background:linear-gradient(135deg,#00A1DE,#0B2545)}.vk-st.modal{background:rgba(11,37,69,.55);backdrop-filter:blur(3px)}
    .vk-card{background:#fff;color:#0B2545;border-radius:2rem;max-width:34rem;width:100%;padding:2.25rem;text-align:center;box-shadow:0 25px 60px rgba(11,37,69,.35)}
    .vk-ico{width:4.5rem;height:4.5rem;border-radius:1.5rem;background:#E6F6FC;color:#00A1DE;display:flex;align-items:center;justify-content:center;margin:0 auto 1.25rem;font-size:2rem}
    .vk-card h2{font-size:1.6rem;font-weight:900;margin:0 0 .75rem;line-height:1.2}.vk-card p{font-weight:600;color:#475569;margin:0 0 1rem;line-height:1.55;white-space:pre-line}
    .vk-btns{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center;margin-top:1.5rem}.vk-btn{display:inline-flex;align-items:center;gap:.5rem;border-radius:999px;padding:.75rem 1.4rem;font-weight:800;font-size:.95rem;text-decoration:none;border:0;cursor:pointer}
    .vk-btn.p{background:#00A1DE;color:#fff}.vk-btn.d{background:#5865F2;color:#fff}.vk-btn.g{background:#F1F5F9;color:#0B2545}.vk-small{display:block;margin-top:1.25rem;font-size:.8rem;font-weight:800;color:#94A3B8;text-decoration:none}
    .vk-banner{position:fixed;left:50%;transform:translateX(-50%);bottom:16px;z-index:100000;background:#B45309;color:#fff;font:800 13px Nunito,system-ui,sans-serif;padding:10px 16px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.25);display:flex;gap:10px;align-items:center;max-width:calc(100% - 24px)}
    .vk-banner a{color:#fff;text-decoration:underline}`;
  const addCss = () => { if (document.getElementById('vk-st-css')) return; const s = document.createElement('style'); s.id = 'vk-st-css'; s.textContent = css; document.head.appendChild(s); };

  function box(kind, title, text, buttons, small) {
    addCss();
    const d = document.createElement('div');
    d.className = 'vk-st ' + kind; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'vk-st-title');
    d.innerHTML = `<div class="vk-card"><div class="vk-ico"><i class="fa-solid ${kind === 'full' && title === t('mTitle') ? 'fa-screwdriver-wrench' : 'fa-graduation-cap'}"></i></div>
      <h2 id="vk-st-title">${esc(title)}</h2><p>${esc(text)}</p><div class="vk-btns">${buttons}</div>${small || ''}</div>`;
    document.body.appendChild(d);
    if (kind === 'full') document.documentElement.style.overflow = 'hidden';
    const first = d.querySelector('a,button'); if (first) first.focus();
    return d;
  }
  const discordBtn = `<a class="vk-btn d" href="${DISCORD}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-discord"></i>${t('discord')}</a>`;

  function maintenance(st) {
    box('full', t('mTitle'), st.maintenance.message || t('mText'), discordBtn, `<a class="vk-small" href="/staff">${t('staff')}</a>`);
  }
  function academyFull(st) {
    box('full', t('aTitle'), st.academyClosed.message || t('aText'), `<a class="vk-btn p" href="/"><i class="fa-solid fa-house"></i>${t('home')}</a>${discordBtn}`);
  }
  function academyModal(st) {
    const d = box('modal', t('aTitle'), st.academyClosed.message || t('aText'), `<button type="button" class="vk-btn g" data-close>${t('close')}</button>${discordBtn}`);
    const close = () => { d.remove(); document.removeEventListener('keydown', esc_); };
    const esc_ = e => { if (e.key === 'Escape') close(); };
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', esc_);
  }
  function banner(st) {
    addCss();
    const b = document.createElement('div'); b.className = 'vk-banner'; b.setAttribute('role', 'status');
    b.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i><span>${esc([st.maintenance.on && t('bannerM'), st.academyClosed.on && t('bannerA')].filter(Boolean).join(' '))}</span>${page === 'staff' ? '' : `<a href="/staff#/website">${t('manage')}</a>`}`;
    document.body.appendChild(b);
  }

  async function run() {
    let st;
    try { const r = await fetch('/api/public/site-status', { cache: 'no-store', credentials: 'same-origin' }); if (!r.ok) return; st = await r.json(); } catch (e) { return; }
    if (!st.maintenance.on && !st.academyClosed.on) return;
    if (st.bypass || page === 'staff') return banner(st);
    if (st.maintenance.on) return maintenance(st);
    if (page === 'academy') return academyFull(st);
    if (page === 'certificate') return; // certificate checks keep working
    // other pages: a click on a link to the academy shows the message instead
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      const u = new URL(a.getAttribute('href'), location.href);
      if (u.origin === location.origin && /^\/academy(\/|$|\.html)/.test(u.pathname)) { e.preventDefault(); academyModal(st); }
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
