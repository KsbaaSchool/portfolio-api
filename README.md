# portfolio api

> Deze api heb ik zelf gebouwd. Claude heeft me geholpen met uitleg en voorbeelden en met het duidelijker maken van deze readme.

De backend van mijn portfoliosite, gemaakt met ASP.NET Core (.NET 10), EF Core, Identity en SQL Server. Iedereen kan projecten en blogposts bekijken. Alleen een Editor of Admin kan ze aanmaken, wijzigen en verwijderen.

Online: https://portfolio-web.lemonsand-529004ab.francecentral.azurecontainerapps.io

## Starten met Docker (aanrader)

Hiermee draaien frontend, api en database samen in drie containers. Je hebt alleen **Docker Desktop** nodig.

| service | wat                                             | adres                        |
| ------- | ----------------------------------------------- | ---------------------------- |
| `web`   | nginx met de React-build, stuurt `/api` door    | http://127.0.0.1:8080        |
| `api`   | ASP.NET Core api                                | alleen binnen Docker (`api:8080`) |
| `db`    | SQL Server 2022, data in volume `portfolio-data`| `127.0.0.1,14330` vanaf je pc |

### 1. Configuratie invullen

Kopieer `.env.example` naar `.env` en vul een eigen SQL-wachtwoord in. `.env` staat in `.gitignore`, dus je wachtwoord komt nooit in git.

```powershell
Copy-Item .env.example .env
```

### 2. Starten

In de bovenste map (waar `compose.yaml` staat):

```bash
docker compose up -d --build
docker compose ps
```

Je moet drie services zien met status `Up`.

### 3. Migraties toepassen (eenmalig)

De database in de container is de eerste keer leeg. Voer de migraties uit vanaf je pc. Gebruik `127.0.0.1` en niet `localhost`, anders probeert Windows het via IPv6 en krijg je een timeout.

```bash
dotnet restore
dotnet ef database update --project EersteWebNetApplicatie --connection "Server=127.0.0.1,14330;Database=PortfolioDb;User Id=sa;Password=JOUW_WACHTWOORD_UIT_ENV;TrustServerCertificate=True"
```

Open daarna http://127.0.0.1:8080.

### Stoppen en data bewaren

```bash
docker compose down      # containers weg, data blijft in het volume
docker compose up -d     # alles staat er weer
docker compose down -v   # LET OP: -v gooit ook het volume en dus al je data weg
```

### Testrollen

Registreer een account via de site (die is Gast) en maak er een Editor of Admin van met de SQL-query bij [Gebruikers en rollen](#gebruikers-en-rollen). In de Docker-database kan dat zo:

```bash
docker compose exec db /opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P "JOUW_WACHTWOORD_UIT_ENV" -C -d PortfolioDb -Q "INSERT INTO AspNetUserRoles (UserId, RoleId) SELECT u.Id, r.Id FROM AspNetUsers u, AspNetRoles r WHERE u.UserName = 'user@example.com' AND r.Name = 'Admin'"
```

Log daarna opnieuw in.

## Online: GitHub Actions en Azure

### Wat er draait

| onderdeel                     | Azure-dienst                          |
| ----------------------------- | ------------------------------------- |
| images `portfolio-api` en `portfolio-web` | Azure Container Registry `portfolioacr20702` |
| `portfolio-web` (nginx + React) | Azure Container App, HTTPS-ingress  |
| `portfolio-api`               | Azure Container App, HTTPS-ingress    |
| database `PortfolioDb`        | Azure SQL Database (beheerd)          |

De connection string staat als secret `db-connection` in de Container App van de api, niet in de repo. Web vindt de api via de omgevingsvariabele `API_ORIGIN`.

### Opnieuw publiceren

Push naar `main` (of start de workflow handmatig bij **Actions → Portfolio CI en CD → Run workflow**). De workflow `.github/workflows/ci-cd.yml` doet dan:

1. **verify**: de xUnit-tests tegen een SQL Server-container en `npm run build`. Faalt er iets, dan stopt alles hier en wordt er niks gepubliceerd.
2. **publish**: bouwt de twee images en pusht ze naar de registry, met de commit-SHA als tag.
3. **deploy**: zet de nieuwe images in de twee Container Apps. De URL staat daarna in de Summary van de run.

Het testproject zit in geen van de images.

De workflow logt in bij Azure met OIDC (een managed identity met federated credential), dus er staat geen wachtwoord in GitHub. De waarden staan als variables in de GitHub-environment `azure`: `AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, `AZURE_SUBSCRIPTION_ID`, `RESOURCE_GROUP`, `ACR_NAME`, `ACR_LOGIN_SERVER`, `API_APP` en `WEB_APP`.

### Database op Azure inrichten

De workflow voert geen migraties uit. Dat doe je handmatig vanaf je pc, eenmalig en na elke nieuwe migratie:

1. Azure Portal → SQL server → **Networking** → **Add your client IPv4 address** → Save. Zet daar ook **Allow Azure services** aan, anders kan de api niet bij de database.
2. Voer de migraties uit (enkele aanhalingstekens in PowerShell, dan blijft het wachtwoord heel):

```powershell
dotnet ef database update --project EersteWebNetApplicatie --connection 'Server=tcp:portfolio-sql-20702.database.windows.net,1433;Initial Catalog=PortfolioDb;User ID=portfolioadmin;Password=JOUW_SQL_WACHTWOORD;Encrypt=True;TrustServerCertificate=False;Connection Timeout=60;'
```

De Azure-database begint leeg. De rollen maakt de api zelf aan bij het opstarten. Een Admin maak je met dezelfde query als bij [Gebruikers en rollen](#gebruikers-en-rollen), via **Query editor** van de database in de Azure Portal.

## Lokaal zonder Docker

### wat je nodig hebt

- .NET 10 SDK
- SQL Server op localhost
- de tool voor migraties, die installeer je een keer met:

```bash
dotnet tool install --global dotnet-ef
```

De packages haalt `dotnet run` zelf op. De connection string staat in `appsettings.json`, daar staat geen wachtwoord in omdat je inlogt met je Windows account.

### Starten

Let op dat je in de goede map zit. Je moet twee keer de projectnaam zien, dus `EersteWebNetApplicatie\EersteWebNetApplicatie`. Zie je hem maar een keer, doe dan eerst:

```bash
cd EersteWebNetApplicatie
```

Dan de database maken of bijwerken:

```bash
dotnet ef database update
```

En de api starten:

```bash
dotnet run
```

## Swagger gebruiken

Swagger is de pagina waarop je de api kan testen. Die staat op http://localhost:5029/swagger. Start je met het https profiel in Visual Studio, dan is het https://localhost:7241/swagger.

Zo stuur je een request:

1. Klik op een route, bijvoorbeeld `POST /api/Account/register`.
2. Klik op **Try it out**.
3. Vul de JSON in.
4. Klik op **Execute**. Onder **Server response** zie je het antwoord van de api.

Log je in via `POST /api/Account/login`, dan bewaart je browser een cookie en stuurt die daarna zelf mee. Je blijft dus ingelogd voor de volgende requests.

## Migraties

Een migratie is een script dat de tabellen in je database maakt of aanpast. De scripts staan in de map `Migrations`. `dotnet ef database update` voert alle scripts uit die nog niet zijn uitgevoerd, dat noem je een migratie toepassen. Op een nieuwe pc maakt dit de hele database `PortfolioDb` aan, dus ook de Identity tabellen zoals `AspNetUsers` en `AspNetRoles`.

Verander je een model, dan maak je eerst een nieuwe migratie en voer je die daarna uit:

```bash
dotnet ef migrations add NaamVanDeWijziging
```

```bash
dotnet ef database update
```

Ik gebruik migraties en geen EnsureCreated, omdat ik dan later een veld kan toevoegen zonder de hele database weg te gooien.

## Gebruikers en rollen

De rollen Gast, Editor en Admin worden bij het opstarten aangemaakt als ze nog niet bestaan.

Een gewone gebruiker maak je in Swagger met `POST /api/Account/register`. Die krijgt altijd de rol Gast, via de api kan je jezelf dus geen Editor of Admin maken.

Wil je iemand Editor of Admin maken, open dan SQL Server en voer deze query uit. Verander de email en de rol:

```sql
USE PortfolioDb;

INSERT INTO AspNetUserRoles (UserId, RoleId)
SELECT u.Id, r.Id
FROM AspNetUsers u, AspNetRoles r
WHERE u.UserName = 'user@example.com' AND r.Name = 'Editor';
```

Weet je de email niet meer, dan zoek je op een stukje ervan. Zo hoef je niet door alle users heen te kijken:

```sql
SELECT Id, UserName FROM AspNetUsers WHERE UserName LIKE '%stukje%';
```

De namen van de rollen zie je met:

```sql
SELECT Name FROM AspNetRoles;
```

Log daarna opnieuw in, want je rollen staan in je cookie en die verandert niet vanzelf.

## Endpoints

| methode | route                       | wie mag dit     |
| ------- | --------------------------- | --------------- |
| POST    | `/api/Account/register`     | iedereen        |
| POST    | `/api/Account/login`        | iedereen        |
| POST    | `/api/Account/signout`      | ingelogd        |
| GET     | `/api/Account/check_Account`| ingelogd        |
| GET     | `/api/Projects`             | iedereen        |
| GET     | `/api/Projects/{id}`        | iedereen        |
| POST    | `/api/Projects`             | Editor of Admin |
| PUT     | `/api/Projects/{id}`        | Editor of Admin |
| DELETE  | `/api/Projects/{id}`        | Editor of Admin |
| GET     | `/api/BlogPost`             | iedereen        |
| GET     | `/api/BlogPost/{id}`        | iedereen        |
| POST    | `/api/BlogPost`             | Editor of Admin |
| PUT     | `/api/BlogPost/{id}`        | Editor of Admin |
| DELETE  | `/api/BlogPost/{id}`        | Editor of Admin |

Alle routes beginnen met `/api`, zodat de Vite proxy en later nginx precies weten welke requests naar de api moeten.

Niet ingelogd geeft 401. Wel ingelogd maar zonder de goede rol geeft 403.

## Tests draaien

De tests staan in het project `EersteWebNetApplicatie.Tests`. Ze sturen echte HTTP requests naar de api, net als Swagger. Ze testen alle routes uit de tabel hierboven:

- zonder login, als Gast, als Editor en als Admin
- met ongeldige invoer en met een id dat niet bestaat
- of de response de goede statuscode en data heeft
- of een POST, PUT of DELETE echt iets in de database verandert

De tests gebruiken een aparte database, `PortfolioDb_Test`, zodat je echte data niet wordt aangeraakt. Welke database dat is staat in `appsettings.Testing.json`.

Maak die database een keer aan. Dit voert de migraties uit op de testdatabase, net als `dotnet ef database update`, maar dan op `PortfolioDb_Test` in plaats van op `PortfolioDb`. Doe dit in de map `EersteWebNetApplicatie\EersteWebNetApplicatie`:

```bash
dotnet ef database update --connection "Server=localhost;Database=PortfolioDb_Test;Trusted_Connection=True;TrustServerCertificate=True"
```

Na een nieuwe migratie doe je dit opnieuw.

Draai daarna de tests vanuit de bovenste map, waar het `.slnx` bestand staat:

```bash
dotnet test
```

De rollen maakt de api zelf aan als de tests hem starten.

## Hoe het in elkaar zit

Een request gaat zo door de api: controller → service → `PortfolioDbContext` → SQL Server.

| onderdeel            | wat doet het                                                               |
| -------------------- | -------------------------------------------------------------------------- |
| `Controllers`        | de routes en statuscodes, `AccountController` doet registreren en inloggen |
| `Services`           | de logica en de database, weet niks van HTTP                               |
| `Models`             | `Project` en `Blogpost`, mijn tabellen                                     |
| `DTOs`               | wat de api binnenkrijgt en terugstuurt                                     |
| `PortfolioDbContext` | de verbinding met de database, ook voor de Identity tabellen               |

## Frontend (React)

De React app staat in de map `frontend`. Hij is gemaakt met Vite en praat alleen met mijn eigen api, er staat geen JSON bestand met data in.

### Starten

Start eerst de api (zie hierboven), die draait op http://localhost:5029. Open daarna een tweede terminal:

```bash
cd frontend
npm install
npm run dev
```

`npm install` hoef je maar een keer te doen. Open daarna http://localhost:5173.

### Hoe frontend, api en database samenwerken

```
browser (React, localhost:5173)
   │  fetch("/api/Projects")
   ▼
Vite dev server ── proxy ──► ASP.NET Core api (localhost:5029)
                                │  UseAuthentication leest de cookie → User
                                │  [Authorize(Roles = "Editor,Admin")] checkt de rol
                                ▼
                             service → PortfolioDbContext (EF Core) → SQL Server
```

- React roept nooit zelf `localhost:5029` aan. Alle fetches gaan naar `/api/...` op dezelfde origin, en de proxy in `vite.config.js` stuurt ze door naar de api. Zo heb je geen CORS nodig en stuurt de browser de cookie gewoon mee.
- Alle fetches staan in `src/api` (`account.js`, `projects.js`, `blogpost.js`). Componenten roepen alleen die functies aan.
- Na het inloggen zet de api een Identity cookie. Bij het opstarten en na een F5 vraagt `App.jsx` via `GET /api/Account/check_Account` wie er ingelogd is en welke rollen die heeft. Dat staat in een context, zodat elke pagina het kan gebruiken.
- Er staat geen wachtwoord, token of sleutel in de frontend of in localStorage. De cookie is HttpOnly, dus JavaScript kan hem niet lezen.
- De knoppen voor beheer laten zien wat je mag, maar de echte controle doet de api. Niet ingelogd geeft 401, ingelogd als Gast geeft 403.

### Mappen

| map              | wat staat erin                                         |
| ---------------- | ------------------------------------------------------ |
| `src/api`        | alle fetch functies                                    |
| `src/paginas`    | de pagina's per onderdeel: account, projects, blogposts |
| `src/componenten`| herbruikbare stukken zoals de zoekbalk                 |
| `src/context`    | de context met de ingelogde gebruiker                  |
| `src/Layouts`    | de layout met navigatie                                |

### Testrollen

Maak via de site of Swagger een account. Die is Gast. Maak er met de SQL query bij [Gebruikers en rollen](#gebruikers-en-rollen) een Editor en een Admin van, en log daarna opnieuw in.

## Cookies en CSRF

Lokaal (Vite-proxy) en online (nginx) staan frontend en api op één origin. Dit staat nu zo ingesteld:

- De auth-cookie en de antiforgery-cookie (`Portfolio.Antiforgery`) zijn HttpOnly, SameSite=Lax en buiten Development altijd Secure.
- Elke POST, PUT en DELETE heeft een antiforgery token nodig. React haalt het op via `GET /api/security/csrf` (`src/api/csrf.js`) en stuurt het mee in de header `X-CSRF-TOKEN`. Zonder token geeft de api 400.

Waarom dit nodig was:

- **Secure:** de cookie mag alleen over https. Lokaal draai ik op http, online moet het https zijn.
- **HttpOnly:** staat standaard aan bij Identity, laten zo.
- **SameSite:** zolang frontend en api op hetzelfde domein staan (bijvoorbeeld nginx die `/api` doorstuurt) kan dit `Lax` of `Strict` blijven. Staan ze op verschillende domeinen, dan heb je `SameSite=None` met `Secure` nodig, en dan wordt CSRF belangrijker.
- **401 en 403 in plaats van redirect:** Identity stuurt standaard een redirect naar een loginpagina. Voor een api wil je met `ConfigureApplicationCookie` instellen dat hij gewoon 401 of 403 teruggeeft.
- **CSRF:** omdat de browser de cookie automatisch meestuurt, kan een andere site proberen een POST namens jou te doen. Dat los je op met een antiforgery token dat React meestuurt in een header (bijvoorbeeld `X-CSRF-TOKEN`) en dat de api controleert.

## Uitvoer van de build en de tests

`npm run build` in `frontend`:

```
✓ 115 modules transformed.
dist/index.html                   0.47 kB │ gzip:   0.30 kB
dist/assets/index-DvCbDl2P.css    4.51 kB │ gzip:   1.57 kB
dist/assets/index-D6xH8FLz.js   332.66 kB │ gzip: 102.85 kB
✓ built in 257ms
```

`dotnet test` in de bovenste map:

```
Passed!  - Failed:     0, Passed:    45, Skipped:     0, Total:    45, Duration: 6 s - EersteWebNetApplicatie.Tests.dll (net10.0)
```

## Mijn keuzes

**Controllers en geen Minimal API:** Daar zijn we in les 5 mee begonnen en zo begrijp ik het het beste. Alles van projecten staat bij elkaar in `ProjectsController` en alles van blogposts in `BlogPostController`.

**Lagen:** Gaat er iets mis met een statuscode dan kijk ik in de controller, gaat er iets mis met de data dan kijk ik in de service. Voor twee onderdelen is dit genoeg.

**Geen repository en geen interfaces:** Toen ik begon wist ik nog niet wat een repository was. Ik snap nu wat het voordeel is, maar voor deze opdracht vind ik het onnodig om het nog toe te voegen. Hetzelfde geldt voor interfaces, omdat mijn tests via HTTP gaan.

**DTO's:** De api stuurt nooit direct een model terug. Voeg ik later een veld toe dat niemand mag zien, dan gaat dat zo niet per ongeluk mee naar buiten. De request heeft geen ID omdat de database die maakt, de response wel.

**Dependency injection:** De services en de DbContext staan in `Program.cs`. Ik krijg ze via de constructor en maak ze nergens zelf aan met `new`.

**Cookies:** Na het inloggen krijg je een cookie en die stuurt de browser daarna zelf mee. Zo weet de api bij elk request wie je bent. Identity, het loginsysteem van ASP.NET Core, slaat wachtwoorden gehasht op.

**AI:** Ik heb Claude gebruikt om deze readme op te zetten, voor uitleg en voor de CSS van de frontend. De code van de api en de React app heb ik zelf geschreven.
