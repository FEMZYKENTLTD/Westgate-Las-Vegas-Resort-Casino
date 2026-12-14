# Westgate Las Vegas Resort & Casino - Proposed Digital Experience

> **Independent Commercial Proposal Disclosure:** This repository contains a proposed commercial website solution architected, designed, and engineered by **KERIFEM DIGITAL VENTURES** using strictly verified public listing data for **Westgate Las Vegas Resort & Casino**. It has not yet been commissioned, endorsed, or approved by Westgate Resorts, Ltd.

- **Live Production URL:** [`https://westgate-las-vegas-resort-casino.vercel.app`](https://westgate-las-vegas-resort-casino.vercel.app)
- **Repository:** [`https://github.com/FEMZYKENTLTD/Westgate-Las-Vegas-Resort-Casino`](https://github.com/FEMZYKENTLTD/Westgate-Las-Vegas-Resort-Casino)

---

## 1. Verified Business Identity (Source of Truth)

All copy, policies, room specifications, dining venues, amenities, and links in this application are sourced exclusively from the verified Google Maps listing ([`https://maps.app.goo.gl/M1eaUP1kziGvjjEG9`](https://maps.app.goo.gl/M1eaUP1kziGvjjEG9)) and its directly linked official property pages:

- **Business Name:** Westgate Las Vegas Resort & Casino *(formerly the Las Vegas Hilton)*
- **Category:** 4-Star Resort Hotel & Casino (`4.1 ★` across `30,699` Google reviews · `4.2 / 5` across `11,237` Tripadvisor reviews)
- **Address:** 3000 Paradise Rd, Las Vegas, NV 89109, United States
- **Plus Code & Coordinates:** `4RPX+64 Las Vegas, Nevada` (`36.1355819, -115.1521936`)
- **24-Hour Telephone:** `(702) 732-5111` (`tel:+17027325111`)
- **Check-In / Check-Out:** `3:00 PM` / `11:00 AM` (Minimum check-in age: `18`)
- **Onsite Transit:** Las Vegas Monorail Station & Vegas Loop Westgate Station (adjacent to the Las Vegas Convention Center, 1 block from the Strip, 3.5 miles from Harry Reid International Airport)

---

## 2. Website Architecture & Bespoke Interactive Layers

1. **`/` - Resort Overview:** Architectural split hero with solid `#111318` dark-on-white typography, 100% unobstructed golden marquee & Monorail showcase, interactive 4-photo Home thumbnail strip, grounded stay configurator, property facts bar, featured rooms & villas with **Suite Dossier Modal**, SuperBook® & illustrated live entertainment highlights, culinary icons, verified cross-platform guest rating ledger, and 1-click Paradise Road proximity routing matrix.
2. **`/accommodations` - Rooms, Suites & Sky Villas:** Filterable & sortable showcase of **8 distinct verified tiers** (Luxe King Room, Signature Double Double / King Room, Westgate Wildcard Room, Studio Suite, Family Suite with table arcade, One- & Two-Bedroom Villas, Elvis Presley & Specialty High Roller Suites, and the 15,400 sq. ft. Verona Sky Villa) - each with its own unique verified photograph, interactive **Architectural Suite Dossier Modal** (multi-photo viewer + proportional scale bar), 3D Matterport/Kuula virtual tour links, side-by-side comparison table, and transparent stay policies.
3. **`/casino-entertainment` - Casino, SuperBook® & Live Shows:** 95,000 sq. ft. gaming floor overview, World’s Largest Race & Sports SuperBook®, WOW Casino Rewards, Casino Credit links, and fully illustrated live entertainment lineup (*Manilow: Las Vegas*, *Soul of Motown*, *The Magic of Jen Kramer*, Elvis 1970 Showroom Heritage, IBAR Free Live Shows, and *Chuck’s Arcade*).
4. **`/dining` - Culinary Directory:** Searchable and category-filtered directory across **14 fully illustrated dining & lounge cards** spanning Edge Steakhouse (`4.7 ★`), Benihana (`4.3 ★`), Fresco Italiano (`4.1 ★`), Rikki Tiki Sushi, Silk Road Asian Bistro, Velvet Bar, International Bar (IBAR), SuperBook® Bar, Pool Bar & Grill, Sid’s Cafe, Viva Coffee & Espresso (24 Hours · Starbucks™), Drafts Sports Bar & Grill Express, Cordovano Joe’s NY Pizza, and Loco Bueno Tacos / Food Court / Room Service.
5. **`/amenities` - Spa, Pool, Wayfinder, Weddings & Conventions:** Serenity Spa & Salon, outdoor pool deck & cabanas, interactive **Resort Concourse & Wing Wayfinder** (+ Official Property Map PDF), Chapel of Crystals (`4.8 ★`), 6 tennis courts, pickleball, 10 retail boutiques, 225,000 sq. ft. conference center (36 meeting rooms), frontend-only Group RFP Brief Builder, and ADA accessibility overview.
6. **`/gallery` - Verified Photo Portfolio:** **40 authentic resort photographs** across 6 curated tabs with zero-CLS shimmer loading (`<VerifiedImage />`) and keyboard-accessible full-screen lightbox viewer.
7. **`/faq` - Verified Guest FAQ:** Searchable, category-filtered accordion strictly using verified property policies and listing details.
8. **`/contact` - Interactive Map, Turn-by-Turn Directions & Contact:** Dual-mode **Live Interactive Google Map (`<iframe>`)** + **Interactive Paradise Corridor & Transit Schematic SVG**, **Multi-Origin Turn-by-Turn Route Launcher** (Live Device GPS, LAS Airport, LVCC, Strip/Fashion Show Mall, Fremont St, or Custom Origin across Drive/Walk/Transit in both **Google Maps** and **Apple Maps**), interactive 4-mode onsite transit guide, and frontend Pocket Arrival Card utility.

---

## 3. Technology Stack

- **Framework:** React 19 + TypeScript + React Router v7
- **Build & Quality Tooling:** Vite 8 + Oxlint + Vitest + Testing Library
- **Styling & Typography:** Tailwind CSS v4 + Lora & Plus Jakarta Sans (daylight architectural hospitality palette across crisp white `#FFFFFF`, warm linen `#F7F5F0`, solid ink `#111318`, and Westgate navy `#141923` with WCAG AAA contrast ratios) + Lucide Icons
- **Architecture:** 100% static frontend - zero backend, database, authentication, or paid API dependencies. All interactive planners operate transparently in the browser and hand off to official verified channels.

---

## 4. Local Installation, QA & Build Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run TypeScript check, Oxlint & Vitest Automated QA Suite
npm run typecheck
npm run lint
npm test

# 4. Create production bundle in ./dist
npm run build

# 5. Preview production build locally
npm run preview
```

---

## 5. Deployment Configurations Included

- **Vercel (Live Production):** `vercel.json` configures SPA rewrites (`/(.*) -> /index.html`) and immutable static image caching (`public, max-age=31536000, immutable`).
- **GitHub Pages (CI/CD):** `.github/workflows/deploy.yml` builds the application with dynamic `VITE_BASE_PATH` support and generates `dist/404.html`.
- **Netlify (Ready):** `netlify.toml` configures `npm run build`, publishes `dist`, and sets SPA `/* -> /index.html (200)` rewrites.
