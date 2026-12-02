# RentReady

A rental pricing decision tool for independent landlords. Paste any listing URL — from Zillow, Redfin, Craigslist, Apartments.com, Trulia, or anywhere else — and get a structured breakdown of whether to retain, raise, lower, or hold your asking rent, backed by cross-referenced public evidence.

**Live:** [rentready-harsha.netlify.app](https://rentready-harsha.netlify.app)

---

## What it does

**Input:** a rental listing URL (or manual property entry)
**Output:** a verified pricing decision — `RETAIN` / `RAISE` / `LOWER` / `HOLD FOR VERIFICATION` — with the supporting evidence, source conflicts, and plain-language reasoning shown side by side.

The app works in three paths:

1. **Paste a URL** — works with Zillow, Redfin, Craigslist, Apartments.com, Trulia, MLS syndications, local rental sites, and most public listing pages. The page is fetched server-side and key details are extracted by Claude AI.
2. **Open a pre-researched case** — seven real cities (New Brunswick NJ, Philadelphia PA, Chicago IL, Miami FL, Seattle WA, Austin TX, Nashville TN) with fully worked evidence and decisions loaded instantly.
3. **Enter manually** — type in the address, rent, bedrooms, and lease dates yourself and run the same analysis pipeline without needing a URL.

---

## Features

### Evidence pipeline
- Extracts structured claims from listing text: asking rent, bedrooms, bathrooms, sqft, lease dates, occupancy, property type
- Cross-references each claim against validated source records (Zillow, Redfin, county parcels, Census, city rent-control documents)
- Flags semantic conflicts — e.g. asking rent vs. Redfin estimate, parcel value vs. MLS listing, rent-rule thresholds across different ordinance years
- Marks each claim `accepted`, `review`, or `rejected` — never overwrites the original snapshot

### Decision engine (pure TypeScript, no LLM)
- Comparable analysis: filters eligible comps by bedroom count, lease timing, and rental basis; requires 5+ for a confident market call
- Gross collection formula: `rent × 12 × (366 − vacantDays) / 366`, plus break-even days calculator
- Legal gate: checks lawful base rent, Certificate of Occupancy, and applicable rent-control ordinance before allowing a final decision
- Output is fully deterministic — AI cannot change a number, a legal status, or the decision gate

### AI layers (Claude via Anthropic API)
- **Stage 1 — Evidence:** reads listing excerpts and returns typed claims with quoted evidence spans and conflict notes
- **Stage 2 — Explain:** turns the computed decision into a plain-language summary that cites specific source IDs
- AI is optional — the snapshot and decision engine work without a key. If AI fails, the last valid result is kept and every open issue stays flagged

### Landlord workspace
- KPI strip: asking rent, gross annual collection, vacancy days, break-even
- Rent + vacancy simulator: instant recalculation, no AI call needed
- Comparable rentals table with per-source citations
- Full conflict log with resolution status and reasoning
- Verification checklist saved to localStorage between sessions
- Notes field per property

---

## Architecture

![RentReady architecture at a glance](public/arch-diagram.png)

The pipeline: public sources → snapshot + normalize → AI evidence extraction → reconciliation (TypeScript) → decision engine (TypeScript) → AI explanation → landlord workspace → outcome.

The Anthropic API is the only external runtime call and only fires when you click "Analyze evidence." The decision engine is authoritative — Stage 2 AI produces explanation text only and falls back to a labeled template if unavailable.

---

## RentReady Screenshots

![Homepage with URL search bar and pre-researched case cards for 7 cities](public/screenshots/01-dashboard.png)
*Homepage — paste any listing URL or open one of seven pre-researched cases instantly.*

![Workspace overview showing KPI strip, HOLD FOR VERIFICATION decision, comparable properties, and verification checklist](public/screenshots/02-workspace-overview.png)
*Workspace overview — asking rent, gross collection, vacancy days, and the final pricing decision side by side with the verification checklist.*

![Evidence & Sources tab showing the conflict log table and source registry](public/screenshots/03-evidence-sources.png)
*Evidence & Sources — every claim cross-referenced against public records with conflict status and resolution notes.*

![Comparable Rentals tab with filtered comps table showing inclusion and exclusion reasoning per property](public/screenshots/04-comparable-rentals.png)
*Comparable Rentals — eligible comps filtered by bedroom count, lease timing, and rental basis, each with an explicit include/exclude reason.*

![Rent and vacancy simulator with inputs and AI plain-language explanation below](public/screenshots/05-simulator-explanation.png)
*Rent/vacancy simulator and AI explanation — instant recalculation with a plain-language summary that cites specific source IDs.*

![Source Zillow listing page for 183 Hamilton Street, New Brunswick NJ showing $5,665/mo asking rent](public/screenshots/06-zillow-listing.png)
*Source listing — the Zillow page used as input for the 183 Hamilton St case.*

---

## Quickstart

```bash
npm install
npm run dev
# Open http://localhost:3000
```

For AI extraction and analysis, copy `.env.example` to `.env.local` and add your Anthropic API key:

```bash
cp .env.example .env.local
# ANTHROPIC_API_KEY=sk-ant-...
```

Without the key the app still loads all pre-researched cases and runs the full decision engine — only the URL extraction and explanation steps are skipped, and both are labeled clearly on screen.

---

## Stack

- **Framework:** Next.js 16, React, TypeScript (strict)
- **Styling:** CSS Modules
- **Animations:** Framer Motion
- **Validation:** Zod
- **AI:** Anthropic SDK (Claude)
- **Tests:** Vitest — 84 passing
- **Storage:** JSON snapshots in git, localStorage for workspace state

No database, auth, scraper, or agent framework.

---

## References

- [Anthropic Claude API](https://docs.anthropic.com/en/api/getting-started) — the model powering evidence extraction and plain-language explanation
- [New Brunswick Rent Leveling Board](https://www.newbrunswicknj.gov/departments/rent-leveling-board) — the rent-control ordinance applied in the default case
- [Redfin — How estimates work](https://www.redfin.com/resources/how-redfin-estimates-home-values) — one of the public sources cross-referenced for asking rent
- [Next.js App Router](https://nextjs.org/docs/app) — the routing and API route model used throughout
- [Zod schema validation](https://zod.dev) — how every source record and AI claim is typed and validated at load time
