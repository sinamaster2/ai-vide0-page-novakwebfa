// Fast re-render of any composition ids into their sample folders (bundles once).
// usage: node render-ids.mjs style1-cover style2-slide x10-black-hero-nova ...   (use "all-extras" / "all-styles" for groups)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { readFileSync } from "node:fs";
import path from "node:path";
const root = path.resolve("../output/style-samples");
const styles = JSON.parse(readFileSync("styles.json", "utf8"));
const extras = JSON.parse(readFileSync("extras.json", "utf8"));
let ids = process.argv.slice(2);
if (ids.includes("all-extras")) ids = ids.filter((i) => i !== "all-extras").concat(extras.map((e) => e.composition));
if (ids.includes("all-styles")) ids = ids.filter((i) => i !== "all-styles").concat(styles.flatMap((s) => [s.composition_cover, s.composition_slide]));
const outFor = (id) => {
  const m = id.match(/^style(\d)-(cover|slide)$/);
  if (m) return path.join(root, styles.find((s) => s.n === +m[1]).id, `${m[2]}.png`);
  return path.join(root, "extras", `${id}.png`);
};
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
for (const id of ids) {
  const composition = await selectComposition({ serveUrl, id, logLevel: "error" });
  await renderStill({ composition, serveUrl, output: outFor(id), imageFormat: "png", logLevel: "error" });
  console.log(id);
}
