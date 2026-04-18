# RateCheck

A clean, consumer-friendly credit card comparison tool. Search a catalog of popular cards, add up to 4 to a compare tray, and see a side-by-side breakdown of what actually matters: APR, fees, rewards, and eligibility.

## Features

- **Search & browse** — filter cards by name or issuer
- **Compare tray** — add up to 4 cards, persists across page refreshes
- **Side-by-side table** — APR, fees, rewards, and eligibility in one view
- **Best-value highlighting** — lowest fees are visually flagged in green
- **Fully responsive** — works on mobile and desktop

## Tech stack

- [Next.js 14](https://nextjs.org) (App Router)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Zustand](https://zustand-demo.pmnd.rs) — compare tray state
- [TanStack Query](https://tanstack.com/query) — data fetching

## Getting started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

No env vars are required to run locally — the app ships with a seeded card dataset.

To connect a live card data API, add these to `.env.local`:

```
CARD_API_KEY=your_key_here
CARD_API_BASE_URL=https://...
```

Then update `app/api/cards/route.ts` to call the external API instead of the local dataset.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Zero-config Vercel deployment — just connect the repo.
