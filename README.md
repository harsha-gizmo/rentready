# RentReady

A rental pricing decision tool for independent landlords. Paste any listing URL from Zillow, Redfin, Craigslist, Apartments.com, Trulia, or anywhere else and get a structured breakdown of whether to retain, raise, lower, or hold your asking rent, backed by cross-referenced public evidence.

**Live:** [rentready-harsha-1281.netlify.app](https://rentready-harsha-1281.netlify.app)

---

## How it works

You give the app a rental listing in one of three ways:

1. **Paste a URL** — works with Zillow, Redfin, Craigslist, Apartments.com, Trulia, MLS syndications, local rental sites, and most public listing pages. The page is fetched server-side and key details are extracted by Claude AI.
2. **Open a pre-researched case** — seven real cities (New Brunswick NJ, Philadelphia PA, Chicago IL, Miami FL, Seattle WA, Austin TX, Nashville TN) with fully worked evidence and decisions loaded instantly.
3. **Enter manually** — type in the address, rent, bedrooms, and lease dates yourself and run the same analysis pipeline without needing a URL.

You get back one of four decisions: **RETAIN / RAISE / LOWER / HOLD FOR VERIFICATION**, with the supporting evidence, source conflicts, and plain-language reasoning shown side by side.

---

## Features

- **Paste any listing URL and get instant results** — works with Zillow, Redfin, Craigslist, Apartments.com, Trulia, and most public rental pages
- **AI reads the listing and extracts the key details** — asking rent, bedrooms, bathrooms, sqft, lease dates, and property type are pulled out automatically
- **Every detail is checked against public data** — cross-referenced against Zillow estimates, Redfin data, county parcel records, Census data, and city rent-control documents
- **Conflicts are flagged automatically** — if the listing rent does not match Redfin's estimate or the parcel value does not match the MLS, you see it
- **Each claim gets a clear status** — accepted, needs review, or rejected, so you know exactly what is confirmed and what still needs checking
- **Comparable rental analysis built in** — nearby rentals with matching bedrooms and lease timing are pulled and ranked automatically
- **At least 5 comps required before a confident decision is made** — the app tells you when there is not enough data rather than guessing
- **Gross annual collection is calculated accurately** — uses actual vacancy days rather than a simple 12-month estimate
- **Break-even calculator included** — shows you how many days of vacancy cost you a full month of rent
- **Rent-control rules are checked automatically** — the app verifies lawful base rent, Certificate of Occupancy status, and applicable ordinances before giving a final decision
- **Rent and vacancy simulator** — tweak the rent or vacancy days and see the impact on your numbers instantly, no AI call needed
- **Verification checklist saves between sessions** — your open items and notes are stored in the browser so nothing is lost on refresh
- **Works without an API key** — all 7 pre-researched cases and the full decision engine run without any AI key configured
- **7 real pre-researched cases included** — New Brunswick NJ, Philadelphia PA, Chicago IL, Miami FL, Seattle WA, Austin TX, and Nashville TN, each with fully worked evidence and a final decision
- **AI explanation is optional and falls back gracefully** — if the AI step fails, the deterministic decision and all evidence still display normally with a clear label

---

## Architecture

![RentReady architecture at a glance](public/arch-diagram.png)

The pipeline: public sources, snapshot and normalize, AI evidence extraction, reconciliation in TypeScript, decision engine in TypeScript, AI explanation, landlord workspace, outcome.

The Anthropic API is the only external runtime call and only fires when you click "Analyze evidence." The decision engine is authoritative. The AI explanation step produces summary text only and falls back to a labeled template if unavailable.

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

Without the key the app still loads all pre-researched cases and runs the full decision engine. Only the URL extraction and explanation steps are skipped, and both are labeled clearly on screen.

---

## Stack

- **Framework:** Next.js 16, React, TypeScript (strict)
- **Styling:** CSS Modules
- **Animations:** Framer Motion
- **Validation:** Zod
- **AI:** Anthropic SDK (Claude)
- **Tests:** Vitest, 84 passing
- **Storage:** JSON snapshots in git, localStorage for workspace state

No database, auth, scraper, or agent framework.

---

## References

- [Anthropic Claude API](https://docs.anthropic.com/en/api/getting-started) — the model powering evidence extraction and plain-language explanation
- [New Brunswick Rent Leveling Board](https://www.newbrunswicknj.gov/departments/rent-leveling-board) — the rent-control ordinance applied in the default case
- [Redfin — How estimates work](https://www.redfin.com/resources/how-redfin-estimates-home-values) — one of the public sources cross-referenced for asking rent
- [Next.js App Router](https://nextjs.org/docs/app) — the routing and API route model used throughout
- [Zod schema validation](https://zod.dev) — how every source record and AI claim is typed and validated at load time
