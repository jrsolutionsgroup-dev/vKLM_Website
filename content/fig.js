// Small drawing kit for lesson diagrams: every figure is an inline SVG in the vKLM style.
// Colours: KLM blue #00A1DE, dark blue #0073A8, navy #0B2545, light #E6F6FC, amber #F59E0B, red #EF4444, green #10B981.
const C = { blue: '#00A1DE', dark: '#0073A8', navy: '#0B2545', light: '#E6F6FC', grey: '#94A3B8', amber: '#F59E0B', red: '#EF4444', green: '#10B981', white: '#FFFFFF', violet: '#8B5CF6' };
const MK = { navy: '#0B2545', blue: '#00A1DE', dark: '#0073A8', red: '#EF4444', green: '#10B981', amber: '#F59E0B', grey: '#94A3B8', violet: '#8B5CF6' };
const mk = col => 'url(#ar-' + (Object.keys(MK).find(k => MK[k] === col) || 'navy') + ')';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const svg = (w, h, body, max = 760) => `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${max}px" role="img" font-family="Nunito, Arial, sans-serif" xmlns="http://www.w3.org/2000/svg"><defs>${Object.entries(MK).map(([k, col]) => `<marker id="ar-${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${col}"/></marker>`).join('')}</defs>${body}</svg>`;
const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 13}" font-weight="${o.weight || 800}" fill="${o.fill || C.navy}" text-anchor="${o.anchor || 'middle'}"${o.rotate ? ` transform="rotate(${o.rotate} ${x} ${y})"` : ''}${o.italic ? ' font-style="italic"' : ''}>${esc(s)}</text>`;
const lines = (x, y, arr, o = {}) => arr.map((s, i) => text(x, y + i * ((o.size || 13) + 4), s, o)).join('');
const rect = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 10}" fill="${o.fill || C.light}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const line = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.stroke || C.navy}" stroke-width="${o.sw || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.arrow ? ` marker-end="${mk(o.stroke || C.navy)}"` : ''}${o.arrow2 ? ` marker-start="${mk(o.stroke || C.navy)}"` : ''} stroke-linecap="round"/>`;
const path = (d, o = {}) => `<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.stroke || C.navy}" stroke-width="${o.sw || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.arrow ? ` marker-end="${mk(o.stroke || C.navy)}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
const circle = (x, y, r, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fill || C.white}" stroke="${o.stroke || C.navy}" stroke-width="${o.sw || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
// box with a centred label (one or more lines)
const box = (x, y, w, h, label, o = {}) => rect(x, y, w, h, o) + lines(x + w / 2, y + h / 2 - ((Array.isArray(label) ? label.length : 1) - 1) * 8.5 + 4.5, Array.isArray(label) ? label : [label], { size: o.size || 13, fill: o.text || C.navy, weight: o.weight || 800 });
// numbered badge
const badge = (x, y, n, o = {}) => circle(x, y, o.r || 12, { fill: o.fill || C.blue, stroke: 'none' }) + text(x, y + 4.5, n, { size: o.size || 12, fill: C.white, weight: 900 });
// arc on a dial: centre, radius, start/end angle in degrees (0 = 12 o'clock, clockwise)
const arc = (cx, cy, r, a0, a1, o = {}) => {
  const p = a => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${o.stroke}" stroke-width="${o.sw || 10}" stroke-linecap="butt"/>`;
};
const polar = (cx, cy, r, a) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
// simple aircraft silhouette seen from above, pointing up, centred on x,y
const planeTop = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -38 C4 -38 5 -30 5 -22 L5 -6 L44 4 L44 10 L5 6 L4 26 L15 32 L15 37 L0 34 L-15 37 L-15 32 L-4 26 L-5 6 L-44 10 L-44 4 L-5 -6 L-5 -22 C-5 -30 -4 -38 0 -38Z" fill="${o.fill || C.navy}"/></g>`;
// aircraft seen from the side, pointing right
const planeSide = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 -2 L-40 -22 L-33 -22 L-28 -5 L22 -6 C34 -6 44 -2 48 2 C44 5 34 7 22 7 L-30 6 Z" fill="${o.fill || C.navy}"/><path d="M-6 1 L16 1 L4 9 Z" fill="${o.fill || C.navy}" opacity=".6"/></g>`;

module.exports = { C, svg, text, lines, rect, line, path, circle, box, badge, arc, polar, planeTop, planeSide };
