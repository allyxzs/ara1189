import { readFileSync, writeFileSync } from "node:fs";
import { buildPlan, DEMO } from "./plano.ts";
import { chartSvg } from "./grafico.ts";
import { makeServer } from "./servidor.ts";
const args = process.argv.slice(2);
const li = args.indexOf("--lang");
const lang = li >= 0 ? args[li + 1] : "en";
function show(plan: ReturnType<typeof buildPlan>) {
  const title = lang === "pt" ? "ARA 1189 — Plano de Solidão (demo, 2026-12-17)"
    : lang === "es" ? "ARA 1189 — Plan contra la Soledad (demo, 2026-12-17)"
    : "ARA 1189 — Loneliness Plan (demo, 2026-12-17)";
  console.log(title);
  for (const d of plan.days)
    console.log(`Day ${d.day} level ${d.level} ${String(d.minutes).padStart(2)} min  ${d.title_en}  (fallback: ${d.fallback})`);
  console.log(`${plan.total_minutes} planned minutes/week · comfort ${plan.start_level} -> ${plan.end_level}` +
    (plan.adherence === null ? "" : ` · adherence ${Math.round(plan.adherence * 100)}%`) +
    ` · barrier tips: ${plan.barrier_tips.join(", ")}`);
  console.log("Note: gentle planning aid, not therapy or a crisis service; in crisis seek local emergency/crisis line or a trusted person.");
}
const cmd = args[0] ?? "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1189 1.0.0");
else if (cmd === "demo") show(buildPlan(DEMO));
else if (cmd === "plan" || cmd === "plano") show(buildPlan(JSON.parse(readFileSync(args[1], "utf8"))));
else if (cmd === "grafico") { const out = args[1] ?? "assets/grafico.svg"; writeFileSync(out, chartSvg()); console.log("wrote " + out); }
else if (cmd === "serve") { makeServer().listen(11890, "127.0.0.1"); console.log("ARA 1189 Loneliness Plan at http://127.0.0.1:11890"); }
else { console.error("commands: demo | plan <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]"); process.exit(2); }
