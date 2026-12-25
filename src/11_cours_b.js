// ─── Cours et exercices (2/3) : autoroute, conducteur, usagers, conditions difficiles, permis, secours, voiture ───
M({ id: 'autoroute', g: 'code', t: 'Autoroute et voies rapides', ic: 'hw', col: '#16779c', th: 'La route', cours: `
# 1. Pourquoi c'est moins effrayant qu'on croit
- Tout le monde va dans le **même sens** : ni croisement, ni feu, ni piéton. Par kilomètre parcouru, l'autoroute est le réseau le plus sûr.
- Tout se joue à trois moments : **entrer, changer de voie, sortir**.

# 2. Entrer : la voie d'accélération
- **1.** Dans la bretelle, regarde déjà le trafic sur ta gauche.
- **2.** Sur la voie d'accélération, **accélère franchement** jusqu'à l'allure du trafic, environ 90 à 110 km/h.
- **3.** Clignotant gauche, rétroviseur, angle mort.
- **4.** Choisis ton espace et glisse-toi dedans sans freiner.
> Le vrai danger, c'est d'arriver **trop lentement**. À 100 km/h au milieu de voitures à 100 km/h, il n'y a presque plus de différence de vitesse : c'est calme.
- Tu **cèdes** aux véhicules déjà sur l'autoroute. En dernier recours, tu t'arrêtes au bout de la voie, jamais sur la bande d'arrêt d'urgence.
@go sim:insertion|S'entraîner à l'insertion

# 3. Rouler
- Voie de **droite** par défaut. Tu te rabats après chaque dépassement.
- Au moins **2 secondes** d'écart, soit **2 traits** de la ligne de rive.
- **80 km/h minimum** sur la voie la plus à gauche, quand la circulation est fluide.
- Pause toutes les **2 heures**, et dès le premier signe de fatigue.

# 4. Sortir
- Repère le panneau de sortie, passe à droite **bien avant**.
- Clignotant droit, entre dans la **voie de décélération**, et freine **seulement** une fois dedans.
- Sortie ratée ? **Continue** jusqu'à la suivante. Jamais de marche arrière.
- Regarde ton compteur en sortant : après une heure à 130, 70 km/h paraît lent.

# 5. Panne ou accident
- Feux de détresse, range-toi sur la **bande d'arrêt d'urgence** ou un refuge, le plus à droite possible.
- Gilet **avant** de sortir, sors par la **droite**, passe derrière la glissière.
- Appelle depuis la **borne orange** (une tous les 2 km environ) : elle te localise.
- **Pas de triangle** sur autoroute : le poser te mettrait en danger.
! La bande d'arrêt d'urgence est réservée aux urgences. Y rouler : 3 points.
- **Corridor de sécurité** : si un véhicule est arrêté avec ses feux de détresse ou un gyrophare, ralentis et change de voie si possible.
`, gloss: `
Voie d'accélération : voie qui sert à prendre la vitesse du trafic avant de s'insérer.
Voie de décélération : voie de sortie où l'on freine.
Bande d'arrêt d'urgence : bande de droite réservée aux urgences.
Corridor de sécurité : s'écarter d'un véhicule en intervention ou en panne.
Bretelle : route courte qui relie l'autoroute au reste du réseau.`, ex: `
Q: Sur la voie d'accélération, ton objectif principal est : | De rouler doucement pour bien regarder ; *D'atteindre l'allure du trafic avant de t'insérer ; De t'arrêter au bout | Entrer trop lentement oblige les autres à freiner. C'est la première cause de frayeur.
Q: Qui est prioritaire à l'entrée d'une autoroute ? | Toi, qui arrives ; *Les véhicules déjà sur l'autoroute ; Celui de droite | Tu cèdes, mais les autres t'aident souvent en changeant de voie.
Q: Tu viens de rater ta sortie. Que fais-tu ? | Tu recules sur la bande d'arrêt d'urgence ; *Tu continues jusqu'à la sortie suivante ; Tu freines et tu coupes | Reculer ou s'arrêter sur autoroute peut tuer.
Q: Où commences-tu à freiner pour sortir ? | Dès le premier panneau ; Sur la voie de droite ; *Dans la voie de décélération | Freiner avant surprend ceux qui te suivent.
Q: Tu tombes en panne sur autoroute. Où attends-tu ? | Dans la voiture, ceinture attachée ; Devant la voiture ; *Derrière la glissière de sécurité | Un véhicule arrêté sur la bande peut être percuté. Sors par la droite, gilet sur le dos.
Q: Faut-il poser le triangle sur autoroute ? | Oui, à 30 mètres ; Oui, à 100 mètres ; *Non, c'est trop dangereux | Les feux de détresse suffisent ; mets-toi à l'abri et appelle.
O: Remets l'insertion sur autoroute dans l'ordre. | Observer le trafic depuis la bretelle ; Accélérer sur la voie d'accélération ; Mettre le clignotant gauche ; Contrôler le rétroviseur et l'angle mort ; Se glisser dans l'espace choisi | On accélère d'abord : la bonne vitesse rend tout le reste facile.
V: L'écart de deux traits de la ligne de rive correspond à une distance de sécurité correcte à 130 km/h. | 1 | Deux traits représentent environ 90 mètres.
V: On peut rester sur la voie du milieu si on roule à la vitesse limite. | 0 | On circule à droite dès que la voie est libre.
Q: Avant d'enfiler ton gilet, tu dois : | Sortir vite ; *Rester assis : le gilet se met avant de sortir ; Ouvrir le coffre | C'est pour ça que le gilet se range dans l'habitacle, pas dans le coffre.
Q: Un véhicule de dépannage est arrêté sur la bande d'arrêt d'urgence, gyrophare allumé. Que fais-tu ? | Rien de spécial ; *Tu ralentis et tu changes de voie si possible ; Tu klaxonnes | C'est le corridor de sécurité, obligatoire depuis 2018.
N: À 130 km/h, quelle distance de sécurité laisses-tu avec la méthode (vitesse ÷ 10) × 6 ? | 78 | m | 13 × 6 = 78 mètres, soit un peu plus de 2 secondes.` });

M({ id: 'conducteur', g: 'code', t: 'Le conducteur : alcool, fatigue, téléphone', ic: 'eye', col: '#b0357a', th: 'Le conducteur', cours: `
# 1. L'alcool
|Conducteur|Limite dans le sang|Dans l'air expiré|
|Permis confirmé|moins de **0,5 g/L**|moins de 0,25 mg/L|
|**Permis probatoire et élève**|moins de **0,2 g/L**|moins de 0,10 mg/L|
- En permis probatoire, c'est donc **zéro verre** : un seul peut suffire à dépasser.
- Un verre standard fait monter d'environ **0,20 à 0,25 g/L**. Bière, vin ou whisky servis au bar : même dose d'alcool.
- L'organisme élimine environ **0,10 à 0,15 g/L par heure**. Ni café, ni douche, ni air frais n'accélèrent.
- Pic d'alcool : 30 minutes à jeun, 1 heure après un repas.
- Dès 0,5 g/L : **6 points**. À partir de **0,8 g/L** : c'est un **délit**.

# 2. Les stupéfiants et les médicaments
- **Tolérance zéro** pour les stupéfiants : 6 points, délit. Avec alcool : **9 points**.
- Médicaments : trois pictogrammes. **Jaune** : soyez prudent. **Orange** : soyez très prudent, avis médical. **Rouge** : ne conduisez pas.

# 3. La fatigue
- Signes : bâillements, paupières lourdes, nuque raide, regard fixe, écarts de trajectoire.
- Une seule solution : **s'arrêter et dormir 15 à 20 minutes**. La musique ou la vitre ouverte ne servent à rien.
- Pause d'au moins 10 à 15 minutes **toutes les 2 heures**.
- Les heures les plus risquées : **2 h à 5 h** et **13 h à 15 h**.

# 4. Le téléphone et les distractions
- Téléphone tenu en main ou écouteurs : **135 euros et 3 points**, même arrêté au feu rouge.
- Lire un message, c'est quitter la route des yeux environ **5 secondes** : à 50 km/h, près de **70 mètres** à l'aveugle.
- Règle le GPS et la musique **avant** de partir.

# 5. Le stress et les émotions
- Une dispute, une mauvaise nouvelle ou un gros stress réduisent l'attention autant que la fatigue.
- Si ça ne va pas, tu t'arrêtes **en lieu sûr**, tu respires, et tu repars quand c'est passé.
@go confiance|Mes outils contre le stress
`, gloss: `
Alcoolémie : quantité d'alcool dans le sang, en grammes par litre.
Permis probatoire : 3 ans après l'examen, 2 ans après une conduite accompagnée.
Micro-sommeil : endormissement de quelques secondes, sans s'en rendre compte.
Vigilance : capacité à rester attentif et prêt à réagir.
Kit mains libres : autorisé s'il est intégré au véhicule, sans oreillette ; il distrait quand même.`, ex: `
Q: En permis probatoire, la limite d'alcool dans le sang est de : | 0,5 g/L ; *0,2 g/L ; 0,8 g/L | 0,2 g/L, ce qui revient à zéro verre.
Q: Tu as 0,9 g/L à minuit. Vers quelle heure es-tu redescendu près de zéro ? | 2 h ; 4 h ; *Entre 6 h et 9 h | On élimine 0,10 à 0,15 g/L par heure : il faut 6 à 9 heures.
Q: Que fait un café après avoir bu de l'alcool ? | Il élimine l'alcool ; *Rien sur l'alcoolémie ; Il divise le taux par deux | Seul le temps fait baisser l'alcool.
Q: Tu as les paupières lourdes sur autoroute. La seule bonne solution est : | Ouvrir la fenêtre ; Monter la musique ; *S'arrêter à la prochaine aire et dormir 20 minutes | Rien ne remplace le sommeil.
Q: Tu lis un message 5 secondes à 50 km/h. Tu as roulé à l'aveugle sur environ : | 10 mètres ; 30 mètres ; *70 mètres | 50 km/h, c'est presque 14 mètres par seconde, donc 5 × 14 = 70 mètres.
Q: Tu consultes ton téléphone en main, à l'arrêt au feu rouge. C'est : | Autorisé, tu es arrêté ; *Interdit, 3 points et 135 euros ; Autorisé moins de 5 secondes | Au feu, tu es toujours en circulation.
V: Un verre de vin servi au restaurant contient à peu près autant d'alcool qu'un demi de bière. | 1 | Les verres standards contiennent tous environ 10 grammes d'alcool pur.
V: Des écouteurs dans une seule oreille sont autorisés au volant. | 0 | Tout dispositif porté à l'oreille est interdit, même un seul écouteur.
Q: La boîte de ton médicament porte un pictogramme rouge de niveau 3. Que fais-tu ? | Tu conduis doucement ; *Tu ne conduis pas ; Tu conduis le jour seulement | Niveau 3 rouge : ne pas conduire. Demande à ton médecin quand reprendre.
C: Qu'est-ce qui marche vraiment contre la fatigue au volant ? | Efficace ; Inutile | Dormir 20 minutes > 1 ; Ouvrir la vitre > 2 ; Monter le son > 2 ; Laisser le volant à quelqu'un de reposé > 1 ; Boire un café et repartir aussitôt > 2 | Le café met environ 30 minutes à agir et ne remplace pas le sommeil.
Q: Conduire après avoir pris des stupéfiants et de l'alcool fait perdre : | 6 points ; *9 points ; 12 points | 9 points depuis juillet 2025, et c'est un délit.
T: Il faut faire une pause au moins toutes les [2 heures], et dès le premier signe de [fatigue]. | 4 heures ; pluie | Les signes arrivent souvent bien avant deux heures.
M: Quels sont des signes de fatigue ? | *Bâiller souvent ; *Avoir la nuque raide ; Avoir faim ; *Dévier de sa trajectoire | Bâillements, raideur et écarts de trajectoire annoncent la somnolence.` });

M({ id: 'usagers', g: 'code', t: 'Piétons, vélos, motos : partager la route', ic: 'users', col: '#2f8f3e', th: 'Les autres usagers', cours: `
# 1. Les piétons
- Tu cèdes le passage à tout piéton **engagé** ou qui **manifeste clairement** l'intention de traverser.
- Ne pas le faire : **6 points** et 135 euros. C'est éliminatoire à l'examen.
- S'il y a un passage à moins de 50 mètres, le piéton doit l'emprunter. Mais s'il traverse ailleurs, tu t'arrêtes quand même.
- **Enfants** : ils voient mal les distances et peuvent courir derrière un ballon. Près d'une école, 30 km/h et pied devant le frein.
- **Personnes âgées ou malvoyantes** (canne blanche) : laisse-leur tout leur temps.
! Une voiture arrêtée devant un passage piéton **cache peut-être quelqu'un**. On ne la double jamais.

# 2. Les cyclistes et trottinettes
- **1 m** d'écart en ville, **1,50 m** hors agglomération.
- Le sas vélo leur est réservé.
- En zone 30, ils peuvent souvent rouler **à contresens** des voitures.
- Des panneaux peuvent les autoriser à **passer au feu rouge**, en cédant aux autres.
- Avant de tourner à droite : **angle mort droit**. Toujours.

# 3. Les motos et scooters
- Ils sont étroits : on croit qu'ils sont **plus loin et plus lents** qu'en réalité.
- **Circulation entre les files** : permise sur certaines voies rapides à trafic dense, à 50 km/h maximum. Laisse l'espace, contrôle avant de changer de voie.

# 4. Les camions et les bus
- Leurs angles morts sont immenses : si tu ne vois pas **leurs rétroviseurs**, ils ne te voient pas.
- Ne te place jamais à leur droite quand ils tournent.
- Un camion plus large peut mordre ta voie en tournant : laisse-lui la place.

# 5. La courtoisie rapporte
- Un geste de la main, laisser s'insérer quelqu'un : ça détend tout le monde. À l'examen, la courtoisie vaut **1 point bonus**.
`, gloss: `
Usager vulnérable : personne sans carrosserie : piéton, cycliste, trottinette, moto.
Double-sens cyclable : les vélos peuvent rouler dans les deux sens d'une rue à sens unique pour les voitures.
Circulation inter-files : circulation des motos entre les files de voitures, sous conditions.
EDPM : engin de déplacement personnel motorisé, comme la trottinette électrique.
Emportiérage : cycliste heurté par une portière qui s'ouvre.`, ex: `
Q@C20a: Un piéton attend au bord du passage et regarde vers toi. Que fais-tu ? | Tu passes, il n'est pas engagé ; *Tu t'arrêtes pour le laisser traverser ; Tu klaxonnes | Il manifeste clairement l'intention de traverser : tu cèdes.
Q: Une voiture est arrêtée devant un passage piéton sur la voie d'à côté. Que fais-tu ? | Tu la dépasses doucement ; *Tu t'arrêtes aussi, elle laisse peut-être passer quelqu'un ; Tu klaxonnes | Elle te cache la vue. C'est une des causes d'accident les plus graves.
Q: Tu t'apprêtes à tourner à droite en ville. Quel contrôle ne dois-tu jamais oublier ? | *L'angle mort droit ; Le compteur ; Le rétroviseur gauche | Un vélo peut remonter à ta droite.
Q: Un ballon roule devant toi entre deux voitures garées. Que fais-tu ? | Tu l'évites ; *Tu freines tout de suite, un enfant peut suivre ; Tu continues | Derrière un ballon, il y a souvent un enfant qui court.
Q: Tu ne vois pas les rétroviseurs du camion devant toi. Cela veut dire : | Que tout va bien ; *Que son conducteur ne te voit pas ; Qu'il va tourner | Recule un peu pour redevenir visible.
Q: Ne pas laisser passer un piéton engagé coûte : | 3 points ; 4 points ; *6 points | 6 points depuis 2018.
V: En zone 30, un cycliste peut arriver en face dans une rue à sens unique pour les voitures. | 1 | C'est le double-sens cyclable, très courant.
V: Une moto paraît souvent plus loin qu'elle ne l'est vraiment. | 1 | Sa petite taille trompe l'œil. Dans le doute, attends.
R: Associe l'usager et l'espace ou la règle. | Vélo en ville = 1 mètre ; Vélo hors agglomération = 1,50 mètre ; Zone de rencontre = Piéton prioritaire partout | Des repères à connaître par cœur.
Q: Tu tournes à droite au feu vert et des piétons traversent la rue où tu entres. Qui passe ? | Toi ; *Les piétons ; Le premier arrivé | Quand on change de direction, on cède aux piétons.
M: Près d'une école à 16 h 30, que fais-tu ? | *Tu ralentis ; *Tu mets le pied devant le frein ; Tu klaxonnes pour prévenir ; *Tu surveilles les espaces entre les voitures garées | Anticiper vaut mieux que réagir.` });

M({ id: 'meteo', g: 'code', t: 'Nuit, pluie, brouillard, neige', ic: 'moon', col: '#3b4a8f', th: 'La route', cours: `
# 1. Les feux : lequel, quand ?
|Feu|Portée|Quand|
|**Position**|se faire voir|à l'arrêt, rue bien éclairée|
|**Croisement**|30 m|nuit, pluie, dès que tu croises ou suis quelqu'un|
|**Route**|100 m|nuit, route non éclairée, personne devant|
|**Brouillard avant**|large et bas|brouillard, neige, **forte pluie**|
|**Brouillard arrière**|très puissant|brouillard et neige **seulement**|
! Feu de brouillard **arrière sous la pluie : interdit**, il éblouit ceux qui suivent.

# 2. La nuit
- Moins de trafic, mais beaucoup plus d'accidents graves par kilomètre.
- Avec les feux de croisement, tu vois à **30 mètres** : au-delà de 50 à 60 km/h, tu ne peux plus t'arrêter dans la zone éclairée.
- Ébloui ? Regarde le **bord droit** de la route et ralentis.

# 3. La pluie
- Les premières minutes sont les pires : eau et poussière font une pellicule **glissante**.
- **Aquaplanage** : les pneus flottent sur l'eau. Lâche l'accélérateur, tiens le volant droit, **ne freine pas** fort.
- Limites réduites : 130 devient 110, 110 devient 100.

# 4. Le brouillard
- Visibilité sous **50 m** : 50 km/h partout.
- Feux de croisement, pas de feux de route : la lumière se réfléchit et t'aveugle.

# 5. La neige et le verglas
- Démarre en **2e**, tout en douceur. Écart multiplié par 4 à 5.
- Regarde où tu veux **aller**, jamais l'obstacle.
- Du **1er novembre au 31 mars**, dans les communes de montagne désignées : pneus hiver ou chaînes à bord.

# 6. Le vent
- Mains fermes à **9 h 15**. Attention en dépassant un camion et en sortant d'un pont ou d'une forêt.
@go sim:nuit|Conduire de nuit au simulateur
`, gloss: `
Feux de croisement : codes ; éclairent à 30 mètres sans éblouir.
Feux de route : pleins phares ; éclairent à 100 mètres.
Aquaplanage : perte de contact des pneus avec la route à cause de l'eau.
Verglas : couche de glace invisible sur la route.
Adhérence : capacité des pneus à accrocher la route.`, ex: `
Q: Il pleut fort en plein jour. Quel feu est interdit ? | Feux de croisement ; Brouillard avant ; *Brouillard arrière | Le feu de brouillard arrière éblouit. Il est réservé au brouillard et à la neige.
Q: De nuit, une voiture arrive en face. Que fais-tu ? | *Tu passes en feux de croisement ; Tu gardes les feux de route ; Tu éteins tout | Tu évites de l'éblouir.
Q: Tu es ébloui par des phares. Où regardes-tu ? | Les phares ; *Le bord droit de la route ; Le tableau de bord | Le bord droit te guide, et tu ralentis.
Q: Ta voiture flotte sur une grande flaque. Que fais-tu ? | Tu freines fort ; Tu braques ; *Tu lâches l'accélérateur et tu tiens le volant droit | L'adhérence revient quand la vitesse baisse. Freiner fort ferait glisser.
Q: Dans un brouillard très épais, quels feux principaux utilises-tu ? | Feux de route ; *Feux de croisement avec brouillard avant ; Feux de position seuls | Les feux de route se réfléchissent dans les gouttelettes.
Q: Pour démarrer sur la neige, tu choisis : | La 1re, en accélérant fort ; *La 2e, tout en douceur ; La marche arrière | Moins de force aux roues, donc moins de patinage.
V: Les premières minutes de pluie sont les plus glissantes. | 1 | L'eau se mélange à la poussière et à l'huile avant de les laver.
V: La nuit, avec les feux de croisement, on voit à 100 mètres. | 0 | 30 mètres environ. Ce sont les feux de route qui portent à 100 mètres.
C: Avec quels temps allumes-tu le feu de brouillard arrière ? | Autorisé ; Interdit | Brouillard > 1 ; Chute de neige > 1 ; Pluie battante > 2 ; Nuit claire > 2 | Brouillard et neige, jamais sous la pluie.
T: Sous 50 mètres de visibilité, la vitesse maximale est de [50] km/h sur [toutes] les routes. | 80 ; certaines | Même sur autoroute.
Q: Par grand vent, le moment le plus délicat est : | *Quand tu termines de dépasser un camion ; Au feu rouge ; Dans un tunnel | Le camion te protège, puis la rafale revient d'un coup.` });

M({ id: 'permis', g: 'code', t: 'Permis, points et papiers', ic: 'doc', col: '#5b6478', th: 'Les notions diverses', cours: `
# 1. L'examen du code en 2026
- **40 questions**, au moins **35 bonnes réponses** : 5 fautes maximum.
- Environ **30 minutes**, une vingtaine de secondes par question. Tarif : **30 euros**.
- Le code est valable **5 ans** et pour 5 passages de la conduite.
- Une question peut avoir **plusieurs bonnes réponses** : il faut toutes les cocher.

# 2. Le permis B
- Dès **17 ans**. Conduite accompagnée dès **15 ans** : 1 an et 3 000 km au minimum.
- Minimum légal de leçons : **20 heures**, ou **13 heures** en boîte automatique.
- Véhicules de **3,5 tonnes** maximum et **9 places** au plus, conducteur compris.
> Boîte automatique : plus d'embrayage ni de calage, un gros souci de moins si tu as peur. Après 3 mois, une formation de **7 heures** permet de passer en boîte manuelle, sans repasser l'examen.

# 3. Les points
- Permis probatoire : **6 points** au départ, puis 12 après 3 ans sans infraction, ou 2 ans après une conduite accompagnée.
- Disque **A** à l'arrière pendant toute la période.
|Infraction|Points|
|Excès de 5 à 19 km/h|1|
|Excès de 20 à 29 km/h|2|
|Excès de 30 à 39 km/h|3|
|Excès de 40 à 49 km/h|4|
|Excès de 50 km/h ou plus (délit)|6|
|Téléphone en main, ceinture, distances, ligne continue franchie|3|
|Stop, feu rouge, priorité, sens interdit|4|
|Piéton non respecté|6|
|Alcool, stupéfiants|6|
|Alcool **et** stupéfiants|9|

# 4. Récupérer ses points
- Une infraction à **1 point** : le point revient après **6 mois** sans nouvelle infraction. Le total complet revient après **2 ou 3 ans** sans infraction, selon la gravité.
- Un stage de deux jours rend jusqu'à **4 points**, une fois par an.
- En probatoire, perdre **3 points ou plus d'un coup** rend le stage obligatoire.

# 5. Les papiers et l'équipement
- À avoir : **permis** et **certificat d'immatriculation**. La carte verte et la vignette d'assurance n'existent plus depuis avril **2024**, mais l'**assurance reste obligatoire**.
- À bord : **gilet** dans l'habitacle et **triangle**.
- Contrôle technique : avant les **4 ans** de la voiture, puis tous les **2 ans**.
`, gloss: `
ETG : épreuve théorique générale : l'examen du code.
Certificat d'immatriculation : la carte grise.
Assurance au tiers : assurance minimale obligatoire : elle paie les dégâts causés aux autres.
Contrôle technique : vérification obligatoire tous les 2 ans, à partir des 4 ans du véhicule.
Constat amiable : document rempli par les conducteurs après un accident matériel.`, ex: `
Q: Pour réussir le code, il faut au minimum : | 30 bonnes réponses sur 40 ; *35 bonnes réponses sur 40 ; 38 bonnes réponses sur 40 | 5 fautes au maximum.
Q: Tu commences ton permis probatoire avec combien de points ? | 12 ; *6 ; 8 | 6 points, puis le total monte chaque année sans infraction.
Q: Griller un feu rouge coûte : | 2 points ; 3 points ; *4 points | Comme le stop et le refus de priorité.
Q: Où dois-tu ranger le gilet de sécurité ? | Dans le coffre ; *Dans l'habitacle, à portée de main ; Peu importe | Tu dois l'enfiler avant de sortir.
Q: Le premier contrôle technique se fait : | Tous les ans ; *Dans les 6 mois avant les 4 ans de la voiture ; Après 10 ans | Ensuite, tous les 2 ans.
Q: En probatoire, une seule infraction te fait perdre 3 points. Tu dois : | Repasser le code ; *Faire un stage de sensibilisation ; Rien | Le stage est obligatoire, tu reçois une lettre recommandée.
V: L'assurance n'est plus obligatoire depuis la disparition de la vignette verte. | 0 | Seul le papier a disparu. Rouler sans assurance reste un délit.
V: Une question du code peut avoir plusieurs bonnes réponses. | 1 | Il faut toutes les cocher pour avoir le point.
R: Associe l'infraction et les points perdus. | Téléphone en main = 3 points ; Stop non respecté = 4 points ; Piéton non respecté = 6 points ; Excès de 10 km/h = 1 point | Barème officiel, vérifié en 2026.
Q: Avec un permis B, tu peux conduire un véhicule de : | 7,5 tonnes ; *3,5 tonnes maximum ; 5 tonnes | Et 9 places au plus, conducteur compris.
N: Tu es en probatoire avec 6 points. On t'arrête avec un téléphone en main. Combien de points te reste-t-il ? | 3 | points | 6 moins 3 = 3, et le stage devient obligatoire.` });

M({ id: 'secours', g: 'code', t: 'Accident et premiers secours', ic: 'help', col: '#c0392b', th: 'Les premiers secours', cours: `
# 1. Protéger, alerter, secourir
- **Protéger** : feux de détresse, gilet, triangle à **30 m** au moins si c'est sans danger. Éloigne tout le monde, coupe le contact des véhicules accidentés.
- **Alerter** : **112** partout en Europe, **15** SAMU, **18** pompiers, **17** police, **114** par SMS.
- **Secourir** : seulement les gestes que tu connais.
> L'ordre compte : une victime de plus n'aide personne.

# 2. Que dire au téléphone ?
- **Où** : ville, route, numéro, sens, point kilométrique.
- **Quoi** : type d'accident, véhicules, danger (feu, produits).
- **Combien** de victimes et leur **état**.
- Tu ne raccroches **jamais en premier**.

# 3. Les gestes à connaître
|La victime…|Tu fais|
|**Saigne beaucoup**|Appuie fort et longtemps sur la plaie|
|Est **inconsciente et respire**|Position latérale de sécurité, puis surveille|
|Est **inconsciente et ne respire pas**|Appelle ou fais appeler, **massage cardiaque**, défibrillateur|
|Se plaint du **dos ou du cou**|Ne la bouge pas|
|A une **brûlure**|Eau tempérée, sans enlever les vêtements collés|
- Massage : au centre de la poitrine, **100 à 120 par minute**, enfonce de 5 à 6 cm chez l'adulte. 30 compressions puis 2 insufflations, ou seulement le massage.
! Ne retire jamais le **casque** d'un motard. Ne donne **ni à boire ni à manger**. Ne déplace pas une victime, sauf danger immédiat : feu, noyade, circulation.

# 4. Après un accident matériel
- Remplis un **constat amiable**, sur papier ou avec l'application e-constat.
- Vérifie les cases cochées avant de signer : après, le recto ne se modifie plus.
- Envoie-le à l'assurance sous **5 jours ouvrés**.
- Quitter les lieux sans donner son identité est un **délit de fuite** : 6 points.
`, gloss: `
PAS : protéger, alerter, secourir.
PLS : position latérale de sécurité, pour une victime inconsciente qui respire.
Défibrillateur : appareil qui guide à voix haute et peut relancer le cœur.
112 : numéro d'urgence européen, gratuit, même sans crédit.
Délit de fuite : partir après un accident sans s'identifier.`, ex: `
O: Tu arrives le premier sur un accident. Dans quel ordre agis-tu ? | Te garer en sécurité avec les feux de détresse ; Enfiler le gilet ; Baliser la zone ; Appeler le 112 ; Porter secours aux victimes | Protéger, alerter, secourir.
Q: Une victime est inconsciente mais respire. Que fais-tu ? | Un massage cardiaque ; *Une position latérale de sécurité ; Tu la fais boire | La PLS évite qu'elle s'étouffe. Surveille sa respiration.
Q: Une victime ne répond pas et ne respire pas. Que fais-tu ? | PLS ; *Alerter puis massage cardiaque ; Attendre les secours | Chaque minute compte. Le défibrillateur te guide à la voix.
Q: Un motard est au sol, conscient, casque sur la tête. Que fais-tu ? | Tu retires le casque ; *Tu laisses le casque et tu lui parles ; Tu l'assois | Retirer le casque peut aggraver une blessure au cou.
Q: Quel numéro marche dans toute l'Union européenne ? | 15 ; 18 ; *112 | Le 112 est gratuit et prioritaire sur les réseaux.
Q: Une personne saigne abondamment du bras. Le premier geste est : | Nettoyer la plaie ; *Appuyer directement et fort sur la plaie ; Lever la jambe | La compression arrête le saignement.
Q: À quel rythme fait-on un massage cardiaque ? | 60 par minute ; *100 à 120 par minute ; 200 par minute | Presque deux compressions par seconde.
V: C'est à toi de raccrocher quand tu as tout expliqué aux secours. | 0 | Attends qu'on te dise de raccrocher : ils peuvent avoir une question ou te guider.
V: On peut envoyer un SMS au 114 en cas d'urgence. | 1 | Le 114 est prévu pour les personnes sourdes ou qui ne peuvent pas parler.
Q: Le constat amiable doit arriver à l'assurance sous : | 24 heures ; *5 jours ouvrés ; 1 mois | Garde une copie et des photos.
R: Associe le numéro et le service. | 15 = SAMU ; 17 = Police ; 18 = Pompiers ; 114 = Urgence par SMS | Et le 112 partout en Europe.` });

M({ id: 'voiture', g: 'code', t: 'La voiture : voyants, pneus, entretien, éco-conduite', ic: 'wrench', col: '#a0522d', th: 'Mécanique, sécurité, environnement', cours: `
# 1. Les voyants : la couleur décide
|Couleur|Sens|Que faire|
|**Rouge**|danger|T'arrêter en sécurité **tout de suite**, couper le moteur|
|**Orange**|anomalie|Contrôler ou faire contrôler vite|
|**Vert ou bleu**|information|Rien, un équipement fonctionne|
- Les rouges à connaître : **pression d'huile**, **température**, **freins**, **batterie**, **airbag**, **ceinture**.
! Voyant d'huile rouge en roulant : arrêt immédiat. Quelques minutes suffisent à casser le moteur.
@go voyants|Atelier voyants et vérifications

# 2. Les pneus
- Usure minimale : **1,6 mm**, avec un témoin dans les rainures.
- Pression : une fois par **mois**, à **froid**. Avant l'autoroute ou en charge : **+0,2 à 0,3 bar**.
- Sous-gonflé : le pneu chauffe, peut éclater, et tu consommes plus.
- Deux pneus d'un même essieu doivent être **identiques**.

# 3. Les niveaux
- **Huile** : moteur froid, sol plat, entre mini et maxi.
- **Liquide de refroidissement** : jamais ouvrir **moteur chaud**, risque de brûlure.
- **Liquide de frein** : s'il baisse, c'est un signe d'usure ou de fuite.
- **Lave-glace** : jamais d'eau pure en hiver.

# 4. La sécurité à bord
- **Ceinture** : à toutes les places, bien à plat, sans jeu. Conducteur sans ceinture : 3 points. Tu es **responsable des passagers de moins de 18 ans**.
- **Enfants** : moins de **10 ans** à l'arrière, dans un siège adapté à leur taille.
- Siège **dos à la route** à l'avant : **airbag passager désactivé**, obligatoirement.
- **Appui-tête** : le haut au niveau du sommet du crâne.
- **ABS** : empêche les roues de se bloquer, tu peux freiner **et** tourner. En urgence, tu appuies à fond et tu ne lâches pas.
- **ESP** : aide à garder la trajectoire.

# 5. L'éco-conduite
- Passe les rapports tôt : vers **2 000 tr/min** en diesel, **2 500** en essence.
- Anticipe : lâcher l'accélérateur en gardant une vitesse engagée ne consomme **presque rien**.
- Couper le moteur dès **20 secondes** d'arrêt fait économiser.
- Climatisation, coffre de toit, pneus mous : jusqu'à 10 à 20 % en plus.
> L'éco-conduite est aussi la conduite la plus calme : moins d'à-coups, moins de stress. À l'examen, elle vaut **1 point bonus**.
`, gloss: `
ABS : système qui empêche les roues de se bloquer au freinage.
ESP : correcteur de trajectoire.
Témoin d'usure : petit bloc de gomme dans la rainure du pneu : à son niveau, le pneu est à changer.
Frein moteur : ralentissement obtenu en lâchant l'accélérateur, vitesse engagée.
i-Size : norme européenne des sièges enfant, fondée sur la taille.`, ex: `
Q: Le voyant rouge de pression d'huile s'allume en roulant. Que fais-tu ? | Tu termines ton trajet ; *Tu t'arrêtes en sécurité et tu coupes le moteur ; Tu ralentis | Sans huile, le moteur casse en quelques minutes.
Q: Un voyant orange s'allume. Que fais-tu ? | Arrêt immédiat au milieu de la route ; *Tu restes prudent et tu fais contrôler rapidement ; Rien | Orange : anomalie à vérifier, sans arrêt d'urgence en général.
Q: Quand contrôles-tu la pression des pneus ? | Après un long trajet ; *À froid, une fois par mois ; Une fois par an | À chaud, la pression monte et la mesure est fausse.
Q: La profondeur minimale des rainures est de : | 1 mm ; *1,6 mm ; 3 mm | En dessous, l'eau ne s'évacue plus.
Q: Tu installes un siège bébé dos à la route à l'avant. Que dois-tu faire ? | Avancer le siège ; *Désactiver l'airbag passager ; Rien | L'airbag projetterait le siège violemment.
Q: En freinage d'urgence avec l'ABS, la pédale vibre. Que fais-tu ? | Tu relâches ; *Tu continues d'appuyer à fond ; Tu pompes sur la pédale | La vibration montre que l'ABS travaille.
Q: Un passager de 15 ans n'a pas sa ceinture. Qui est verbalisé ? | Le passager ; *Le conducteur ; Personne | Tu es responsable des mineurs à bord.
V: On peut ouvrir le bouchon du liquide de refroidissement moteur chaud. | 0 | Le liquide sous pression peut brûler gravement.
V: Un pneu sous-gonflé augmente la consommation et le risque d'éclatement. | 1 | Il s'écrase, chauffe et s'use vite.
C: Classe ces voyants. | Arrêt immédiat ; Contrôle rapide ; Simple information | Pression d'huile rouge > 1 ; Température rouge > 1 ; Moteur orange > 2 ; Feux de route bleu > 3 ; Clignotant vert > 3 ; Pression des pneus orange > 2 | Rouge, orange, puis vert ou bleu.
Q: Pour consommer moins, à l'approche d'un feu rouge : | Tu te mets au point mort ; *Tu lâches l'accélérateur tôt, vitesse engagée ; Tu freines au dernier moment | Vitesse engagée, l'injection se coupe et le frein moteur ralentit la voiture.
Q: Un enfant de 7 ans voyage normalement : | À l'avant sans siège ; *À l'arrière avec un rehausseur adapté ; Sur les genoux d'un adulte | Moins de 10 ans : à l'arrière, avec un dispositif adapté.` });
