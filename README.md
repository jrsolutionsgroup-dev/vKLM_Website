# vKLM Virtual Airline – Website & Flight Academy

The vKLM website with the **vKLM Flight Academy** learning environment: interactive theory, pre-quizzes and trainer-opened exams. Login and permissions run through **Discord** (OAuth2 + bot).

> Flight simulation only. vKLM and the vKLM Flight Academy are not affiliated with KLM Royal Dutch Airlines or the KLM Flight Academy.

## Features

- **14 courses**: Single Engine (VFR, IFR, UPRT), Multi Engine (Instrument, Night) and type ratings (A321neo, A330, A350, 737, 747-400F, 777, 787, E175/E190, E195-E2)
- **Live flights and statistics**: a live flight map with a table and airline statistics on the homepage, from the vAMSYS Operations API (server-side, cached, read-only scope `ops:read`)
- **Airline staff**: the team behind vKLM on the homepage, managed by Executive Staff in the staff dashboard (tab *Website*)
- **Long-form lessons** (VFR Rating first): each lesson is a 1-1.5 hour study block with drawn diagrams, tables, charts and worked examples; page and study time are saved, so students can pause and resume
- **Lesson test**: 10 random questions from the lesson's question bank, 70% to complete the lesson; a retry gives a new set
- **Pre-quiz**: 70% to pass, then shows which topics still need work
- **Exam**: opened by a trainer, 80% to pass, timed, graded on the server
- **Applications**: students apply in the portal (Single Engine first); Academy Management approves, the bot gives the role and a mentor is linked
- **Practice sessions**: unlimited practice with spaced repetition per question (exam questions are never used)
- **Questions to the mentor**: students flag difficult material in a lesson; instructors answer in an inbox
- **Agenda**: availability of students, instructors and examiners; session requests, planning and confirmation
- **Training records**: lesson reports with ICAO core competency grades
- **Badges and certificates**: a star per course part, milestones, and a printable certificate signed by the CEO and the examiner (public verification by number)
- **Team board**: Academy Management, Senior Flight Instructors and Flight Instructors, live from the Discord roles
- **Staff backend**: students, exams, type-rating approval, checkrides, notes, appointing instructors through the Discord bot
- **Security**: 2FA required for staff, rate limiting, security headers, short staff sessions, demo mode on localhost only
- **Back-ups**: download and restore everything from the admin screen

## Roles

| Discord role | Access |
|---|---|
| Executive Staff | Website admin |
| Academy (Academy Management) | Applications, mentors, appoint instructors, ratings, exams, certificates |
| Senior Flight Instructor | Examiner: opens exams, checkrides, signs certificates, teaches |
| Flight Instructor | Teaches: questions, agenda, training records |
| Single Engine Rating | Single Engine courses and documents |
| Multi Engine Rating | Multi Engine courses and documents |
| Type Rating | Only the type ratings a trainer has enabled |

## Quick start

```bash
npm install
cp .env.example .env      # keep DEMO_MODE=true for a local test
npm start
```

Open <http://localhost:3000>. In demo mode you can log in with test accounts, without Discord.

## Hosting

**Recommended: Cloudflare Workers (free).** Pages are served from `dist/`; `/api` and `/auth` run `server.js` inside one Durable Object with SQLite storage. Secrets are set as Cloudflare **Secrets** in the dashboard, never in this repository. Connect this repo under *Workers & Pages → Import a repository*; every push deploys automatically. Step-by-step: **HANDLEIDING.md, chapter 11** (Dutch).

```bash
cp .dev.vars.example .dev.vars   # local Cloudflare test with demo accounts
npm run dev                      # http://localhost:8787
```

**Alternative: your own server (Node.js 18+).** `npm start` with a `.env` file (see `.env.example`), data in `data/db.json`. Minimum production settings:

```
NODE_ENV=production
DEMO_MODE=false
COOKIE_SECURE=true
SESSION_SECRET=<64 random characters>
```

See **[HANDLEIDING.md](HANDLEIDING.md)** (Dutch) for the full guide: Discord application and bot, roles, hosting, backups and security.

## Project structure

```
server.js            Web server: login, permissions, quizzes, exams (Node.js and Cloudflare)
worker.js            Cloudflare Workers entry (Durable Object "Academy")
wrangler.jsonc       Cloudflare config - no secrets
scripts/build.js     Builds dist/ and the course list (runs automatically)
lib/                 Discord, storage (file or Cloudflare SQLite), course logic, document access
content/             Courses (theory + question banks)
documents/           Pilot handbooks and syllabus (served only to members with access)
public/              Website, learning environment and staff backend
styles/              Tailwind source (npm run build:css)
```

## Never commit

- `.env` / `.dev.vars` – contain the bot token and secrets
- `data/` – contains all student progress and results
- `dist/`, `.wrangler/` – build output

Both are in `.gitignore`.
