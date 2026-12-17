// Loads all course files from content/courses and gives quiz helpers.
const crypto = require('crypto');


const TRACKS = {
  se: { label: 'Single Engine Rating', role: 'se' },
  me: { label: 'Multi Engine Rating', role: 'me' },
  tr: { label: 'Type Rating', role: 'tr' },
};

let courses = [];
let byId = {};

function load() {
  courses = [];
  // content/all-courses.js lists every file in content/courses (made by "npm run build")
  const all = require('../content/all-courses');
  for (const [f, c] of Object.entries(all)) {
    validate(c, f);
    courses.push(c);
  }
  courses.sort((a, b) => (a.order || 0) - (b.order || 0));
  byId = Object.fromEntries(courses.map(c => [c.id, c]));
  for (const c of courses) for (const m of c.modules) {
    const text = JSON.stringify(m.steps).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/"[a-z_]+":/g, ' ');
    m.words = text.split(/\s+/).filter(w => /[a-z]/i.test(w)).length;
  }
  for (const c of courses) Object.defineProperty(c, 'qById', { value: Object.fromEntries([...c.questions.filter(q => q.legacyId).map(q => [q.legacyId, q]), ...c.questions.map(q => [q.id, q])]), enumerable: false });
  return courses;
}

function validate(c, file) {
  const errs = [];
  if (!c.id || !TRACKS[c.track]) errs.push('id/track');
  const topics = c.topics || {};
  c.questions = c.questions || [];
  // Stable ids: a hash of topic + question text, so adding questions never renumbers existing ones.
  // The old position-based id (course-N, counted without the lesson questions) is kept as an alias,
  // so progress, exams and records saved before Phase 2 still resolve.
  let legacy = 0;
  c.questions.forEach(q => {
    if (!q.lesson) Object.defineProperty(q, 'legacyId', { value: `${c.id}-${++legacy}`, enumerable: false });
    q.id = q.id || `${c.id}-${crypto.createHash('sha1').update(q.topic + '|' + q.q).digest('hex').slice(0, 10)}`;
    if (!topics[q.topic]) errs.push(`question ${q.id}: unknown topic ${q.topic}`);
    if (!Array.isArray(q.options) || q.options.length < 2) errs.push(`question ${q.id}: options`);
    if (!['pre', 'exam', 'both', 'practice'].includes(q.pool)) errs.push(`question ${q.id}: unknown pool ${q.pool}`);
  });
  const ids = new Set();
  c.questions.forEach(q => { if (ids.has(q.id)) errs.push('duplicate question id ' + q.id); ids.add(q.id); });
  (c.modules || []).forEach(m => { if (!topics[m.topic]) errs.push(`module ${m.id}: unknown topic ${m.topic}`); });
  if (errs.length) throw new Error(`Course file ${file} has errors:\n - ` + errs.join('\n - '));
}

function shuffle(a) {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Pick n questions from a pool, spread over the topics as evenly as possible.
function pickQuestions(course, pool, n) {
  const list = course.questions.filter(q => q.pool === pool || q.pool === 'both');
  const byTopic = {};
  for (const q of shuffle(list)) (byTopic[q.topic] = byTopic[q.topic] || []).push(q);
  const topicOrder = shuffle(Object.keys(byTopic));
  const out = [];
  while (out.length < Math.min(n, list.length)) {
    for (const t of topicOrder) {
      if (out.length >= n) break;
      const q = byTopic[t].shift();
      if (q) out.push(q);
    }
  }
  return shuffle(out);
}

// Give every option a random key so the correct answer cannot be guessed from the markup.
function makeKeys(questions) {
  const keys = {};
  for (const q of questions) keys[q.id] = q.options.map(() => crypto.randomBytes(4).toString('hex'));
  return keys;
}

// Practice sessions never use questions that can appear in the exam
const practicePool = course => course.questions.filter(q => q.pool === 'pre' || q.pool === 'practice');

function publicQuestions(course, qids, keys) {
  return qids.filter(id => course.qById[id]).map(id => {
    const q = course.qById[id];
    const opts = q.options.map((t, i) => ({ k: keys[id][i], t }));
    return { id, topic: q.topic, topicLabel: course.topics[q.topic], q: q.q, options: shuffle(opts) };
  });
}

function grade(course, qids, keys, answers) {
  const perTopic = {};
  let correct = 0;
  qids = qids.filter(id => course.qById[id]); // ignore questions removed from the course file
  const detail = qids.map(id => {
    const q = course.qById[id];
    const given = answers[id];
    const ok = given === keys[id][0];
    if (ok) correct++;
    const t = perTopic[q.topic] = perTopic[q.topic] || { topic: q.topic, label: course.topics[q.topic], total: 0, correct: 0 };
    t.total++; if (ok) t.correct++;
    const givenIdx = given ? keys[id].indexOf(given) : -1;
    return { id, topic: q.topic, ok, q: q.q, given: givenIdx >= 0 ? q.options[givenIdx] : null, correct: q.options[0], explain: q.explain || '' };
  });
  const score = qids.length ? Math.round((correct / qids.length) * 100) : 0;
  const topics = Object.values(perTopic).map(t => ({ ...t, pct: Math.round((t.correct / t.total) * 100) }));
  return { score, correct, total: qids.length, topics, detail };
}

module.exports = {
  load, TRACKS, pickQuestions, makeKeys, publicQuestions, grade, practicePool, shuffle,
  get list() { return courses; },
  get(id) { return byId[id]; },
};
