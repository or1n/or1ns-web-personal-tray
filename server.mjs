// One port for every personal app: http://127.0.0.1:8780/
//   /planner/  /resume/  /splitter/  /app-inventory/  /home-inventory/  /workshop/  /finance/  /bookkeeping/  /documents/  /health/  /work-floor/   each app's own server code, mounted under its folder name.
// The shared suite server (shared/node/suite-server.mjs) does the guard, script policy, write check, shared files and the log
// (data/logs/personal-YYYY-MM-DD.jsonl, readable at /api/log); the same rules as the MSClassic hub.
// Pages ask for "/api/..." without a prefix; the page they come from (the Referer, same origin only) says which app answers.
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createSuite, loadApp } from "../../shared/node/suite-server.mjs";
import { suitePort } from "../../shared/node/suites.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || suitePort("personal");
process.env.SUITE_PORT = String(PORT);           // each app's guard accepts this port

const APPS = [
  { prefix: "planner", file: "../../apps/planner/server.mjs" },
  { prefix: "resume", file: "../../apps/resume/server.mjs" },
  { prefix: "splitter", file: "../../apps/splitter/server.mjs" },
  { prefix: "app-inventory", file: "../../apps/app-inventory/server.mjs" },
  { prefix: "home-inventory", file: "../../apps/home-inventory/server.mjs" },
  { prefix: "workshop", file: "../../apps/workshop/server.mjs" },
  { prefix: "finance", file: "../../apps/finance/server.mjs" },
  { prefix: "bookkeeping", file: "../../apps/bookkeeping/server.mjs" },
  { prefix: "documents", file: "../../apps/documents/server.mjs" },
  { prefix: "health", file: "../hub/server.mjs" },
  { prefix: "work-floor", file: "../../apps/work-floor/server.mjs" },
];
for (const a of APPS) Object.assign(a, await loadApp(a.prefix, () => import(a.file)), { refererApi: true });
const planner = APPS[0].handler;

const suite = createSuite({
  name: "personal", port: PORT, logDir: join(HERE, "..", "..", "data", "logs"), apps: APPS, home: "/planner/",
  // open pages refresh themselves when a file under these folders changes or the server restarts
  build: ["../../apps", "../hub", "../../shared/js", "../../shared/design", "../../mono-backoffice/apps/invoices"].map((d) => join(HERE, d)),
  // calendar subscriptions have no page, so no Referer: they belong to the planner
  fallback: (req, res) => {
    const p = req.url.split("?")[0];
    if (p.startsWith("/api/feed/") || p === "/api/calendar.ics") return planner(req, res);
    if (p === "/favicon.ico") { res.writeHead(204); return res.end(); }
    req.suite.send(req, res, 404, "Not found", "text/plain; charset=utf-8");
  },
});
await suite.listen();
