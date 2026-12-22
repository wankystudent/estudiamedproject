// Fonds de scène de l'épisode 59 (choléra). Contenu original.
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:58px;font-weight:900;color:${c};min-width:290px">${a}</div><div style="font-size:44px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Une diarrhée<br>soudaine,<br>abondante.`, `Il peut s'agir<div style="color:#13A8A8;margin-top:12px">du choléra</div>`),
x02: introScene(59, `Le <span style="color:${TEAL}">choléra</span>`),
x03: card('LA MALADIE', 'Une bactérie', pr('Agent','vibrion cholérique','')+pr('Source','eau et aliments souillés','')+pr('Touche','zones sans eau propre','',RED)),
x04: card('MÉCANISME', 'Une toxine', pr('Intestin','toxine bactérienne','')+pr('Perte','eau et sels','',RED)+pr('Résultat','diarrhée aqueuse','')),
x05: card('FORMES', 'Souvent légères', pr('Beaucoup','peu ou pas de signes','',GREEN)+pr('Minorité','forme sévère','',RED)+pr('Danger','déshydratation','',RED), true),
x06: card('SIGNES', 'Déshydratation', pr('Soif','intense','')+pr('Yeux','enfoncés','')+pr('Urines','rares ou absentes','',RED)+pr('Faiblesse','somnolence','',RED), true),
x07: card('TRAITEMENT', 'Réhydrater', pr('Sels','réhydratation orale','',GREEN)+pr('Sévère','perfusion','',OR)+pr('Antibiotique','formes sévères','')),
x08: card('PRÉVENTION', 'Eau et mains', pr('Eau','bouillie ou chlorée','')+pr('Mains','eau et savon','')+pr('Vaccin','oral, en complément','')),
x09: card('RÉFLEXE', 'Diarrhée abondante', pr('Boire','sels dès le début','',GREEN)+pr('Aller','au centre de santé','',RED), true),
x10: card('À RETENIR', 'Quatre idées', pr('1','maladie liée à l\'eau','')+pr('2','danger : déshydratation','',RED)+pr('3','réhydrater d\'abord','',GREEN)+pr('4','eau propre, mains','')),
x11: outroScene(`OMS : choléra — niveau général<br>Détails pratiques à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
