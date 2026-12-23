// Renders the news cards to ../final/<id>.mp4, or with --reels the Reels versions to ../reels/<id>.mp4
// usage: node render.mjs [--reels] [id-prefix ...]
//        node render.mjs [--reels] --still=0,60,120 [id-prefix ...]   (single frames, to check the layout)
//        --guides draws the Reels safe area. The Reels need their footage first: node cut-reels.mjs
import { bundle } from "@remotion/bundler";
import { ensureBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const reels = args.includes("--reels");
const stills = args.find((a) => a.startsWith("--still="))?.split("=")[1].split(",").map(Number);
const only = args.filter((a) => !a.startsWith("--"));
const items = JSON.parse(readFileSync(reels ? "reels.json" : "stories.json", "utf8"))
  .filter((s) => !only.length || only.some((p) => s.id.startsWith(p)));

const outDir = path.resolve(stills ? ".cache/stills" : reels ? "../reels" : "../final");
mkdirSync(outDir, { recursive: true });

await ensureBrowser();
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const inputProps = args.includes("--guides") ? { guides: true } : {};
const cache = { offthreadVideoCacheSizeInBytes: (reels ? 128 : 256) * 1024 * 1024 };

for (const { id } of items) {
  const composition = await selectComposition({ serveUrl, id: reels ? `reel-${id}` : id, inputProps });
  if (stills) {
    for (const frame of stills) {
      await renderStill({ composition, serveUrl, inputProps, frame, output: `${outDir}/${composition.id}-${frame}.png`, ...cache });
    }
  } else {
    await renderMedia({
      composition,
      serveUrl,
      inputProps,
      codec: "h264",
      crf: 18,
      x264Preset: reels ? "medium" : "slow", // 1080x1920 with "slow" needs more than 2 GB of memory
      pixelFormat: "yuv420p",
      colorSpace: "bt709",
      imageFormat: "jpeg",
      jpegQuality: 95,
      audioBitrate: "192k",
      concurrency: reels ? 1 : 2,
      outputLocation: `${outDir}/${id}.mp4`,
      ...cache,
    });
  }
  console.log(`${composition.id}: done`);
}
