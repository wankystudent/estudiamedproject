#!/usr/bin/env python3
"""Génère montage/epNN/scenes_epNN.mjs + ph.txt depuis une spec compacte (cartes pédagogiques MedEssentiel).
Usage: gen_scenes.py spec.json ; spec = {ep, nom, hook:[g,d], titre, cartes:[{ph,chip,titre,rows:[[a,b,couleur]],red}], retenez:[..], ph_retenez, sources}"""
import json, sys, os
sp = json.load(open(sys.argv[1], encoding='utf-8')); ep = sp['ep']
M = os.path.dirname(os.path.abspath(__file__)); d = f'{M}/ep{ep}'; os.makedirs(d, exist_ok=True)
C = {'t': 'TEAL', 'r': 'RED', 'g': 'GREEN', 'o': 'OR'}
js = lambda s: s.replace('\\', '\\\\').replace("'", "\\'")
L = []; PH = []; n = 0
def sid(): 
    global n; n += 1; return f'x{n:02d}'
a = sid(); L.append(f"{a}: hookScene(`{sp['hook'][0]}`, `{sp['hook'][1]}`),"); PH.append(f'{a}=x')
a = sid(); L.append(f"{a}: `${{brand}}\n <div style=\"position:absolute;left:34px;top:330px;width:400px\"><div style=\"font-size:30px;font-weight:700;color:${{TEAL}};letter-spacing:2px\">MEDESSENTIEL</div><div style=\"font-size:48px;font-weight:900;line-height:1.1;margin-top:14px\">La médecine, clairement expliquée</div></div>\n <div style=\"position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1\">{sp['titre']}</div>`,"); PH.append(f'{a}=Bienvenue_sur_MedEssentiel')
for c in sp['cartes']:
    a = sid(); rows = '+'.join(f"pr('{js(r[0])}','{js(r[1])}','',{C[r[2]]})" for r in c['rows'])
    L.append(f"{a}: card('{js(c['chip'])}', '{js(c['titre'])}', {rows}{', true' if c.get('red') else ''}),"); PH.append(f"{a}={c['ph'].replace(' ','_')}")
a = sid(); items = ','.join(f"['{js(t)}',{C[col]}]" for t, col in sp['retenez'])
L.append(f"{a}: card('À RETENIR', '{sp['retenez_titre']}', [{items}].map(([t,c],i)=>`<div class=\"row\" style=\"margin:10px 0;align-items:center\"><div style=\"font-size:44px;font-weight:900;color:${{c}};min-width:60px\">${{i+1}}</div><div style=\"font-size:36px;font-weight:800\">${{t}}</div></div>`).join('')),"); PH.append(f"{a}={sp['ph_retenez']}")
a = sid(); L.append(f"{a}: outroScene(`{sp['sources']}<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),"); PH.append(f'{a}=Cette_vidéo_est_éducative')
src = f"""// Fonds de scène de l'épisode {ep} ({sp['nom']}). Contenu original.
import {{ TEAL, RED, GREEN, brand, hookScene, outroScene, render }} from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${{c}};min-width:300px">${{a}}</div><div style="font-size:38px;font-weight:800">${{b}}</div></div>`;
const card = (chip, title, body, red = false) => `${{brand}}<div class="card"${{red ? ' style="background:#FFF3F3"' : ''}}><span class="chip${{red ? ' red' : ''}}">${{chip}}</span><h1${{red ? ' style="color:#8f1d22"' : ''}}>${{title}}</h1>${{body}}</div>`;
const scenes = {{
{chr(10).join(L)}
}};
await render(process.argv[2], scenes);
"""
open(f'{d}/scenes_ep{ep}.mjs', 'w', encoding='utf-8').write(src)
open(f'{d}/ph.txt', 'w', encoding='utf-8').write(' '.join(PH))
print(ep, n, 'scènes')
