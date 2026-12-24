
var NUM4_ = [null, 'beginning and force', 'balance and choice', 'fruit and growth', 'stability and boundaries', 'crisis and movement', 'harmony and kindness', 'growth and understanding', 'order and making things real', 'a change for the good', 'the end of a cycle'];
var TRI4_ = [null, 'success', 'drifting apart', 'a warning of deceit', 'effort and plenty', 'competition', 'success', 'an alliance', 'a short journey', 'the last knot before arrival', null];
var SUIT4_ = { W: ['Wands', 'work, drive and creation'], C: ['Cups', 'feeling and relationship'], S: ['Swords', 'thought and struggle; beware of losing something'], P: ['Pentacles', 'money and practical work'] };
var AREASUIT4_ = { work: 'W', love: 'C', society: 'S', money: 'P' };

var HARD4_ = [13, 15, 16, 31, 40, 52, 54, 57, 58, 59, 68];
function suit4_(id) { return id < 22 ? 'M' : 'WCSP'.charAt(Math.floor((id - 22) / 14)); }
function rank4_(id) { return id < 22 ? 0 : (id - 22) % 14 + 1; }                     
function hard4_(d) { return !d.reversed && HARD4_.indexOf(d.card_id) >= 0; }
function landscape4_(draws, area) {
  var n = draws.length, out = [], c = { M: 0, W: 0, C: 0, S: 0, P: 0 }, num = {}, courts = 0, kn = 0, lo = 0, hi = 0;
  if (n < 3) return out;
  draws.forEach(function (d) { var r = rank4_(d.card_id); c[suit4_(d.card_id)]++; if (r > 10) { courts++; if (r === 12) kn++; } else if (r) { num[r] = (num[r] || 0) + 1; if (r <= 4) lo++; else if (r >= 6) hi++; } });
  if (c.M >= 4 || (c.M >= 2 && c.M * 2 >= n)) out.push({ t: 'Many great cards: this matter leaves a lasting mark, or strong outside forces are at work. Your freedom lies mostly in the answer you give.', p: '425, 426' });
  var s = ['W', 'C', 'S', 'P'].sort(function (a, b) { return c[b] - c[a]; });
  if (c[s[0]] >= 2 && c[s[0]] > c[s[1]] && c[s[0]] * 5 >= n * 2) out.push({ t: SUIT4_[s[0]][0] + ' lead the reading: its main theme is ' + SUIT4_[s[0]][1] + '.', p: '434' });
  else if (c[s[0]] >= 2 && c[s[0]] === c[s[1]] && c[s[2]] < c[s[1]] && ['CW', 'PS'].indexOf([s[0], s[1]].sort().join('')) >= 0) out.push({ t: SUIT4_[s[0]][0] + ' and ' + SUIT4_[s[1]][0] + ' compete with each other: two forces are struggling within you.', p: '437' });
  var as = AREASUIT4_[area]; if (as && n >= 5 && !c[as]) out.push({ t: 'There are no ' + SUIT4_[as][0] + ', although that is the very subject. This absence is an answer in itself: see what has been left empty in this field.', p: '316' });
  Object.keys(num).map(Number).filter(function (r) { return num[r] >= 2 && (num[r] >= 3 || n <= 8); }).sort(function (a, b) { return num[b] - num[a]; }).slice(0, 1).forEach(function (r) {
    out.push({ t: 'The number ' + r + ' repeats: ' + NUM4_[r] + (num[r] === 3 && TRI4_[r] ? '; three of them point to ' + TRI4_[r] + '' : '') + '.', p: '432, 433' }); });
  if (courts >= 3 && courts * 5 >= n * 2) out.push({ t: 'Many faces: influential people are part of this story' + (kn >= 2 ? ', and there is tension between them' : '') + '.', p: '427' });
  var act = c.W + c.S, rec = c.C + c.P; if (act + rec >= 4) { if (act >= rec * 3) out.push({ t: 'The active forces prevail: perhaps you are holding on too tightly; let go somewhere.', p: '437, 639' }); else if (rec >= act * 3) out.push({ t: 'The receptive forces prevail: perhaps you are standing still; take one firm step.', p: '437, 639' }); }
  if (lo + hi >= 3) { if (lo >= hi * 3) out.push({ t: 'The numbers are low: this is still the beginning.', p: '431' }); else if (hi >= lo * 3) out.push({ t: 'The numbers are high: this has been going on for a while.', p: '431' }); }
  if (!c.M && n >= 5) out.push({ t: 'No great card came up: this is everyday work, and most of it is in your hands.', p: '458' });
  return out;
}

function aces4_(draws) {
  var a = draws.map(function (d) { return rank4_(d.card_id) === 1 ? (d.reversed ? -1 : 1) : 0; }), k = a.filter(Boolean);
  if (!k.length) return 'No answer yet; not all the factors have been found.';
  if (k.length === 1) return k[0] > 0 ? 'Leaning towards yes.' : 'Leaning towards no.';
  if (k.length === 3) return k.indexOf(-1) < 0 ? 'Yes.' : 'Yes, but with a delay or a warning.';
  return 'First ' + (k[0] > 0 ? 'yes' : 'no') + ', in the end ' + (k[1] > 0 ? 'yes' : 'no') + '.';
}

function dark4_(draws) { return draws.length >= 3 && draws.filter(hard4_).length * 5 >= draws.length * 2; }
