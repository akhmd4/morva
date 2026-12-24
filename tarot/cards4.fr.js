
var CARDS_VERSION = 'tarot-rws-fa-1';

var MAJOR = [
  ['', 'The Fool', 'nouveau départ, confiance, légèreté', 'imprudence, hésitation au départ, saut sans plan'],
  ['', 'The Magician', 'volonté, habileté, outils en main', 'dispersion, mauvais usage de ses moyens'],
  ['', 'The High Priestess', 'intuition, silence, savoir intérieur', 'voix intérieure ignorée, secret caché'],
  ['', 'The Empress', 'fécondité, amour, abondance', 'dépendance, panne créative'],
  ['', 'The Emperor', 'structure, ordre, responsabilité', 'dureté, excès de contrôle'],
  ['', 'The Hierophant', 'tradition, enseignement, guide', 'rupture des règles, habitudes remises en question'],
  ['', 'The Lovers', 'lien, choix du cœur, harmonie', 'désaccord, choix partagé'],
  ['', 'The Chariot', 'avancée, volonté, maîtrise', 'absence de direction, lutte intérieure'],
  ['', 'Strength', 'courage doux, patience, maîtrise bienveillante', 'doute de soi, fatigue'],
  ['', 'The Hermit', 'retrait, réflexion, lampe intérieure', 'isolement, trop de distance'],
  ['', 'Wheel of Fortune', 'tournant, occasion, changement', 'résistance au changement, cycle répété'],
  ['', 'Justice', 'équité, clarté, conséquence', 'déséquilibre, jugement hâtif'],
  ['', 'The Hanged Man', 'pause, autre regard, lâcher-prise', 'surplace, sacrifice inutile'],
  ['', 'Death', 'fin d’une étape, métamorphose, place faite au neuf', 'attachement au passé, changement retardé'],
  ['', 'Temperance', 'mesure, alliance, patience', 'excès, désaccord'],
  ['', 'The Devil', 'attachement, tentation, schéma répété', 'libération, habitude reconnue'],
  ['', 'The Tower', 'secousse soudaine, chute de l’ancien, éveil', 'crise évitée, changement intérieur'],
  ['', 'The Star', 'espoir, guérison, inspiration', 'découragement, espoir oublié'],
  ['', 'The Moon', 'incertitude, rêve, inconscient', 'éclaircissement, libération de la peur'],
  ['', 'The Sun', 'joie, clarté, vitalité', 'joie tardive, excès d’optimisme'],
  ['', 'Judgement', 'éveil, appel, bilan', 'sévérité envers soi, doute face à l’appel'],
  ['', 'The World', 'accomplissement, unité, arrivée', 'travail inachevé, cycle à fermer']
];

var SUITS = [
  ['', 'Wands', 'Feu : élan, travail, passion'],
  ['', 'Cups', 'Eau : sentiment, relation, cœur'],
  ['', 'Swords', 'Air : pensée, parole, décision'],
  ['', 'Pentacles', 'Terre : travail, argent, corps, matière']
];
var RANKS = 'Ace Two Three Four Five Six Seven Eight Nine Ten Page Knight Queen King'.split(' ').map(function (x) { return ['', x]; });


var MINOR_KW = [
  [ 
    ['étincelle nouvelle, inspiration, début d’un projet', 'retard, manque d’élan'],
    ['projet, vision lointaine, choix d’une voie', 'peur de l’inconnu, plan flou'],
    ['expansion, perspective, attente des résultats', 'croissance freinée, impatience'],
    ['fête, foyer, stabilité heureuse', 'agitation au foyer, transition'],
    ['compétition, lutte, friction', 'conflit évité, réconciliation'],
    ['victoire, reconnaissance, confiance', 'orgueil, doute de sa valeur'],
    ['tenir bon, défendre sa place', 'fatigue, renoncement'],
    ['vitesse, message, mouvement rapide', 'précipitation, nouvelle retardée'],
    ['persévérance, limite, dernier effort', 'épuisement, méfiance'],
    ['lourde charge, beaucoup de responsabilités', 'charge allégée, délégation'],
    ['curiosité, découverte, nouvelle fraîche', 'impatience, idée inachevée'],
    ['aventure, passion, action', 'excès, instabilité'],
    ['confiance en soi, chaleur, charme', 'jalousie, manque d’estime de soi'],
    ['leadership, vision, esprit d’entreprise', 'autoritarisme, attentes excessives']
  ],
  [ 
    ['naissance d’un sentiment, cœur ouvert, bonté', 'sentiment refoulé, vide'],
    ['lien réciproque, empathie', 'désaccord, distance'],
    ['amitié, fête, solidarité', 'excès, éloignement du groupe'],
    ['lassitude, regard intérieur, occasion ignorée', 'nouvelle ouverture, attention retrouvée'],
    ['chagrin, perte, regard sur ce qui est parti', 'acceptation, voir ce qui reste'],
    ['souvenir, enfance, tendresse simple', 'prise au passé, aller de l’avant'],
    ['imagination, choix multiples, rêve', 'choix plus clair, réalisme'],
    ['laisser derrière soi, quête de sens', 'peur de partir, rester sans raison'],
    ['satisfaction, vœu exaucé', 'satisfaction de surface, insatisfaction'],
    ['paix familiale, harmonie durable', 'valeurs divergentes, tension au foyer'],
    ['message du cœur, intuition, rêverie', 'immaturité affective, susceptibilité'],
    ['proposition, romance, suivre son cœur', 'rêves sans fondement, humeur changeante'],
    ['empathie, soin, intuition', 'se noyer dans les émotions d’autrui'],
    ['équilibre affectif, calme, sagesse', 'sentiments cachés, contrôle froid']
  ],
  [ 
    ['esprit clair, vérité, idée nouvelle', 'esprit confus, malentendu'],
    ['impasse, décision difficile, trêve', 'sortie de l’impasse, vérité révélée'],
    ['cœur brisé, chagrin, paroles blessantes', 'guérison, pardon'],
    ['repos, récupération, pause', 'agitation, retour au travail'],
    ['conflit, victoire coûteuse', 'réconciliation, regret'],
    ['transition, s’éloigner des remous', 'transition inachevée, bagage lourd'],
    ['ruse, stratégie, dissimulation', 'franchise, mise au jour'],
    ['sentiment d’enfermement, esprit prisonnier', 'libération, issue en vue'],
    ['inquiétude, insomnie, peur mentale', 'inquiétude apaisée, demander de l’aide'],
    ['fin amère, le point le plus bas', 'se relever, rétablissement progressif'],
    ['esprit curieux, questions, vigilance', 'bavardage, jugement hâtif'],
    ['action rapide, franc-parler, hâte', 'imprudence, brusquerie'],
    ['lucidité, saine limite, indépendance', 'froideur, langue acérée'],
    ['jugement clair, sagesse, vérité', 'dureté, abus de pouvoir']
  ],
  [ 
    ['chance matérielle, début sûr, semailles', 'chance manquée, plan fragile'],
    ['équilibre des tâches, souplesse, priorités', 'surcharge, désordre'],
    ['coopération, savoir-faire, travail d’équipe', 'équipe désaccordée, travail bâclé'],
    ['conserver, sécurité, prudence', 'avarice, attachement excessif'],
    ['manque, épreuve, solitude dans la difficulté', 'amélioration, aide trouvée'],
    ['donner et recevoir, générosité, équilibre', 'dette, inégalité'],
    ['patience, investissement à long terme, bilan', 'impatience, effort sans retour'],
    ['travail soigné, apprentissage, assiduité', 'perfectionnisme, monotonie'],
    ['indépendance, aisance, fruit de son travail', 'dépendance, surmenage'],
    ['héritage, stabilité familiale, richesse durable', 'finances instables, différend familial'],
    ['apprentissage, nouveau projet, occasion de se former', 'retard, manque d’organisation'],
    ['persévérance, routine, fiabilité', 'lenteur, monotonie'],
    ['soin concret, bien-être, foyer', 'négligence de soi, soucis d’argent'],
    ['sécurité, abondance, bonne gestion', 'matérialisme, rigueur excessive avec l’argent']
  ]
];


function cards_() { var o = cards0_(), N = ["Le Mat","Le Bateleur","La Papesse","L’Impératrice","L’Empereur","Le Pape","Les Amoureux","Le Chariot","La Force","L’Ermite","La Roue de Fortune","La Justice","Le Pendu","La Mort","La Tempérance","Le Diable","La Tour","L’Étoile","La Lune","Le Soleil","Le Jugement","Le Monde","As de Bâtons","Deux de Bâtons","Trois de Bâtons","Quatre de Bâtons","Cinq de Bâtons","Six de Bâtons","Sept de Bâtons","Huit de Bâtons","Neuf de Bâtons","Dix de Bâtons","Valet de Bâtons","Cavalier de Bâtons","Reine de Bâtons","Roi de Bâtons","As de Coupes","Deux de Coupes","Trois de Coupes","Quatre de Coupes","Cinq de Coupes","Six de Coupes","Sept de Coupes","Huit de Coupes","Neuf de Coupes","Dix de Coupes","Valet de Coupes","Cavalier de Coupes","Reine de Coupes","Roi de Coupes","As d’Épées","Deux d’Épées","Trois d’Épées","Quatre d’Épées","Cinq d’Épées","Six d’Épées","Sept d’Épées","Huit d’Épées","Neuf d’Épées","Dix d’Épées","Valet d’Épées","Cavalier d’Épées","Reine d’Épées","Roi d’Épées","As de Deniers","Deux de Deniers","Trois de Deniers","Quatre de Deniers","Cinq de Deniers","Six de Deniers","Sept de Deniers","Huit de Deniers","Neuf de Deniers","Dix de Deniers","Valet de Deniers","Cavalier de Deniers","Reine de Deniers","Roi de Deniers"], S = ["Bâtons","Coupes","Épées","Deniers"]; o.forEach(function (c, i) { c.fa = N[i]; if (c.suit) c.suit = S[Math.floor((i - 22) / 14)]; }); return o; }
function cards0_() {
  var out = [];
  MAJOR.forEach(function (m, i) { out.push({ id: i, fa: m[0], en: m[1], arcana: 'major', up: m[2], rev: m[3] }); });
  SUITS.forEach(function (s, si) {
    RANKS.forEach(function (r, ri) {
      var kw = MINOR_KW[si][ri];
      out.push({ id: 22 + si * 14 + ri, fa: r[0] + ' ' + s[0], en: r[1] + ' of ' + s[1], arcana: 'minor', suit: s[0], suitTheme: s[2], up: kw[0], rev: kw[1] });
    });
  });
  return out;
}


var DECKS = {
  tarot: { fa: 'Tarot complet', n: 78, ids: function () { var a = []; for (var i = 0; i < 78; i++) a.push(i); return a; } },
  major: { fa: 'Arcanes majeurs', n: 22, ids: function () { var a = []; for (var i = 0; i < 22; i++) a.push(i); return a; } },
  minor: { fa: 'Arcanes mineurs', n: 56, ids: function () { var a = []; for (var i = 22; i < 78; i++) a.push(i); return a; } }
};

var SPREADS = {
  one: { fa: 'Une carte', k: 1, pos: ['Message du jour'] },
  three: { fa: 'Trois cartes', k: 3, pos: ['Contexte', 'Maintenant', 'Prochain pas'] },
  cross: { fa: 'Croix', k: 4, about: 'Où en est mon travail, ma relation ou mon projet, et que faire ?',
    pos: ['Le sujet', 'À éviter', 'À faire', 'Où cela mène'],
    mean: ['le sujet lui-même', 'ce qui n’est pas sage maintenant (pas forcément mauvais)', 'ce qu’il faut faire (pas forcément facile)', 'où cela mène pour l’instant'],
    flow: 'Le conseil principal est dans la différence entre les cartes 2 et 3.' },
  love: { fa: 'Oracle d’amour', k: 4, about: 'Comment l’autre est-il envers moi, et que faire pour la relation ?',
    pos: ['La relation', 'En moi', 'L’autre envers moi', 'Conseil'],
    mean: ['ce qui se joue maintenant dans la relation', 'la force intérieure de la personne qui demande, peut-être inconsciente', 'le lien de l’autre avec la personne qui demande, pas toute son attitude', 'le prochain pas ; le conseil ne s’adresse qu’à la personne qui demande'],
    flow: 'Lis dans l’ordre de 1 à 4 ; ne sous-estime pas la carte 2.' },
  decision: { fa: 'Le jeu de la décision', k: 7, about: 'Que se passe-t-il si je prends le chemin A, et le chemin B ? Avant de tirer, nomme les deux chemins dans ton cœur.',
    pos: ['Chemin A : suite', 'Chemin B : suite', 'Chemin A : début', 'Chemin B : début', 'Chemin A : fin', 'Chemin B : fin', 'Contexte de la décision'],
    mean: ['étape du milieu, chemin A', 'étape du milieu, chemin B', 'premier pas, chemin A', 'premier pas, chemin B', 'aboutissement du chemin A (le plus important)', 'aboutissement du chemin B (le plus important)', 'le contexte de la question et la difficulté de la décision'],
    flow: 'Commence par la carte 7 ; puis chemin A 3, 1, 5 et chemin B 4, 2, 6 dans l’ordre du temps. Ne décide pas à la place de la personne ; éclaire les deux chemins et leurs conséquences.' },
  step: { fa: 'Le prochain pas', k: 4, about: 'Quel est mon prochain pas ? Seulement le plus proche, pas tout le chemin.',
    pos: ['Où je suis', 'Sans importance', 'Seul cela compte', 'Où mène ce pas'],
    mean: ['la situation de départ', 'ni à craindre ni à espérer ; l’énergie se perd dans cette direction', 'la carte la plus importante ; ce qu’il faut garder à l’esprit durant toute cette période', 'la prochaine étape, pas le résultat final'],
    flow: 'Ne dis que le prochain pas ; il vaut en général 14 jours au plus.' }
};
