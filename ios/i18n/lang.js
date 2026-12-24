/* Tarot Morva, foreign editions: tells the server the language and turns fixed server texts into it. Loaded before ios.js. */
(function () {
  'use strict';
  var L = window.MORVA_LANG = '__LANG__', D = __DICT__, OUT = __OUT__, OOPS = '__OOPS__', P = /[\u0600-\u06ff]/, real = window.fetch.bind(window);
  function tr(s) { return Object.prototype.hasOwnProperty.call(D, s) ? D[s] : s; }
  function deep(x, k) { if (typeof x === 'string') { var t = tr(x); return k === 'msg' && P.test(t) ? OOPS : t; } if (Array.isArray(x)) return x.map(function (v) { return deep(v); }); if (x && typeof x === 'object') { var o = {}; Object.keys(x).forEach(function (n) { o[n] = deep(x[n], n); }); return o; } return x; }
  window.fetch = function (u, o) {
    if (typeof u !== 'string' || u.indexOf('https://script.google.com/') !== 0 || !o || typeof o.body !== 'string') return real(u, o);
    var b; try { b = JSON.parse(o.body); } catch (e) { return real(u, o); }
    if (b.req) { b.req.lang = L; if (b.req.term) b.req.term = OUT[b.req.term] || b.req.term; }
    o.body = JSON.stringify(b);
    return real(u, o).then(function (r) { return r.json().then(function (j) { return new Response(JSON.stringify(deep(j)), { status: r.status, headers: { 'Content-Type': 'application/json' } }); }); });
  };
  window.MorvaLangs = { set: function (l) { try { localStorage.setItem('morva_lang', l); } catch (e) {} location.replace('index.' + l + '.html' + location.hash); }, now: L };
})();
