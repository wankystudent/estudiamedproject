# MedEssentiel Daily — système de contenu quotidien (hors vidéos)

Objectif : une publication utile chaque jour, en complément des 2 vidéos/jour (08:00 et 17:30 AST), sans les remplacer.
Langue : français. Format : visuel vertical/carré (Canva) + légende + question d'engagement.

## Calendrier hebdomadaire
| Jour | Contenu |
|---|---|
| Lundi | Image médicale du jour (maladie : définition, signes, diagnostic, traitement, points clés) |
| Mardi | Cas clinique interactif (sans réponse) |
| Mercredi | Quiz médical (A–D), réponse en commentaire |
| Jeudi | Fiche de révision (pharmaco, pédiatrie, gynéco-obstétrique, urgences, médecine interne en rotation) |
| Vendredi | Le saviez-vous médical ? |
| Samedi | Correction du cas clinique de mardi + explication |
| Dimanche | Résumé médical de la semaine (corrections du quiz, rappel des vidéos) |

Créneau proposé : 12:30 AST (entre les deux vidéos), à ajuster selon l'audience.

## Workflow
1. Choisir le sujet selon le calendrier éditorial (jamais deux fois le même sujet de la semaine ; croiser avec `publication/videos.json`).
2. Vérifier chaque fait sur des sources médicales sérieuses ; noter la source dans `daily/semaine-XX.md`.
3. Rédiger en français : visuel, légende, hashtags, question d'engagement, correction.
4. Créer le visuel dans Canva (kit de marque MedEssentiel).
5. Programmer via Zernio (Facebook ; YouTube non applicable aux images).
6. Mettre à jour `daily/SUIVI_DAILY.md`.

## Règles de sécurité
- Aucun cas clinique avec erreur médicale : toute réponse/explication est vérifiée, surtout urgences, médicaments, pédiatrie.
- Cas toujours fictifs, avec mention « cas fictif à visée pédagogique ».
- Aucune dose chiffrée sans source citée ; sinon signaler « à valider par relecture médicale ».
- Les corrections ne sont publiées qu'après la période de réponse.

## Modèle de cas clinique
CAS CLINIQUE DU JOUR — <spécialité> — <titre>
Présentation (âge, motif, antécédents, examen, examens complémentaires si utile)
Question : première conduite à tenir ?
A / B / C / D
Mention : cas fictif à visée pédagogique ; la conduite réelle dépend de l'évaluation clinique complète.
