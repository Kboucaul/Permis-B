// ─── Banque « comme à l'examen » : questions originales écrites sur les dix thèmes officiels (les vraies questions de l'examen ne sont pas publiques) ───
const THEMES = { L: ['Circulation routière', 'prio', '#2457c5'], C: ['Le conducteur', 'conducteur', '#e2622a'], R: ['La route', 'autoroute', '#16779c'], U: ['Les autres usagers', 'usagers', '#0f8f83'], D: ['Réglementation générale', 'permis', '#7a4fc9'], A: ['Premiers secours', 'secours', '#d5202a'], P: ['Prendre et quitter son véhicule', 'poste', '#5b7a2a'], M: ['Mécanique et équipements', 'voiture', '#8a5a2b'], S: ['Sécurité des passagers', 'poste', '#b02a6b'], E: ['Environnement', 'voiture', '#1f8a4c'] };
const ANN = Object.entries({
L: `
Q: Tu sors d'un parking privé pour rejoindre la rue. Qui passe en premier ? | *Tous les usagers de la rue, piétons du trottoir compris ; Toi si tu viens de droite ; Toi si tu mets ton clignotant | En sortant d'un parking, d'un garage ou d'un chemin de terre, tu cèdes à tout le monde, même à celui qui arrive de ta gauche.
Q: Une ligne continue est doublée d'une ligne discontinue de ton côté. Peux-tu dépasser ? | *Oui, si la ligne discontinue est de mon côté et que je peux me rabattre à temps ; Non, jamais ; Oui, même dans un virage sans visibilité | C'est la ligne la plus proche de toi qui commande.
Q: Une flèche de rabattement est peinte au sol au milieu de la route. Elle annonce : | *L'arrivée d'une ligne continue ; La fin de la route ; Un sens unique | Tu finis ton dépassement et tu te rabats : ne commence plus à dépasser.
Q: Le feu passe à l'orange alors que tu es à quelques mètres de la ligne et que tu ne peux plus t'arrêter en sécurité. Tu : | *Passes en restant attentif ; Freines à fond quoi qu'il arrive ; T'arrêtes au milieu de l'intersection | L'orange impose l'arrêt, sauf si freiner devient dangereux.
Q: Un feu orange clignote à une intersection. Que fais-tu ? | *Je ralentis et j'applique les panneaux ou la priorité à droite ; Je m'arrête et j'attends le vert ; Je passe, c'est comme un feu vert | Orange clignotant : le feu ne règle plus rien, les panneaux reprennent leur valeur.
Q: Un agent te fait face, bras écartés à l'horizontale. Cela signifie : | *Arrêt pour toi ; Tu peux passer ; Accélère | Vu de face ou de dos, l'agent équivaut à un feu rouge.
Q: Tu vois un agent de profil, et le feu est rouge. Que fais-tu ? | *Je passe : l'agent l'emporte sur le feu ; Je m'arrête au feu ; J'attends qu'il parte | L'agent est au sommet de la hiérarchie : de profil, il t'autorise à passer.
M: Tu veux changer de voie en ville. Que dois-tu contrôler ? | *Le rétroviseur intérieur ; *Le rétroviseur extérieur du côté choisi ; *L'angle mort du côté choisi ; Le compte-tours | Intérieur, extérieur, clignotant, angle mort, puis seulement je bouge.
Q: Deux files avancent lentement et tu es sur celle de droite, qui roule plus vite. Dépasser par la droite est ici : | *Autorisé : en file dense, chacun suit sa file ; Interdit dans tous les cas ; Autorisé seulement aux motos | En circulation dense, rouler plus vite que la file voisine n'est pas un dépassement.
Q: Le véhicule devant toi serre à gauche avec son clignotant gauche. Peux-tu passer par sa droite ? | *Oui, s'il a commencé à tourner et que la place suffit ; Non, jamais ; Oui, en passant sur le trottoir | C'est l'exception classique au dépassement par la gauche.
Q: Sur une route étroite de montagne, le croisement est impossible. En règle générale, qui s'arrête le premier ? | *Le véhicule qui descend ; Le véhicule qui monte ; Le plus petit | Repartir en côte est plus difficile : celui qui descend laisse monter.
Q: Ton côté de la chaussée est bloqué par un camion qui livre. Une voiture arrive en face. Que fais-tu ? | *J'attends derrière l'obstacle et je la laisse passer ; Je passe vite ; Je lui fais des appels de phares pour qu'elle s'arrête | L'obstacle est de ton côté : c'est toi qui cèdes.
Q: La voie de gauche porte une flèche au sol qui oblige à tourner à gauche. Tu voulais aller tout droit. Que fais-tu ? | *Je tourne à gauche et je rejoins mon chemin plus loin ; Je vais tout droit quand même ; Je m'arrête pour réfléchir | Une flèche au sol oblige. Se tromper de route n'est pas une faute, forcer le passage si.
Q: Un bus à l'arrêt en ville met son clignotant gauche pour repartir. Que fais-tu ? | *Je ralentis pour le laisser sortir ; Je klaxonne et je passe ; Je le double vite | En agglomération, on facilite le départ des transports en commun.
Q: Une voie est marquée BUS avec un damier ou une ligne. Peux-tu l'emprunter en voiture ? | *Non, sauf pour la traverser afin de tourner ; Oui, si elle est vide ; Oui, le dimanche | Elle est réservée. On peut seulement la couper là où le marquage le permet.
Q: Sur une chaussée à double sens avec trois voies marquées, quelle voie t'est interdite ? | *Celle tout à gauche ; Celle du milieu ; Celle de droite | La voie de gauche appartient au sens opposé. Celle du milieu sert à dépasser dans les deux sens.
Q: Le marquage jaune en zigzag au bord du trottoir indique : | *Un arrêt de bus : pas d'arrêt ni de stationnement ; Une zone de livraison ; Un passage piéton | On laisse la place au bus pour qu'il se range entièrement.
V: Une ligne jaune continue au bord du trottoir interdit l'arrêt et le stationnement. | 1 | Discontinue, elle n'interdit que le stationnement.
V: Sur un rond-point sans panneau à l'entrée, la priorité à droite s'applique. | 1 | Sans cédez-le-passage, ce n'est pas un giratoire : ceux qui entrent sont prioritaires. La place de l'Étoile à Paris fonctionne ainsi.
V: En agglomération, une rue en « zone de rencontre » permet aux piétons de marcher sur la chaussée. | 1 | Ils y sont prioritaires et tu roules à 20 km/h maximum.
Q: En aire piétonne, si tu as le droit d'y entrer, tu roules : | *Au pas, et les piétons sont prioritaires ; À 30 km/h ; À 20 km/h en klaxonnant | Au pas, c'est environ 6 km/h.
Q: Tu veux faire demi-tour. C'est interdit : | *Là où une ligne continue sépare les sens ; Dans toutes les rues de ville ; Quand une voiture te suit | Il faut aussi une bonne visibilité, et jamais sur autoroute.
M: Où est-il interdit de dépasser ? | *Au sommet d'une côte sans visibilité ; *Dans un virage sans visibilité sur route à deux voies ; *Juste avant un passage piéton où quelqu'un traverse ; Sur une route droite et dégagée | Sans visibilité ou près d'un piéton, on reste derrière.
Q: Pour dépasser hors agglomération un véhicule à 70 km/h en roulant à 80, il te faut : | *Beaucoup de distance : plusieurs centaines de mètres libres ; Environ 50 mètres ; Deux secondes | 10 km/h de différence, c'est presque 3 mètres gagnés par seconde seulement.`,
C: `
Q: Avec quelle régularité faut-il faire une pause sur un long trajet ? | *Au moins toutes les 2 heures ; Toutes les 4 heures ; Seulement si je bâille | Quinze minutes, on sort, on marche, on boit de l'eau.
M: Quels signes annoncent la somnolence ? | *Je bâille ; *J'ai les paupières lourdes ; *J'ai du mal à garder ma trajectoire ; J'ai une bonne vue de loin | Dès le premier signe, on s'arrête et on dort 15 à 20 minutes.
Q: Ouvrir la vitre ou mettre la radio plus fort quand on s'endort : | *N'empêche pas de s'endormir ; Remplace une pause ; Suffit pour une heure | Seul le sommeil répare la somnolence.
Q: En période probatoire, le taux d'alcool maximal est : | *0,2 g par litre de sang ; 0,5 g par litre de sang ; 0,8 g par litre de sang | Un seul verre suffit à le dépasser : en pratique, c'est zéro verre.
Q: L'organisme élimine l'alcool à raison d'environ : | *0,10 à 0,15 g par litre et par heure ; 0,5 g par litre et par heure ; 1 g par litre et par heure | Rien ne l'accélère : ni café, ni douche froide, ni repas.
Q: Un verre d'alcool servi au café contient, selon la boisson : | *À peu près la même quantité d'alcool pur ; Dix fois plus dans la bière ; Aucun alcool pour le vin | Bière 25 cl, vin 10 cl, alcool fort 3 cl : environ 10 g chacun.
Q: L'alcoolémie est au plus haut, à jeun : | *Environ une demi-heure après le verre ; Cinq minutes après ; Le lendemain | Avec un repas, le pic arrive environ une heure après.
Q: Cannabis et volant : | *Interdit, quelle que soit la quantité ; Autorisé sous un certain taux ; Autorisé 2 heures après | Pas de seuil toléré. Avec l'alcool, le risque explose.
Q: Sur ta boîte de médicaments, le pictogramme est rouge, niveau 3. Cela veut dire : | *Ne pas conduire ; Être prudent ; Conduire seulement de jour | Jaune : prudence. Orange : avis d'un professionnel de santé. Rouge : ne conduis pas.
Q: Téléphoner avec un kit mains libres intégré au véhicule : | *Est permis, mais réduit fortement l'attention ; Ne change rien à l'attention ; Est obligatoire | Autorisé ne veut pas dire sans danger : le cerveau quitte la route.
Q: Les oreillettes et le casque audio au volant sont : | *Interdits ; Autorisés si le volume est bas ; Autorisés d'un seul côté | Rien à l'oreille : 135 € et 3 points.
Q: Lire un message pendant 3 secondes à 50 km/h, c'est rouler les yeux fermés sur : | *Environ 40 mètres ; Environ 10 mètres ; Environ 5 mètres | 50 km/h, c'est presque 14 mètres par seconde.
Q: Le temps de réaction d'un conducteur en forme est d'environ : | *1 seconde ; Un dixième de seconde ; 4 secondes | Fatigue, alcool ou téléphone peuvent le doubler.
Q: Quand la vitesse augmente, ton champ de vision : | *Se rétrécit ; S'élargit ; Ne change pas | À grande vitesse, tu ne vois presque plus les côtés.
Q: Tes lunettes sont mentionnées sur ton permis. Tu conduis sans : | *C'est une infraction ; C'est toléré de jour ; C'est toléré en ville | Le code sur le permis t'oblige à porter ta correction.
Q: Tu te sens très en colère après une dispute. Le plus sûr : | *Attendre d'être calmé avant de prendre le volant ; Rouler vite pour évacuer ; Rouler en écoutant de la musique forte | Les émotions fortes volent l'attention autant qu'un téléphone.
V: Les risques d'accident sont plus élevés entre 2 h et 5 h du matin. | 1 | C'est un creux naturel de vigilance, comme entre 13 h et 15 h.
V: Une petite dose d'alcool améliore les réflexes. | 0 | Elle donne confiance, et ralentit déjà les réactions.
V: L'accompagnateur en conduite accompagnée est soumis aux mêmes règles d'alcool que le conducteur. | 1 | Il doit pouvoir réagir à tout moment.
M: Quels effets l'alcool a-t-il sur la conduite ? | *Le champ visuel se rétrécit ; *Les distances sont mal évaluées ; *Le temps de réaction s'allonge ; La vue de nuit s'améliore | L'effet commence dès le premier verre.`,
R: `
Q: Tu abordes un virage serré sur route de campagne. Quand freines-tu ? | *Avant le virage, en ligne droite ; Au milieu du virage ; À la sortie | Freiner dans le virage peut faire glisser la voiture. On entre doucement, on ressort en accélérant un peu.
Q: Longue descente en montagne. Le bon réflexe : | *Prendre un rapport plus bas pour utiliser le frein moteur ; Garder le pied sur le frein tout du long ; Passer au point mort | Des freins surchauffés perdent leur efficacité. Le moteur, lui, retient sans chauffer.
Q: Sous une forte pluie, le volant devient soudain très léger. C'est : | *L'aquaplanage : je lâche l'accélérateur, volant droit ; Une panne de direction : je freine fort ; Normal | Les pneus flottent. On laisse ralentir sans freiner ni braquer.
Q: Vent fort de côté : à quel moment es-tu le plus surpris ? | *En dépassant un camion ou en sortant d'un pont ; En ville ; À l'arrêt | L'abri cesse d'un coup. Deux mains sur le volant et moins vite.
Q: Tu entres dans un tunnel en plein jour. Tu allumes : | *Les feux de croisement ; Les feux de route ; Rien | Et tu augmentes ta distance avec le véhicule devant.
Q: Un incendie se déclare devant toi dans un tunnel. Que fais-tu ? | *Je m'arrête loin, je coupe le contact, je laisse la clé et je rejoins une issue de secours ; Je fais demi-tour ; Je reste dans la voiture vitres fermées | La fumée tue avant les flammes. Laisser la clé permet aux secours de déplacer la voiture.
Q: Passage à niveau : les feux rouges clignotent, la barrière est encore levée. Tu : | *T'arrêtes immédiatement ; Passes rapidement ; Klaxonnes et passes | Le train arrive en quelques secondes et ne peut pas s'arrêter.
Q: La file est arrêtée juste après un passage à niveau. Que fais-tu ? | *J'attends avant les rails que la place se libère ; J'avance et j'attends sur les rails ; Je double la file | On ne s'engage que si on est sûr de ressortir.
M: Tu es bloqué sur un passage à niveau, moteur en panne. Que fais-tu ? | *Je fais sortir tout le monde ; *J'utilise le téléphone du passage ou j'appelle les secours ; J'essaie de réparer sur place ; Je reste au volant | Les vies d'abord. En dernier recours, une barrière fermée peut être cassée avec la voiture.
Q: Sur autoroute, l'intervalle de sécurité correspond : | *À deux traits de la bande d'arrêt d'urgence au minimum ; À un trait ; À une longueur de camion | Un trait, trop près. Deux traits, sécurité.
Q: Tu as raté ta sortie d'autoroute. Que fais-tu ? | *Je continue jusqu'à la prochaine ; Je recule sur la bande d'arrêt d'urgence ; Je m'arrête et j'attends | Reculer sur autoroute peut tuer. Quelques kilomètres de plus, ce n'est rien.
Q: Voie d'insertion courte et circulation dense. L'idée clé : | *Atteindre la vitesse de l'autoroute et viser un espace ; M'arrêter en bout de voie dès le début ; Forcer le passage à 60 km/h | On accélère franchement, on contrôle, on se glisse. L'arrêt en bout de voie est la solution de secours.
Q: En panne sur autoroute, passagers dehors, vous vous placez : | *Derrière la glissière, en amont du véhicule ; Devant la voiture ; Dans la voiture avec les feux de détresse | Gilets, sortie côté droit, derrière la glissière, puis appel depuis une borne.
Q: Sur autoroute par temps de pluie, hors période probatoire, la limite passe de 130 à : | *110 km/h ; 120 km/h ; 90 km/h | Et 110 devient 100 sur les voies rapides à chaussées séparées.
Q: En période probatoire, ta vitesse maximale sur autoroute est : | *110 km/h ; 130 km/h ; 90 km/h | 110 sur autoroute, 100 sur voie rapide limitée à 110, 80 ailleurs hors agglomération.
Q: Brouillard, visibilité inférieure à 50 mètres. La vitesse maximale est : | *50 km/h partout, même sur autoroute ; 70 km/h ; 80 km/h | On doit toujours pouvoir s'arrêter dans la zone visible.
Q: Sur la neige, pour repartir sans patiner : | *Je démarre très doucement, en seconde si besoin ; J'accélère fort en première ; Je braque les roues à fond | Moins de force aux roues, plus d'adhérence.
Q: Le plus grand risque de verglas en hiver se trouve : | *Sur les ponts et dans les zones à l'ombre ; Dans les tunnels ; Au soleil | L'air passe dessous et dessus : un pont gèle avant la route.
V: Après une longue période sèche, les premières minutes de pluie sont les plus glissantes. | 1 | L'eau se mélange à la poussière, au gras et à la gomme.
V: Sur route mouillée, la distance de freinage augmente nettement. | 1 | On la compte environ doublée : on rallonge l'écart et on lève le pied plus tôt.
Q: Des travaux réduisent la chaussée, un alternat est réglé par un feu. Il est rouge et la route est vide. Tu : | *Attends le vert ; Passes en regardant bien ; Passes en klaxonnant | On ne voit pas toujours l'autre bout du chantier.
Q: Chaussée déformée ou nid-de-poule devant toi, impossible à éviter. Tu : | *Ralentis avant, puis relâches le frein en passant ; Freines à fond dessus ; Accélères | Roue bloquée dans un trou, c'est là que le pneu et la jante souffrent.`,
U: `
Q: Quel espace laisses-tu à un cycliste que tu dépasses hors agglomération ? | *Au moins 1,50 mètre ; Au moins 50 centimètres ; Au moins 1 mètre | 1 mètre en ville, 1,50 mètre en dehors. Tu peux chevaucher la ligne continue si la visibilité le permet.
Q: Un piéton avec une canne blanche attend au bord du trottoir. Tu : | *T'arrêtes et le laisses traverser à son rythme, sans klaxonner ; Klaxonnes pour lui dire de passer ; Passes lentement | Il se guide au bruit. Un coup de klaxon le met en danger.
Q: Devant toi, le sas vélo est vide au feu rouge. Où t'arrêtes-tu ? | *Avant la première ligne, sans entrer dans le sas ; Dans le sas ; Sur le passage piéton | Le sas reste libre pour que les vélos soient vus.
Q: Tu vas ouvrir ta portière côté route. Avant : | *Je contrôle le rétroviseur et l'angle mort ; J'ouvre vite ; Je klaxonne | Ouvre avec la main opposée : ton corps pivote et ton regard suit.
Q: Un car scolaire est arrêté, feux de détresse allumés, des enfants descendent. Tu : | *Passes au pas, prêt à t'arrêter, ou tu attends ; Gardes 50 km/h ; Klaxonnes en passant | Un enfant peut traverser devant ou derrière le car sans regarder.
M: Pourquoi les motos sont-elles difficiles à repérer ? | *Elles sont petites et se cachent dans l'angle mort ; *Elles arrivent plus vite qu'on ne le croit ; Elles roulent toujours sans feux ; *Une voiture peut les masquer | Avant de tourner à gauche, on regarde deux fois.
Q: Tu tournes à droite et une piste cyclable longe la rue. Un vélo arrive derrière toi. | *Je le laisse passer avant de tourner ; Je tourne devant lui ; Il doit s'arrêter | On coupe sa trajectoire : c'est à nous de céder.
Q: Dans une rue à sens unique en zone 30, un vélo arrive en face. En général : | *C'est autorisé : le double-sens cyclable est la règle ; Il est en infraction ; Il doit monter sur le trottoir | Sauf panneau contraire, les vélos peuvent circuler dans les deux sens.
Q: Un camion devant toi serre à gauche pour tourner à droite. Tu : | *Restes derrière et tu ne te glisses pas à sa droite ; Passes à droite, il y a la place ; Le doubles par la gauche en vitesse | Il a besoin de largeur et ne te voit pas dans son angle mort.
Q: Tu ne vois pas les rétroviseurs du camion devant toi. Cela veut dire que : | *Son conducteur ne te voit pas non plus ; Ses rétroviseurs sont cassés ; Tu peux t'approcher encore | Recule-toi pour voir et être vu.
Q: Une trottinette électrique circule en ville. Son conducteur est : | *Un usager vulnérable à dépasser avec 1 mètre d'écart ; Un piéton ; Interdit sur la chaussée | Il roule sur piste cyclable ou, à défaut, sur les routes limitées à 50.
Q: Une personne âgée traverse encore quand ton feu passe au vert. Tu : | *Attends qu'elle ait fini ; Avances doucement vers elle ; Klaxonnes | Un piéton engagé termine toujours sa traversée.
Q: Un cavalier et son cheval sont sur le bas-côté. Tu : | *Ralentis, t'écartes largement et n'utilises pas le klaxon ; Doubles vite pour en finir ; Fais des appels de phares | Un cheval qui a peur peut faire un écart sur la route.
Q: Une ambulance arrive derrière toi, sirène et feux bleus, tu es au feu rouge. Tu : | *Facilites son passage en te décalant avec prudence, sans te mettre en danger ; Restes sans bouger ; Passes au rouge à pleine vitesse | On ouvre un passage doucement, en contrôlant l'intersection et les piétons.
Q: Un tram arrive et tu as la priorité à droite. Qui passe ? | *Le tram ; Toi ; Le plus rapide | Le tram est prioritaire sur les autres véhicules, sauf signalisation contraire. Il ne peut ni freiner court ni t'éviter.
Q: Tu veux tourner à gauche et des rails de tram longent ta rue. Avant de couper les rails : | *Je vérifie derrière moi et en face qu'aucun tram n'arrive ; Je regarde seulement devant ; Je m'arrête sur les rails pour voir | Un tram peut venir de derrière, presque sans bruit.
Q: Un ballon roule sur la chaussée. Tu : | *Freines : un enfant peut suivre ; Évites le ballon et continues ; Klaxonnes | Derrière un ballon, il y a souvent un enfant.
V: Un piéton est prioritaire dès qu'il montre clairement qu'il veut traverser. | 1 | S'il est à moins de 50 mètres d'un passage protégé, il doit l'utiliser.
V: Les engins agricoles peuvent dépasser la largeur d'une voie. | 1 | Garde tes distances et ne double que si tu vois loin.`,
D: `
Q: Combien de points as-tu à l'obtention de ton premier permis ? | *6 points ; 12 points ; 8 points | Sans infraction, tu montes à 12 après 3 ans, ou 2 ans avec la conduite accompagnée.
M: Quels documents dois-tu pouvoir présenter lors d'un contrôle ? | *Le permis de conduire ; *Le certificat d'immatriculation ; Le carnet d'entretien ; La facture d'achat | L'assurance se vérifie maintenant dans un fichier : la vignette verte n'est plus obligatoire.
Q: Le premier contrôle technique d'une voiture neuve a lieu : | *Dans les 6 mois avant ses 4 ans ; Au bout d'un an ; Avant chaque vente seulement | Ensuite, tous les 2 ans.
Q: Le contrôle technique signale une défaillance critique. Tu peux rouler : | *Jusqu'à minuit le jour du contrôle ; Deux mois ; Sans limite | Défaillance majeure : 2 mois pour réparer et repasser.
Q: L'assurance obligatoire au minimum est : | *La responsabilité civile, dite « au tiers » ; L'assurance tous risques ; L'assurance vol | Elle paie les dommages causés aux autres, pas les tiens.
Q: Après un accident sans blessé, tu envoies le constat amiable à ton assurance sous : | *5 jours ouvrés ; 1 mois ; 24 heures | Recopie bien les plaques et signe seulement si tu es d'accord.
Q: Franchir un stop sans s'arrêter coûte : | *4 points ; 1 point ; Aucun point | Comme un feu rouge ou un sens interdit.
Q: Ne pas céder le passage à un piéton qui traverse coûte : | *6 points ; 2 points ; 1 point | C'est autant que la conduite sous alcool.
Q: Le disque « A » se place : | *À l'arrière du véhicule, pendant toute la période probatoire ; Sur le pare-brise ; Seulement pendant 6 mois | Trois ans, ou deux ans après la conduite accompagnée.
Q: Le solde de points se consulte : | *Sur le service en ligne officiel « Mes Points Permis » ; Au garage ; Chez l'assureur | L'assureur n'a pas le droit de te demander ton solde.
Q: Tu changes d'adresse. Pour le certificat d'immatriculation, tu as : | *1 mois pour le mettre à jour ; 1 an ; Rien à faire | La démarche se fait en ligne.
Q: Un stage de récupération de points permet de regagner au maximum : | *4 points ; 12 points ; 8 points | Un seul stage par an, dans la limite du maximum de ton permis.
Q: En permis probatoire, tu perds 3 points d'un coup. Que dois-tu faire ? | *Suivre un stage obligatoire ; Repasser le code ; Rien du tout | Tu reçois une lettre recommandée : le stage est obligatoire et rembourse l'amende.
V: On peut passer le permis B et conduire dès 17 ans. | 1 | C'est possible depuis le 1er janvier 2024.
V: Le permis à points neuf donne tout de suite 12 points si on conduit très bien. | 0 | On part toujours de 6 points.
Q: Un délit de fuite, c'est : | *Partir après un accident sans se faire connaître ; Dépasser la vitesse ; Refuser de payer un parking | Même pour une voiture garée légèrement touchée, tu laisses tes coordonnées.`,
A: `
O: Accident devant toi : remets les gestes dans l'ordre. | Protéger ; Alerter ; Secourir | On évite d'abord un deuxième accident.
Q: Le numéro d'urgence qui marche dans toute l'Europe : | *112 ; 115 ; 119 | En France : 15 pour le Samu, 18 pour les pompiers, 114 par message pour les personnes sourdes.
M: Que dis-tu en appelant les secours ? | *Le lieu précis ; *Le nombre de victimes et leur état ; *Le type d'accident ; Qui est responsable | Et tu ne raccroches que quand on te le dit.
Q: La victime est inconsciente mais respire. Tu : | *La mets sur le côté et surveilles sa respiration ; La fais boire ; La fais asseoir | La position latérale de sécurité garde les voies respiratoires libres.
Q: La victime est inconsciente et ne respire pas. Tu : | *Alertes et commences un massage cardiaque, avec un défibrillateur dès que possible ; Attends les secours ; La mets sur le côté | Au centre de la poitrine, 100 à 120 fois par minute. Le défibrillateur te guide à la voix.
Q: Une plaie saigne beaucoup. Premier geste : | *Appuyer fortement dessus avec un tissu propre ; Passer sous l'eau ; Mettre un pansement léger | On appuie sans relâcher jusqu'à l'arrivée des secours.
Q: Un motard est au sol, casque sur la tête. Tu : | *Ne retires pas son casque ; Retires son casque tout de suite ; Le relèves | Un geste peut aggraver une lésion du cou. On ouvre la visière et on lui parle.
Q: À quelle distance places-tu le triangle ? | *À 30 mètres au moins du véhicule ; À 5 mètres ; Juste derrière | Visible à 100 mètres. Sur autoroute, on ne le pose pas : trop dangereux.
Q: Une victime dit avoir mal au dos et ne sent plus ses jambes. Tu : | *Ne la bouges surtout pas ; L'aides à s'asseoir ; La tires hors de la voiture | Sauf danger immédiat comme un incendie.
Q: Une victime brûlée légèrement à la main : | *Refroidir sous l'eau fraîche une dizaine de minutes ; Mettre du beurre ; Percer les cloques | Le plus vite possible, sans glace directe.
Q: Donner à boire à un blessé : | *Est interdit ; Est conseillé s'il a soif ; Est obligatoire | Il devra peut-être être opéré, et il peut s'étouffer.
V: Ne pas porter secours à une personne en danger est puni par la loi. | 1 | Alerter, c'est déjà porter secours.
V: En arrivant sur un accident, il faut se garer juste devant la voiture accidentée, feux éteints. | 0 | Gare-toi après l'accident si possible, feux de détresse allumés, gilet enfilé avant de sortir.
Q: Une victime tremble, est pâle et a froid. En attendant les secours, tu : | *La couvres et tu lui parles ; La fais marcher ; Lui donnes un café | Rassurer et protéger du froid sont de vrais gestes de secours.`,
P: `
O: Installation au volant : remets dans l'ordre. | Régler le siège ; Régler le volant et l'appui-tête ; Régler les rétroviseurs ; Attacher la ceinture | Le siège d'abord : tout le reste en dépend.
Q: Bien assis, embrayage enfoncé à fond, ta jambe gauche est : | *Encore légèrement pliée ; Complètement tendue ; Pliée à angle droit contre le volant | Jambe tendue, le choc remonte dans la hanche.
Q: Tes bras sont bien placés quand, épaules contre le siège, tes poignets : | *Touchent le haut du volant ; Ne touchent pas le volant ; Passent derrière le volant | Au volant, tes mains sont ensuite à 9 h 15.
Q: Avant de quitter ta voiture garée en descente, tu : | *Serres le frein à main et braques les roues vers le trottoir ; Laisses au point mort sans frein ; Laisses tourner le moteur | Une vitesse engagée ajoute une sécurité : la marche arrière en descente, la première en montée.
Q: Un voyant rouge reste allumé après le démarrage. Tu : | *Coupes le moteur et tu cherches la cause ; Roules jusqu'au garage le lendemain ; Ignores s'il ne clignote pas | Rouge : arrêt. Orange : à faire vérifier vite.
M: Avant un long trajet, tu vérifies : | *La pression des pneus ; *Les niveaux ; *Les feux ; La couleur de la carrosserie | Cinq minutes qui évitent une panne sur la bande d'arrêt d'urgence.
Q: Tu charges le coffre pour les vacances. Les objets lourds vont : | *En bas, contre le dossier arrière ; En haut ; Sur la plage arrière | Un objet de 1 kg sur la plage devient un projectile en cas de choc.
Q: Pour la charge des vacances, la pression des pneus se règle : | *Comme le conseille l'étiquette de portière pour voiture chargée ; Plus bas pour le confort ; Comme d'habitude | Un pneu sous-gonflé chauffe et peut éclater.
Q: Tu descends d'une voiture garée le long d'une rue passante. Tes passagers arrière : | *Sortent côté trottoir ; Sortent côté route ; Sortent quand ils veulent | La sécurité enfant sert aussi à ça.
V: Laisser un enfant ou un animal dans une voiture au soleil est dangereux même vitres entrouvertes. | 1 | La température peut dépasser 40 °C en moins d'une demi-heure.
Q: Le rétroviseur intérieur est bien réglé quand tu vois : | *Toute la lunette arrière sans bouger la tête ; Ton visage ; Le siège passager | Et la portière occupe une petite bande au bord des rétroviseurs extérieurs.`,
M: `
Q: L'ABS sert à : | *Éviter le blocage des roues pour pouvoir encore diriger la voiture ; Freiner à ta place ; Toujours raccourcir le freinage | En urgence, appuie fort et garde la pression : la pédale vibre, c'est normal.
Q: L'ESP, ou correcteur de trajectoire : | *Freine une roue pour remettre la voiture dans l'axe ; Augmente la puissance ; Remplace la prudence | Il aide, mais il ne change pas les lois de la physique.
Q: La profondeur minimale des rainures d'un pneu est de : | *1,6 mm ; 0,5 mm ; 4 mm | Un témoin d'usure au fond des rainures te l'indique.
Q: Un pneu sous-gonflé : | *S'use sur les bords, consomme plus et peut éclater ; Freine mieux ; Consomme moins | On vérifie à froid, une fois par mois.
Q: Le niveau d'huile se contrôle : | *Moteur froid, sur sol plat ; Moteur chaud, en côte ; Moteur en marche | Entre les repères mini et maxi de la jauge.
Q: Le voyant rouge en forme de burette s'allume en roulant. Tu : | *T'arrêtes tout de suite et coupes le moteur ; Rentres chez toi ; Accélères | Sans pression d'huile, le moteur peut casser en quelques instants.
Q: La température du moteur monte dans le rouge. Tu : | *T'arrêtes, coupes et attends avant d'ouvrir quoi que ce soit ; Ouvres tout de suite le bouchon ; Verses de l'eau froide aussitôt | Le liquide bout sous pression : risque de brûlure grave.
Q: Ta pédale de frein devient molle et s'enfonce. Tu : | *T'arrêtes dès que possible et fais remorquer ; Continues doucement ; Pompes et tu oublies | Fuite ou air dans le circuit : on ne roule plus.
Q: Au freinage, un bruit de métal qui frotte annonce souvent : | *Des plaquettes usées à changer vite ; Un pneu trop gonflé ; Un filtre sale | Plus on attend, plus le disque s'abîme.
Q: Le voyant de batterie s'allume en roulant. Cela signifie : | *Que la batterie ne se recharge plus ; Qu'elle est pleine ; Que les phares sont trop forts | Coupe ce qui est inutile et va vite chez un garagiste, sans éteindre le moteur en route.
O: Changer une roue : remets dans l'ordre. | Se garer sur sol plat et serrer le frein à main ; Débloquer les écrous ; Lever la voiture au cric ; Changer la roue ; Reposer la voiture et serrer en étoile | On débloque les écrous avant de lever, sinon la roue tourne.
Q: Les amortisseurs usés : | *Allongent le freinage et gênent la tenue de route ; Ne changent que le confort ; Font baisser la consommation | On les fait contrôler vers 80 000 km.
Q: Tes essuie-glaces laissent des traces. Tu : | *Changes les balais, environ une fois par an ; Mets plus de liquide seulement ; Roules plus vite | Voir, c'est la première sécurité.
V: Avec une aide au stationnement, tu dois quand même contrôler tout autour. | 1 | Un capteur ne voit ni un poteau fin ni un enfant qui arrive vite.
V: Les feux de brouillard arrière sont autorisés sous la pluie. | 0 | Ils éblouissent. Seulement brouillard ou neige.`,
S: `
Q: Qui doit porter la ceinture ? | *Tous les occupants, à l'avant et à l'arrière ; Seulement les passagers avant ; Seulement hors agglomération | Sans ceinture, un choc à 50 km/h équivaut à tomber du troisième étage.
Q: Un passager de 15 ans n'est pas attaché. Qui reçoit l'amende ? | *Le conducteur ; Le passager ; Personne | Le conducteur répond de tous les passagers mineurs.
Q: Un enfant doit voyager dans un siège adapté : | *Jusqu'à 10 ans environ, selon sa taille ; Jusqu'à 5 ans ; Jusqu'à 18 mois | Et à l'arrière jusqu'à 10 ans, sauf exceptions.
Q: Un siège bébé dos à la route à l'avant impose de : | *Désactiver l'airbag passager ; Reculer le siège ; Ouvrir la fenêtre | L'airbag projetterait le siège vers l'arrière avec une violence mortelle.
Q: La sangle de la ceinture doit passer : | *Sur l'épaule et le bassin, bien à plat ; Sous le bras ; Sur le ventre | Sous le bras, elle casse les côtes. Sans manteau épais, elle travaille mieux.
Q: Une femme enceinte : | *Porte la ceinture, sangle basse sous le ventre ; N'a pas le droit de porter la ceinture ; Doit voyager devant | Seul un certificat médical peut en dispenser.
Q: L'appui-tête est bien réglé quand son sommet arrive : | *Au niveau du haut de la tête ; Au niveau de la nuque ; Au niveau des épaules | Il évite le coup du lapin.
Q: Le gilet de haute visibilité se range : | *Dans l'habitacle, à portée de main ; Dans le coffre ; À la maison | On l'enfile avant de sortir. Le triangle, lui, peut rester dans le coffre.
Q: Un airbag protège bien : | *Si on porte aussi sa ceinture ; Tout seul ; Mieux si on est très près du volant | Garde environ 25 cm entre ta poitrine et le volant.
V: Un animal doit voyager attaché ou en caisse. | 1 | Libre, il peut gêner ta conduite et devient un projectile lors d'un choc.
V: En ville, à faible allure, la ceinture est inutile. | 0 | À 30 km/h, un choc peut suffire à te projeter dans le pare-brise.`,
E: `
Q: Pour consommer moins, tu passes le rapport supérieur : | *Tôt, vers 2 000 à 2 500 tours ; Le plus tard possible ; Seulement en descente | Le moteur force moins et fait moins de bruit.
Q: Rouler à 110 plutôt qu'à 130 sur autoroute fait économiser environ : | *Un quart du carburant ; Rien ; 2 % | Sur 100 km, tu ne perds qu'une dizaine de minutes.
Q: Tu attends quelqu'un, garé, depuis 3 minutes. Tu : | *Coupes le moteur ; Laisses tourner, c'est mieux pour le moteur ; Accélères un peu à vide | C'est aussi une obligation à l'arrêt prolongé.
M: Qu'est-ce qui augmente la consommation ? | *Un coffre de toit laissé vide ; *Des pneus sous-gonflés ; *Les accélérations brusques ; Un entretien régulier | Souplesse, anticipation, pression : les trois gestes gratuits.
Q: Avant un feu rouge au loin, l'éco-conduite, c'est : | *Lever le pied tôt et laisser rouler ; Garder l'allure et freiner au dernier moment ; Passer au point mort | Sans accélérer, moteur engagé, l'injection se coupe : tu ne consommes presque rien.
Q: Un pic de pollution est annoncé. On te demande souvent de : | *Réduire ta vitesse et d'éviter les trajets inutiles ; Rouler fenêtres ouvertes ; Faire chauffer le moteur | La préfecture peut baisser les limites de 20 km/h.
Q: L'huile de vidange usagée va : | *À la déchetterie ou chez un garagiste ; Dans l'évier ; Dans le jardin | Un litre d'huile peut polluer une très grande surface d'eau.
Q: La climatisation : | *Augmente la consommation : on l'utilise avec mesure ; Ne consomme rien ; Est obligatoire l'été | On aère d'abord quelques minutes vitres ouvertes.
Q: Pour un trajet de moins de 2 km en ville : | *La marche ou le vélo sont souvent aussi rapides ; La voiture consomme moins à froid ; Il faut toujours prendre la voiture | Moteur froid, la consommation et la pollution sont bien plus élevées.
V: Conduire souplement réduit aussi le risque d'accident. | 1 | On anticipe davantage et on garde plus de distance.
V: Jeter un mégot par la fenêtre est sans conséquence. | 0 | C'est une amende et un vrai risque d'incendie.`
}).flatMap(([t, s]) => parseEx(s, 'ann' + t).map(e => ({ ...e, th: t, m: THEMES[t][1], gen: 1 })));
