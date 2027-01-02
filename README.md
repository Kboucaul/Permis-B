# Cahier permis

Le code de la route et la conduite, en trois espaces :

- **Le code** (la théorie) : 14 cours, 14 labos, exercices, code en voiture et examen blanc en situation (40 scènes 3D).
- **La conduite** (la pratique) : 15 leçons au simulateur 3D, 7 cours, 15 labos, examen pratique blanc et programme contre la peur de conduire.
- **Conduite libre** : Paris, Nantes, Bordeaux, Bruxelles, Préfailles, Monaco et Valbourg, seul ou avec ses amis.

L'écran ouvert est `S.tab` (`acc`, `code`, `cond`, `libre`) ; les pages sont dans `src/60_application.js`. Les labos sont rangés par espace dans `LABS` et reliés aux cours par `LAB_M` (`src/57_labos_conduite.js`). L'icône et le logo viennent de `outils/logo.svg`.

Carte de Nantes : © les contributeurs d'OpenStreetMap, licence ODbL. Les rues et les immeubles sont téléchargés par le téléphone depuis l'API Overpass, puis gardés en mémoire.

Le site est publié par GitHub Pages à chaque envoi sur `main`.

## Modifier l'app
1. Change un fichier dans `src/` (les numéros donnent l'ordre de chargement).
2. Lance `python3 build.py` : il réécrit `index.html`.
3. Augmente le numéro de version dans `sw.js` si tu changes une police, une icône ou `lib/`.
4. Envoie sur `main`.

## Ne montrer que la conduite en ville

`let VILLE_SEULE = true;` dans `src/00_noyau.js` masque les cours, le code, les ateliers, les leçons et les examens. Avec `false`, tout revient, progression comprise.

## Ajouter un exercice
Une ligne dans le champ `ex` d'un module (`src/10_`, `11_` ou `12_`), par exemple :
`Q: Ma question ? | *Bonne réponse ; Mauvaise ; Mauvaise | L'explication.`

La progression est gardée sur l'appareil. « Ma sauvegarde » donne un code pour changer de téléphone.

Le Code de la route et l'enseignant de la conduite font foi.
Moteur 3D : three.js r128 (licence MIT). Polices : Nunito et Bricolage Grotesque (licence OFL).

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
- `src/47f_relief.js` calcule une seule surface d'altitude pour toute la ville : profil doux rue par rue, étalé sur une grille de 4 m (1 m là où deux rues se frôlent en lacets), puis raccordé au terrain mesuré. Rues, trottoirs, carrefours, terrain et mobilier s'y posent tous ; seuls les ponts et tunnels ont leur propre profil. Un dernier passage retire tout ce qui dépasserait dans le gabarit d'une voie. La voiture, la circulation, les piétons et la police restent à leur étage.
- `src/49b_monaco.js` : lieux, hauteurs d'immeubles imaginées, palmiers, yachts, page de départ. La « GT Azurine » est une voiture inventée.
- `src/47h_hollande.js` : tulipes et moulins devant les maisons de la rue Pierre Abélard, à Nantes.

## Physique de la voiture (Rapier3D)

- `src/47i_rapier.js` : en conduite libre en ville (Nantes, Monaco, Cavale), la voiture est un corps [Rapier3D](https://rapier.rs) (Dimforge, Apache-2.0) sur quatre roues suspendues. Les roues touchent les triangles réellement dessinés ; façades, murets, poteaux, arbres et voitures garées sont des volumes fixes.
- Moteur, boîte, freins et direction restent ceux de `src/42_voiture.js` : la voiture se conduit pareil, Rapier gère l'adhérence, la pente, les trottoirs, les sauts et les chocs avec le décor. Les chocs avec les véhicules qui roulent passent toujours par `src/42c_chocs.js`.
- Les leçons, l'examen et les ateliers gardent l'ancienne physique, réglée pour eux. Si `lib/rapier.js` ne se charge pas, la conduite libre s'en sert aussi.
- `lib/rapier.js` est fabriqué par `outils/rapier_build.py` (paquet npm `@dimforge/rapier3d-compat` 0.19.3).

## Bordeaux et Bruxelles

- `src/49c_villes.js` : lieux, textes de page, adresses belges, plaques et styles d'immeubles. Les rouages sont ceux de Nantes (`pageVille(id)`, `reseauVille(id)`), et le centre et les limites de chaque ville sont dans `DEUX_VILLES` (`src/47f_relief.js`).
- Bordeaux utilise les mêmes services que Nantes (OpenStreetMap, IGN, Base Adresse Nationale, Panoramax). Bruxelles se passe de l'IGN : les adresses viennent de [Photon](https://photon.komoot.io), et les hauteurs absentes de la carte sont imaginées.
- Pour ajouter une ville : une entrée dans `DEUX_VILLES`, une dans `PAGES_V`, une liste de lieux dans `LIEUX_V`, et un bouton dans `volant()`.

## Préfailles

`src/49d_prefailles.js` : le trait de côte d'OpenStreetMap devient un contour de mer fermé (`oceans()`), avec des rochers à la place des quais, les plages au pied et des pêcheries inventées, posées au hasard le long de la côte. La zone va de la pointe Saint-Gildas à Pornic.

Depuis la version 27, le terrain vient des mesures de l'IGN (`src/49f_vrai.js`, licence ouverte), lues par le téléphone et gardées dans sa base locale :

- **Altitudes** : couche RGE ALTI du service WMS raster, grille de 10 m, lissée (`releveVille`). Rues, maisons et terrain suivent la même surface. Si le service ne répond pas en 50 s, la ville reste à plat.
- **Toits et arbres** : modèle de hauteur LiDAR HD, 1,5 m par point (`vueLaser`). Il donne la hauteur des murs, le faîte, le sens du toit, chaque arbre et chaque haie. Aussi utilisé à Nantes, Bordeaux et Paris avec l'image « Beau » ou « Ultra ».
- **Couleur des toits** : moyenne de la photo aérienne sur chaque bâtiment.
- Le sens des lignes de la grille (nord ou sud en premier) est deviné en comparant avec la mer ou les bâtiments.

`src/49g_cote.js` dessine la falaise, le platier, les plages, la lande d'ajoncs, les pins, les villas de la corniche, les pontons, les blockhaus et le sémaphore de la pointe Saint-Gildas. Le sémaphore et les villas sont modélisés d'après des descriptions écrites, pas relevés sur place. Rien ne vient de Google Maps ni de Google Earth : leurs conditions interdisent de copier ou de garder leurs images.

### Version 28 : les quatre villes françaises sur le vrai terrain

Réglé avec les vraies données de l'IGN, pas seulement avec de fausses réponses.

- **Terrain** : grille large pour toute la ville (`releveVille`), puis grille de 3 m près de la voiture (`carreFin`, LiDAR HD). Chaque rue y est remise à plat d'un bord à l'autre. `nappeDouce` dessine le sol en maille régulière de 2,5 ou 5 m.
- **Ponts** : les étages d'OpenStreetMap sont utilisés à Nantes, Bordeaux, Paris et Préfailles. `culees` demande l'altitude exacte de chaque bout de pont, `ponts` calcule la pente et le passage au-dessus des rues.
- **Eau** : chaque fleuve ou bassin est à son niveau mesuré. À Préfailles, c'est le terrain réel qui plonge dans la mer (`MAREE`), avec les rochers découverts.
- **Secours** : `49h_secours.js` remplace OpenStreetMap par la BD TOPO quand les serveurs de cartes sont saturés. Ces données sont gardées trois jours, puis redemandées.
- Si les altitudes n'arrivent pas, la ville revient à plat et les ponts avec elle.

### Version 32 : corps, véhicules, arbres et matières

- **Personnages** (`41f_corps.js`) : corps, vêtements, cheveux et sacs calculés (`tirage`, `corpsGeo`), tendus sur un squelette de 17 os (`OS`). `PedMesh.anime` règle la marche sur la vitesse réelle, tourne la tête vers la voiture, gère course, chute et téléphone. Deux finesses selon la distance.
- **Véhicules** (`41g_rouages.js`) : vélos et motos avec pilote qui pédale et se penche (`deuxRoues`), suspensions roue par roue (`suspensions`), conducteur assis (`auVolant`), mains et bras sur le volant 3D (`mainsVolant`).
- **Arbres** (`41h_arbres.js`) : tronc, branches et rameaux calculés près de la voiture (`Foret`), images croisées au loin ; le nombre dépend du niveau d'image.
- **Matières physiques** (`41i_matieres_pbr.js`) : carrosserie à deux couches (`laque`), métal, verre, crépi (`murMat`). `PIECE_GL` dessine une pièce en volume derrière chaque vitre ; la nuit, les fenêtres, vitrines, bus et feux émettent leur lumière.
- **Niveaux de performance** (`PERF` dans `41e_rendu.js`) : Bas, Moyen, Élevé, Max règlent pixels, ombres, portée de vue, passants, circulation, arbres en volume, rétroviseurs et pièces derrière les vitres. `Sim.niveau(n)` change en roulant.
- **Sans à-coups** : `dessineG` est un générateur, `W.suivre` le fait avancer quelques millisecondes par image et `W.devoile` montre les pièces deux par deux ; `souffle()` découpe les longs calculs de données ; `Sim.chauffe` prépare toutes les matières au chargement ; la mini-carte garde son fond (`fondCarte`). Mesure : chronomètre de chaque étape sur 30 s de conduite.
- **Mise en route** (`42b_contact.js`, `04b_contact.css`) : écran d'attente commun. `new Contact(élément, { v, nom, quoi, retour })`, puis `tbEt(étape, avancement)` ; les étapes et leurs voyants sont dans `MISE`, les silhouettes de villes dans `REPERE`.
- **Sol provisoire** : une nappe grise remplace l'îlot qui n'est pas encore construit.

## Comptes, amis et conduite à plusieurs
Le compte est celui du Cahier du CAP Électricien et des Jeux de société : même projet Supabase, même e-mail, même mot de passe.

- `supabase/installation.sql` : trois tables `permis_…` sans accès direct, des fonctions qui vérifient qui demande quoi, et la règle du canal temps réel. Le fichier peut être rejoué sans risque.
- `src/61_compte.js` : connexion, mot de passe oublié, sauvegarde des kilomètres. Les réglages et les adresses tapées restent sur l'appareil.
- `src/62_amis.js` : code ami, demandes, liste des amis en ligne (signe de vie toutes les 30 secondes).
- `src/61b_avatar.js` : avatar dessiné en SVG (neuf réglages), voiture préférée et sa couleur, vues par les amis.
- Invitations à rouler : valables deux heures, affichées dans l'appli ouverte (pas de notification quand elle est fermée).
- `src/63_ensemble.js` : rouler ensemble. Canal privé « permis-<compte de l'hôte> », ouvert à l'hôte et à ses amis seulement. Chaque téléphone envoie sa voiture quand sa trajectoire s'écarte de ce que l'autre peut deviner (environ 2 messages par seconde en ville), et rien du tout quand il est seul. Quatre voitures au plus.
- La circulation et les piétons sont propres à chaque téléphone. La Cavale reste un jeu seul.
- L'offre gratuite de Supabase compte 2 millions de messages temps réel par mois, soit une soixantaine d'heures à deux.
- Invitation : `https://kboucaul.github.io/Permis-B/?ami=CODE`.

## Écran immersif et simulation libre
- `src/45c_immersif.js` : la scène 3D occupe tout l'écran, commandes translucides, zones tactiles invisibles, caméra arrière avec inertie et vue libre à 360°, volant et rétroviseurs 3D. Le réglage « Écran » permet de revenir au tableau de bord.
- Deux réglages indépendants, gardés entre les sessions : `S.set.ana` (analyse de conduite) et `S.set.regl` (règles enfreintes). Ils ne jouent qu'en conduite libre : les leçons et les examens notent toujours.
- Manette : stick droit pour regarder autour, clic du stick gauche pour masquer l'affichage.
- `VILLE_SEULE = false` dans `src/00_noyau.js` : cours, ateliers et code sont de retour.

## Paris
- `src/49e_paris.js` : lieux, style haussmannien (six niveaux, pierre blonde, balcons filants aux 2e et 5e étages, toits de zinc) et dix-neuf monuments modélisés dans le code à leurs vraies dimensions, posés à leurs vraies coordonnées (à quelques mètres près).
- La zone chargée d'emblée va du Trocadéro à la Bastille et de Montparnasse à Montmartre. Ailleurs dans Paris, l'appli charge six kilomètres autour de l'adresse tapée.
- La ville est à plat : Montmartre ne monte pas. De loin, le Sacré-Cœur est remonté à sa hauteur réelle.

## Image, physique et sons de la conduite libre
- `src/45d_ressenti.js` : reflets de la vraie rue sur la carrosserie du joueur (un cube de six petites images redessinées face par face), surfaces sous les roues (bitume, pavés, herbe), caractère de chaque voiture, mesure de la fluidité.
- Peinture vernie (reflet de soleil net, paillettes de métal), vitres en retrait sur les façades, feuillages au vent, chaussée mouillée plus sombre.
- Météo « Temps changeant » : soleil, averse, route qui sèche ; l'adhérence suit (`CYCLE_T` dans `41b_paysage.js`).
- Quatre niveaux d'image : Fluide, Équilibré, Beau, Ultra. « Automatique » baisse seul si l'appareil peine.
- Pause, puis « Mesurer la fluidité » : moyenne et pire cas sur 15 secondes, sur l'appareil lui-même.
