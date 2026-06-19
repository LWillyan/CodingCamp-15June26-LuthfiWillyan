# Product

**To-Do List Life Dashboard** is a single-page personal productivity dashboard that runs entirely in the browser with no backend or build step required.

## Core Features

- **Greeting card** — real-time clock, date, and time-aware greeting (Good Morning / Afternoon / Evening / Night). User can set a custom display name (persisted).
- **Focus Timer** — configurable Pomodoro-style countdown timer (1–120 min) with Start, Stop, and Reset controls.
- **To-Do List** — add, inline-edit, complete, and delete tasks. Duplicate detection, and sortable by default order, A→Z, Z→A, or unfinished-first.
- **Quick Links** — add named URL shortcuts displayed as pill buttons; auto-prefixes `https://` when missing.

## Persistence

All data is stored client-side via the **Web Storage API (localStorage)**. There is no server, database, or external API. Clearing browser storage resets all user data.

## Target Users

Individual users who want a lightweight, self-contained personal dashboard accessible by opening a single HTML file in any modern browser.
