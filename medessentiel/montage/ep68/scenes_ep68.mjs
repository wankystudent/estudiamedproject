// Fonds de scène de l'épisode 68 (Glaucome). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Une maladie<br>des yeux<br>silencieuse.`, `Il vole la vue<div style="color:#13A8A8;margin-top:12px">sans faire mal.</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">Le <span style="color:#13A8A8">glaucome</span></div>`,
x03: card('DÉFINITION', 'Le nerf optique s\'abîme', pr('Nerf optique','atteint peu à peu','',TEAL)+pr('Lésions','irréversibles','',RED)+pr('Importance','cause de cécité irréversible','',RED), true),
x04: card('MÉCANISME', 'La pression de l\'œil', pr('Humeur aqueuse','produite en continu','',TEAL)+pr('Drainage','insuffisant','',OR)+pr('Pression','↑ : nerf lésé','',RED)+pr('Aussi','glaucome à pression normale','',OR)),
x05: card('ANGLE OUVERT', 'Le plus fréquent', pr('Évolution','lente, sans douleur','',OR)+pr('Vision','périphérique d\'abord','',RED)+pr('Centre','conservé longtemps','',TEAL)),
x06: card('URGENCE', 'Glaucome aigu', pr('Douleur','intense, œil rouge','',RED)+pr('Vision','floue, halos colorés','',RED)+pr('Signes','maux de tête, vomissements','',OR)+pr('Action','urgence ophtalmologique','',RED), true),
x07: card('FACTEURS DE RISQUE', 'Qui est concerné', pr('Âge','antécédents familiaux','',TEAL)+pr('Œil','pression élevée, forte myopie','',OR)+pr('Santé','diabète, corticoïdes','',OR)+pr('Origine africaine','angle ouvert plus fréquent','',RED)),
x08: card('EXAMENS', 'Chez l\'ophtalmologiste', pr('Tonométrie','pression de l\'œil','',TEAL)+pr('Fond d\'œil','+ imagerie du nerf','',TEAL)+pr('Champ visuel','vision périphérique','',OR)+pr('Gonioscopie','angle de l\'œil','',GREEN)),
x09: card('TRAITEMENT', 'Baisser la pression', pr('But','freiner l\'évolution','',GREEN)+pr('Collyres','le plus souvent','',TEAL)+pr('Laser','ou chirurgie','',TEAL)+pr('Durée','toute la vie, même sans symptôme','',RED)),
x10: card('À RETENIR', 'Cinq idées', [['atteinte irréversible du nerf optique',RED],['souvent silencieux',OR],['la pression : seul facteur traitable',TEAL],['œil rouge + halos : urgence',RED],['traitement à poursuivre',GREEN]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x11: outroScene(`OMS ; recommandations ophtalmologiques<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
