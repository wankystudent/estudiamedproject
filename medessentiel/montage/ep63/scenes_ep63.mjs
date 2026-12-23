// Fonds de scène de l'épisode 63 (ADA Standards of Care 2027). Contenu original ; source : communiqué ADA du 14/12/2026 et section 9.
import { TEAL, RED, GREEN, brand, ico, I, item, hookScene, introScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:54px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:42px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Les règles<br>du diabète<br>changent.`, `<div style="color:#13A8A8">ADA 2027</div>Qu\'est-ce qui<br>change vraiment ?`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">Diabète : <span style="color:${TEAL}">ADA 2027</span></div>`,
x03: card('LE CADRE', 'Standards of Care 2027', pr('ADA','mise à jour annuelle','')+pr('Comité','experts multidisciplinaires','')+pr('Publié','14 décembre 2026','')),
x04: card('ATTENTION', 'Des recommandations', pr('Société','savante américaine','')+pr('Inspirent','beaucoup de pays','')+pr('Ne remplacent pas','le médecin','',RED), true),
x05: card('THÈME 1', 'Technologie : le capteur', pr('CGM','mesure continue','')+pr('Considérer','dès le début','')+pr('Usage','élargi','',GREEN)),
x06: card('POURQUOI', 'Au-delà de l\'HbA1c', pr('HbA1c','moyenne ~3 mois','')+pr('Capteur','pics et creux','',GREEN)+pr('Alerte','hypoglycémie','',RED)),
x07: card('NOUVEAUTÉ', 'GMI', pr('GMI','estimation de l\'HbA1c','')+pr('Usage','si HbA1c indisponible','')+pr('Ou','non fiable','',OR)),
x08: card('AID', 'Insuline automatisée', pr('Capteur','+ pompe + algorithme','')+pr('Type 1','recommandé','',GREEN)+pr('Type 2','cas sélectionnés','')+pr('Grossesse','inclus','')),
x09: card('GROSSESSE', 'Contrôle serré', pr('Capteur','poursuivi','')+pr('AID','recommandé','',GREEN)+pr('Préparer','avant la conception','')),
x10: card('THÈME 2', 'Cœur, lipides, reins', pr('Diabète','maladie vasculaire','')+pr('Cœur','complications','',RED)+pr('Reins','complications','',RED)),
x11: card('RISQUE CV', 'Lipides individualisés', pr('PREVENT','équations de risque','')+pr('Lp(a)','taux génétique','')+pr('ApoB','particules athérogènes','')),
x12: card('REIN', 'Protection précoce', pr('Bilan','DFGe + ACR','')+pr('SGLT2','tôt','',GREEN)+pr('CGM / AID','même sous dialyse','')),
x13: card('THÈME 3', 'Obésité', pr('Objectif','5 à 7 % de perte','',GREEN)+pr('Préférence','GLP-1 RA','')+pr('Base','mode de vie','')),
x14: card('GLP-1', 'Limites à connaître', pr('Effets','digestifs','',OR)+pr('Coût','accès inégal','',OR)+pr('Arrêt','reprise de poids','',RED), true),
x15: card('NUTRITION', 'Habitudes saines', pr('Moins','ultra-transformés','')+pr('Moins','sucres ajoutés','')+pr('Perte de poids','durable','',GREEN)),
x16: card('METFORMINE', 'Nouvelle place', pr('1er','SGLT2 / GLP-1','',GREEN)+pr('Metformine','généralement 3e','',OR)+pr('Plus tôt','si intolérance','')),
x17: card('METFORMINE', 'Profil', pr('Efficace','sûre, peu chère','',GREEN)+pr('Poids','neutre','')+pr('Effets','digestifs, B12','',OR)),
x18: card('REIN', 'Metformine : repères DFGe', pr('≥ 30','utilisation possible','',GREEN)+pr('< 45','ne pas débuter','',OR)+pr('< 30','arrêter','',RED), true),
x19: card('COÛT', 'Accès aux soins', pr('Coût','barrière fréquente','',OR)+pr('Option','metformine','',GREEN)+pr('Choix','individuel','')),
x20: card('THÈME 4', 'Le foie : MASH', pr('MASH','ex-NASH','')+pr('Évaluer','le risque de fibrose','')+pr('Resmetirom','mentionné','')),
x21: card('THÈME 5', 'Insulines hebdomadaires', pr('1 injection','par semaine','',GREEN)+pr('Option','thérapeutique','')+pr('Attention','hypoglycémie','',RED)),
x22: card('NOUVEAU TYPE', 'Diabète lié à la malnutrition', pr('Reconnu','type distinct','',GREEN)+pr('Contexte','dénutrition','')+pr('Enjeu','populations oubliées','')),
x23: card('THÈME 6', 'Santé mentale', pr('Anxiété','dépression','')+pr('Sommeil','substances','')+pr('Peur','hypo, alimentation','',OR)),
x24: card('PIEDS', 'Prévention', pr('Risque','d\'ulcère évalué','')+pr('Température','suivie à distance','')+pr('Complication','orientation urgente','',RED), true),
x25: card('YEUX ET NERFS', 'Dépistage actualisé', pr('Yeux','intervalles','')+pr('Nerfs','douleur : traitement','')+pr('Détails','texte officiel','',OR)),
x26: card('THÈME 7', 'Populations particulières', pr('Enfant','sommeil, rein, transition','')+pr('Âgé','transitions de soins','')+pr('Hôpital','revoir tôt si hypo','')),
x27: card('EXEMPLE FICTIF', 'Une patiente de 58 ans', pr('Type 2','obésité, rein','')+pr('Capteur','+ protection CV-rénale','',GREEN)+pr('Personne','pas un chiffre','')),
x28: card('À RETENIR', 'Six idées', ['capteur central','cœur et reins','poids = traitement','santé mentale, pieds','metformine : 3e ligne','diabète plus varié'].map((t,i)=>`<div class="row" style="margin:7px 0;align-items:center"><div style="font-size:40px;font-weight:900;color:${i==4?OR:TEAL};min-width:60px">${i+1}</div><div style="font-size:34px;font-weight:800">${t}</div></div>`).join('')),
x29: card('BASES', 'Ressources limitées : l\'essentiel', pr('Dépister','tôt','',GREEN)+pr('Protéger','cœur et reins','')+pr('Soigner','les pieds','')),
x30: outroScene(`Source : American Diabetes Association, Standards of Care in Diabetes—2027<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
