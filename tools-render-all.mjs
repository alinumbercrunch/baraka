// Runs tools-render-check.mjs over every page, so `npm run render` is one command.
import { readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";

let bad = 0;
for (const f of readdirSync(".").filter(n => n.endsWith(".html")).sort()) {
  let out = "";
  try { out = execFileSync(process.execPath, ["tools-render-check.mjs", f], { encoding: "utf8" }) }
  catch (e) { out = (e.stdout || "") + (e.stderr || ""); bad++ }
  if (/THREW|MISSING/.test(out)) { bad++; console.log(f + "\n" + out.trim()) }
}
console.log(bad ? `\n${bad} page(s) failed` : "render: every page's script runs, no missing ids");
process.exit(bad ? 1 : 0);
