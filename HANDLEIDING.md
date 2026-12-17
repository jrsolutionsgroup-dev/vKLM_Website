# vKLM Flight Academy – Handleiding

Deze map bevat de complete vKLM-website met de **lesomgeving** (vKLM Flight Academy) en het **staff-backend**. Inloggen gaat met **Discord**: de rollen die iemand in de vKLM Discord-server heeft, bepalen automatisch wat hij of zij mag zien en doen.

Volg de stappen in deze volgorde. Stap 1 en 2 kun je meteen doen, zonder Discord: de site heeft een **demo-modus** waarin je met testaccounts alles kunt uitproberen.

> **Online zetten:** de aanbevolen (gratis) manier is **Cloudflare Workers**, zie **hoofdstuk 11**. Een eigen server met Node.js (hoofdstuk 4) kan ook; de code is voor beide hetzelfde.

---

## Inhoud

1. Wat zit erin
2. Lokaal testen in demo-modus (10 minuten)
3. Discord koppelen (applicatie, bot, rollen)
4. De site online zetten
5. Rollen en rechten
6. Zo werkt de academy (student, trainer, Executive Staff)
7. Cursussen aanpassen of toevoegen
8. Back-ups
9. Problemen oplossen
10. Beveiliging
11. Gratis online met Cloudflare (aanbevolen)
12. Werken met de academy: stap voor stap per rol
13. De website: live vluchten, statistieken en airline staff

---

## 1. Wat zit erin

```
vklm-academy/
├── server.js              De webserver: login, rechten, quizzen, examens
├── worker.js              Startpunt op Cloudflare (hoofdstuk 11)
├── wrangler.jsonc         Cloudflare-instellingen (zonder geheimen)
├── scripts/build.js       Maakt de cursuslijst en de map dist/ voor Cloudflare (gaat automatisch)
├── cloudflare/_headers    Beveiligingsheaders voor de pagina's op Cloudflare
├── lib/                   Discord-koppeling, opslag, cursus-logica, documentenlijst
├── content/
│   ├── courses/           De 14 cursussen (theorie + vragenbank)
│   └── shared/            Gedeelde Airbus- en Boeing-stof
├── documents/             De handboeken en de syllabus (PDF) – alleen voor leden met toegang
├── public/
│   ├── index.html         Jullie website (gerepareerd, met link naar de lesomgeving en Staff login)
│   ├── academy.html       De lesomgeving
│   ├── staff.html         Het staff-backend
│   └── assets/            Stijl en JavaScript (tailwind.css wordt lokaal gebouwd)
├── styles/                Bron voor tailwind.css
├── tailwind.config.js     Kleuren en stijl van Tailwind
├── data/                  Alleen bij Node.js: db.json met alle voortgang en resultaten
├── .env.example           Voorbeeld van de instellingen (Node.js)
├── .dev.vars.example      Voorbeeld voor lokaal testen met Cloudflare
└── HANDLEIDING.md         Dit bestand
```

**De cursussen**

| Rating | Cursus | Toestel |
|---|---|---|
| Single Engine Rating | VFR Rating, IFR Rating, UPRT | DA40 NG |
| Multi Engine Rating | Multi Engine Instrument, Night Flying | DA42 NG |
| Type Rating | A321neo, A330-200/300, A350-900, 737-700/800/900, 747-400F, 777-200ER/300ER, 787-9/10, E175/E190, E195-E2 (difference) | Airliners |

Elke cursus heeft:

- **Interactieve theorie**: modules met stappen, flip-cards, tabellen, "zet in de juiste volgorde"-oefeningen, klik-om-te-tonen en kennischecks. Een student kan pas door naar de volgende stap als de kennischeck is beantwoord.
- **Pre-quiz**: willekeurige vragen uit de pre-quiz-pool, verdeeld over alle onderwerpen. **Norm 70%**. Na afloop ziet de student per onderwerp zijn score, welke stof hij **nog niet beheerst** (onderwerpen onder 70%) met een knop naar de juiste module, en per vraag het juiste antwoord met uitleg. Onbeperkt herhalen.
- **Examen**: alleen te starten als de pre-quiz is gehaald **én** een trainer het examen heeft opengezet. **Norm 80%**, met tijdslimiet, één poging per opening, antwoorden worden automatisch opgeslagen. De student ziet alleen zijn score per onderwerp, niet de antwoorden (zo blijft de examenpool geheim). De trainer ziet alles.

Alle beoordeling gebeurt op de server: de juiste antwoorden komen nooit in de browser van de student terecht.

---

## 2. Lokaal testen in demo-modus

**Stap 2.1 – Installeer Node.js**
Download de LTS-versie (18 of hoger) van <https://nodejs.org> en installeer die.

**Stap 2.2 – Installeer de onderdelen**
Open een terminal (Windows: PowerShell) in de map `vklm-academy` en typ:

```
npm install
```

**Stap 2.3 – Maak je instellingenbestand**
Kopieer `.env.example` naar een nieuw bestand met de naam `.env`. Laat `DEMO_MODE=true` staan.

**Stap 2.4 – Start de site**

```
npm start
```

Open <http://localhost:3000>. Je ziet jullie website. Klik op **Lesomgeving** in de menubalk, of op **Staff login** onderaan de pagina.

**Stap 2.5 – Kies een testaccount**
In demo-modus krijg je een keuzescherm met testaccounts:

| Testaccount | Rollen | Wat je kunt testen |
|---|---|---|
| Jeroen | Executive Staff | Alles, inclusief het tabblad **Beheer** |
| Sanne | Academy | Studenten beheren, rollen geven, examens openzetten |
| Mila | Single Engine Rating | De DA40-cursussen als student |
| Daan | Single + Multi Engine | DA40 en DA42 |
| Lotte | SE + ME + Type Rating | Type ratings (A321neo en 737 vrijgegeven) |
| Noah, Emma, Luuk | Geen rol | Toevoegen via "Lid toevoegen" |

**Een complete test (5 minuten):**
1. Log in als **Mila**, open de VFR Rating, doorloop een module en maak de pre-quiz.
2. Uitloggen (rechtsboven), inloggen als **Sanne** via **Staff login**. Mila staat bij "Klaar voor examen" zodra ze de pre-quiz heeft gehaald. Klik op het slotje om het examen open te zetten.
3. Weer inloggen als **Mila** en het examen maken.
4. Als **Sanne**: bekijk Mila's resultaten, klik op **Details** bij de examenpoging en markeer de checkride.

Om opnieuw te beginnen: stop de server (Ctrl+C), verwijder de map `data` en start opnieuw.

---

## 3. Discord koppelen

De koppeling werkt met één Discord-applicatie die twee dingen doet:

- **Inloggen (OAuth2)**: leden loggen in met hun Discord-account.
- **Bot**: de website leest de rollen van een lid in jullie server, en kan rollen geven en afnemen (als een trainer iemand toevoegt aan de academy).

De bot hoeft niet "online" te staan; hij gebruikt alleen de Discord-API. Het is dus normaal dat hij in de ledenlijst als offline staat.

### Stap 3.1 – Maak een applicatie
1. Ga naar <https://discord.com/developers/applications> en klik **New Application**. Naam bijvoorbeeld `vKLM Academy`.
2. Ga naar **OAuth2**. Kopieer de **Client ID** en klik **Reset Secret** om het **Client Secret** te krijgen. Bewaar beide.
3. Klik bij **Redirects** op **Add Redirect** en vul in: `https://www.jullie-domein.nl/auth/callback` (jullie echte domein). Voor lokaal testen kun je er ook `http://localhost:3000/auth/callback` bij zetten. **Save Changes**.

### Stap 3.2 – Maak de bot
1. Ga naar **Bot**. Klik **Reset Token** en kopieer het **token**. Deel dit token met niemand.
2. Zet onder **Privileged Gateway Intents** de **Server Members Intent** aan (nodig om leden te zoeken). **Save Changes**.
3. Zet **Public Bot** uit, zodat alleen jij hem aan een server kunt toevoegen.

### Stap 3.3 – Nodig de bot uit in jullie server
Open deze link in je browser, met jouw Client ID op de plek van `JOUW_CLIENT_ID`:

```
https://discord.com/oauth2/authorize?client_id=JOUW_CLIENT_ID&scope=bot&permissions=268435456
```

`268435456` is het recht **Manage Roles** (rollen beheren). Kies de vKLM-server en klik **Authorize**.

### Stap 3.4 – Zet de rollen goed in Discord
Maak in jullie server (als ze er nog niet zijn) deze vijf rollen:

- `Executive Staff`
- `Academy`
- `Single Engine Rating`
- `Multi Engine Rating`
- `Type Rating`

Ga naar **Serverinstellingen → Rollen** en **sleep de rol van de bot boven** `Single Engine Rating`, `Multi Engine Rating` en `Type Rating`. Een bot kan alleen rollen geven die lager staan dan zijn eigen rol. Dat is de meest gemaakte fout.

**Belangrijk voor de veiligheid:** zet de bot **onder** `Executive Staff` en `Academy`. De volgorde wordt dan (van boven naar beneden):

1. `Executive Staff`
2. `Academy`
3. *de bot*
4. `Single Engine Rating`, `Multi Engine Rating`, `Type Rating`

Zo kan de bot nooit staff-rechten uitdelen, ook niet als de website ooit misbruikt wordt. Staff-rollen geef je alleen zelf in Discord. **Beheer → Discord-koppeling** waarschuwt als de bot te hoog staat.

### Stap 3.5 – Kopieer de ID's
1. Zet in Discord **Gebruikersinstellingen → Geavanceerd → Ontwikkelaarsmodus** aan.
2. Klik met rechts op jullie server → **Server-ID kopiëren**.
3. Klik met rechts op elke rol (in Serverinstellingen → Rollen) → **Rol-ID kopiëren**.

### Stap 3.6 – Vul `.env` in

```
DEMO_MODE=false
SESSION_SECRET=een-lange-willekeurige-tekst-van-minstens-32-tekens
COOKIE_SECURE=true

DISCORD_CLIENT_ID=...
DISCORD_CLIENT_SECRET=...
DISCORD_REDIRECT_URI=https://www.jullie-domein.nl/auth/callback
DISCORD_BOT_TOKEN=...
DISCORD_GUILD_ID=...

ROLE_EXECUTIVE_STAFF=...
ROLE_ACADEMY=...
ROLE_SENIOR_FLIGHT_INSTRUCTOR=...
ROLE_FLIGHT_INSTRUCTOR=...
ROLE_SINGLE_ENGINE=...
ROLE_MULTI_ENGINE=...
ROLE_TYPE_RATING=...
```

`DISCORD_REDIRECT_URI` moet **exact** hetzelfde zijn als de redirect in stap 3.1. Zet `COOKIE_SECURE=true` alleen als de site via https draait (lokaal: `false`).

### Stap 3.7 – Controleer de koppeling
Start de site opnieuw, log in met je eigen account (je hebt de rol Executive Staff nodig) via **Staff login** en open **Beheer**. Onder **Discord-koppeling** staat per onderdeel een groen vinkje of een rode kruis met uitleg, bijvoorbeeld "drag the bot role ABOVE this role".

---

## 4. De site online zetten

Jullie huidige site is een losse HTML-pagina. De lesomgeving heeft een server nodig (Node.js), omdat inloggen, rollen controleren en examens nakijken op de server gebeuren. De nieuwe `public/index.html` is jullie website: die wordt door dezelfde server uitgeserveerd.

**Optie A – Eigen VPS (aanbevolen)**, bijvoorbeeld een kleine Linux-server:

1. Installeer Node.js 18+ en zet de map `vklm-academy` op de server.
2. `npm install`, `.env` invullen (stap 3.6).
3. Laat de site altijd draaien met pm2:
   ```
   npm install -g pm2
   pm2 start server.js --name vklm
   pm2 save
   pm2 startup
   ```
4. Zet een webserver (nginx of Caddy) ervoor met https, die het verkeer doorstuurt naar `http://localhost:3000`. Caddy regelt het https-certificaat automatisch:
   ```
   www.jullie-domein.nl {
       reverse_proxy localhost:3000
   }
   ```

**Optie B – Hostingplatform** (zoals Railway, Render of Fly.io): kies een Node.js-service, startcommando `npm start`, en zet de instellingen uit `.env` in hun "environment variables". **Let op:** koppel een **persistent volume/disk** aan de map `data`, anders verlies je bij elke herstart alle voortgang en resultaten.

---

## 5. Rollen en rechten

| Discord-rol | Wat kan deze rol |
|---|---|
| **Executive Staff** | Alles, plus **Beheer**: instellingen, cursussen aan/uit, Discord- en beveiligingscheck, logboek, CSV-export, back-ups, voortgang resetten, **CEO-handtekening voor de oorkondes** |
| **Academy** (= *Academy Management*) | Aanmeldingen goedkeuren of afwijzen, mentoren koppelen, **Flight Instructors en Senior Flight Instructors aanwijzen**, rating-rollen geven (via de bot), type ratings en latere opleidingen openzetten, examens openzetten, checkrides, oorkondes uitreiken |
| **Senior Flight Instructor** (examinator) | Alles van Flight Instructor, plus: **examens openzetten**, **checkrides** afnemen en registreren, **oorkondes tekenen en uitreiken** |
| **Flight Instructor** | Studenten en hun voortgang bekijken, **vragen en lastige stof beantwoorden**, agenda (beschikbaarheid, sessies plannen en bevestigen), **lesverslagen** schrijven, notities |
| **Single Engine Rating** | VFR, IFR, UPRT + DA40-handboek + syllabus |
| **Multi Engine Rating** | Multi Engine Instrument, Night Flying + DA42-handboek + syllabus |
| **Type Rating** | Alleen de type ratings die voor deze student zijn **vrijgegeven** (bij goedkeuring van de aanmelding, of door Academy Management) |

**Volgorde in Discord** (Serverinstellingen → Rollen), van boven naar beneden:

1. `Executive Management` (Executive Staff)
2. `Management`, `Academy` (Academy Management)
3. **de bot** (`vKLM Flight Academy`)
4. `Senior Flight Instructor`, `Flight Instructor`
5. `Single Engine Rating`, `Multi Engine Rating`, `Type Rating`

De bot staat dus **onder** Academy Management (hij kan nooit managementrechten geven) en **boven** de instructeurs- en rating-rollen (die mag hij geven en afnemen).

Rollen worden bij inloggen gelezen en daarna opnieuw gecontroleerd: voor studenten elke 5 minuten, voor staff **elke minuut**. Wie een rol kwijtraakt in Discord, verliest die toegang dus vanzelf.

Extra regels voor staff (zie hoofdstuk 10):

- Alle staff-rollen (ook Flight Instructor) moeten **twee-factor-authenticatie (2FA)** aan hebben op hun Discord-account. Zonder 2FA geen toegang tot het staff-dashboard.
- Een staff-sessie duurt maximaal **12 uur**; daarna opnieuw inloggen.
- De `Academy`- en `Executive Staff`-rol worden **alleen in Discord** gegeven. Niemand kan zijn eigen staff-rol via de website wijzigen.

---

## 6. Zo werkt de academy

### Voor studenten
1. **Lesomgeving** in de menubalk → **Inloggen met Discord**.
2. Het dashboard toont de cursussen per rating, met voortgang, pre-quiz-score en examenstatus.
3. In een cursus: doorloop de **lessen**. Elke les is een studieblok van ongeveer 1 tot 1,5 uur, met uitleg, tekeningen, tabellen, grafieken, rekenvoorbeelden en kennischecks.
   - Je voortgang wordt automatisch opgeslagen: pagina en studietijd. Je kunt dus altijd pauzeren; bij terugkomst ga je verder op dezelfde pagina.
   - Op de laatste pagina start je de **lestoets**: 10 willekeurige vragen uit de vragenbank van die les. Met **70% of meer** is de les afgerond. Gezakt? Lees de stof terug en probeer opnieuw: je krijgt dan een nieuwe set vragen (eerst vragen die je nog niet had).
   - Studietijd telt alleen als het venster open staat en je de afgelopen 2 minuten actief was.
4. Maak de **pre-quiz**. Minder dan 70%? Je ziet precies welke onderwerpen je nog niet beheerst, met een knop naar de module. Herhaal tot je 70% haalt.
5. Laat je trainer weten dat je klaar bent. Zodra het examen open staat, verschijnt de knop **Start examen**.
6. **Examen**: lees de regels, start, en lever in. Bij 80% of meer ben je geslaagd; daarna plant de trainer de checkride.

### Voor trainers (Academy)
- **Overzicht**: wie klaar is voor het examen (met een knop om het direct open te zetten), welke examens open staan en de laatste resultaten.
- **Lid toevoegen**: zoek een lid op gebruikersnaam of Discord-ID en klik op **Single Engine Rating**, **Multi Engine Rating** of **Type Rating**. De bot zet de rol direct in Discord.
- **Studenten → een student**:
  - Rollen geven/afnemen (via de bot).
  - **Type ratings vrijgeven**: vink aan welke type ratings deze student mag doen.
  - Per cursus: voortgang, beste pre-quiz-score, zwakke onderwerpen van de laatste pre-quiz.
  - **Examen openzetten** (met een geldigheid in dagen), sluiten, of een lopend examen beëindigen.
  - **Details** bij een examenpoging: alle vragen met het antwoord van de student en het juiste antwoord.
  - **Checkride** registreren als geslaagd of niet geslaagd, met opmerkingen.
  - Notities die alleen staff ziet.

Na een examenpoging sluit het examen automatisch. Wil je een herkansing geven, zet het dan opnieuw open.

### Voor Executive Staff (Beheer)
- Aantal vragen per examen (standaard 20), examentijd (30 min), standaard geldigheid van een opening (7 dagen) en aantal vragen per pre-quiz (12). De normen 70% en 80% liggen vast.
- Cursussen aan/uit zetten voor studenten.
- Discord-koppeling controleren.
- Logboek van alle acties (wie zette welk examen open, wie gaf welke rol, enzovoort).
- Exporteren van alle resultaten naar Excel (CSV).

---

## 7. Cursussen aanpassen of toevoegen

Elke cursus is één bestand in `content/courses/`. Gedeelde stof voor Airbus en Boeing staat in `content/shared/`.

**Een vraag toevoegen**

```js
pre('spd', 'What is vNE of the DA40 NG?', ['172 KIAS', '130 KIAS', '188 KIAS', '151 KIAS'], 'Uitleg na het antwoord.'),
exam('spd', 'Vraag alleen voor het examen?', ['Juiste antwoord', 'Fout', 'Fout', 'Fout'], 'Uitleg voor de trainer.'),
```

- Het **eerste antwoord is altijd het juiste**. De volgorde wordt voor de student geschud.
- `pre(...)` = pre-quiz-pool, `exam(...)` = examenpool. Gebruik nooit dezelfde vraag in beide pools.
- Het eerste woord (`'spd'`) is het onderwerp; dat moet in de `topics` van de cursus staan.
- `pr(...)` = oefen- en lestoetspool. Deze vragen komen in de lestoets van de les met hetzelfde onderwerp en in de oefensessies, **nooit** in het examen.
- Elke vraag krijgt een vaste code op basis van het onderwerp en de vraagtekst. Je mag vragen dus overal toevoegen. Verander je de tekst van een vraag, dan telt hij als een nieuwe vraag (oude resultaten blijven gewoon leesbaar).

**Theorieblokken** in een les (zie de bestaande cursussen als voorbeeld): `intro`, `P` (tekst), `H` (tussenkop), `L` (lijst), `T` (tabel), `F` (feitenkaart), `G` (grafiek: lijn of staaf), `FIG` (getekend diagram), `EX` (uitgewerkt rekenvoorbeeld), `SUM` (samenvatting), `C` (flip-cards), `K` (kennischeck, eerste antwoord juist), `O` (volgorde-oefening, items in de juiste volgorde), `R` (klik om te tonen), `W`/`N`/`TIP` (waarschuwing, notitie, tip).

**Lange lessen (vanaf fase 2).** De VFR Rating heeft zes uitgeschreven lessen in `content/vfr/` (`l1-systems.js` … `l6-navigation.js`). Elk bestand bevat de les zelf (`module`) en de vragenbank van die les (`questions`, met `pr(...)`). Het cursusbestand `content/courses/01-se-vfr.js` haalt ze op met een gewone `require('../vfr/…')`. Gebruik altijd een vaste tekst tussen de haakjes: de Cloudflare-bundel kan geen `require()` met een variabele volgen.

- Tekeningen maak je met de tekenset in `content/fig.js` (`box`, `line`, `arc`, `planeTop`, enzovoort) in de vKLM-kleuren.
- Richtlijn per les: 12 tot 15 pagina's, ongeveer een uur tot anderhalf uur studietijd (`minutes` in `M(...)`), en minimaal 30 lestoetsvragen per onderwerp zodat een student bij een herkansing echt andere vragen krijgt.
- De ingestelde studietijd is een schatting; de site toont daarnaast hoeveel tijd de student echt heeft besteed.

Controleer na een wijziging met `npm run check`. Bij Node.js herstart je daarna de site; op Cloudflare zet je de wijziging in GitHub en gaat hij vanzelf online.

**Een nieuwe cursus** is een nieuw bestand in `content/courses/` (kopieer een bestaande als voorbeeld). De lijst `content/all-courses.js` wordt automatisch bijgewerkt bij `npm start`, `npm run check` en elke Cloudflare-deploy.

**Let op bij de type ratings:** de inhoud is gebaseerd op de vKLM-handboeken. Er zit nog geen A350-handboek in de bibliotheek: die cursus gebruikt het A330-handboek en de difference-stof uit de syllabus. Voor de A321neo-motoren en de E195-E2 geldt de documentatie van jullie simulatormodellen.

---

## 8. Back-ups

Alle voortgang, resultaten, type-rating-vrijgaven, notities en het logboek kun je als één bestand downloaden:

1. Log in als Executive Staff en ga naar **Beheer**.
2. Klik bij **Back-up** op **Download back-up**. Je krijgt een bestand `vklm-academy-backup-JJJJ-MM-DD.json`.
3. Bewaar het op een veilige plek (bijvoorbeeld OneDrive). Doe dit minstens **wekelijks**, en altijd vóór grote wijzigingen.

**Terugzetten:** bij **Back-up terugzetten** kies je het bestand, typ je `HERSTEL` en klik je op **Terugzetten**. Let op: dit vervangt **alle** huidige gegevens.

Draai je de site met Node.js, dan staat alles ook in **`data/db.json`**; een kopie daarvan is ook een back-up.

---

## 9. Problemen oplossen

| Probleem | Oplossing |
|---|---|
| "Invalid OAuth2 redirect_uri" bij inloggen | `DISCORD_REDIRECT_URI` in `.env` is niet exact gelijk aan de redirect in de Developer Portal (let op http/https, www en een slash op het einde). |
| "Je bent geen lid van de vKLM Discord-server" | De persoon zit niet in de server, of `DISCORD_GUILD_ID` is fout, of de bot is niet uitgenodigd. |
| Rol geven geeft een foutmelding | De bot mist **Manage Roles** of zijn rol staat niet boven Single Engine, Multi Engine en Type Rating (stap 3.4). Controleer via **Beheer → Discord-koppeling**. |
| Leden zoeken werkt niet | Zet de **Server Members Intent** aan (stap 3.2). Zoeken op Discord-ID werkt altijd. |
| Iemand ziet een cursus niet | Heeft hij de juiste Discord-rol? Bij type ratings: staat de type rating aangevinkt bij de student? Staat de cursus aan in Beheer? |
| Iemand ziet een nieuwe rol nog niet | Rollen worden elke 5 minuten ververst. Een trainer kan op **Rollen synchroniseren met Discord** klikken. |
| Staff ziet "Zet eerst twee-factor-authenticatie aan" | Zet 2FA aan in Discord (Gebruikersinstellingen → Mijn account), log uit en opnieuw in. |
| "Too many requests" | De rate limit is geraakt (te veel verzoeken in korte tijd). Even wachten. |
| De server start niet en meldt `[security]` | In productie mag `DEMO_MODE` niet aan staan en moet `SESSION_SECRET` sterk zijn (hoofdstuk 10). |
| De pagina ziet er ongestyled uit | `public/assets/tailwind.css` ontbreekt. Draai `npm run build:css`. |
| Cloudflare: "vKLM Academy could not start" | Er ontbreekt een Secret of `SESSION_SECRET` is te kort. Controleer **Settings → Variables and Secrets** (hoofdstuk 11, stap 6). |
| Cloudflare: inloggen geeft "Invalid OAuth2 redirect_uri" | `DISCORD_REDIRECT_URI` (Secret) en de redirect in de Developer Portal moeten exact `https://www.klm-virtual.nl/auth/callback` zijn. |
| Na een herstart is alles weg | De map `data` is niet blijvend (zie stap 4, optie B). |

---

## 10. Beveiliging

Discord-login is een goede basis: wachtwoorden blijven bij Discord en rechten komen uit jullie eigen server. Deze maatregelen zitten al in de code. Hieronder staat per maatregel wat hij doet en wat jij moet doen.

### 10.1 Productie-instellingen in `.env`
Zet online altijd:

```
NODE_ENV=production
DEMO_MODE=false
COOKIE_SECURE=true
SESSION_SECRET=<64 willekeurige tekens>
```

Een sterk secret maak je zo:

```
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Met `NODE_ENV=production` **weigert de server te starten** als `DEMO_MODE` aan staat of als het secret te kort of een voorbeeldwaarde is. Zo kan het niet per ongeluk misgaan.

### 10.2 Demo-modus alleen lokaal
De demo-login werkt alleen vanaf de computer zelf (localhost). Vanaf internet krijg je een foutmelding, ook als `DEMO_MODE` per ongeluk aan staat.

### 10.3 Twee-factor-authenticatie voor staff
De website leest bij het inloggen of iemands Discord-account 2FA heeft. Staff zonder 2FA komt niet in het backend. Dit staat standaard aan (`REQUIRE_STAFF_2FA=true`); laat dat zo.

Zet daarnaast in Discord bij **Serverinstellingen → Veiligheid** de optie **"2FA vereisen voor moderatie"** aan.

### 10.4 Rollen alleen in Discord
- Zet de bot **onder** de staff-rollen (stap 3.4).
- Geef alleen Executive Staff in Discord het recht **Rollen beheren**.
- `ALLOW_BOT_STAFF_ROLES=false` (standaard): de website kan dan geen Academy-rol uitdelen.

### 10.5 Kortere sessies en snelle rolcontrole
Staff wordt na 12 uur automatisch uitgelogd (`STAFF_SESSION_HOURS`). Staff-rollen worden elke minuut bij Discord gecontroleerd: haal je iemand de rol af, dan is de toegang binnen een minuut weg.

### 10.6 Rate limiting
Per IP-adres zijn maximaal 30 inlogpogingen per 15 minuten en 150 API-verzoeken per minuut toegestaan. Daarboven volgt "Too many requests". Draait de site achter nginx of Caddy, dan werkt dit meteen (de server vertrouwt één proxy).

### 10.7 Beveiligingsheaders
De server stuurt een Content-Security-Policy mee en verbiedt dat de site in een frame op een andere website wordt geladen (tegen clickjacking). Ook geeft de server geen versie-informatie meer prijs.

Tailwind wordt niet meer via een externe CDN geladen maar staat lokaal in `public/assets/tailwind.css`. Pas je klassen aan in de HTML of JS, bouw het bestand dan opnieuw:

```
npm run build:css
```

### 10.8 Controle in het backend
**Beheer → Discord-koppeling → Beveiliging** toont per punt een groen vinkje of een rood kruis. Online moet alles groen zijn.

### 10.9 Onderhoud
- **Bot-token of client secret gelekt?** Klik in de Developer Portal op *Reset*, zet de nieuwe waarde in `.env` en herstart.
- **Nieuw secret?** Een nieuw `SESSION_SECRET` logt iedereen uit. Handig na een incident.
- Draai af en toe `npm audit` en `npm update` om bekende lekken in pakketten te dichten.
- Zet `.env` en de map `data` **nooit** in Git of in een openbare map.
- Maak dagelijks een back-up van `data/db.json` (hoofdstuk 8).

---

## 11. Gratis online met Cloudflare (aanbevolen)

Cloudflare Workers draait de academy op de servers van Cloudflare. Je hebt geen eigen server nodig en het kost **niets** (het gratis plan is ruim genoeg). De **geheimen staan alleen versleuteld bij Cloudflare**, nooit in GitHub. Elke wijziging die je in GitHub zet, gaat automatisch online.

**Hoe het werkt (achtergrond)**

- De pagina's (website, lesomgeving, staff) komen direct uit de map `dist/`.
- Alles van `/api` en `/auth` gaat naar één **Durable Object**: een klein programma bij Cloudflare met een eigen database. Daar draait dezelfde `server.js` en daar staan alle voortgang en resultaten.
- De handboeken staan afgeschermd in `dist/docs-private/` en worden alleen na een rolcontrole uitgedeeld.

### Stap 11.1 – Cloudflare-account en domein
1. Maak een gratis account op **cloudflare.com**.
2. Klik op **Add a domain** (of *Onboard a domain*), vul `klm-virtual.nl` in en kies het **Free**-plan.
3. Cloudflare kopieert je huidige DNS-records. Controleer de lijst. **E-mailrecords (MX, TXT) laat je staan.**
4. Cloudflare toont twee **nameservers** (bijvoorbeeld `ada.ns.cloudflare.com`). Ga in **Squarespace → Domains → klm-virtual.nl → Domain Nameservers**, kies **Use custom nameservers** en vul die twee in.
5. Wacht tot Cloudflare het domein op **Active** zet (minuten tot een paar uur). Je krijgt een e-mail.

### Stap 11.2 – De code in GitHub
Zet de nieuwe versie van deze map in je **private** repository (zonder `.env`, `.dev.vars`, `data/`, `dist/` en `node_modules/`; dat regelt `.gitignore`).

### Stap 11.3 – De Worker aanmaken vanuit GitHub
1. Ga in Cloudflare naar **Workers & Pages** en klik op **Create** (of *Create application*).
2. Kies **Import a repository** en koppel GitHub. Geef Cloudflare alleen toegang tot `vKLM_Website`.
3. Kies de repository. Controleer de instellingen:
   - **Project name:** `vklm-academy` (moet gelijk zijn aan `name` in `wrangler.jsonc`)
   - **Build command:** leeg laten
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** `/`
4. Klik op **Deploy**. De eerste keer duurt een paar minuten.

> De site staat nu op een adres als `vklm-academy.<jouw-naam>.workers.dev`. De homepage werkt al, maar inloggen nog niet: de geheimen ontbreken nog.

### Stap 11.4 – Discord-redirect
In de **Discord Developer Portal → OAuth2 → Redirects** voeg je toe:
`https://www.klm-virtual.nl/auth/callback`

### Stap 11.5 – Domein koppelen
1. Ga in Cloudflare naar **DNS → Records** van `klm-virtual.nl` en **verwijder** de oude website-records die naar Squarespace wijzen: de vier **A**-records op `@`, de **CNAME** `www` en het **HTTPS**-record op `@`. *(Laat MX en andere e-mailrecords staan.)*
2. Ga naar **Workers & Pages → vklm-website → Settings → Domains & Routes → Add → Custom domain**.
3. Voeg `www.klm-virtual.nl` toe. Doe daarna hetzelfde voor `klm-virtual.nl`. Cloudflare maakt de DNS-records en het https-certificaat zelf.
4. Optioneel, maar netjes: **Rules → Redirect Rules → Create rule → template "Redirect from root to WWW"**, zodat iedereen op `www.klm-virtual.nl` uitkomt (inloggen werkt dan altijd op hetzelfde adres).

### Stap 11.6 – Geheimen invullen (dit vervangt `.env`)
Ga naar **Workers & Pages → vklm-website → Settings → Variables and Secrets**. Klik per regel op **Add**, kies **Type: Secret**, vul naam en waarde in en klik op **Deploy** (of *Save*):

| Naam | Waarde |
|---|---|
| `SESSION_SECRET` | 64 willekeurige tekens (zie hieronder) |
| `DISCORD_CLIENT_ID` | Developer Portal → OAuth2 |
| `DISCORD_CLIENT_SECRET` | Developer Portal → OAuth2 → Reset Secret |
| `DISCORD_REDIRECT_URI` | `https://www.klm-virtual.nl/auth/callback` |
| `DISCORD_BOT_TOKEN` | Developer Portal → Bot → Reset Token |
| `DISCORD_GUILD_ID` | Server-ID van de vKLM Discord |
| `ROLE_EXECUTIVE_STAFF` | Rol-ID van *Executive Management* |
| `ROLE_ACADEMY` | Rol-ID van *Academy* (Academy Management) |
| `ROLE_SENIOR_FLIGHT_INSTRUCTOR` | Rol-ID van *Senior Flight Instructor* |
| `ROLE_FLIGHT_INSTRUCTOR` | Rol-ID van *Flight Instructor* |
| `ROLE_SINGLE_ENGINE` | Rol-ID van *Single Engine Rating* |
| `ROLE_MULTI_ENGINE` | Rol-ID van *Multi Engine Rating* |
| `ROLE_TYPE_RATING` | Rol-ID van *Type Rating* |

Een sterk `SESSION_SECRET` maken zonder iets te installeren: open in je browser de console (F12 → Console) en plak
`crypto.getRandomValues(new Uint8Array(32)).reduce((s,b)=>s+b.toString(16).padStart(2,'0'),'')`
Kopieer de uitkomst (zonder aanhalingstekens).

**De veilige standaardinstellingen** (`NODE_ENV=production`, `DEMO_MODE=false`, `COOKIE_SECURE=true`, 2FA voor staff, 12 uur sessie) staan al in `wrangler.jsonc`. Die hoef je niet in te vullen.

> **Na het opslaan kun je een Secret niet meer teruglezen**, ook jij niet. Bewaar de waarden daarom in je wachtwoordmanager.

### Stap 11.7 – Testen
1. Open `https://www.klm-virtual.nl` → de website.
2. Klik in de footer op **Staff login** en log in met Discord.
3. **Beheer → Discord-koppeling**: alles groen. Onderaan bij Back-up staat *Draait op: Cloudflare Workers*.
4. Test met een testaccount: rol geven via **Lid toevoegen**, inloggen bij **Lesomgeving**, een module en de pre-quiz.

### Updates
Pas je iets aan (bijvoorbeeld een cursus), zet het in GitHub. Cloudflare bouwt en zet het binnen een paar minuten automatisch online. De voortgang van leden blijft gewoon bewaard. Onder **Workers & Pages → vklm-website → Deployments** zie je elke versie en kun je terug naar een vorige.

### Lokaal testen met Cloudflare (optioneel)
```
npm install
cp .dev.vars.example .dev.vars
npm run dev
```
Open `http://localhost:8787` (demo-modus, net als in hoofdstuk 2).

### Gratis limieten (ter info)
100.000 verzoeken per dag en 5 GB opslag. Een student die een hele cursus doorloopt gebruikt een paar honderd verzoeken; de academy blijft dus ruim binnen het gratis plan.

---

## 12. Werken met de academy: stap voor stap per rol

### 12.1 Eenmalig instellen (Executive Staff en Discord-beheer)
1. **Maak in Discord twee rollen**: `Flight Instructor` en `Senior Flight Instructor`. Geef ze geen extra rechten.
2. **Sleep ze onder de bot** (zie de volgorde in hoofdstuk 5).
3. **Kopieer de rol-ID's** (rechtermuisknop → *Copy Role ID*) en voeg in Cloudflare twee Secrets toe: `ROLE_SENIOR_FLIGHT_INSTRUCTOR` en `ROLE_FLIGHT_INSTRUCTOR` (Workers & Pages → vklm-website → Settings → Variables and Secrets → Add → Type *Secret*).
4. **CEO-handtekening**: Jeroen logt in, gaat naar **Staff → Beheer → Oorkonde: handtekening CEO**, controleert naam en functie (*Jeroen R.* / *CEO of vKLM*), tekent in het vak (muis, touchpad, pen of vinger) en klikt op **Opslaan**. Opnieuw tekenen kan altijd; nieuwe oorkondes krijgen dan de nieuwe handtekening, bestaande oorkondes houden de oude.
5. Controleer bij **Beheer → Discord-koppeling** dat alle rollen groen zijn.

### 12.2 Academy Management
**Instructeurs en examinatoren aanwijzen**
1. Ga naar **Staff → Team**.
2. Zoek onder *Instructeur aanwijzen* het lid op naam of Discord-ID.
3. Klik op **+ Flight Instructor** of **+ Senior Flight Instructor**. De bot geeft de rol meteen in Discord.
4. Afnemen gaat met de rode knop bij de persoon.

**Aanmeldingen afhandelen**
1. Ga naar **Staff → Aanmeldingen**. Je ziet motivatie, ervaring, simulators, sim-uren en beschikbaarheid.
2. Kies een **mentor** (Flight Instructor of Senior Flight Instructor) en klik op **Goedkeuren**. De bot geeft de rating-rol in Discord; bij een type rating wordt die type rating ook vrijgegeven.
3. Of klik op **Afwijzen** en schrijf een korte reden (de student ziet die).

**Een latere opleiding eerder openzetten**
Normaal start iedereen met de Single Engine Rating; de Multi Engine Rating opent na een afgeronde SE-opleiding en type ratings na een afgeronde ME-opleiding (de A350 na de A330, de E195-E2 na de E175/E190). Voor ervaren piloten: open de student (**Studenten** → naam) en vink bij **Opleidingen openzetten** de opleiding aan. De student kan zich daarna aanmelden.

**Mentor wijzigen**: in het studentprofiel bij **Mentor koppelen**.

### 12.3 Flight Instructor
1. **Overzicht**: je ziet *Mijn studenten*, nieuwe sessie-aanvragen en open vragen.
2. **Vragen**: studenten markeren lastige stof in een les. Lees de vraag (de link opent de les), typ je antwoord en klik op **Antwoorden + Opgelost**. Met *Alleen mijn studenten* zie je alleen je eigen mentees. Rechts staan de *meest gemarkeerde lessen*: handig om de theorie te verbeteren.
3. **Agenda**: zet je beschikbaarheid in (knop *Beschikbaarheid* of dubbelklik in de week). Studenten kunnen binnen dat blok een sessie aanvragen; jij **bevestigt** of **wijst af**. Met **Sessie plannen** plan je zelf een les met een student.
4. **Lesverslag**: na een les klik je in de agenda op de sessie → **Afronden + lesverslag**, of in het studentprofiel op **Lesverslag schrijven**. Vul in wat er is geoefend, beoordeel de **ICAO core competencies** (1 = onvoldoende t/m 5 = uitstekend, leeg = niet beoordeeld), het eindoordeel, een toelichting en de volgende stappen. De student ziet het verslag in zijn **Trainingsdossier**.

| Code | Competentie |
|---|---|
| APK | Toepassen van procedures |
| COM | Communicatie |
| FPA / FPM | Vliegbaanbeheer met automatisering / handmatig |
| LTW | Leiderschap en teamwork |
| PSD | Probleemoplossing en besluitvorming |
| SAW | Situational awareness |
| WLM | Werklastmanagement |
| KNO | Kennis |

### 12.4 Senior Flight Instructor (examinator)
Alles van 12.3, plus:
1. **Examen openzetten**: als de student de pre-quiz heeft gehaald, staat hij onder *Klaar voor examen*. Klik op het slotje (of in het profiel op **Examen openzetten**).
2. **Checkride**: plan in de agenda een sessie van het type *Checkride*. Na afloop in het studentprofiel **Checkride geslaagd** (of niet geslaagd) met opmerkingen, en een lesverslag van het type *Checkride*.
3. **Oorkonde uitreiken**: na een gehaald theorie-examen én een geslaagde checkride verschijnt **Oorkonde uitreiken**. Teken in het venster en klik op **Oorkonde uitreiken**. Vink *Onthoud mijn handtekening* aan om die de volgende keer met één klik te gebruiken. De oorkonde opent in een nieuw tabblad en is af te drukken of als PDF op te slaan.
4. Je kunt geen oorkonde voor jezelf tekenen.

### 12.5 Studenten
1. **Aanmelden**: log in op de Lesomgeving en klik bij *Single Engine Rating* op **Aanmelden**. Vul het formulier in.
2. Na goedkeuring zie je je **mentor**, de cursussen en de menubalk: *Overzicht, Agenda, Vragen, Trainingsdossier, Badges*.
3. **Leren**: per cursus de lessen (elk 1 tot 1,5 uur, met een lestoets van 10 vragen, minimaal 70%), **Oefenen** (onbeperkt, foute vragen komen vaker terug), de **pre-quiz** (70%) en het **examen** (80%, door de examinator opengezet).
4. **Lastig?** In elke les staat rechtsboven **Lastig? Vraag je mentor**. Je antwoord vind je onder **Vragen**.
5. **Agenda**: zet je beschikbaarheid in met wat je wilt oefenen, of vraag een sessie aan in het blok van een instructeur.
6. **Badges**: per cursus een ster voor theorie, pre-quiz, examen en checkride; vier sterren is een gouden badge. Plus mijlpalen zoals *Eerste vlucht* en *Single Engine Wings*.
7. **Oorkonde**: na examen en checkride, getekend door de examinator en de CEO. Staat in je **Trainingsdossier** en bij **Badges**.

### 12.6 Oorkondes controleren
Op elke oorkonde staat onderaan een link `…/certificate?no=VKLM-FA-2026-0001`. Iedereen kan daarmee controleren of de oorkonde echt is (naam, cursus, datum, examinator). De volledige oorkonde met handtekeningen ziet alleen de student zelf en staff. Executive Staff kan een oorkonde intrekken via `POST /api/admin/certificates/<nummer>/revoke` (vraag hulp als dat nodig is).

### 12.7 Het team-board
Op de website (onder *Operaties*) en in de Lesomgeving staat **Ons academy-team** met Academy Management, Senior Flight Instructors en Flight Instructors, rechtstreeks uit de Discord-rollen. Een groen bolletje betekent: de laatste 14 dagen actief in de academy. Het board ververst elke 10 minuten.

---

*Alleen voor flight simulation. vKLM en de vKLM Flight Academy zijn niet verbonden met KLM Royal Dutch Airlines of de KLM Flight Academy.*

---

## 13. De website: live vluchten, statistieken en airline staff

De homepage laat drie dingen live zien:

- **Live kaart en tabel**: alle vKLM-vluchten die nu in de lucht zijn, met callsign, route, toestel, hoogte, snelheid en voortgang. Klik op een vlucht in de tabel of op de kaart om de route te zien. De kaart ververst elke 30 seconden.
- **Statistieken**: aantal piloten, vluchten (geaccepteerde PIREPs), vlieguren, passagiers, vracht en afstand, zowel totaal als deze maand.
- **Airline staff**: de mensen achter vKLM, per afdeling. Dit vult Executive Staff zelf in.

De links op de site gaan naar jullie eigen vAMSYS-pagina's: **Word piloot** naar `https://vamsys.io/register/klm-virtual`, **Crew login** naar `https://vamsys.io/login/klm-virtual` en **Discord** naar `https://discord.gg/z7mdS7jq3H`.

### Stap 13.1 – Een API-client maken in vAMSYS

1. Log in op vAMSYS en ga naar **Orwell → Settings → API**.
2. Maak een **Operations API**-client (Client Credentials) met de naam *vKLM website*.
3. Kies alleen de scope **ops:read**. Die mag alleen lezen: de website kan dan nooit iets in vAMSYS veranderen.
4. Je ziet het **client ID** en het **client secret** maar één keer. Zet ze meteen in je wachtwoordmanager.

### Stap 13.2 – De geheimen in Cloudflare zetten

Ga in Cloudflare naar je Worker **vklm-website → Settings → Variables and Secrets** en voeg toe:

| Naam | Type | Waarde |
|---|---|---|
| `VAMSYS_CLIENT_ID` | Secret | het client ID uit stap 13.1 |
| `VAMSYS_CLIENT_SECRET` | Secret | het client secret uit stap 13.1 |
| `VAMSYS_WEIGHT_UNIT` | Text | `kg` of `lbs` (hetzelfde als de instelling van jullie airline in vAMSYS) |

Klik op **Deploy**. Controleer daarna in het staff-dashboard onder **Website** dat bij *vAMSYS* een groen vinkje staat.

Zolang de geheimen er niet in staan, toont de homepage de melding dat de kaart binnenkort wordt gekoppeld. Lokaal in demo-modus zie je voorbeeldvluchten.

### Stap 13.2b – De kaartachtergrond (optioneel)

Zonder extra instelling gebruikt de kaart de gewone **OpenStreetMap**-kaart. Die is gratis voor een site als de onze, zolang de bronvermelding zichtbaar blijft (dat doet de site al).

Wil je de lichtere **CARTO Voyager**-kaart (de stijl die beter bij vKLM past)? Vraag dan op `carto.com/basemaps/apikey` een gratis sleutel aan. Dat kan zonder account. Beperk de sleutel in het CARTO-dashboard tot jullie domein `klm-virtual.nl` en zet hem in Cloudflare als variabele **`MAP_TILES_KEY`** (type *Text*, geen geheim: de sleutel is in de browser zichtbaar). Na **Deploy** gebruikt de kaart CARTO.

### Hoe het werkt (en waarom het veilig is)

- Alleen de server praat met vAMSYS. Het client secret komt nooit in de browser of in GitHub.
- vAMSYS staat 100 verzoeken per minuut per airline toe. De server vraagt de live vluchten hooguit elke 30 seconden op en de statistieken elke 10 minuten, hoeveel bezoekers er ook zijn. Bij een storing toont de site de laatst bekende gegevens.
- Alleen publieke gegevens gaan naar de website: callsign, route, toestel, positie en de **publieke naam** die de piloot zelf in vAMSYS kiest. vAMSYS geeft nooit e-mailadressen of contactgegevens door.
- Lekt het secret toch? Klik in vAMSYS op **Reset Secret** (dat maakt ook alle bestaande tokens ongeldig) en zet het nieuwe secret in Cloudflare. Alleen verwijderen of intrekken maakt bestaande tokens niet ongeldig.

### Vliegtuigiconen en logo's op de kaart

- Elk type heeft een eigen icoon. De iconen staan als SVG in `content/aircraft-icons/` (één bestand per ICAO-code, bijvoorbeeld `b738.svg`, neus naar boven, witte vulling met zwarte lijnen). De site kleurt ze zelf blauw.
- Een nieuw type toevoegen: zet het SVG-bestand met de ICAO-code als naam in die map. Bij de volgende deploy wordt het automatisch meegenomen (`scripts/aircraft-icons.js`). Types zonder eigen icoon krijgen het icoon dat er het meest op lijkt.
- Het maatschappijlogo bij een vlucht volgt uit het callsign: KLM → KLM, KLC → KLM Cityhopper, MPH → Martinair, DA40/DA42 → Flight Academy.

### Stap 13.3 – Airline staff invullen (Executive Staff)

De homepage toont de staff in drie kolommen: **Executive Management**, **Management** en **Academy Management**. Flight Instructors en Senior Flight Instructors staan niet op de homepage; die zie je alleen op het team-board in de lesomgeving (automatisch, via hun Discord-rol).

1. Ga naar het staff-dashboard (staff-login onderaan de site) → tab **Website**. Alleen leden met de Discord-rol voor Executive Staff zien deze tab.
2. **Toevoegen:** klik in de juiste kolom op **Persoon toevoegen** en vul naam en functie in (bijvoorbeeld *CEO*, *Head of Training*). Callsign en Discord-ID zijn optioneel. Met een Discord-ID toont de homepage automatisch de Discord-foto (in Discord met rechts op het lid klikken → **Gebruikers-ID kopiëren**; zet daarvoor *Ontwikkelaarsmodus* aan onder *Geavanceerd*).
3. **Aanpassen:** wijzig de velden direct. Met de keuzelijst verplaats je iemand naar een andere kolom, met de pijltjes verander je de volgorde binnen een kolom.
4. **Verbergen:** het oog-icoon haalt iemand van de homepage zonder hem te verwijderen (bijvoorbeeld bij verlof). Nog een keer klikken zet hem terug.
5. **Verwijderen:** het prullenbak-icoon, na bevestiging.
6. Klik op **Opslaan**. Zolang je niet hebt opgeslagen, staat er *Niet-opgeslagen wijzigingen* naast de knop. De homepage is na het opslaan direct bijgewerkt. Elke wijziging staat in het logboek onder **Beheer**.

### Stap 13.4 – Academy uitzetten of de website in onderhoud zetten

In het staff-dashboard → tab **Website** staat bovenaan het blok **Beschikbaarheid van de website** (alleen voor Executive Staff).

- **Academy tijdelijk uitzetten:** wie op *Lesomgeving* klikt, krijgt een venster dat de academy tijdelijk niet beschikbaar is. Wie direct naar `/academy` gaat, ziet dezelfde melding over de hele pagina. Studenten kunnen niets meer openen of insturen, maar hun voortgang blijft bewaard. Oorkondes blijven controleerbaar.
- **Website in onderhoudsmodus:** bezoekers zien alleen een onderhoudspagina met een link naar Discord en een kleine link *Staff login*. Bij het aanzetten vraagt de site om bevestiging.
- Bij allebei kun je een **eigen tekst** invullen (bijvoorbeeld *Om 20:00 zijn we terug*). Laat je het leeg, dan verschijnt een standaardtekst in het Nederlands of Engels.
- **Staff blijft gewoon werken.** Wie is ingelogd met een staff-rol, ziet de site zoals altijd, met onderin een oranje melding dat de modus aanstaat. Het staff-dashboard is altijd bereikbaar, ook tijdens onderhoud, zodat je de modus weer kunt uitzetten.
- Vergeet niet op **Opslaan** te klikken. Elke wijziging staat in het logboek onder **Beheer**.

