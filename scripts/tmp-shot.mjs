import { writeFileSync } from "node:fs";

const [, , widthArg, heightArg, outPath, url] = process.argv;
const W = Number(widthArg), H = Number(heightArg);

const list = await (await fetch("http://127.0.0.1:9222/json")).json();
const page = list.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
});
await new Promise((r) => ws.addEventListener("open", r));
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const n = ++id;
    pending.set(n, resolve);
    ws.send(JSON.stringify({ id: n, method, params }));
  });

await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: W < 600 });
await send("Page.enable");
await send("Page.navigate", { url });
await new Promise((r) => setTimeout(r, 2500));

// Scroll through the page so whileInView reveals fire, then back to top.
const { result: metrics } = await send("Runtime.evaluate", {
  expression: "JSON.stringify({h: document.documentElement.scrollHeight})",
  returnByValue: true,
});
const total = JSON.parse(metrics.result.value).h;
for (let y = 0; y < total; y += Math.round(H * 0.7)) {
  await send("Runtime.evaluate", { expression: `window.scrollTo(0, ${y})` });
  await new Promise((r) => setTimeout(r, 350));
}
await send("Runtime.evaluate", { expression: "window.scrollTo(0, 0)" });
await new Promise((r) => setTimeout(r, 800));

const shot = await send("Page.captureScreenshot", {
  format: "png",
  captureBeyondViewport: true,
  clip: { x: 0, y: 0, width: W, height: total, scale: 1 },
});
writeFileSync(outPath, Buffer.from(shot.result.data, "base64"));
console.log("saved", outPath, "height", total);
ws.close();
