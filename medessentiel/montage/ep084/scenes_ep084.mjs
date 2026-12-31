// Fonds de scène de l'épisode 084 (Cinq infections). Contenu original.
import { TEAL, RED, GREEN, brand, hookScene, outroScene, render } from '../lib.mjs';
const OR = '#E8912D';
const pr = (a, b, ex, c = TEAL) => `<div class="row" style="margin:16px 0;align-items:center"><div style="font-size:48px;font-weight:900;color:${c};min-width:300px">${a}</div><div style="font-size:38px;font-weight:800">${b}</div></div>`;
const card = (chip, title, body, red = false) => `${brand}<div class="card"${red ? ' style="background:#FFF3F3"' : ''}><span class="chip${red ? ' red' : ''}">${chip}</span><h1${red ? ' style="color:#8f1d22"' : ''}>${title}</h1>${body}</div>`;
const scenes = {
x01: hookScene(`Diarrhée aqueuse,<br>raideur de la nuque,<br>mal de gorge.`, `Cinq infections,<div style="color:#13A8A8;margin-top:12px">cinq traitements</div>`),
x02: `${brand}
 <div style="position:absolute;left:34px;top:330px;width:400px"><div style="font-size:30px;font-weight:700;color:${TEAL};letter-spacing:2px">MEDESSENTIEL</div><div style="font-size:48px;font-weight:900;line-height:1.1;margin-top:14px">La médecine, clairement expliquée</div></div>
 <div style="position:absolute;right:34px;top:300px;width:400px;font-size:52px;font-weight:900;line-height:1.1">Cinq <span style="color:#13A8A8">infections</span></div>`,
x03: card('CHOLÉRA', 'Réhydrater d\'abord', pr('Danger','la déshydratation','',RED)+pr('SRO','formes légères à modérées','',TEAL)+pr('Perfusion','Ringer lactate si sévère','',OR)+pr('Antibiotique','complément : doxycycline, azithromycine','',GREEN)),
x04: card('MÉNINGITE BACTÉRIENNE', 'Chaque heure compte', pr('Signes','fièvre, nuque raide, maux de tête','',RED)+pr('Urgence','antibiotique intraveineux tout de suite','',RED)+pr('Fréquents','ceftriaxone ou céfotaxime','',TEAL)+pr('Selon le cas','ampicilline, vancomycine','',OR), true),
x05: card('CORTICOÏDE', 'Début de traitement', pr('Dexaméthasone','dans certaines situations','',OR)+pr('Objectif','réduire les séquelles','',GREEN)+pr('Choix exact','âge, région, recommandations','',TEAL)),
x06: card('VIH', 'Traitement à vie', pr('Traitement','antirétroviraux, chaque jour','',TEAL)+pr('Référence OMS','ténofovir, lamivudine, dolutégravir','',GREEN)+pr('Alternative','éfavirenz','',OR)+pr('Cotrimoxazole','prévention, pas un antirétroviral','',RED)),
x07: card('BIEN SUIVI', 'Charge virale indétectable', pr('Virus dans le sang','indétectable','',GREEN)+pr('Transmission sexuelle','plus de transmission','',GREEN)+pr('Arrêt du traitement','le virus remonte','',RED)),
x08: card('ANGINE', 'Rarement bactérienne', pr('Cause fréquente','virus : pas d\'antibiotique','',TEAL)+pr('Streptocoque','test rapide','',OR)+pr('Antibiotique','amoxicilline ou pénicilline V','',GREEN)+pr('Allergie','azithromycine','',OR)),
x09: card('CONSULTER', 'Signes d\'alerte', pr('Douleur','empêche d\'avaler','',RED)+pr('Fièvre','qui persiste','',RED)+pr('Gorge','très gonflée','',RED), true),
x10: card('VAGINOSE BACTÉRIENNE', 'Déséquilibre de la flore', pr('Nature','pas une IST au sens strict','',TEAL)+pr('Signes','pertes, odeur désagréable','',OR)+pr('Traitement','métronidazole, tinidazole, secnidazole','',GREEN)+pr('Alternative','clindamycine','',TEAL)),
x11: card('À RETENIR', 'Cinq traitements', [['choléra : réhydrater d\'abord',TEAL],['méningite : traiter tout de suite, par voie intraveineuse',RED],['VIH : trois médicaments, chaque jour, à vie',GREEN],['angine : antibiotique seulement si streptocoque',OR],['vaginose : un nitro-imidazolé',TEAL]].map(([t,c],i)=>`<div class="row" style="margin:10px 0;align-items:center"><div style="font-size:44px;font-weight:900;color:${c};min-width:60px">${i+1}</div><div style="font-size:36px;font-weight:800">${t}</div></div>`).join('')),
x12: outroScene(`Informations générales d'infectiologie<br>Plans de coupe : Pixabay<br>Informations générales — à valider par relecture médicale`),
};
await render(process.argv[2], scenes);
