import fs from "fs";
import path from "path";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const DIR = path.join(process.cwd(), "qa", "webkit-ring");
const ANGLES = [0, 40, 80, 120, 160, 200, 240, 280, 320];

// A pixel counts as different when pixelmatch painted it red in the diff image.
function isDiffPixel(data, idx) {
  return data[idx] > 200 && data[idx + 1] < 120 && data[idx + 2] < 120;
}

function analyze(w, h, data) {
  const n = w * h;
  const parent = new Int32Array(n);
  const sz = new Int32Array(n);
  for (let i = 0; i < n; i++) { parent[i] = i; sz[i] = 1; }
  function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
  function union(a, b) { a = find(a); b = find(b); if (a === b) return; if (sz[a] < sz[b]) [a, b] = [b, a]; parent[b] = a; sz[a] += sz[b]; }

  const isDiff = new Uint8Array(n);
  let diffCount = 0;
  for (let i = 0, idx = 0; i < n; i++, idx += 4) {
    if (isDiffPixel(data, idx)) { isDiff[i] = 1; diffCount++; }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (!isDiff[i]) continue;
      if (x > 0 && isDiff[i - 1]) union(i, i - 1);
      if (y > 0 && isDiff[i - w]) union(i, i - w);
    }
  }
  const comp = {};
  for (let i = 0; i < n; i++) { if (isDiff[i]) { const r = find(i); comp[r] = (comp[r] || 0) + 1; } }
  const sizes = Object.values(comp);
  const large = sizes.filter((s) => s > 400).sort((a, b) => b - a);
  return {
    diffCount, total: n, pct: (diffCount / n) * 100,
    numBlobs: sizes.length, largeBlobs: large.length, largeSizes: large, maxBlob: sizes.length ? Math.max(...sizes) : 0,
  };
}

for (const angle of ANGLES) {
  const a = PNG.sync.read(fs.readFileSync(path.join(DIR, `chromium-${angle}.png`)));
  const b = PNG.sync.read(fs.readFileSync(path.join(DIR, `webkit-${angle}.png`)));
  const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height);
  const diff = new PNG({ width: w, height: h });
  const count = pixelmatch(a.data, b.data, diff.data, w, h, { threshold: 0.15 });
  const r = analyze(w, h, diff.data);
  console.log(`angle=${angle}: diff=${r.diffCount}/${r.total} (${r.pct.toFixed(2)}%) | blobs=${r.numBlobs} large>400=${r.largeBlobs} maxBlob=${r.maxBlob} largeSizes=[${r.largeSizes.join(",")}]`);
}
