// Fonds de scène de l'épisode 58 (tuberculose). Contenu original.
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:58px;font-weight:900;color:${c};min-width:290px">${a}</div><div style="font-size:44px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Une toux<br>de plus de<br>deux semaines.`, `Penser à la<div style="color:#13A8A8;margin-top:12px">tuberculose ?</div>`),
x02: introScene(58, `La <span style="color:${TEAL}">tuberculose</span>`),
x03: card('LA MALADIE', 'Une bactérie', pr('Agent', 'bacille de Koch', '') + pr('Atteint', 'surtout les poumons', '') + pr('Se soigne', 'et guérit', '', GREEN)),
x04: card('TRANSMISSION', 'Par voie aérienne', pr('Toux', 'gouttelettes fines', '') + pr('Pas', 'verres ni poignée de main', '', RED)),
x05: card('2 SITUATIONS', 'Latente ou active', pr('Latente', 'pas de symptôme', '', GREEN) + pr('Latente', 'pas contagieuse', '', GREEN) + pr('Active', 'contagieuse', '', RED)),
x06: card('SIGNES', 'À reconnaître', pr('Toux', '+ de 2 semaines', '', RED) + pr('Fièvre', 'le soir', '') + pr('Sueurs', 'nocturnes', '') + pr('Poids', 'perte inexpliquée', ''), true),
x07: card('DIAGNOSTIC', 'Comment ?', pr('Crachats', 'test moléculaire', '') + pr('Radio', 'du thorax', '') + pr('Culture', 'sensibilité', '')),
x08: card('TRAITEMENT', 'Ne jamais arrêter', pr('Plusieurs', 'antibiotiques associés', '') + pr('Durée', 'au moins 6 mois', '', OR) + pr('Arrêt', 'rechute et résistance', '', RED), true),
x09: card('ENTOURAGE', 'Dépistage', pr('Proches', 'examinés', '') + pr('But', 'repérer et traiter', '')),
x10: card('PRÉVENTION', 'Se protéger', pr('BCG', 'formes graves enfants', '') + pr('Traiter', 'les malades', '') + pr('Aérer', 'nutrition, VIH', '')),
x11: card('À RETENIR', 'Quatre idées', pr('1', 'bactérie, par l\'air', '') + pr('2', 'toux + 2 semaines', '', RED) + pr('3', 'traitement complet', '') + pr('4', 'ne jamais arrêter', '', RED)),
x12: outroScene(`Source générale : OMS (tuberculose) — niveau général<br>Durées et schémas à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
