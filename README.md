# WildSafe — Smart Wildlife Road Warning System (Prototype)

A front-end UI/UX prototype. No build tools, no frameworks, no backend —
open `index.html` in any browser and it runs.

## Folder structure

```
wildsafe-prototype/
├── index.html          → page structure only (all markup, no styling/logic inline)
├── css/
│   └── style.css       → the entire design system + all component styles
└── js/
    ├── icons.js         → custom inline SVG icon set + icon() helper
    ├── data.js          → sample data: signboards, stats, attractions, destinations
    ├── utils.js         → shared helpers + view-switching (nav rail logic)
    ├── map.js           → Home screen: map, markers, search, route, GPS/nav
    ├── crossings.js     → Crossings list screen
    ├── details.js       → Crossing Details screen (hero, countdown ring, stats)
    ├── safety.js        → Safety Hub screen (emergency contacts, hazard report)
    ├── settings.js      → Settings screen
    └── app.js           → small app-wide listeners
```

## How to run
Just double-click `index.html`, or serve the folder with any static server
(e.g. `python3 -m http.server` inside this folder) and open it in the browser.
No installation, no npm, no server required.

## Coding method (plain-English explanation)

**1. Plain HTML + CSS + vanilla JavaScript — no framework.**
This is intentionally NOT built with React/Next.js. It's a single static
website: one HTML file for structure, one CSS file for all visual styling,
and several small JavaScript files for behaviour. This keeps it simple to
explain, run, and modify without a build step.

**2. "Single Page Application" pattern (no page reloads).**
All four screens — Home, Crossings, Safety Hub, Settings — exist as `<section>`
elements inside the same `index.html`, each with class `view`. Only one is
visible at a time (`view.active`); JavaScript's `setView()` function in
`utils.js` just toggles which section has the `active` class. This is why
navigating between screens feels instant, like a real app, with no reload.

**3. Data-driven rendering.**
Instead of hand-writing HTML for every signboard, attraction, or settings
row, the content lives as plain JavaScript objects/arrays in `data.js`
(e.g. `SIGNBOARDS`, `CROSSING_EXTRA`, `ATTRACTION_INFO`). Screens are built
by looping over this data with `.map()` and injecting the generated HTML
string into the page with `.innerHTML`. This is the same idea as
"templates + data" used in real frameworks, just done by hand with template
literals (the `` `...` `` backtick strings).

**4. Component-style organisation, without a framework.**
Each JS file is responsible for exactly one screen/feature (map, details,
safety hub, settings). This mirrors how you'd split "components" in
React/Vue, but here it's just separate `<script>` files loaded in order via
plain `<script src="...">` tags — no import/export, no bundler. Because
browsers execute scripts top-to-bottom, `icons.js` and `data.js` load first
so later files can use `ICONS`, `icon()`, and `SIGNBOARDS` as ready-made
global variables.

**5. State kept in memory, not saved anywhere.**
Things like "which signboard is selected," "is navigation active," or
"which hazard types are checked" are stored in plain JavaScript variables
(e.g. `selectedMarkerId`, `navActive`, `selectedHazards`). Refreshing the
page resets everything — this is a prototype for demonstrating UX, not a
production app with a database.

**6. CSS uses design tokens (CSS variables).**
All colours, radii, fonts and spacing are declared once at the top of
`style.css` inside `:root { --bg: ...; --accent: ...; }` and reused
everywhere via `var(--accent)`. This is the same idea as a Figma "design
system" — change one variable and the whole site's theme updates
consistently.

**7. Signature interactions, explained simply:**
- **Signboard markers**: small drawn icons with a CSS `@keyframes` pulse
  animation (`signPulse`) to imitate a live sensor broadcasting a signal.
- **Countdown ring**: a single SVG `<circle>` whose `stroke-dashoffset` is
  reduced every second by JavaScript (`setInterval`) to visually "eat away"
  the ring, then its colour is swapped from red to green via CSS
  `transition` when the timer hits zero.
- **Bottom sheet / route panel**: a `<div>` that is hidden (`display:none`)
  until navigation starts, then shown and expanded/collapsed by toggling a
  CSS class (`.expanded`) — the actual expand/collapse animation is done
  with a CSS `max-height` transition, not JavaScript animation.
- **AI hazard analysis**: purely a *simulated* delay (`setTimeout`) that
  then fills in a plausible detected hazard, confidence percentage, and
  location — there is no real AI model connected; it demonstrates what the
  UX/flow would look like.

## What to say if asked "is this a real working app?"
No — it's a front-end prototype with realistic sample data and simulated
interactions (GPS, AI detection, navigation) built to demonstrate the UX.
There's no backend, no real map data, no real sensors or AI — those would
be the next phase of development.
