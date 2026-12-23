// Miniature YouTube 1280x720 (VID-063 ADA 2027). Usage: node thumb_yt.mjs
import fs from 'fs'; import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
const fd = '/root/.cache/hyperframes/fonts/league-gothic/';
const faces = fs.readdirSync(fd).filter(f => f.endsWith('.woff2')).map((f, i) => `@font-face{font-family:LG${i};src:url(data:font/woff2;base64,${fs.readFileSync(fd + f).toString('base64')})}`).join('');
const fam = fs.readdirSync(fd).filter(f => f.endsWith('.woff2')).map((_, i) => `LG${i}`).join(',');
const logo = 'data:image/png;base64,' + fs.readFileSync(new URL('../brand/logo_icon.png', import.meta.url)).toString('base64');
const html = `<html><head><style>${faces}
*{box-sizing:border-box;margin:0}body{width:1280px;height:720px;overflow:hidden;font-family:Inter,Arial,sans-serif;background:linear-gradient(120deg,#0B2A5E 0%,#0a4a86 55%,#0f8a9a 100%);position:relative;color:#fff}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.12) 2px,transparent 2px);background-size:34px 34px}
.glow{position:absolute;right:-120px;top:-100px;width:700px;height:700px;border-radius:50%;background:radial-gradient(#19D3C5aa,transparent 65%)}
.brand{position:absolute;left:48px;top:40px;display:flex;align-items:center;gap:16px;font-weight:800;font-size:38px}.brand img{width:70px;height:70px;border-radius:16px;background:#fff}.brand b{color:#19D3C5}
.t1{position:absolute;left:48px;top:150px;font-family:${fam};font-size:300px;line-height:.95;letter-spacing:2px;text-shadow:0 10px 30px rgba(0,20,60,.55)}
.t1 span{color:#FFD66B}
.pill{position:absolute;left:54px;top:500px;background:#19D3C5;color:#06284f;font-weight:900;font-size:50px;padding:14px 34px;border-radius:20px;box-shadow:0 10px 24px rgba(0,0,0,.3)}
.tags{position:absolute;left:54px;top:610px;display:flex;gap:14px;font-weight:800;font-size:30px}
.tags i{font-style:normal;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.35);padding:8px 20px;border-radius:14px}
.tags i.o{background:#E8912D;border-color:#E8912D;color:#fff}
.drop{position:absolute;right:34px;top:120px;filter:drop-shadow(0 18px 30px rgba(0,20,60,.5))}
.badge{position:absolute;right:46px;top:52px;font-weight:800;font-size:26px;color:#cfe3f5}
</style></head><body><div class="dots"></div><div class="glow"></div>
<div class="brand"><img src="${logo}"><span>Med<b>Essentiel</b></span></div>
<div class="t1">ADA <span>2027</span></div>
<div class="pill">Ce qui change vraiment</div>
<div class="tags"><i>Capteur CGM</i><i>SGLT2 · GLP-1</i><i class="o">Metformine : 3e ligne</i></div>
<svg class="drop" width="250" height="320" viewBox="0 0 140 180"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#19D3C5"/><stop offset="1" stop-color="#0274BB"/></linearGradient></defs><path d="M70 8 C 70 8, 12 80, 12 118 A 58 58 0 0 0 128 118 C 128 80, 70 8, 70 8 Z" fill="url(#g)"/><path d="M42 118 A 30 30 0 0 0 68 148" stroke="#fff" stroke-opacity=".5" stroke-width="7" fill="none" stroke-linecap="round"/><text x="70" y="132" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" fill="#fff">G</text></svg>
<div class="badge">Standards of Care in Diabetes 2027</div></body></html>`;
const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
await p.setContent(html); await p.waitForTimeout(400); await p.screenshot({ path: new URL('./thumbs/VID-063_yt.jpg', import.meta.url).pathname, type: 'jpeg', quality: 92 }); await b.close(); console.log('ok');
