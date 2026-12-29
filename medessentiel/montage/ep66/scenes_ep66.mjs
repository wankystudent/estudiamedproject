// Fonds de scène de l'épisode 66 (Ostéoporose). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Une simple chute,<br>et une fracture.`, `Des os<div style="color:#13A8A8;margin-top:12px">devenus fragiles.</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">L'<span style="color:#13A8A8">ostéoporose</span></div>`,
x03: card('DÉFINITION', 'Un os fragile', pr('Masse osseuse','diminuée','',RED)+pr('Structure','altérée','',OR)+pr('Fracture','pour un choc minime','',RED)+pr('Maladie','silencieuse','',TEAL), true),
x04: card('REMODELAGE', 'L\'os se renouvelle', pr('Ostéoclastes','détruisent l\'os ancien','',OR)+pr('Ostéoblastes','fabriquent l\'os nouveau','',GREEN)+pr('Ménopause','œstrogènes en baisse','',RED)),
x05: card('FACTEURS DE RISQUE', 'Qui est à risque', pr('Âge','ménopause','',TEAL)+pr('Antécédents','fracture, famille','',OR)+pr('Mode de vie','tabac, alcool, sédentarité','',OR)+pr('Corticoïdes','au long cours','',RED)),
x06: card('SIGNES', 'Souvent aucun', pr('Avant','souvent aucun signe','',TEAL)+pr('Fractures','vertèbre, poignet, col du fémur','',RED)+pr('Dos','perte de taille, voûté','',OR)),
x07: card('DIAGNOSTIC', 'La densitométrie', pr('DXA','examen indolore','',TEAL)+pr('T-score','≤ −2,5','',RED)+pr('Ou','fracture de fragilité','',OR)+pr('FRAX','risque de fracture','',TEAL)),
x08: card('MESURES DE BASE', 'Pour tous', pr('Calcium','+ vitamine D','',TEAL)+pr('Activité','avec mise en charge','',GREEN)+pr('Tabac, alcool','arrêt, réduction','',RED)+pr('Chutes','à prévenir','',OR)),
x09: card('MÉDICAMENTS', 'Réduire le risque', pr('Bisphosphonates','alendronate, zolédronate','',TEAL)+pr('Dénosumab','ne pas arrêter brutalement','',RED)+pr('Formes sévères','médicaments anabolisants','',OR)),
x10: card('À RETENIR', 'Cinq idées', [['silencieuse jusqu\'à la fracture',RED],['ménopause, âge, tabac, alcool',OR],['la densitométrie la dépiste',TEAL],['calcium, vitamine D, activité',GREEN],['des traitements réduisent le risque',GREEN]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x11: outroScene(`OMS ; recommandations nationales<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
