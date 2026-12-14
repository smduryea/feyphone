#!/usr/bin/env node
// Is this Mac ready to book the phone booth from Claude Code? Tester setup for now: it runs on
// your own Claude Code and your Pro or Max plan. Run with `npm run claude:check`.
import { spawnSync } from "node:child_process";

const run = (...args) => spawnSync("claude", args, { encoding: "utf8", timeout: 30000 });

const INSTALL = "curl -fsSL https://claude.ai/install.sh | bash";
const CONNECT = "claude mcp add --scope project feyphone -- node mcp/server.mjs";

const version = run("--version");
if (version.error || version.status !== 0) {
  console.log(`Claude Code isn't installed. Tester setup, on your own Pro or Max plan:

  1. Install it:
     ${INSTALL}
  2. Run \`claude\` once and sign in with your Claude account.
  3. From this folder, connect the booking tools:
     ${CONNECT}
  4. Run \`npm run claude:check\` again.`);
  process.exit(1);
}

// `claude auth status` exits 0 when signed in, 1 when not.
if (run("auth", "status").status !== 0) {
  console.log(`Claude Code is installed but not signed in.

  Run \`claude\` once and sign in with your Pro or Max plan, then run \`npm run claude:check\` again.`);
  process.exit(1);
}

if (run("mcp", "get", "feyphone").status !== 0) {
  console.log(`Claude Code is signed in, but the booking tools aren't connected here yet. From this folder:

  ${CONNECT}

Then open \`claude\` in this folder and approve the feyphone server when it asks.`);
  process.exit(1);
}

console.log("Ready. Open `claude` in this folder and ask it to book the phone booth.");
