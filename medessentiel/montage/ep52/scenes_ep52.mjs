// Fonds de scène de l'épisode 52 (terminologie médicale : décoder la langue médicale). Contenu original (capture tierce non reprise). Usage: THEME=brand node scenes_ep52.mjs <outDir>
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:12px 0;align-items:center"><div style="font-size:50px;font-weight:900;color:${c};min-width:250px">${a}</div><div><div style="font-size:36px;font-weight:800">${b}</div><div style="font-size:28px;font-weight:500;opacity:.8">${ex}</div></div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Hémoptysie,<br>mélæna,<br>asthénie…`, `Ces mots<div style="color:#13A8A8;margin-top:12px">se décodent</div>`),
x02: introScene(52, `Les <span style="color:${TEAL}">termes médicaux</span> à connaître`),
x03: card('LE SECRET', 'Des mots en briques', pr('préfixe', 'début de mot', 'hyper-, brady-, dys-') + pr('racine', 'cœur de mot', 'cardio, gastr, néphr') + pr('suffixe', 'fin de mot', '-ite, -algie, -émie')),
x04: card('DÉBUT 1/2', 'Les préfixes', pr('a-, an-', 'absence', 'anémie · apnée') + pr('hyper-', 'excès', 'hypertension') + pr('hypo-', 'insuffisance', 'hypoglycémie')),
x05: card('DÉBUT 2/2', 'Les préfixes (suite)', pr('brady-', 'lent', 'bradycardie') + pr('tachy-', 'rapide', 'tachycardie') + pr('dys-', 'trouble, difficulté', 'dyspnée · dysphagie') + pr('poly- / oligo-', 'beaucoup / peu', 'polyurie · oligurie')),
x06: card('FIN 1/3', 'Les suffixes', pr('-ite', 'inflammation', 'appendicite · gastrite') + pr('-algie', 'douleur', 'céphalalgie · myalgie') + pr('-émie', 'sang', 'anémie · hyperglycémie') + pr('-urie', 'urine', 'hématurie')),
x07: card('FIN 2/3', 'Les suffixes (suite)', pr('-pathie', 'maladie', 'cardiopathie') + pr('-mégalie', 'volume augmenté', 'splénomégalie') + pr('-pénie', 'nombre diminué', 'thrombopénie')),
x08: card('FIN 3/3', 'Gestes chirurgicaux', pr('-ectomie', 'ablation', 'appendicectomie') + pr('-tomie', 'incision', 'ouverture') + pr('-stomie', 'orifice créé', 'colostomie') + pr('-scopie', 'regarder', 'coloscopie')),
x09: card('À RETENIR', 'Deux écoulements', pr('-rragie', 'écoulement abondant (sang)', 'hémorragie', RED) + pr('-rrhée', 'écoulement de liquide', 'diarrhée', TEAL)),
x10: card('ATTENTION', 'Une lettre change tout', pr('-ite', 'inflammation', 'arthrite') + pr('-ose', 'état chronique ou dégénératif', 'arthrose', OR)),
x11: card('EN SALLE', 'À connaître', pr('prurit', 'démangeaison', '') + pr('céphalée', 'mal de tête', '') + pr('émèse', 'vomissement', '') + pr('asthénie', 'fatigue anormale', 'paresthésie : fourmillements')),
x12: card('CONFUSION 1', 'Parésie ou plégie ?', pr('parésie', 'force diminuée', 'le muscle fonctionne moins bien', OR) + pr('plégie', 'paralysie complète', 'hémi- · para- · tétra-', RED)),
x13: card('CONFUSION 2', 'Sang par la bouche', pr('hémoptysie', 'sang craché', 'origine : poumons', RED) + pr('hématémèse', 'sang vomi', 'origine : tube digestif haut', RED), true),
x14: card('CONFUSION 3', 'Sang dans les selles', pr('mélæna', 'selles noires, collantes', 'saignement digestif haut', RED) + pr('rectorragie', 'sang rouge vif', 'par l\'anus', RED), true),
x15: card('TROIS DE PLUS', 'À ne pas oublier', pr('syncope', 'perte de connaissance brève', '') + pr('cyanose', 'peau ou lèvres bleutées', '') + pr('ictère', 'jaunisse', 'peau et yeux jaunes')),
x16: outroScene(`Vocabulaire médical classique (racines grecques et latines)<br>À valider par relecture médicale<br>Vidéos : Pixabay`),
};
await render(process.argv[2], scenes);
