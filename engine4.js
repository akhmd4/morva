/**
 * MORVA · مُروا — موتور نسخهٔ ۴ (ترتیب کتاب Holistic Tarot، ص ۲۷۷–۲۸۱ و ۲۴۶–۲۴۹، ۸۰۰)
 * تصادف فقط در سرور: Fisher–Yates + یک بیت جهت برای هر کارت. حرکت‌های دست فقط جابه‌جایی‌اند
 * و از ترتیب پنهان خبر ندارند؛ پس هر دنباله‌ای از آن‌ها یکنواختی را حفظ می‌کند.
 * deck[0] = روی دسته. این فایل در Apps Script و Node یکسان اجرا می‌شود.
 */
var MV4 = (function () {
  var PILES = ['H2', 'V', 'H1', 'I'];            // چپ → راست، ص ۸۰۰
  var AREA = { I: 'work', H1: 'love', V: 'society', H2: 'money' };
  var MAX_OPS = 4000;                              // دو نوبت بُر، هر کدام حداکثر ۱۵۰۰
  function suit(c) { return c < 22 ? 'M' : 'WCSP'.charAt(Math.floor((c - 22) / 14)); }
  function isAce(c) { return c >= 22 && (c - 22) % 14 === 0; }
  var CLASS = { major: function (c) { return c < 22; }, minor: function (c) { return c >= 22; } };
  'WCSP'.split('').forEach(function (x) { CLASS[x] = function (c) { return suit(c) === x; }; CLASS['not' + x] = function (c) { return c >= 22 && suit(c) !== x; }; });
  function isInt(x) { return typeof x === 'number' && Math.floor(x) === x && isFinite(x); }
  function fail(code) { var e = new Error(code); e.code = code; throw e; }
  function mix(deck, rb) { for (var i = deck.length - 1; i > 0; i--) { var j = rb(i + 1), t = deck[i]; deck[i] = deck[j]; deck[j] = t; } }

  /** n کارت، k کارتِ فال، reverse: جهت تصادفی؟، sig: شناسهٔ نشانگر یا null */
  function newRound(n, k, reverse, sig, rb) {
    if (!(isInt(n) && isInt(k) && n >= 2 && k >= 1 && k <= n - (sig === null ? 0 : 1))) fail('ValueError');
    if (!(sig === null || (isInt(sig) && sig >= 0 && sig < n))) fail('ValueError');
    var st = { n0: n, k: k, sig: sig, phase: sig === null ? 'shuffle' : 'shuffle1', deck: [], rev: [], piles: null, fo: null, draws: [], nops: 0 };
    for (var i = 0; i < n; i++) st.deck.push(i);
    mix(st.deck, rb);
    for (var j = 0; j < n; j++) st.rev.push(reverse ? rb(2) : 0);
    return st;
  }

  /** یک حرکت. op = {t:'pass',p:[p1..pm]} (یا c = یک بستهٔ یکپارچه) | {t:'cut',a,b,c} | {t:'first'} | {t:'gather',order} | {t:'pick',i} | {t:'top'} */
  function apply(st, op, rb) {
    if (!op || typeof op.t !== 'string') fail('action');
    if (op.t === 'sig') {                          // گزینش نشانگر پیش از نخستین بُر؛ کارت سر جای تصادفی خود در دسته می‌ماند (ص ۲۴۵)
      if (st.phase !== 'shuffle' || st.nops) fail('state');
      if (!(isInt(op.id) && op.id >= 0 && op.id < st.n0 && st.k <= st.n0 - 1)) fail('range');
      st.sig = op.id; st.phase = 'shuffle1'; st.nops++; return null;
    }
    if (st.nops >= MAX_OPS && op.t === 'pass') fail('limit');
    var n = st.deck.length, out = null, sh = st.phase === 'shuffle' || st.phase === 'shuffle1' || st.phase === 'shuffle2';
    if (op.t === 'pass') {
      // بُرِ روی‌دستی (ص ۲۷۷): تکه‌ای از زیر برداشته می‌شود و بسته‌بسته روی دسته می‌افتد؛ هر بسته روی بستهٔ پیشین.
      // تکهٔ یکپارچه (m=1) فقط یک کوپ است؛ به‌هم‌خوردن واقعی از چند بسته می‌آید.
      if (!sh) fail('state');
      var pk = op.p === undefined ? [op.c] : op.p, sum = 0;
      if (!(pk && pk.length >= 1 && pk.length <= n - 1)) fail('range');
      for (var u = 0; u < pk.length; u++) { if (!(isInt(pk[u]) && pk[u] >= 1)) fail('range'); sum += pk[u]; }
      if (sum > n - 1) fail('range');
      var chunk = st.deck.slice(n - sum), nd = st.deck.slice(0, n - sum);
      for (u = 0; u < pk.length; u++) nd = chunk.splice(0, pk[u]).concat(nd);
      st.deck = nd;
    } else if (op.t === 'cut') {                   // چهار دسته (ص ۲۷۹)
      if (!sh) fail('state'); if (!(isInt(op.a) && isInt(op.b) && isInt(op.c) && 0 < op.a && op.a < op.b && op.b < op.c && op.c < n)) fail('range');
      st.piles = [st.deck.slice(0, op.a), st.deck.slice(op.a, op.b), st.deck.slice(op.b, op.c), st.deck.slice(op.c)];
      st.deck = []; st.phase = st.phase === 'shuffle1' ? 'first' : 'gather';
    } else if (op.t === 'first') {                 // عمل نخست: نشانگر در کدام دسته است (ص ۲۴۶، ۸۰۰)
      if (st.phase !== 'first') fail('state');
      var p = -1; for (var q = 0; q < 4; q++) if (st.piles[q].indexOf(st.sig) >= 0) p = q;
      st.fo = PILES[p]; out = { pile: PILES[p], area: AREA[PILES[p]], sig: [st.sig, st.rev[st.sig]] };
      var rest = []; for (q = 0; q < 4; q++) for (var m = 0; m < st.piles[q].length; m++) if (st.piles[q][m] !== st.sig) rest.push(st.piles[q][m]);
      mix(rest, rb);                               // فالگیر دوباره بُر می‌زند، بدون نشانگر (ص ۲۸۰)
      st.deck = rest; st.piles = null; st.phase = 'shuffle2';
    } else if (op.t === 'gather') {                // پرسنده دسته‌ها را به ترتیب دلخواه جمع می‌کند (ص ۲۸۰)
      if (st.phase !== 'gather') fail('state');
      var o = op.order; if (!(o && o.length === 4 && o.slice().sort().join() === '0,1,2,3')) fail('range');
      st.deck = st.piles[o[0]].concat(st.piles[o[1]], st.piles[o[2]], st.piles[o[3]]); st.piles = null; st.phase = 'draw';
    } else if (op.t === 'pick' || op.t === 'top') { // بادبزن (کمتر از ۵ کارت) یا از روی دسته (ص ۲۸۰–۲۸۱)
      if (st.phase !== 'draw' || st.draws.length >= st.k) fail('state');
      var i = op.t === 'top' ? 0 : op.i; if (!(isInt(i) && i >= 0 && i < n)) fail('range');
      var card = st.deck.splice(i, 1)[0]; out = [card, st.rev[card]]; st.draws.push(out);
      if (st.draws.length >= st.k) st.phase = 'done';
    } else if (op.t === 'find' || op.t === 'heap') {
      // find: از رو تا نخستین کارتِ دستهٔ خواسته (گل سرخ، واکاوی، تریکترا)؛ heap: از رو تا آس یا کارت سیزدهم (سه آس، ص ۳۸۲)
      if (st.phase !== 'draw' || st.draws.length >= st.k) fail('state');
      var hit = -1, u2;
      if (op.t === 'heap') { for (u2 = 0; u2 < n && u2 < 13; u2++) { hit = u2; if (isAce(st.deck[u2])) break; } }
      else { if (!CLASS.hasOwnProperty(op.f)) fail('range'); for (u2 = 0; u2 < n; u2++) if (CLASS[op.f](st.deck[u2])) { hit = u2; break; } }
      if (hit < 0) fail('range');
      var got = op.t === 'heap' ? st.deck.splice(0, hit + 1)[hit] : st.deck.splice(hit, 1)[0];
      out = [got, st.rev[got]]; st.draws.push(out); if (st.draws.length >= st.k) st.phase = 'done';
    } else fail('action');
    st.nops++;
    return out;
  }
  /** دسته‌ای از حرکت‌ها، همه یا هیچ. */
  function applyAll(st, ops, rb) {
    var c = JSON.parse(JSON.stringify(st)), outs = [];
    for (var i = 0; i < ops.length; i++) outs.push(apply(c, ops[i], rb));
    for (var k in c) st[k] = c[k];
    return outs;
  }
  /** تعهد: هش ترتیب و جهت‌ها پیش از هر حرکت؛ پس از فال آشکار می‌شود. sha(str) → hex */
  function commit(st, salt, sha) { return sha(JSON.stringify([st.deck, st.rev, salt])); }
  return { PILES: PILES, AREA: AREA, MAX_OPS: MAX_OPS, mix: mix, newRound: newRound, apply: apply, applyAll: applyAll, commit: commit };
})();
if (typeof module !== 'undefined') module.exports = MV4;
