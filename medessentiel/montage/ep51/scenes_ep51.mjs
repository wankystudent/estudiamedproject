// Fonds de scène de l'épisode 51 (cancer du col de l'utérus). Contenu original.
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:54px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:42px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Un cancer<br>presque<br>évitable.`, `Pourtant il tue<div style="color:#13A8A8;margin-top:12px">encore des femmes.</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">Le cancer du <span style="color:${TEAL}">col de l\'utérus</span></div>`,
x03: card('LE CONSTAT', 'Un fardeau mondial', pr('Cause','HPV haut risque','')+pr('Génotype 16','le plus associé','')+pr('Annuel','> 500 000 cas','',RED), true),
x04: card('LE MÉCANISME', 'Du virus au cancer', [['infection HPV fréquente',TEAL],['persistance : années',OR],['lésions précancéreuses',OR],['cancer : évolution lente',RED]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x05: card('FACTEURS', 'Risque de persistance', pr('Immunité','affaiblie, VIH','',OR)+pr('Tabac','facteur aggravant','',RED)+pr('Surtout','pas de vaccin ni dépistage','',RED), true),
x06: card('INÉGALITÉS', 'Un cancer évitable', pr('~90 %','des cas : pays à revenu faible','',RED)+pr('Manque','dépistage organisé','')+pr('Manque','vaccination HPV',''), true),
x07: card('PRÉVENTION 1', 'Vaccination HPV', pr('Avant','la vie sexuelle','',GREEN)+pr('Filles','vers 9 à 14 ans','')+pr('Doses','selon les pays','',OR)),
x08: card('PRÉVENTION 2', 'Dépistage', pr('Test HPV','ou frottis','')+pr('Repère','les anomalies du col','',GREEN)+pr('Rythme','selon les pays','',OR)),
x09: card('RÉSULTAT ANORMAL', 'Pas forcément un cancer', pr('Colposcopie','± biopsie','')+pr('Lésion','traitable','',GREEN)+pr('Suivre','toujours','',RED)),
x10: card('SIGNES', 'Si cancer installé', pr('Au début','souvent aucun','')+pr('Plus tard','saignements anormaux','',RED)+pr('Aussi','pertes, douleurs','',OR)+pr('Toujours','consulter','',RED), true),
x11: card('TRAITEMENT', 'Selon le stade', pr('Chirurgie','hystérectomie radicale','')+pr('Radio-chimio','selon le cas','')+pr('Stade précoce','chirurgie conservatrice','',GREEN)),
x12: card('FORMES AVANCÉES', 'Pronostic réservé', pr('Pronostic','réservé','',RED)+pr('Immunothérapie','résultats prometteurs','',GREEN)+pr('Suivi','spécialisé','')),
x13: card('OMS', 'Éliminer le cancer du col', pr('Vacciner','la grande majorité des filles','',GREEN)+pr('Dépister','2 fois dans la vie','')+pr('Traiter','celles qui en ont besoin','')),
x14: card('À RETENIR', 'Cinq idées', [['un virus : le HPV',TEAL],['vaccin + dépistage',GREEN],['anormal ≠ cancer',OR],['saignement : consulter',RED],['précoce = mieux',GREEN]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x15: outroScene(`Revue The Lancet 2019 ; OMS ; recommandations nationales<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
