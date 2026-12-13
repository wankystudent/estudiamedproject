// Fonds de scène de l'épisode 55 (Kolff et le premier rein artificiel). Contenu original (texte et photos tiers non repris).
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:58px;font-weight:900;color:${c};min-width:290px">${a}</div><div style="font-size:44px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Des boyaux<br>de saucisse<br>pour sauver des vies ?`, `Le premier<div style="color:#13A8A8;margin-top:12px">rein artificiel</div>`),
x02: introScene(55, `Kolff et le <span style="color:${TEAL}">rein artificiel</span>`),
x03: card('LE CONTEXTE', 'Kampen, 1943', pr('Pays-Bas', 'occupés', '') + pr('Médecin', 'Willem Kolff', '') + pr('Problème', 'insuffisance rénale aiguë', '', RED)),
x04: card('LE PRINCIPE', 'La dialyse', pr('Sang', 'filtré hors du corps', '') + pr('Membrane', 'laisse passer l\'urée', '') + pr('Dialysat', 'liquide de l\'autre côté', '')),
x05: card('LA MACHINE', 'Un tambour', pr('Cellophane', 'boyau pour saucisses', '') + pr('Tambour', 'rotatif', '') + pr('Ingénieur', 'Hendrik Berk', '')),
x06: card('1943', 'Des débuts tragiques', pr('Premiers', 'patients décédés', '', RED) + pr('Version courante', '15 puis le 16e survit', '') + pr('Sources', 'détails variables', '', OR), true),
x07: card('POURQUOI ?', 'Les limites', pr('Coagulation', 'à empêcher', '') + pr('Accès', 'répétés au sang', '') + pr('Stade', 'trop avancé', '')),
x08: card('1945', 'Le premier succès', pr('Patiente', 'environ 67 ans', '') + pr('Cause', 'insuffisance rénale aiguë', 'infection grave') + pr('Dialyse', '11 heures', '') + pr('Résultat', 'reins récupérés', '', GREEN)),
x09: card('LEÇONS', 'Trois idées', pr('1', 'tentatives et échecs', '') + pr('2', 'inventer avec peu', '') + pr('3', 'des patients derrière', '', RED)),
x10: card('APRÈS', 'La suite', pr('Partage', 'avec d\'autres équipes', '') + pr('Technique', 'perfectionnée', '') + pr('Aujourd\'hui', 'millions de patients', '')),
x11: outroScene(`Sources : PMC11466315 ; Rijksmuseum Boerhaave ; Lasker Foundation 2002<br>Récit historique à valider par relecture<br>Vidéos : Pixabay`),
};
await render(process.argv[2], scenes);
