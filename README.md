# Growth Orbit

A heavily-animated, multi-page marketing site for **Growth Orbit** — a digital agency offering **Web Development, Android Development, Paid Ads, and Web3 Development**.

Built as a motion-first experience inspired by high-end agency sites.

## Tech stack

- **Vite + React** — fast dev/build, multi-page via React Router
- **Tailwind CSS** — dark cosmic theme (violet → cyan → lime accent system)
- **Framer Motion** — reveals, page transitions, layout animations, magnetic buttons
- **GSAP + ScrollTrigger** — pinned "Process" scroll-jacking section
- **Lenis** — smooth inertia scrolling, synced with ScrollTrigger

## Pages

| Route | Page |
|-------|------|
| `/` | Home — hero, marquee, services, process, stats, founder, testimonials, FAQ |
| `/services` | Deep-dive on all four services |
| `/work` | Filterable project grid |
| `/about` | Story, values, team, stats |
| `/contact` | Dummy validated contact form (front-end only) |

## Animations & micro-interactions

- Smooth scroll (Lenis) synced to GSAP ScrollTrigger
- Custom trailing cursor + magnetic buttons/links
- Word-by-word masked headline reveals
- Scroll-triggered fade/slide reveals on every section
- Pinned, scrubbed "Process" section with a synced progress rail
- Infinite, hover-pausing logo marquee
- Accordion FAQ with icon morph
- 3D tilt cards with glare, sliding button fills, count-up stats
- Canvas starfield with pointer parallax, rotating orbit rings
- Route-change sweep transition + scroll progress bar
- Respects `prefers-reduced-motion`

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the build
```

## Notes

All content is placeholder/dummy data, centralized in [`src/data/site.js`](src/data/site.js) for easy swapping. The contact form is front-end only and does not send data.
