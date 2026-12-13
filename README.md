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

- `server.mjs` mounts each app's own server under its folder name. One origin means one theme, one language and one layout for every personal app.
- `config.json` is what the tray starts and watches; a change in an app's files restarts the server.
- The tray program itself is shared with the MSClassic tray: [or1ns-web-shared](https://github.com/or1n/or1ns-web-shared) (`tray/`). Install with `shared\tray\publish.ps1 -Only personal`.

Run without the tray: `node server.mjs` (needs Node 22 or newer).

## Tests
`node scripts/test-all.mjs` from `web-apps` (includes `shared/node/suite-server.test.mjs`, which covers the mounting).

## Security
Listens on 127.0.0.1:8780 only. Each app keeps its own write header and the shared guard runs first. See `SECURITY.md` in the umbrella repo.
