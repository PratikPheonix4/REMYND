import { webkit, chromium } from "playwright";
import fs from "fs";
import { PNG } from "pngjs";
const BASE = "http://localhost:4173";
const ANGLES = [0, 40, 80, 120, 160, 200, 240, 280, 320];
function isBg(r,g,b){return Math.abs(r-251)<14&&Math.abs(g-250)<14&&Math.abs(b-247)<14;}
function sample(img,cx,cy){const x=Math.min(Math.max(Math.round(cx),0),img.width-1);const y=Math.min(Math.max(Math.round(cy),0),img.height-1);const i=(y*img.width+x)*4;return {r:img.data[i],g:img.data[i+1],b:img.data[i+2]};}
(async()=>{
const wkB=await webkit.launch(), chB=await chromium.launch();
try{
for(const angle of ANGLES){
  const wkP=await wkB.newPage(); await wkP.setViewportSize({width:1280,height:800});
  await wkP.goto(`${BASE}/?angle=${angle}&still`,{waitUntil:"networkidle"}); await wkP.waitForTimeout(700);
  const wkBuf=await wkP.locator(".scene").screenshot();
  const strips=await wkP.locator(".st").elementHandles();
  const info=[];
  for(const st of strips){
    const box=await st.boundingBox();
    const pnl=await st.evaluateHandle(n=>n.closest(".pnl"));
    const phi=pnl?await pnl.evaluate(n=>n.getAttribute("data-phi")):null;
    const hasBk=pnl?await pnl.evaluate(n=>n.classList.contains("bk")):false;
    info.push({box,phi:phi?parseFloat(phi):null,hasBk});
  }
  await wkP.close();
  const chP=await chB.newPage(); await chP.setViewportSize({width:1280,height:800});
  await chP.goto(`${BASE}/?angle=${angle}&still`,{waitUntil:"networkidle"}); await chP.waitForTimeout(700);
  const chBuf=await chP.locator(".scene").screenshot(); await chP.close();
  const wk=PNG.sync.read(wkBuf), ch=PNG.sync.read(chBuf);
  let bad=0;
  const rows=[];
  for(const s of info){
    if(!s.box||s.box.width<1||s.box.height<1) continue;
    const cx=Math.round(s.box.x+s.box.width/2), cy=Math.round(s.box.y+s.box.height/2);
    const w=sample(wk,cx,cy), c=sample(ch,cx,cy);
    const wkE=isBg(w.r,w.g,w.b), chE=isBg(c.r,c.g,c.b);
    if(wkE&&!chE){bad++; rows.push(`CH_MISSING phi=${s.phi} world=${(s.phi+angle).toFixed(1)} bk=${s.hasBk} boxW=${s.box.width} boxH=${s.box.height} cx=${cx} cy=${cy} wk=[${w.r},${w.g},${w.b}] ch=[${c.r},${c.g},${c.b}]`);}
    else if(!wkE&&chE){bad++; rows.push(`WK_MISSING phi=${s.phi} world=${(s.phi+angle).toFixed(1)} bk=${s.hasBk} boxW=${s.box.width} boxH=${s.box.height} cx=${cx} cy=${cy} wk=[${w.r},${w.g},${w.b}] ch=[${c.r},${c.g},${c.b}]`);}
  }
  console.log(`\nangle=${angle}: totalBad=${bad}`);
  for(const r of rows) console.log("   "+r);
}
}finally{await wkB.close();await chB.close();}
})();
