/**
 * مُروا · هدیه و ستاره. یک صفحه برای هر دو خانه (index و ritual).
 * قاعده: اول ارزش، بعد بها؛ بها همیشه پیداست؛ نه شمارش معکوس، نه تخفیف ساختگی، نه ترساندن از کارت.
 */
(function (root) {
  'use strict';
  var C = null, V = null, box = null, busy = false, FA = function (n) { return Number(n).toLocaleString('fa-IR'); };
  var IT = {
    main: { t: 'آیین تاروت', h: 'چند دقیقه فقط برای خودت', p: 'پرسشی که مدتی است با خودت می‌بری، این بار آرام و تا آخر.', b: [
      ['پنج دقیقه نفس', 'با صدا، نور و لرزش؛ تا سرت خلوت شود و بدانی واقعاً چه می‌خواهی بپرسی.'],
      ['دستِ خودت', 'خودت بُر می‌زنی، کوپ می‌کنی و کارت را بیرون می‌کشی.'],
      ['چیدمانِ مناسبِ پرسش تو', 'مُروا از حرفت می‌فهمد کدام چیدمان به کارت می‌آید. لازم نیست چیزی بلد باشی.'],
      ['تفسیر کامل', 'تک‌تک کارت‌ها، جانِ مطلب، آنچه پنهان مانده و یک قدمِ کوچک برای فردا.']],
      s: 'هشت سکه کنار دوِ شمشیر نشسته است: کار را بلدی، ولی تصمیم را عقب می‌اندازی. شاید مسئله نداشتنِ توان نیست؛ نگفتنِ یک «نه» است. قدم کوچک: امشب بنویس اگر کسی ناراحت نمی‌شد، کدام را برمی‌داشتی.' },
    tarot: { t: 'فال تاروت', h: 'یک نگاه روشن، بی‌مقدمه', p: 'وقتی پرسشت کوتاه است و می‌خواهی زود زاویهٔ تازه‌ای ببینی.', b: [['یک تا چند کارت', 'چیدمان را خودت انتخاب می‌کنی.'], ['لحظه با توست', 'کارت همان وقتی می‌آید که تو لمس کنی.'], ['روایت مُروا', 'معنای هر کارت و یک پرسش برای فکر کردن.']] },
    hafez: { t: 'فال حافظ', h: 'نیت کن؛ حافظ بخواند', p: 'یک غزل برای نیتِ همین حالا.', b: [['غزل کامل', 'با صدای فریدون فرح‌اندوز.'], ['روایت مُروا', 'حال‌وهوای غزل و پیوندش با نیت تو.']] },
    daily: { t: 'فال امروز', h: 'یک کارت برای امروز', p: 'کوتاه، پیش از آنکه روز شلوغ شود.', b: [['یک کارت، یک نگاه', 'تا فردا همین می‌ماند و هر چند بار خواستی می‌خوانی.']] }
  };
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  function css() { if (document.getElementById('shop-css')) return; var s = el('style'); s.id = 'shop-css'; s.textContent =
    '.shop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:40;overflow:auto;-webkit-overflow-scrolling:touch;background:radial-gradient(90% 45% at 50% 0,#27429c,transparent 70%),linear-gradient(#0f1d50,#060d26 60%);color:var(--txt);line-height:1.8;animation:shopin .35s ease both}@keyframes shopin{from{opacity:0;transform:translateY(14px)}}' +
    '.shop>div{max-width:520px;margin:0 auto;padding:calc(12px + env(safe-area-inset-top)) 20px calc(24px + env(safe-area-inset-bottom));min-height:100%;display:flex;flex-direction:column}' +
    '.shop h2{font-size:26px;line-height:1.5;margin:6px 0 4px;color:var(--gold2);font-weight:800;text-wrap:balance}.shop p{margin:0 0 12px}.shop .m{color:var(--mut);font-size:14px}' +
    '.shop ul{list-style:none;margin:6px 0 14px;padding:0}.shop li{position:relative;padding:8px 26px 8px 0}.shop li::before{content:"✦";position:absolute;right:0;color:var(--gold2)}.shop li b{display:block}.shop li span{color:var(--mut);font-size:14.5px}' +
    '.shop .cta{margin-top:auto;position:sticky;bottom:0;padding:12px 0 4px;background:linear-gradient(transparent,#070e29 26%)}' +
    '.shop button{min-height:46px}.shop .g1{display:block;width:100%;min-height:58px;border-radius:17px;font-weight:800;font-size:17px;color:#2a1d02;background:linear-gradient(#fff4d0,#f3d483 30%,#d0a43c);padding:8px 14px}.shop .g1:disabled{filter:grayscale(.6) brightness(.7)}' +
    '.shop .g2{display:block;width:100%;margin-top:8px;color:var(--gold2);border:1px solid var(--line);border-radius:15px;padding:8px 12px}.shop .g3{display:block;margin:6px auto 0;color:var(--mut);text-decoration:underline;font-size:14.5px;padding:6px 12px}' +
    '.shop .x{align-self:flex-start;color:var(--mut);padding:4px 0 4px 14px}.shop .er{color:#ffb3a8;min-height:1.6em;margin:6px 0 0;text-align:center;font-size:14.5px}' +
    '.shop details{border:1px solid var(--line);border-radius:14px;padding:2px 14px;margin:0 0 14px}.shop summary{min-height:46px;display:flex;align-items:center;color:var(--gold2);cursor:pointer}' +
    '.shop .ck{display:flex;gap:12px;align-items:center;min-height:48px;margin:4px 0 8px}.shop .ck input{width:24px;height:24px;accent-color:#d4af37;flex:none}' +
    '.dots{display:flex;align-items:center;gap:8px;margin:4px 0 12px;font-weight:700;color:var(--gold2)}.dots i{width:13px;height:13px;border-radius:50%;border:1px solid var(--gold);display:block}.dots i.f{background:linear-gradient(#fff4d0,#d0a43c)}' +
    '.pr{margin-right:auto;flex:none;font-size:13px;color:var(--gold2);white-space:nowrap;padding:2px 9px;border:1px solid var(--line);border-radius:12px}' +
    '.shopbar{margin:0 0 14px;padding:12px 16px;border:1px solid var(--line);border-radius:18px;background:rgba(22,38,92,.45);line-height:1.8}.shopbar p{margin:0}.shopbar .row{display:flex;gap:16px;flex-wrap:wrap}.shopbar button{min-height:44px;color:var(--gold2);text-decoration:underline}@media (prefers-reduced-motion:reduce){.shop{animation:none}}'; document.head.appendChild(s); }
  function api(op, item, ok, bad) { C.call({ action: 'shop', op: op, item: item }, function (r) { if (r.on === false) V = { on: false }; else if (r.prices) V = r; ok(r); }, bad || function (r) { fail(r.msg); }); }
  function fail(m) { busy = false; var e = box && box.querySelector('.er'); if (e) e.textContent = m || 'اتصال برقرار نشد. دوباره تلاش کن.'; lock(false); }
  function lock(on) { busy = on; if (box) box.querySelectorAll('.g1,.g2').forEach(function (b) { b.disabled = on || (b._need && !b._need()); }); }
  function close() { if (box) { box.remove(); box = null; document.documentElement.classList.remove('locked'); } busy = false; }
  function sheet(onBack) { close(); css(); box = el('div', 'shop'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); var d = el('div'); box.appendChild(d); box._back = function () { close(); if (onBack) onBack(); }; var x = el('button', 'x', '→ برگشت'); x.onclick = box._back; d.appendChild(x); document.body.appendChild(box); document.documentElement.classList.add('locked'); return d; }
  function btn(p, c, t, f, need) { var b = el('button', c, t); b._need = need; b.onclick = function () { if (busy) return; C.tap(); f(); }; if (need) b.disabled = !need(); p.appendChild(b); return b; }
  function dots(p) { var d = el('div', 'dots'); for (var i = 0; i < V.gifts; i++) d.appendChild(el('i', i < V.left ? 'f' : '')); d.appendChild(el('span', '', FA(V.left) + ' فالِ هدیه داری')); p.appendChild(d); }
  function star(n) { return FA(n) + ' ⭐'; }

  /** ok فقط وقتی صدا زده می‌شود که سرور راه را باز کرده باشد. */
  function gate(item, ok, o) {
    o = o || {}; if (!C || (V && V.on === false)) return ok();
    var d = sheet(o.back); d.appendChild(el('p', 'm', 'لحظه‌ای…')); d.appendChild(el('p', 'er'));
    var me = box, r1 = null; (function go() { if (r1) { r1.remove(); r1 = null; } api('view', null, function (r) { if (box !== me) return; if (r.on === false || r.open[item] || (item === 'daily' && r.today)) { close(); return ok(); } draw(item, ok, o); },
      function (r) { if (box !== me) return; fail(r.msg); r1 = btn(d, 'g1', 'تلاش دوباره', function () { me.querySelector('.er').textContent = ''; go(); }); }); })();
  }
  function draw(item, ok, o) {
    var I = IT[item], d = sheet(o.back), free = V.left > 0 && !(item === 'main' && V.main_used), first = !V.phone || !V.agreed;
    d.appendChild(el('h2', '', I.h)); d.appendChild(el('p', '', I.p));
    var u = el('ul'); I.b.forEach(function (x) { var l = el('li'); l.appendChild(el('b', '', x[0])); l.appendChild(el('span', '', x[1])); u.appendChild(l); }); d.appendChild(u);
    if (I.s) { var de = el('details'); de.appendChild(el('summary', '', 'یک تکه تفسیر ببین (نمونه)')); de.appendChild(el('p', '', I.s)); d.appendChild(de); }
    if (item === 'main' && V.main_used) d.appendChild(el('p', 'm', 'اگر پرسشت همان قبلی است، بهتر است اول قدمش را برداری و بعد دوباره بپرسی. برای پرسشِ تازه، این در باز است.'));
    var c = el('div', 'cta');
    function err() { c.appendChild(el('p', 'er')); d.appendChild(c); }
    if (first) {
      var h = el('p'); h.appendChild(el('b', '', 'سه فالِ اولت هدیهٔ مُرواست. ')); h.appendChild(document.createTextNode('هر کدام را خواستی بردار؛ پیشنهاد من این است که حتماً یکی‌اش آیین تاروت باشد، چون کامل‌ترین فالِ اینجاست.')); d.appendChild(h);
      var lb = el('label', 'ck'), ch = el('input'); ch.type = 'checkbox'; ch.checked = V.agreed; lb.appendChild(ch); lb.appendChild(el('span', '', '۱۸ سالم تمام شده و شرایط را می‌پذیرم.')); d.appendChild(lb);
      var t = el('details'); t.appendChild(el('summary', '', 'شرایط و بهای فال‌ها')); [
        'هدیه: سه فال برای هر شماره؛ آیین تاروت یک بار.', 'پس از هدیه‌ها: آیین تاروت ' + star(V.prices.main) + '، فال تاروت ' + star(V.prices.tarot) + '، حافظ ' + star(V.prices.hafez) + '، فال امروز ' + star(V.prices.daily) + '. اشتراک و برداشت خودکار نداریم.',
        'تا پیش از رو شدن نخستین کارت، انصراف آزاد است و ستاره‌ات برمی‌گردد.', 'مُروا برای سرگرمی و تأمل است؛ آینده را تضمین نمی‌کند و جای پزشک، وکیل یا مشاور مالی را نمی‌گیرد.',
        'پرسش و کارت‌هایت برای نوشتن تفسیر به Gemini گوگل فرستاده می‌شود. خودِ شماره‌ات را نگه نمی‌داریم؛ فقط اثری رمزشده، تا هدیه‌ها برای هر شماره یک بار باشد.'].forEach(function (x) { t.appendChild(el('p', 'm', x)); }); d.appendChild(t);
      var b = btn(c, 'g1', V.phone ? 'می‌پذیرم' : 'شماره‌ام را تأیید می‌کنم و هدیه‌ها را می‌گیرم', function () { join(item, ok, o); }, function () { return ch.checked; }); ch.onchange = function () { b.disabled = !ch.checked; }; return err();
    }
    if (V.left > 0) dots(d);
    if (free && item !== 'main' && !V.main_used && o.main) {
      d.appendChild(el('p', '', V.left === 1 ? 'این آخرین هدیه‌ات است. آیین تاروت ' + star(V.prices.main) + ' است و این فال ' + star(V.prices[item]) + '؛ هدیه‌ات آنجا بیشتر می‌ارزد.' : 'پیشنهاد مُروا: یکی از هدیه‌ها را برای آیین تاروت بردار؛ کامل‌ترین فالِ اینجاست.'));
      btn(c, 'g1', 'آیین تاروت را با هدیه می‌گیرم', function () { take('main', function () { o.main(); }, o); }); btn(c, 'g2', 'نه، ' + I.t + ' را با هدیه می‌گیرم', function () { take(item, ok, o); });
    } else if (free) btn(c, 'g1', I.t + ' را با هدیه باز کن', function () { take(item, ok, o); });
    else {
      if (V.left > 0) d.appendChild(el('p', 'm', 'هدیه‌هایت برای فال تاروت، حافظ یا فال امروز است.'));
      btn(c, 'g1', I.t + ' · ' + star(V.prices[item]), function () { buy(item, ok, o); });
      c.appendChild(el('p', 'm', 'یک بار پرداخت، بدون اشتراک. تا کارتی رو نشده، می‌توانی ستاره‌ات را پس بگیری.')).style.cssText = 'text-align:center;margin:8px 0 0';
      if (item === 'main' && o.daily) btn(c, 'g3', 'امشب یک کارت کوچک بس است · ' + (V.left > 0 ? 'هدیه' : star(V.prices.daily)), function () { close(); o.daily(); });
      else if (item !== 'main' && o.main) btn(c, 'g3', 'پرسشم بزرگ‌تر است؛ آیین تاروت را ببینم', function () { close(); o.main(); });
    }
    err();
  }
  function opened(item, ok) { C.tap(1); var d = sheet(null); d.querySelector('.x').remove(); d.style.justifyContent = 'center'; d.style.textAlign = 'center'; d.appendChild(el('h2', '', 'راه باز شد')); d.appendChild(el('p', '', item === 'main' ? 'جایی آرام بنشین. از اینجا به بعد عجله‌ای نیست.' : 'نیتت را در دل نگه دار.')); btn(d, 'g1', 'آغاز ' + IT[item].t, function () { close(); ok(); }).style.marginTop = '18px'; }
  function take(item, ok) { lock(true); api('gift', item, function () { opened(item, ok); }); }
  /** پاسخ ربات از راه دیگری می‌رسد؛ تا رسیدنش می‌پرسیم. */
  function wait(test, yes, no) { var n = 0, me = box; (function go() { api('view', null, function (r) { if (box !== me) return; if (test(r)) return yes(); if (++n > 14) return no(); setTimeout(go, 1100); }, function () { if (box !== me) return; if (++n > 14) return no(); setTimeout(go, 1500); }); })(); }
  function join(item, ok, o) {
    var T = C.tg(); lock(true);
    if (!V.phone && !(T && T.requestContact && T.isVersionAtLeast && T.isVersionAtLeast('6.9'))) return fail('این نسخهٔ تلگرام تأیید شماره را ندارد. تلگرام را به‌روز کن.');
    api('agree', null, function () { if (V.phone) return draw(item, ok, o);
      T.requestContact(function (yes) { if (!yes) return fail('شماره‌ای فرستاده نشد. هر وقت خواستی دوباره بزن.'); wait(function (r) { return r.phone; }, function () { C.tap(1); draw(item, ok, o); }, function () { fail('هنوز تأیید نرسیده است. چند ثانیه بعد دوباره بزن.'); }); }); });
  }
  function buy(item, ok, o) {
    var T = C.tg(); lock(true); if (!(T && T.openInvoice)) return fail('پرداخت فقط داخل تلگرام باز می‌شود.');
    api('buy', item, function (r) { if (r.open[item] || !r.link) return opened(item, ok);
      T.openInvoice(r.link, function (st) {
        if (st === 'paid' || st === 'pending') { box.querySelector('.er').textContent = 'پرداختت رسید؛ در را باز می‌کنم…'; return wait(function (x) { return x.open[item]; }, function () { opened(item, ok); }, function () { fail('پرداختت در راه است. لحظه‌ای بعد دوباره به همین فال بیا؛ دوباره پرداخت نکن.'); }); }
        fail(st === 'failed' ? 'پرداخت انجام نشد. چیزی کم نشده است.' : 'پرداختی انجام نشد.'); }); });
  }
  /** نوار خانه: هدیه‌ها، فالِ بازمانده و انصراف. */
  function bar(host, go) {
    css(); host.textContent = ''; host.className = ''; if (!V || !V.on) return; var w = el('div', 'shopbar'), k = Object.keys(V.open);
    k.forEach(function (i) { w.appendChild(el('p', '', IT[i].t + ' باز است و منتظر توست.')); var r = el('div', 'row'), a = el('button', '', 'ادامه'), c = el('button', '', V.open[i] === 'gift' ? 'هدیه را پس بده' : 'انصراف و برگشت ستاره‌ها'); a.onclick = function () { go(i); }; c.onclick = function () { c.disabled = true; api('cancel', i, function (x) { bar(host, go); C.toast(x.returned === 'paid' ? 'ستاره‌هایت برگشت.' : 'هدیه‌ات برگشت.'); }, function (x) { c.disabled = false; C.toast(x.msg); }); }; r.appendChild(a); r.appendChild(c); w.appendChild(r); });
    if (!k.length && V.left > 0) { if (V.phone) dots(w); w.appendChild(el('p', '', !V.phone ? 'سه فالِ اولت هدیه است. پیشنهاد مُروا: یکی‌اش را حتماً برای آیین تاروت بردار.' : !V.main_used ? 'یکی را برای آیین تاروت نگه دار؛ کامل‌ترین فالِ اینجاست.' : 'برای فال تاروت، حافظ یا فال امروز.')); }
    if (w.children.length) host.appendChild(w);
  }
  function price(item) { if (!V || !V.on) return ''; if (item === 'any') return V.left > 0 ? 'هدیه' : 'از ' + star(Math.min(V.prices.tarot, V.prices.hafez)); if (V.open[item]) return 'باز'; if (item === 'daily' && V.today) return 'باز'; return V.left > 0 && !(item === 'main' && V.main_used) ? 'هدیه' : star(V.prices[item]); }
  function tag(b, item) { css(); var o = b.querySelector('.pr'); if (o) o.remove(); var t = price(item); if (t) { var s = el('span', 'pr', t); s.setAttribute('dir', 'auto'); b.appendChild(s); } }
  root.MorvaShop = { init: function (c) { C = c; }, load: function (f) { api('view', null, function () { f(); }, function () { f(); }); }, off: function () { V = { on: false }; }, gate: gate, bar: bar, tag: tag, on: function () { return !!(V && V.on); }, isOpen: function () { return !!box; }, back: function () { if (box && !busy) box._back(); }, cancel: function (i, f) { if (V && V.on) api('cancel', i, f || function () {}, function () {}); } };
})(window);
