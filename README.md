# Nabeh | AI Consulting Unit: Feasibility Study Website

An English, management-ready website that presents the high-level feasibility study and business case for Nabeh's AI Consulting Unit (Saudi Arabia, 2027–2030).

Every number in the study is stored in a local SQLite database and can be edited on the **Settings** page. Derived values (TAM, SAM, SOM, P&L, hiring plan, break-even, payback, funnel and every chart) are recalculated from those inputs on every page load, so the numbers on all pages always agree.

## Pages

| # | Page | What management sees |
|---|------|----------------------|
| 0 | Nabeh AI Consulting (home) | The three consulting services (hover for scope), Saudi target entities, high-purchasing-power core, existing customers |
| 1 | Executive summary | Verdict, headline KPIs, revenue vs cost chart, market layers, why now / what must be true / main risks |
| 2 | Market opportunity | Bottom-up TAM by segment, SAM, SOM, account counts, market drivers with sources |
| 3 | Services & pricing | Six service lines, indicative fee ranges, mix, engagements per year |
| 4 | Go-to-market & competition | Funnel from the 227 existing customers, proposals needed per year, competitor positioning |
| 5 | Team & hiring plan | Initial team (study), capacity vs revenue targets, yearly hiring plan |
| 6 | Financials & scenarios | Operating P&L, cost build-up, launch-year break-even, cumulative cash, three scenarios |
| 7 | Risks, KPIs & gates | Risk heat map and register, KPI targets for four six-month decision gates |
| 8 | Recommendation | Decision requested, budget asks, first 90 days, conditions and stop triggers |
| 9 | Assumptions & sources | Every model input labelled Study or Planning, caveats, source links |
| 10 | Entities in Saudi Arabia | Directory of 92 named Saudi target entities with search and sector/priority filters, plus the references behind the market totals |
| ⚙ | Settings | Password-protected editor for every number (and text) in the model |

Scenario tabs (Conservative / Base / Optimistic) at the top of most pages switch the whole page.

## Run it on your computer (Windows, macOS or Linux)

You need **Node.js 22.13 or newer** (Node 24 LTS recommended) and **Git**.

1. Install Node.js LTS from <https://nodejs.org> and Git from <https://git-scm.com> if you don't have them. Check with `node -v` (it should print v22.13 or higher).
2. Open a terminal (on Windows: PowerShell) and run:

   ```powershell
   git clone https://github.com/ahabashi81/AI-Consultant.git
   cd AI-Consultant
   copy .env.example .env      # macOS/Linux: cp .env.example .env
   npm install
   npm run build
   npm start
   ```

3. Open <http://localhost:3027> in your browser.

   The site uses port **3027** (set in `package.json`). To use another port for one run: `npx next start -p 4000`.

The database file `data/nabeh.db` is created automatically on first start and filled with the study values. For day-to-day editing of the code you can use `npm run dev` instead of `npm run build` + `npm start`.

To stop the site, press `Ctrl + C` in the terminal. To start it again later: `cd AI-Consultant` then `npm start`.

### Run with Docker (alternative)

If you have Docker Desktop installed, you don't need Node.js:

```powershell
cd C:\dev\AI-Consultant
docker compose up -d --build
```

Then open <http://localhost:3027>. Useful commands:

| Task | Command |
|------|---------|
| Stop the site | `docker compose down` |
| Start it again | `docker compose up -d` |
| Rebuild after `git pull` | `docker compose up -d --build` |
| View logs | `docker compose logs -f` |
| Back up the database | `docker compose cp web:/app/data/nabeh.db ./nabeh-backup.db` |
| Wipe all edits (fresh study defaults) | `docker compose down -v` then `docker compose up -d` |

Your edits are kept in the Docker volume `nabeh-data`, so they survive restarts and rebuilds. Set the Settings password with a `.env` file next to `docker-compose.yml` (`SETTINGS_PASSWORD="..."`); the default is `nabeh2027`. To use a different port, change the left side of `"3027:3027"` in `docker-compose.yml`.

### Docker development mode (no rebuilds)

`docker-compose.yml` builds a fixed image, so code changes need `docker compose up -d --build`. While pages are still being added, use development mode instead: the container reads the code straight from this folder and reloads automatically.

```powershell
docker compose down                                  # stop the production container (same port)
docker compose -f docker-compose.dev.yml up -d       # start dev mode once
```

Open <http://localhost:3027>. After any code change (for example a `git pull`), just refresh the browser. The first start takes a minute or two while packages install. Dev mode uses the same `nabeh-data` volume, so your Settings edits carry over. Stop it with `docker compose -f docker-compose.dev.yml down`.

### Settings password

The Settings page asks for the password in `.env`:

```
SETTINGS_PASSWORD="nabeh2027"
```

Change it in `.env` and restart the site.

### Data, backup and reset

- All edits are saved in `data/nabeh.db` (not committed to Git). Copy this file to back up your numbers.
- **Settings → Reset** restores every value to the study defaults. From the terminal: `npm run db:reset` (with the site stopped).
- Default values live in `db/defaults.mjs`. Each one is labelled `study` (taken from the feasibility document) or `planning` (assumption added to complete the business case).

## How the model works

All calculations are in `src/lib/model.ts` (pure functions, unit-tested in `tests/model.test.ts`; run `npm test`).

- **TAM** = Σ selected accounts × annual consulting spend per account (per segment).
- **SAM** = serviceable accounts × blended spend per account. **SOM** = SOM % × SAM.
- **Revenue** per year = study revenue target × scenario revenue factor.
- **Capacity** per delivery FTE = working days × utilization × day rate. Current delivery FTE = Σ role FTE × billable share.
- **Hiring plan**: when the delivery FTE needed (after the subcontracted share) exceeds the current team by more than the tolerance, consultants are added; one manager/BD/PMO role is added per *N* consultants. Headcount never falls in later years.
- **Costs**: core team (study salaries + midpoint overhead, escalated yearly), added hires, subcontracting, other opex (study midpoint), variable costs, corporate allocation, one-time setup (study midpoint) in year one.
- **Break-even revenue** = fixed costs ÷ (1 − variable cost ratio). The launch-year chart also shows the step-up in cost as hires are added.
- **Cash** = operating profit − increase in receivables (revenue × DSO ÷ 365). **Peak funding** = lowest cumulative cash. **Payback** = the year cumulative cash turns positive.
- **Funnel**: existing customers × qualified % × opportunity % × proposal % × win rate, compared with the engagements needed in the launch year.

Market-driver text and source links (researched December 2026) are in `src/lib/content.ts`.

## Tech

Next.js 16 (App Router, server components and server actions), React 19, Recharts, and Node's built-in `node:sqlite` (no database server or native modules to install). Brand colours come from the Nabeh logo (`#382E68`, sparkle `#6A85FF` → `#8A72FB`) and background (`#F3F2FA`). Chart colours are a validated, colour-blind-safe categorical palette.

Printing: every page has print styles (sidebar and tabs hidden), so **Ctrl + P → Save as PDF** gives a clean handout.
