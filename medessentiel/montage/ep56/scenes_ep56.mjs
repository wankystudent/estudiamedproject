// Fonds de scène de l'épisode 56 (codes d'urgence hospitaliers). Contenu original (affiche tierce non reprise).
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:58px;font-weight:900;color:${c};min-width:290px">${a}</div><div style="font-size:44px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`« Code bleu,<br>deuxième étage. »`, `Que se passe-t-il<div style="color:#13A8A8;margin-top:12px">à l'hôpital ?</div>`),
x02: introScene(56, `Les <span style="color:${TEAL}">codes d'urgence</span> à l'hôpital`),
x03: card('POURQUOI ?', 'Des codes', pr('Agir', 'vite', '') + pr('Éviter', 'la panique', '') + pr('Prévenir', 'le personnel', '')),
x04: card('ATTENTION', 'Pas de système mondial', pr('Varie', 'selon pays', '', RED) + pr('Varie', 'selon établissement', '', RED) + pr('Exemples', 'hôpital canadien', ''), true),
x05: card('MÉDICAL', 'Urgences médicales', pr('Bleu', 'urgence médicale', 'arrêt cardiaque', '#2F6FD0') + pr('Rose', 'nourrisson / enfant', '', '#E0709A')),
x06: card('SÉCURITÉ', 'Sécurité', pr('Blanc', 'personne violente', '') + pr('Argent', 'personne armée', '') + pr('Mauve', 'prise d\'otage', '') + pr('Noir', 'alerte à la bombe', '')),
x07: card('LIEUX', 'Environnement', pr('Rouge', 'incendie', '', RED) + pr('Vert', 'évacuation', '', GREEN) + pr('Brun', 'déversement chimique', '', OR)),
x08: card('PANNES', 'Infrastructure', pr('Gris', 'panne importante', '') + pr('Gris « button down »', 'exclusion d\'air externe', '') + pr('Orange', 'désastre externe', '', OR)),
x09: card('DISPARUS', 'Disparitions', pr('Jaune', 'patient manquant', '', OR) + pr('Ambre', 'enfant manquant', '', OR)),
x10: card('VISITEUR', 'Que faire ?', pr('Rester', 'calme', '') + pr('Suivre', 'le personnel', '') + pr('Libérer', 'couloirs et ascenseurs', '') + pr('Ne pas', 'filmer', '', RED)),
x11: card('ÉTUDIANT', 'Dès le premier jour', pr('Demander', 'la liste des codes', '') + pr('Repérer', 'issues et rassemblement', '')),
x12: card('À RETENIR', 'Quatre idées', pr('1', 'un code = un plan', '') + pr('2', 'évite la panique', '') + pr('3', 'varie selon l\'hôpital', '', RED) + pr('4', 'suivre le personnel', '')),
x13: outroScene(`Exemples d'une liste hospitalière canadienne ; codes variables selon l'établissement<br>À valider par relecture<br>Vidéos : Pixabay`),
};
await render(process.argv[2], scenes);
