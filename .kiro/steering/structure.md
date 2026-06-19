# Project Structure

```
todo-dashboard/
├── index.html          # Single entry point; all markup and card sections
├── css/
│   └── style.css       # All styles: layout, components, theming, responsive
└── js/
    └── script.js       # All application logic in one IIFE-style DOMContentLoaded block
```

## Architecture

The entire app lives in three files. There is no module system — everything is co-located.

### index.html
Defines the four card sections as `<section class="card ...">` elements:
- `.greeting-card` — clock, date, greeting, name form
- `.timer-card` — Pomodoro timer display and controls
- `.tasks-card` — task input form and `<ul>` list
- `.links-card` — link input form and pill container

JavaScript is loaded via a single `<script src="js/script.js">` at the end of `<body>`.

### css/style.css
Organized in clearly commented sections matching each card:
1. CSS custom properties (`:root` and `[data-theme="dark"]`)
2. Base reset and body
3. Layout (`.dashboard` CSS grid, `.card`)
4. Per-card styles (greeting, timer, tasks, links)
5. Responsive overrides (`@media (max-width: 720px)`)

All colors, radii, and shadows use CSS variables — never hardcoded values.

### js/script.js
One `DOMContentLoaded` listener wraps the entire script. Internally divided into sections by block comments:
1. `STORAGE_KEYS` — centralized localStorage key constants
2. Clock + Greeting
3. Light / Dark Mode
4. Focus Timer
5. Tasks (add / edit / complete / delete / sort)
6. Quick Links

Each feature section follows the pattern: query DOM elements → define state variables → define functions → attach event listeners → initial render call.

## Conventions

- IDs in HTML map 1-to-1 to `getElementById` calls in JS — keep them in sync.
- New CSS values must use existing custom properties where applicable; add new variables to `:root` (and `[data-theme="dark"]` if theme-sensitive) rather than hardcoding.
- localStorage keys must be added to the `STORAGE_KEYS` object at the top of `script.js`; never use raw strings elsewhere.
- Rendered list items (tasks, links) are fully rebuilt on each `render*()` call — do not try to patch the DOM incrementally.
