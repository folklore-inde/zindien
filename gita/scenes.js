// Les 19 tableaux du jeu (0 = ouverture). Coordonnées de 0 à 1 dans la peinture, depuis le coin haut gauche.
// mot = grand mot sanskrit peint dans le décor ; zm = profondeur du mot (0 loin, 1 près) ; pm = [x, y, largeur].
// g.t = geste : tenir | haut | tourner | frotter | calme | poser | points | soleil | retourner | essuyer | arc
window.SCN = [
{f:'hero', mot:'गीता', iast:'gītā', sens:['le chant','the song'], zm:.12, pm:[.5,.17,.62]},
{mot:'विषाद', iast:'viṣāda', sens:['le chagrin','grief'], zm:.2, pm:[.6,.2,.72], g:{t:'tenir',p:[.47,.17],h:['Pose le doigt sur son front, et reste avec lui.','Put your finger on his brow, and stay with him.'],fx:'coeur'}},
{mot:'आत्मा', iast:'ātmā', sens:['le Soi','the Self'], zm:.16, pm:[.6,.17,.72], g:{t:'haut',p:[.44,.25],h:['Glisse vers le haut pour t’approcher de lui.','Slide up to come closer to him.'],fx:'zoom'}},
{mot:'कर्म', iast:'karma', sens:['l’acte','the act'], zm:.26, pm:[.55,.17,.6], g:{t:'tourner',p:[.565,.63],r:.215,h:['Fais tourner le tour du potier, en rond.','Turn the potter’s wheel, round and round.']}},
{mot:'अवतार', iast:'avatāra', sens:['la descente','the descent'], zm:.12, pm:[.5,.28,.78], g:{t:'haut',p:[.3,.15],h:['Glisse vers le haut : fais lever le Soleil.','Slide up: make the Sun rise.'],fx:'aube'}},
{mot:'संन्यास', iast:'saṁnyāsa', sens:['le renoncement','renunciation'], zm:.2, pm:[.5,.2,.8], g:{t:'frotter',eau:.62,h:['Trouble l’eau. Regarde la feuille.','Stir the water. Watch the leaf.']}},
{mot:'ध्यान', iast:'dhyāna', sens:['la méditation','meditation'], zm:.34, pm:[.5,.16,.62], g:{t:'calme',p:[.49,.735],h:['Enlève tes mains. Ne touche plus à rien.','Take your hands away. Touch nothing.']}},
{mot:'रस', iast:'rasa', sens:['la saveur','the taste'], zm:.1, pm:[.42,.22,.5], g:{t:'frotter',eau:.35,lune:1,h:['Promène la lune sur l’eau.','Lead the moon across the water.']}},
{mot:'स्मरण', iast:'smaraṇa', sens:['le souvenir','remembrance'], zm:.08, pm:[.5,.2,.74], g:{t:'poser',n:5,y:.42,h:['Pose cinq lampes sur le fleuve.','Set five lamps on the river.']}},
{mot:'भक्त्या', iast:'bhaktyā', sens:['avec amour','with love'], zm:.27, pm:[.55,.16,.7], g:{t:'points',h:['Offre les quatre choses, une par une.','Offer the four things, one by one.'],pts:[[.48,.43,'la feuille','the leaf'],[.4,.635,'la fleur','the flower'],[.44,.54,'le fruit','the fruit'],[.65,.57,'l’eau','the water']]}},
{mot:'विभूति', iast:'vibhūti', sens:['la splendeur','splendour'], zm:.07, pm:[.55,.2,.72], g:{t:'points',h:['Trouve-le partout où ça brille.','Find him wherever it shines.'],pts:[[.24,.1,'l’Himalaya','the Himalaya'],[.38,.4,'le Gange','the Ganges'],[.82,.33,'l’ashvattha','the ashvattha'],[.74,.75,'le lion','the lion'],[.86,.22,'le Soleil','the Sun']]}},
{mot:'काल', iast:'kāla', sens:['le Temps','Time'], zm:.36, pm:[.5,.09,.5], g:{t:'tenir',p:[.5,.24],lent:1,h:['Tes yeux ne suffiront pas. Garde le doigt appuyé.','Your eyes are not enough. Press and hold.'],fx:'oeil'}},
{mot:'भक्ति', iast:'bhakti', sens:['l’amour offert','loving devotion'], zm:.33, pm:[.66,.2,.62], g:{t:'points',nuit:.9,h:['Il fait noir. Rallume les lampes.','It is dark. Light the lamps again.'],pts:[[.38,.585,'',''],[.58,.535,'',''],[.755,.28,'',''],[.83,.435,'','']]}},
{mot:'क्षेत्र', iast:'kṣetra', sens:['le champ','the field'], zm:.06, pm:[.5,.18,.66], g:{t:'soleil',p:[.75,.36],h:['Glisse à droite, puis à gauche : les jours passent, lui regarde.','Slide right, then left: days go by, he watches.']}},
{mot:'गुण', iast:'guṇa', sens:['le brin','the strand'], zm:.2, pm:[.72,.5,.5], g:{t:'points',brins:1,h:['Touche les trois fils. Lequel te tient ?','Touch the three threads. Which one holds you?'],pts:[[.35,.2,'sattva, la clarté','sattva, clarity'],[.45,.11,'rajas, l’élan','rajas, drive'],[.56,.17,'tamas, la lourdeur','tamas, heaviness']]}},
{mot:'अश्वत्थ', iast:'aśvattha', sens:['l’arbre du monde','the world tree'], zm:.13, pm:[.5,.15,.84], g:{t:'retourner',h:['Tu vois l’arbre à l’envers. Fais tourner le monde.','You see the tree the wrong way up. Turn the world.']}},
{mot:'द्वार', iast:'dvāra', sens:['la porte','the gate'], zm:.08, pm:[.55,.12,.6], g:{t:'points',portes:1,h:['Ferme les trois portes.','Close the three gates.'],pts:[[.28,.43,'le désir','desire'],[.57,.42,'la colère','anger'],[.87,.45,'l’avidité','greed']]}},
{mot:'श्रद्धा', iast:'śraddhā', sens:['la foi, la confiance','faith, trust'], zm:.16, pm:[.5,.17,.68], g:{t:'essuyer',h:['Un repas sans soin est terne. Frotte pour y mettre du cœur.','A careless meal is dull. Rub to put your heart in it.']}},
{mot:'शरणम्', iast:'śaraṇam', sens:['le refuge','refuge'], zm:.1, pm:[.56,.13,.76], g:{t:'tenir',p:[.36,.3],h:['Tiens-toi droit avec lui. Garde le doigt appuyé.','Stand tall with him. Press and hold.'],fx:'leve'}}
];
