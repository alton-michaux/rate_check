@AGENTS.md

# RateCheck — CLAUDE.md

## Project

RateCheck is a consumer-facing credit card comparison tool. Users search a catalog of cards, add up to 4 to a compare tray, and view a side-by-side breakdown of APR, fees, rewards, and eligibility requirements.

## Stack

| Layer | Tool |
|---|---|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Components | shadcn/ui |
| Global state | Zustand (with `persist` middleware — tray survives page refresh) |
| Data fetching | TanStack Query |
| Deployment | Vercel |

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint       # ESLint
```

## Environment variables

No required env vars for the seeded dataset. If you wire up a third-party card API, add:

```
CARD_API_KEY=your_key_here
CARD_API_BASE_URL=https://...
```

These are consumed only in `app/api/cards/route.ts` (server-side), never exposed to the client.

## Key directories

```
app/
  page.tsx              Homepage — search + card catalog
  compare/page.tsx      Side-by-side comparison view
  api/cards/
    route.ts            GET /api/cards?q= — search/filter
    data.ts             Seeded card dataset (replace with live API call when ready)
components/
  CardSearchBar.tsx     Debounced search input
  CardCatalog.tsx       Responsive card grid with loading skeleton
  CardTile.tsx          Single card with "Add to compare" button
  CompareTray.tsx       Sticky bottom bar — queued cards + "Compare now" CTA
  ComparisonTable.tsx   Side-by-side table with best-value highlighting
  QueryProvider.tsx     TanStack Query client wrapper
store/
  compareTray.ts        Zustand store (addCard, removeCard, clearTray, isInTray, isFull)
types/
  card.ts               CreditCard, CardAPR, CardFees, CardRewards, CardEligibility
```

## Conventions

- All client components are marked `"use client"` at the top.
- API routes live under `app/api/` and run server-side only — keep secrets there.
- Card data shape is defined in `types/card.ts`; update there first when adding fields.
- shadcn components live in `components/ui/` — do not edit them directly; re-run `npx shadcn add` to update.
- Tray max is 4 cards — enforced in the Zustand store (`MAX_CARDS = 4`).
