# Tech Stack

## Languages & Standards

- **HTML5** — semantic markup, single entry point (`index.html`)
- **CSS3** — custom properties (CSS variables) for theming, no preprocessor
- **Vanilla JavaScript (ES6+)** — no frameworks, no bundler, no npm

## Browser APIs Used

- `localStorage` — all persistence (tasks, links, theme, username, pomodoro length)
- `setInterval` / `clearInterval` — clock and countdown timer
- DOM APIs — all UI rendering is done imperatively via `createElement` / `innerHTML`

## Theming

Light/dark mode is implemented via a `data-theme="dark"` attribute on `<html>`. All theme-sensitive values are CSS custom properties defined in `:root` and overridden in `[data-theme="dark"]`.

## No Build System

There is no build step, bundler, package manager, or dependency manifest. The project runs directly in the browser by opening `index.html`. No `npm install`, no compilation, no dev server needed.

## Common Commands

| Task | Command |
|------|---------|
| Run locally | Open `index.html` in any modern browser |
| Deploy | Push to GitHub and enable GitHub Pages (root of `main` branch) |

## Browser Compatibility

Targets all modern browsers (Chrome, Firefox, Edge, Safari). No polyfills are used; avoid APIs not supported in current evergreen browsers.
