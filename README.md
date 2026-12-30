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

## Sources du réalisme

- **Adresses** : Base Adresse Nationale, géocodage de la Géoplateforme (IGN). L'adresse tapée n'est envoyée qu'à ce service public, puis reste dans le téléphone.
- **Immeubles** : hauteurs, étages, matériaux et années, BD TOPO (IGN), licence ouverte.
- **Sol** : photographies aériennes BD ORTHO (IGN), licence ouverte.
- **Façades** : photos à 360° de Panoramax (Licence Ouverte ou CC BY-SA 4.0 selon l'auteur), projetées sur les murs pendant la conduite ; les auteurs sont crédités à l'écran. Un bouton ouvre aussi Google Street View à l'endroit exact.
- **Rues** : largeurs de chaussée, BD TOPO (IGN).
- **Commerces, arrêts, mobilier, bâtiments publics** : OpenStreetMap, licence ODbL.
- **Matières** (bitume, pavés, ardoise, pierre, crépi, plaque d'égout) : ambientCG, CC0, via le style d'OSM2World.
- **Reflets sur les carrosseries** : panoramas Poly Haven, CC0.
- **Voitures** : d'après deux véhicules fictifs, « aiSim Archer » (aiMotive, exemple ASAM OpenMATERIAL 3D, MPL 2.0, https://github.com/asam-ev/OpenMATERIAL-3D) et « Car Concept » (Eric Chadwick, © 2024 Darmstadt Graphics Group GmbH, CC BY 4.0, https://github.com/KhronosGroup/glTF-Sample-Assets), logos retirés. `outils/voitures.mjs` les simplifie et produit `src/41db_donnees_voitures.js`, qui reste sous ces mêmes licences ; `src/41da_vraies_voitures.js` en tire la citadine, la compacte, le SUV, la berline, le break et la mini.
- Le van, le bus et le camion sont modelés par l'application. Aucune marque réelle.

## Commandes au doigt

Par défaut, on glisse le pouce gauche n'importe où près du volant (58 px suffisent pour braquer à fond) et une seule surface sert aux pédales : le doigt passe du frein à l'accélérateur sans se lever. Autres choix : flèches, volant rond, téléphone incliné. À l'horizontale, la route prend tout l'écran.

## Manette

PlayStation, Xbox et manettes compatibles, en Bluetooth ou en USB : conduite, vibrations et navigation dans les menus. Commandes dans Conduite, « Jouer à la manette », et dans « Pause et réglages » pendant la conduite.

## Chocs et mode Cavale

- En balade, le volant n'est jamais corrigé et la voiture n'est jamais replacée : murs, voitures, poteaux, arbres, bord de l'eau et piétons sont gérés dans `src/42c_chocs.js`.
- « Cavale » (`src/48b_cavale.js`) est un jeu séparé des leçons : cinq étoiles de recherche, police qui suit les rues puis poursuit à vue, arrestation, reprise au commissariat ou chez soi. Pas de sang, pas d'enfant, chacun se relève.

## Moteur d'image

Bruit procédural, relief (normal maps), rugosité, occlusion ambiante, ciels HDR calculés pour l'appli, ombres douces, réflexion plane sur sol mouillé, diffusion sous la surface (feuilles, peau), particules, lumière volumétrique, flou de mouvement et étalonnage. Trois niveaux de qualité, réglés automatiquement selon le téléphone.

## Monaco et le relief

- `src/47g_monaco_donnees.js` contient la ville : rues, immeubles et côte © les contributeurs d'OpenStreetMap (extrait de juillet 2012, ODbL), et une grille d'altitudes NASA SRTM recalée sur une centaine de repères. Rien n'est téléchargé.
- `src/47f_relief.js` donne une altitude à chaque point de chaque rue (pente douce, écart mini entre deux étages), puis pose le terrain, les murs de soutènement, les ponts et les tunnels. La voiture, la circulation, les piétons et la police restent à leur étage.
- `src/49b_monaco.js` : lieux, hauteurs d'immeubles imaginées, palmiers, yachts, page de départ. La « GT Azurine » est une voiture inventée.
- `src/47h_hollande.js` : tulipes et moulins devant les maisons de la rue Pierre Abélard, à Nantes.
