// ─── Cours et exercices (3/3) : la conduite, pas à pas ───
M({ id: 'poste', g: 'conduite', t: 'S\'installer et connaître les commandes', ic: 'wheel', col: '#f4b400', th: 'Étape 1 · Maîtriser la voiture', cours: `
# 1. L'installation, toujours dans le même ordre
- **1. Portes** fermées, objets rangés, rien sous les pédales.
- **2. Siège, avant-arrière** : pédale d'embrayage (ou de frein) enfoncée à fond, ta jambe reste **légèrement pliée**.
- **3. Dossier** : bras tendu, ton **poignet** se pose en haut du volant sans décoller les épaules.
- **4. Appui-tête** : haut au niveau du crâne.
- **5. Volant** : tu vois tout le tableau de bord.
- **6. Rétroviseurs** : intérieur, puis gauche, puis droit.
- **7. Ceinture**, pour toi et tes passagers.
> À l'examen, cette installation rapporte **2 points**. Elle a aussi un effet caché : ce petit rituel dit à ton corps « je maîtrise ».

# 2. Régler les rétroviseurs
- **Intérieur** : toute la lunette arrière, sans bouger la tête.
- **Extérieurs** : un petit bout de ta portière sur le bord, l'horizon au milieu.
- Même bien réglés, ils laissent des **angles morts**. On les couvre en tournant la **tête**.

# 3. Les pédales
|Pédale|Pied|Geste|
|**Embrayage** (à gauche)|gauche|enfoncer vite, relâcher **lentement**|
|**Frein** (au milieu)|droit|progressif, puis on allège juste avant l'arrêt|
|**Accélérateur** (à droite)|droit|un filet, comme sur un œuf|
- Le talon droit reste au sol et **pivote** entre frein et accélérateur.
! En boîte automatique, le **pied gauche ne sert jamais**. Pose-le sur le repose-pied.

# 4. Les mains
- Position **9 h 15** : une main de chaque côté du volant.
- Commodo de gauche : clignotants et feux. À droite : essuie-glaces.
- Apprends à tout trouver **sans regarder**, voiture à l'arrêt.

# 5. Démarrer le moteur
- Frein appuyé. Boîte manuelle : point mort ou embrayage enfoncé. Automatique : **P**.
- Contact, les voyants s'allument puis s'éteignent, moteur.
`, gloss: `
Commodo : levier derrière le volant : clignotants, feux, essuie-glaces.
Point mort : aucune vitesse engagée, le moteur ne pousse pas les roues.
Repose-pied : emplacement du pied gauche, à gauche des pédales.
9 h 15 : position des mains sur le volant, comme les aiguilles d'une montre.`, ex: `
O: Remets ton installation dans l'ordre. | Fermer les portes et ranger ; Régler l'avancée du siège ; Régler le dossier ; Régler l'appui-tête et le volant ; Régler les rétroviseurs ; Attacher la ceinture | Les rétroviseurs se règlent après le siège, sinon il faut recommencer.
Q: Comment vérifies-tu la bonne distance entre ton siège et les pédales ? | Jambe tendue à fond ; *Pédale enfoncée, jambe légèrement pliée ; Genou contre le volant | Une jambe tendue manque de force et peut se blesser en cas de choc.
Q: Le bon réglage du dossier : | *Poignet posé en haut du volant, épaules contre le siège ; Bras complètement tendus ; Dos décollé | Tu peux tourner le volant sans te pencher.
Q: En boîte automatique, ton pied gauche : | Freine ; *Reste sur le repose-pied ; Accélère | Freiner du pied gauche provoque des freinages brutaux.
Q: Que dois-tu voir dans le rétroviseur extérieur ? | Toute la portière ; *Un petit bout de ta voiture et la route derrière ; Le ciel | Un repère de la voiture suffit pour juger les distances.
V: Des rétroviseurs bien réglés suppriment tous les angles morts. | 0 | Il reste toujours des zones cachées : on tourne la tête.
T: Les mains se placent à [9 h 15], et le talon droit [pivote] entre le frein et l'accélérateur. | midi ; se lève | Tu passes ainsi d'une pédale à l'autre rapidement.
Q: Juste avant l'arrêt complet, que fais-tu avec la pédale de frein ? | Tu appuies plus fort ; *Tu allèges un peu ; Tu la relâches d'un coup | L'arrêt devient doux, sans à-coup.
R: Associe la commande et son usage. | Embrayage = Pied gauche ; Frein = Pied droit ; Commodo gauche = Clignotants ; Commodo droit = Essuie-glaces | À repérer les yeux fermés, à l'arrêt.` });

M({ id: 'demarrer', g: 'conduite', t: 'Démarrer, passer les vitesses, freiner', ic: 'pedal', col: '#e2622a', th: 'Étape 1 · Maîtriser la voiture', cours: `
# 1. Comprendre l'embrayage une bonne fois
- Imagine deux disques : l'un tourne avec le **moteur**, l'autre avec les **roues**.
- Pédale **enfoncée** : les disques sont séparés, la voiture est libre.
- Pédale **relâchée** : ils sont collés, le moteur pousse les roues.
- Entre les deux, ils **frottent** : c'est le **point de patinage**. Tout l'art est là.
> La voiture cale quand on colle les disques trop vite : le moteur n'a pas la force d'un coup. Ce n'est pas toi qui es nul, c'est de la physique.

# 2. Démarrer sur le plat
- **1.** Embrayage à fond, **1re**.
- **2.** Rétroviseurs, clignotant, **angle mort**.
- **3.** Remonte lentement l'embrayage jusqu'à ce que le nez de la voiture **se lève** et que le bruit baisse. **Arrête ton pied.**
- **4.** Un filet de gaz.
- **5.** Garde le pied **immobile 2 secondes**, puis relâche tout doucement.
! 9 calages sur 10 viennent de l'étape 5 : on relâche trop tôt.
@go embrayage|Atelier embrayage

# 3. J'ai calé, et alors ?
- Embrayage et frein à fond, point mort ou 1re, contact, on recommence. **5 secondes** suffisent.
- À l'examen, un calage n'est **pas éliminatoire**.

# 4. Démarrer en côte
- **Frein à main** serré, 1re, point de patinage, un peu plus de gaz.
- Quand la voiture **tire** contre le frein à main, relâche-le. Elle part sans reculer.

# 5. Passer les vitesses
|Rapport|Allure habituelle|
|1re|0 à 15 km/h|
|2e|15 à 30 km/h|
|3e|30 à 50 km/h|
|4e|50 à 70 km/h|
|5e|70 km/h et plus|
- Lâche les gaz, embraye, change, débraye doucement, réaccélère.
- La main **pousse le levier** avec la paume, sans le serrer.

# 6. Freiner
- **Anticipe** : lâche l'accélérateur d'abord, freine ensuite.
- **Dégressif** : plus fort au début, puis de plus en plus léger.
- Boîte manuelle : embraye seulement à la **fin**, quand le moteur va brouter.
- **Urgence** : frein **et** embrayage à fond, regard vers l'issue.
`, gloss: `
Point de patinage : moment où les disques d'embrayage commencent à frotter et entraînent la voiture.
Caler : le moteur s'arrête car l'embrayage est relâché trop vite.
Rétrograder : passer un rapport plus petit.
Débrayer : enfoncer la pédale d'embrayage pour séparer le moteur des roues.
Brouter : la voiture avance par à-coups, faute de vitesse ou de gaz.`, ex: `
Q: Pourquoi la voiture cale-t-elle au démarrage ? | Parce que tu accélères trop ; *Parce que tu relâches l'embrayage trop vite ; Parce que le frein à main est desserré | Le moteur doit entraîner la voiture petit à petit.
Q: Tu sens le nez de la voiture se lever et le bruit du moteur baisser. Que fait ton pied gauche ? | Il relâche tout ; *Il s'arrête et reste immobile ; Il renfonce à fond | Tu es au point de patinage : on attend que la voiture parte.
O: Remets le démarrage sur le plat dans l'ordre. | Embrayage à fond et 1re ; Rétroviseurs, clignotant, angle mort ; Remonter jusqu'au point de patinage ; Ajouter un filet de gaz ; Garder le pied immobile 2 secondes ; Relâcher doucement | Le secret est dans les deux secondes d'attente.
O: Remets le démarrage en côte dans l'ordre. | Serrer le frein à main ; Embrayage à fond et 1re ; Chercher le point de patinage avec un peu de gaz ; Sentir la voiture tirer ; Desserrer le frein à main | Le frein à main te laisse tout ton temps.
Q: Tu cales au feu vert et on klaxonne derrière. Que fais-tu ? | Tu sors t'excuser ; *Tu débrayes, tu redémarres et tu repars calmement ; Tu te précipites | Cinq secondes, une procédure. Le klaxon ne change rien à ta méthode.
Q: Tu roules à 40 km/h en ville. Quel rapport ? | 1re ; *3e ; 5e | La 3e couvre à peu près 30 à 50 km/h.
Q: En freinage d'urgence, boîte manuelle, tu appuies sur : | Le frein seul ; *Le frein et l'embrayage, à fond ; Le frein à main | Débrayer évite de caler et permet de repartir.
V: Un calage à l'examen du permis est éliminatoire. | 0 | Un calage isolé coûte peu. Ce qui compte, c'est de repartir calmement et en sécurité.
V: Pour s'arrêter en douceur, on freine plus fort au début qu'à la fin. | 1 | C'est le freinage dégressif, le plus confortable.
T: Le [point de patinage] est le moment où les disques commencent à frotter. Avant, la pédale est [enfoncée]. | point mort ; relâchée | Tu le sens : bruit plus grave et voiture qui se tend.
R: Associe la vitesse et le rapport. | 10 km/h = 1re ; 25 km/h = 2e ; 40 km/h = 3e ; 60 km/h = 4e | Des repères : l'oreille finit par décider.
Q: Quand embrayes-tu pour t'arrêter ? | Dès que tu freines ; *À la fin, juste avant que la voiture broute ; Après l'arrêt | Garder la vitesse engagée apporte du frein moteur.` });

M({ id: 'regard', g: 'conduite', t: 'Volant, regard et contrôles', ic: 'eye', col: '#0f8f83', th: 'Étape 1 · Maîtriser la voiture', cours: `
# 1. La voiture va où tu regardes
- Le débutant regarde le capot : la voiture zigzague. L'habitué regarde **loin** : elle file droit.
- En ville, porte ton regard à **10 à 15 secondes** devant toi, puis balaie : loin, près, rétroviseur.
- En virage, regarde **la sortie**, pas le bord que tu veux éviter.
> Si tu as peur de toucher à droite, ne regarde pas à droite. Regarde l'endroit où tu veux passer.

# 2. Tenir et tourner le volant
- Petites courbes : les mains restent à **9 h 15**.
- Virages serrés : **tirer-pousser** ou croiser les mains, gestes lents et larges.
- On tourne **en roulant**, jamais à l'arrêt : ça use les pneus et fatigue les bras.
- En sortie de virage, laisse revenir le volant en le **freinant** des mains.

# 3. Se placer dans sa voie
- Repère : la ligne ou le bord droit semble passer au **milieu de ton capot**, vu de ta place.
- Trop à droite ? C'est l'erreur la plus fréquente quand on a peur des voitures d'en face.

# 4. Les contrôles
= Rétro intérieur → rétro extérieur → clignotant → angle mort
|Action|Contrôles|
|Démarrer du bord|intérieur, gauche, angle mort gauche|
|Tourner à droite|intérieur, droit, angle mort droit|
|Tourner à gauche|intérieur, gauche, angle mort gauche|
|Changer de voie|intérieur, extérieur, angle mort du côté visé|
|Ralentir ou freiner|intérieur|
- Un contrôle, c'est **un coup d'œil d'une demi-seconde**, pas une contemplation.
- Toutes les **10 secondes** environ, un regard au rétroviseur intérieur.
! Le clignotant **avertit**, il ne donne pas la priorité.

# 5. Aborder un virage
- Freine **avant**, en ligne droite. Entre dans le virage à la bonne vitesse, pied léger, puis réaccélère en sortie.
@go sim:campagne|Route de campagne au simulateur
`, gloss: `
Balayage visuel : regard qui alterne loin, près, rétroviseurs.
Tirer-pousser : façon de tourner le volant sans croiser les mains.
Trajectoire : chemin suivi par la voiture.
Contrôle direct : tourner la tête pour vérifier l'angle mort.`, ex: `
Q: Ta voiture zigzague un peu en ligne droite. Que changes-tu d'abord ? | Tu serres le volant ; *Tu regardes plus loin ; Tu ralentis à 10 km/h | Le regard loin stabilise la trajectoire tout seul.
Q: En virage, où regardes-tu ? | Le capot ; *La sortie du virage ; La ligne blanche tout près | Tes mains suivent tes yeux.
Q: Quand freines-tu pour un virage serré ? | *Avant, en ligne droite ; Au milieu du virage ; À la sortie | Freiner en tournant réduit l'adhérence.
O: Remets un changement de voie vers la gauche dans l'ordre. | Rétroviseur intérieur ; Rétroviseur gauche ; Clignotant gauche ; Angle mort gauche ; Se décaler en douceur ; Couper le clignotant | Regarder, avertir, vérifier, agir.
Q: Quel contrôle fais-tu avant de freiner ? | L'angle mort droit ; *Le rétroviseur intérieur ; Aucun | Tu vérifies si quelqu'un te suit de près.
Q: Tu as peur de frôler les voitures garées à droite. Où regardes-tu ? | Leurs rétroviseurs ; *Loin devant, au milieu de ta voie ; Le trottoir | La voiture suit le regard. Fixer l'obstacle t'y emmène.
V: Tourner le volant à l'arrêt est conseillé pour gagner du temps. | 0 | Ça use les pneus et force la direction. Fais avancer la voiture très lentement.
V: Mettre son clignotant donne la priorité pour changer de voie. | 0 | Il annonce ton intention. Tu cèdes à ceux qui sont déjà sur la voie.
C: Quel angle mort contrôles-tu ? | Gauche ; Droit | Démarrer du bord droit de la route > 1 ; Tourner à droite > 2 ; Dépasser > 1 ; Sortir d'un giratoire > 2 ; Se rabattre après un dépassement > 2 | On contrôle toujours du côté où l'on va.
T: Un contrôle complet, c'est rétroviseurs, clignotant, puis [angle mort]. | klaxon ; frein | L'angle mort se fait en dernier, juste avant d'agir.` });

M({ id: 'manoeuvre', g: 'conduite', t: 'Les manœuvres sans panique', ic: 'park', col: '#2457c5', th: 'Étape 1 · Maîtriser la voiture', cours: `
# 1. Les trois règles qui changent tout
- **Lentement** : l'allure d'une personne qui marche doucement. La lenteur donne du temps.
- **Regarder partout** : en marche arrière, ton regard est surtout **derrière**, par la lunette, avec des coups d'œil à l'avant.
- **S'arrêter quand on doute** : une manœuvre peut se faire en dix fois. À l'examen, tu as le droit de **corriger**.
> Une manœuvre ratée n'est pas éliminatoire. Toucher un obstacle ou mettre un piéton en danger, si.

# 2. La marche arrière en ligne droite
- Main droite sur le dossier du passager, corps tourné, regard loin derrière.
- Le volant se corrige par **petites touches**. L'arrière part **du côté où tu tournes le volant**.

# 3. Le créneau
- **1.** Mets-toi à la hauteur de la voiture de devant, à **50 cm à 1 m**.
- **2.** Recule droit jusqu'à aligner les pare-chocs arrière.
- **3.** Volant **à fond vers le trottoir**, recule jusqu'à être à environ **45°**.
- **4.** Redresse et recule un peu, jusqu'à ce que ton avant dépasse la voiture de devant.
- **5.** Volant **à fond de l'autre côté**, recule jusqu'à être parallèle.
- **6.** Redresse et centre-toi.

# 4. Le rangement en bataille arrière
- Dépasse la place d'environ une largeur de voiture, à un bon mètre du bord.
- Volant à fond vers la place, recule lentement, surveille les deux rétroviseurs.
- Quand tu es parallèle aux lignes, **redresse** et termine droit.
- Avantage : tu repars en marche avant, avec une bonne vue.

# 5. Le demi-tour en trois temps
- Choisis un endroit large avec bonne visibilité. Clignotant gauche, contrôles.
- Avance braqué à gauche, recule braqué à droite, repars à gauche.

# 6. Le freinage de précision
- L'inspecteur peut te demander de t'arrêter à un repère précis : lâche tôt, freine doux, finis **léger**.
@go manoeuvres|M'entraîner vu du dessus
`, gloss: `
Créneau : rangement parallèle au trottoir, entre deux voitures.
Bataille : rangement perpendiculaire à la rue.
Épi : rangement en biais.
Braquer : tourner le volant.
Contre-braquer : tourner le volant dans l'autre sens.`, ex: `
Q: Pendant une marche arrière, ton regard est surtout : | Dans le rétroviseur intérieur ; *Derrière, par la lunette arrière ; Sur le volant | Les rétroviseurs complètent, ils ne remplacent pas le regard direct.
Q: En marche arrière, tu tournes le volant à droite. L'arrière de la voiture va : | À gauche ; *À droite ; Tout droit | En reculant, l'arrière part du côté où tu tournes le volant.
O: Remets le créneau dans l'ordre. | Se placer à côté de la voiture de devant ; Reculer droit jusqu'à aligner l'arrière ; Braquer à fond vers le trottoir ; Reculer jusqu'à 45 degrés ; Braquer à fond de l'autre côté ; Redresser et se centrer | Deux virages opposés, avec un angle d'environ 45 degrés.
Q: Un piéton arrive derrière toi pendant ta manœuvre. Que fais-tu ? | Tu termines vite ; *Tu t'arrêtes et tu le laisses passer ; Tu klaxonnes | En manœuvre, tu cèdes à tout le monde.
Q: Tu es mal parti dans ton créneau. À l'examen : | C'est perdu ; *Tu peux avancer et corriger ; Tu dois abandonner | Corriger montre que tu maîtrises. Rester calme est un point fort.
V: La manœuvre se fait à l'allure du pas, embrayage au point de patinage. | 1 | La lenteur te donne le temps de regarder et de corriger.
Q: Pourquoi se garer en marche arrière dans une place en bataille ? | C'est obligatoire ; *Tu repars en voyant bien la circulation ; C'est plus rapide | Sortir en marche arrière avec la vue masquée est bien plus risqué.
T: Pendant le créneau, on commence à contre-braquer quand la voiture fait environ [45] degrés avec le [trottoir]. | 90 ; feu | Avant, on touche la voiture de devant. Après, on monte sur le trottoir.
O: Remets le demi-tour en trois temps dans l'ordre. | Clignotant gauche et contrôles ; Avancer en braquant à gauche ; Contrôler puis reculer en braquant à droite ; Repartir en avant à gauche | Avant, arrière, avant.` });

M({ id: 'ville', g: 'conduite', t: 'Conduire en ville et en autonomie', ic: 'road', col: '#7a4fc9', th: 'Étapes 2 à 4 · Circuler', cours: `
# 1. Lire la rue comme un film
- Demande-toi sans cesse : **« qu'est-ce qui pourrait se passer ? »**
- Un bus arrêté : quelqu'un peut traverser devant. Des feux stop qui s'allument au loin : ça ralentit. Une portière avec quelqu'un dedans : elle peut s'ouvrir.
> Anticiper, c'est transformer une surprise en événement prévu. C'est ce qui fait disparaître la peur avec le temps.

# 2. Approcher une intersection
- À **50 m** : quel type ? Rétroviseur, clignotant si tu tournes.
- À **30 m** : tu ralentis, 2e.
- À **10 m** : tu as déjà regardé des deux côtés, tu **décides**.
- Dans l'intersection : franc et régulier, sans t'arrêter.

# 3. Tourner
- **À droite** : serre à droite, tourne court, angle mort droit pour les vélos.
- **À gauche** : près de l'axe, cède à ceux d'en face, tourne sans couper le virage.

# 4. Suivre un itinéraire
- Écoute la consigne en entier, puis cherche le **panneau de direction**.
- Tu n'as pas compris ? **Fais répéter**, c'est permis, même à l'examen.
- Tu te trompes de route ? Ce n'est **pas une faute** si tu le fais en sécurité.

# 5. Le trafic dense
- Garde ton écart même si quelqu'un s'y glisse : tu en reprends un.
- Dans un bouchon, laisse voir les **roues** de la voiture de devant sur la route : tu pourras te dégager.
- Ne te laisse pas presser. Celui qui colle derrière a un problème, **pas toi**.
@go sim:libre|Conduite libre en ville
`, gloss: `
Anticipation : prévoir ce qui peut arriver pour agir à temps.
Conduite autonome : suivre un itinéraire en décidant soi-même.
Axe médian : milieu de la chaussée à double sens.
Indices : signes qui annoncent un danger : feux stop, ballon, bus arrêté.`, ex: `
Q: Un bus est arrêté à son arrêt, portes ouvertes. Que prévois-tu ? | Rien ; *Un piéton peut surgir devant le bus ; Le bus va reculer | Ralentis et laisse de l'espace en passant.
Q: Une voiture te colle derrière en ville. Que fais-tu ? | Tu accélères ; Tu freines fort pour la punir ; *Tu gardes ton allure et tu augmentes ton écart devant | Plus d'espace devant, c'est un freinage plus doux, donc moins de risque derrière.
Q: Pendant l'examen, tu n'as pas entendu la direction demandée. Que fais-tu ? | Tu choisis au hasard ; *Tu demandes de répéter ; Tu t'arrêtes net | C'est tout à fait permis et sans conséquence.
O: Remets l'approche d'une intersection dans l'ordre. | Repérer le type d'intersection ; Contrôler le rétroviseur et avertir ; Ralentir et rétrograder ; Regarder des deux côtés ; Décider et passer franchement | Plus tu commences tôt, plus c'est calme.
Q: Dans un bouchon, à quelle distance t'arrêtes-tu ? | Collé au pare-chocs ; *En voyant ses roues arrière toucher la route ; À 20 mètres | Tu peux te dégager si la voiture tombe en panne.
V: Se tromper de direction à l'examen du permis est une faute éliminatoire. | 0 | L'inspecteur juge ta sécurité, pas ton sens de l'orientation.
V: Pour tourner à gauche dans une rue à double sens, on se place près de l'axe médian. | 1 | Les autres peuvent te passer à droite s'il y a la place.
M: Quels indices annoncent un danger possible ? | *Des feux stop qui s'allument au loin ; *Un ballon qui roule ; Une boîte aux lettres ; *Une personne assise dans une voiture garée | Chaque indice te fait gagner une à deux secondes.
Q: Quelqu'un se glisse dans ton espace de sécurité. Que fais-tu ? | Tu klaxonnes et tu recolles ; *Tu lèves un peu le pied pour recréer l'espace ; Tu le doubles à droite | Tu perds deux secondes et tu gardes ta marge.` });

M({ id: 'examen', g: 'conduite', t: 'Réussir l\'examen pratique', ic: 'exam', col: '#1f8a4c', th: 'Le jour J', cours: `
# 1. Comment ça se passe
- **32 minutes** au total, dont environ **25 minutes** de conduite.
- Un parcours en ville et hors agglomération, une partie en **autonomie**.
- **Deux manœuvres** : un freinage pour s'arrêter avec précision et une manœuvre en marche arrière.
- **Trois questions** : une vérification sur la voiture, une question de sécurité routière, une de premiers secours.

# 2. La grille
|Critère|Points|
|S'installer au poste de conduite|2|
|Vérifications et trois questions|3|
|Utiliser les commandes|3|
|Prendre l'information|3|
|Adapter son allure|3|
|Appliquer la réglementation|3|
|Communiquer avec les autres|3|
|Partager la chaussée, se placer|3|
|Maintenir les espaces de sécurité|3|
|Autonomie et conscience du risque|3|
|**Bonus** : courtoisie, conduite économique|1 + 1|
= Il faut 20 points sur 31, sans faute éliminatoire

# 3. Les fautes éliminatoires
- Griller un feu ou un stop, refuser une priorité, ne pas laisser passer un piéton.
- Rouler à gauche ou sur une voie interdite, franchir une ligne continue.
- Toute situation où l'inspecteur doit **intervenir**.
> 20 sur 31 : tu as le droit à **plein de petites erreurs**. Un calage, un créneau repris, une mauvaise direction ne font pas rater le permis.

# 4. La veille et le jour même
- Dors, mange léger, arrive **20 minutes** en avance, avec ta pièce d'identité.
- Une leçon juste avant aide à se mettre en route.
- Respire : 5 secondes d'inspiration, 5 secondes d'expiration, pendant 3 minutes.
- **Parle à voix haute** si ça t'aide : « stop, je m'arrête, je regarde à gauche… ». L'inspecteur comprend ton analyse.

# 5. Une erreur en route ?
- Laisse-la derrière toi. Dis-toi « **erreur, correction, suite** » et regarde la prochaine rue.
- Tu connais le résultat environ **48 heures** après, en ligne.
@go sim:examen|Passer un examen blanc au volant
`, gloss: `
CEPC : certificat d'examen du permis de conduire : ta grille de résultat ; il sert de permis pendant 4 mois.
Faute éliminatoire : erreur qui met en danger et arrête l'examen, quel que soit le total.
Conduite autonome : partie de l'examen où tu suis un itinéraire seul.
Bonus : 1 point pour la courtoisie, 1 point pour la conduite économique.`, ex: `
Q: Combien de points faut-il au minimum à l'examen pratique ? | 15 sur 31 ; *20 sur 31 ; 28 sur 31 | 20 points, sans aucune faute éliminatoire.
Q: Quelle erreur est éliminatoire ? | Caler au feu vert ; *Ne pas s'arrêter au stop ; Reprendre un créneau en deux fois | Le stop non respecté met en danger.
Q: Pendant l'examen, tu cales. Que se passe-t-il ? | C'est fini ; *Tu repars calmement, la perte est minime ; Tu dois sortir | L'inspecteur regarde surtout comment tu gères.
Q: L'épreuve pratique dure environ : | 15 minutes ; *32 minutes ; 1 heure | Dont environ 25 minutes de conduite.
C: Classe ces erreurs. | Éliminatoire ; Pénalisée seulement | Griller un feu rouge > 1 ; Oublier un clignotant une fois > 2 ; Refuser une priorité > 1 ; Caler > 2 ; Se tromper de direction en sécurité > 2 ; Forcer un piéton à reculer > 1 | Est éliminatoire ce qui met quelqu'un en danger.
V: La courtoisie peut rapporter un point bonus à l'examen. | 1 | Laisser s'insérer un bus ou remercier de la main, par exemple.
V: L'inspecteur peut te demander un geste de premiers secours. | 1 | Une des trois questions porte sur les premiers secours.
O: Remets dans l'ordre ce que tu fais après une petite erreur. | Reconnaître l'erreur ; Souffler une fois ; Regarder loin devant ; Continuer normalement | Une erreur ne coûte cher que si elle en entraîne une autre.
N: Tu as 22 points et aucune faute éliminatoire. De combien de points dépasses-tu le minimum ? | 2 | points | 22 moins 20 = 2. Tu as ton permis.` });

M({ id: 'peur', g: 'conduite', t: 'Vaincre la peur de conduire', ic: 'heart', col: '#7fc4e8', th: 'Confiance', cours: `
# 1. Ta peur est normale, et elle se travaille
- Avoir peur de conduire est très courant, chez les débutants comme chez des gens qui ont leur permis depuis des années.
- Ton cerveau voit un danger et prépare ton corps : cœur rapide, mains moites, ventre serré. C'est **désagréable, mais pas dangereux**, et ça **redescend tout seul**.
> Une montée d'angoisse ressemble à une vague : elle monte, elle atteint un sommet, elle redescend. Tu n'as pas à la bloquer, seulement à la laisser passer.

# 2. Le piège : éviter
- Plus on évite, plus la peur grandit, car le cerveau n'apprend jamais que ça se passe bien.
- La solution qui marche le mieux : y aller par **petites marches**, assez souvent pour que chacune devienne banale. C'est l'**exposition progressive**.
- On passe à la marche suivante quand la peur est descendue à **3 sur 10 environ**, pas à zéro.
@go confiance|Mon programme en 10 marches

# 3. Les outils à utiliser tout de suite
- **Respirer** : inspire 5 secondes, expire 5 secondes, 3 minutes avant de partir.
- **Desserrer** : épaules basses, mâchoire relâchée, mains souples à 9 h 15.
- **Regarder loin** : ça calme la trajectoire et la tête.
- **Dire à voix haute** ce que tu vois : « feu vert, je continue, piéton à droite ». Le cerveau occupé à décrire a moins de place pour s'inquiéter.

# 4. Répondre à ses pensées
|La pensée|Une réponse plus juste|
|« Je vais avoir un accident »|Je roule à 30, j'ai de l'espace et je sais freiner.|
|« Je gêne tout le monde »|Ils ont tous été débutants. Dix secondes de retard ne sont pas un drame.|
|« Je vais caler »|Peut-être. Je sais redémarrer en 5 secondes.|
|« Je n'y arriverai jamais »|Je ne sais pas **encore** faire. J'en sais déjà plus qu'hier.|
|« Je vais paniquer »|Si ça monte, je me gare, je respire, je repars.|

# 5. Si l'angoisse monte en roulant
- **1.** Lève le pied, garde ta voie. Tu contrôles la voiture.
- **2.** Clignotant droit, et gare-toi au premier endroit **sûr**.
- **3.** Feux de détresse, frein à main, respire 2 minutes.
- **4.** Repars, même pour 200 mètres : finir sur une petite réussite compte beaucoup.
! Pendant une leçon, le moniteur a **ses propres pédales**. Dis-lui que tu as peur dès le premier jour : c'est son métier, et il adaptera.

# 6. Quand se faire aider
- Si la peur t'empêche de vivre normalement, ou après un accident, un **psychologue** formé aux thérapies comportementales et cognitives obtient souvent de bons résultats sur ce type de peur. Parles-en aussi à ton médecin.
- La **boîte automatique** et des leçons rapprochées, deux ou trois par semaine, aident beaucoup.
`, gloss: `
Exposition progressive : affronter ce qui fait peur par étapes, de la plus facile à la plus difficile.
Évitement : ne pas faire ce qui fait peur ; soulage tout de suite mais entretient la peur.
Cohérence cardiaque : respiration lente et régulière, 5 secondes d'inspiration, 5 d'expiration.
Verbaliser : dire à voix haute ce que l'on voit et ce que l'on fait.`, ex: `
Q: Qu'est-ce qui entretient la peur de conduire ? | S'entraîner souvent ; *Éviter de conduire ; Parler au moniteur | L'évitement soulage sur le moment, mais empêche le cerveau d'apprendre que ça se passe bien.
Q: L'angoisse monte pendant que tu roules. Que fais-tu en premier ? | Tu freines brusquement ; *Tu lèves le pied et tu cherches un endroit sûr où te garer ; Tu fermes les yeux une seconde | Tu gardes le contrôle, puis tu t'arrêtes en sécurité.
Q: Quand passer à la marche suivante de ton programme ? | Quand la peur est à zéro ; *Quand la peur est redescendue vers 3 sur 10 ; Le jour suivant, quoi qu'il arrive | Un peu d'appréhension est normal, et même utile.
O: Remets dans l'ordre quand la panique arrive en roulant. | Lever le pied et garder sa voie ; Mettre le clignotant et se garer en lieu sûr ; Allumer les feux de détresse et respirer ; Repartir pour un petit trajet | On finit sur une réussite, même petite.
V: Une montée d'angoisse finit par redescendre toute seule. | 1 | Le corps ne peut pas rester en alerte maximale très longtemps.
V: Il vaut mieux cacher sa peur à son moniteur. | 0 | S'il le sait, il choisit des rues calmes et avance à ton rythme.
R: Associe la pensée et une réponse plus juste. | Je vais caler = Je sais redémarrer en 5 secondes ; Je gêne tout le monde = Ils ont tous débuté un jour ; Je n'y arriverai jamais = Je ne sais pas encore faire | On ne nie pas la peur, on la corrige avec des faits.
T: Respirer lentement, [5] secondes pour inspirer et 5 pour expirer, aide à [calmer] le corps. | 1 ; accélérer | Trois minutes suffisent avant de partir.
Q: Dire à voix haute ce que tu vois en conduisant : | Est interdit ; *Occupe ton attention sur la route ; Distrait dangereusement | C'est une technique utilisée en formation, et l'inspecteur l'accepte.` });
