
var NUM4_ = [null, 'le début et l’élan', 'l’équilibre et le choix', 'le fruit et l’expansion', 'la stabilité et les limites', 'la crise et le mouvement', 'l’harmonie et l’affection', 'la croissance et la compréhension', 'l’ordre et la réalisation', 'un changement heureux', 'la fin d’un cycle'];
var TRI4_ = [null, 'la réussite', 'l’éloignement', 'une mise en garde contre la tromperie', 'l’effort et l’abondance', 'la rivalité', 'la réussite', 'une alliance', 'un court voyage', 'le dernier nœud avant l’arrivée', null];
var SUIT4_ = { W: ['Bâtons', 'le travail, l’élan et la création'], C: ['Coupes', 'le sentiment et la relation'], S: ['Épées', 'la pensée et la lutte ; prends garde à ce que tu pourrais perdre'], P: ['Deniers', 'l’argent et le travail concret'] };
var AREASUIT4_ = { work: 'W', love: 'C', society: 'S', money: 'P' };

var HARD4_ = [13, 15, 16, 31, 40, 52, 54, 57, 58, 59, 68];
function suit4_(id) { return id < 22 ? 'M' : 'WCSP'.charAt(Math.floor((id - 22) / 14)); }
function rank4_(id) { return id < 22 ? 0 : (id - 22) % 14 + 1; }                     
function hard4_(d) { return !d.reversed && HARD4_.indexOf(d.card_id) >= 0; }
function landscape4_(draws, area) {
  var n = draws.length, out = [], c = { M: 0, W: 0, C: 0, S: 0, P: 0 }, num = {}, courts = 0, kn = 0, lo = 0, hi = 0;
  if (n < 3) return out;
  draws.forEach(function (d) { var r = rank4_(d.card_id); c[suit4_(d.card_id)]++; if (r > 10) { courts++; if (r === 12) kn++; } else if (r) { num[r] = (num[r] || 0) + 1; if (r <= 4) lo++; else if (r >= 6) hi++; } });
  if (c.M >= 4 || (c.M >= 2 && c.M * 2 >= n)) out.push({ t: 'Beaucoup de grandes cartes : ce sujet laisse une trace durable, ou de fortes forces extérieures sont à l’œuvre. Ta liberté est surtout dans la réponse que tu donnes.', p: '425, 426' });
  var s = ['W', 'C', 'S', 'P'].sort(function (a, b) { return c[b] - c[a]; });
  if (c[s[0]] >= 2 && c[s[0]] > c[s[1]] && c[s[0]] * 5 >= n * 2) out.push({ t: SUIT4_[s[0]][0] + ' dominent le tirage : le thème principal est ' + SUIT4_[s[0]][1] + '.', p: '434' });
  else if (c[s[0]] >= 2 && c[s[0]] === c[s[1]] && c[s[2]] < c[s[1]] && ['CW', 'PS'].indexOf([s[0], s[1]].sort().join('')) >= 0) out.push({ t: SUIT4_[s[0]][0] + ' et ' + SUIT4_[s[1]][0] + ' sont en rivalité : deux forces luttent en toi.', p: '437' });
  var as = AREASUIT4_[area]; if (as && n >= 5 && !c[as]) out.push({ t: 'Il n’y a pas de ' + SUIT4_[as][0] + ', alors que c’est justement le sujet. Cette absence est déjà une réponse : regarde ce qui est resté vide dans ce domaine.', p: '316' });
  Object.keys(num).map(Number).filter(function (r) { return num[r] >= 2 && (num[r] >= 3 || n <= 8); }).sort(function (a, b) { return num[b] - num[a]; }).slice(0, 1).forEach(function (r) {
    out.push({ t: 'Le nombre ' + r + ' se répète : ' + NUM4_[r] + (num[r] === 3 && TRI4_[r] ? '; trois fois, c’est le signe de : ' + TRI4_[r] + '' : '') + '.', p: '432, 433' }); });
  if (courts >= 3 && courts * 5 >= n * 2) out.push({ t: 'Beaucoup de visages : des personnes influentes participent à cette histoire' + (kn >= 2 ? ', et il y a des tensions entre elles' : '') + '.', p: '427' });
  var act = c.W + c.S, rec = c.C + c.P; if (act + rec >= 4) { if (act >= rec * 3) out.push({ t: 'Les forces actives dominent : tu retiens peut-être trop ; lâche prise quelque part.', p: '437, 639' }); else if (rec >= act * 3) out.push({ t: 'Les forces réceptives dominent : tu es peut-être à l’arrêt ; fais un pas décidé.', p: '437, 639' }); }
  if (lo + hi >= 3) { if (lo >= hi * 3) out.push({ t: 'Les nombres sont petits : ce n’est encore que le début.', p: '431' }); else if (hi >= lo * 3) out.push({ t: 'Les nombres sont grands : cela dure depuis un moment.', p: '431' }); }
  if (!c.M && n >= 5) out.push({ t: 'Aucune grande carte : c’est du quotidien, et l’essentiel est entre tes mains.', p: '458' });
  return out;
}

function aces4_(draws) {
  var a = draws.map(function (d) { return rank4_(d.card_id) === 1 ? (d.reversed ? -1 : 1) : 0; }), k = a.filter(Boolean);
  if (!k.length) return 'Pas encore de réponse ; tous les éléments ne sont pas réunis.';
  if (k.length === 1) return k[0] > 0 ? 'Plutôt oui.' : 'Plutôt non.';
  if (k.length === 3) return k.indexOf(-1) < 0 ? 'Oui.' : 'Oui, mais avec un retard ou une mise en garde.';
  return 'D’abord ' + (k[0] > 0 ? 'oui' : 'non') + ', à la fin ' + (k[1] > 0 ? 'oui' : 'non') + '.';
}

function dark4_(draws) { return draws.length >= 3 && draws.filter(hard4_).length * 5 >= draws.length * 2; }
