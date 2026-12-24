// Renders the NX layouts (1080x1350 PNG) with the Remotion renderer (same engine as `npx remotion still`),
// bundling ONCE. usage: node render-nx.mjs [n ...]   e.g. node render-nx.mjs 3 9
// Also writes ../output/style-samples/nx/manifest.json
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const only = process.argv.slice(2).map(Number);
const all = JSON.parse(readFileSync("nx.json", "utf8"));
const list = all.filter((s) => !only.length || only.includes(s.n));
const dir = path.resolve("../output/style-samples/nx");
mkdirSync(dir, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
for (const s of list) {
  const comp = await selectComposition({ serveUrl, id: s.id, logLevel: "error" });
  const output = path.join(dir, `${s.id}.png`);
  await renderStill({ composition: comp, serveUrl, output, imageFormat: "png", logLevel: "error" });
  console.log(`${s.id} -> ${output}`);
}

const layouts = all.map((s) => {
  const rel = `output/style-samples/nx/${s.id}.png`;
  let bytes = 0;
  try { bytes = statSync(path.resolve("..", rel)).size; } catch {}
  return { ...s, file: rel, size: "1080x1350", bytes };
});
writeFileSync(path.join(dir, "manifest.json"), JSON.stringify({ count: layouts.length, render_command: "npx remotion still src/index.ts <id> <out.png> --image-format=png", source: "template/src/styles/nx/", registry: "template/nx.json", layouts }, null, 2) + "\n");

const block = JSON.parse(readFileSync(path.join(dir, "manifest.json"), "utf8"));
const mp = path.resolve("../output/style-samples/manifest.json");
const main = JSON.parse(readFileSync(mp, "utf8"));
main.nx = block;
writeFileSync(mp, JSON.stringify(main, null, 2) + "\n");
