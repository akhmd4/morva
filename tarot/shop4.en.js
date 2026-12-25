
(function (root) {
  'use strict';
  var C = null, V = null, box = null, busy = false, FA = function (n) { return Number(n).toLocaleString('en-GB'); }, AP = window.MorvaIOS && MorvaIOS.store;   
  var IT = {
    main: { t: 'The full reading', h: 'A few minutes just for you', p: 'The question you have been carrying around, this time calmly and to the end.', alt: ['The answer you have been circling', 'You sit down, draw the cards yourself, and Morva writes it out for you to the end.'], b: [
      ['Five minutes of breath', 'With voice, light and vibration, until your head is quiet and you know what you really want to ask.'],
      ['Your own hands', 'You shuffle, cut and draw the cards yourself.'],
      ['The spread that suits your question', 'Morva hears from your words which spread will help. You don’t need to know anything about tarot.'],
      ['The complete reading', 'Every card, the heart of the matter, what has stayed hidden, and one small step for tomorrow.']],
      s: 'The Eight of Pentacles lies beside the Two of Swords: you know how to do the work, but you keep putting off the decision. Perhaps it isn’t strength that is missing but a “no” you haven’t said. A small step: tonight, write down which one you would choose if nobody were upset.' },
    tarot: { t: 'The short reading', h: 'One clear look, straight away', p: 'When your question is short and you want a fresh angle soon.', b: [['One card or a few', 'You choose the spread yourself.'], ['The moment is yours', 'The card comes exactly when you touch.'], ['Morva’s reading', 'The meaning of every card and one question to think about.']] },
    daily: { t: 'Read today’s card', h: 'What does this card say about your day?', p: 'You have seen your card for today; seeing it is always free. Here its meaning opens up.', b: [['Short reading', 'What this card means for today.'], ['One question and one step', 'Something to keep with you until tonight.']] }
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
  function fail(m) { busy = false; var e = box && box.querySelector('.er'); if (e) e.textContent = m || 'No connection. Please try again.'; lock(false); }
  function lock(on) { busy = on; if (box) box.querySelectorAll('.g1,.g2').forEach(function (b) { b.disabled = on || (b._need && !b._need()); }); }
  function close() { if (box) { box.remove(); box = null; document.documentElement.classList.remove('locked'); } busy = false; }
  function sheet(onBack) { close(); css(); box = el('div', 'shop'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); var d = el('div'); box.appendChild(d); box._back = function () { close(); if (onBack) onBack(); }; var x = el('button', 'x', '← Back'); x.onclick = box._back; d.appendChild(x); document.body.appendChild(box); document.documentElement.classList.add('locked'); return d; }
  function btn(p, c, t, f, need) { var b = el('button', c, t); b._need = need; b.onclick = function () { if (busy) return; C.tap(); f(); }; if (need) b.disabled = !need(); p.appendChild(b); return b; }
  function dots(p) { var d = el('div', 'dots'); for (var i = 0; i < V.gifts; i++) d.appendChild(el('i', i < V.left ? 'f' : '')); d.appendChild(el('span', '', FA(V.left) + (V.left === 1 ? ' gift reading left' : ' gift readings left'))); p.appendChild(d); }
  function star(n) { return FA(n) + ' ⭐'; }
  
  function cost(item, i) { var x = (V.packs[item] || [])[i || 0]; return !x ? '' : AP ? AP.price(x[2]) : star(x[1]); }
  function seen(item) { try { C.call({ action: 'shop', op: 'seen', item: item }, function () {}, function () {}); } catch (e) {} }
  
  function stamps(p, short) {
    var s = V.stamp; if (!s) return; var left = s.of - s.at, d = el('div', 'stp'); for (var i = 0; i < s.of; i++) d.appendChild(el('i', i < s.at ? 'f' : ''));
    d.setAttribute('role', 'img'); d.setAttribute('aria-label', FA(s.at) + ' of ' + FA(s.of) + ' seals'); p.appendChild(d);
    p.appendChild(el('p', 'm', (V.bought || s.at > 2 ? '' : AP ? 'The first two seals are a gift to start with; ' : 'Your first two seals came with confirming your number; ') + FA(left) + (AP ? ' to go until your next gift reading.' : ' to go until your next gift reading.') + (short ? '' : AP ? ' A full reading earns 3 seals, a short one 2, the reading of the day 1.' : ' A full reading earns 3 seals, a short one 2, the reading of the day 1.')));
  }
  
  function packs(p, item, on) {
    var P = V.packs[item], one = P[0][1], off = function (x) { var a = AP.val(P[0][2]) / P[0][0], b = AP.val(x[2]) / x[0]; return a > 0 && b > 0 ? Math.round((1 - b / a) * 100) : 0; }, cur = V.bought && P.length > 1 ? 1 : 0, w = el('div', 'pks'), nm = 0; w.setAttribute('role', 'radiogroup');
    P.forEach(function (x, i) { var b = el('button'), t = el('span'), h = el('b', '', FA(x[0]) + ' ' + ({ main: 'full reading', tarot: 'reading', daily: 'morning' }[item] + (x[0] > 1 ? 's' : ''))); b.setAttribute('role', 'radio'); if (i === P.length - 1 && i) h.appendChild(el('em', '', 'Lowest price each')); t.appendChild(h); if (i && AP) { if (off(x) > 0) t.appendChild(el('small', '', off(x) + '% less than one by one')); } else if (i) t.appendChild(el('small', '', FA(Math.round(x[1] / x[0])) + ' ⭐ each · ' + FA(x[0] * one - x[1]) + ' ⭐ less than one by one')); b.appendChild(t); b.appendChild(el('i', '', cost(item, i)));
      b.onclick = function () { if (busy) return; C.tap(); pick(i); }; w.appendChild(b); });
    function pick(i) { Array.prototype.forEach.call(w.children, function (b, j) { b.setAttribute('aria-checked', String(i === j)); }); on(i, P[i]); } p.appendChild(w); pick(cur);
  }

  
  function gate(item, ok, o) {
    o = o || {}; if (!C || (V && V.on === false)) return ok();
    var d = sheet(o.back); d.appendChild(el('p', 'm', 'One moment…')); d.appendChild(el('p', 'er'));
    var me = box, r1 = null; (function go() { if (r1) { r1.remove(); r1 = null; } api('view', null, function (r) { if (box !== me) return; if (r.on === false || r.open[item] || (item === 'daily' && r.today)) { close(); return ok(); } if (AP) return AP.load(V.packs, function () { if (box === me) draw(item, ok, o); }); draw(item, ok, o); },
      function (r) { if (box !== me) return; fail(r.msg); r1 = btn(d, 'g1', 'Try again', function () { me.querySelector('.er').textContent = ''; go(); }); }); })();
  }
  function draw(item, ok, o) {
    var I = IT[item], d = sheet(o.back), free = V.left > 0 && !(item === 'main' && V.main_used), first = !V.phone || !V.agreed;
    seen(item); var alt = I.alt && V.ab === 'b';
    d.appendChild(el('h2', '', alt ? I.alt[0] : I.h)); d.appendChild(el('p', '', alt ? I.alt[1] : I.p));
    if (item === 'main' && V.last) d.appendChild(el('p', '', 'Your last full reading was ' + (V.last.days ? (V.last.days === 1 ? 'yesterday' : FA(V.last.days) + ' days ago') : 'today') + ': “' + V.last.q + '”'));
    var pay_ = !first && !free, u = el('ul'); I.b.forEach(function (x) { var l = el('li'); l.appendChild(el('b', '', x[0])); l.appendChild(el('span', '', x[1])); u.appendChild(l); }); if (!(pay_ && V.bought)) d.appendChild(u);
    if (I.s) { var de = el('details'); de.appendChild(el('summary', '', 'See a piece of a reading (example)')); de.appendChild(el('p', '', I.s)); d.appendChild(de); }
    if (item === 'main' && V.main_used) d.appendChild(el('p', 'm', 'If your question is the same as last time, it is better to take that step first and then ask again. For a new question, this door is open.'));
    var c = el('div', 'cta');
    function err() { c.appendChild(el('p', 'er')); d.appendChild(c); }
    if (first) {
      var h = el('p'); h.appendChild(el('b', '', 'Your first three readings are a gift from Morva. ')); h.appendChild(document.createTextNode('Take whichever you like. My advice: make one of them the full tarot reading, because it is the most complete one here.')); d.appendChild(h);
      var lb = el('label', 'ck'), ch = el('input'); ch.type = 'checkbox'; ch.checked = V.agreed; lb.appendChild(ch); lb.appendChild(el('span', '', 'I am 18 or older and accept the terms.')); d.appendChild(lb);
      var t = el('details'); t.appendChild(el('summary', '', 'Terms and prices')); [
        AP ? 'Gift: three readings per phone; the full tarot reading once.' : 'Gift: three readings per phone number; the full tarot reading once.', 'After the gifts: full tarot reading ' + cost('main') + ', short tarot reading ' + cost('tarot') + (AP ? ', seven readings of the day ' : ', reading of the day ') + cost('daily') + '. The card of the day itself is free. No subscription, no automatic charges.',
        AP ? 'A reading you have bought stays yours until you open it. Refund requests are handled by Apple.' : 'Until the first card is turned you can change your mind and your Stars come back.', 'Morva is for entertainment and reflection. It does not guarantee the future and does not replace a doctor, lawyer or financial adviser.',
        AP ? 'Your question and cards are sent to an AI service, also in the United States, only with your permission and only to write the reading. We ask for no name and no number.' : 'Your question and cards are sent to an AI service, also in the United States, to write the reading. We don’t keep your number itself, only an encrypted trace, so that the gifts are given once per number.'].forEach(function (x) { t.appendChild(el('p', 'm', x)); }); d.appendChild(t);
      var b = btn(c, 'g1', V.phone ? 'I accept' : AP ? 'Accept and take the gifts' : 'Confirm my number and take the gifts', function () { join(item, ok, o); }, function () { return ch.checked; }); ch.onchange = function () { b.disabled = !ch.checked; }; return err();
    }
    if (V.left > 0) dots(d);
    if (free && item !== 'main' && !V.main_used && o.main) {
      d.appendChild(el('p', '', V.left === 1 ? 'This is your last gift. A full tarot reading costs ' + cost('main') + ', this one ' + cost(item) + '; your gift is worth more there.' : 'Morva suggests: use one gift for the full tarot reading; it is the most complete one here.'));
      btn(c, 'g1', 'Use the gift for the full reading', function () { take('main', function () { o.main(); }, o); }); btn(c, 'g2', 'No, use the gift for: ' + I.t, function () { take(item, ok, o); });
    } else if (free) btn(c, 'g1', 'Open as a gift: ' + I.t, function () { take(item, ok, o); });
    else {
      if (V.left > 0) d.appendChild(el('p', 'm', AP ? 'Your gifts are for a short tarot reading or the reading of the day.' : 'Your gifts are for a short tarot reading or the reading of the day.'));
      var pk = 0, bb = btn(c, 'g1', '', function () { buy(item, ok, o, pk); }); packs(d, item, function (i, x) { pk = i; bb.textContent = (x[0] > 1 ? FA(x[0]) + ' × ' : '') + I.t + ' · ' + cost(item, i); }); priceNote(d, item); stamps(d);
      d.appendChild(el('p', 'm', AP ? 'One payment with your Apple Account, no subscription. Your reading never expires.' : 'One payment, no subscription. As long as nothing from your purchase has been opened, you can have your Stars back.')).style.cssText = 'text-align:center;margin:0 0 4px';
      if (item === 'main' && o.daily) btn(d, 'g3', 'One small card is enough for tonight · free', function () { close(); o.daily(); });
      else if (item !== 'main' && o.main) btn(d, 'g3', 'My question is bigger; show me the full reading', function () { close(); o.main(); });
    }
    err();
  }
  function opened(item, ok) { C.tap(1); var d = sheet(null); d.querySelector('.x').remove(); d.style.justifyContent = 'center'; d.style.textAlign = 'center'; d.appendChild(el('h2', '', 'The way is open')); d.appendChild(el('p', '', item === 'main' ? 'Sit somewhere quiet. From here on there is no hurry.' : 'Hold your question in your heart.')); btn(d, 'g1', 'Begin', function () { close(); ok(); }).style.marginTop = '18px'; }
  function take(item, ok) { lock(true); api('gift', item, function () { opened(item, ok); }); }
  
  function wait(test, yes, no) { var n = 0, me = box; (function go() { api('view', null, function (r) { if (box !== me) return; if (test(r)) return yes(); if (++n > 14) return no(); setTimeout(go, 1100); }, function () { if (box !== me) return; if (++n > 14) return no(); setTimeout(go, 1500); }); })(); }
  function join(item, ok, o) {
    var T = C.tg(); lock(true);
    if (AP) return api('agree', null, function () { C.tap(1); draw(item, ok, o); });
    if (!V.phone && !(T && T.requestContact && T.isVersionAtLeast && T.isVersionAtLeast('6.9'))) return fail('This version of Telegram cannot confirm your number. Please update Telegram.');
    api('agree', null, function () { if (V.phone) return draw(item, ok, o);
      T.requestContact(function (yes) { if (!yes) return fail('No number was sent. Tap again whenever you like.'); wait(function (r) { return r.phone; }, function () { C.tap(1); draw(item, ok, o); }, function () { fail('The confirmation has not arrived yet. Tap again in a few seconds.'); }); }); });
  }
  function buy(item, ok, o, pack) {
    var T = C.tg(); lock(true);
    if (AP) return AP.buy(V.packs[item][pack || 0][2], V.apple, function (st, r) {
      if (st === 'ok') { V = r; if (r.open[item]) return opened(item, ok); }
      if (st === 'wait') { box.querySelector('.er').textContent = 'Your payment has arrived; opening the door…'; return; }
      fail(st === 'cancelled' ? 'No payment was made.' : st === 'pending' ? 'The purchase is waiting for approval. Once approved, your reading opens by itself.' : st === 'price' ? 'The prices did not arrive from the App Store. Try again in a moment.' : r && r.msg || 'Your payment went through but has not reached Morva yet. Do not pay again; reopening the app will fix it.');
    });
    if (!(T && T.openInvoice)) return fail('Payment only opens inside Telegram.');
    api('buy', item, function (r) { if (r.open[item] || !r.link) return opened(item, ok);
      T.openInvoice(r.link, function (st) {
        if (st === 'paid' || st === 'pending') { box.querySelector('.er').textContent = 'Your payment has arrived; opening the door…'; return wait(function (x) { return x.open[item]; }, function () { opened(item, ok); }, function () { fail('Your payment is on its way. Come back to this reading in a moment; do not pay again.'); }); }
        fail(st === 'failed' ? 'The payment did not go through. Nothing was charged.' : 'No payment was made.'); }); }, null, { pack: pack || 0 });
  }
  
  function bar(host, go) {
    css(); host.textContent = ''; host.className = ''; if (!V || !V.on) return; var w = el('div', 'shopbar'), k = Object.keys(V.open).filter(function (i) { return IT[i]; });
    k.forEach(function (i) { w.appendChild(el('p', '', IT[i].t + (V.n[i] > 1 ? ': ' + FA(V.n[i]) + ' waiting for you.' : ' is open and waiting for you.'))); var r = el('div', 'row'), a = el('button', '', 'Continue'), c = el('button', '', V.open[i] === 'gift' ? 'Return the gift' : 'Cancel and get my Stars back'); c.hidden = V.open[i] === 'reward' || (AP && V.open[i] !== 'gift'); a.onclick = function () { go(i); }; c.onclick = function () { c.disabled = true; api('cancel', i, function (x) { bar(host, go); C.toast(x.returned === 'paid' ? 'Your Stars are back.' : 'Your gift is back.'); }, function (x) { c.disabled = false; C.toast(x.msg); }); }; r.appendChild(a); r.appendChild(c); w.appendChild(r); });
    if (!k.length && V.left > 0) { if (V.phone) dots(w); w.appendChild(el('p', '', !V.phone ? 'Your first three readings are a gift. Morva suggests: use one of them for the full tarot reading.' : !V.main_used ? 'Keep one for the full tarot reading; it is the most complete one here.' : AP ? 'For a short tarot reading or the reading of the day.' : 'For a short tarot reading or the reading of the day.')); }
    if (V.phone && !V.left) stamps(w, true);
    if (V.phone && !AP) { var iv = el('button', '', 'Give a friend a short reading; get one yourself'); iv.onclick = function () { invite(iv); }; w.appendChild(iv); }
    if (V.rem) { var rm = el('button', '', 'Switch off the ' + (V.rem === 21 ? '9 pm' : V.rem + ' am') + ' reminder'); rm.onclick = function () { api('remind', null, function () { bar(host, go); }, function (x) { C.toast(x.msg); }, { h: 0 }); }; w.appendChild(rm); }
    if (w.children.length) host.appendChild(w);
  }
  function invite(b) { b.disabled = true; C.call({ action: 'shop', op: 'invite' }, function (r) { b.disabled = false; var T = C.tg(), u = 'https://t.me/share/url?url=' + encodeURIComponent(r.link) + '&text=' + encodeURIComponent('I kept this for you: with your first reading in Morva you get a short tarot reading as a gift.'); if (T && T.openTelegramLink) T.openTelegramLink(u); else root.open(u); }, function (x) { b.disabled = false; C.toast(x.msg); }); }
  
  function after(host, item, x) {
    if (!V || !V.on) return; x = x || {}; api('view', null, function () {
      if (!host.isConnected) return; css(); var w = el('div', 'aft'), rows = 0; function sep() { if (rows++) w.appendChild(el('hr')); }
      if (V.stamp && V.phone && !x.quiet) { sep(); stamps(w, true); }
      if (item === 'main' && x.action && !V.fu) { sep(); w.appendChild(el('p', '', 'Shall I ask you in seven days whether you took this step?')); var f = el('button', 'w', 'Yes, remind me'); f.onclick = function () { f.disabled = true; C.tap(); api('follow', null, function () { f.textContent = 'Noted; I’ll ask in seven days'; }, function (e) { f.disabled = false; C.toast(e.msg); }, { text: x.action, z: -new Date().getTimezoneOffset() }); }; w.appendChild(f); w.appendChild(el('p', 'm', 'Only this one sentence is kept until then.')); }
      if (!V.rem && !AP) { sep(); w.appendChild(el('p', '', item === 'daily' ? 'Tomorrow you have a new card. When shall I call you?' : 'You also have one small card every day. When shall I call you?')); var rw = el('div', 'row'); [7, 8, 9, 21].forEach(function (h) { var b = el('button', '', h === 21 ? '9 pm' : h + ' am'); b.onclick = function () { C.tap(); rw.querySelectorAll('button').forEach(function (z) { z.disabled = true; }); api('remind', null, function () { rw.textContent = 'Done; every day at that time. You can switch it off on the home page whenever you like.'; }, function (e) { rw.querySelectorAll('button').forEach(function (z) { z.disabled = false; }); C.toast(e.msg); }, { h: h, z: -new Date().getTimezoneOffset() }); }; rw.appendChild(b); }); w.appendChild(rw); }
      if (item !== 'main' && x.main && !x.dark && !x.quiet) { sep(); w.appendChild(el('p', '', x.card ? x.card + ' spoke briefly today. If there is a question behind it, the full tarot reading follows it to the end.' : 'If this answer has woken a bigger question, the full tarot reading follows it to the end.')); var g = el('button', 'w', 'The full reading · ' + price('main')); g.onclick = function () { C.tap(); x.main(); }; w.appendChild(g); }
      if (V.phone && !x.quiet && !AP) { sep(); var iv = el('button', 'w', 'Give a friend a short reading; get one yourself'); iv.onclick = function () { invite(iv); }; w.appendChild(iv); }
      if (rows) host.appendChild(w); }, function () {});
  }
  
  function day(t) { return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }); }
  function priceNote(p, item) { var x = V.price; if (!x) return; var t = x.keep ? 'You keep your earlier price until ' + day(x.keep) + '.' : x.next ? 'From ' + day(x.next.at) + ' this reading costs ' + star(x.next.prices[item]) + '.' : x.lv === 0 ? 'This is Morva’s opening price.' : ''; if (t) p.appendChild(el('p', 'm', t)); }
  function price(item) { if (!V || !V.on) return ''; if (item === 'card') return 'free'; if (item === 'any') return V.left > 0 ? 'gift' : 'From ' + (AP ? cost('tarot') : star(V.prices.tarot)); if (V.open[item]) return 'open'; if (item === 'daily' && V.today) return 'open'; return V.left > 0 && !(item === 'main' && V.main_used) ? 'gift' : cost(item); }
  function tag(b, item) { css(); var o = b.querySelector('.pr'); if (o) o.remove(); var t = price(item); if (t) { var s = el('span', 'pr', t); s.setAttribute('dir', 'auto'); b.appendChild(s); } }
  root.MorvaShop = { init: function (c) { C = c; }, load: function (f) { api('view', null, function () { if (AP && V && V.on) AP.load(V.packs, f); else f(); }, function () { f(); }); }, off: function () { V = { on: false }; }, gate: gate, bar: bar, tag: tag, price: price, after: after, drawn: function () { return V && V.on ? V.drawn : undefined; }, on: function () { return !!(V && V.on); }, isOpen: function () { return !!box; }, back: function () { if (box && !busy) box._back(); }, cancel: function (i, f) { if (V && V.on) api('cancel', i, f || function () {}, function () {}); } };
})(window);
