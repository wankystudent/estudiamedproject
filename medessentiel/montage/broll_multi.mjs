// B-roll Pixabay par scène : node broll_multi.mjs <projDir> <clipsDir> <mapping.json>
// mapping.json : { "s0":[ids], ... } ; une scène longue (>28 s) est coupée en segments (un clip chacun, boucle si besoin).
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
const [proj, clips, mapf] = process.argv.slice(2);
const map = JSON.parse(fs.readFileSync(mapf, 'utf8'));
const out = path.join(proj, 'assets/br'); fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) fs.unlinkSync(path.join(out, f));
let html = fs.readFileSync(path.join(proj, 'index.html'), 'utf8');
html = html.replace(/<!--BR-->[\s\S]*?<!--\/BR-->\n?/g, '').replace(/<style id="brollcss">[\s\S]*?<\/style>\n?/g, '');
const sc = [...html.matchAll(/<div id="(s\d+)" class="clip scene" data-start="([\d.]+)" data-duration="([\d.]+)"/g)];
let tags = '', jobs = [], dark = [];
for (const [, id, st, du] of sc) {
  const ids = map[id]; if (!ids) continue;
  const isDark = id === 's0' || id === 's1'; if (isDark) dark.push(id);
  const start = +st, dur = +du, n = Math.max(ids.length, dur > 28 ? 2 : 1);
  const seg = dur / n;
  for (let k = 0; k < n; k++) {
    const cid = ids[k % ids.length], f = `${id}_${k}.mp4`, s0 = start + k * seg;
    jobs.push([cid, f, seg + 0.3]);
    tags += `<video class="clip" data-start="${s0.toFixed(2)}" data-duration="${seg.toFixed(2)}" data-track-index="0" muted playsinline src="assets/br/${f}" style="position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover;z-index:0"></video>\n`;
  }
  const bg = isDark ? 'linear-gradient(180deg,rgba(6,41,92,.40) 0%,rgba(3,22,52,.70) 100%)'
    : 'linear-gradient(180deg,rgba(238,244,249,.90) 0%,rgba(238,244,249,.72) 45%,rgba(238,244,249,.50) 100%)';
  tags += `<div class="clip" data-start="${start.toFixed(2)}" data-duration="${dur.toFixed(2)}" data-track-index="5" style="position:absolute;inset:0;z-index:1;background:${bg}"></div>\n`;
}
await Promise.all(jobs.map(([cid, f, d]) => new Promise((res, rej) => {
  const p = path.join(clips, cid + '.mp4');
  import('child_process').then(({ execFile }) => execFile('ffmpeg', ['-nostdin', '-v', 'error', '-y', '-stream_loop', '-1', '-i', p, '-t', String(d), '-an',
    '-vf', 'crop=ih*9/16:ih:(iw-ih*9/16)*0.5:0,scale=720:1280,fps=24,format=yuv420p', '-c:v', 'libx264', '-crf', '27', '-preset', 'veryfast', '-movflags', '+faststart', path.join(out, f)], e => e ? rej(e) : res()));
})));
const css = '.scene{z-index:2}.cap,#wave{z-index:4}' + dark.map(s => `#${s} .dk`).join(',') + '{background:transparent!important}';
html = html.replace('</head>', `<style id="brollcss">${css}</style></head>`);
html = html.replace(/(<div id="root"[^>]*>)/, `$1\n<!--BR-->\n${tags}<!--/BR-->`);
fs.writeFileSync(path.join(proj, 'index.html'), html);
console.log('B-roll:', jobs.length, 'clips sur', sc.length, 'scènes');
