// Fonds de scène de l'épisode 73 (Polyarthrite rhumatoïde). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Mains raides au réveil,<br>articulations gonflées.`, `Ce n'est pas toujours<div style="color:#13A8A8;margin-top:12px">de l'arthrose.</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">La <span style="color:#13A8A8">polyarthrite rhumatoïde</span></div>`,
x03: card('DÉFINITION', 'Une maladie auto-immune', pr('Cible','membrane des articulations','',RED)+pr('Évolution','destruction cartilage et os','',OR)+pr('Plus touchées','les femmes, 30 à 60 ans','',TEAL)),
x04: card('SIGNES', 'Douleur inflammatoire', pr('Douleur','la nuit, au repos','',OR)+pr('Raideur matinale','> 30 minutes','',RED)+pr('Gonflement','petites articulations, symétrique','',OR)+pr('Aussi','fatigue','',TEAL)),
x05: card('DIAGNOSTIC', 'Bilan', pr('Sang','CRP, facteur rhumatoïde','',TEAL)+pr('Anti-CCP','assez spécifiques','',TEAL)+pr('Imagerie','radio, échographie, IRM','',GREEN)+pr('Vite','fenêtre d\'opportunité','',RED)),
x06: card('TRAITEMENT', 'Viser la rémission', pr('Méthotrexate','1 fois par semaine','',GREEN)+pr('Biothérapies','anti-TNF, inhibiteurs JAK','',TEAL)+pr('Corticoïdes','faible dose, courte durée','',OR)+pr('Aussi','kiné, arrêt du tabac','',TEAL)),
x07: card('SÉCURITÉ', 'Immunité et infections', pr('Avant biothérapie','tuberculose, hépatites','',RED)+pr('Fièvre sous traitement','consulter','',RED)+pr('Méthotrexate','contraception, surveillance','',OR), true),
x08: card('AU QUOTIDIEN', 'Conseils pratiques', pr('Traitement','ne pas interrompre','',RED)+pr('Activité','natation, marche','',GREEN)+pr('Articulations','orthèses, ergothérapie','',TEAL)+pr('Cœur','tension, cholestérol','',OR)),
x09: card('À RETENIR', 'Cinq idées', [['maladie auto-immune des articulations',TEAL],['raideur matinale, gonflement symétrique',OR],['traitement précoce',GREEN],['suivi régulier',TEAL],['fièvre sous traitement : consulter',RED]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x10: outroScene(`EULAR ; recommandations de rhumatologie<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
