# Dennis Sasi - Engineering Portfolio

A React + Vite portfolio styled as an engineer's cutting mat, with a
scroll-driven computer-to-blueprint skills scene, a career constellation in
the hero, a git-log career timeline and cursor effects (orange glow,
crosshair, live coordinates).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
npm run lint
```

## Where things live

```
src/
  main.jsx, App.jsx        entry point and page composition
  data/                    ALL editable content - start here to change text
    profile.js             name, hero copy, footer credit, CV link
    contact.js             email, LinkedIn, GitHub, location, the closing-section
                           blurb and the default email subject/text
    experience.js          software career timeline (git commits)
    earlyCareer.js         roles before software, shown in the hero
    projects.js            featured projects
    blueprint.js           skills scene: components, text and geometry
  features/                one folder per page section (component + its CSS)
    hero/  skills/  experience/  projects/  contact/
                           (hero/constellationScene.js lays out each career stage as a node)
  components/
    layout/                Navbar, Footer, BackToTop, ScrollIndicator
    effects/               CursorEffects (glow + crosshair), CursorCoords
    contact/               ContactDialog (email app, Gmail, Outlook, copy, LinkedIn)
                           and ContactButton, which opens it
  hooks/                   useScrollEffect, usePointerMove, usePrefersReducedMotion
  lib/                     math.js helpers, layout.js constants, scroll.js,
                           contactLinks.js (builds the mailto/Gmail/Outlook URLs)
  config/sections.js       section ids and scroll-indicator entries
  styles/
    tokens.css             colours, fonts, z-index scale - change the theme here
    base.css               reset, typography, shared buttons/tags/section headings
    mat.css                the cutting-mat grid and ruler
public/                    favicon and the downloadable CV
```

## Conventions

- Content lives in `src/data`, never inside components.
- Each component imports its own stylesheet, named after it.
- Colours, fonts and layers come from the tokens in `styles/tokens.css`.
- Anything that animates respects `prefers-reduced-motion`.
- The header height is defined twice: `--header-height` in `tokens.css` and
  `HEADER_HEIGHT` in `lib/layout.js`. Keep them in sync.
