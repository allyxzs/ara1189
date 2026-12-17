import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";
test("health, demo and plan endpoints", async () => {
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as { port: number }).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1189", porta: 11890 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.equal(demo.days.length, 7);
    const bad = await fetch(`http://127.0.0.1:${port}/api/plan`, { method: "POST", body: "{}" });
    assert.equal(bad.status, 400);
  } finally { srv.closeAllConnections(); srv.close(); }
});
