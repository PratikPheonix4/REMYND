import fs from "fs";
import path from "path";
import { PNG } from "pngjs";

const DIR = path.join(process.cwd(), "qa", "webkit-ring");
const ANGLES = [40, 80, 120, 160, 200, 240, 280, 320];
const CENTROIDS = {
  40: [{cx:640,cy:689},{cx:579,cy:582},{cx:738,cy:582},{cx:496,cy:689},{cx:814,cy:737}],
  80: [{cx:828,cy:689},{cx:521,cy:693},{cx:370,cy:590},{cx:630,cy:590}],
  120: [{cx:689,cy:683},{cx:497,cy:589},{cx:719,cy:590},{cx:388,cy:675},{cx:917,cy:690}],
  160: [{cx:737,cy:590},{cx:535,cy:675},{cx:645,cy:674},{cx:390,cy:593},{cx:893,cy:693}],
  200: [{cx:636,cy:674},{cx:786,cy:590},{cx:747,cy:675},{cx:419,cy:592},{cx:874,cy:590}],
  240: [{cx:600,cy:593},{cx:642,cy:676},{cx:891,cy:676},{cx:545,cy:752},{cx:396,cy:732}],
  280: [{cx:477,cy:752},{cx:805,cy:592},{cx:685,cy:752}],
  320: [{cx:660,cy:733},{cx:579,cy:582},{cx:499,cy:689},{cx:789,cy:752},{cx:930,cy:592}],
};

function sample(img, cx, cy) {
  const x = Math.min(Math.max(Math.round(cx), 0), img.width - 1);
  const y = Math.min(Math.max(Math.round(cy), 0), img.height - 1);
  const i = (y * img.width + x) * 4;
  return { r: img.data[i], g: img.data[i+1], b: img.data[i+2], a: img.data[i+3] };
}

for (const angle of ANGLES) {
  const c = PNG.sync.read(fs.readFileSync(path.join(DIR, `chromium-${angle}.png`)));
  const wk = PNG.sync.read(fs.readFileSync(path.join(DIR, `webkit-${angle}.png`)));
  console.log(`angle=${angle} size=${c.width}x${c.height}`);
  for (const {cx, cy} of (CENTROIDS[angle] || [])) {
    const cc = sample(c, cx, cy);
    const ww = sample(wk, cx, cy);
    const same = cc.r===ww.r && cc.g===ww.g && cc.b===ww.b;
    console.log(`   (${cx},${cy}) chrom=[${cc.r},${cc.g},${cc.b}] | webkit=[${ww.r},${ww.g},${ww.b}] ${same?'SAME':'DIFFER'}`);
  }
}
