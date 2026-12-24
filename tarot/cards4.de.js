
var CARDS_VERSION = 'tarot-rws-fa-1';

var MAJOR = [
  ['', 'The Fool', 'Neubeginn, Vertrauen, Leichtigkeit', 'Leichtsinn, Zögern am Anfang, Sprung ohne Plan'],
  ['', 'The Magician', 'Wille, Geschick, Werkzeug zur Hand', 'Zerstreuung, falsch genutzte Kraft'],
  ['', 'The High Priestess', 'Intuition, Stille, inneres Wissen', 'überhörte innere Stimme, verborgenes Geheimnis'],
  ['', 'The Empress', 'Fruchtbarkeit, Liebe, Fülle', 'Abhängigkeit, schöpferischer Stillstand'],
  ['', 'The Emperor', 'Struktur, Ordnung, Verantwortung', 'Härte, zu viel Kontrolle'],
  ['', 'The Hierophant', 'Tradition, Lehre, Wegweiser', 'Regelbruch, Hinterfragen von Gewohnheiten'],
  ['', 'The Lovers', 'Bindung, Herzenswahl, Harmonie', 'Missklang, zwiespältige Wahl'],
  ['', 'The Chariot', 'Vorankommen, Wille, Beherrschung', 'Richtungslosigkeit, innerer Kampf'],
  ['', 'Strength', 'sanfter Mut, Geduld, gütige Beherrschung', 'Selbstzweifel, Müdigkeit'],
  ['', 'The Hermit', 'Rückzug, Besinnung, inneres Licht', 'Isolation, zu viel Abstand'],
  ['', 'Wheel of Fortune', 'Wendung, Chance, Wandel', 'Widerstand gegen Wandel, Wiederholung'],
  ['', 'Justice', 'Fairness, Klarheit, Folge', 'Ungleichgewicht, vorschnelles Urteil'],
  ['', 'The Hanged Man', 'Innehalten, anderer Blickwinkel, Loslassen', 'Stillstand, vergebliches Opfer'],
  ['', 'Death', 'Ende einer Zeit, Wandlung, Raum schaffen', 'Festhalten am Alten, verschobener Wandel'],
  ['', 'Temperance', 'Maß, Verbindung, Geduld', 'Übermaß, Unstimmigkeit'],
  ['', 'The Devil', 'Abhängigkeit, Versuchung, wiederkehrendes Muster', 'Befreiung, erkannte Gewohnheit'],
  ['', 'The Tower', 'plötzliche Erschütterung, Altes fällt, Erwachen', 'vermiedene Krise, innerer Wandel'],
  ['', 'The Star', 'Hoffnung, Heilung, Inspiration', 'Mutlosigkeit, vergessene Hoffnung'],
  ['', 'The Moon', 'Ungewissheit, Traum, Unbewusstes', 'Klärung, Befreiung von Angst'],
  ['', 'The Sun', 'Freude, Klarheit, Lebendigkeit', 'späte Freude, zu viel Optimismus'],
  ['', 'Judgement', 'Erwachen, Ruf, Rückschau', 'strenges Selbsturteil, Zweifel am Ruf'],
  ['', 'The World', 'Vollendung, Ganzheit, Ankommen', 'Unvollendetes, ein Kreis, der sich schließen will']
];

var SUITS = [
  ['', 'Wands', 'Feuer: Antrieb, Arbeit, Begeisterung'],
  ['', 'Cups', 'Wasser: Gefühl, Beziehung, Herz'],
  ['', 'Swords', 'Luft: Denken, Sprache, Entscheidung'],
  ['', 'Pentacles', 'Erde: Arbeit, Geld, Körper, Materie']
];
var RANKS = 'Ace Two Three Four Five Six Seven Eight Nine Ten Page Knight Queen King'.split(' ').map(function (x) { return ['', x]; });


var MINOR_KW = [
  [ 
    ['neuer Funke, Inspiration, Arbeitsbeginn', 'Verzögerung, wenig Antrieb'],
    ['Planung, Weitblick, Wahl des Weges', 'Angst vor dem Unbekannten, unklarer Plan'],
    ['Ausweitung, Aussicht, Warten auf Ergebnisse', 'gehemmtes Wachstum, Ungeduld'],
    ['Feier, Zuhause, frohe Beständigkeit', 'Unruhe zu Hause, Übergang'],
    ['Wettstreit, Gerangel, Reibung', 'Streit vermeiden, Versöhnung'],
    ['Sieg, Anerkennung, Zuversicht', 'Stolz, Zweifel am eigenen Wert'],
    ['Standhalten, die eigene Stellung verteidigen', 'Ermüdung, Nachgeben'],
    ['Tempo, Nachricht, rasche Bewegung', 'Hast, verspätete Nachricht'],
    ['Ausdauer, Grenze, letzte Anstrengung', 'Erschöpfung, Misstrauen'],
    ['schwere Last, viel Verantwortung', 'Last abwerfen, abgeben'],
    ['Neugier, Entdeckung, Neuigkeit', 'Ungeduld, halbfertige Idee'],
    ['Abenteuer, Leidenschaft, Tatkraft', 'Übereifer, Unbeständigkeit'],
    ['Selbstvertrauen, Wärme, Ausstrahlung', 'Eifersucht, Selbstzweifel'],
    ['Führung, Weitblick, Unternehmergeist', 'Herrschsucht, überzogene Erwartung']
  ],
  [ 
    ['Beginn eines Gefühls, offenes Herz, Güte', 'unterdrücktes Gefühl, Leere'],
    ['gegenseitige Bindung, Einfühlung', 'Missklang, Abstand'],
    ['Freundschaft, Feier, Zusammenhalt', 'Übermaß, Rückzug von anderen'],
    ['Überdruss, Blick nach innen, übersehene Chance', 'neue Bereitschaft, neue Aufmerksamkeit'],
    ['Trauer, Verlust, Blick auf das Vergangene', 'Annehmen, sehen, was geblieben ist'],
    ['Erinnerung, Kindheit, schlichte Zuneigung', 'im Gestern festhängen, nach vorn gehen'],
    ['Fantasie, viele Möglichkeiten, Traum', 'klarere Wahl, Wirklichkeitssinn'],
    ['Zurücklassen, Suche nach tieferem Sinn', 'Angst zu gehen, Bleiben ohne Grund'],
    ['Zufriedenheit, erfüllter Wunsch', 'oberflächliche Zufriedenheit, Unzufriedenheit'],
    ['Familienfrieden, dauerhafte Harmonie', 'unvereinbare Werte, Spannung zu Hause'],
    ['Botschaft des Gefühls, Intuition, Träumerei', 'unreifes Gefühl, Empfindlichkeit'],
    ['Antrag, Romantik, dem Herzen folgen', 'haltlose Träume, wechselnde Stimmung'],
    ['Einfühlung, Fürsorge, Intuition', 'in den Gefühlen anderer versinken'],
    ['Gefühl im Gleichgewicht, Ruhe, Weisheit', 'verborgene Gefühle, kühle Kontrolle']
  ],
  [ 
    ['klarer Kopf, Wahrheit, neue Idee', 'verwirrter Kopf, Missverständnis'],
    ['Patt, schwere Entscheidung, Waffenstillstand', 'Ausweg aus dem Patt, Wahrheit kommt ans Licht'],
    ['gebrochenes Herz, Kummer, verletzende Worte', 'Heilung, Vergebung'],
    ['Ruhe, Erholung, Pause', 'Rastlosigkeit, zurück an die Arbeit'],
    ['Streit, teurer Sieg', 'Versöhnung, Reue'],
    ['Übergang, weg aus der Unruhe', 'unvollendeter Übergang, schweres Gepäck'],
    ['List, Strategie, Heimlichkeit', 'Aufrichtigkeit, Aufdeckung'],
    ['Gefühl der Enge, gefangener Kopf', 'Befreiung, den Ausweg sehen'],
    ['Sorge, Schlaflosigkeit, Angst im Kopf', 'nachlassende Sorge, Hilfe suchen'],
    ['bitteres Ende, Tiefpunkt', 'Aufstehen, langsame Erholung'],
    ['wacher Geist, Fragen, Aufmerksamkeit', 'zu viel Gerede, schnelles Urteil'],
    ['rasches Handeln, Direktheit, Eile', 'Rücksichtslosigkeit, Schärfe'],
    ['klarer Blick, gesunde Grenze, Unabhängigkeit', 'Kälte, scharfe Zunge'],
    ['klares Urteil, Weisheit, Wahrheit', 'Härte, Machtmissbrauch']
  ],
  [ 
    ['materielle Chance, sicherer Anfang, Aussaat', 'verpasste Chance, schwacher Plan'],
    ['Aufgaben im Gleichgewicht, Beweglichkeit, Prioritäten', 'Überlastung, Unordnung'],
    ['Zusammenarbeit, Können, Teamarbeit', 'uneiniges Team, schlechte Arbeit'],
    ['Festhalten, Sicherheit, Vorsicht', 'Geiz, zu festes Klammern'],
    ['Mangel, Not, allein in Schwierigkeiten', 'Besserung, Hilfe finden'],
    ['Geben und Nehmen, Großzügigkeit, Ausgleich', 'Schulden, Ungleichheit'],
    ['Geduld, langfristiger Einsatz, Bestandsaufnahme', 'Ungeduld, Mühe ohne Ertrag'],
    ['sorgfältige Arbeit, Lernen, Fleiß', 'Perfektionismus, Eintönigkeit'],
    ['Unabhängigkeit, Wohlstand, Früchte der Arbeit', 'Abhängigkeit, Überarbeitung'],
    ['Erbe, Familienbeständigkeit, dauerhafter Wohlstand', 'unsichere Finanzen, Familienstreit'],
    ['Lernen, neuer Plan, Ausbildungschance', 'Verzögerung, Planlosigkeit'],
    ['Ausdauer, Routine, Verlässlichkeit', 'Langsamkeit, Eintönigkeit'],
    ['tätige Fürsorge, Wohlbefinden, Zuhause', 'Selbstvernachlässigung, Geldsorgen'],
    ['Sicherheit, Fülle, gutes Wirtschaften', 'Materialismus, Strenge beim Geld']
  ]
];


function cards_() { var o = cards0_(), N = ["Der Narr","Der Magier","Die Hohepriesterin","Die Herrscherin","Der Herrscher","Der Hierophant","Die Liebenden","Der Wagen","Die Kraft","Der Eremit","Das Rad des Schicksals","Die Gerechtigkeit","Der Gehängte","Der Tod","Die Mäßigkeit","Der Teufel","Der Turm","Der Stern","Der Mond","Die Sonne","Das Gericht","Die Welt","Ass der Stäbe","Zwei der Stäbe","Drei der Stäbe","Vier der Stäbe","Fünf der Stäbe","Sechs der Stäbe","Sieben der Stäbe","Acht der Stäbe","Neun der Stäbe","Zehn der Stäbe","Bube der Stäbe","Ritter der Stäbe","Königin der Stäbe","König der Stäbe","Ass der Kelche","Zwei der Kelche","Drei der Kelche","Vier der Kelche","Fünf der Kelche","Sechs der Kelche","Sieben der Kelche","Acht der Kelche","Neun der Kelche","Zehn der Kelche","Bube der Kelche","Ritter der Kelche","Königin der Kelche","König der Kelche","Ass der Schwerter","Zwei der Schwerter","Drei der Schwerter","Vier der Schwerter","Fünf der Schwerter","Sechs der Schwerter","Sieben der Schwerter","Acht der Schwerter","Neun der Schwerter","Zehn der Schwerter","Bube der Schwerter","Ritter der Schwerter","Königin der Schwerter","König der Schwerter","Ass der Münzen","Zwei der Münzen","Drei der Münzen","Vier der Münzen","Fünf der Münzen","Sechs der Münzen","Sieben der Münzen","Acht der Münzen","Neun der Münzen","Zehn der Münzen","Bube der Münzen","Ritter der Münzen","Königin der Münzen","König der Münzen"], S = ["Stäbe","Kelche","Schwerter","Münzen"]; o.forEach(function (c, i) { c.fa = N[i]; if (c.suit) c.suit = S[Math.floor((i - 22) / 14)]; }); return o; }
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
  tarot: { fa: 'Ganzes Tarot', n: 78, ids: function () { var a = []; for (var i = 0; i < 78; i++) a.push(i); return a; } },
  major: { fa: 'Große Arkana', n: 22, ids: function () { var a = []; for (var i = 0; i < 22; i++) a.push(i); return a; } },
  minor: { fa: 'Kleine Arkana', n: 56, ids: function () { var a = []; for (var i = 22; i < 78; i++) a.push(i); return a; } }
};

var SPREADS = {
  one: { fa: 'Eine Karte', k: 1, pos: ['Botschaft für heute'] },
  three: { fa: 'Drei Karten', k: 3, pos: ['Hintergrund', 'Jetzt', 'Nächster Schritt'] },
  cross: { fa: 'Kreuz', k: 4, about: 'Wie steht es um Arbeit, Beziehung oder Vorhaben, und was soll ich tun?',
    pos: ['Thema', 'Lass es', 'Tu es', 'Wohin es führt'],
    mean: ['worum es geht', 'was jetzt nicht klug ist (nicht unbedingt schlecht)', 'was zu tun ist (nicht unbedingt leicht)', 'wohin es vorerst führt'],
    flow: 'Der wichtigste Rat liegt im Unterschied zwischen Karte 2 und 3.' },
  love: { fa: 'Liebesorakel', k: 4, about: 'Wie steht der andere zu mir, und was kann ich für die Beziehung tun?',
    pos: ['Die Beziehung', 'In mir', 'Der andere zu mir', 'Rat'],
    mean: ['worum es in der Beziehung jetzt geht', 'die innere Kraft der fragenden Person, vielleicht unbewusst', 'das Verhältnis des anderen zur fragenden Person, nicht seine ganze Haltung', 'der nächste Schritt; der Rat gilt nur der fragenden Person'],
    flow: 'Lies der Reihe nach von 1 bis 4; unterschätze Karte 2 nicht.' },
  decision: { fa: 'Das Entscheidungsspiel', k: 7, about: 'Was geschieht auf Weg A, und was auf Weg B? Benenne vor dem Ziehen beide Wege im Stillen.',
    pos: ['Weg A: weiter', 'Weg B: weiter', 'Weg A: Anfang', 'Weg B: Anfang', 'Weg A: Ende', 'Weg B: Ende', 'Hintergrund der Entscheidung'],
    mean: ['mittlerer Schritt auf Weg A', 'mittlerer Schritt auf Weg B', 'erster Schritt auf Weg A', 'erster Schritt auf Weg B', 'wohin Weg A führt (am wichtigsten)', 'wohin Weg B führt (am wichtigsten)', 'der Hintergrund der Frage und wie schwer die Entscheidung ist'],
    flow: 'Beginne mit Karte 7; dann Weg A 3, 1, 5 und Weg B 4, 2, 6 in zeitlicher Folge. Entscheide nicht für die Person; mach beide Wege und ihre Folgen klar.' },
  step: { fa: 'Der nächste Schritt', k: 4, about: 'Was ist mein nächster Schritt? Nur der nahe, nicht der ganze Weg.',
    pos: ['Wo ich bin', 'Jetzt unwichtig', 'Nur das zählt', 'Wohin der Schritt führt'],
    mean: ['die Ausgangslage', 'weder zu fürchten noch zu erhoffen; hier geht Kraft verloren', 'die wichtigste Karte; was in dieser ganzen Zeit zu beachten ist', 'die nächste Station, nicht das Endergebnis'],
    flow: 'Nenne nur den nächsten Schritt; er gilt meist höchstens 14 Tage.' }
};
