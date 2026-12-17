import { buildPlan, DEMO } from "./plano.ts";
// Deterministic SVG: planned minutes per day as aquarium bubbles/bars.
export function chartSvg(): string {
  const plan = buildPlan(DEMO);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 360" font-family="sans-serif">\n` +
    `<rect width="760" height="360" fill="#021a19"/>\n` +
    `<text x="36" y="42" fill="#ecfeff" font-size="24" font-weight="700">ARA 1189 — Loneliness Plan</text>\n` +
    `<text x="36" y="68" fill="#99d8d2" font-size="14">planned minutes per day (demo, 2026-12-17)</text>\n`;
  plan.days.forEach((d, i) => {
    const h = d.minutes / 40 * 200, x = 70 + i * 92;
    s += `<rect x="${x}" y="${(300 - h).toFixed(1)}" width="58" height="${h.toFixed(1)}" rx="14" fill="#2dd4bf"/>\n`;
    s += `<circle cx="${x + 29}" cy="${(282 - h).toFixed(1)}" r="9" fill="none" stroke="#ecfeff" stroke-width="3"/>\n`;
    s += `<text x="${x + 29}" y="326" fill="#99d8d2" font-size="13" text-anchor="middle">Day ${d.day} · ${d.minutes}m</text>\n`;
  });
  return s + "</svg>\n";
}
