// Visuels Daily v2 (plus lisibles) : node render2.mjs semaine-02.json [id ...]  -> img2/<id>.png (1080x1350)
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
const dir = path.dirname(new URL(import.meta.url).pathname);
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(dir, '../brand/logo_icon.png')).toString('base64');
const fd = '/root/.cache/hyperframes/fonts/league-gothic/';
const faces = fs.readdirSync(fd).filter(f => f.endsWith('.woff2')).map((f, i) => `@font-face{font-family:LG${i};src:url(data:font/woff2;base64,${fs.readFileSync(fd + f).toString('base64')})}`).join('');
const fam = fs.readdirSync(fd).filter(f => f.endsWith('.woff2')).map((_, i) => `LG${i}`).join(',');
const [file, ...only] = process.argv.slice(2); const posts = JSON.parse(fs.readFileSync(path.join(dir, file || 'semaine-02.json')));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const ICON = t => /QUIZ|CAS CLINIQUE/.test(t) ? '?' : /CORRECTION|RÉSUMÉ/.test(t) ? '✓' : /SAVIEZ/.test(t) ? '!' : '+';
const COL = ['#2F80ED', '#13A8A8', '#E8912D', '#8B5CF6'];
const hl = t => { const w = esc(t).split(' '); const k = Math.max(1, Math.round(w.length * .4)); return w.slice(0, -k).join(' ') + (w.length > k ? ' ' : '') + `<span class="t">${w.slice(-k).join(' ')}</span>`; };
const html = p => `<html><head><style>${faces}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:Inter,'Segoe UI',Arial,sans-serif;color:#0B2A5E;background:linear-gradient(180deg,#F7FAFF,#EAF2FC)}
.bl{position:absolute;border-radius:50%;filter:blur(2px)}.b1{width:640px;height:640px;right:-220px;top:-230px;background:radial-gradient(circle,#B9E9E4,#C9D9F7 70%)}.b2{width:560px;height:560px;left:-240px;bottom:-250px;background:radial-gradient(circle,#CFE2FA,#D3F1EE 70%)}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(19,168,168,.16) 3px,transparent 3.5px);background-size:54px 54px;-webkit-mask-image:linear-gradient(90deg,#000,transparent 40%,transparent 70%,#000)}
.wrap{position:absolute;inset:0;padding:44px 64px 36px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:14px;font-weight:800;font-size:34px}.brand img{width:60px;border-radius:14px}.brand b{color:#13A8A8}
.badge{display:flex;align-items:center;margin-top:22px}.q{width:92px;height:92px;border-radius:50%;background:linear-gradient(160deg,#FFC93C,#F0A21A);color:#fff;font-weight:900;font-size:64px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(240,162,26,.45);z-index:2}
.pill{margin-left:-26px;background:linear-gradient(90deg,#0B2A5E,#143C80);color:#fff;font-weight:900;font-size:42px;letter-spacing:2px;padding:16px 36px 16px 48px;border-radius:0 60px 60px 0;box-shadow:0 10px 24px rgba(11,42,94,.3)}
.tag{margin-top:14px;font-size:30px;font-weight:700;color:#13A8A8}
h1{flex:none;margin-top:12px;font-family:${fam},Inter;font-weight:400;text-transform:uppercase;line-height:.98;letter-spacing:.5px}h1 .t{color:#13A8A8}
.ul{width:210px;height:12px;border-radius:8px;background:#13A8A8;margin-top:14px}
.main{flex:1;min-height:0;display:flex;flex-direction:column;gap:14px;margin-top:16px;justify-content:center}
.card{background:#fff;border-radius:28px;padding:24px 32px;box-shadow:0 14px 40px rgba(11,42,94,.10);border-left:12px solid #13A8A8;line-height:1.38;font-size:38px;font-weight:500}
.opt{display:flex;align-items:center;gap:26px;background:#fff;border-radius:26px;padding:14px 24px;box-shadow:0 10px 30px rgba(11,42,94,.10);font-size:38px;font-weight:700;line-height:1.22}
.opt i{flex:none;width:76px;height:76px;border-radius:50%;color:#fff;font-style:normal;font-weight:900;font-size:44px;display:flex;align-items:center;justify-content:center}
.og{display:flex;flex-direction:column;gap:14px}.og.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}.og.two .opt{padding:14px 16px;gap:14px;font-size:32px}.og.two .opt i{width:60px;height:60px;font-size:34px}.bul{display:flex;align-items:flex-start;gap:22px;background:#fff;border-radius:26px;padding:16px 24px;box-shadow:0 10px 30px rgba(11,42,94,.10);font-size:36px;font-weight:600;line-height:1.28}.bul i{flex:none;width:52px;height:52px;border-radius:50%;background:#13A8A8;color:#fff;font-style:normal;font-weight:900;font-size:30px;display:flex;align-items:center;justify-content:center;margin-top:2px}
.cta{margin-top:12px;background:linear-gradient(90deg,#13A8A8,#0E8F9A);color:#fff;font-weight:800;font-size:34px;line-height:1.25;padding:16px 30px;border-radius:24px;text-align:center}
.note{margin-top:14px;font-size:23px;color:#5a6f93;text-align:center;line-height:1.3}
</style></head><body><div class="bl b1"></div><div class="bl b2"></div><div class="dots"></div>
<div class="wrap"><div class="brand"><img src="${logo}">Med<b>Essentiel</b></div>
<div class="badge"><div class="q">${ICON(p.type)}</div><div class="pill">${esc(p.type)}</div></div>
<div class="tag">${esc(p.tag)}</div><h1 id="h">${hl(p.title)}</h1><div class="ul"></div>
<div class="main" id="m">${p.body ? `<div class="card" id="c">${esc(p.body)}</div>` : ''}${p.options ? `<div class="og${p.body ? ' two' : ''}">` : ''}${(p.options || []).map((o, i) => `<div class="opt"><i style="background:${COL[i]}">${'ABCD'[i]}</i><span>${esc(o.replace(/^[A-D][\.\)\-:]\s*/, ''))}</span></div>`).join('')}${p.options ? '</div>' : ''}${(p.bullets || []).map((o, i) => `<div class="bul"><i>${i + 1}</i><span>${esc(o.replace(/^[0-9A-Z][\.\)\-:]\s*/, ''))}</span></div>`).join('')}</div>
<div class="cta">${esc(p.cta)}</div><div class="note">${esc(p.note)}</div></div>
<script>
window.fit=async()=>{await document.fonts.ready;
const h=document.getElementById('h');const wrap=document.querySelector('.wrap');const m=document.getElementById('m');
let s=120;h.style.fontSize=s+'px';let n=0;
while(h.scrollHeight>(m.querySelector('.card')&&m.querySelector('.og')?170:240)&&s>50&&n++<60){s-=3;h.style.fontSize=s+'px'}
h.style.flex='none';h.style.height=h.scrollHeight+'px';
const els=[...m.querySelectorAll('.card,.bul')];let f=38;n=0;
function setf(v){els.forEach(e=>{e.style.fontSize=v+'px'})}
function over(){return m.scrollHeight>m.clientHeight+2}
els.forEach(e=>e.style.flex='none');m.querySelectorAll('.og').forEach(e=>e.style.flex='none');
while(over()&&f>26&&n++<40){f-=1;setf(f)}
window.__s=[s,f,getComputedStyle(h).fontSize,h.scrollHeight,m.scrollHeight,m.clientHeight];};
</script></body></html>`;
fs.mkdirSync(path.join(dir, 'img2'), { recursive: true });
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (const p of posts) { if (only.length && !only.includes(p.id)) continue; await pg.setContent(html(p)); await pg.evaluate(()=>window.fit()); await pg.waitForTimeout(100); await pg.screenshot({ path: path.join(dir, 'img2', p.id + '.png') }); console.log('ok', p.id, await pg.evaluate(()=>window.__s)); }
await b.close();
