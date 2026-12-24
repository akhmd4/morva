
var NUM4_ = [null, 'Anfang und Kraft', 'Gleichgewicht und Wahl', 'Frucht und Entfaltung', 'Stabilität und Grenzen', 'Krise und Bewegung', 'Harmonie und Zuneigung', 'Wachstum und Verstehen', 'Ordnung und Verwirklichung', 'Wandel zum Guten', 'das Ende eines Kreises'];
var TRI4_ = [null, 'Erfolg', 'Entfernung voneinander', 'eine Warnung vor Täuschung', 'Mühe und Fülle', 'Wettstreit', 'Erfolg', 'ein Bündnis', 'eine kurze Reise', 'der letzte Knoten vor dem Ziel', null];
var SUIT4_ = { W: ['Stäbe', 'Arbeit, Antrieb und Schaffen'], C: ['Kelche', 'Gefühl und Beziehung'], S: ['Schwerter', 'Denken und Ringen; gib acht, nichts zu verlieren'], P: ['Münzen', 'Geld und praktische Arbeit'] };
var AREASUIT4_ = { work: 'W', love: 'C', society: 'S', money: 'P' };

var HARD4_ = [13, 15, 16, 31, 40, 52, 54, 57, 58, 59, 68];
function suit4_(id) { return id < 22 ? 'M' : 'WCSP'.charAt(Math.floor((id - 22) / 14)); }
function rank4_(id) { return id < 22 ? 0 : (id - 22) % 14 + 1; }                     
function hard4_(d) { return !d.reversed && HARD4_.indexOf(d.card_id) >= 0; }
function landscape4_(draws, area) {
  var n = draws.length, out = [], c = { M: 0, W: 0, C: 0, S: 0, P: 0 }, num = {}, courts = 0, kn = 0, lo = 0, hi = 0;
  if (n < 3) return out;
  draws.forEach(function (d) { var r = rank4_(d.card_id); c[suit4_(d.card_id)]++; if (r > 10) { courts++; if (r === 12) kn++; } else if (r) { num[r] = (num[r] || 0) + 1; if (r <= 4) lo++; else if (r >= 6) hi++; } });
  if (c.M >= 4 || (c.M >= 2 && c.M * 2 >= n)) out.push({ t: 'Viele große Karten: Dieses Thema wirkt lange nach, oder starke äussere Kräfte sind am Werk. Deine Freiheit liegt vor allem in der Antwort, die du gibst.', p: '425, 426' });
  var s = ['W', 'C', 'S', 'P'].sort(function (a, b) { return c[b] - c[a]; });
  if (c[s[0]] >= 2 && c[s[0]] > c[s[1]] && c[s[0]] * 5 >= n * 2) out.push({ t: SUIT4_[s[0]][0] + ' führen die Legung an: Das Hauptthema ist ' + SUIT4_[s[0]][1] + '.', p: '434' });
  else if (c[s[0]] >= 2 && c[s[0]] === c[s[1]] && c[s[2]] < c[s[1]] && ['CW', 'PS'].indexOf([s[0], s[1]].sort().join('')) >= 0) out.push({ t: SUIT4_[s[0]][0] + ' und ' + SUIT4_[s[1]][0] + ' stehen im Wettstreit: In dir ringen zwei Kräfte.', p: '437' });
  var as = AREASUIT4_[area]; if (as && n >= 5 && !c[as]) out.push({ t: 'Es fehlen die ' + SUIT4_[as][0] + ', obwohl es genau darum geht. Dieses Fehlen ist selbst eine Antwort: Schau, was in diesem Feld leer geblieben ist.', p: '316' });
  Object.keys(num).map(Number).filter(function (r) { return num[r] >= 2 && (num[r] >= 3 || n <= 8); }).sort(function (a, b) { return num[b] - num[a]; }).slice(0, 1).forEach(function (r) {
    out.push({ t: 'Die Zahl ' + r + ' wiederholt sich: ' + NUM4_[r] + (num[r] === 3 && TRI4_[r] ? '; dreimal steht für ' + TRI4_[r] + '' : '') + '.', p: '432, 433' }); });
  if (courts >= 3 && courts * 5 >= n * 2) out.push({ t: 'Viele Gesichter: Einflussreiche Menschen spielen mit' + (kn >= 2 ? ', und zwischen ihnen gibt es Spannung' : '') + '.', p: '427' });
  var act = c.W + c.S, rec = c.C + c.P; if (act + rec >= 4) { if (act >= rec * 3) out.push({ t: 'Die treibenden Kräfte überwiegen: Vielleicht hältst du zu fest; lass an einer Stelle los.', p: '437, 639' }); else if (rec >= act * 3) out.push({ t: 'Die empfangenden Kräfte überwiegen: Vielleicht stehst du still; mach einen entschiedenen Schritt.', p: '437, 639' }); }
  if (lo + hi >= 3) { if (lo >= hi * 3) out.push({ t: 'Die Zahlen sind klein: Du stehst noch am Anfang.', p: '431' }); else if (hi >= lo * 3) out.push({ t: 'Die Zahlen sind hoch: Das läuft schon eine Weile.', p: '431' }); }
  if (!c.M && n >= 5) out.push({ t: 'Keine große Karte: Das hier ist Alltag, und das meiste liegt in deiner Hand.', p: '458' });
  return out;
}

function aces4_(draws) {
  var a = draws.map(function (d) { return rank4_(d.card_id) === 1 ? (d.reversed ? -1 : 1) : 0; }), k = a.filter(Boolean);
  if (!k.length) return 'Noch keine Antwort; nicht alle Umstände sind sichtbar.';
  if (k.length === 1) return k[0] > 0 ? 'Eher ja.' : 'Eher nein.';
  if (k.length === 3) return k.indexOf(-1) < 0 ? 'Ja.' : 'Ja, aber mit Verzögerung oder Warnung.';
  return 'Zuerst ' + (k[0] > 0 ? 'ja' : 'nein') + ', am Ende ' + (k[1] > 0 ? 'ja' : 'nein') + '.';
}

function dark4_(draws) { return draws.length >= 3 && draws.filter(hard4_).length * 5 >= draws.length * 2; }
