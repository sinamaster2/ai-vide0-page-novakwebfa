// Renders the 24 extra layouts (1080x1350 PNG, 1 sample each) with `npx remotion still`
// and writes ../output/style-samples/extras/manifest.json (+ merges an "extras" block into ../output/style-samples/manifest.json)
// usage: node render-extras.mjs [n ...]     e.g.  node render-extras.mjs 3 9   (only layouts 3 and 9)
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const only = process.argv.slice(2).map(Number);
const all = JSON.parse(readFileSync("extras.json", "utf8"));
const list = all.filter((s) => !only.length || only.includes(s.n));
const root = path.resolve("../output/style-samples");
const dir = path.join(root, "extras");
mkdirSync(dir, { recursive: true });

for (const s of list) {
  const file = path.join(dir, `${s.id}.png`);
  const r = spawnSync("npx", ["remotion", "still", "src/index.ts", s.composition, file, "--image-format=png", "--log=error"], { stdio: "inherit" });
  if (r.status !== 0) throw new Error(`render failed: ${s.composition}`);
  console.log(`${s.composition} -> ${file}`);
}

const files = all.map((s) => {
  const rel = `output/style-samples/extras/${s.id}.png`;
  let bytes = 0;
  try { bytes = statSync(path.resolve("..", rel)).size; } catch {}
  return { n: s.n, id: s.id, group: s.group, name_fa: s.name_fa, name_en: s.name_en, best_for: s.best_for, inspired_by: s.inspired_by, composition: s.composition, file: rel, size: "1080x1350", bytes };
});
const block = { count: files.length, render_command: "npx remotion still src/index.ts <composition-id> <out.png>", source: "template/src/styles/extra/", registry: "template/src/styles/extra/registry.tsx", layouts: files };
writeFileSync(path.join(dir, "manifest.json"), JSON.stringify(block, null, 2) + "\n");
const mp = path.join(root, "manifest.json");
const main = JSON.parse(readFileSync(mp, "utf8"));
main.extras = block;
writeFileSync(mp, JSON.stringify(main, null, 2) + "\n");
console.log("manifests written");
