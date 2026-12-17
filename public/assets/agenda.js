// vKLM Flight Academy - Agenda (shared by the learning environment and the staff dashboard)
// Availability blocks (students, instructors, examiners) and sessions (requested / confirmed / done).
// Times are shown in your own time zone; details also show UTC (Z) like in aviation.
(function () {
  const V = window.VKLM, esc = V.esc;
  const DAY = 86400e3, H0 = 6, H1 = 24, ROW = 44;

  const TXT = {
    nl: {
      title: 'Agenda', today: 'Vandaag', week: 'Week', list: 'Lijst', addAvail: 'Beschikbaarheid', plan: 'Sessie plannen', none: 'Niets gepland in deze periode.',
      legend: { mine: 'Mijn beschikbaarheid', student: 'Student beschikbaar', staff: 'Instructeur beschikbaar', examiner: 'Examinator beschikbaar', requested: 'Aangevraagd', confirmed: 'Bevestigd', done: 'Afgerond' },
      availTitle: 'Beschikbaarheid toevoegen', availHelp: 'Laat zien wanneer je kunt. Instructeurs en examinatoren zien dit en kunnen een sessie met je plannen.',
      staffAvailHelp: 'Studenten zien je beschikbaarheid en kunnen binnen dit blok een sessie bij je aanvragen.',
      date: 'Datum', from: 'Van', to: 'Tot', course: 'Cursus (optioneel)', anyCourse: 'Geen specifieke cursus', topics: 'Wat wil je oefenen of bespreken?', topicsPh: 'Bijv. ILS-naderingen, engine failure na de start, vragen over massa en zwaartepunt...',
      staffTopicsPh: 'Bijv. beschikbaar voor checkrides DA40, groundschool IFR...', note: 'Opmerking', add: 'Toevoegen',
      sessTitle: 'Sessie plannen', requestTitle: 'Sessie aanvragen', student: 'Student', instructor: 'Instructeur / examinator', type: 'Soort sessie',
      types: { lesson: 'Les (simulator)', groundschool: 'Groundschool / theorie', briefing: 'Briefing / debriefing', progress: 'Voortgangsgesprek', checkride: 'Checkride (examinator)' },
      status: { requested: 'Aangevraagd', confirmed: 'Bevestigd', declined: 'Afgewezen', cancelled: 'Geannuleerd', done: 'Afgerond' },
      request: 'Aanvragen', requestHelp: 'Je vraagt een sessie aan binnen de beschikbaarheid van deze instructeur. Hij of zij bevestigt de aanvraag.',
      confirm: 'Bevestigen', decline: 'Afwijzen', cancel: 'Annuleren', done: 'Afronden + lesverslag', delete: 'Verwijderen', close: 'Sluiten',
      with: 'met', available: 'beschikbaar', wants: 'Wil oefenen / vragen', yourTime: 'Jouw tijd', utc: 'UTC', created: 'Opgeslagen', planned: 'Sessie gepland', requested: 'Aanvraag verstuurd',
      confirmCancel: 'Weet je zeker dat je deze sessie wilt annuleren?', reason: 'Reden (optioneel)',
    },
    en: {
      title: 'Agenda', today: 'Today', week: 'Week', list: 'List', addAvail: 'Availability', plan: 'Plan session', none: 'Nothing planned in this period.',
      legend: { mine: 'My availability', student: 'Student available', staff: 'Instructor available', examiner: 'Examiner available', requested: 'Requested', confirmed: 'Confirmed', done: 'Done' },
      availTitle: 'Add availability', availHelp: 'Show when you are free. Instructors and examiners see this and can plan a session with you.',
      staffAvailHelp: 'Students see your availability and can request a session within this block.',
      date: 'Date', from: 'From', to: 'To', course: 'Course (optional)', anyCourse: 'No specific course', topics: 'What do you want to practise or discuss?', topicsPh: 'E.g. ILS approaches, engine failure after take-off, questions about mass and balance...',
      staffTopicsPh: 'E.g. available for DA40 checkrides, IFR groundschool...', note: 'Note', add: 'Add',
      sessTitle: 'Plan session', requestTitle: 'Request session', student: 'Student', instructor: 'Instructor / examiner', type: 'Type of session',
      types: { lesson: 'Lesson (simulator)', groundschool: 'Groundschool / theory', briefing: 'Briefing / debriefing', progress: 'Progress meeting', checkride: 'Checkride (examiner)' },
      status: { requested: 'Requested', confirmed: 'Confirmed', declined: 'Declined', cancelled: 'Cancelled', done: 'Done' },
      request: 'Request', requestHelp: 'You request a session within this instructor\'s availability. They confirm the request.',
      confirm: 'Confirm', decline: 'Decline', cancel: 'Cancel', done: 'Complete + training record', delete: 'Delete', close: 'Close',
      with: 'with', available: 'available', wants: 'Wants to practise / ask', yourTime: 'Your time', utc: 'UTC', created: 'Saved', planned: 'Session planned', requested: 'Request sent',
      confirmCancel: 'Are you sure you want to cancel this session?', reason: 'Reason (optional)',
    },
  };
  const t = k => { let v = TXT[V.lang] || TXT.nl; for (const p of k.split('.')) v = v && v[p]; return v ?? k; };

  const startOfWeek = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); const wd = (x.getDay() + 6) % 7; x.setDate(x.getDate() - wd); return x.getTime(); };
  const dateVal = ts => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const timeVal = ts => { const d = new Date(ts); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const at = (date, time) => new Date(`${date}T${time}`).getTime();

  function style(x, me) {
    if (x.kind === 'avail') {
      if (x.uid === me.id) return ['bg-sky-50 border-sky-400 text-sky-900 border-dashed', 'fa-calendar-check'];
      if (x.who === 'student') return ['bg-white border-[#00A1DE] text-klm-navy border-dashed', 'fa-user-graduate'];
      return x.examiner ? ['bg-violet-50 border-violet-400 text-violet-900', 'fa-user-tie'] : ['bg-emerald-50 border-emerald-400 text-emerald-900', 'fa-person-chalkboard'];
    }
    return { requested: ['bg-amber-100 border-amber-400 text-amber-900', 'fa-hourglass-half'], confirmed: ['bg-klm-navy border-klm-navy text-white', 'fa-plane'], done: ['bg-slate-200 border-slate-300 text-slate-600', 'fa-circle-check'] }[x.status] || ['bg-slate-100 border-slate-200 text-slate-400 line-through', 'fa-ban'];
  }
  function label(x) {
    if (x.kind === 'avail') return `${esc(x.name)}${x.course ? ' · ' + esc(x.course) : ''}`;
    return `${esc(t('types.' + x.type))}: ${esc(x.studentName)} / ${esc(x.staffName)}`;
  }

  // opts: { staff: bool, management: bool, courses: [{id, short, title}], onRecord(session) }
  V.agenda = function (host, opts) {
    const me = V.me;
    let weekStart = startOfWeek(Date.now());
    let mode = window.innerWidth < 768 ? 'list' : 'week';
    let items = [];
    let students = null, team = null;

    async function load() {
      items = await V.api(`/api/agenda?from=${weekStart}&to=${weekStart + 7 * DAY}`);
      render();
    }
    const courseOptions = sel => `<option value="">${t('anyCourse')}</option>${(opts.courses || []).map(c => `<option value="${c.id}" ${sel === c.id ? 'selected' : ''}>${esc(c.short)} - ${esc(c.title)}</option>`).join('')}`;
    const field = (lbl, html) => `<label class="block"><span class="text-xs font-extrabold text-slate-500 uppercase tracking-wide">${lbl}</span><div class="mt-1">${html}</div></label>`;
    const inp = 'w-full px-4 py-2.5 rounded-2xl border border-slate-200 focus:border-[#00A1DE] outline-none font-bold text-sm bg-white';

    function render() {
      const days = [...Array(7)].map((_, i) => weekStart + i * DAY);
      const head = `<div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex items-center gap-2"><button type="button" data-nav="-1" class="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer" aria-label="prev"><i class="fa-solid fa-chevron-left"></i></button>
          <button type="button" data-nav="0" class="px-4 h-10 rounded-full bg-slate-100 hover:bg-slate-200 font-extrabold text-sm cursor-pointer">${t('today')}</button>
          <button type="button" data-nav="1" class="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer" aria-label="next"><i class="fa-solid fa-chevron-right"></i></button>
          <h3 class="font-black text-lg ml-2">${V.fmtDay(days[0])} – ${V.fmtDay(days[6])}</h3></div>
        <div class="flex flex-wrap items-center gap-2">
          <div class="inline-flex bg-slate-100 rounded-full p-1">${['week', 'list'].map(m => `<button type="button" data-mode="${m}" class="px-3 py-1.5 rounded-full text-xs font-extrabold cursor-pointer ${mode === m ? 'bg-white shadow-sm text-[#00A1DE]' : 'text-slate-500'}">${t(m)}</button>`).join('')}</div>
          <button type="button" data-add class="inline-flex items-center gap-2 bg-klm-light text-[#0082B4] hover:bg-[#d4effa] font-extrabold px-4 py-2.5 text-sm rounded-full cursor-pointer"><i class="fa-solid fa-calendar-plus"></i>${t('addAvail')}</button>
          ${opts.staff ? `<button type="button" data-plan class="inline-flex items-center gap-2 bg-[#00A1DE] hover:bg-[#0082B4] text-white shadow-pill font-extrabold px-4 py-2.5 text-sm rounded-full cursor-pointer"><i class="fa-solid fa-plus"></i>${t('plan')}</button>` : ''}
        </div></div>`;
      const legend = `<div class="flex flex-wrap gap-2 mt-4 text-[11px] font-extrabold">${['mine', 'student', 'staff', 'examiner', 'requested', 'confirmed', 'done'].filter(k => opts.staff || k !== 'student').map(k => {
        const x = { mine: { kind: 'avail', uid: me.id }, student: { kind: 'avail', who: 'student' }, staff: { kind: 'avail', who: 'staff' }, examiner: { kind: 'avail', who: 'staff', examiner: true }, requested: { kind: 'session', status: 'requested' }, confirmed: { kind: 'session', status: 'confirmed' }, done: { kind: 'session', status: 'done' } }[k];
        return `<span class="inline-flex items-center gap-1.5 border-2 ${style(x, me)[0]} px-2.5 py-1 rounded-full"><i class="fa-solid ${style(x, me)[1]}"></i>${t('legend.' + k)}</span>`;
      }).join('')}</div>`;
      let body;
      if (mode === 'list') {
        const byDay = days.map(d => [d, items.filter(x => x.start < d + DAY && x.end > d)]).filter(([, l]) => l.length);
        body = byDay.length ? `<div class="space-y-5">${byDay.map(([d, l]) => `<div><p class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">${V.fmtWeekday(d)}</p><div class="space-y-2">${l.map(x => { const [cls, ic] = style(x, me); return `<button type="button" data-item="${x.id}" class="w-full text-left border-2 ${cls} rounded-2xl px-4 py-3 flex items-start gap-3 cursor-pointer hover:shadow-md transition-shadow"><i class="fa-solid ${ic} mt-1"></i><span class="flex-1 min-w-0"><span class="block font-extrabold text-sm">${V.fmtTime(x.start)}–${V.fmtTime(x.end)} · ${label(x)}</span>${x.kind === 'avail' && x.topics ? `<span class="block text-xs font-semibold opacity-80 truncate">${esc(x.topics)}</span>` : ''}${x.kind === 'session' ? `<span class="block text-xs font-bold opacity-80">${t('status.' + x.status)}${x.course ? ' · ' + esc(x.course) : ''}</span>` : ''}</span></button>`; }).join('')}</div></div>`).join('')}</div>`
          : `<p class="text-center font-bold text-slate-400 py-10"><i class="fa-regular fa-calendar text-3xl block mb-2"></i>${t('none')}</p>`;
      } else {
        const hours = [...Array(H1 - H0)].map((_, i) => H0 + i);
        const nowTs = Date.now();
        body = `<div class="overflow-x-auto"><div class="min-w-[760px] grid" style="grid-template-columns:52px repeat(7,1fr)">
          <div></div>${days.map(d => `<div class="text-center pb-2 font-extrabold text-sm ${dateVal(d) === dateVal(nowTs) ? 'text-[#00A1DE]' : 'text-slate-600'}">${V.fmtWeekday(d)}</div>`).join('')}
          <div class="relative">${hours.map(h => `<div class="text-[11px] font-bold text-slate-400 text-right pr-2" style="height:${ROW}px">${String(h).padStart(2, '0')}:00</div>`).join('')}</div>
          ${days.map(d => {
            const col = items.filter(x => x.start < d + DAY && x.end > d);
            // simple lane layout so overlapping blocks sit side by side
            const lanes = []; const placed = col.sort((a, b) => a.start - b.start).map(x => { let li = lanes.findIndex(end => end <= x.start); if (li < 0) { li = lanes.length; lanes.push(0); } lanes[li] = x.end; return [x, li]; });
            const n = Math.max(1, lanes.length);
            return `<div class="relative border-l border-slate-100 ${dateVal(d) === dateVal(nowTs) ? 'bg-klm-light/40' : ''}" style="height:${ROW * hours.length}px" data-day="${d}">
              ${hours.map((h, i) => `<div class="absolute left-0 right-0 border-t border-slate-100" style="top:${i * ROW}px"></div>`).join('')}
              ${dateVal(d) === dateVal(nowTs) ? `<div class="absolute left-0 right-0 border-t-2 border-red-400 z-10" style="top:${Math.max(0, (nowTs - d) / 3600e3 - H0) * ROW}px"></div>` : ''}
              ${placed.map(([x, li]) => {
                const s = Math.max(x.start, d + H0 * 3600e3), e = Math.min(x.end, d + DAY);
                const top = (s - d) / 3600e3 * ROW - H0 * ROW, h = Math.max(22, (e - s) / 3600e3 * ROW - 2);
                const [cls, ic] = style(x, me);
                return `<button type="button" data-item="${x.id}" title="${label(x)}" class="absolute flex items-start border-2 ${cls} rounded-xl px-1.5 py-1 text-left overflow-hidden cursor-pointer hover:z-20 hover:shadow-lg text-[11px] leading-tight font-extrabold" style="top:${top}px;height:${h}px;left:calc(${li * 100 / n}% + 2px);width:calc(${100 / n}% - 4px)"><span class="block"><i class="fa-solid ${ic} mr-1"></i>${V.fmtTime(x.start)} ${label(x)}</span></button>`;
              }).join('')}</div>`;
          }).join('')}</div></div>`;
      }
      host.innerHTML = head + body + legend;
    }

    async function addAvailability(prefill) {
      const ok = await V.dialog({
        title: t('availTitle'), confirm: `<i class="fa-solid fa-check mr-1"></i>${t('add')}`,
        body: `<p class="text-sm mb-4">${opts.staff ? t('staffAvailHelp') : t('availHelp')}</p><div class="grid sm:grid-cols-3 gap-3 text-left">
          ${field(t('date'), `<input id="ag-date" type="date" value="${dateVal(prefill || Date.now())}" class="${inp}">`)}${field(t('from'), `<input id="ag-from" type="time" value="${prefill ? timeVal(prefill) : '19:00'}" step="900" class="${inp}">`)}${field(t('to'), `<input id="ag-to" type="time" value="${prefill ? timeVal(prefill + 2 * 3600e3) : '21:00'}" step="900" class="${inp}">`)}</div>
          <div class="space-y-3 mt-3 text-left">${field(t('course'), `<select id="ag-course" class="${inp}">${courseOptions()}</select>`)}
          ${field(t('topics'), `<textarea id="ag-topics" rows="3" class="${inp}" placeholder="${opts.staff ? t('staffTopicsPh') : t('topicsPh')}"></textarea>`)}</div>`,
      });
      if (!ok) return;
      const g = id => document.getElementById(id).value;
      try {
        await V.api('/api/agenda/availability', { body: { start: at(g('ag-date'), g('ag-from')), end: at(g('ag-date'), g('ag-to')), courseId: g('ag-course'), topics: g('ag-topics') } });
        V.toast(t('created')); load();
      } catch (e) { V.toast(e.message, 'error'); }
    }

    async function planSession(fromAvail) {
      students = students || (opts.staff ? await V.api('/api/staff/students') : []);
      if (opts.management) team = team || await V.api('/api/staff/team');
      const a = fromAvail;
      const ok = await V.dialog({
        title: t('sessTitle'), confirm: `<i class="fa-solid fa-check mr-1"></i>${t('plan')}`, wide: true,
        body: `<div class="grid sm:grid-cols-2 gap-3 text-left">
          ${field(t('student'), `<select id="ag-student" class="${inp}">${students.map(s => `<option value="${s.id}" ${a && a.uid === s.id ? 'selected' : ''}>${esc(s.displayName)}</option>`).join('')}</select>`)}
          ${opts.management ? field(t('instructor'), `<select id="ag-staff" class="${inp}">${team.filter(m => m.roles.some(r => ['academy', 'sfi', 'fi', 'exec'].includes(r))).map(m => `<option value="${m.id}" ${m.id === me.id ? 'selected' : ''}>${esc(m.displayName)} · ${esc(m.title)}</option>`).join('')}</select>`) : '<div></div>'}
          ${field(t('type'), `<select id="ag-type" class="${inp}">${Object.keys(TXT.nl.types).filter(k => k !== 'checkride' || me.isExaminer || opts.management).map(k => `<option value="${k}">${t('types.' + k)}</option>`).join('')}</select>`)}
          ${field(t('course'), `<select id="ag-course" class="${inp}">${courseOptions(a && a.courseId)}</select>`)}
          ${field(t('date'), `<input id="ag-date" type="date" value="${dateVal(a ? a.start : Date.now() + DAY)}" class="${inp}">`)}
          <div class="grid grid-cols-2 gap-3">${field(t('from'), `<input id="ag-from" type="time" step="900" value="${a ? timeVal(a.start) : '19:00'}" class="${inp}">`)}${field(t('to'), `<input id="ag-to" type="time" step="900" value="${a ? timeVal(Math.min(a.end, a.start + 2 * 3600e3)) : '21:00'}" class="${inp}">`)}</div></div>
          <div class="mt-3 text-left">${field(t('note'), `<textarea id="ag-note" rows="3" class="${inp}">${a && a.topics ? esc(t('wants') + ': ' + a.topics) : ''}</textarea>`)}</div>`,
      });
      if (!ok) return;
      const g = id => (document.getElementById(id) || {}).value;
      try {
        await V.api('/api/agenda/session', { body: { studentId: g('ag-student'), staffId: g('ag-staff'), type: g('ag-type'), courseId: g('ag-course'), start: at(g('ag-date'), g('ag-from')), end: at(g('ag-date'), g('ag-to')), note: g('ag-note'), availabilityId: a ? a.id : null } });
        V.toast(t('planned')); load();
      } catch (e) { V.toast(e.message, 'error'); }
    }

    async function requestSession(a) {
      const ok = await V.dialog({
        title: t('requestTitle'), confirm: `<i class="fa-solid fa-paper-plane mr-1"></i>${t('request')}`,
        body: `<p class="text-sm mb-4">${t('requestHelp')}</p><div class="flex items-center gap-3 bg-klm-surface rounded-2xl p-3 mb-3">${V.avatar({ avatar: a.avatar, displayName: a.name })}<div class="text-left"><p class="font-black">${esc(a.name)}</p><p class="text-xs font-bold">${esc(a.title)} · ${V.fmtWeekday(a.start)} ${V.fmtTime(a.start)}–${V.fmtTime(a.end)}</p></div></div>
          <div class="grid sm:grid-cols-2 gap-3 text-left">${field(t('type'), `<select id="ag-type" class="${inp}">${Object.keys(TXT.nl.types).filter(k => k !== 'checkride' || a.examiner).map(k => `<option value="${k}">${t('types.' + k)}</option>`).join('')}</select>`)}
          ${field(t('course'), `<select id="ag-course" class="${inp}">${courseOptions(a.courseId)}</select>`)}
          <div class="grid grid-cols-2 gap-3 sm:col-span-2">${field(t('from'), `<input id="ag-from" type="time" step="900" value="${timeVal(a.start)}" class="${inp}">`)}${field(t('to'), `<input id="ag-to" type="time" step="900" value="${timeVal(Math.min(a.end, a.start + 2 * 3600e3))}" class="${inp}">`)}</div></div>
          <div class="mt-3 text-left">${field(t('topics'), `<textarea id="ag-note" rows="3" class="${inp}" placeholder="${t('topicsPh')}"></textarea>`)}</div>`,
      });
      if (!ok) return;
      const g = id => document.getElementById(id).value, day = dateVal(a.start);
      try {
        await V.api('/api/agenda/session', { body: { staffId: a.uid, type: g('ag-type'), courseId: g('ag-course'), start: at(day, g('ag-from')), end: at(day, g('ag-to')), note: g('ag-note'), availabilityId: a.id } });
        V.toast(t('requested')); load();
      } catch (e) { V.toast(e.message, 'error'); }
    }

    async function details(x) {
      const mineAvail = x.kind === 'avail' && x.uid === me.id;
      const staffSide = x.kind === 'session' && (x.staffId === me.id || opts.management);
      const studentSide = x.kind === 'session' && x.studentId === me.id;
      const actions = [];
      if (x.kind === 'avail' && x.who === 'staff' && !opts.staff && x.end > Date.now()) actions.push(['request', 'primary', 'fa-paper-plane', t('request')]);
      if (x.kind === 'avail' && x.who === 'student' && opts.staff) actions.push(['plan', 'primary', 'fa-plus', t('plan')]);
      if (mineAvail || (x.kind === 'avail' && opts.management)) actions.push(['delete', 'danger', 'fa-trash', t('delete')]);
      if (staffSide && x.status === 'requested') actions.push(['confirmed', 'ok', 'fa-check', t('confirm')], ['declined', 'ghost', 'fa-xmark', t('decline')]);
      if (staffSide && x.status === 'confirmed' && opts.onRecord) actions.push(['done', 'ok', 'fa-file-pen', t('done')]);
      if ((staffSide || studentSide) && ['requested', 'confirmed'].includes(x.status)) actions.push(['cancelled', 'danger', 'fa-ban', t('cancel')]);
      const kinds = { primary: 'bg-[#00A1DE] text-white', ok: 'bg-emerald-500 text-white', ghost: 'bg-slate-100 text-klm-navy', danger: 'bg-red-50 text-red-700' };
      const row = (ic, html) => `<p class="flex gap-3 text-sm font-semibold text-left"><i class="fa-solid ${ic} w-4 mt-1 text-[#00A1DE]"></i><span>${html}</span></p>`;
      const body = `<div class="space-y-2.5">
        ${row('fa-clock', `<b>${V.fmtWeekday(x.start)} ${V.fmtTime(x.start)}–${V.fmtTime(x.end)}</b> (${t('yourTime')}) · ${V.fmtUtc(x.start)}–${V.fmtUtc(x.end)}`)}
        ${x.kind === 'avail' ? row('fa-user', `${esc(x.name)} · ${esc(x.title)} ${t('available')}`) : row('fa-users', `${esc(x.studentName)} ${t('with')} ${esc(x.staffName)} (${esc(x.staffTitle || '')})`)}
        ${x.kind === 'session' ? row('fa-tag', `${esc(t('types.' + x.type))} · <b>${t('status.' + x.status)}</b>`) : ''}
        ${x.course ? row('fa-book', esc(x.course)) : ''}
        ${x.topics ? row('fa-comment-dots', `<b>${t('wants')}:</b> ${esc(x.topics)}`) : ''}
        ${x.note ? row('fa-note-sticky', esc(x.note)) : ''}
        ${x.reason ? row('fa-circle-info', esc(x.reason)) : ''}</div>
        <div class="flex flex-wrap gap-2 mt-5">${actions.map(([a, k, ic, l]) => `<button type="button" data-act="${a}" class="${kinds[k]} inline-flex items-center gap-2 font-extrabold px-4 py-2.5 rounded-full text-sm cursor-pointer"><i class="fa-solid ${ic}"></i>${l}</button>`).join('')}</div>`;
      let chosen = null;
      const p = V.dialog({ title: x.kind === 'avail' ? t('legend.' + (x.who === 'student' ? 'student' : x.examiner ? 'examiner' : 'staff')) : t('types.' + x.type), body, cancel: t('close') });
      setTimeout(() => document.querySelectorAll('[data-act]').forEach(b => b.onclick = () => { chosen = b.dataset.act; document.querySelector('[data-x]').click(); }), 0);
      await p;
      if (!chosen) return;
      try {
        if (chosen === 'request') return requestSession(x);
        if (chosen === 'plan') return planSession(x);
        if (chosen === 'delete') { await V.api(`/api/agenda/${x.id}/delete`, { method: 'POST', body: {} }); return load(); }
        if (chosen === 'done') return opts.onRecord(x, load);
        if (chosen === 'cancelled' && !(await V.dialog({ title: t('confirmCancel'), body: `<textarea id="ag-reason" rows="2" class="${inp}" placeholder="${t('reason')}"></textarea>`, confirm: t('cancel'), danger: true }))) return;
        await V.api(`/api/agenda/${x.id}/status`, { body: { status: chosen, reason: (document.getElementById('ag-reason') || {}).value } });
        V.toast(t('status.' + chosen)); load();
      } catch (e) { V.toast(e.message, 'error'); }
    }

    host.onclick = e => {
      const n = e.target.closest('[data-nav]'); if (n) { const d = Number(n.dataset.nav); weekStart = d ? weekStart + d * 7 * DAY : startOfWeek(Date.now()); return load(); }
      const m = e.target.closest('[data-mode]'); if (m) { mode = m.dataset.mode; return render(); }
      if (e.target.closest('[data-add]')) return addAvailability();
      if (e.target.closest('[data-plan]')) return planSession();
      const it = e.target.closest('[data-item]'); if (it) return details(items.find(x => x.id === it.dataset.item));
    };
    host.ondblclick = e => {
      const col = e.target.closest('[data-day]'); if (!col || e.target.closest('[data-item]')) return;
      const r = col.getBoundingClientRect(), hour = H0 + Math.floor((e.clientY - r.top) / ROW);
      addAvailability(Number(col.dataset.day) + hour * 3600e3);
    };
    host.innerHTML = `<div class="flex justify-center py-10 text-[#00A1DE] text-2xl"><i class="fa-solid fa-circle-notch spin"></i></div>`;
    load().catch(e => { host.innerHTML = `<p class="text-red-600 font-bold">${esc(e.message)}</p>`; });
    return { reload: load, destroy: () => { host.onclick = null; host.ondblclick = null; } };
  };
})();
