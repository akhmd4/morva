
(function (root) {
  'use strict';
  var C = null, V = null, box = null, busy = false, FA = function (n) { return Number(n).toLocaleString('de-DE'); }, AP = window.MorvaIOS && MorvaIOS.store;   
  var IT = {
    main: { t: 'Die große Legung', h: 'Ein paar Minuten nur für dich', p: 'Die Frage, die du schon länger mit dir trägst, diesmal in Ruhe und bis zum Ende.', alt: ['Die Antwort, um die du schon länger kreist', 'Du setzt dich hin, ziehst selbst, und Morva schreibt es dir bis zum Ende auf.'], b: [
      ['Fünf Minuten Atem', 'Mit Stimme, Licht und Vibration, bis es im Kopf ruhig wird und du weißt, was du wirklich fragen willst.'],
      ['Deine eigenen Hände', 'Du mischst, hebst ab und ziehst selbst.'],
      ['Das Legesystem, das zu deiner Frage passt', 'Morva erkennt an deinen Worten, welches Legesystem dir hilft. Du musst nichts über Tarot wissen.'],
      ['Die ganze Deutung', 'Jede einzelne Karte, der Kern der Sache, was verborgen blieb, und ein kleiner Schritt für morgen.']],
      s: 'Die Acht der Münzen liegt neben der Zwei der Schwerter: Du kannst die Arbeit, aber du schiebst die Entscheidung vor dir her. Vielleicht fehlt nicht die Kraft, sondern ein „Nein“, das du nicht ausgesprochen hast. Kleiner Schritt: Schreib heute Abend auf, was du wählen würdest, wenn niemand gekränkt wäre.' },
    tarot: { t: 'Die kurze Legung', h: 'Ein klarer Blick, ohne Umwege', p: 'Wenn deine Frage kurz ist und du schnell einen neuen Blickwinkel möchtest.', b: [['Eine Karte oder mehrere', 'Das Legesystem wählst du selbst.'], ['Den Moment bestimmst du', 'Die Karte kommt genau dann, wenn du tippst.'], ['Morvas Deutung', 'Die Bedeutung jeder Karte und eine Frage zum Nachdenken.']] },
    daily: { t: 'Tageskarte deuten', h: 'Was sagt diese Karte zu deinem Tag?', p: 'Du hast deine Karte für heute gesehen; das ist immer gratis. Hier erfährst du, was sie bedeutet.', b: [['Kurze Deutung', 'Was diese Karte für heute bedeutet.'], ['Eine Frage und ein Schritt', 'Etwas, das dich bis heute Abend begleitet.']] }
  };
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  function css() { if (document.getElementById('shop-css')) return; var s = el('style'); s.id = 'shop-css'; s.textContent =
    '.shop{position:fixed;top:0;left:0;bottom:0;right:0;z-index:40;overflow:auto;-webkit-overflow-scrolling:touch;background:radial-gradient(90% 45% at 50% 0,#27429c,transparent 70%),linear-gradient(#0f1d50,#060d26 60%);color:var(--txt);line-height:1.8;animation:shopin .35s ease both}@keyframes shopin{from{opacity:0;transform:translateY(14px)}}' +
    '.shop>div{max-width:520px;margin:0 auto;padding:calc(12px + env(safe-area-inset-top)) 20px calc(24px + env(safe-area-inset-bottom));min-height:100%;display:flex;flex-direction:column}' +
    '.shop h2{font-size:26px;line-height:1.5;margin:6px 0 4px;color:var(--gold2);font-weight:800;text-wrap:balance}.shop p{margin:0 0 12px}.shop .m{color:var(--mut);font-size:14px}' +
    '.shop ul{list-style:none;margin:6px 0 14px;padding:0}.shop li{position:relative;padding:8px 0 8px 26px}.shop li::before{content:"✦";position:absolute;left:0;color:var(--gold2)}.shop li b{display:block}.shop li span{color:var(--mut);font-size:14.5px}' +
    '.shop .cta{margin-top:auto;position:sticky;bottom:0;padding:12px 0 4px;background:linear-gradient(transparent,#070e29 26%)}' +
    '.shop button{min-height:46px}.shop .g1{display:block;width:100%;min-height:58px;border-radius:17px;font-weight:800;font-size:17px;color:#2a1d02;background:linear-gradient(#fff4d0,#f3d483 30%,#d0a43c);padding:8px 14px}.shop .g1:disabled{filter:grayscale(.6) brightness(.7)}' +
    '.shop .g2{display:block;width:100%;margin-top:8px;color:var(--gold2);border:1px solid var(--line);border-radius:15px;padding:8px 12px}.shop .g3{display:block;margin:6px auto 0;color:var(--mut);text-decoration:underline;font-size:14.5px;padding:6px 12px}' +
    '.shop .x{align-self:flex-start;color:var(--mut);padding:4px 14px 4px 0}.shop .er{color:#ffb3a8;margin:6px 0 0;text-align:center;font-size:14.5px}' +
    '.shop details{border:1px solid var(--line);border-radius:14px;padding:2px 14px;margin:0 0 14px}.shop summary{min-height:46px;display:flex;align-items:center;color:var(--gold2);cursor:pointer}' +
    '.shop .ck{display:flex;gap:12px;align-items:center;min-height:48px;margin:4px 0 8px}.shop .ck input{width:24px;height:24px;accent-color:#d4af37;flex:none}' +
    '.dots{display:flex;align-items:center;gap:8px;margin:4px 0 12px;font-weight:700;color:var(--gold2)}.dots i{width:13px;height:13px;border-radius:50%;border:1px solid var(--gold);display:block}.dots i.f{background:linear-gradient(#fff4d0,#d0a43c)}' +
    '.pks{display:grid;gap:8px;margin:4px 0 12px}.pks button{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:8px 14px;border:1px solid var(--line);border-radius:15px;background:rgba(22,38,92,.45);text-align:left;line-height:1.5}.pks button[aria-checked=true]{border:2px solid var(--gold2);background:rgba(212,175,55,.14);padding:7px 13px}.pks b{display:block}.pks small{display:block;color:var(--mut);font-size:13px}.pks i{font-style:normal;margin-left:auto;font-weight:800;color:var(--gold2);white-space:nowrap}.pks em{font-style:normal;font-size:12px;color:#1a1405;background:var(--gold2);border-radius:9px;padding:1px 8px;margin-left:6px}' +
    '.stp{display:flex;gap:6px;margin:6px 0}.stp i{flex:1;max-width:26px;height:8px;border-radius:5px;background:rgba(255,255,255,.14)}.stp i.f{background:linear-gradient(#fff4d0,#d0a43c)}' +
    '.aft{margin:18px 0 6px;padding:14px 16px;border:1px solid var(--line);border-radius:18px;background:rgba(22,38,92,.45);line-height:1.8;text-align:left}.aft p{margin:0 0 6px}.aft .m{color:var(--mut);font-size:14px}.aft hr{border:0;border-top:1px solid var(--line);margin:10px 0}.aft .row{display:flex;gap:8px;flex-wrap:wrap}.aft .row button,.aft .w{min-height:46px;padding:6px 14px;border:1px solid var(--line);border-radius:14px;color:var(--gold2)}.aft .w{display:block;width:100%;font-weight:700}.aft button:disabled{opacity:.6}' +
    '.pr{margin-left:auto;flex:none;font-size:13px;color:var(--gold2);white-space:nowrap;padding:2px 9px;border:1px solid var(--line);border-radius:12px}' +
    '.shopbar{margin:0 0 14px;padding:12px 16px;border:1px solid var(--line);border-radius:18px;background:rgba(22,38,92,.45);line-height:1.8}.shopbar p{margin:0}.shopbar .row{display:flex;gap:16px;flex-wrap:wrap}.shopbar button{display:block;text-align:left;min-height:44px;color:var(--gold2);text-decoration:underline}@media (prefers-reduced-motion:reduce){.shop{animation:none}}'; document.head.appendChild(s); }
  function api(op, item, ok, bad, more) { var q = { action: 'shop', op: op, item: item }; for (var k in more || {}) q[k] = more[k]; C.call(q, function (r) { if (r.on === false) V = { on: false }; else if (r.prices) V = r; ok(r); }, bad || function (r) { fail(r.msg); }); }
  function fail(m) { busy = false; var e = box && box.querySelector('.er'); if (e) e.textContent = m || 'Keine Verbindung. Versuch es noch einmal.'; lock(false); }
  function lock(on) { busy = on; if (box) box.querySelectorAll('.g1,.g2').forEach(function (b) { b.disabled = on || (b._need && !b._need()); }); }
  function close() { if (box) { box.remove(); box = null; document.documentElement.classList.remove('locked'); } busy = false; }
  function sheet(onBack) { close(); css(); box = el('div', 'shop'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); var d = el('div'); box.appendChild(d); box._back = function () { close(); if (onBack) onBack(); }; var x = el('button', 'x', '← Zurück'); x.onclick = box._back; d.appendChild(x); document.body.appendChild(box); document.documentElement.classList.add('locked'); return d; }
  function btn(p, c, t, f, need) { var b = el('button', c, t); b._need = need; b.onclick = function () { if (busy) return; C.tap(); f(); }; if (need) b.disabled = !need(); p.appendChild(b); return b; }
  function dots(p) { var d = el('div', 'dots'); for (var i = 0; i < V.gifts; i++) d.appendChild(el('i', i < V.left ? 'f' : '')); d.appendChild(el('span', '', FA(V.left) + (V.left === 1 ? ' geschenkte Legung übrig' : ' geschenkte Legungen übrig'))); p.appendChild(d); }
  function star(n) { return FA(n) + ' ⭐'; }
  
  function cost(item, i) { var x = (V.packs[item] || [])[i || 0]; return !x ? '' : AP ? AP.price(x[2]) : star(x[1]); }
  function seen(item) { try { C.call({ action: 'shop', op: 'seen', item: item }, function () {}, function () {}); } catch (e) {} }
  
  function stamps(p, short) {
    var s = V.stamp; if (!s) return; var left = s.of - s.at, d = el('div', 'stp'); for (var i = 0; i < s.of; i++) d.appendChild(el('i', i < s.at ? 'f' : ''));
    d.setAttribute('role', 'img'); d.setAttribute('aria-label', FA(s.at) + ' von ' + FA(s.of) + ' Siegeln'); p.appendChild(d);
    p.appendChild(el('p', 'm', (V.bought || s.at > 2 ? '' : AP ? 'Die ersten beiden Siegel gibt es zum Anfang geschenkt; noch ' : 'Die ersten beiden Siegel gab es für die Bestätigung deiner Nummer; noch ') + FA(left) + (AP ? ' Siegel bis zur nächsten geschenkten Legung.' : ' Siegel bis zur nächsten geschenkten Legung.') + (short ? '' : AP ? ' Eine große Legung bringt 3 Siegel, eine kurze 2, die Tagesdeutung 1.' : ' Eine große Legung bringt 3 Siegel, eine kurze 2, die Tagesdeutung 1.')));
  }
  
  function packs(p, item, on) {
    var P = V.packs[item], one = P[0][1], off = function (x) { var a = AP.val(P[0][2]) / P[0][0], b = AP.val(x[2]) / x[0]; return a > 0 && b > 0 ? Math.round((1 - b / a) * 100) : 0; }, cur = V.bought && P.length > 1 ? 1 : 0, w = el('div', 'pks'), nm = 0; w.setAttribute('role', 'radiogroup');
    P.forEach(function (x, i) { var b = el('button'), t = el('span'), h = el('b', '', FA(x[0]) + ' ' + { main: ['große Legung', 'große Legungen'], tarot: ['Legung', 'Legungen'], daily: ['Morgen', 'Morgen'] }[item][x[0] > 1 ? 1 : 0]); b.setAttribute('role', 'radio'); if (i === P.length - 1 && i) h.appendChild(el('em', '', 'Günstigster Einzelpreis')); t.appendChild(h); if (i && AP) { if (off(x) > 0) t.appendChild(el('small', '', off(x) + ' % weniger als einzeln')); } else if (i) t.appendChild(el('small', '', FA(Math.round(x[1] / x[0])) + ' ⭐ pro Legung · ' + FA(x[0] * one - x[1]) + ' ⭐ weniger als einzeln')); b.appendChild(t); b.appendChild(el('i', '', cost(item, i)));
      b.onclick = function () { if (busy) return; C.tap(); pick(i); }; w.appendChild(b); });
    function pick(i) { Array.prototype.forEach.call(w.children, function (b, j) { b.setAttribute('aria-checked', String(i === j)); }); on(i, P[i]); } p.appendChild(w); pick(cur);
  }

  
  function gate(item, ok, o) {
    o = o || {}; if (!C || (V && V.on === false)) return ok();
    var d = sheet(o.back); d.appendChild(el('p', 'm', 'Einen Moment…')); d.appendChild(el('p', 'er'));
    var me = box, r1 = null; (function go() { if (r1) { r1.remove(); r1 = null; } api('view', null, function (r) { if (box !== me) return; if (r.on === false || r.open[item] || (item === 'daily' && r.today)) { close(); return ok(); } if (AP) return AP.load(V.packs, function () { if (box === me) draw(item, ok, o); }); draw(item, ok, o); },
      function (r) { if (box !== me) return; fail(r.msg); r1 = btn(d, 'g1', 'Noch einmal', function () { me.querySelector('.er').textContent = ''; go(); }); }); })();
  }
  function draw(item, ok, o) {
    var I = IT[item], d = sheet(o.back), free = V.left > 0 && !(item === 'main' && V.main_used), first = !V.phone || !V.agreed;
    seen(item); var alt = I.alt && V.ab === 'b';
    d.appendChild(el('h2', '', alt ? I.alt[0] : I.h)); d.appendChild(el('p', '', alt ? I.alt[1] : I.p));
    if (item === 'main' && V.last) d.appendChild(el('p', '', 'Deine letzte große Legung war ' + (V.last.days ? (V.last.days === 1 ? 'gestern' : 'vor ' + FA(V.last.days) + ' Tagen') : 'heute') + ': „' + V.last.q + '“'));
    var pay_ = !first && !free, u = el('ul'); I.b.forEach(function (x) { var l = el('li'); l.appendChild(el('b', '', x[0])); l.appendChild(el('span', '', x[1])); u.appendChild(l); }); if (!(pay_ && V.bought)) d.appendChild(u);
    if (I.s) { var de = el('details'); de.appendChild(el('summary', '', 'Ein Stück Deutung ansehen (Beispiel)')); de.appendChild(el('p', '', I.s)); d.appendChild(de); }
    if (item === 'main' && V.main_used) d.appendChild(el('p', 'm', 'Wenn es dieselbe Frage ist wie letztes Mal, mach besser zuerst den Schritt und frag dann noch einmal. Für eine neue Frage steht diese Tür offen.'));
    var c = el('div', 'cta');
    function err() { c.appendChild(el('p', 'er')); d.appendChild(c); }
    if (first) {
      var h = el('p'); h.appendChild(el('b', '', 'Deine ersten drei Legungen schenkt dir Morva. ')); h.appendChild(document.createTextNode('Nimm, welche du möchtest. Mein Rat: Eine davon sollte die große Tarot-Legung sein, denn sie ist hier die vollständigste.')); d.appendChild(h);
      var lb = el('label', 'ck'), ch = el('input'); ch.type = 'checkbox'; ch.checked = V.agreed; lb.appendChild(ch); lb.appendChild(el('span', '', 'Ich bin mindestens 18 und akzeptiere die Bedingungen.')); d.appendChild(lb);
      var t = el('details'); t.appendChild(el('summary', '', 'Bedingungen und Preise')); [
        AP ? 'Geschenk: drei Legungen je Handy; die große Tarot-Legung einmal.' : 'Geschenk: drei Legungen je Telefonnummer; die große Tarot-Legung einmal.', 'Nach den Geschenken: große Tarot-Legung ' + cost('main') + ', kurze Tarot-Legung ' + cost('tarot') + (AP ? ', sieben Tagesdeutungen ' : ', Deutung der Tageskarte ') + cost('daily') + '. Die Tageskarte selbst ist gratis. Kein Abo, keine automatische Abbuchung.',
        AP ? 'Eine gekaufte Legung bleibt dir, bis du sie öffnest. Erstattungen prüft Apple.' : 'Bis die erste Karte aufgedeckt ist, kannst du zurücktreten und bekommst deine Sterne zurück.', 'Morva dient der Unterhaltung und dem Nachdenken. Es garantiert keine Zukunft und ersetzt weder Arzt noch Anwalt noch Finanzberatung.',
        AP ? 'Deine Frage und deine Karten gehen nur mit deiner Erlaubnis und nur für die Deutung an einen KI-Dienst, auch in den USA. Wir fragen weder nach Namen noch nach Nummer.' : 'Deine Frage und deine Karten gehen für die Deutung an einen KI-Dienst, auch in den USA. Deine Nummer selbst bewahren wir nicht auf, nur eine verschlüsselte Spur, damit es die Geschenke je Nummer einmal gibt.'].forEach(function (x) { t.appendChild(el('p', 'm', x)); }); d.appendChild(t);
      var b = btn(c, 'g1', V.phone ? 'Ich akzeptiere' : AP ? 'Akzeptieren und Geschenke annehmen' : 'Nummer bestätigen und Geschenke annehmen', function () { join(item, ok, o); }, function () { return ch.checked; }); ch.onchange = function () { b.disabled = !ch.checked; }; return err();
    }
    if (V.left > 0) dots(d);
    if (free && item !== 'main' && !V.main_used && o.main) {
      d.appendChild(el('p', '', V.left === 1 ? 'Das ist dein letztes Geschenk. Eine große Tarot-Legung kostet ' + cost('main') + ', diese hier ' + cost(item) + '; dort ist dein Geschenk mehr wert.' : 'Morvas Vorschlag: Nimm eines der Geschenke für die große Tarot-Legung; sie ist hier die vollständigste.'));
      btn(c, 'g1', 'Geschenk für die große Legung nehmen', function () { take('main', function () { o.main(); }, o); }); btn(c, 'g2', 'Nein, Geschenk einlösen für: ' + I.t, function () { take(item, ok, o); });
    } else if (free) btn(c, 'g1', 'Als Geschenk öffnen: ' + I.t, function () { take(item, ok, o); });
    else {
      if (V.left > 0) d.appendChild(el('p', 'm', AP ? 'Deine Geschenke gelten für die kurze Tarot-Legung oder die Tagesdeutung.' : 'Deine Geschenke gelten für die kurze Tarot-Legung oder die Tagesdeutung.'));
      var pk = 0, bb = btn(c, 'g1', '', function () { buy(item, ok, o, pk); }); packs(d, item, function (i, x) { pk = i; bb.textContent = (x[0] > 1 ? FA(x[0]) + ' × ' : '') + I.t + ' · ' + cost(item, i); }); priceNote(d, item); stamps(d);
      d.appendChild(el('p', 'm', AP ? 'Einmal zahlen mit deinem Apple Account, kein Abo. Deine Legung verfällt nicht.' : 'Einmal zahlen, kein Abo. Solange du nichts aus deinem Kauf geöffnet hast, bekommst du deine Sterne zurück.')).style.cssText = 'text-align:center;margin:0 0 4px';
      if (item === 'main' && o.daily) btn(d, 'g3', 'Heute reicht mir eine kleine Karte · gratis', function () { close(); o.daily(); });
      else if (item !== 'main' && o.main) btn(d, 'g3', 'Meine Frage ist größer; zeig mir die große Legung', function () { close(); o.main(); });
    }
    err();
  }
  function opened(item, ok) { C.tap(1); var d = sheet(null); d.querySelector('.x').remove(); d.style.justifyContent = 'center'; d.style.textAlign = 'center'; d.appendChild(el('h2', '', 'Der Weg ist frei')); d.appendChild(el('p', '', item === 'main' ? 'Setz dich an einen ruhigen Ort. Ab hier eilt nichts mehr.' : 'Behalte deine Frage im Herzen.')); btn(d, 'g1', 'Beginnen', function () { close(); ok(); }).style.marginTop = '18px'; }
  function take(item, ok) { lock(true); api('gift', item, function () { opened(item, ok); }); }
  
  function wait(test, yes, no) { var n = 0, me = box; (function go() { api('view', null, function (r) { if (box !== me) return; if (test(r)) return yes(); if (++n > 14) return no(); setTimeout(go, 1100); }, function () { if (box !== me) return; if (++n > 14) return no(); setTimeout(go, 1500); }); })(); }
  function join(item, ok, o) {
    var T = C.tg(); lock(true);
    if (AP) return api('agree', null, function () { C.tap(1); draw(item, ok, o); });
    if (!V.phone && !(T && T.requestContact && T.isVersionAtLeast && T.isVersionAtLeast('6.9'))) return fail('Diese Telegram-Version kann deine Nummer nicht bestätigen. Bitte aktualisiere Telegram.');
    api('agree', null, function () { if (V.phone) return draw(item, ok, o);
      T.requestContact(function (yes) { if (!yes) return fail('Es wurde keine Nummer gesendet. Tippe noch einmal, wenn du möchtest.'); wait(function (r) { return r.phone; }, function () { C.tap(1); draw(item, ok, o); }, function () { fail('Die Bestätigung ist noch nicht da. Tippe in ein paar Sekunden noch einmal.'); }); }); });
  }
  function buy(item, ok, o, pack) {
    var T = C.tg(); lock(true);
    if (AP) return AP.buy(V.packs[item][pack || 0][2], V.apple, function (st, r) {
      if (st === 'ok') { V = r; if (r.open[item]) return opened(item, ok); }
      if (st === 'wait') { box.querySelector('.er').textContent = 'Deine Zahlung ist da; ich öffne die Tür…'; return; }
      fail(st === 'cancelled' ? 'Es wurde nichts bezahlt.' : st === 'pending' ? 'Der Kauf wartet auf Freigabe. Danach wird deine Legung von selbst freigeschaltet.' : st === 'price' ? 'Die Preise kamen nicht vom App Store. Versuch es gleich noch einmal.' : r && r.msg || 'Deine Zahlung hat geklappt, ist aber noch nicht bei Morva angekommen. Bezahle nicht noch einmal; öffne die App neu.');
    });
    if (!(T && T.openInvoice)) return fail('Bezahlen geht nur in Telegram.');
    api('buy', item, function (r) { if (r.open[item] || !r.link) return opened(item, ok);
      T.openInvoice(r.link, function (st) {
        if (st === 'paid' || st === 'pending') { box.querySelector('.er').textContent = 'Deine Zahlung ist da; ich öffne die Tür…'; return wait(function (x) { return x.open[item]; }, function () { opened(item, ok); }, function () { fail('Deine Zahlung ist unterwegs. Komm gleich zu dieser Legung zurück; bezahle nicht noch einmal.'); }); }
        fail(st === 'failed' ? 'Die Zahlung hat nicht geklappt. Es wurde nichts abgebucht.' : 'Es wurde nichts bezahlt.'); }); }, null, { pack: pack || 0 });
  }
  
  function bar(host, go) {
    css(); host.textContent = ''; host.className = ''; if (!V || !V.on) return; var w = el('div', 'shopbar'), k = Object.keys(V.open).filter(function (i) { return IT[i]; });
    k.forEach(function (i) { w.appendChild(el('p', '', IT[i].t + (V.n[i] > 1 ? ': ' + FA(V.n[i]) + ' warten auf dich.' : ' ist offen und wartet auf dich.'))); var r = el('div', 'row'), a = el('button', '', 'Weiter'), c = el('button', '', V.open[i] === 'gift' ? 'Geschenk zurückgeben' : 'Zurücktreten, Sterne zurück'); c.hidden = V.open[i] === 'reward' || (AP && V.open[i] !== 'gift'); a.onclick = function () { go(i); }; c.onclick = function () { c.disabled = true; api('cancel', i, function (x) { bar(host, go); C.toast(x.returned === 'paid' ? 'Deine Sterne sind zurück.' : 'Dein Geschenk ist zurück.'); }, function (x) { c.disabled = false; C.toast(x.msg); }); }; r.appendChild(a); r.appendChild(c); w.appendChild(r); });
    if (!k.length && V.left > 0) { if (V.phone) dots(w); w.appendChild(el('p', '', !V.phone ? 'Deine ersten drei Legungen sind geschenkt. Morvas Vorschlag: Nimm eine davon für die große Tarot-Legung.' : !V.main_used ? 'Heb dir eine für die große Tarot-Legung auf; sie ist hier die vollständigste.' : AP ? 'Für eine kurze Tarot-Legung oder die Tagesdeutung.' : 'Für eine kurze Tarot-Legung oder die Tagesdeutung.')); }
    if (V.phone && !V.left) stamps(w, true);
    if (V.phone && !AP) { var iv = el('button', '', 'Schenk jemandem eine kurze Legung; du bekommst auch eine'); iv.onclick = function () { invite(iv); }; w.appendChild(iv); }
    if (V.rem) { var rm = el('button', '', 'Erinnerung um ' + V.rem + ' Uhr ausschalten'); rm.onclick = function () { api('remind', null, function () { bar(host, go); }, function (x) { C.toast(x.msg); }, { h: 0 }); }; w.appendChild(rm); }
    if (w.children.length) host.appendChild(w);
  }
  function invite(b) { b.disabled = true; C.call({ action: 'shop', op: 'invite' }, function (r) { b.disabled = false; var T = C.tg(), u = 'https://t.me/share/url?url=' + encodeURIComponent(r.link) + '&text=' + encodeURIComponent('Das habe ich dir aufgehoben: Mit deiner ersten Legung in Morva bekommst du eine kurze Tarot-Legung geschenkt.'); if (T && T.openTelegramLink) T.openTelegramLink(u); else root.open(u); }, function (x) { b.disabled = false; C.toast(x.msg); }); }
  
  function after(host, item, x) {
    if (!V || !V.on) return; x = x || {}; api('view', null, function () {
      if (!host.isConnected) return; css(); var w = el('div', 'aft'), rows = 0; function sep() { if (rows++) w.appendChild(el('hr')); }
      if (V.stamp && V.phone && !x.quiet) { sep(); stamps(w, true); }
      if (item === 'main' && x.action && !V.fu) { sep(); w.appendChild(el('p', '', 'Soll ich in sieben Tagen fragen, ob du diesen Schritt gemacht hast?')); var f = el('button', 'w', 'Ja, erinnere mich'); f.onclick = function () { f.disabled = true; C.tap(); api('follow', null, function () { f.textContent = 'Notiert; ich frage in sieben Tagen'; }, function (e) { f.disabled = false; C.toast(e.msg); }, { text: x.action, z: -new Date().getTimezoneOffset() }); }; w.appendChild(f); w.appendChild(el('p', 'm', 'Nur dieser eine Satz wird bis dahin aufbewahrt.')); }
      if (!V.rem && !AP) { sep(); w.appendChild(el('p', '', item === 'daily' ? 'Morgen gibt es eine neue Karte. Wann soll ich mich melden?' : 'Jeden Tag gibt es auch eine kleine Karte. Wann soll ich mich melden?')); var rw = el('div', 'row'); [7, 8, 9, 21].forEach(function (h) { var b = el('button', '', h + ' Uhr'); b.onclick = function () { C.tap(); rw.querySelectorAll('button').forEach(function (z) { z.disabled = true; }); api('remind', null, function () { rw.textContent = 'Gut; jeden Tag um diese Zeit. Auf der Startseite kannst du es jederzeit ausschalten.'; }, function (e) { rw.querySelectorAll('button').forEach(function (z) { z.disabled = false; }); C.toast(e.msg); }, { h: h, z: -new Date().getTimezoneOffset() }); }; rw.appendChild(b); }); w.appendChild(rw); }
      if (item !== 'main' && x.main && !x.dark && !x.quiet) { sep(); w.appendChild(el('p', '', x.card ? x.card + ' hat heute kurz gesprochen. Wenn eine Frage dahintersteht, geht ihr die große Tarot-Legung bis zum Ende nach.' : 'Wenn diese Antwort eine größere Frage geweckt hat, geht ihr die große Tarot-Legung bis zum Ende nach.')); var g = el('button', 'w', 'Die große Legung · ' + price('main')); g.onclick = function () { C.tap(); x.main(); }; w.appendChild(g); }
      if (V.phone && !x.quiet && !AP) { sep(); var iv = el('button', 'w', 'Schenk jemandem eine kurze Legung; du bekommst auch eine'); iv.onclick = function () { invite(iv); }; w.appendChild(iv); }
      if (rows) host.appendChild(w); }, function () {});
  }
  
  function day(t) { return new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' }); }
  function priceNote(p, item) { var x = V.price; if (!x) return; var t = x.keep ? 'Dein bisheriger Preis gilt für dich bis ' + day(x.keep) + '.' : x.next ? 'Ab ' + day(x.next.at) + ' kostet diese Legung ' + star(x.next.prices[item]) + '.' : x.lv === 0 ? 'Das ist Morvas Startpreis.' : ''; if (t) p.appendChild(el('p', 'm', t)); }
  function price(item) { if (!V || !V.on) return ''; if (item === 'card') return 'gratis'; if (item === 'any') return V.left > 0 ? 'Geschenk' : 'Ab ' + (AP ? cost('tarot') : star(V.prices.tarot)); if (V.open[item]) return 'offen'; if (item === 'daily' && V.today) return 'offen'; return V.left > 0 && !(item === 'main' && V.main_used) ? 'Geschenk' : cost(item); }
  function tag(b, item) { css(); var o = b.querySelector('.pr'); if (o) o.remove(); var t = price(item); if (t) { var s = el('span', 'pr', t); s.setAttribute('dir', 'auto'); b.appendChild(s); } }
  root.MorvaShop = { init: function (c) { C = c; }, load: function (f) { api('view', null, function () { if (AP && V && V.on) AP.load(V.packs, f); else f(); }, function () { f(); }); }, off: function () { V = { on: false }; }, gate: gate, bar: bar, tag: tag, price: price, after: after, drawn: function () { return V && V.on ? V.drawn : undefined; }, on: function () { return !!(V && V.on); }, isOpen: function () { return !!box; }, back: function () { if (box && !busy) box._back(); }, cancel: function (i, f) { if (V && V.on) api('cancel', i, f || function () {}, function () {}); } };
})(window);
