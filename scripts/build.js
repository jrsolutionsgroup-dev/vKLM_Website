// Build step. Runs automatically before "npm start", "npm run dev" and every Cloudflare deploy.
//  0. public/assets/aircraft-icons.js <- map icons from content/aircraft-icons
//  1. content/all-courses.js  <- list of every course file in content/courses
//  2. dist/                   <- the files Cloudflare serves: website (public/), headers, and
//                                the handbooks in dist/docs-private (only reachable after a role check)
// Use "node scripts/build.js --courses-only" to do step 1 only.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

// 0. public/assets/aircraft-icons.js <- the aircraft icons for the live map (content/aircraft-icons/*.svg)
require('./aircraft-icons');
const COURSES = path.join(ROOT, 'content', 'courses');
const DIST = path.join(ROOT, 'dist');

// ---- 1. course list
const files = fs.readdirSync(COURSES).filter(f => f.endsWith('.js')).sort();
const lines = files.map(f => `  ${JSON.stringify(f)}: require('./courses/${f}'),`);
fs.writeFileSync(path.join(ROOT, 'content', 'all-courses.js'),
  `// Made automatically by scripts/build.js - do not edit. Add a course by putting a file in content/courses.\nmodule.exports = {\n${lines.join('\n')}\n};\n`);
console.log(`[build] ${files.length} courses listed in content/all-courses.js`);
if (process.argv.includes('--courses-only')) process.exit(0);

// ---- 2. dist folder for Cloudflare
fs.rmSync(DIST, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, 'public'), DIST, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'cloudflare', '_headers'), path.join(DIST, '_headers'));
fs.mkdirSync(path.join(DIST, 'docs-private'));
let docs = 0;
for (const f of fs.readdirSync(path.join(ROOT, 'documents'))) {
  if (!f.toLowerCase().endsWith('.pdf')) continue;
  fs.copyFileSync(path.join(ROOT, 'documents', f), path.join(DIST, 'docs-private', f));
  docs++;
}
console.log(`[build] dist/ ready: website + ${docs} handbooks`);
