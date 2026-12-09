// Fonds de scène de l'épisode 53 (perte de connaissance : que faire ?). Contenu original (vidéo tierce non reprise). Usage: THEME=brand node scenes_ep53.mjs <outDir>
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:12px 0;align-items:center"><div style="font-size:50px;font-weight:900;color:${c};min-width:250px">${a}</div><div><div style="font-size:36px;font-weight:800">${b}</div><div style="font-size:28px;font-weight:500;opacity:.8">${ex}</div></div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Quelqu'un<br>s'effondre.<br>Il ne répond plus.`, `Que faire<div style="color:#13A8A8;margin-top:12px">dans les premières secondes ?</div>`),
x02: introScene(53, `Perte de connaissance : <span style="color:${TEAL}">que faire ?</span>`),
x03: card('LA MÉTHODE', 'Cinq mots', pr('1', 'Sécurité', '') + pr('2', 'Réponse', '') + pr('3', 'Appel', '') + pr('4', 'Respiration', '') + pr('5', 'Action', '', RED)),
x04: card('ÉTAPE 1', 'La sécurité', pr('Regarder', 'autour de vous', 'circulation · fil électrique · fumée') + pr('Ne pas', 's\'exposer', 'rester à distance si danger', RED)),
x05: card('ÉTAPE 2', 'La réponse', pr('Secouer', 'doucement les épaules', '') + pr('Parler fort', '« Vous m\'entendez ? »', '') + pr('Observer', 'yeux · mouvements', '')),
x06: card('ÉTAPE 3', 'Appeler les secours', pr('Appeler', 'sans attendre', 'numéro d\'urgence de votre pays', RED) + pr('Haut-parleur', 'mains libres', '') + pr('Défibrillateur', 'le faire apporter', 'DAE à proximité')),
x07: card('ÉTAPE 4', 'La respiration', pr('Tête', 'basculée en arrière', 'menton relevé') + pr('Regarder', 'écouter, sentir', '10 secondes maximum', OR)),
x08: card('ATTENTION', 'Respiration agonique', pr('Halètements', 'rares et bruyants', 'comme des hoquets', RED) + pr('Ce n\'est pas', 'une respiration normale', 'souvent début d\'arrêt cardiaque', RED), true),
x09: card('ÉTAPE 5', 'Les compressions', pr('Rythme', '100 à 120 / minute', '') + pr('Profondeur', '5 à 6 cm', 'adulte', RED) + pr('Relâcher', 'poitrine bien revenue', '')),
x10: card('FORMATION', 'Et le défibrillateur', pr('Non formé', 'compressions seules', 'sans interruption') + pr('Formé', '30 : 2', 'compressions : insufflations') + pr('DAE', 'suivre la voix', 'il analyse le rythme')),
x11: card('ELLE RESPIRE', 'Position latérale', pr('Sur le côté', 'bouche vers le sol', 'tête légèrement en arrière') + pr('Pas si', 'traumatisme', '', RED) + pr('Surveiller', 'la respiration', 'sinon compressions', OR)),
x12: card('SYNCOPE', 'Perte brève', pr('Retour', 'spontané', 'en quelques instants') + pr('Allonger', 'jambes surélevées', '') + pr('Consulter', 'si palpitations', 'douleur thoracique · chute sans signe', OR)),
x13: card('À ÉVITER', 'Les erreurs', pr('Non', 'asseoir ou relever', '', RED) + pr('Non', 'boire, manger, sucre', 'risque d\'étouffement', RED) + pr('Non', 'eau au visage', 'ni rien dans la bouche', RED), true),
x14: card('À RETENIR', 'Cinq mots', pr('Sécurité', 'Réponse', 'Appel') + pr('Respiration', 'Action', '', RED)),
x15: outroScene(`Recommandations ERC 2025 (Resuscitation 2025;215 Suppl 1)<br>Pratique courante à valider par relecture médicale<br>Vidéos : Pixabay`),
};
await render(process.argv[2], scenes);
