import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
const dir = path.dirname(new URL(import.meta.url).pathname);
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(dir,'../brand/logo_icon.png')).toString('base64');
const posts = JSON.parse(fs.readFileSync(path.join(dir, process.argv[2] || 'semaine-01.json')));
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const html = p => `<html><body style="margin:0"><style>
*{box-sizing:border-box}body{width:1080px;height:1350px;background:#EEF4FB;font-family:Inter,Segoe UI,Arial,sans-serif;color:#0B2A5E;position:relative;overflow:hidden}
.top{display:flex;align-items:center;gap:16px;padding:48px 64px 0}.top img{width:64px;border-radius:14px}.top span{font-size:36px;font-weight:700}.top b{color:#13A8A8}
.chip{display:inline-block;margin:44px 64px 0;background:#0B2A5E;color:#fff;font-size:34px;font-weight:800;padding:12px 26px;border-radius:12px;letter-spacing:1px}
.tag{margin:18px 64px 0;color:#13A8A8;font-size:30px;font-weight:600}
h1{margin:22px 64px 0;font-size:58px;line-height:1.1}
.body{margin:24px 64px 0;font-size:36px;line-height:1.35}
.box{margin:30px 64px 0;background:#061B3E;color:#fff;border-radius:26px;padding:30px 36px}
.box div{font-size:36px;line-height:1.3;margin:14px 0}.box div:first-letter{color:#2BD3C4;font-weight:800}
.sm div{font-size:30px;margin:10px 0}.sm div:first-letter{color:inherit;font-weight:inherit}.cta{position:absolute;left:64px;right:64px;bottom:150px;background:#0B2A5E;color:#fff;font-size:34px;font-weight:700;border-radius:20px;padding:24px 30px;text-align:center}
.note{position:absolute;left:64px;right:64px;bottom:60px;font-size:24px;color:#4a5f82;text-align:center}
</style>
<div class="top"><img src="${logo}"><span>Med<b>Essentiel</b></span></div>
<div class="chip">${esc(p.type)}</div><div class="tag">${esc(p.tag)}</div><h1>${esc(p.title)}</h1>
${p.body?`<div class="body">${esc(p.body)}</div>`:''}
${p.options?`<div class="box">${p.options.map(o=>`<div>${esc(o)}</div>`).join('')}</div>`:''}
${p.bullets?`<div class="box sm">${p.bullets.map(o=>`<div>${esc(o)}</div>`).join('')}</div>`:''}
<div class="cta">${esc(p.cta)}</div><div class="note">${esc(p.note)}</div></body></html>`;
fs.mkdirSync(path.join(dir,'img'),{recursive:true});
const b = await chromium.launch(); const pg = await b.newPage({viewport:{width:1080,height:1350}});
for (const p of posts){ await pg.setContent(html(p)); await pg.screenshot({path:path.join(dir,'img',p.id+'.png')}); console.log('ok',p.id); }
await b.close();
