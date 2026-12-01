// Render many "Yazıyor..." compositions with one bundle (much faster than one `npx remotion render` each).
//   node scripts/yaziyor_render.mjs Y13KiraZammi:y13-kira-zammi Y14DiyetListesi:y14-diyet-listesi ...
// Writes out/<folder>.mp4 (compressed to at most 3 MB). Set BROWSER=/path/to/chrome to use an installed browser instead of downloading one.
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import { renameSync, statSync } from "node:fs";
import path from "node:path";

// Chat videos are mostly still, so x264 at CRF 26-30 keeps 1080p text crisp at about 2-3 MB:
// small enough for the Google Drive connector (about 3.1 MB per file).
const SINIR = 3_000_000;
const sikistir = (dosya) => {
  for (const crf of [26, 28, 30, 33]) {
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", dosya, "-c:v", "libx264", "-preset", "slow",
      "-crf", String(crf), "-tune", "animation", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k",
      "-movflags", "+faststart", dosya + ".k.mp4"]);
    if (statSync(dosya + ".k.mp4").size <= SINIR) break;
  }
  renameSync(dosya + ".k.mp4", dosya);
};

const browserExecutable = process.env.BROWSER || null;
// Same settings as remotion.config.ts (the Node APIs do not read it).
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), rspack: true });
for (const arg of process.argv.slice(2)) {
  const [id, klasor] = arg.split(":");
  const composition = await selectComposition({ serveUrl, id, browserExecutable });
  await renderMedia({
    serveUrl, composition, codec: "h264", imageFormat: "jpeg", outputLocation: `out/${klasor}.mp4`, browserExecutable,
  });
  sikistir(`out/${klasor}.mp4`);
  console.log(`out/${klasor}.mp4 ${(statSync(`out/${klasor}.mp4`).size / 1e6).toFixed(1)} MB (${(composition.durationInFrames / composition.fps).toFixed(1)} s)`);
}
