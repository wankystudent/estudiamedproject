// Fonds de scène de l'épisode 72 (Hyperthyroïdie). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Vous perdez du poids,<br>le cœur s'emballe.`, `Et si c'était<div style="color:#13A8A8;margin-top:12px">la thyroïde ?</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">L'<span style="color:#13A8A8">hyperthyroïdie</span></div>`,
x03: card('DÉFINITION', 'Trop d\'hormones', pr('Thyroïde','glande à la base du cou','',TEAL)+pr('Hormones','règlent le métabolisme','',TEAL)+pr('Excès','tout va en accéléré','',RED)),
x04: card('CAUSES', 'Les causes', pr('Basedow','auto-immune, la plus fréquente','',RED)+pr('Nodules','sécrétion autonome','',OR)+pr('Thyroïdites','libération temporaire','',TEAL)+pr('Excès d\'iode','amiodarone','',OR)),
x05: card('SIGNES', 'Un organisme accéléré', pr('Poids','perte malgré l\'appétit','',OR)+pr('Cœur','palpitations, tachycardie','',RED)+pr('Chaleur','sueurs, tremblements','',OR)+pr('Humeur','nervosité, insomnie','',OR)),
x06: card('DIAGNOSTIC', 'La prise de sang', pr('TSH','basse','',TEAL)+pr('T4 libre','élevée','',RED)+pr('Anticorps','anti-récepteur TSH','',OR)+pr('Imagerie','échographie, scintigraphie','',GREEN)),
x07: card('TRAITEMENT', 'Selon la cause', pr('Antithyroïdiens','freinent la production','',GREEN)+pr('Bêtabloquants','palpitations, tremblement','',TEAL)+pr('Si besoin','iode radioactif, chirurgie','',TEAL)+pr('Attention','fièvre : consulter vite','',RED)),
x08: card('RISQUES', 'Si on ne traite pas', pr('Rythme','fibrillation atriale','',RED)+pr('Cœur','insuffisance cardiaque','',RED)+pr('Os','fragilité','',OR)+pr('Urgence','crise thyrotoxique','',RED), true),
x09: card('SUIVI', 'Après le traitement', pr('Basedow','rechutes possibles','',OR)+pr('Après iode ou chirurgie','lévothyroxine à vie','',TEAL)+pr('Tabac','aggrave les yeux','',RED)+pr('Iode, algues','jamais sans avis','',RED)),
x10: card('À RETENIR', 'Cinq idées', [['excès d\'hormones thyroïdiennes',TEAL],['Basedow : première cause',OR],['TSH basse + T4 libre haute',TEAL],['traitements efficaces',GREEN],['fièvre sous traitement : consulter',RED]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x11: outroScene(`ATA / ETA ; OMS ; recommandations nationales<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
