import fs from "fs";
import path from "path";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const DIR = path.join(process.cwd(), "qa", "webkit-ring");
const ANGLES = [0, 40, 80, 120, 160, 200, 240, 280, 320];

function isDiffPixel(data, idx) {
  return data[idx] > 200 && data[idx + 1] < 120 && data[idx + 2] < 120;
}

function comps(w, h, data) {
  const n = w * h;
  const parent = new Int32Array(n);
  const sz = new Int32Array(n);
  for (let i = 0; i < n; i++) { parent[i] = i; sz[i] = 1; }
  function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
  function union(a, b) { a = find(a); b = find(b); if (a === b) return; if (sz[a] < sz[b]) [a, b] = [b, a]; parent[b] = a; sz[a] += sz[b]; }
  const isDiff = new Uint8Array(n);
  for (let i = 0, idx = 0; i < n; i++, idx += 4) { if (isDiffPixel(data, idx)) isDiff[i] = 1; }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (!isDiff[i]) continue;
      if (x > 0 && isDiff[i - 1]) union(i, i - 1);
      if (y > 0 && isDiff[i - w]) union(i, i - w);
    }
  }
  const comp = {};
  for (let i = 0; i < n; i++) {
    if (!isDiff[i]) continue;
    const r = find(i);
    if (!comp[r]) comp[r] = { minx: w, miny: h, maxx: 0, maxy: 0, size: 0 };
    const c = comp[r]; c.size++;
    if (i % w < c.minx) c.minx = i % w;
    if (i % w > c.maxx) c.maxx = i % w;
    if ((i - (i % w)) / w < c.miny) c.miny = (i - (i % w)) / w;
    if ((i - (i % w)) / w > c.maxy) c.maxy = (i - (i % w)) / w;
  }
  return Object.values(comp);
}

for (const angle of ANGLES) {
  const a = PNG.sync.read(fs.readFileSync(path.join(DIR, `chromium-${angle}.png`)));
  const b = PNG.sync.read(fs.readFileSync(path.join(DIR, `webkit-${angle}.png`)));
  const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height);
  const diff = new PNG({ width: w, height: h });
  pixelmatch(a.data, b.data, diff.data, w, h, { threshold: 0.15 });
  const bs = comps(w, h, diff.data).filter((c) => c.size > 400).sort((x, y) => y.size - x.size);
  console.log(`angle=${angle}: largeBlobs=${bs.length}`);
  for (const c of bs.slice(0, 5)) {
    const area = (c.maxx - c.minx + 1) * (c.maxy - c.miny + 1);
    const density = (c.size / area * 100).toFixed(1);
    console.log(`   size=${c.size} bbox=[${c.minx},${c.miny},${c.maxx},${c.maxy}] area=${area} density=${density}%`);
  }
}
