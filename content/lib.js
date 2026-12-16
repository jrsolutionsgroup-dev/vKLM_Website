// Small helpers to write course content compactly.
// A course = modules (interactive theory) + a question bank (pre-quiz pool 'pre' and exam pool 'exam').
// In every question and knowledge check the FIRST option is the correct one. Options are shuffled for the student.

const M = (id, title, topic, minutes, steps) => ({ id, title, topic, minutes, steps });
const S = (title, ...blocks) => ({ title, blocks });

const intro = html => ({ t: 'intro', html });
const P = html => ({ t: 'text', html });
const L = (title, items) => ({ t: 'points', title, items });
const T = (head, rows, title) => ({ t: 'table', head, rows, title });
const W = html => ({ t: 'callout', kind: 'warning', html });
const N = html => ({ t: 'callout', kind: 'note', html });
const TIP = html => ({ t: 'callout', kind: 'tip', html });
const C = (title, cards) => ({ t: 'cards', title, cards });            // flip cards: [front, back]
const K = (q, options, explain) => ({ t: 'check', q, options, explain }); // knowledge check, first option correct
const O = (title, items, explain) => ({ t: 'order', title, items, explain }); // put in order, items in the correct order
const R = (title, items) => ({ t: 'reveal', title, items });          // click to reveal: [question, answer]

// Questions: Q(topic, pool, question, [correct, wrong, wrong, wrong], explanation)
// pool: 'pre' (pre-quiz), 'exam' (exam only) or 'both'
const Q = (topic, pool, q, options, explain) => ({ topic, pool, q, options, explain });
const pre = (topic, q, options, explain) => Q(topic, 'pre', q, options, explain);
const exam = (topic, q, options, explain) => Q(topic, 'exam', q, options, explain);

module.exports = { M, S, intro, P, L, T, W, N, TIP, C, K, O, R, Q, pre, exam };
