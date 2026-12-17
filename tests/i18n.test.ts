import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";
function keys(lang: string): Set<string> {
  const start = PAGE.indexOf(`"${lang}":`);
  const rest = PAGE.slice(start);
  const end = rest.indexOf('\n "');
  const block = end >= 0 ? rest.slice(0, end) : rest;
  const out = new Set<string>();
  for (const m of block.matchAll(/^\s*"([a-z_]+)":/gm)) if (m[1] !== lang) out.add(m[1]);
  return out;
}
test("trilingual page: selector, localStorage, equal keys", () => {
  assert.ok(PAGE.includes("localStorage") && PAGE.includes("ara1189-lang"));
  for (const l of ["en", "pt", "es"]) assert.ok(PAGE.includes(`data-lang="${l}"`));
  assert.deepEqual(keys("en"), keys("pt"));
  assert.deepEqual(keys("en"), keys("es"));
  assert.ok(keys("en").has("limits"));
});
test("readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const t = readFileSync(f, "utf8");
    for (const o of ["README.md", "README.pt-BR.md", "README.es.md"]) assert.ok(t.includes(o), `${f} lacks ${o}`);
  }
});
