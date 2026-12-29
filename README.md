# FORMSTATE — Performance Club

Concept website for a fictional premium fitness club. Brand, people, prices and member stories are invented.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Configure

Copy `.env.example` to `.env.local`.

- `NEXT_PUBLIC_WHATSAPP_NUMBER`: digits with country code. Empty means demo mode, and nothing is sent.
- `NEXT_PUBLIC_SITE_URL`: your deployed address. Set it before deploying so the social sharing image resolves.

Edit contact details and social links in `src/data/site.ts`. All other content is in `src/data/`.

## Structure

- `src/app`: layout, page, global styles, icons
- `src/components`: `layout/`, `sections/`, `ui/` (SCSS Modules beside each component)
- `src/data`, `src/types`: typed content
- `src/hooks`, `src/lib`: Lenis, media queries, GSAP setup
- `src/assets`: photography, optimised by `next/image`

## Animation

GSAP and ScrollTrigger handle the hero and scroll reveals (`data-reveal` attributes). Framer Motion handles
interface state (programs, coaches, timetable, stories). Lenis runs from the GSAP ticker.
Reduced-motion preferences turn off the smooth scrolling and reveals.

## Before publishing

- **Photos:** replace with full-resolution originals (at least 2400 px wide for landscape, 1600 px for portrait),
  keeping the same filenames. Record each photo's source and licence.
- Several photos show third-party logos (Nike, Adidas, equipment brands). Swap them if that matters to you.
- The recovery room has no photo yet; add `image` and `alt` to its entry in `src/data/facilities.ts`.
