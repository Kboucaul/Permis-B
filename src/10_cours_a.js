// ─── Cours et exercices (1/3) : signalisation, priorités, vitesse ───
// Exercices en texte : Q qcm · M plusieurs réponses · V vrai/faux · T trous · O ordre · R relier · C trier · N calcul
const MODS = [];
const L_ = (s, sep) => s.split(sep).map(x => x.trim()).filter(Boolean);
function parseEx(src, id) {
  return L_(src, '\n').map((ln, i) => {
    const m = ln.match(/^([QMVTORCN])(?:@([\w,]+))?:\s*(.*)$/); if (!m) throw Error('Exercice illisible : ' + ln);
    const [, k, img, rest] = m, f = rest.split('|').map(x => x.trim()), e = { id: id + i, m: id, k, img, q: f[0] };
    if (k === 'Q' || k === 'M') { e.o = L_(f[1], ' ; ').map(x => ({ t: x.replace(/^\*/, ''), ok: x.startsWith('*') })); e.x = f[2]; }
    if (k === 'V') { e.v = f[1] === '1'; e.x = f[2]; }
    if (k === 'T') { e.d = L_(f[1], ' ; '); e.x = f[2]; e.a = [...f[0].matchAll(/\[(.+?)\]/g)].map(x => x[1]); }
    if (k === 'O') { e.s = L_(f[1], ' ; '); e.x = f[2]; }
    if (k === 'R') { e.p = L_(f[1], ' ; ').map(x => L_(x, ' = ')); e.x = f[2]; }
    if (k === 'C') { e.c = L_(f[1], ' ; '); e.it = L_(f[2], ' ; ').map(x => { const [t, n] = L_(x, ' > '); return { t, c: +n - 1 }; }); e.x = f[3]; }
    if (k === 'N') { e.a = parseFloat(f[1].replace(',', '.')); e.u = f[2]; e.x = f[3]; }
    return e;
  });
}
const M = o => { o.ex = parseEx(o.ex, o.id); o.gloss = L_(o.gloss, '\n').map(l => { const i = l.indexOf(' : '); return [l.slice(0, i), l.slice(i + 3)]; }); MODS.push(o); };

M({ id: 'signaux', g: 'code', t: 'Les panneaux', ic: 'sign', col: '#d5202a', th: 'La circulation routière', cours: `
# 1. La forme et la couleur parlent avant le dessin
|Forme|Couleur|Sens|
|Triangle pointe en haut|bord rouge|**Danger** devant|
|Rond|bord rouge|**Interdiction**|
|Rond|fond bleu|**Obligation**|
|Carré ou rectangle|fond bleu|**Indication**|
|Rond barré de noir|blanc et noir|**Fin** d'interdiction|
|Fond jaune|toute forme|**Temporaire** : travaux, accident|
> Même si tu ne connais pas un panneau, sa forme te dit déjà quoi faire : ralentir, ne pas faire, faire, ou t'informer.

# 2. Où agit un panneau ?
- **Danger** : annoncé à environ **50 m** en agglomération et **150 m** hors agglomération.
- **Interdiction et obligation** : dès le panneau, et jusqu'à la prochaine intersection, sauf panneau de fin ou indication contraire.
- **Zone** (zone 30, zone de rencontre) : dans **toutes les rues** jusqu'au panneau de fin de zone.
- Un **panonceau** placé dessous précise : distance, étendue, véhicules concernés, flèche.
@pan A13a,A4,A2b,AB25,A16,AK5

# 3. Les quatre panneaux de priorité à ne jamais confondre
@pan AB1,AB2,AB6,AB7
- **Croix noire** dans un triangle : priorité à droite à la prochaine intersection.
- **Flèche verticale** dans un triangle : tu as la priorité, mais **seulement** à la prochaine intersection.
- **Losange jaune** : tu as la priorité à **toutes** les intersections jusqu'au losange barré.
! Le losange jaune te donne la priorité, pas la certitude que les autres vont la respecter. Garde l'œil sur les rues de côté.

# 4. Interdictions : une barre ou deux ?
@pan B6a1,B6d,B1,B0,B3,B2a
- Une barre rouge sur fond bleu : **stationnement interdit**, arrêt permis.
- Deux barres (croix) : **arrêt et stationnement interdits**.
- **Sens interdit** : tu n'entres pas, mais des voitures peuvent sortir en face.

# 5. Obligations et indications
@pan B21,B21b,B22a,B26,C12,C13a,C20a,C207
- Rond bleu avec flèche : direction **obligatoire**.
- Carré bleu avec flèche : simple information de **sens unique**.
! Piège classique : rond bleu = obligation, carré bleu = information. La forme change tout.

# 6. Qui commande quand tout se contredit ?
= Agent > Feux > Panneaux > Règle générale (priorité à droite)
- Les gestes d'un **agent** l'emportent sur tout le reste.
- Un feu en marche l'emporte sur le panneau placé en dessous. Le panneau reprend si le feu est **éteint** ou **orange clignotant**.
@go panneaux|S'entraîner sur les panneaux
`, gloss: `
Panonceau : petite plaque sous un panneau qui précise la distance, l'étendue ou les véhicules concernés.
Signalisation temporaire : panneaux à fond jaune pour travaux ou danger passager ; elle l'emporte sur la signalisation habituelle.
Route à caractère prioritaire : route signalée par un losange jaune : priorité à toutes les intersections.
Prescription : panneau qui oblige ou interdit.
Zone : secteur où la règle du panneau d'entrée vaut dans toutes les rues.`, ex: `
Q@AB6: Tu passes ce panneau. Que t'indique-t-il ? | *Tu as la priorité à toutes les intersections jusqu'au panneau de fin ; Tu as la priorité seulement à la prochaine intersection ; Tu dois céder le passage à droite | Le losange jaune signale une route à caractère prioritaire : la priorité dure jusqu'au losange barré.
Q@AB2: Ce panneau est placé avant une intersection. Quelle est la règle ? | Priorité sur toute la route ; *Priorité à la prochaine intersection seulement ; Priorité à droite | La flèche verticale dans un triangle donne une priorité ponctuelle, valable une seule fois.
Q@AB1: Tu vois ce panneau en ville. Que fais-tu ? | *Tu ralentis et tu cèdes le passage aux véhicules venant de droite ; Tu passes, tu es prioritaire ; Tu t'arrêtes obligatoirement à la ligne | La croix annonce une intersection où s'applique la priorité à droite.
Q@B6a1: Devant ce panneau, tu veux déposer un ami qui descend aussitôt. As-tu le droit ? | *Oui, c'est un arrêt ; Non, c'est interdit ; Oui, mais seulement la nuit | Une seule barre interdit le stationnement. L'arrêt bref, conducteur au volant ou tout près, reste permis.
Q@B6d: Ce panneau interdit : | Seulement le stationnement ; *L'arrêt et le stationnement ; La circulation | Deux barres en croix : ni arrêt ni stationnement.
Q@B21b: Ce panneau rond et bleu signifie : | La rue est à sens unique ; *Tu es obligé d'aller tout droit ; Tu es conseillé d'aller tout droit | Rond bleu = obligation. Le sens unique est signalé par un carré bleu.
Q@C12: Ce panneau carré et bleu signifie : | *La rue est à sens unique ; Tu es obligé d'aller tout droit ; Tu as la priorité | Carré bleu = indication : tous les véhicules circulent dans le même sens.
Q@B31: Ce panneau met fin : | Aux obligations ; *Aux interdictions signalées auparavant ; À la route prioritaire | Le rond barré de noir met fin aux interdictions imposées aux véhicules en mouvement.
Q@AK5: Pourquoi ce panneau a-t-il un fond jaune ? | *Parce qu'il est temporaire ; Parce qu'il est seulement conseillé ; Parce qu'il concerne les poids lourds | Le fond jaune signale une situation temporaire, comme un chantier.
Q@B1: Tu cherches une adresse et tu arrives devant ce panneau. Que fais-tu ? | Tu passes si la rue est vide ; *Tu n'entres pas et tu cherches un autre chemin ; Tu entres en marche arrière | Le sens interdit s'applique toujours. Le franchir coûte 4 points et c'est éliminatoire à l'examen.
V: Hors agglomération, un panneau de danger est placé à environ 150 mètres du danger. | 1 | En agglomération, c'est environ 50 mètres, car on y roule moins vite.
V: Quand le feu tricolore fonctionne, il l'emporte sur le panneau cédez-le-passage placé dessous. | 1 | Le panneau ne compte que si le feu est éteint ou à l'orange clignotant.
O: Classe ces signaux du plus fort au plus faible. | Les gestes de l'agent ; Les feux tricolores ; Les panneaux ; La règle de priorité à droite | Agent, feux, panneaux, puis la règle générale.
R: Associe la forme et le sens. | Triangle bord rouge = Danger ; Rond bord rouge = Interdiction ; Rond bleu = Obligation ; Carré bleu = Indication | La forme et la couleur donnent la famille du panneau.
T: Un rond à bord rouge est une [interdiction], un rond à fond bleu est une [obligation]. | indication ; priorité | Rouge interdit, bleu oblige.` });

M({ id: 'sol', g: 'code', t: 'Marquages, feux et agents', ic: 'road', col: '#f4b400', th: 'La circulation routière', cours: `
# 1. Les lignes blanches
|Ligne|Ce que tu peux faire|
|**Continue**|Interdit de la franchir ou de la chevaucher|
|**Discontinue** (petits traits, grands vides)|Tu peux la franchir pour dépasser ou tourner|
|**De dissuasion** (longs traits serrés)|Seulement pour dépasser un véhicule très lent : tracteur, vélo|
|**Mixte**|Tu regardes la ligne **la plus proche de toi**|
- Exception : tu peux **chevaucher** une ligne continue pour dépasser un **cycliste**, si la visibilité est bonne et que personne n'arrive en face.
- Franchir une ligne continue : **3 points**. La chevaucher : **1 point**.
- Les **flèches de rabattement** annoncent une ligne continue : reviens à droite.

# 2. Au bord de la route et sur les trottoirs
- Bordure **jaune discontinue** : stationnement interdit. **Jaune continue** : arrêt et stationnement interdits.
- **Zigzag jaune** : arrêt de bus, on ne stationne pas.
- Sur autoroute, la ligne de rive sert de règle de sécurité : garde au moins **2 traits** d'écart.

# 3. Les feux tricolores
|Feu|Règle|
|**Rouge**|Arrêt à la ligne, avant le passage piéton|
|**Orange fixe**|Arrêt, sauf si tu es trop près pour t'arrêter en sécurité|
|**Vert**|Tu passes, si l'intersection est dégagée|
|**Orange clignotant**|Ralentis et applique les panneaux, sinon la priorité à droite|
|**Rouge clignotant**|Arrêt absolu : passage à niveau, pont mobile|
> Feu vert ne veut pas dire « fonce » mais « tu peux passer **si** c'est dégagé ». Tu ne t'engages pas si tu risques de bloquer le carrefour.
- **Flèche orange clignotante** à droite : tu peux y aller en cédant le passage à tous, piétons compris.
- En tournant à gauche au feu vert, tu **cèdes** aux véhicules d'en face.

# 4. L'agent de circulation
- De **face** ou de **dos** : arrêt.
- De **profil** : tu passes.
- Bras levé à la verticale : arrêt pour tous, sauf si tu ne peux plus t'arrêter en sécurité.
! Même devant un feu vert, un agent de face ou de dos veut dire arrêt.

# 5. Les voies spéciales
- **Voie de bus** : interdite aux voitures, même pour gagner quelques mètres.
- **Bande cyclable** : tu ne roules pas dessus et tu ne t'y arrêtes pas. Avant de tourner à droite, contrôle l'angle mort.
- **Sas vélo** : zone entre deux lignes au feu. Tu t'arrêtes à la **première** ligne.
`, gloss: `
Ligne de dissuasion : longs traits serrés : franchissable seulement pour dépasser un véhicule très lent.
Ligne mixte : continue d'un côté, discontinue de l'autre ; on regarde celle qui est de son côté.
Flèche de rabattement : flèche au sol annonçant une ligne continue.
Sas vélo : espace réservé aux cyclistes devant la ligne d'arrêt des voitures, au feu.
Ligne d'effet des feux : ligne au sol où l'on s'arrête au feu rouge.`, ex: `
Q: Au feu orange fixe, tu roules à 45 km/h et la ligne est à 60 mètres. Que fais-tu ? | Tu accélères pour passer ; *Tu t'arrêtes ; Tu passes à la même allure | À 45 km/h, il faut environ 20 mètres pour s'arrêter. Tu as largement la place : l'orange impose l'arrêt.
Q: Tu veux tourner à gauche au feu vert et une voiture arrive en face, tout droit. Qui passe ? | Toi, le feu est vert ; *La voiture d'en face ; Le premier qui avance | Elle a aussi le feu vert. Celui qui tourne à gauche coupe sa route et doit céder.
Q: Le feu est vert, mais les voitures sont bloquées dans l'intersection. Que fais-tu ? | Tu avances, tu es dans ton droit ; *Tu attends derrière la ligne que l'intersection se dégage ; Tu klaxonnes | On ne s'engage pas si on risque d'être immobilisé au milieu et de bloquer les autres.
Q: Un agent te fait face et le feu est vert. Que fais-tu ? | Tu passes ; *Tu t'arrêtes ; Tu ralentis et tu passes | L'agent l'emporte sur le feu. De face ou de dos, il impose l'arrêt.
Q: La ligne est discontinue de ton côté et continue de l'autre. Peux-tu dépasser ? | *Oui, si la visibilité et la distance suffisent ; Non, jamais ; Oui, sans regarder | Avec une ligne mixte, seule compte la ligne la plus proche de toi.
Q: Une bordure de trottoir est peinte en jaune continu. C'est : | Un stationnement payant ; Un arrêt autorisé de 5 minutes ; *Interdit à l'arrêt et au stationnement | Jaune continu : rien du tout. Jaune discontinu : arrêt possible, stationnement interdit.
V: Une flèche orange clignotante dirigée vers la droite te donne la priorité pour tourner. | 0 | Tu peux tourner, mais en cédant le passage à tous les usagers, piétons compris.
V: On peut chevaucher une ligne continue pour dépasser un cycliste si la voie d'en face est libre. | 1 | C'est permis depuis 2015, à condition d'avoir une bonne visibilité et de laisser assez d'espace au cycliste.
Q: Un feu rouge clignotant à un passage à niveau signifie : | *Arrêt absolu, un train arrive ; Ralentis et passe ; Le feu est en panne | Le rouge clignotant interdit de passer, même si les barrières sont encore levées.
Q: Le feu est à l'orange clignotant et il n'y a aucun panneau. Quelle règle s'applique ? | Tu as la priorité ; *La priorité à droite ; Arrêt obligatoire | Sans panneau, la règle générale revient : tu cèdes à droite.
C: Classe ces gestes d'agent. | Arrêt ; Passage | Agent de face > 1 ; Agent de dos > 1 ; Agent de profil > 2 ; Bras levé à la verticale > 1 | Un seul cas permet de passer : l'agent de profil.
T: Une ligne de [dissuasion] ne se franchit que pour dépasser un véhicule très [lent]. | continue ; rapide | Tracteur, engin de chantier ou cycliste, par exemple.
R: Associe la ligne et la perte de points. | Chevaucher une ligne continue = 1 point ; Franchir une ligne continue = 3 points ; Griller un feu rouge = 4 points | Barème officiel, vérifié en 2026.` });

M({ id: 'prio', g: 'code', t: 'Intersections et priorités', ic: 'cross', col: '#2457c5', th: 'La circulation routière', cours: `
# 1. La méthode en 4 temps, toujours la même
- **1. Repérer** : quel type d'intersection ? Cherche le panneau, le feu, les lignes au sol.
- **2. Ralentir** : pied devant le frein, tu te donnes du temps.
- **3. Regarder** : à gauche, à droite, encore à gauche, et les piétons.
- **4. Décider** : je passe ou je cède. Une décision claire, sans hésiter au milieu.
> Si tu connais cette méthode par cœur, aucune intersection ne peut te surprendre. C'est la première clé pour ne plus avoir peur.

# 2. Sans panneau : priorité à droite
- Tu cèdes le passage à **tout véhicule qui vient de ta droite**, vélo et trottinette compris.
- Ça vaut aussi dans une petite rue, un parking, et même si sa route paraît plus petite.
- **Pas de priorité à droite** pour qui sort d'un parking privé, d'un garage, d'un chemin de terre, d'une aire piétonne ou d'une station-service : c'est lui qui cède.

# 3. Avec panneau
|Panneau|Ce que tu fais|
|**Stop**|Arrêt complet à la ligne, puis tu cèdes des deux côtés|
|**Cédez le passage**|Tu ralentis et tu cèdes des deux côtés ; arrêt si besoin|
|**Croix noire**|Tu cèdes à droite|
|**Flèche verticale**|Tu passes, prudent, à cette intersection|
|**Losange jaune**|Tu passes, à toutes les intersections|
@pan AB4,AB3a,AB1,AB2,AB6
! Stop glissé = stop non fait. Les roues doivent être **immobiles** à la ligne. Compte « un, deux » dans ta tête avant de repartir.

# 4. Tourner à gauche
- Tu te places près de l'axe, clignotant à gauche.
- Tu **cèdes aux véhicules d'en face** qui vont tout droit ou tournent à droite.
- Tu cèdes aussi aux piétons qui traversent la rue où tu entres.

# 5. Cas particuliers
- **Tramway** : toujours prioritaire.
- **Police, pompiers, SAMU** avec sirène et gyrophare bleu : tu laisses passer, même si tu es prioritaire.
- **Bus** qui quitte son arrêt en agglomération : tu le laisses repartir.
- **Passage étroit** : celui dont la voie est encombrée cède. En **forte pente**, c'est en principe celui qui **descend** qui s'arrête.
@go prio|Atelier Qui passe en premier ?
`, gloss: `
Priorité à droite : règle par défaut : on laisse passer le véhicule qui vient de sa droite.
Refus de priorité : passer alors qu'on devait céder. 4 points et faute éliminatoire à l'examen.
Intersection en T : une route s'arrête sur une autre.
Véhicule prioritaire : police, pompiers, SAMU en mission avec sirène et gyrophare bleu.
Dégager l'intersection : ne jamais s'y arrêter si on risque de bloquer le passage.`, ex: `
Q: Dans une rue sans aucun panneau, une voiture arrive de ta droite. Que fais-tu ? | Tu passes, tu étais là avant ; *Tu la laisses passer ; Tu klaxonnes et tu passes | Sans panneau ni feu, c'est la priorité à droite.
Q: Une voiture sort d'un parking de supermarché sur ta droite. Qui est prioritaire ? | *Toi ; Elle, car elle vient de droite ; Le plus rapide | Qui sort d'un parking privé ou d'un garage cède le passage. Reste prudent, il peut mal regarder.
Q@AB4: Tu arrives à ce panneau, personne à l'horizon. Que fais-tu ? | Tu ralentis fort et tu passes ; *Tu t'arrêtes complètement puis tu repars ; Tu passes en regardant | L'arrêt est obligatoire même si la route est vide. Roues immobiles.
Q@AB3a: Tu arrives à ce panneau, la voie est libre des deux côtés. Dois-tu t'arrêter ? | Oui, toujours ; *Non, tu peux passer à allure réduite ; Oui, trois secondes | Le cédez-le-passage n'impose l'arrêt que si quelqu'un arrive.
Q: Tu tournes à gauche à une intersection. Une voiture arrive en face et va tout droit. Que fais-tu ? | *Tu attends qu'elle soit passée ; Tu passes devant elle ; Tu lui fais des appels de phares | En tournant à gauche tu coupes sa trajectoire : tu cèdes.
Q: Un camion de pompiers arrive derrière toi, sirène et gyrophare bleu. Que fais-tu ? | Tu accélères pour ne pas le gêner ; *Tu facilites son passage en te rangeant prudemment ; Tu t'arrêtes net au milieu | Serre à droite, ralentis, arrête-toi si besoin, sans te mettre en danger ni griller un feu dangereusement.
Q: En ville, un bus met son clignotant pour quitter son arrêt. Que fais-tu ? | *Tu le laisses repartir ; Tu accélères pour passer avant ; Tu restes à son niveau | En agglomération, on laisse les bus quitter leur arrêt.
V: Un cycliste qui vient de droite est prioritaire comme une voiture. | 1 | La priorité à droite vaut pour tous les véhicules, vélos et trottinettes compris.
V: Le tramway doit respecter la priorité à droite face aux voitures. | 0 | Le tramway est toujours prioritaire sur les voitures.
O: Remets la méthode d'intersection dans l'ordre. | Repérer le type d'intersection ; Ralentir, pied devant le frein ; Regarder à gauche, à droite, encore à gauche ; Décider : je passe ou je cède | Repérer, ralentir, regarder, décider.
O: Remets l'arrêt au stop dans l'ordre. | Repérer le panneau et contrôler le rétroviseur ; Freiner doucement ; Immobiliser les roues à la ligne ; Regarder des deux côtés ; Avancer un peu si la vue est masquée ; Repartir franchement quand c'est libre | L'arrêt se fait à la ligne ; ensuite seulement, tu avances pour mieux voir.
Q: Sur un chemin étroit et très pentu, tu descends et une voiture monte. Qui s'arrête en premier ? | *Toi, qui descends ; Celle qui monte ; La plus grosse | En forte pente, il est plus difficile de redémarrer en montée : celui qui descend s'arrête.
C: Qui est prioritaire quand tu arrives à une intersection sans panneau ? | Il passe avant toi ; Tu passes avant lui | Voiture venant de droite > 1 ; Voiture sortant d'un garage à droite > 2 ; Tramway > 1 ; Voiture venant de gauche > 2 ; Vélo venant de droite > 1 | Droite et tramway passent. Les sorties de lieux privés cèdent.
T: Au stop, les roues doivent être [immobiles]. Au cédez-le-passage, l'arrêt n'est obligatoire que si quelqu'un [arrive]. | lentes ; klaxonne | C'est toute la différence entre les deux panneaux.
Q: Ne pas respecter un stop coûte : | 2 points ; 3 points ; *4 points | 4 points et 135 euros. À l'examen, c'est éliminatoire.` });

M({ id: 'rond', g: 'code', t: 'Giratoires et ronds-points', ic: 'round', col: '#0f8f83', th: 'La circulation routière', cours: `
# 1. Deux mots, deux règles
- **Carrefour à sens giratoire** : signalé par le triangle à trois flèches. Tu **cèdes** aux véhicules sur l'anneau, qui viennent de ta **gauche**.
- **Rond-point** sans panneau (rare, comme la place de l'Étoile à Paris) : **priorité à droite**. Ceux qui entrent passent avant ceux qui tournent.
@pan AB25,AB3a

# 2. Avant d'entrer
- Repère ta sortie sur le panneau de direction : 1re, 2e, 3e…
- Contrôle rétroviseur, ralentis, passe la 2e.
- Regarde **à gauche**, loin sur l'anneau, dès l'approche.
- Si un espace se présente, tu entres **sans t'arrêter**. Sinon, tu t'arrêtes à la ligne.

# 3. Quel clignotant, quelle voie ?
|Tu vas…|À l'approche|Sur l'anneau|Pour sortir|
|**À droite**|clignotant droit, voie de droite|garde le droit|déjà mis|
|**Tout droit**|aucun clignotant, voie de droite|aucun|**droit** après la sortie précédente|
|**À gauche ou demi-tour**|clignotant gauche, voie de gauche|garde le gauche|contrôle à droite, puis **droit**|
> Règle d'or : on met **toujours le clignotant droit pour sortir**. Il aide la voiture qui attend à entrer.

# 4. Sur l'anneau
- On tourne dans le sens **inverse des aiguilles d'une montre**.
- Tu as raté ta sortie ? **Refais un tour**, tout simplement. Personne ne te jugera.
- Avant de sortir : rétroviseur droit et **angle mort**, un vélo peut être à ta droite.
- Regarde s'il y a un passage piéton juste après la sortie.
! Ne t'arrête pas sur l'anneau pour laisser entrer quelqu'un : ceux de derrière ne s'y attendent pas.
@go sim:rond|Pratiquer au volant
`, gloss: `
Anneau : chaussée circulaire autour de l'îlot central.
Îlot central : terre-plein au milieu du giratoire.
Carrefour à sens giratoire : l'anneau est prioritaire, on cède à gauche en entrant.
Rond-point : place circulaire sans panneau : la priorité à droite s'applique.`, ex: `
Q@AB25: Tu arrives à ce carrefour. À qui cèdes-tu le passage ? | Aux véhicules venant de droite ; *Aux véhicules déjà sur l'anneau, venant de gauche ; À personne | Dans un carrefour à sens giratoire, l'anneau est prioritaire.
Q: Tu prends la sortie en face dans un giratoire. Quand mets-tu ton clignotant droit ? | Avant d'entrer ; *Après avoir passé la sortie précédente ; Jamais | Si tu le mets trop tôt, l'autre croit que tu sors avant et peut s'engager devant toi.
Q: Tu veux tourner à gauche dans un giratoire à deux voies. Où te places-tu ? | *Voie de gauche, clignotant gauche ; Voie de droite, clignotant droit ; Au milieu | Tu te rapproches de l'îlot, puis tu reviens à droite pour sortir après contrôle.
Q: Tu as raté ta sortie. Que fais-tu ? | Tu freines et tu recules ; Tu coupes vers la sortie ; *Tu refais un tour complet | Refaire un tour ne coûte rien, même à l'examen. Reculer ou couper est dangereux.
Q: L'anneau est vide et la vue dégagée. Dois-tu marquer l'arrêt au cédez-le-passage ? | Oui, toujours ; *Non, tu entres à allure réduite ; Oui, deux secondes | S'arrêter sans raison surprend ceux qui suivent.
V: Dans un rond-point sans aucun panneau, les véhicules qui entrent sont prioritaires. | 1 | Sans panneau de sens giratoire, la priorité à droite s'applique, donc ceux qui entrent passent.
V: On peut s'arrêter sur l'anneau pour laisser entrer une voiture par politesse. | 0 | C'est dangereux : les véhicules derrière ne s'y attendent pas.
O: Remets dans l'ordre le passage d'un giratoire, pour aller tout droit. | Repérer la sortie sur le panneau ; Ralentir et passer la 2e ; Regarder à gauche et céder à l'anneau ; Entrer franchement ; Mettre le clignotant droit après la sortie précédente ; Contrôler l'angle mort droit et sortir | Ce déroulé marche pour tous les giratoires.
T: En France, on tourne autour de l'îlot dans le sens [inverse] des aiguilles d'une montre, et on met le clignotant [droit] pour sortir. | même ; gauche | Comme on roule à droite, on entre toujours par la droite.
Q: Avant de sortir d'un giratoire, quel contrôle est indispensable ? | *Rétroviseur droit et angle mort droit ; Rétroviseur gauche seulement ; Aucun | Un cycliste ou un scooter peut se trouver à ta droite.
Q: Sur l'anneau, une voiture attend pour entrer sur ta droite. Que fais-tu ? | Tu t'arrêtes ; *Tu continues, prudent, tu es prioritaire ; Tu accélères | Tu es prioritaire. Garde une allure régulière et vérifie qu'elle ne démarre pas.` });

M({ id: 'vitesse', g: 'code', t: 'Vitesse et distances', ic: 'gauge', col: '#e2622a', th: 'La circulation routière · Le conducteur', cours: `
# 1. Les limites à connaître par cœur
|Route|Temps sec|Pluie|Permis probatoire|
|**Agglomération**|50|50|50|
|**Route à double sens sans séparateur**|80|80|80|
|**Route avec au moins 2 voies dans ton sens**|90|80|80|
|**Chaussées séparées par un terre-plein**|110|100|100|
|**Autoroute**|130|110|110|
- Visibilité inférieure à **50 mètres** (brouillard) : **50 km/h partout**, même sur autoroute.
- Certains départements ont remis à **90** une partie de leurs routes : le panneau te le dit.
- **Zone 30** : 30. **Zone de rencontre** : 20. **Aire piétonne** : au pas.
> La limite est un maximum par bonnes conditions, pas un objectif. À l'examen, on te demande une **allure adaptée**.

# 2. S'arrêter prend de la place
= Distance d'arrêt = distance de réaction + distance de freinage
- **Réaction** : environ **1 seconde**. En 1 seconde, tu parcours environ **3 mètres par tranche de 10 km/h**.
= Réaction ≈ (vitesse ÷ 10) × 3
= Arrêt sur sol sec ≈ (vitesse ÷ 10) × (vitesse ÷ 10)
- Sur sol **mouillé** : la distance de freinage est environ **doublée**. Pour l'arrêt, on retient **× 1,5**.
|Vitesse|Réaction|Arrêt sol sec|Arrêt sol mouillé|
|30 km/h|9 m|13 m|17 m|
|50 km/h|15 m|25 m|38 m|
|80 km/h|24 m|64 m|96 m|
|130 km/h|39 m|169 m|254 m|
- Ces calculs de tête donnent un bon ordre de grandeur à partir de 50 km/h.
! La vitesse au carré : quand la vitesse **double**, la distance de freinage est multipliée par **4**.

# 3. L'écart de 2 secondes
- Laisse au moins **2 secondes** avec le véhicule devant.
= Distance de sécurité ≈ (vitesse ÷ 10) × 6
- Astuce : quand la voiture de devant passe un poteau, compte « un crocodile, deux crocodiles ». Si tu passes avant la fin, tu es trop près.
- Sur autoroute : au moins **2 traits** de la ligne de rive.
- Par temps de pluie : compte **3 secondes ou plus**.

# 4. La vitesse et ton champ de vision
- À 40 km/h, tu vois large, environ 100°. À 130 km/h, ton champ utile tombe à environ 30° : tu ne vois plus les côtés.
- C'est l'**effet tunnel** : plus tu roules vite, moins tu vois l'enfant qui arrive sur le trottoir.
@go distances|Atelier freinage et distances
`, gloss: `
Temps de réaction : environ 1 seconde entre voir le danger et appuyer sur le frein.
Distance de freinage : distance parcourue entre l'appui sur le frein et l'arrêt.
Distance d'arrêt : réaction + freinage.
Distance de sécurité : écart de 2 secondes au moins avec le véhicule qui précède.
Effet tunnel : rétrécissement du champ de vision quand la vitesse augmente.
Allure adaptée : vitesse choisie selon la visibilité, la route et les autres, sans dépasser la limite.`, ex: `
Q: Il pleut et tu roules sur autoroute avec un permis de plus de trois ans. Quelle est ta limite ? | 130 km/h ; *110 km/h ; 100 km/h | Par temps de pluie, l'autoroute passe de 130 à 110.
Q: Tu as ton permis depuis six mois. Sur une autoroute limitée à 130, tu peux rouler au maximum à : | 130 km/h ; *110 km/h ; 100 km/h | Pendant le permis probatoire : 110 sur autoroute, 100 sur chaussées séparées, 80 ailleurs.
Q: Le brouillard réduit la visibilité à 40 mètres sur autoroute. Limite ? | 80 km/h ; 90 km/h ; *50 km/h | En dessous de 50 mètres de visibilité, c'est 50 km/h sur toutes les routes.
N: Tu roules à 60 km/h. Quelle distance de réaction parcours-tu, avec la méthode (vitesse ÷ 10) × 3 ? | 18 | m | 60 ÷ 10 = 6, puis 6 × 3 = 18 mètres.
N: Tu roules à 90 km/h sur sol sec. Quelle est ta distance d'arrêt approximative ? | 81 | m | 90 ÷ 10 = 9, puis 9 × 9 = 81 mètres.
N: Tu roules à 50 km/h. Quelle distance de sécurité laisses-tu, avec la méthode (vitesse ÷ 10) × 6 ? | 30 | m | 50 ÷ 10 = 5, puis 5 × 6 = 30 mètres, soit environ 2 secondes.
Q: Tu passes de 50 à 100 km/h. Ta distance de freinage est multipliée par : | 2 ; 3 ; *4 | Elle dépend du carré de la vitesse : 2 × 2 = 4.
Q: Sur route mouillée, ta distance de freinage : | Reste la même ; *Est environ doublée ; Augmente d'un mètre | Les pneus accrochent moins. Allonge l'écart et ralentis.
V: Entrer en agglomération impose 50 km/h même s'il n'y a pas de panneau 50. | 1 | Le panneau d'entrée d'agglomération suffit.
V: À 130 km/h, on voit mieux sur les côtés qu'à 50 km/h. | 0 | C'est l'inverse : le champ de vision utile rétrécit avec la vitesse.
C: Classe ces routes selon leur limite par temps sec, permis de plus de trois ans. | 80 km/h ; 110 km/h ; 130 km/h | Route de campagne à double sens > 1 ; Voie express avec terre-plein > 2 ; Autoroute > 3 | Sauf panneau qui indique autre chose.
T: La distance d'arrêt, c'est la distance de [réaction] plus la distance de [freinage]. | sécurité ; visibilité | Pendant la réaction, la voiture roule encore à pleine vitesse.
Q: Un excès de vitesse de 50 km/h ou plus est, depuis le 29 décembre 2025 : | Une contravention de 135 euros ; *Un délit ; Un simple avertissement | C'est un délit dès la première fois, avec 6 points en moins.
Q: L'écart minimum conseillé avec la voiture qui précède est de : | 1 seconde ; *2 secondes ; 5 mètres | Le compter en secondes marche à toutes les vitesses.` });

M({ id: 'depasser', g: 'code', t: 'Croiser, dépasser, se placer', ic: 'car', col: '#7a4fc9', th: 'La circulation routière', cours: `
# 1. Ta place sur la route
- Tu roules près du **bord droit**, à environ 50 cm à 1 m des obstacles.
- Le long de voitures garées, laisse **1 mètre** : une portière peut s'ouvrir.
- Sur plusieurs voies, la voie de droite est la voie normale. Les autres servent à dépasser ou à te présélectionner.

# 2. Croiser
- Chacun serre à droite et ralentit si c'est étroit.
- L'obstacle est de **ton côté** ? C'est **toi** qui cèdes.
@pan B15,C18
- La nuit, tu repasses en **feux de croisement** avant d'éblouir.

# 3. Dépasser : les 4 questions
- **Ai-je le droit ?** Pas de ligne continue, pas de panneau, pas de sommet de côte ni de virage sans visibilité, pas de passage piéton masqué.
- **Est-ce utile ?** Il faut au moins **20 km/h d'écart** de vitesse.
- **Ai-je la place ?** À 80 km/h, il faut environ **500 mètres** libres devant.
- **Personne ne me dépasse ?** Rétroviseurs, angle mort.
> Si tu hésites à une seule question, tu ne dépasses pas. Rester derrière n'est jamais une faute.

# 4. Le déroulé
- Rétroviseurs, clignotant gauche, angle mort, déboîtement sans à-coup.
- Accélère franchement, sans dépasser la limite.
- Rabats-toi quand tu vois le véhicule **en entier dans le rétroviseur intérieur**, avec le clignotant droit.

# 5. Espace à laisser
|Tu dépasses…|En agglomération|Hors agglomération|
|Piéton, cycliste, trottinette, cavalier|**1 m**|**1,50 m**|
- Si tu n'as pas la place, tu restes derrière.

# 6. Quand on te dépasse
- Serre à droite, **n'accélère jamais** : c'est interdit et ça coûte 2 points.

# 7. Dépasser par la droite
- Interdit, sauf si le véhicule tourne à gauche, ou en files ininterrompues dans les bouchons.
`, gloss: `
Déboîter : changer de voie vers la gauche pour dépasser.
Se rabattre : revenir sur la voie de droite après un dépassement.
Angle mort : zone autour de la voiture que les rétroviseurs ne montrent pas.
Présélection : se placer sur la bonne voie avant de tourner.
Chevauchement : rouler avec deux roues de l'autre côté de la ligne.`, ex: `
Q: Tu dépasses un cycliste hors agglomération. Quel espace minimum laisses-tu sur le côté ? | 1 mètre ; *1,50 mètre ; 50 centimètres | 1 mètre en agglomération, 1,50 mètre en dehors.
Q: Une voiture te dépasse. Que fais-tu ? | Tu accélères ; *Tu gardes ton allure et tu serres à droite ; Tu te décales à gauche | Accélérer quand on est dépassé est interdit et coûte 2 points.
Q: Une voiture est mal garée de ton côté et une autre arrive en face. Qui passe ? | Toi ; *La voiture d'en face ; La plus rapide | L'obstacle est de ton côté, c'est toi qui cèdes.
Q: Quand te rabats-tu après un dépassement ? | Dès que ton pare-chocs est devant ; *Quand tu vois le véhicule en entier dans le rétroviseur intérieur ; Après 30 secondes | C'est le repère simple pour ne pas lui couper la route.
Q: En sommet de côte, sans visibilité, sur une route à double sens. Peux-tu dépasser une voiture ? | *Non ; Oui, en klaxonnant ; Oui, si elle est lente | Tu ne vois pas ce qui arrive en face.
Q: Tu suis un tracteur à 25 km/h, avec une ligne de dissuasion et une bonne visibilité. Peux-tu dépasser ? | *Oui ; Non, jamais ; Oui, par la droite | La ligne de dissuasion autorise le dépassement d'un véhicule très lent.
O: Remets le dépassement dans l'ordre. | Vérifier que c'est permis et utile ; Contrôler les rétroviseurs ; Mettre le clignotant gauche ; Contrôler l'angle mort gauche ; Déboîter et accélérer ; Mettre le clignotant droit et se rabattre | Contrôler, avertir, contrôler encore, agir.
V: À 80 km/h, un dépassement sur route demande environ 500 mètres libres devant toi. | 1 | Il faut compter ta distance et celle du véhicule qui peut arriver en face.
V: On peut toujours dépasser par la droite si la voie est libre. | 0 | Seulement si le véhicule tourne à gauche, ou en files ininterrompues.
Q: En longeant des voitures garées, tu laisses environ : | 20 centimètres ; *1 mètre ; 3 mètres | Une portière ouverte prend presque un mètre.
Q@B3: Après ce panneau, quel véhicule peux-tu quand même dépasser ? | Une voiture ; Un camion ; *Un vélo ou une moto sans side-car | L'interdiction ne vise que les véhicules à moteur à plus de deux roues.
C: Peux-tu dépasser une voiture ici ? | Oui ; Non | Ligne discontinue et vue dégagée > 1 ; Virage sans visibilité > 2 ; Ligne continue > 2 ; Passage à niveau sans barrière > 2 ; Voie express à deux voies > 1 | Dès qu'il manque la visibilité ou l'autorisation, c'est non.` });

M({ id: 'garer', g: 'code', t: 'Arrêt et stationnement', ic: 'park', col: '#1d5fb4', th: 'La circulation routière', cours: `
# 1. Arrêt ou stationnement ?
- **Arrêt** : court, pour laisser monter quelqu'un ou charger. Le conducteur reste **au volant ou à proximité** pour pouvoir partir.
- **Stationnement** : tout le reste, moteur arrêté ou non.

# 2. Où te garer
- En **agglomération**, rue à double sens : à **droite**, dans le sens de la marche.
- En **sens unique** : des deux côtés si la largeur le permet.
- **Hors agglomération** : de préférence sur l'**accotement**, en dehors de la chaussée.

# 3. Où c'est interdit
|Endroit|Type|
|Trottoir, passage piéton et **5 m avant**|très gênant|
|Piste ou bande cyclable, voie de bus|très gênant|
|Place handicapée sans carte|très gênant|
|Devant une bouche d'incendie|très gênant|
|Double file, devant un garage|gênant|
|Virage, sommet de côte, près d'une intersection|**dangereux** : 3 points|
! Très gênant : **135 euros**, et la fourrière est possible.
- Plus de **7 jours** au même endroit : stationnement **abusif**.

# 4. Les couleurs et les zones
- Zone **bleue** : gratuit, avec un **disque** réglé à l'heure d'arrivée.
- Traits **blancs** : stationnement permis, parfois payant.
- Traits **jaunes** : livraisons, ou interdiction.

# 5. Quitter la voiture
- Point mort ou P, **frein à main**, contact coupé.
- Rétroviseur extérieur et angle mort **avant d'ouvrir la portière**. Astuce : ouvre avec la main la plus éloignée, ton corps se tourne tout seul vers l'arrière.
- En pente **descendante** : roues tournées vers le trottoir et marche arrière engagée. En **montée** avec trottoir : roues vers la chaussée et 1re engagée.
@go manoeuvres|Atelier manœuvres
`, gloss: `
Arrêt : immobilisation brève, conducteur au volant ou tout près.
Stationnement abusif : plus de 7 jours au même endroit.
Stationnement dangereux : virage, sommet de côte, intersection : 3 points en moins.
Créneau : se garer entre deux voitures, le long du trottoir.
Bataille : se garer perpendiculairement au trottoir.
Épi : se garer en biais.`, ex: `
Q: Tu te gares deux minutes, tu quittes ta voiture pour acheter du pain. C'est : | Un arrêt ; *Un stationnement ; Ni l'un ni l'autre | Tu n'es plus à proximité pour la déplacer : c'est un stationnement, même court.
Q: Peux-tu te garer sur un trottoir si tu laisses un passage aux piétons ? | Oui ; *Non ; Oui, la nuit | C'est très gênant et puni de 135 euros, sauf emplacement marqué.
Q: Avant un passage piéton, dans ton sens de circulation, tu ne te gares pas à moins de : | 1 mètre ; *5 mètres ; 10 mètres | Une voiture garée juste avant masque les piétons, surtout les enfants.
Q: Dans une rue à sens unique assez large, tu peux te garer : | Seulement à droite ; *À droite ou à gauche ; Seulement à gauche | Personne ne roule en sens inverse, donc les deux côtés sont possibles.
Q: Tu te gares en descente, le long d'un trottoir. Comment places-tu tes roues ? | Droites ; *Braquées vers le trottoir ; Braquées vers la chaussée | Si la voiture bouge, le trottoir la retient.
V: Avant d'ouvrir ta portière, tu dois vérifier qu'aucun cycliste n'arrive. | 1 | C'est l'emportiérage, un accident grave et fréquent en ville.
V: En zone bleue, le disque sert à payer le stationnement. | 0 | C'est gratuit : le disque indique seulement ton heure d'arrivée.
C: Classe ces stationnements. | Autorisé ; Interdit | Traits blancs en ville > 1 ; Piste cyclable > 2 ; Place handicapée sans carte > 2 ; Accotement large hors agglomération > 1 ; Sommet de côte > 2 | Si tu gênes ou si on ne te voit pas, c'est interdit.
Q: Se garer dans un virage hors agglomération, c'est : | Gênant, sans point ; *Dangereux, 3 points en moins ; Autorisé avec les feux de détresse | Les feux de détresse n'autorisent jamais un mauvais stationnement.
O: Remets dans l'ordre pour quitter la voiture. | Immobiliser la voiture ; Serrer le frein à main ; Couper le contact ; Contrôler le rétroviseur et l'angle mort ; Ouvrir la portière doucement | Toujours immobiliser avant de couper.
Q: Une voiture reste au même endroit plus de 7 jours. Le stationnement est : | Gênant ; *Abusif ; Dangereux | Au-delà de 7 jours, elle peut partir en fourrière.` });
