// Render every composition whose id starts with a prefix, bundling once.
// node render_folder.mjs ep002- ../episodes/ep002/renders/remotion [id ...]
// COPY_TO=<dir>: copy each finished render there at once (Colab: Drive), so a closed tab loses at most one shot.
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition, getCompositions } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
import "./ensure_static.mjs";

const [prefix, outDir, ...only] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const chromiumOptions = { gl: process.env.REMOTION_GL || "angle" }; // Colab CPU: REMOTION_GL=swangle
const chromeMode = process.env.REMOTION_CHROME_MODE || "headless-shell"; // angle-egl needs chrome-for-testing
const ids = (await getCompositions(serveUrl, { chromiumOptions, chromeMode }))
  .map((c) => c.id)
  .filter((id) => id.startsWith(prefix) && (only.length === 0 || only.includes(id)));
for (const id of ids) {
  const t = Date.now();
  // "-ovl" ids are overlays (e.g. SubscribeBanner): ProRes 4444 .mov with alpha and their own sound
  const ovl = id.endsWith("-ovl");
  const file = `${id}.${ovl ? "mov" : "mp4"}`;
  if (process.env.SKIP_EXISTING && fs.existsSync(path.join(outDir, file))) { console.log(`SKIP ${id}`); continue; }
  const composition = await selectComposition({ serveUrl, id, chromiumOptions, chromeMode });
  const enc = ovl
    ? { codec: "prores", proResProfile: "4444", pixelFormat: "yuva444p10le", imageFormat: "png", muted: false }
    : { codec: "h264", x264Preset: "veryfast", crf: 18, muted: true }; // shots are re-encoded by rough_cut.py; a fast encode frees the 2 Colab CPUs for drawing
  await renderMedia({ serveUrl, composition, chromiumOptions, chromeMode, ...enc,
    concurrency: Number(process.env.REMOTION_CONCURRENCY) || null,
    timeoutInMilliseconds: 300000, // maps parse the Natural Earth 10m files on a 2-CPU Colab: well over the 30 s default
    outputLocation: path.join(outDir, file) });
  if (process.env.COPY_TO) {
    fs.mkdirSync(process.env.COPY_TO, { recursive: true });
    const dst = path.join(process.env.COPY_TO, file);
    fs.copyFileSync(path.join(outDir, file), `${dst}.part`);
    fs.renameSync(`${dst}.part`, dst);
  }
  console.log(`RENDERED ${id} ${composition.durationInFrames}f ${((Date.now() - t) / 1000).toFixed(0)}s`);
}
