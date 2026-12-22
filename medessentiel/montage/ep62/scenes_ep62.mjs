// Fonds de scène de l'épisode 62 (infection urinaire). Contenu original.
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:58px;font-weight:900;color:${c};min-width:290px">${a}</div><div style="font-size:44px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Brûlures<br>en urinant.`, `Est-ce<div style="color:#13A8A8;margin-top:12px">une infection urinaire ?</div>`),
x02: introScene(62, `Les <span style="color:${TEAL}">infections urinaires</span>`),
x03: card('LA CAUSE', 'Des bactéries', pr('Souvent','Escherichia coli','')+pr('Plus fréquent','chez la femme','')+pr('Raison','urètre plus court','')),
x04: card('CYSTITE', 'Vessie', pr('Brûlures','en urinant','')+pr('Envies','fréquentes','')+pr('Fièvre','en général non','',GREEN)),
x05: card('PYÉLONÉPHRITE', 'Rein', pr('Fièvre','frissons','',RED)+pr('Douleur','bas du dos','',RED)+pr('Urgence','consulter vite','',RED), true),
x06: card('DIAGNOSTIC', 'Comment ?', pr('Bandelette','urinaire','')+pr('ECBU','si doute','')+pr('Culture','choix du traitement','')),
x07: card('TRAITEMENT', 'Antibiotique', pr('Prescrit','par un professionnel','',GREEN)+pr('Jamais','de restes','',RED)+pr('Boire','régulièrement','')),
x08: card('ALERTE', 'Consulter vite', pr('Fièvre','douleur lombaire','',RED)+pr('Sang','dans les urines','',RED)+pr('Grossesse','enfant, homme','',OR), true),
x09: card('PRÉVENTION', 'Au quotidien', pr('Boire','suffisamment','')+pr('Uriner','ne pas se retenir','')+pr('Hygiène','d\'avant en arrière','')),
x10: card('À RETENIR', 'Quatre idées', pr('1','bactérie, surtout femme','')+pr('2','cystite ou rein','')+pr('3','antibiotique prescrit','',RED)+pr('4','alerte : consulter','',RED)),
x11: outroScene(`Informations générales — niveau général<br>À valider par relecture médicale`),
};
await render(process.argv[2], scenes);
