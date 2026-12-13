// Fonds de scène de l'épisode 54 (instruments chirurgicaux de base). Contenu original (vidéo tierce non reprise).
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:58px;font-weight:900;color:${c};min-width:290px">${a}</div><div style="font-size:44px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Une table<br>d'instruments.<br>Un rôle pour chacun.`, `Les instruments<div style="color:#13A8A8;margin-top:12px">chirurgicaux de base</div>`),
x02: introScene(54, `Les <span style="color:${TEAL}">instruments chirurgicaux</span> de base`),
x03: card('LA MÉTHODE', 'Six familles', pr('1', 'Couper', '') + pr('2', 'Saisir', '') + pr('3', 'Clamper', '') + pr('4', 'Écarter', '') + pr('5', 'Suturer', '') + pr('6', 'Aspirer', '', RED)),
x04: card('FAMILLE 1', 'Couper : le bistouri', pr('Lame n° 10', 'large, arrondie', '') + pr('Lame n° 11', 'pointue', '') + pr('Lame n° 15', 'petite, gestes fins', '')),
x05: card('FAMILLE 1', 'Couper : les ciseaux', pr('Mayo', 'structures résistantes', '') + pr('Metzenbaum', 'dissection délicate', '') + pr('À éviter', 'couper des fils (Metzenbaum)', '', RED)),
x06: card('FAMILLE 2', 'Saisir les tissus', pr('Avec griffes', 'tient la peau', '') + pr('Sans griffes', 'atraumatique', 'tissus fragiles', OR)),
x07: card('FAMILLE 3', 'Clamper', pr('Kelly', 'courte et courbe', 'crémaillère') + pr('Moustique', 'petits vaisseaux', '') + pr('Rôle', 'arrêter un saignement', '', RED)),
x08: card('FAMILLE 3', 'Kocher', pr('Kocher', 'avec dents', '') + pr('Tient', 'plus fermement', '') + pr('Mais', 'abîme davantage', '', RED)),
x09: card('PRÉHENSION', 'Allis et Babcock', pr('Allis', 'petites dents', 'tissu à retirer') + pr('Babcock', 'extrémités arrondies', 'intestin sans écraser')),
x10: card('FAMILLE 4', 'Écarter', pr('Manuels', 'tenus par un aide', 'Farabeuf · Deaver') + pr('Autostatiques', 'tiennent seuls', 'Gosset · Beckmann')),
x11: card('ATTENTION', 'Écarteur', pr('Protège', 'les tissus voisins', '') + pr('Risque', 'compression prolongée', '', RED), true),
x12: card('FAMILLE 5', 'Suturer', pr('Porte-aiguille', 'Mayo-Hegar', 'crémaillère') + pr('Résorbable', 'éliminé par le corps', '') + pr('Non résorbable', 'reste ou retiré', '')),
x13: card('FAMILLE 6', 'Aspirer', pr('Yankauer', 'évacue sang et liquides', '') + pr('But', 'garder le champ visible', '')),
x14: card('LES PIÈGES', 'À retenir', pr('Non', 'instruments interchangeables', '', RED) + pr('Compter', 'avant et après', 'compresses · aiguilles') + pr('Passer', 'partie tranchante loin de la main', '', OR), true),
x15: card('À RETENIR', 'Six familles', pr('Couper', 'Saisir', 'Clamper') + pr('Écarter', 'Suturer', 'Aspirer', RED)),
x16: outroScene(`Pratique chirurgicale courante (lames, usages des instruments)<br>À valider par relecture médicale<br>Vidéos : Pixabay`),
};
await render(process.argv[2], scenes);
