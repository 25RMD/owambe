# Owambe House — Fashion Brand Website

A cinematic brand website for **Owambe House**, a label rooted in Nigerian *owambe* (celebration) fashion. The site tells the brand's cultural story through full-bleed video, kinetic typography and smooth, scroll-linked motion, and showcases its collections.

## Features

- **Splash screen and video hero.** Showcase videos are preloaded before hydration so the first frame appears quickly.
- **Collections.** A collections index, a slider, and dynamic detail pages (`/collections/[id]`) with item views.
- **Storytelling sections.** Featured profiles, new arrivals, "memorable moments" and infinite marquees.
- **Motion system.** GSAP and Framer Motion animations, split-text reveals and Lenis smooth scrolling.
- **Accessibility and responsiveness.** `usePrefersReducedMotion` turns animations down for users who ask for less motion, and `useIsMobile` adapts layouts.
- **Visual QA.** Playwright diagnostic tests to check hero layout.

## Tech stack

- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **GSAP**, **Framer Motion**, **Lenis**
- CSS Modules
- **Playwright** for browser testing

## Project structure

```
app/
├── page.tsx                 # homepage
└── collections/             # collections index and [id] detail pages
components/                  # Hero, Navbar, sliders, sections, SplashScreen…
│   └── motion/SplitText.tsx
hooks/                       # useIsMobile, usePrefersReducedMotion
```

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
npx playwright test
```
