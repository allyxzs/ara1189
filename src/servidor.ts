import { createServer } from "node:http";
import { buildPlan, DEMO } from "./plano.ts";
import { PAGE } from "./pagina.ts";
export function makeServer() {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    if (url.startsWith("/api/health")) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, agente: "ara1189", porta: 11890 }));
    } else if (url.startsWith("/api/demo")) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(buildPlan(DEMO)));
    } else if (url.startsWith("/api/plan") && req.method === "POST") {
      let body = "";
      req.on("data", (c) => { body += c; if (body.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try {
          const out = JSON.stringify(buildPlan(JSON.parse(body)));
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(out);
        } catch (e) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: String(e) }));
        }
      });
    } else if (url === "/" || url.startsWith("/index")) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGE);
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "not found" }));
    }
  });
}
