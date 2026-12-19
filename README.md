# Personal Tray (or1ns-web-personal-tray)

**Windows tray and one local server for all personal apps**

<!-- shared:begin -->
> **How this is made.** I'm a software developer (or1n). I build and learn in the open and use AI coding assistants, mainly Claude (Anthropic), to draft, review and explain code. I design, test and decide every change myself. This is stated openly.
<!-- shared:end -->

<!-- showcase:begin -->

[![Open repo](https://img.shields.io/badge/Open%20repo-or1ns--web--personal--tray-2ea043?style=for-the-badge&logo=github)](https://github.com/or1n/or1ns-web-personal-tray)

**MSClassic:** [Hub (Wiki)](https://github.com/or1n/or1ns-web-msclassic-hub) · [Sin Builder](https://github.com/or1n/or1ns-web-msclassic-sin-builder) · [Scroll Lab](https://github.com/or1n/or1ns-web-msclassic-scroll-lab) · [Market](https://github.com/or1n/or1ns-web-msclassic-market) · [NX Portfolio](https://github.com/or1n/or1ns-web-msclassic-nx-portfolio) · [Chrome extension](https://github.com/or1n/or1ns-web-msclassic-market-chromium-extension) · [Tray](https://github.com/or1n/or1ns-web-msclassic-tray)  
**Personal:** [Planner](https://github.com/or1n/or1ns-web-personal-planner) · [Resume Builder](https://github.com/or1n/or1ns-web-personal-resume) · [Invoices](https://github.com/or1n/or1ns-web-personal-invoices) · [Expense Splitter](https://github.com/or1n/or1ns-web-personal-splitter) · [App Inventory](https://github.com/or1n/or1ns-web-personal-app-inventory) · [Tray](https://github.com/or1n/or1ns-web-personal-tray)  
**Monoframe:** [Monoframe site](https://github.com/or1n/or1ns-web-monoframe)  
**Shared base:** [Shared UI/UX library](https://github.com/or1n/or1ns-web-shared)

**Theme.** A flat, non-pixel theme with its own loading screen (percent, time left). The pixel-art style is only for the MapleStory Classic web apps, MWatch and the Chrome extension.

### How the tray works

![How the tray works](docs/diagrams/how-it-works.svg)

### Screenshots

| Screenshot (planned) | File | What it shows |
| --- | --- | --- |
| 01-menu | `docs/screenshots/01-menu.png` | Tray menu |

Dark theme, transparent PNG, one isolated element, rounded corners, tight crop; one light-theme shot per repo.
<!-- screenshot slot: uncomment when the files exist
![01-menu.png](docs/screenshots/01-menu.png)
-->

<!-- showcase:end -->

The Windows tray icon and the one local server for the personal apps: everything on **http://127.0.0.1:8780/**.

| Page | App |
|---|---|
| `/planner/` | Planner |
| `/resume/` | Resume Builder |
| `/invoices/` | Invoices and Quotes |
| `/splitter/` | Expense Splitter |
| `/app-inventory/` | App Inventory |

## Features

### One server for five apps
- Planner, Resume Builder, Invoices, Expense Splitter and App Inventory all run on one address.
- One theme, language and layout store shared by every personal app.
- One log you can read at `/api/log`.

### Tray menu
- Starts, stops and watches the personal server.
- Restarts it when a watched folder changes.
- Lists the app pages so you can open them from the menu.

## How it works and how it is coded
- **One origin for five apps.** `server.mjs` imports each app's `handler` and mounts it under its folder name through `createSuite` in `shared/node/suite-server.mjs`. One origin means one theme, language and layout store for every personal app, and one log (`data/logs/personal-YYYY-MM-DD.jsonl`, readable at `/api/log`).
- **Apps ask for `/api/...` with no prefix.** The same-origin Referer says which app answers (`refererApi`). Calendar feeds have no page, so `/api/feed/*` and `/api/calendar.ics` fall through to the planner.
- **`config.json` drives the tray**: what to start, which folders to watch (a change restarts the server) and the page list for the menu. The tray program itself is shared with the MSClassic tray (`shared/tray/`, C#); install with `shared\tray\publish.ps1 -Only personal`.
- No packages and no `package.json`; Node 22 or newer. Run without the tray: `node server.mjs`.

## Tests
`node scripts/test-all.mjs` from `web-apps` (includes `shared/node/suite-server.test.mjs`, which covers the mounting).

## Security
Listens on 127.0.0.1:8780 only. The shared guard runs first and each app keeps its own write header. See `SECURITY.md` in the umbrella repo.
