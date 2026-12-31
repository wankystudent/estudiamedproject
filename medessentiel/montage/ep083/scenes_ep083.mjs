// Fonds de scène de l'épisode 083 (Maladies tropicales). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Fièvre au retour de voyage,<br>crises douloureuses,<br>démangeaisons.`, `Cinq maladies,<div style="color:#13A8A8;margin-top:12px">un traitement chacune</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">Maladies <span style="color:#13A8A8">tropicales</span></div>`,
x03: card('PALUDISME GRAVE', 'Une urgence', pr('Cause','infection du sang, moustique','',TEAL)+pr('Gravité','cerveau, reins, poumons','',RED)+pr('1re intention','artésunate intraveineux','',GREEN)+pr('Alternative','quinine intraveineuse','',OR)),
x04: card('EN PLUS', 'Soutien et surveillance', pr('Glycémie','à surveiller : hypoglycémie','',RED)+pr('Glucose','si elle est basse','',OR)+pr('Fièvre','paracétamol','',TEAL)+pr('Relais','voie orale, selon les protocoles','',TEAL)),
x05: card('FIÈVRE JAUNE', 'Pas d\'antiviral', pr('Virus','transmis par des moustiques','',TEAL)+pr('Antiviral','aucun médicament spécifique','',RED)+pr('Traitement','de soutien, hydratation','',GREEN)+pr('Prévention','vaccin très efficace','',GREEN)),
x06: card('DRÉPANOCYTOSE', 'Plusieurs traitements', pr('Hydroxyurée','moins de crises','',GREEN)+pr('Acide folique','soutient les globules rouges','',TEAL)+pr('Pénicilline','prévention chez le jeune enfant','',OR)+pr('Suivi','vaccins, consultations régulières','',TEAL)),
x07: card('CRISE DOULOUREUSE', 'Traiter sans attendre', pr('Douleur','traitée tout de suite','',RED)+pr('Antalgiques','du paracétamol aux plus puissants','',OR)+pr('Morphine','sous surveillance médicale','',RED)+pr('Hydratation','boire suffisamment','',TEAL)),
x08: card('BILHARZIOSE', 'Un médicament de référence', pr('Origine','eau douce contaminée','',TEAL)+pr('Référence','praziquantel','',GREEN)+pr('Oxamniquine','aujourd\'hui peu employée','',OR)+pr('Prévention','eau propre','',GREEN)),
x09: card('ONCHOCERCOSE', 'La cécité des rivières', pr('Transmission','mouche, rivières rapides','',TEAL)+pr('Signes','démangeaisons, lésions, yeux','',OR)+pr('Ivermectine','tue les larves','',GREEN)+pr('Prudence','zones à Loa loa : avis médical','',RED), true),
x10: card('TRAITEMENTS ASSOCIÉS', 'En complément', pr('Doxycycline','plusieurs semaines','',TEAL)+pr('Effet','réduit la survie du parasite','',TEAL)+pr('Antihistaminiques','soulagent les démangeaisons','',TEAL)),
x11: card('À RETENIR', 'Cinq maladies', [['paludisme grave : artésunate intraveineux, glycémie',TEAL],['fièvre jaune : soutien et vaccin',GREEN],['drépanocytose : hydroxyurée, acide folique, douleur',TEAL],['bilharziose : praziquantel',GREEN],['onchocercose : ivermectine, avec prudence',OR]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x12: outroScene(`Informations générales d'infectiologie tropicale<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
