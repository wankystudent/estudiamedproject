// Fonds de scène de l'épisode 60 (contraception). Contenu original.
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:58px;font-weight:900;color:${c};min-width:290px">${a}</div><div style="font-size:44px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Pilule, implant,<br>stérilet…`, `Comment choisir<div style="color:#13A8A8;margin-top:12px">sa contraception ?</div>`),
x02: introScene(60, `La <span style="color:${TEAL}">contraception</span>`),
x03: card('POURQUOI', 'Choisir', pr('But','choisir si et quand','')+pr('Choix','avec un professionnel','')+pr('Idéale','pour tous : non','',RED)),
x04: card('EFFICACITÉ', 'Selon l\'usage', pr('Pilule','y penser chaque jour','',OR)+pr('Préservatif','à chaque rapport','',OR)+pr('Implant, stérilet','longue durée','',GREEN)),
x05: card('HORMONALES', 'Les principales', pr('Pilule','combinée ou progestative','')+pr('Implant','sous la peau','')+pr('Injection','régulière','')),
x06: card('STÉRILET', 'Deux versions', pr('Cuivre','sans hormones','')+pr('Hormonal','progestatif local','')+pr('Retrait','retour de fertilité','',GREEN)),
x07: card('PRÉSERVATIF', 'Double protection', pr('Grossesse','protège','',GREEN)+pr('IST dont VIH','protège','',GREEN)+pr('Naturelles','moins fiables','',RED)),
x08: card('URGENCE', 'Rapport non protégé', pr('Pilule','le plus tôt possible','',OR)+pr('Stérilet cuivre','dans les jours','')+pr('IST','non protégé','',RED), true),
x09: card('PRUDENCE', 'Contre-indications', pr('Caillot','œstrogènes déconseillés','',RED)+pr('Migraine','avec aura','',RED)+pr('Bilan','avant de choisir',''), true),
x10: card('À RETENIR', 'Quatre idées', pr('1','pas de méthode idéale','')+pr('2','longue durée efficace','')+pr('3','préservatif : IST','',GREEN)+pr('4','urgence : consulter vite','',RED)),
x11: outroScene(`Informations générales ; choix et contre-indications à voir avec un professionnel<br>À valider par relecture médicale`),
};
await render(process.argv[2], scenes);
