// Fonds de scène de l'épisode 085 (Femme et enfant). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Règles douloureuses,<br>nausées de grossesse,<br>diarrhée de l'enfant.`, `Quatre situations,<div style="color:#13A8A8;margin-top:12px">quatre traitements</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">Santé de la <span style="color:#13A8A8">femme</span> et de l’<span style="color:#13A8A8">enfant</span></div>`,
x03: card('RÈGLES DOULOUREUSES', 'Anti-inflammatoires', pr('1re intention','anti-inflammatoires non stéroïdiens','',GREEN)+pr('Exemples','ibuprofène, naproxène, acide méfénamique','',TEAL)+pr('Quand','dès le début de la douleur','',OR)+pr('Alternative','paracétamol','',TEAL)),
x04: card('ALERTE', 'Consulter', pr('Douleur','très forte, qui ne cède pas','',RED)+pr('Cause possible','endométriose','',OR)+pr('Option','contraception hormonale, avis médical','',TEAL), true),
x05: card('NAUSÉES DE GROSSESSE', 'D\'abord des mesures simples', pr('Mesures','repas fractionnés, petites gorgées','',TEAL)+pr('Gingembre','peut aider','',GREEN)+pr('1re intention','doxylamine et vitamine B6','',GREEN)+pr('Autres','métoclopramide, méclozine, ondansétron','',OR)),
x06: card('ALERTE', 'Forme sévère', pr('Boire','plus possible','',RED)+pr('Poids','perte de poids','',RED)+pr('Vomissements','sans arrêt','',RED), true),
x07: card('DIARRHÉE DE L\'ENFANT', 'Réhydrater', pr('Principal','SRO, petites quantités','',GREEN)+pr('Zinc','réduit durée et gravité','',GREEN)+pr('Alimentation','continuer, allaiter','',TEAL)+pr('Antibiotiques','pas systématiques','',OR)),
x08: card('ALERTE', 'Urgence', pr('Enfant','très somnolent','',RED)+pr('Boisson','refuse de boire','',RED)+pr('Déshydratation','yeux enfoncés, urines rares','',RED)+pr('Selles','sang','',RED), true),
x09: card('HTA DE LA GROSSESSE', 'Prééclampsie', pr('À éviter','inhibiteurs de l\'enzyme de conversion','',RED)+pr('Habituels','méthyldopa, labétalol, nifédipine','',GREEN)+pr('Forme sévère','sulfate de magnésium','',OR)+pr('Aspirine faible dose','prévention, sur avis médical','',TEAL)),
x10: card('ALERTE', 'Consulter immédiatement', pr('Tête','mal de tête intense','',RED)+pr('Vue','troubles de la vue','',RED)+pr('Ventre','douleur en haut','',RED)+pr('Gonflement','brutal, visage et mains','',RED), true),
x11: card('À RETENIR', 'Quatre idées', [['règles douloureuses : anti-inflammatoire tôt',TEAL],['nausées de grossesse : mesures simples, puis doxylamine et B6',GREEN],['diarrhée de l\'enfant : SRO et zinc',GREEN],['HTA de grossesse : méthyldopa, labétalol ou nifédipine',OR]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x12: outroScene(`Informations générales de gynécologie, de pédiatrie et d'obstétrique<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
