// vKLM Flight Academy - certificate (oorkonde) and public verification
(function () {
  const V = window.VKLM, esc = V.esc;
  const root = document.getElementById('cert-root'), actions = document.getElementById('actions');
  const no = new URLSearchParams(location.search).get('no') || '';
  const nl = V.lang === 'nl';
  const day = ts => new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const trackName = { se: 'Single Engine Rating', me: 'Multi Engine Rating', tr: 'Type Rating' };

  const crown = (c = '#00A1DE') => `<svg viewBox="0 0 165 98" width="150" role="img" aria-label="vKLM Flight Academy"><rect x="79.5" y="2" width="6" height="14" fill="${c}"/><rect x="75.5" y="6" width="14" height="6" fill="${c}"/><circle cx="57" cy="21" r="6.5" fill="${c}"/><circle cx="73" cy="21" r="6.5" fill="${c}"/><circle cx="92" cy="21" r="6.5" fill="${c}"/><circle cx="108" cy="21" r="6.5" fill="${c}"/><rect x="55" y="30" width="55" height="6" fill="${c}"/><text x="82.5" y="66" text-anchor="middle" fill="${c}" font-family="Arial Black, Nunito, sans-serif" font-weight="900" font-size="34" letter-spacing="-1">vKLM</text><text x="82.5" y="90" text-anchor="middle" fill="${c}" font-family="Nunito, Arial, sans-serif" font-weight="700" font-size="20">Flight Academy</text></svg>`;
  const seal = () => {
    let teeth = '';
    for (let i = 0; i < 36; i++) { const a = i * 10 * Math.PI / 180; teeth += `${(80 + 74 * Math.cos(a)).toFixed(1)},${(80 + 74 * Math.sin(a)).toFixed(1)} ${(80 + 66 * Math.cos(a + 0.0873)).toFixed(1)},${(80 + 66 * Math.sin(a + 0.0873)).toFixed(1)} `; }
    return `<svg viewBox="0 0 160 160" width="44mm" height="44mm" style="width:40mm;height:40mm"><defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F5D76E"/><stop offset=".5" stop-color="#C9A227"/><stop offset="1" stop-color="#9C7A12"/></linearGradient><path id="arc" d="M80 80 m-50 0 a50 50 0 1 1 100 0 a50 50 0 1 1 -100 0"/></defs>
      <polygon points="${teeth}" fill="url(#gold)"/><circle cx="80" cy="80" r="62" fill="#0B2545"/><circle cx="80" cy="80" r="58" fill="none" stroke="#C9A227" stroke-width="1.5"/><circle cx="80" cy="80" r="40" fill="none" stroke="#C9A227" stroke-width="1" stroke-dasharray="2 2.5"/>
      <text font-family="Nunito, Arial" font-weight="900" font-size="9.2" letter-spacing="2.3" fill="#F5D76E"><textPath href="#arc" startOffset="2%">VKLM FLIGHT ACADEMY · CERTIFIED ·</textPath></text>
      <g transform="translate(55 52) scale(.3)"><rect x="79.5" y="2" width="6" height="14" fill="#F5D76E"/><rect x="75.5" y="6" width="14" height="6" fill="#F5D76E"/><circle cx="57" cy="21" r="6.5" fill="#F5D76E"/><circle cx="73" cy="21" r="6.5" fill="#F5D76E"/><circle cx="92" cy="21" r="6.5" fill="#F5D76E"/><circle cx="108" cy="21" r="6.5" fill="#F5D76E"/><rect x="55" y="30" width="55" height="6" fill="#F5D76E"/></g>
      <text x="80" y="95" text-anchor="middle" font-family="Arial Black, Nunito" font-weight="900" font-size="19" fill="#ffffff">vKLM</text><text x="80" y="109" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="7.5" letter-spacing="1.5" fill="#F5D76E">${new Date().getFullYear()}</text></svg>`;
  };
  const guilloche = () => {
    let p = '';
    for (let k = 0; k < 18; k++) { let d = ''; for (let x = 0; x <= 1123; x += 8) { const y = 397 + Math.sin(x / 55 + k * 0.35) * (180 + k * 6) * Math.sin(x / 400 + k * 0.1); d += `${x ? 'L' : 'M'}${x},${y.toFixed(1)}`; } p += `<path d="${d}" fill="none" stroke="#00A1DE" stroke-opacity=".055" stroke-width="1"/>`; }
    return `<svg class="bg" viewBox="0 0 1123 794" preserveAspectRatio="none">${p}</svg>`;
  };

  function fit() {
    const s = document.querySelector('.cert-scale'); if (!s) return;
    const mm = 3.7795, w = 297 * mm, avail = Math.min(window.innerWidth - 24, 1400);
    const k = Math.min(1, avail / w);
    s.style.transform = `scale(${k})`; s.style.height = `${210 * mm * k}px`;
  }
  window.addEventListener('resize', fit);

  function renderFull(c) {
    document.title = `${c.no} · ${c.studentName} | vKLM Flight Academy`;
    actions.innerHTML = `<button type="button" id="print" class="bg-[#00A1DE] hover:bg-[#0082B4] font-extrabold px-5 py-2 rounded-full text-sm cursor-pointer"><i class="fa-solid fa-print mr-2"></i>${nl ? 'Afdrukken / opslaan als PDF' : 'Print / save as PDF'}</button>`;
    document.getElementById('print').onclick = () => window.print();
    const verify = `${location.origin}/certificate?no=${encodeURIComponent(c.no)}`;
    root.innerHTML = `<div class="cert-scale"><section class="cert">${guilloche()}<div class="frame"></div><div class="no">${esc(c.no)}</div>
      <div class="inner">
        ${crown()}
        <p class="kicker" style="margin-top:2mm">vKLM Virtual Airline · Flight Academy</p>
        <h1 class="serif">Certificate of Completion</h1>
        <p class="sub serif">Oorkonde · ${esc(trackName[c.track] || '')}</p>
        <p class="body" style="margin-top:4mm">This is to certify that</p>
        <p class="name serif">${esc(c.studentName)}</p>
        <p class="body">has successfully completed the vKLM Flight Academy course</p>
        <p class="course" style="margin:1.5mm 0">${esc(c.course)} · ${esc(c.aircraft)}</p>
        <p class="body">including the interactive ground school, the theory examination${c.examScore != null ? ` (score ${c.examScore}%)` : ''} and the skill test (checkride) under the supervision of a vKLM examiner, in accordance with the vKLM Flight Academy Training Syllabus.</p>
        <div class="facts"><span>Date of issue<b>${day(c.issuedAt)}</b></span>${c.examDate ? `<span>Theory examination<b>${day(c.examDate)}</b></span>` : ''}${c.checkrideDate ? `<span>Skill test<b>${day(c.checkrideDate)}</b></span>` : ''}<span>Certificate no.<b>${esc(c.no)}</b></span></div>
        <div class="sigs">
          <div class="sig">${c.examiner.signature ? `<img src="${c.examiner.signature}" alt="">` : '<div style="height:19mm"></div>'}<div class="line">${esc(c.examiner.name)}</div><div class="role">${esc(c.examiner.title || 'Examiner')} · Examiner</div></div>
          <div class="sig">${seal()}</div>
          <div class="sig">${c.ceo.signature ? `<img src="${c.ceo.signature}" alt="">` : '<div style="height:19mm"></div>'}<div class="line">${esc(c.ceo.name)}</div><div class="role">${esc(c.ceo.title)}</div></div>
        </div></div>
      <div class="foot">Verify this certificate: ${esc(verify)} · For flight simulation only. Not affiliated with KLM Royal Dutch Airlines or the KLM Flight Academy.</div>
    </section></div>`;
    fit();
  }

  function renderPublic(c) {
    actions.innerHTML = `<a href="/auth/login?next=/academy" class="bg-[#5865F2] font-extrabold px-5 py-2 rounded-full text-sm"><i class="fa-brands fa-discord mr-2"></i>${nl ? 'Inloggen' : 'Log in'}</a>`;
    root.innerHTML = `<div class="max-w-xl w-full bg-white rounded-[2rem] p-8 shadow-xl text-center space-y-4">${crown()}
      ${c.valid ? `<div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto"><i class="fa-solid fa-circle-check"></i></div><h1 class="text-2xl font-black text-klm-navy">${nl ? 'Geldige oorkonde' : 'Valid certificate'}</h1>
        <dl class="text-left bg-slate-50 rounded-2xl p-5 space-y-2 font-bold text-sm"><div class="flex justify-between gap-4"><dt class="text-slate-500">${nl ? 'Nummer' : 'Number'}</dt><dd>${esc(c.no)}</dd></div><div class="flex justify-between gap-4"><dt class="text-slate-500">${nl ? 'Naam' : 'Name'}</dt><dd>${esc(c.studentName)}</dd></div><div class="flex justify-between gap-4"><dt class="text-slate-500">${nl ? 'Cursus' : 'Course'}</dt><dd class="text-right">${esc(c.course)}</dd></div><div class="flex justify-between gap-4"><dt class="text-slate-500">${nl ? 'Uitgereikt' : 'Issued'}</dt><dd>${day(c.issuedAt)}</dd></div><div class="flex justify-between gap-4"><dt class="text-slate-500">${nl ? 'Examinator' : 'Examiner'}</dt><dd>${esc(c.examiner)}</dd></div></dl>
        <p class="text-xs font-bold text-slate-400">${nl ? 'Log in als deze student of als staff om de volledige oorkonde te zien.' : 'Log in as this student or as staff to see the full certificate.'}</p>`
      : `<div class="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-3xl mx-auto"><i class="fa-solid fa-circle-xmark"></i></div><h1 class="text-2xl font-black text-klm-navy">${c.revoked ? (nl ? 'Deze oorkonde is ingetrokken' : 'This certificate has been revoked') : (nl ? 'Oorkonde niet gevonden' : 'Certificate not found')}</h1><p class="font-bold text-slate-500">${esc(no)}</p>`}</div>`;
  }

  fetch('/api/certificates/' + encodeURIComponent(no), { credentials: 'same-origin' }).then(r => r.json()).then(c => (c.full ? renderFull(c) : renderPublic(c))).catch(() => renderPublic({ valid: false }));
})();
