// Fonds de scène de l'épisode 71 (Maladie de Parkinson). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Un tremblement<br>au repos,<br>des gestes lents.`, `Une écriture<div style="color:#13A8A8;margin-top:12px">de plus en plus petite.</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">La <span style="color:#13A8A8">maladie de Parkinson</span></div>`,
x03: card('DÉFINITION', 'Un manque de dopamine', pr('Neurones','de la substance noire','',RED)+pr('Dopamine','contrôle du mouvement','',TEAL)+pr('Évolution','lente, sur des années','',OR)),
x04: card('SIGNES MOTEURS', 'Trois signes principaux', pr('Tremblement','de repos','',RED)+pr('Rigidité','résistance musculaire','',OR)+pr('Bradykinésie','lenteur des gestes','',OR)+pr('Plus tard','équilibre, chutes','',TEAL)),
x05: card('SIGNES NON MOTEURS', 'Bien avant les tremblements', pr('Odorat','perte','',TEAL)+pr('Digestion','constipation','',TEAL)+pr('Sommeil','mouvements pendant les rêves','',OR)+pr('Humeur','dépression, anxiété','',OR)),
x06: card('DIAGNOSTIC', 'Avant tout clinique', pr('Examen','neurologue','',TEAL)+pr('IRM','élimine d\'autres causes','',TEAL)+pr('Attention','médicaments (neuroleptiques)','',RED)),
x07: card('TRAITEMENT', 'Soulager les symptômes', pr('Lévodopa','le plus efficace','',GREEN)+pr('Autres','agonistes, IMAO-B, ICOMT','',TEAL)+pr('Plus tard','fluctuations, dyskinésies','',OR)+pr('Cas choisis','stimulation cérébrale profonde','',TEAL)),
x08: card('AU-DELÀ DES MÉDICAMENTS', 'Rééducation', pr('Kinésithérapie','activité physique','',GREEN)+pr('Orthophonie','voix, déglutition','',TEAL)+pr('Ergothérapie','soutien psychologique','',TEAL)+pr('Jamais','d\'arrêt brutal','',RED)),
x09: card('CONSULTER', 'Quand consulter', pr('Tremblement','de repos','',OR)+pr('Lenteur','nouvelle','',OR)+pr('Chutes','répétées','',RED)+pr('À savoir','tremblement essentiel ≠ Parkinson','',TEAL)),
x10: card('AU QUOTIDIEN', 'Conseils pratiques', pr('Marche','repères visuels, rythme','',TEAL)+pr('Chutes','domicile sécurisé','',OR)+pr('Médicaments','heures fixes','',GREEN)+pr('Aidant','soutien associatif','',TEAL)),
x11: card('À RETENIR', 'Cinq idées', [['manque de dopamine',TEAL],['tremblement, rigidité, lenteur',OR],['aussi des signes non moteurs',OR],['traitements : soulagent, ne guérissent pas',GREEN],['la rééducation est essentielle',GREEN]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x12: outroScene(`OMS ; recommandations de neurologie<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
