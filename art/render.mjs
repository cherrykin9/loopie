// Renders art/index.html with Chrome and cuts it into public/icons and public/loopie.
// Usage: node art/render.mjs   (set CHROME if Chrome is somewhere else)
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp"; // comes with next

const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const root = join(import.meta.dirname, "..");
const tmp = mkdtempSync(join(tmpdir(), "loopie-art-"));
const page = `file://${join(root, "art/index.html")}`;
const run = (...args) =>
  execFileSync(chrome, ["--headless=new", `--user-data-dir=${tmp}/profile`, "--virtual-time-budget=5000", ...args, page], {
    encoding: "utf8",
    maxBuffer: 1e8,
    stdio: ["ignore", "pipe", "ignore"],
  });

const parts = [...run("--dump-dom").matchAll(/data-out="([^"]+)"[^>]*width="(\d+)" height="(\d+)" style="left:\s*(\d+)px;\s*top:\s*(\d+)px/g)]
  .map(([, out, width, height, left, top]) => ({ out, width: +width, height: +height, left: +left, top: +top }));
if (!parts.length) throw new Error("No drawings found in art/index.html");

const shot = join(tmp, "sheet.png");
const size = (edge, length) => Math.max(...parts.map((p) => p[edge] + p[length]));
run("--hide-scrollbars", "--default-background-color=00000000", `--window-size=${size("left", "width")},${size("top", "height") + 200}`, `--screenshot=${shot}`);

for (const dir of ["icons", "loopie"]) mkdirSync(join(root, "public", dir), { recursive: true });
for (const { out, ...box } of parts) {
  await sharp(shot).extract(box).webp({ quality: 85 }).toFile(join(root, "public", `${out}.webp`));
}
console.log(`Wrote ${parts.length} images. Sheet: ${shot}`);
