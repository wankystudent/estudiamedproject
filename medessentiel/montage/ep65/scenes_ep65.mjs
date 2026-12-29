// Fonds de scène de l'épisode 65 (Dépression). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Fatigue,<br>tristesse,<br>plus envie de rien.`, `Ce n'est pas<div style="color:#13A8A8;margin-top:12px">de la faiblesse.</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">La <span style="color:#13A8A8">dépression</span></div>`,
x03: card('DÉFINITION', 'Une vraie maladie', pr('Humeur','trouble durable','',TEAL)+pr('OMS','cause majeure d\'incapacité','',RED)+pr('Pas','un manque de volonté','',GREEN)),
x04: card('CRITÈRES', 'Les repères', pr('≥ 5 signes','sur 9','',TEAL)+pr('≥ 2 semaines','presque tous les jours','',OR)+pr('Au moins 1','tristesse ou perte d\'intérêt','',RED)),
x05: card('CAUSES', 'Plusieurs facteurs', pr('Biologiques','circuits, neurotransmetteurs','',TEAL)+pr('Génétiques','terrain familial','',OR)+pr('Sociaux','deuil, stress, isolement','',OR)),
x06: card('BILAN', 'Chercher d\'autres causes', pr('Éliminer','thyroïde, anémie, alcool','',TEAL)+pr('Chercher','épisode d\'exaltation','',OR)+pr('Évaluer','le risque suicidaire','',RED), true),
x07: card('TRAITEMENT', 'De bons traitements', pr('Léger à modéré','psychothérapie (TCC)','',GREEN)+pr('Modéré à sévère','+ antidépresseurs','',TEAL)+pr('Délai','plusieurs semaines','',OR)+pr('Arrêt','jamais brutal','',RED)),
x08: card('AU QUOTIDIEN', 'Mesures de vie', pr('Sommeil','régulier','',TEAL)+pr('Activité','physique adaptée','',GREEN)+pr('Contacts','sociaux','',TEAL)+pr('Alcool','à limiter','',RED)),
x09: card('AIDER UN PROCHE', 'Que dire, que faire', pr('Écouter','sans juger','',GREEN)+pr('Éviter','« secoue-toi »','',RED)+pr('Proposer','un professionnel de santé','',TEAL)),
x10: card('URGENCE', 'Idées suicidaires', pr('Ne restez','pas seul','',RED)+pr('Appelez','les urgences','',RED)+pr('France','3114, 24 h/24','',OR), true),
x11: card('À RETENIR', 'Cinq idées', [['une maladie, pas une faiblesse',TEAL],['≥ 5 signes, ≥ 2 semaines',OR],['psychothérapie, médicaments, ou les deux',GREEN],['chercher d\'autres causes',OR],['idées suicidaires : en parler',RED]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x12: outroScene(`OMS ; critères DSM-5 ; recommandations nationales<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
