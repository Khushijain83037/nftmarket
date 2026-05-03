# NFTme — NFT Marketplace

A pixel-accurate recreation of the NFTme Figma design, built with **Next.js 15 + TypeScript + Tailwind CSS**.

## Live Preview
> Deploy to Vercel: `vercel --prod` (see setup below)

## Pages
- `/` — Landing page (Hero, Featured Artwork, Trending NFTs, Popular Artists, CTA)
- `/about` — About page with team & mission
- `/features` — Platform features showcase
- `/pricing` — Pricing plans with FAQ

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev
# → http://localhost:3000

# 3. Build for production
npm run build
npm start
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Or connect GitHub repo to [vercel.com](https://vercel.com) for automatic deploys.

## Tech Stack
- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **next/image** for optimized images

## Design Notes
- Dark theme: `#080811` base background
- Purple accent: `#7c3aed`
- Typography: Inter (Google Fonts)
- Responsive: Desktop → Tablet → Mobile with CSS media queries
- Removed: Store, Games, Connect Wallet nav items per task requirements
