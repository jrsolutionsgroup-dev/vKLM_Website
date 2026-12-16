# vKLM Virtual Airline – Website & Flight Academy

The vKLM website with the **vKLM Flight Academy** learning environment: interactive theory, pre-quizzes and trainer-opened exams. Login and permissions run through **Discord** (OAuth2 + bot).

> Flight simulation only. vKLM and the vKLM Flight Academy are not affiliated with KLM Royal Dutch Airlines or the KLM Flight Academy.

## Features

- **14 courses**: Single Engine (VFR, IFR, UPRT), Multi Engine (Instrument, Night) and type ratings (A321neo, A330, A350, 737, 747-400F, 777, 787, E175/E190, E195-E2)
- **Pre-quiz**: 70% to pass, then shows which topics still need work
- **Exam**: opened by a trainer, 80% to pass, timed, graded on the server
- **Staff backend**: students, exams, type-rating approval, checkrides, notes, adding members through the Discord bot
- **Security**: 2FA required for staff, rate limiting, security headers, short staff sessions, demo mode on localhost only

## Roles

| Discord role | Access |
|---|---|
| Executive Staff | Website admin |
| Academy | Trainers: add members, open exams, approve type ratings |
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

## Production

See **[HANDLEIDING.md](HANDLEIDING.md)** (Dutch) for the full step-by-step guide: Discord application and bot, roles, hosting, backups and security (chapter 10).

Minimum production settings in `.env`:

```
NODE_ENV=production
DEMO_MODE=false
COOKIE_SECURE=true
SESSION_SECRET=<64 random characters>
```

## Project structure

```
server.js            Web server: login, permissions, quizzes, exams
lib/                 Discord, database, course logic, document access
content/             Courses (theory + question banks)
documents/           Pilot handbooks and syllabus (served only to members with access)
public/              Website, learning environment and staff backend
styles/              Tailwind source (npm run build:css)
```

## Never commit

- `.env` – contains the bot token and secrets
- `data/` – contains all student progress and results

Both are in `.gitignore`.
