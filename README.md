# Personal Tray (or1ns-web-personal-tray)

<!-- shared:begin -->
> **How this is made.** I'm a software developer (or1n). I build and learn in the open and use AI coding assistants, mainly Claude (Anthropic), to draft, review and explain code. I design, test and decide every change myself. This is stated openly.
<!-- shared:end -->

The Windows tray icon and the one local server for the personal apps: everything on **http://127.0.0.1:8780/**.

| Page | App |
|---|---|
| `/planner/` | Planner |
| `/resume/` | Resume Builder |
| `/invoices/` | Invoices and Quotes |
| `/splitter/` | Expense Splitter |
| `/app-inventory/` | App Inventory |

## What is different in this repo
- **One origin for five apps.** `server.mjs` imports each app's `handler` and mounts it under its folder name through `createSuite` in `shared/node/suite-server.mjs`. One origin means one theme, language and layout store for every personal app, and one log (`data/logs/personal-YYYY-MM-DD.jsonl`, readable at `/api/log`).
- **Apps ask for `/api/...` with no prefix.** The same-origin Referer says which app answers (`refererApi`). Calendar feeds have no page, so `/api/feed/*` and `/api/calendar.ics` fall through to the planner.
- **`config.json` drives the tray**: what to start, which folders to watch (a change restarts the server) and the page list for the menu. The tray program itself is shared with the MSClassic tray (`shared/tray/`, C#); install with `shared\tray\publish.ps1 -Only personal`.
- No packages and no `package.json`; Node 22 or newer. Run without the tray: `node server.mjs`.

## Tests
`node scripts/test-all.mjs` from `web-apps` (includes `shared/node/suite-server.test.mjs`, which covers the mounting).

## Security
Listens on 127.0.0.1:8780 only. The shared guard runs first and each app keeps its own write header. See `SECURITY.md` in the umbrella repo.
