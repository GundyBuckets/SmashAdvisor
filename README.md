# SmashAdvisor — Offline-First Tactical Matchup Guide

SmashAdvisor is a mobile-first Progressive Web App (PWA) built for *Super Smash Bros. Ultimate* competitors to look up character matchup notes, Out-of-Shield (OOS) frame data, and archetype strategies during 30-second tournament set intermissions.

## Key Engineering Features

- **3-Tier Hierarchical Matchup Resolution (`src/utils/matchupResolver.ts`):**
  1. **Tier 1 (1-to-1 Matchup Guide):** Returns bespoke pairwise notes when labbed data exists for a specific opponent.
  2. **Tier 2 (Character Archetype Strategy):** Falls back to character-specific `archetypeNotes` tailored to the opponent's archetype.
  3. **Tier 3 (Global Archetype Matrix):** Falls back to a 36-cell `archetypeDefaults` matrix so every possible character pairing resolves cleanly without blank screens or `undefined` errors.
- **Offline-First PWA Caching (`vite-plugin-pwa`):** Uses Workbox to precache the compiled app shell, static TypeScript matchup modules, and fighter stock icons for instant execution inside tournament venues with poor cellular reception.
- **Mobile-First Tournament Ergonomics:** Designed for `360px–430px` viewports with `44 × 44px` minimum touch targets, `16px` search inputs to prevent mobile browser auto-zoom, and case-insensitive shorthand alias search (e.g., `TL`, `DK`, `Aegis`).
- **Automated Schema & Data Integrity Tests (`Vitest`):** Audits roster synchronization, required array lengths, fallback flags, and disk presence of character icons across all $N \times N$ character permutations.

## Tech Stack

- **Frontend:** React, TypeScript (Strict Mode), Tailwind CSS v4
- **Build & Offline:** Vite, `vite-plugin-pwa` (Workbox)
- **Testing:** Vitest

## Local Setup & Verification

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Run TypeScript compiler check and Vitest data integrity suite
npx tsc --noEmit
npm test

# Build production bundle and preview offline Service Worker
npm run build
npm run preview