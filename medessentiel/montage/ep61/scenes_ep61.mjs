// Fonds de scène de l'épisode 61 (hépatite B). Contenu original.
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:58px;font-weight:900;color:${c};min-width:290px">${a}</div><div style="font-size:44px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Un virus<br>silencieux.`, `Il peut abîmer<div style="color:#13A8A8;margin-top:12px">le foie</div>`),
x02: introScene(61, `L'<span style="color:${TEAL}">hépatite B</span>`),
x03: card('LA MALADIE', 'Un virus du foie', pr('Agent','virus VHB','')+pr('Souvent','silencieuse','',OR)+pr('Prévention','vaccin','',GREEN)),
x04: card('TRANSMISSION', 'Sang et liquides', pr('Mère','à l\'enfant','')+pr('Rapports','non protégés','')+pr('Sang','matériel partagé','',RED)),
x05: card('SYMPTÔMES', 'Aiguë', pr('Souvent','aucun','',OR)+pr('Fatigue','nausées','')+pr('Jaunisse','urines foncées','',RED)),
x06: card('CHRONIQUE', 'Risque différé', pr('Nouveau-né','risque élevé','',RED)+pr('Années','cirrhose possible','',RED)+pr('Cancer','du foie possible','',RED), true),
x07: card('DIAGNOSTIC', 'Prise de sang', pr('Antigène HBs','infection en cours','')+pr('Anticorps','guérison ou vaccin','')+pr('Dépistage','selon contexte','')),
x08: card('TRAITEMENT', 'Antiviraux', pr('Aiguë','repos, suivi','')+pr('Chronique','antiviraux','')+pr('Décision','spécialiste','',OR)),
x09: card('PROTECTION', 'Vaccin', pr('Naissance','première dose','',GREEN)+pr('Adultes','vaccination possible','')+pr('Matériel','stérile','')),
x10: card('À RETENIR', 'Quatre idées', pr('1','virus du foie','')+pr('2','souvent silencieuse','',OR)+pr('3','peut devenir chronique','',RED)+pr('4','vaccin : parlez-en','',GREEN)),
x11: outroScene(`OMS : hépatite B — niveau général<br>Schémas vaccinaux et traitements à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
