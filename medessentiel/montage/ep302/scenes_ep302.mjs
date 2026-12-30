// Fonds de scène de l'épisode 302 (Traumatisme crânien léger). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Un coup sur la tête,<br>tout semble normal.`, `Mais certains signes<div style="color:#13A8A8;margin-top:12px">doivent alerter.</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">Le <span style="color:#13A8A8">traumatisme crânien</span> léger</div>`,
x03: card('DÉFINITION', 'Un choc sur la tête', pr('La plupart','sont légers','',GREEN)+pr('Commotion','trouble passager du cerveau','',OR)+pr('Imagerie','pas de lésion visible','',TEAL)),
x04: card('COMMOTION', 'Signes possibles', pr('Tête','mal de tête, vertiges, nausées','',OR)+pr('Sens','lumière, bruit','',OR)+pr('Esprit','concentration, confusion brève, amnésie','',TEAL)+pr('Durée','jours à semaines','',GREEN)),
x05: card('ALERTE 1', 'Consulter en urgence', pr('Connaissance','perte, même brève','',RED)+pr('Vomissements','répétés','',RED)+pr('Somnolence','anormale, réveil difficile','',RED)+pr('Confusion','qui s\'aggrave','',RED), true),
x06: card('ALERTE 2', 'Autres signes d\'alerte', pr('Convulsions','ou mal de tête de plus en plus intense','',RED)+pr('Faiblesse','d\'un côté, parole, vue','',RED)+pr('Écoulement','sang ou liquide clair, nez, oreille','',RED)+pr('Aussi','pupille inégale, plaie, os déformé','',RED), true),
x07: card('À RISQUE', 'Plus de vigilance', pr('Âgés','personnes âgées','',OR)+pr('Médicaments','anticoagulants, antiagrégants','',RED)+pr('Coagulation','trouble de la coagulation','',RED)+pr('Alcool, drogues','surveillance plus difficile','',OR)),
x08: card('NOURRISSON ET ENFANT', 'Signes qui font consulter', pr('Pleurs','inconsolables','',RED)+pr('Refus','de manger','',OR)+pr('Vomissements','répétés','',RED)+pr('Aussi','bosse volumineuse, endormissement anormal','',RED)),
x09: card('ÉVALUATION', 'Avis médical', pr('Chute','de haut','',OR)+pr('Accident','de la route','',OR)+pr('Choc','à grande vitesse','',OR)),
x10: card('MÉDECIN', 'Examen et scanner', pr('Examen','conscience, force, sensibilité, pupilles','',TEAL)+pr('Scanner','selon des règles de décision','',TEAL)+pr('Critères','âge, vomissements, anticoagulants, amnésie','',OR)+pr('Mais','pas systématique','',GREEN)),
x11: card('À LA MAISON', 'Surveillance', pr('Surveiller','24 premières heures, un proche','',TEAL)+pr('Douleur','paracétamol si mal de tête','',TEAL)+pr('Éviter','alcool, sports de contact, effort intense','',RED)+pr('Alerte','appeler les secours','',RED)),
x12: card('REPRISE', 'Reprendre progressivement', pr('Repos','les premiers jours','',GREEN)+pr('Reprise','progressive, selon les symptômes','',TEAL)+pr('Trop tôt','nouveau choc, plus grave','',RED)+pr('Plusieurs semaines','consulter','',OR)),
x13: card('PRÉVENTION', 'Protéger la tête', pr('Casque','à vélo et à moto','',TEAL)+pr('Voiture','ceinture, siège enfant','',TEAL)+pr('Escaliers','sécurisés pour les petits','',OR)),
x14: card('À RETENIR', 'Quatre idées', [['un choc à la tête mérite une surveillance',TEAL],['perte de connaissance, vomissements, somnolence, confusion, convulsions, faiblesse : urgence',RED],['anticoagulants, âgés, jeunes enfants : plus à risque',OR],['reprise du sport progressive',GREEN]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x15: outroScene(`Informations générales de médecine d'urgence<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
