// Fonds de scène de l'épisode 57 (virus ou bactérie). Sujet inspiré d'une capture tierce ; contenu original.
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:58px;font-weight:900;color:${c};min-width:290px">${a}</div><div style="font-size:44px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Rhume, angine,<br>grippe…`, `Virus<div style="color:#13A8A8;margin-top:12px">ou bactérie ?</div>`),
x02: introScene(57, `Virus <span style="color:${TEAL}">ou bactérie</span> ?`),
x03: card('BACTÉRIE', 'Une cellule vivante', pr('Cellule', 'unique, autonome', '') + pr('Se divise', 'seule', '') + pr('Presque toutes', 'inoffensives', '', GREEN)),
x04: card('VIRUS', 'Une particule', pr('Pas', 'une cellule', '', RED) + pr('Contient', 'ADN ou ARN', '') + pr('Se multiplie', 'dans une cellule hôte', '')),
x05: card('3 DIFFÉRENCES', 'Pour s\'y retrouver', pr('1', 'taille et structure', '') + pr('2', 'multiplication', '') + pr('3', 'traitement', '', RED)),
x06: card('TRAITEMENT', 'Antibiotiques', pr('Bactéries', 'oui', '', GREEN) + pr('Virus', 'aucun effet', '', RED) + pr('Antiviraux', 'spécifiques', '', OR), true),
x07: card('RÉSISTANCE', 'Pourquoi c\'est important', pr('Usage', 'inutile = risque', '', RED) + pr('Menace', 'de santé publique', '')),
x08: card('DIAGNOSTIC', 'Comment savoir ?', pr('Examen', 'clinique', '') + pr('Tests', 'rapides, PCR', '') + pr('Culture', 'et antibiogramme', '')),
x09: card('VACCINS', 'Contre les deux', pr('Virus', 'rougeole, grippe', '') + pr('Bactéries', 'tétanos, pneumocoque', '')),
x10: card('À RETENIR', 'Quatre idées', pr('1', 'bactérie = cellule', '') + pr('2', 'virus = particule', '') + pr('3', 'antibiotiques : bactéries', '', RED) + pr('4', 'avis médical', '')),
x11: outroScene(`Microbiologie médicale classique (niveau général)<br>À valider par relecture médicale`),
};
await render(process.argv[2], scenes);
