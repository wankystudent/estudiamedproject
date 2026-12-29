// Fonds de scène de l'épisode 70 (Fibrillation atriale). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Un cœur<br>qui s'emballe,<br>de façon irrégulière.`, `Le vrai risque :<div style="color:#13A8A8;margin-top:12px">l'AVC.</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">La <span style="color:#13A8A8">fibrillation atriale</span></div>`,
x03: card('DÉFINITION', 'Des oreillettes désordonnées', pr('Oreillettes','activité désordonnée','',RED)+pr('Pouls','irrégulier, souvent rapide','',OR)+pr('Fréquence','trouble du rythme le plus courant','',TEAL)),
x04: card('FACTEURS', 'Qui est concerné', pr('Âge','fréquence croissante','',TEAL)+pr('Cœur','hypertension, insuffisance, valvulopathie','',OR)+pr('Métabolisme','diabète, obésité, apnée','',OR)+pr('Autres','alcool, hyperthyroïdie','',RED)),
x05: card('SIGNES', 'Parfois aucun signe', pr('Palpitations','cœur irrégulier','',TEAL)+pr('Essoufflement','fatigue, vertiges','',OR)+pr('Parfois','aucun symptôme','',RED)+pr('Diagnostic','électrocardiogramme','',GREEN)),
x06: card('LE RISQUE', 'Le danger : l\'AVC', pr('Sang','stagne dans les oreillettes','',OR)+pr('Caillot','peut migrer au cerveau','',RED)+pr('Résultat','AVC ischémique','',RED), true),
x07: card('PRÉVENIR L\'AVC', 'Anticoaguler', pr('Score','CHA2DS2-VASc','',TEAL)+pr('Anticoagulants','oraux (AOD)','',GREEN)+pr('Saignement','évalué et surveillé','',OR)+pr('Aspirine','pas une bonne alternative','',RED)),
x08: card('CONTRÔLER LE CŒUR', 'Fréquence ou rythme', pr('Ralentir','bêtabloquants, digoxine','',TEAL)+pr('Rétablir','cardioversion, médicaments','',GREEN)+pr('Ablation','zones responsables','',TEAL)),
x09: card('CAUSES ASSOCIÉES', 'Traiter les facteurs', pr('Tension','à contrôler','',TEAL)+pr('Poids','à réduire','',GREEN)+pr('Alcool','à limiter','',RED)+pr('Apnée du sommeil','à traiter','',OR)),
x10: card('URGENCE', 'Signes d\'AVC', pr('Faiblesse','d\'un côté du corps','',RED)+pr('Parole','trouble, bouche qui dévie','',RED)+pr('Cœur','douleur thoracique, malaise','',RED)+pr('Action','appelez les secours','',RED), true),
x11: card('IDÉES REÇUES', 'À corriger', pr('Sans symptôme','pas anodin','',RED)+pr('Pouls irrégulier','l\'ECG tranche','',TEAL)+pr('Anticoagulant','ne pas arrêter seul','',OR)),
x12: card('À RETENIR', 'Cinq idées', [['rythme irrégulier des oreillettes',TEAL],['peut être sans symptôme',OR],['danger principal : l\'AVC',RED],['les anticoagulants le préviennent',GREEN],['traiter aussi les causes',GREEN]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x13: outroScene(`ESC ; OMS ; recommandations nationales<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
