// Fonds de scène de l'épisode 303 (Entorse de cheville). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Un pied qui se tord,<br>une cheville qui gonfle.`, `Faut-il toujours<div style="color:#13A8A8;margin-top:12px">une radio ?</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">L'<span style="color:#13A8A8">entorse</span> de cheville</div>`,
x03: card('DÉFINITION', 'Une lésion des ligaments', pr('Ligaments','relient les os, stabilisent','',TEAL)+pr('Mécanisme','inversion du pied','',OR)+pr('Côté externe','ligaments étirés, voire rompus','',RED)),
x04: card('GRADES', 'Trois grades', pr('Grade 1','étiré, douleur modérée, marche possible','',GREEN)+pr('Grade 2','déchirure partielle, ecchymose, marche difficile','',OR)+pr('Grade 3','rupture complète, instabilité','',RED)),
x05: card('SIGNES', 'Ce que l\'on observe', pr('Douleur','à l\'accident, parfois craquement','',OR)+pr('Gonflement','rapide','',OR)+pr('Hématome','heures ou jours après','',RED)+pr('Appui','difficile','',TEAL)),
x06: card('RÈGLES D\'OTTAWA', 'Radio ou pas ?', pr('Radio si','douleur cheville ou pied + un signe','',TEAL)+pr('Signes','douleur osseuse à la pression, base du 5e métatarsien, naviculaire','',OR)+pr('Ou','incapacité à faire quatre pas','',RED)+pr('Sinon','fracture très peu probable','',GREEN)),
x07: card('PREMIÈRES HEURES', 'Protéger, froid, compression', pr('Protéger','éviter les efforts','',TEAL)+pr('Froid','15 à 20 min, linge, pas sur la peau','',TEAL)+pr('Compression','bande ou attelle','',OR)+pr('Surélever','la jambe','',GREEN)),
x08: card('DOULEUR', 'Soulager', pr('Paracétamol','antalgique','',TEAL)+pr('Anti-inflammatoires','sans contre-indication','',OR)),
x09: card('RÉCUPÉRATION', 'Remobiliser tôt', pr('Immobilisation','longue : à éviter','',RED)+pr('Mobilisation','précoce, appui progressif','',GREEN)+pr('Orthèse','quelques semaines','',TEAL)+pr('Kiné','mobilité, force, équilibre','',TEAL)),
x10: card('CONSULTER VITE', 'Signes d\'alerte', pr('Douleur','intense, déformation','',RED)+pr('Appui','impossible','',RED)+pr('Circulation','engourdissement, pied froid et pâle','',RED)+pr('Persistance','plusieurs semaines, cheville qui se dérobe','',OR), true),
x11: card('PRÉVENTION', 'Éviter la récidive', pr('Muscles','renforcer','',TEAL)+pr('Équilibre','le travailler','',TEAL)+pr('Chaussures','adaptées','',OR)+pr('Sport','reprise progressive','',GREEN)),
x12: card('À RETENIR', 'Cinq idées', [['entorse : lésion des ligaments',TEAL],['règles d\'Ottawa : éviter les radios inutiles',TEAL],['protéger, refroidir, comprimer, surélever',GREEN],['remobiliser tôt',GREEN],['consulter : douleur forte, appui impossible, instabilité',RED]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x13: outroScene(`Informations générales d'orthopédie et de médecine du sport<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
