// Fonds de scène de l'épisode 301 (Brûlures). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Une casserole renversée,<br>une main brûlée.`, `Les premières minutes<div style="color:#13A8A8;margin-top:12px">comptent énormément.</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">Les <span style="color:#13A8A8">brûlures</span></div>`,
x03: card('DÉFINITION', 'Une lésion de la peau', pr('Causes','chaleur, chimique, électricité','',OR)+pr('À la maison','liquide chaud, flamme','',RED)+pr('Surtout','le jeune enfant','',TEAL)),
x04: card('ÉVALUATION', 'Trois éléments', pr('Profondeur','les degrés','',RED)+pr('Étendue','la surface brûlée','',OR)+pr('Localisation','zones plus graves','',TEAL)),
x05: card('PROFONDEUR', 'Trois degrés', pr('1er degré','rouge, douloureux, sans cloque','',GREEN)+pr('2e degré','cloques, douleur vive','',OR)+pr('3e degré','blanc, brun ou noirâtre','',RED)+pr('3e degré','souvent peu douloureux','',RED)),
x06: card('ÉTENDUE ET LIEU', 'Surface et zones à risque', pr('Paume','de la personne brûlée ≈ 1 %','',OR)+pr('Zones graves','visage, mains, pieds','',RED)+pr('Aussi','organes génitaux, articulations','',RED)),
x07: card('1er GESTE', 'Éloigner, se protéger', pr('Éloigner','de la source de chaleur','',TEAL)+pr('Se protéger','vous aussi','',TEAL)+pr('Vêtements en feu','couverture, rouler au sol','',RED)),
x08: card('2e GESTE', 'Refroidir', pr('Eau','fraîche, tempérée','',TEAL)+pr('Durée','15 à 20 minutes','',RED)+pr('Jamais','eau glacée, glace','',RED)+pr('Retirer','vêtements, bijoux','',OR)),
x09: card('3e GESTE', 'Protéger', pr('Couvrir','linge propre, pansement non adhésif','',GREEN)+pr('À défaut','film alimentaire propre','',TEAL)+pr('Sans serrer','','',OR)),
x10: card('À ÉVITER', 'Ne rien appliquer', pr('Rien dessus','beurre, huile, dentifrice','',RED)+pr('Aussi','toile d\'araignée, produit traditionnel','',RED)+pr('Ne pas','percer les cloques, frotter','',RED), true),
x11: card('URGENCES', 'Quand consulter vite', pr('Profonde','blanche ou noire','',RED)+pr('Étendue','plus grande que la paume','',RED)+pr('Zones','visage, mains, pieds, génitaux, articulation','',OR)+pr('Cause','produit chimique, électricité','',OR)+pr('Personnes','nourrisson, enfant, enceinte, âgée','',TEAL)),
x12: card('SITUATIONS PARTICULIÈRES', 'Fumée, chimique, électrique', pr('Fumée inhalée','toux, voix rauque, suie','',RED)+pr('Chimique','rincer abondamment à l\'eau','',TEAL)+pr('Électrique','couper le courant d\'abord','',RED)),
x13: card('DOULEUR ET TÉTANOS', 'Pensez-y', pr('Douleur','paracétamol, doses habituelles','',TEAL)+pr('Tétanos','vérifier la vaccination','',OR)),
x14: card('PRÉVENTION', 'Éviter l\'accident', pr('Casseroles','manches vers l\'intérieur','',TEAL)+pr('Liquides chauds','hors de portée','',RED)+pr('Enfant','jamais seul près du feu','',RED)+pr('Bain','régler l\'eau chaude','',OR)),
x15: card('À RETENIR', 'Cinq idées', [['éloigner de la source',TEAL],['refroidir ≈ 20 minutes, eau tempérée',TEAL],['couvrir proprement',GREEN],['ne rien appliquer d\'autre',RED],['consulter si profonde, étendue ou à risque',OR]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x16: outroScene(`Informations générales de premiers secours<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
