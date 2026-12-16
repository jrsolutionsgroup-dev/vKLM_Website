# vKLM Flight Academy – Handleiding

Deze map bevat de complete vKLM-website met de **lesomgeving** (vKLM Flight Academy) en het **staff-backend**. Inloggen gaat met **Discord**: de rollen die iemand in de vKLM Discord-server heeft, bepalen automatisch wat hij of zij mag zien en doen.

Volg de stappen in deze volgorde. Stap 1 en 2 kun je meteen doen, zonder Discord: de site heeft een **demo-modus** waarin je met testaccounts alles kunt uitproberen.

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

---

## 1. Wat zit erin

```
vklm-academy/
├── server.js              De webserver (Node.js): login, rechten, quizzen, examens
├── lib/                   Discord-koppeling, database, cursus-logica, documentenlijst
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
├── data/                  Wordt automatisch aangemaakt: db.json met alle voortgang en resultaten
├── .env.example           Voorbeeld van de instellingen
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

| Discord-rol | In de lesomgeving | In het staff-backend |
|---|---|---|
| **Executive Staff** | Ziet alle cursussen (staff-weergave) | Alles van Academy, plus **Beheer**: instellingen, cursussen aan/uit, Discord-check, beveiligingscheck, logboek, CSV-export, voortgang resetten |
| **Academy** | Ziet alle cursussen (staff-weergave) | Studenten bekijken, leden toevoegen (SE/ME/TR-rol via de bot), type ratings vrijgeven, examens openzetten en sluiten, pogingen inzien, checkride registreren, notities |
| **Single Engine Rating** | VFR, IFR, UPRT + DA40-handboek + syllabus | – |
| **Multi Engine Rating** | Multi Engine Instrument, Night Flying + DA42-handboek + syllabus | – |
| **Type Rating** | Alleen de type ratings die een trainer voor deze student heeft **aangezet**, + de bijbehorende handboeken | – |

Rollen worden bij inloggen gelezen en daarna opnieuw gecontroleerd: voor studenten elke 5 minuten, voor staff **elke minuut**. Wie een rol kwijtraakt in Discord, verliest die toegang dus vanzelf.

Extra regels voor staff (zie hoofdstuk 10):

- Staff moet **twee-factor-authenticatie (2FA)** aan hebben op zijn Discord-account. Zonder 2FA krijgt iemand met een staff-rol een scherm met uitleg en geen toegang tot het backend.
- Een staff-sessie duurt maximaal **12 uur**; daarna opnieuw inloggen.
- De `Academy`- en `Executive Staff`-rol worden **alleen in Discord** gegeven, niet via de website.

---

## 6. Zo werkt de academy

### Voor studenten
1. **Lesomgeving** in de menubalk → **Inloggen met Discord**.
2. Het dashboard toont de cursussen per rating, met voortgang, pre-quiz-score en examenstatus.
3. In een cursus: doorloop de **theoriemodules** (stap voor stap, met kennischecks).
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
- Zet nieuwe vragen **onderaan** de lijst. Vragen hebben een nummer op basis van hun plek; als je vragen tussenvoegt of verwijdert, kloppen oude examendetails niet meer.

**Theorieblokken** in een module (zie de bestaande cursussen als voorbeeld): `intro`, `P` (tekst), `L` (lijst), `T` (tabel), `C` (flip-cards), `K` (kennischeck, eerste antwoord juist), `O` (volgorde-oefening, items in de juiste volgorde), `R` (klik om te tonen), `W`/`N`/`TIP` (waarschuwing, notitie, tip).

Controleer na een wijziging met `npm run check` en herstart de site.

**Let op bij de type ratings:** de inhoud is gebaseerd op de vKLM-handboeken. Er zit nog geen A350-handboek in de bibliotheek: die cursus gebruikt het A330-handboek en de difference-stof uit de syllabus. Voor de A321neo-motoren en de E195-E2 geldt de documentatie van jullie simulatormodellen.

---

## 8. Back-ups

Alle voortgang, resultaten, type-rating-vrijgaven, notities en het logboek staan in **`data/db.json`**. Maak daar regelmatig een kopie van (bijvoorbeeld dagelijks). Terugzetten = het bestand terugkopiëren terwijl de site uit staat.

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

*Alleen voor flight simulation. vKLM en de vKLM Flight Academy zijn niet verbonden met KLM Royal Dutch Airlines of de KLM Flight Academy.*
