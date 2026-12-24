# Personal Tray

**One local server and a Windows tray icon for the personal apps**

![Node 26](https://img.shields.io/badge/Node_26-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white) ![C#](https://img.shields.io/badge/C#-512BD4?style=flat-square&logo=dotnet&logoColor=white) ![no build step](https://img.shields.io/badge/no_build_step-555555?style=flat-square) [![Attribution License](https://img.shields.io/badge/licence-Attribution-blue?style=flat-square)](LICENSE)

[What it does](#what-it-does) · [Features](#features) · [How it is built](#how-it-is-built) · [Run](#run) · [Security](#security) · [Credits](#credits-and-licence)

<img src="docs/screenshots/01-menu.png" width="900" alt="Personal Tray">

## What it does

- Serves every personal app on one port, so theme, language and layout are shared.
- Restarts the server when a watched folder changes.

## Features

| Feature | What you get |
| --- | --- |
| **One server for five apps** | Planner, Resume Builder, Invoices, Expense Splitter and App Inventory all run on one address.; One theme, language and layout store shared by every personal app.; One log you can read at `/api/log`. |
| **Tray menu** | The menu starts, stops and watches the personal server, restarts it when a watched folder changes, and lists the app pages.; Starts, stops and watches the personal server.; Restarts it when a watched folder changes.; Lists the app. |

<details>
<summary><b>Feature screenshots (1)</b></summary>
<br>

**Tray menu**

<img src="docs/screenshots/01-menu.png" width="900" alt="Tray menu">

</details>

## How it is built

<img src="docs/diagrams/how-it-works.svg" width="900" alt="How Personal Tray works">

| Layer | How |
| --- | --- |
| **Tray** | One shared C# / WinUI 3 program (`shared/tray`), configured by `config.json` |
| **Back end** | `server.mjs` mounts each app's handler with `createSuite` on port 8780 |
| **Data** | Each app keeps its own files; one request log for the suite |
| **Safety** | Listens on 127.0.0.1 only; shared guard first, then each app's own write header |
| **Quality** | `node:test` files next to the code; type check, lint, raw-HTML and secret scan before every release |

<details>
<summary><b>Coding notes</b></summary>
<br>

- **One origin for five apps.** `server.mjs` imports each app's `handler` and mounts it under its folder name through `createSuite` in `shared/node/suite-server.mjs`. One origin means one theme, language and layout store for every personal app, and one log (`data/logs/personal-YYYY-MM-DD.jsonl`, readable at `/api/log`).
- **Apps ask for `/api/...` with no prefix.** The same-origin Referer says which app answers (`refererApi`). Calendar feeds have no page, so `/api/feed/*` and `/api/calendar.ics` fall through to the planner.
- **`config.json` drives the tray**: what to start, which folders to watch (a change restarts the server) and the page list for the menu. The tray program itself is shared with the MSClassic tray (`shared/tray/`, C#); install with `shared\tray\publish.ps1 -Only personal`.
- No packages and no `package.json`; Node 26. Run without the tray: `node server.mjs`.

</details>

## Run

Needs **Node 26**. Install the tray, or run the server alone:

```powershell
shared\tray\publish.ps1 -Only personal
```
```powershell
node personal/tray/server.mjs
```

## Security

Loopback only; nothing is reachable from the network.

Report a problem privately through this repository's GitHub security advisories.

## Related

**Personal suite:** [Planner](https://github.com/or1n/or1ns-web-personal-planner) · [Resume Builder](https://github.com/or1n/or1ns-web-personal-resume) · [Invoices](https://github.com/or1n/or1ns-web-personal-invoices) · [Expense Splitter](https://github.com/or1n/or1ns-web-personal-splitter) · [Home Inventory](https://github.com/or1n/or1ns-web-personal-home-inventory) · [App Inventory](https://github.com/or1n/or1ns-web-personal-app-inventory)

[All repositories](https://github.com/or1n/or1ns-web-apps) · [Shared UI library](https://github.com/or1n/or1ns-web-shared)

## Credits and licence

Code and design by or1n. Licensed under the [Attribution License](LICENSE); third-party material is listed in [CREDITS.md](CREDITS.md).

<!-- shared:begin -->
> [!NOTE]
> **How this is made.** I'm a software developer (or1n). I build and learn in the open and use AI coding assistants, mainly Claude (Anthropic), to draft, review and explain code. I design, test and decide every change myself.
<!-- shared:end -->
