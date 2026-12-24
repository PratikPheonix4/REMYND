import fs from "fs";
import path from "path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const DIR = path.join(process.cwd(), "qa", "webkit-ring");
const OUT = path.join(process.cwd(), "qa", "webkit-ring", "diffs");
fs.mkdirSync(OUT, { recursive: true });

for (const angle of [0, 40, 80, 120, 160, 200, 240, 280, 320]) {
  const a = PNG.sync.read(fs.readFileSync(path.join(DIR, `chromium-${angle}.png`)));
  const b = PNG.sync.read(fs.readFileSync(path.join(DIR, `webkit-${angle}.png`)));
  const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height);
  const diff = new PNG({ width: w, height: h });
  const count = pixelmatch(a.data, b.data, diff.data, w, h, { threshold: 0.15 });
  fs.writeFileSync(path.join(OUT, `diff-${angle}.png`), PNG.sync.write(diff));
  console.log(`angle=${angle}: diff=${count}/${w * h} (${((count / (w * h)) * 100).toFixed(2)}%)`);
}
