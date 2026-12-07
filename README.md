# Personal tray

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
