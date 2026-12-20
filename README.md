# Mohammed Afzal & Afeefa — Digital Wedding Invitation

A four-page digital Muslim wedding invitation website crafted with React, Vite, modern CSS, and custom inline SVG botanical artwork. Styled in deep burgundy, champagne gold, warm ivory, muted blush, and subtle eucalyptus sage — with zero photographs or raster images.

## Pages
1. **Opening / Cover** — Formal invitation cover with gold geometric frame, corner florals, and Open Invitation button.
2. **The Couple & Wedding Date** — Editorial display featuring the Gregorian date (`17 January 2027, Sunday`) and Hijri date (`9 Sha'ban 1448 AH`).
3. **The Families** — Balanced two-column family blessings (Groom first, Bride second) and wedding ceremony details.
4. **Countdown & Venue** — Live `Asia/Kolkata` countdown timer, Amanath Convention Centre details, Google Maps directions link, and closing note.

## Editing Wedding Details
All text, names, dates, addresses, countdown target, and map URL live in a single configuration file:

- `src/config/weddingConfig.js`

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deploying to Vercel
This repository includes `vercel.json` with SPA rewrite rules so every invitation page URL (`/`, `/couple`, `/families`, `/venue`) works cleanly after refresh. Import the project directly in Vercel using the default Vite framework preset (`npm run build`, output directory `dist`).

