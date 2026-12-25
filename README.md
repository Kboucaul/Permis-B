# Cahier de l'apprentissage · Permis B

Le code de la route et la conduite : 21 cours, exercices corrigés, examen blanc en situation (40 scènes 3D), code en voiture, 19 ateliers, simulateur de conduite 3D, conduite dans les vraies rues de Nantes et programme contre la peur de conduire.

Carte de Nantes : © les contributeurs d'OpenStreetMap, licence ODbL. Les rues et les immeubles sont téléchargés par le téléphone depuis l'API Overpass, puis gardés en mémoire.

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
