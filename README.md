# Sprouts and Lands — Official Promotional Website

Official single-page promotional website for **Sprouts and Lands**, a cozy pixel-art adventure game by **Mosslight Studio** launching free-to-play on **24 February 2027 at 3:30 PM IST** for Steam and Epic Games Store.

## Features

- **Responsive Sticky Navigation**: Official game crest logo, smooth-scrolling section links with active section indication, and mobile hamburger menu.
- **Hero & Story Showcase**: Official promotional artwork, tagline (*Small Sprouts. Big Adventures.*), highlights, and interactive four-frame promo artwork viewer.
- **Interactive Companion Showcase**: Inspect all five companions (**Pink / Lily**, **Light Blue / Bob**, **Black / Bat**, **Yellow / Honey**, and **Rainbow / Twinkle**) with front-facing, side-view, and animated walking poses plus click-triggered meadow reactions.
- **Features, Environments & Gameplay Galleries**: All four official game features, four environment illustrations, and four gameplay screenshots with a keyboard-navigable lightbox modal (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Frontend Pre-Booking & Retrieval System**: Client-side free launch registration with field & email validation, `crypto.randomUUID()` reference IDs (`SAL-XXXX-XXXX`), `localStorage` persistence (`sprouts_and_lands_prebookings_v1`), copy-to-clipboard, and Booking ID lookup.
- **Live Launch Countdown**: Dynamically calculates remaining days, hours, minutes, and seconds until `2027-02-24T15:30:00+05:30`.

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Unit Tests & Type Checking

```bash
npx tsx --test src/utils/booking.test.ts src/utils/countdown.test.ts
npm run lint
```

## Production Build

```bash
npm run build
npm run preview
```

This generates a static bundle in `dist/` with no backend or database required.

## Deployment (Netlify or Vercel)

- **Netlify**:
  - Build command: `npm run build`
  - Publish directory: `dist`
- **Vercel**:
  - Framework preset: `Vite`
  - Build command: `npm run build`
  - Output directory: `dist`
