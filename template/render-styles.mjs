// Renders the 6 post-slide style samples (1 cover + 1 inner slide each, 1080x1350 PNG) with `npx remotion still`
// and writes ../output/style-samples/manifest.json
// usage: node render-styles.mjs [n ...]     e.g.  node render-styles.mjs 1 4   (only styles 1 and 4)
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const only = process.argv.slice(2).map(Number);
const styles = JSON.parse(readFileSync("styles.json", "utf8")).filter((s) => !only.length || only.includes(s.n));
const outRoot = path.resolve("../output/style-samples");
const handle = JSON.parse(readFileSync("page.json", "utf8")).handle;

const render = (composition, file) => {
  const r = spawnSync("npx", ["remotion", "still", "src/index.ts", composition, file, "--image-format=png", "--log=error"], { stdio: "inherit" });
  if (r.status !== 0) throw new Error(`render failed: ${composition}`);
};

const entries = [];
for (const s of styles) {
  const dir = path.join(outRoot, s.id);
  mkdirSync(dir, { recursive: true });
  for (const [type, comp] of [["cover", s.composition_cover], ["slide", s.composition_slide]]) {
    const file = path.join(dir, `${type}.png`);
    render(comp, file);
    entries.push({
      style: s.n,
      style_id: s.id,
      name_fa: s.name_fa,
      name_en: s.name_en,
      type,
      composition: comp,
      file: path.relative(path.resolve(".."), file).replaceAll("\\", "/"),
      size: "1080x1350",
      bytes: statSync(file).size,
    });
    console.log(`${comp} -> ${file}`);
  }
}

const manifest = {
  page: handle,
  generated: new Date().toISOString().slice(0, 10),
  topic: "تست هوش مصنوعی (محتوای نمونه — نام مدل‌ها و نمره‌ها فقط برای بررسی طراحی است)",
  fonts: { display: "Edameh", text: "IRANSansX" },
  render_command: "npx remotion still src/index.ts <composition-id> <out.png>",
  styles: styles.map(({ n, id, name_fa, name_en, component, inspired_by, best_for, composition_cover, composition_slide }) => ({
    n, id, name_fa, name_en, component: `template/src/styles/${component}`, inspired_by, best_for, composition_cover, composition_slide,
  })),
  files: entries,
};
// merge with an existing manifest when only some styles were re-rendered
try {
  const prev = JSON.parse(readFileSync(path.join(outRoot, "manifest.json"), "utf8"));
  if (only.length) {
    manifest.styles = [...prev.styles.filter((p) => !only.includes(p.n)), ...manifest.styles].sort((a, b) => a.n - b.n);
    manifest.files = [...prev.files.filter((p) => !only.includes(p.style)), ...manifest.files].sort((a, b) => a.style - b.style);
  }
} catch {}
writeFileSync(path.join(outRoot, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log("manifest.json written");
