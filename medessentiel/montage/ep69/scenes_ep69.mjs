// Fonds de scène de l'épisode 69 (Cirrhose). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Elle reste<br>longtemps<br>silencieuse.`, `Puis le foie<div style="color:#13A8A8;margin-top:12px">se décompense.</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">La <span style="color:#13A8A8">cirrhose</span></div>`,
x03: card('DÉFINITION', 'Un foie cicatriciel', pr('Fibrose','stade avancé','',RED)+pr('Foie','dur, nodulaire','',OR)+pr('Veine porte','hypertension portale','',TEAL)),
x04: card('CAUSES', 'Les grandes causes', pr('Alcool','excessif, prolongé','',RED)+pr('Hépatites','virales B et C','',OR)+pr('Foie gras','stéatopathie métabolique','',OR)+pr('Autres','auto-immune, biliaire','',TEAL)),
x05: card('COMPLICATIONS', 'La décompensation', pr('Ascite','ventre gonflé','',OR)+pr('Ictère','peau et yeux jaunes','',OR)+pr('Encéphalopathie','confusion, somnolence','',RED)+pr('Varices','vomissements de sang','',RED), true),
x06: card('DIAGNOSTIC', 'Les examens', pr('Prise de sang','bilirubine, albumine, plaquettes','',TEAL)+pr('Échographie','foie irrégulier','',TEAL)+pr('Élastométrie','dureté du foie','',GREEN)+pr('Fibroscopie','recherche des varices','',OR)),
x07: card('TRAITEMENT', 'Traiter la cause d\'abord', pr('Cause','zéro alcool, antiviraux','',GREEN)+pr('Varices','bêtabloquants, ligature','',TEAL)+pr('Ascite','sel modéré, diurétiques','',TEAL)+pr('Cerveau','lactulose','',OR)),
x08: card('PRÉCAUTIONS', 'Protéger le foie', pr('Médicaments','jamais sans avis','',RED)+pr('Paracétamol','dose limitée','',OR)+pr('Échographie','tous les 6 mois','',TEAL)),
x09: card('URGENCE', 'Signes d\'urgence', pr('Vomissements','de sang','',RED)+pr('Selles','noires','',RED)+pr('Confusion','ou somnolence','',RED)+pr('Fièvre','avec ventre gonflé','',RED), true),
x10: card('À RETENIR', 'Cinq idées', [['fibrose avancée du foie',TEAL],['alcool, hépatites, foie gras',OR],['longtemps silencieuse',OR],['traiter la cause change le pronostic',GREEN],['sang vomi ou confusion : urgence',RED]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x11: outroScene(`EASL ; OMS ; recommandations nationales<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
