# Westgate Las Vegas Resort & Casino — Proposed Digital Experience

> **Independent Commercial Proposal Disclosure:** This repository contains a proposed commercial website solution architected, designed, and engineered by **KERIFEM DIGITAL VENTURES** using strictly verified public listing data for **Westgate Las Vegas Resort & Casino**. It has not yet been commissioned, endorsed, or approved by Westgate Resorts, Ltd.

- **Live Production URL:** [`https://westgate-las-vegas-resort-casino.vercel.app`](https://westgate-las-vegas-resort-casino.vercel.app)
- **Repository:** [`https://github.com/FEMZYKENTLTD/Westgate-Las-Vegas-Resort-Casino`](https://github.com/FEMZYKENTLTD/Westgate-Las-Vegas-Resort-Casino)

---

## 1. Verified Business Identity (Source of Truth)

All copy, policies, room specifications, dining venues, amenities, and links in this application are sourced exclusively from the verified Google Maps listing ([`https://maps.app.goo.gl/M1eaUP1kziGvjjEG9`](https://maps.app.goo.gl/M1eaUP1kziGvjjEG9)) and its directly linked official property pages:

- **Business Name:** Westgate Las Vegas Resort & Casino *(formerly the Las Vegas Hilton)*
- **Category:** 4-Star Resort Hotel & Casino (`4.1 ★` across `30,699` Google reviews)
- **Address:** 3000 Paradise Rd, Las Vegas, NV 89109, United States
- **Plus Code & Coordinates:** `4RPX+64 Las Vegas, Nevada` (`36.1355819, -115.1521936`)
- **24-Hour Telephone:** `(702) 732-5111` (`tel:+17027325111`)
- **Check-In / Check-Out:** `3:00 PM` / `11:00 AM` (Minimum check-in age: `18`)
- **Onsite Transit:** Las Vegas Monorail Station & Vegas Loop Westgate Station (adjacent to the Las Vegas Convention Center, 1 block from the Strip, 3.5 miles from Harry Reid International Airport)

---

## 2. Website Architecture & Pages

1. **`/` — Resort Overview:** Hero marquee showcase, verified rating badge, interactive stay configurator, architectural stats ledger, featured rooms & villas, SuperBook® & live entertainment highlights, culinary icons, and Paradise Road proximity matrix.
2. **`/accommodations` — Rooms, Suites & Sky Villas:** Filterable & sortable showcase of 7 verified tiers (Luxe King Room, Signature Double Double Room, Westgate Wildcard Room, Studio Suite, Family Suite, One-Bedroom Villa, and the 15,400 sq. ft. Verona Sky Villa), side-by-side specification comparison table, verified 3D virtual tour links, and transparent stay policies.
3. **`/casino-entertainment` — Casino, SuperBook® & Live Shows:** 95,000 sq. ft. gaming floor overview, World’s Largest Race & Sports SuperBook®, WOW Casino Rewards, Casino Credit links, and filterable live entertainment lineup (*Manilow: Las Vegas*, *Soul of Motown*, *The Magic of Jen Kramer*, Elvis heritage, IBAR, and *Chuck’s Arcade*).
4. **`/dining` — Culinary Directory:** Searchable and category-filtered directory across 13 restaurants, 6 bars, and 24-hour coffee service (Edge Steakhouse, Benihana, Fresco Italiano, Rikki Tiki Sushi, Silk Road Asian Bistro, Velvet Bar, IBAR, Sid’s Cafe, Viva Coffee & Espresso, and more).
5. **`/amenities` — Spa, Pool, Weddings & Conventions:** Serenity Spa & Salon, outdoor pool deck & cabanas, Chapel of Crystals (`4.8 ★`), 6 tennis courts, pickleball, 10 retail boutiques, 225,000 sq. ft. conference center (36 meeting rooms), frontend-only Group RFP Brief Builder, and ADA accessibility overview.
6. **`/gallery` — Verified Photo Portfolio:** 21 authentic resort photographs with category filters and keyboard-accessible full-screen lightbox viewer.
7. **`/faq` — Verified Guest FAQ:** Searchable, category-filtered accordion strictly using verified property policies and listing details.
8. **`/contact` — Location, Transit & Contact:** Verified telephone and Google Maps directions, one-click clipboard copy helpers, interactive 4-mode arrival guide (Monorail, Vegas Loop, Airport/Driving & EV Charging, LVCC Walk), and frontend Pocket Arrival Card utility.

---

## 3. Technology Stack

- **Framework:** React 19 + TypeScript + React Router v7
- **Build Tooling:** Vite 8 + Oxlint
- **Styling & Motion:** Tailwind CSS v4 + Motion (`motion/react`) + Lucide Icons
- **Architecture:** 100% static frontend — zero backend, database, authentication, or paid API dependencies. All interactive planners operate transparently in the browser and hand off to official verified channels.

---

## 4. Local Installation & Build Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run TypeScript compiler check & Oxlint
npm run typecheck
npm run lint

# 4. Create production bundle in ./dist
npm run build

# 5. Preview production build locally
npm run preview
```

---

## 5. Deployment Configurations Included

- **GitHub Pages (Primary):** `.github/workflows/deploy.yml` builds the application with dynamic `VITE_BASE_PATH` support and generates `dist/404.html` so deep client-side routes resolve seamlessly on refresh.
- **Netlify (Alternative):** `netlify.toml` configures `npm run build`, publishes `dist`, sets SPA `/* -> /index.html (200)` rewrites, and enables immutable image caching.
- **Vercel (Alternative):** `vercel.json` configures SPA rewrites and static asset cache headers.
