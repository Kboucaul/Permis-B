# Cahier de l'apprentissage · Permis B

Le code de la route et la conduite : 21 cours, exercices corrigés, 6 ateliers pratiques, simulateur de conduite 3D, balade libre (4 voitures, lumière du jour, radio, imprévus), examens blancs et programme contre la peur de conduire.

Le site est publié par GitHub Pages à chaque envoi sur `main`.

## Modifier l'app
1. Change un fichier dans `src/` (les numéros donnent l'ordre de chargement).
2. Lance `python3 build.py` : il réécrit `index.html`.
3. Augmente le numéro de version dans `sw.js` si tu changes une police, une icône ou `lib/`.
4. Envoie sur `main`.

## Ajouter un exercice
Une ligne dans le champ `ex` d'un module (`src/10_`, `11_` ou `12_`), par exemple :
`Q: Ma question ? | *Bonne réponse ; Mauvaise ; Mauvaise | L'explication.`

La progression est gardée sur l'appareil. « Ma sauvegarde » donne un code pour changer de téléphone.

Le Code de la route et l'enseignant de la conduite font foi.
Moteur 3D : three.js r128 (licence MIT). Polices : Nunito et Patrick Hand (licence OFL).
