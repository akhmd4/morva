/**
 * مُروا · هدیه و ستاره. یک صفحه برای هر دو خانه (index و ritual).
 * قاعده: اول ارزش، بعد بها؛ بها همیشه پیداست؛ نه شمارش معکوس، نه تخفیف ساختگی، نه ترساندن از کارت.
 */
(function (root) {
  'use strict';
  var C = null, V = null, box = null, busy = false, FA = function (n) { return Number(n).toLocaleString('fa-IR'); }, AP = window.MorvaIOS && MorvaIOS.store;   // AP: خرید App Store به جای ستاره
  var IT = {
    main: { t: 'فال کامل تاروت', h: 'چند دقیقه فقط برای خودت', p: 'پرسشی که مدتی است با خودت می‌بری، این بار آرام و تا آخر.', alt: ['جوابی که مدتی است دورش می‌چرخی', 'می‌نشینی، خودت کارت می‌کشی و مُروا تا آخرش را برایت می‌نویسد.'], b: [
      ['پنج دقیقه نفس', 'با صدا، نور و لرزش؛ تا سرت خلوت شود و بدانی واقعاً چه می‌خواهی بپرسی.'],
      ['دستِ خودت', 'خودت بُر می‌زنی، کوپ می‌کنی و کارت را بیرون می‌کشی.'],
      ['چیدمانِ مناسبِ پرسش تو', 'مُروا از حرفت می‌فهمد کدام چیدمان به کارت می‌آید. لازم نیست چیزی بلد باشی.'],
      ['تفسیر کامل', 'تک‌تک کارت‌ها، جانِ مطلب، آنچه پنهان مانده و یک قدمِ کوچک برای فردا.']],
      s: 'هشت سکه کنار دوِ شمشیر نشسته است: کار را بلدی، ولی تصمیم را عقب می‌اندازی. شاید مسئله نداشتنِ توان نیست؛ نگفتنِ یک «نه» است. قدم کوچک: امشب بنویس اگر کسی ناراحت نمی‌شد، کدام را برمی‌داشتی.' },
    tarot: { t: 'فال کوتاه تاروت', h: 'یک نگاه روشن، بی‌مقدمه', p: 'وقتی پرسشت کوتاه است و می‌خواهی زود زاویهٔ تازه‌ای ببینی.', b: [['یک تا چند کارت', 'چیدمان را خودت انتخاب می‌کنی.'], ['لحظه با توست', 'کارت همان وقتی می‌آید که تو لمس کنی.'], ['روایت مُروا', 'معنای هر کارت و یک پرسش برای فکر کردن.']] },
    hafez: { t: 'فال حافظ', h: 'نیت کن؛ حافظ بخواند', p: 'یک غزل برای نیتِ همین حالا.', b: [['پاسخ روشن نیتت', 'برای همان موضوعی که در دل داری؛ همراه بیتی که پاسخ از آن آمده.'], ['غزل کامل، بیت به بیت', 'با صدای فریدون فرح‌اندوز؛ روی هر بیت بزنی، معنایش باز می‌شود.'], ['راه پیش رو', 'گام درست، پرهیز و زمان؛ و اگر خواستی، تفسیر ویژهٔ نیت خودت.']] },
    daily: { t: 'تفسیر فال امروز', h: 'این کارت برای روزِ تو چه می‌گوید؟', p: 'کارت امروزت را دیدی؛ دیدنش همیشه رایگان است. اینجا معنایش باز می‌شود.', b: [['تفسیر کوتاه', 'معنای همین کارت برای امروز.'], ['یک پرسش و یک قدم', 'چیزی که تا شب همراهت بماند.']] }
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
    '.shop .x{align-self:flex-start;color:var(--mut);padding:4px 0 4px 14px}.shop .er{color:#ffb3a8;margin:6px 0 0;text-align:center;font-size:14.5px}' +
    '.shop details{border:1px solid var(--line);border-radius:14px;padding:2px 14px;margin:0 0 14px}.shop summary{min-height:46px;display:flex;align-items:center;color:var(--gold2);cursor:pointer}' +
    '.shop .ck{display:flex;gap:12px;align-items:center;min-height:48px;margin:4px 0 8px}.shop .ck input{width:24px;height:24px;accent-color:#d4af37;flex:none}' +
    '.dots{display:flex;align-items:center;gap:8px;margin:4px 0 12px;font-weight:700;color:var(--gold2)}.dots i{width:13px;height:13px;border-radius:50%;border:1px solid var(--gold);display:block}.dots i.f{background:linear-gradient(#fff4d0,#d0a43c)}' +
    '.pks{display:grid;gap:8px;margin:4px 0 12px}.pks button{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:8px 14px;border:1px solid var(--line);border-radius:15px;background:rgba(22,38,92,.45);text-align:right;line-height:1.5}.pks button[aria-checked=true]{border:2px solid var(--gold2);background:rgba(212,175,55,.14);padding:7px 13px}.pks b{display:block}.pks small{display:block;color:var(--mut);font-size:13px}.pks i{font-style:normal;margin-right:auto;font-weight:800;color:var(--gold2);white-space:nowrap}.pks em{font-style:normal;font-size:12px;color:#1a1405;background:var(--gold2);border-radius:9px;padding:1px 8px;margin-right:6px}' +
    '.stp{display:flex;gap:6px;margin:6px 0}.stp i{flex:1;max-width:26px;height:8px;border-radius:5px;background:rgba(255,255,255,.14)}.stp i.f{background:linear-gradient(#fff4d0,#d0a43c)}' +
    '.aft{margin:18px 0 6px;padding:14px 16px;border:1px solid var(--line);border-radius:18px;background:rgba(22,38,92,.45);line-height:1.8;text-align:right}.aft p{margin:0 0 6px}.aft .m{color:var(--mut);font-size:14px}.aft hr{border:0;border-top:1px solid var(--line);margin:10px 0}.aft .row{display:flex;gap:8px;flex-wrap:wrap}.aft .row button,.aft .w{min-height:46px;padding:6px 14px;border:1px solid var(--line);border-radius:14px;color:var(--gold2)}.aft .w{display:block;width:100%;font-weight:700}.aft button:disabled{opacity:.6}' +
    '.pr{margin-right:auto;flex:none;font-size:13px;color:var(--gold2);white-space:nowrap;padding:2px 9px;border:1px solid var(--line);border-radius:12px}' +
    '.shopbar{margin:0 0 14px;padding:12px 16px;border:1px solid var(--line);border-radius:18px;background:rgba(22,38,92,.45);line-height:1.8}.shopbar p{margin:0}.shopbar .row{display:flex;gap:16px;flex-wrap:wrap}.shopbar button{display:block;text-align:right;min-height:44px;color:var(--gold2);text-decoration:underline}@media (prefers-reduced-motion:reduce){.shop{animation:none}}'; document.head.appendChild(s); }
  function api(op, item, ok, bad, more) { var q = { action: 'shop', op: op, item: item }; for (var k in more || {}) q[k] = more[k]; C.call(q, function (r) { if (r.on === false) V = { on: false }; else if (r.prices) { V = r; if (AP) V.rem = AP.rem ? AP.rem() : 0; } ok(r); }, bad || function (r) { fail(r.msg); }); }
  function fail(m) { busy = false; var e = box && box.querySelector('.er'); if (e) e.textContent = m || 'اتصال برقرار نشد. دوباره تلاش کن.'; lock(false); }
  function lock(on) { busy = on; if (box) box.querySelectorAll('.g1,.g2').forEach(function (b) { b.disabled = on || (b._need && !b._need()); }); }
  function close() { if (box) { box.remove(); box = null; document.documentElement.classList.remove('locked'); } busy = false; }
  function sheet(onBack) { close(); css(); box = el('div', 'shop'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); var d = el('div'); box.appendChild(d); box._back = function () { close(); if (onBack) onBack(); }; var x = el('button', 'x', '→ برگشت'); x.onclick = box._back; d.appendChild(x); document.body.appendChild(box); document.documentElement.classList.add('locked'); return d; }
  function btn(p, c, t, f, need) { var b = el('button', c, t); b._need = need; b.onclick = function () { if (busy) return; C.tap(); f(); }; if (need) b.disabled = !need(); p.appendChild(b); return b; }
  function dots(p) { var d = el('div', 'dots'); for (var i = 0; i < V.gifts; i++) d.appendChild(el('i', i < V.left ? 'f' : '')); d.appendChild(el('span', '', FA(V.left) + ' فالِ هدیه داری')); p.appendChild(d); }
  function star(n) { return FA(n) + ' ⭐'; }
  /** بهای بستهٔ i؛ در آیفون همان که App Store به پول خود کاربر می‌گوید. */
  function cost(item, i) { var x = (V.packs[item] || [])[i || 0]; return !x ? '' : AP ? AP.price(x[2]) : star(x[1]); }
  function seen(item) { try { C.call({ action: 'shop', op: 'seen', item: item }, function () {}, function () {}); } catch (e) {} }
  /** کارت مُهر: دو مُهر اول هدیه است و دلیلش گفته می‌شود. */
  function stamps(p, short) {
    var s = V.stamp; if (!s) return; var left = s.of - s.at, d = el('div', 'stp'); for (var i = 0; i < s.of; i++) d.appendChild(el('i', i < s.at ? 'f' : ''));
    d.setAttribute('role', 'img'); d.setAttribute('aria-label', FA(s.at) + ' از ' + FA(s.of) + ' مُهر'); p.appendChild(d);
    p.appendChild(el('p', 'm', (V.bought || s.at > 2 ? '' : AP ? 'دو مُهرِ اول هدیهٔ شروع است؛ ' : 'دو مُهرِ اولت را برای تأیید شماره گرفتی؛ ') + FA(left) + (AP ? ' مُهر تا یک فال کوتاهِ هدیه.' : ' مُهر تا یک فال حافظِ هدیه.') + (short ? '' : AP ? ' فال کامل ۳ مُهر دارد، فال کوتاه ۲، تفسیر فال امروز ۱.' : ' فال کامل ۳ مُهر دارد، تاروت ۲، حافظ و فال امروز ۱.')));
  }
  /** بسته‌ها: بهای هر فال و صرفه‌جویی، حساب‌شده از بهای واقعی تکی. */
  function packs(p, item, on) {
    var P = V.packs[item], one = P[0][1], off = function (x) { var a = AP.val(P[0][2]) / P[0][0], b = AP.val(x[2]) / x[0]; return a > 0 && b > 0 ? Math.round((1 - b / a) * 100) : 0; }, cur = V.bought && P.length > 1 ? 1 : 0, w = el('div', 'pks'), nm = { main: 'فال کامل', tarot: 'فال', hafez: 'غزل', daily: 'صبح' }[item]; w.setAttribute('role', 'radiogroup');
    P.forEach(function (x, i) { var b = el('button'), t = el('span'), h = el('b', '', FA(x[0]) + ' ' + nm); b.setAttribute('role', 'radio'); if (i === P.length - 1 && i) h.appendChild(el('em', '', 'ارزان‌ترین')); t.appendChild(h); if (i && AP) { if (off(x) > 0) t.appendChild(el('small', '', FA(off(x)) + '٪ ارزان‌تر از تکی')); } else if (i) t.appendChild(el('small', '', 'هر ' + nm + ' ' + FA(Math.round(x[1] / x[0])) + ' ⭐ · ' + FA(x[0] * one - x[1]) + ' ⭐ کمتر از تکی')); b.appendChild(t); b.appendChild(el('i', '', cost(item, i)));
      b.onclick = function () { if (busy) return; C.tap(); pick(i); }; w.appendChild(b); });
    function pick(i) { Array.prototype.forEach.call(w.children, function (b, j) { b.setAttribute('aria-checked', String(i === j)); }); on(i, P[i]); } p.appendChild(w); pick(cur);
  }

  /** ok فقط وقتی صدا زده می‌شود که سرور راه را باز کرده باشد. */
  function gate(item, ok, o) {
    o = o || {}; if (!C || (V && V.on === false)) return ok();
    var d = sheet(o.back); d.appendChild(el('p', 'm', 'لحظه‌ای…')); d.appendChild(el('p', 'er'));
    var me = box, r1 = null; (function go() { if (r1) { r1.remove(); r1 = null; } api('view', null, function (r) { if (box !== me) return; if (r.on === false || r.open[item] || (item === 'daily' && r.today)) { close(); return ok(); } if (AP) return AP.load(V.packs, function () { if (box === me) draw(item, ok, o); }); draw(item, ok, o); },
      function (r) { if (box !== me) return; fail(r.msg); r1 = btn(d, 'g1', 'تلاش دوباره', function () { me.querySelector('.er').textContent = ''; go(); }); }); })();
  }
  function draw(item, ok, o) {
    var I = IT[item], d = sheet(o.back), free = V.left > 0 && !(item === 'main' && V.main_used), first = !V.phone || !V.agreed;
    seen(item); var alt = I.alt && V.ab === 'b';
    d.appendChild(el('h2', '', alt ? I.alt[0] : I.h)); d.appendChild(el('p', '', alt ? I.alt[1] : I.p));
    if (item === 'main' && V.last) d.appendChild(el('p', '', 'آخرین فال کاملت ' + (V.last.days ? FA(V.last.days) + ' روز پیش' : 'همین امروز') + ' بود: «' + V.last.q + '»'));
    var pay_ = !first && !free, u = el('ul'); I.b.forEach(function (x) { var l = el('li'); l.appendChild(el('b', '', x[0])); l.appendChild(el('span', '', x[1])); u.appendChild(l); }); if (!(pay_ && V.bought)) d.appendChild(u);
    if (I.s) { var de = el('details'); de.appendChild(el('summary', '', 'یک تکه تفسیر ببین (نمونه)')); de.appendChild(el('p', '', I.s)); d.appendChild(de); }
    if (item === 'main' && V.main_used) d.appendChild(el('p', 'm', 'اگر پرسشت همان قبلی است، بهتر است اول قدمش را برداری و بعد دوباره بپرسی. برای پرسشِ تازه، این در باز است.'));
    var c = el('div', 'cta');
    function err() { c.appendChild(el('p', 'er')); d.appendChild(c); }
    if (first) {
      var h = el('p'); h.appendChild(el('b', '', 'سه فالِ اولت هدیهٔ مُرواست. ')); h.appendChild(document.createTextNode('هر کدام را خواستی بردار؛ پیشنهاد من این است که حتماً یکی‌اش فال کامل تاروت باشد، چون کامل‌ترین فالِ اینجاست.')); d.appendChild(h);
      var lb = el('label', 'ck'), ch = el('input'); ch.type = 'checkbox'; ch.checked = V.agreed; lb.appendChild(ch); lb.appendChild(el('span', '', '۱۸ سالم تمام شده و شرایط را می‌پذیرم.')); d.appendChild(lb);
      var t = el('details'); t.appendChild(el('summary', '', 'شرایط و بهای فال‌ها')); [
        AP ? 'هدیه: سه فال برای هر گوشی؛ فال کامل تاروت یک بار.' : 'هدیه: سه فال برای هر شماره؛ فال کامل تاروت یک بار.', 'پس از هدیه‌ها: فال کامل تاروت ' + cost('main') + '، فال کوتاه تاروت ' + cost('tarot') + (AP ? '' : '، حافظ ' + star(V.prices.hafez)) + (AP ? '، هفت تفسیر فال امروز ' : '، تفسیر فال امروز ') + cost('daily') + '. خودِ کارت امروز رایگان است. اشتراک و برداشت خودکار نداریم.',
        AP ? 'فالِ خریده‌شده می‌ماند تا خودت بازش کنی. درخواست برگشت پول را خود اپل بررسی می‌کند.' : 'تا پیش از رو شدن نخستین کارت، انصراف آزاد است و ستاره‌ات برمی‌گردد.', 'مُروا برای سرگرمی و تأمل است؛ آینده را تضمین نمی‌کند و جای پزشک، وکیل یا مشاور مالی را نمی‌گیرد.',
        AP ? 'پرسش و کارت‌هایت فقط با اجازهٔ خودت برای نوشتن تفسیر به سرویس هوش مصنوعی فرستاده می‌شود. نام و شماره‌ای از تو نمی‌گیریم.' : 'پرسش و کارت‌هایت برای نوشتن تفسیر به سرویس هوش مصنوعی فرستاده می‌شود. خودِ شماره‌ات را نگه نمی‌داریم؛ فقط اثری رمزشده، تا هدیه‌ها برای هر شماره یک بار باشد.'].forEach(function (x) { t.appendChild(el('p', 'm', x)); }); d.appendChild(t);
      var b = btn(c, 'g1', V.phone ? 'می‌پذیرم' : AP ? 'می‌پذیرم و هدیه‌ها را می‌گیرم' : 'شماره‌ام را تأیید می‌کنم و هدیه‌ها را می‌گیرم', function () { join(item, ok, o); }, function () { return ch.checked; }); ch.onchange = function () { b.disabled = !ch.checked; }; return err();
    }
    if (V.left > 0) dots(d);
    if (free && item !== 'main' && !V.main_used && o.main) {
      d.appendChild(el('p', '', V.left === 1 ? 'این آخرین هدیه‌ات است. فال کامل تاروت ' + cost('main') + ' است و این فال ' + cost(item) + '؛ هدیه‌ات آنجا بیشتر می‌ارزد.' : 'پیشنهاد مُروا: یکی از هدیه‌ها را برای فال کامل تاروت بردار؛ کامل‌ترین فالِ اینجاست.'));
      btn(c, 'g1', 'فال کامل تاروت را با هدیه می‌گیرم', function () { take('main', function () { o.main(); }, o); }); btn(c, 'g2', 'نه، ' + I.t + ' را با هدیه می‌گیرم', function () { take(item, ok, o); });
    } else if (free) btn(c, 'g1', I.t + ' را با هدیه باز کن', function () { take(item, ok, o); });
    else {
      if (V.left > 0) d.appendChild(el('p', 'm', AP ? 'هدیه‌هایت برای فال کوتاه تاروت یا فال امروز است.' : 'هدیه‌هایت برای فال کوتاه تاروت، حافظ یا فال امروز است.'));
      var pk = 0, bb = btn(c, 'g1', '', function () { buy(item, ok, o, pk); }); packs(d, item, function (i, x) { pk = i; bb.textContent = (x[0] > 1 ? FA(x[0]) + ' ' : '') + I.t + ' · ' + cost(item, i); }); priceNote(d, item); stamps(d);
      d.appendChild(el('p', 'm', AP ? 'یک بار پرداخت با حساب اپل، بدون اشتراک. فالت تاریخ انقضا ندارد.' : 'یک بار پرداخت، بدون اشتراک. تا فالی از خریدت باز نشده، ستاره‌ات پس‌گرفتنی است.')).style.cssText = 'text-align:center;margin:0 0 4px';
      if (item === 'main' && o.daily) btn(d, 'g3', 'امشب یک کارت کوچک بس است · رایگان', function () { close(); o.daily(); });
      else if (item !== 'main' && o.main) btn(d, 'g3', 'پرسشم بزرگ‌تر است؛ فال کامل تاروت را ببینم', function () { close(); o.main(); });
    }
    err();
  }
  function opened(item, ok) { C.tap(1); var d = sheet(null); d.querySelector('.x').remove(); d.style.justifyContent = 'center'; d.style.textAlign = 'center'; d.appendChild(el('h2', '', 'راه باز شد')); d.appendChild(el('p', '', item === 'main' ? 'جایی آرام بنشین. از اینجا به بعد عجله‌ای نیست.' : 'نیتت را در دل نگه دار.')); btn(d, 'g1', 'آغاز ' + IT[item].t, function () { close(); ok(); }).style.marginTop = '18px'; }
  function take(item, ok) { lock(true); api('gift', item, function () { opened(item, ok); }); }
  /** پاسخ ربات از راه دیگری می‌رسد؛ تا رسیدنش می‌پرسیم. */
  function wait(test, yes, no) { var n = 0, me = box; (function go() { api('view', null, function (r) { if (box !== me) return; if (test(r)) return yes(); if (++n > 14) return no(); setTimeout(go, 1100); }, function () { if (box !== me) return; if (++n > 14) return no(); setTimeout(go, 1500); }); })(); }
  function join(item, ok, o) {
    var T = C.tg(); lock(true);
    if (AP) return api('agree', null, function () { C.tap(1); draw(item, ok, o); });
    if (!V.phone && !(T && T.requestContact && T.isVersionAtLeast && T.isVersionAtLeast('6.9'))) return fail('این نسخهٔ تلگرام تأیید شماره را ندارد. تلگرام را به‌روز کن.');
    api('agree', null, function () { if (V.phone) return draw(item, ok, o);
      T.requestContact(function (yes) { if (!yes) return fail('شماره‌ای فرستاده نشد. هر وقت خواستی دوباره بزن.'); wait(function (r) { return r.phone; }, function () { C.tap(1); draw(item, ok, o); }, function () { fail('هنوز تأیید نرسیده است. چند ثانیه بعد دوباره بزن.'); }); }); });
  }
  function buy(item, ok, o, pack) {
    var T = C.tg(); lock(true);
    if (AP) return AP.buy(V.packs[item][pack || 0][2], V.apple, function (st, r) {
      if (st === 'ok') { V = r; if (r.open[item]) return opened(item, ok); }
      if (st === 'wait') { box.querySelector('.er').textContent = 'پرداختت رسید؛ در را باز می‌کنم…'; return; }
      fail(st === 'cancelled' ? 'پرداختی انجام نشد.' : st === 'pending' ? 'خرید منتظر تأیید است. وقتی تأیید شد، فالت خودش باز می‌شود.' : st === 'price' ? 'قیمت‌ها از App Store نرسید. کمی بعد دوباره بزن.' : r && r.msg || 'پرداختت ثبت شد ولی هنوز به مُروا نرسیده است. دوباره پرداخت نکن؛ با باز کردن دوبارهٔ اپ درست می‌شود.');
    });
    if (!(T && T.openInvoice)) return fail('پرداخت فقط داخل تلگرام باز می‌شود.');
    api('buy', item, function (r) { if (r.open[item] || !r.link) return opened(item, ok);
      T.openInvoice(r.link, function (st) {
        if (st === 'paid' || st === 'pending') { box.querySelector('.er').textContent = 'پرداختت رسید؛ در را باز می‌کنم…'; return wait(function (x) { return x.open[item]; }, function () { opened(item, ok); }, function () { fail('پرداختت در راه است. لحظه‌ای بعد دوباره به همین فال بیا؛ دوباره پرداخت نکن.'); }); }
        fail(st === 'failed' ? 'پرداخت انجام نشد. چیزی کم نشده است.' : 'پرداختی انجام نشد.'); }); }, null, { pack: pack || 0 });
  }
  /** یادآوری: در آیفون اعلانِ خودِ گوشی، بی سرور؛ در تلگرام پیام ربات. h=0 خاموش. */
  function remind(h, ok, bad) { if (AP) AP.remind(h, function () { V.rem = h; ok(); }, bad); else api('remind', null, ok, bad, h ? { h: h, z: -new Date().getTimezoneOffset() } : { h: 0 }); }
  /** نوار خانه: هدیه‌ها، فالِ بازمانده و انصراف. */
  function bar(host, go) {
    css(); host.textContent = ''; host.className = ''; if (!V || !V.on) return; var w = el('div', 'shopbar'), k = Object.keys(V.open).filter(function (i) { return !AP || i !== 'hafez'; });
    k.forEach(function (i) { w.appendChild(el('p', '', IT[i].t + (V.n[i] > 1 ? ': ' + FA(V.n[i]) + ' فالِ باز داری.' : ' باز است و منتظر توست.'))); var r = el('div', 'row'), a = el('button', '', 'ادامه'), c = el('button', '', V.open[i] === 'gift' ? 'هدیه را پس بده' : 'انصراف و برگشت ستاره‌ها'); c.hidden = V.open[i] === 'reward' || (AP && V.open[i] !== 'gift'); a.onclick = function () { go(i); }; c.onclick = function () { c.disabled = true; api('cancel', i, function (x) { bar(host, go); C.toast(x.returned === 'paid' ? 'ستاره‌هایت برگشت.' : 'هدیه‌ات برگشت.'); }, function (x) { c.disabled = false; C.toast(x.msg); }); }; r.appendChild(a); r.appendChild(c); w.appendChild(r); });
    if (!k.length && V.left > 0) { if (V.phone) dots(w); w.appendChild(el('p', '', !V.phone ? 'سه فالِ اولت هدیه است. پیشنهاد مُروا: یکی‌اش را حتماً برای فال کامل تاروت بردار.' : !V.main_used ? 'یکی را برای فال کامل تاروت نگه دار؛ کامل‌ترین فالِ اینجاست.' : AP ? 'برای فال کوتاه تاروت یا فال امروز.' : 'برای فال کوتاه تاروت، حافظ یا فال امروز.')); }
    if (V.phone && !V.left) stamps(w, true);
    if (V.phone && !AP) { var iv = el('button', '', 'یک فال حافظ به دوستت هدیه بده؛ یکی هم برای خودت'); iv.onclick = function () { invite(iv); }; w.appendChild(iv); }
    if (V.rem) { var rm = el('button', '', 'یادآوری ساعت ' + FA(V.rem) + ' را خاموش کن'); rm.onclick = function () { remind(0, function () { bar(host, go); }, function (x) { C.toast(x.msg); }); }; w.appendChild(rm); }
    if (w.children.length) host.appendChild(w);
  }
  function invite(b) { b.disabled = true; C.call({ action: 'shop', op: 'invite' }, function (r) { b.disabled = false; var T = C.tg(), u = 'https://t.me/share/url?url=' + encodeURIComponent(r.link) + '&text=' + encodeURIComponent('این را برای تو کنار گذاشتم: با اولین فالت در مُروا، یک فال حافظ هم هدیه می‌گیری.'); if (T && T.openTelegramLink) T.openTelegramLink(u); else root.open(u); }, function (x) { b.disabled = false; C.toast(x.msg); }); }
  /** پایان فال: مُهر، قدم بعدی و یادآوریِ خودخواسته. بعد از فال تلخ هیچ پیشنهاد خریدی نیست. */
  function after(host, item, x) {
    if (!V || !V.on) return; x = x || {}; api('view', null, function () {
      if (!host.isConnected) return; css(); var w = el('div', 'aft'), rows = 0; function sep() { if (rows++) w.appendChild(el('hr')); }
      if (V.stamp && V.phone && !x.quiet) { sep(); stamps(w, true); }
      if (item === 'main' && x.action && !V.fu) { sep(); w.appendChild(el('p', '', 'هفت روز دیگر بپرسم این قدم را برداشتی یا نه؟')); var f = el('button', 'w', 'آره، یادم بینداز'); f.onclick = function () { f.disabled = true; C.tap(); api('follow', null, function () { f.textContent = 'یادداشت شد؛ هفت روز دیگر می‌پرسم'; }, function (e) { f.disabled = false; C.toast(e.msg); }, { text: x.action, z: -new Date().getTimezoneOffset() }); }; w.appendChild(f); w.appendChild(el('p', 'm', 'فقط همین یک جمله تا آن روز نگه داشته می‌شود.')); }
      if (!V.rem && (!AP || AP.remind)) { sep(); w.appendChild(el('p', '', item === 'daily' ? 'فردا کارتِ تازه‌ای داری. کِی صدایت کنم؟' : 'هر روز یک کارت کوچک هم داری. کِی صدایت کنم؟')); var rw = el('div', 'row'); [7, 8, 9, 21].forEach(function (h) { var b = el('button', '', h === 21 ? '۹ شب' : FA(h) + ' صبح'); b.onclick = function () { C.tap(); rw.querySelectorAll('button').forEach(function (z) { z.disabled = true; }); remind(h, function () { rw.textContent = 'باشد؛ هر روز همان ساعت. هر وقت خواستی از خانه خاموشش کن.'; }, function (e) { rw.querySelectorAll('button').forEach(function (z) { z.disabled = false; }); C.toast(e.msg); }); }; rw.appendChild(b); }); w.appendChild(rw); }
      if (item !== 'main' && x.main && !x.dark && !x.quiet) { sep(); w.appendChild(el('p', '', x.card ? '«' + x.card + '» امروز کوتاه حرف زد. اگر پرسشی پشتش هست، فال کامل تاروت همان را تا آخر باز می‌کند.' : 'اگر این جواب پرسش بزرگ‌تری را بیدار کرد، فال کامل تاروت همان را تا آخر باز می‌کند.')); var g = el('button', 'w', 'فال کامل تاروت · ' + price('main')); g.onclick = function () { C.tap(); x.main(); }; w.appendChild(g); }
      if (V.phone && !x.quiet && !AP) { sep(); var iv = el('button', 'w', 'یک فال حافظ به دوستت هدیه بده؛ یکی هم برای خودت'); iv.onclick = function () { invite(iv); }; w.appendChild(iv); }
      if (rows) host.appendChild(w); }, function () {});
  }
  /** قیمت آغاز، بالا رفتنِ اعلام‌شده و قیمت نگه‌داشتهٔ خریدار قبلی؛ همه از وضع واقعی سرور. */
  function day(t) { return new Date(t).toLocaleDateString('fa-IR', { day: 'numeric', month: 'long' }); }
  function priceNote(p, item) { var x = V.price; if (!x) return; var t = x.keep ? 'قیمت قبلی‌ات تا ' + day(x.keep) + ' برای تو می‌ماند.' : x.next ? 'از ' + day(x.next.at) + ' این فال ' + star(x.next.prices[item]) + ' می‌شود.' : x.lv === 0 ? 'این قیمتِ آغازِ مُرواست.' : ''; if (t) p.appendChild(el('p', 'm', t)); }
  function price(item) { if (!V || !V.on) return ''; if (item === 'card') return 'رایگان'; if (item === 'any') return V.left > 0 ? 'هدیه' : 'از ' + (AP ? cost('tarot') : star(Math.min(V.prices.tarot, V.prices.hafez))); if (V.open[item]) return 'باز'; if (item === 'daily' && V.today) return 'باز'; return V.left > 0 && !(item === 'main' && V.main_used) ? 'هدیه' : cost(item); }
  function tag(b, item) { css(); var o = b.querySelector('.pr'); if (o) o.remove(); var t = price(item); if (t) { var s = el('span', 'pr', t); s.setAttribute('dir', 'auto'); b.appendChild(s); } }
  root.MorvaShop = { init: function (c) { C = c; }, load: function (f) { api('view', null, function () { if (AP && V && V.on) AP.load(V.packs, f); else f(); }, function () { f(); }); }, off: function () { V = { on: false }; }, gate: gate, bar: bar, tag: tag, price: price, after: after, drawn: function () { return V && V.on ? V.drawn : undefined; }, on: function () { return !!(V && V.on); }, isOpen: function () { return !!box; }, back: function () { if (box && !busy) box._back(); }, cancel: function (i, f) { if (V && V.on) api('cancel', i, f || function () {}, function () {}); } };
})(window);
