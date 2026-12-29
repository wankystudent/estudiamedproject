// Fonds de scène de l'épisode 64 (BPCO). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Une toux<br>qui dure,<br>un souffle court.`, `Ce n'est pas<div style="color:#13A8A8;margin-top:12px">seulement l'âge.</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">La <span style="color:#13A8A8">BPCO</span></div>`,
x03: card('DÉFINITION', 'Une obstruction des bronches', pr('Obstruction','non réversible','',RED)+pr('Bronchite','chronique','',TEAL)+pr('Emphysème','alvéoles détruites','',OR)),
x04: card('CAUSES', 'Le tabac, pas seulement', pr('Tabac','1re cause','',RED)+pr('Fumées','bois, charbon, travail','',OR)+pr('Pollution','air, poussières','',TEAL)+pr('Rare','déficit alpha-1','',GREEN)),
x05: card('MÉCANISME', 'Dans le poumon', pr('Inflammation','chronique','',OR)+pr('Bronches','épaissies, mucus','',TEAL)+pr('Alvéoles','détruites, air piégé','',RED), true),
x06: card('SIGNES', 'Trois symptômes', pr('Toux','chronique','',TEAL)+pr('Crachats','habituels','',OR)+pr('Essoufflement','progressif','',RED)),
x07: card('DIAGNOSTIC', 'La spirométrie', pr('Test','souffle simple','',TEAL)+pr('Rapport','< 0,7 après bronchodilatateur','',RED)+pr('Plus','symptômes + exposition','',OR)),
x08: card('ASTHME OU BPCO', 'Deux maladies différentes', pr('Asthme','variable, réversible','',GREEN)+pr('BPCO','persistante, progressive','',RED)+pr('Parfois','les deux ensemble','',OR)),
x09: card('TRAITEMENT', 'Ralentir la maladie', pr('Arrêt du tabac','le plus efficace','',GREEN)+pr('Inhalés','bronchodilatateurs','',TEAL)+pr('Réhabilitation','exercice encadré','',TEAL)+pr('Vaccins','grippe, pneumocoque, Covid','',OR)),
x10: card('EXACERBATIONS', 'Aggravations brutales', pr('Signes','plus de toux, de souffle','',OR)+pr('Cause','souvent une infection','',OR)+pr('Risque','hospitalisation possible','',RED), true),
x11: card('URGENCE', 'Signes de gravité', pr('Essoufflement','nettement aggravé','',RED)+pr('Lèvres','bleutées','',RED)+pr('Confusion','ou somnolence','',RED), true),
x12: card('À RETENIR', 'Cinq idées', [['maladie chronique, silencieuse',TEAL],['le tabac : 1re cause',RED],['toux + souffle : spirométrie',OR],['arrêter de fumer change tout',GREEN],['aggravation brutale : urgence',RED]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x13: outroScene(`GOLD ; OMS ; recommandations nationales<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
