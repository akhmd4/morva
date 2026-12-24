/**
 * مُروا · فال حافظ. نیت ← گشودن دیوان با نگه‌داشتنِ انگشت ← پاسخ، غزل و معنای بیت‌ها، با صدای فریدون فرح‌اندوز.
 * انتخاب غزل فقط در سرور است؛ لحظهٔ رها کردن همان active_us است. تحلیل هر غزل رمزشده در hz/ است و
 * کلیدش (MRV1) در متن همان غزل، پس از کشیدن، از سرور می‌آید.
 */
(function (root) {
  'use strict';
  var CREDIT_TEXT = 'متن: نیساری، گنجور', CREDIT = 'خوانش: فریدون فرح‌اندوز · ' + CREDIT_TEXT, C = null, topic = -1, manual = false, busy = false, hold = null, S = null, cache = {};
  var FA = function (n) { return Number(n).toLocaleString('fa-IR', { useGrouping: false }); };
  var TOP = ['عشق و رابطه', 'آشنایی و ازدواج', 'بازگشت و آشتی', 'کار و شغل', 'پول و معامله', 'درس و امتحان', 'سفر و مهاجرت', 'خانواده و دوستان', 'تصمیم سر دوراهی', 'خبر و انتظار', 'حال دل و نگرانی', 'رقیب و بدخواه'];
  var SHORT = ['عشق', 'ازدواج', 'آشتی', 'کار', 'پول', 'درس', 'سفر', 'خانواده', 'دوراهی', 'خبر', 'حال دل', 'رقیب'];
  var ASK = ['الان با هم هستید یا فقط به او فکر می‌کنی؟', 'آدم مشخصی در نظر داری یا منتظر آشنایی هستی؟', 'آخرین حرفتان با قهر تمام شد یا با سکوت؟', 'شغل داری و می‌خواهی عوضش کنی، یا دنبال کار هستی؟', 'دربارهٔ خرید و فروش است، طلب، یا شراکت؟', 'امتحان نزدیک است یا دربارهٔ انتخاب مسیر می‌پرسی؟', 'می‌خواهی برای همیشه بروی یا سفر کوتاه است؟', 'موضوع با خانواده است یا با یک دوست؟', 'دو گزینه‌ات دقیقاً چیست؟', 'منتظر خبر از یک آدم هستی یا از یک اداره؟', 'این حال از یک اتفاق شروع شد یا آرام‌آرام آمد؟', 'آدم مشخصی در ذهنت هست یا فقط احساسش می‌کنی؟'];
  /* تشخیص موضوع از جملهٔ خود کاربر؛ فقط پیشنهاد است و با یک لمس عوض می‌شود. ترتیب = تقدم در تساوی */
  var RX = [
    [2, /برمی ?گرد|برگرد(ه|د|م پیش)|آشتی|قهر|جدا شد|جدایی|دوباره با هم|کات کرد|سابق/g], [1, /ازدواج|خواستگار|عروسی|نامزد|همسر آینده|بختم|شوهر کنم|زن بگیر/g],
    [5, /امتحان|کنکور|درس(?!ت)|دانشگاه|قبول (می ?)?ش|رشته|مدرک|آزمون|پایان ?نامه/g], [6, /سفر|مهاجرت|ویزا|پناهندگی|بروم خارج|برم خارج|اسباب ?کشی|پرواز|اقامت/g],
    [3, /شغل|کار(م|ی|ه|مو|مم)?( |$|؟)|استخدام|رئیس|مدیر|شرکت|حقوقم|ترفیع|بیزینس|کسب و کار/g], [4, /پول|طلب|بدهی|قرض|وام|معامله|بخرم|بفروشم|شراکت|سرمایه|خانه بخر/g],
    [8, /دوراهی|تصمیم|انتخاب کنم|بکنم یا|بروم یا|برم یا|یا نه/g], [9, /خبر|منتظر|جواب (می|بد|نمی)|نتیجه|پیام (می|بد|نمی)/g],
    [11, /رقیب|دشمن|حسود|چشم (زخم|زد)|بدخواه|خیانت|حسادت/g], [7, /مادر|پدر|مامان|بابا|خواهر|برادر|فرزند|پسرم|دخترم|خانواده|دوستم(?! ?دار)( |$|؟)/g],
    [0, /عشق|عاشق|دوستم دار|دوست(ش|شون)? دارم|رابطه|دلبر|معشوق|شوهرم|زنم|همسرم|پارتنر/g], [10, /حالم|دلم گرفته|دلتنگ|نگران|اضطراب|غمگین|آرام(ش)?|ناراحت|خسته|تنها/g]
  ];
  var HURT = /خودکشی|خودم ?(را|رو|و) (بکشم|می ?کشم)|خودمو (بکشم|می ?کشم)|(نمی ?خواهم|نمی ?خوام) (دیگر |دیگه )?زنده|به زندگی(م|ام)? پایان/;
  function guess(t) {
    t = String(t || '').replace(/\u200c/g, ' ').replace(/ي/g, 'ی').replace(/ك/g, 'ک'); var b = -1, h = 0;
    RX.forEach(function (r) { var m = t.match(r[1]); if (m && m.length > h) { h = m.length; b = r[0]; } }); return b;
  }

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  var $ = function (id) { return document.getElementById(id); };

  function css() {
    if ($('hz-css')) return; var s = el('style'); s.id = 'hz-css'; s.textContent = `
.hz-nas{font-family:MorvaTitle,Vazirmatn,sans-serif;font-weight:400}
/* نیت */
.hzt{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0 16px}
.hzt button{min-height:46px;border-radius:14px;border:1px solid var(--line);background:var(--glass);font-size:14px;transition:background .2s,color .2s}
.hzt button[aria-checked=true]{background:linear-gradient(180deg,var(--gold3),var(--gold2));color:#1a1405;font-weight:800;border-color:var(--gold2)}
#s-hz textarea{min-height:92px;margin:0;font-size:16px;line-height:1.9;border-radius:16px;padding:12px 14px}
#s-hz .q{margin:10px 2px 0;min-height:1.9em;color:var(--gold2);font-size:14px}
#s-hz .care{margin:12px 0;padding:14px 16px;border-radius:16px;border:1px solid var(--gold2);line-height:2}
/* دیوان */
#s-hzbook{text-align:center;-webkit-user-select:none;user-select:none}
.bkw{height:min(56vh,440px);display:grid;place-items:center;perspective:1500px;touch-action:none;overflow:hidden;margin:0 -16px}
.bk{position:relative;width:min(56vw,226px);aspect-ratio:.667;transform-style:preserve-3d;transition:transform .7s var(--ease);touch-action:none;-webkit-touch-callout:none;display:block}
.bk::before{content:"";position:absolute;inset:-34px;border-radius:50%;background:radial-gradient(closest-side,rgba(245,217,139,.34),transparent);opacity:.45;transition:opacity .6s}
.bk.on::before,.bk.wait::before{opacity:1}
.bk>i{position:absolute;inset:0;display:block;border-radius:12px 5px 5px 12px;transform-origin:100% 50%;-webkit-backface-visibility:visible}
.bk .back{background:#0a1a4c;border:1px solid #a8842c;box-shadow:0 26px 44px rgba(0,0,0,.55)}
.bk .leaf{inset:5px 3px 5px 6px;background:linear-gradient(270deg,#cdb989 0,#f5ead0 9%,#fbf4e2 60%,#eadbb8);border-radius:8px 3px 3px 8px}
.bk .leaf::after{content:"";position:absolute;inset:12% 16% 12% 14%;background:repeating-linear-gradient(180deg,rgba(92,66,20,.34) 0 1.5px,transparent 1.5px 15px);-webkit-mask:linear-gradient(90deg,#000 44%,transparent 44% 56%,#000 56%);mask:linear-gradient(90deg,#000 44%,transparent 44% 56%,#000 56%)}
.bk .cov{background:radial-gradient(120% 90% at 30% 10%,#2c4bb0,#14286f 48%,#0a1746);border:1px solid #d9b04a;transition:transform .8s var(--ease);display:grid;place-items:center;overflow:hidden}
.bk .cov img{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none}
.bk.on,.bk.wait{transform:translateX(-46%) rotateX(9deg) scale(.8)}
.bk.on .cov,.bk.wait .cov{transform:rotateY(158deg)}
.bk .cov>*{transition:opacity .12s .22s}.bk.on .cov>*,.bk.wait .cov>*{opacity:0}
.bk.on .fly{animation:hzfly .62s linear infinite}.bk .fly{opacity:0}.bk.on .fly{opacity:1}
.bk .f2{animation-delay:-.155s!important}.bk .f3{animation-delay:-.31s!important}.bk .f4{animation-delay:-.465s!important}
@keyframes hzfly{0%{transform:rotateY(2deg)}100%{transform:rotateY(154deg)}}
.hzmsg{font-size:16.5px;line-height:2;margin:2px auto 0;max-width:19em;min-height:4em;text-wrap:balance}
/* پاسخ */
.hzr{animation:enter .6s var(--ease) both}
.hzr .top1{text-align:center;padding:4px 0 2px}
.hzr .mat{font-size:21px;line-height:2.35;color:var(--gold3);margin:0;text-wrap:balance}
.hzr h2{font-size:22px;margin:2px 0 0;text-wrap:balance}
.hzr .src{color:var(--mut);font-size:12.5px;margin:4px 0 0}
.hzr .player{position:sticky;top:calc(8px + env(safe-area-inset-top));z-index:6;margin:14px 0 4px;background:rgba(10,20,56,.93);box-shadow:0 8px 22px rgba(0,0,0,.35)}
.hzr .voice{text-align:center}
.hzc{margin-top:14px;padding:16px;border-radius:var(--r);background:var(--glass);border:1px solid var(--line)}
.hza{background:linear-gradient(170deg,rgba(212,175,55,.17),rgba(16,30,82,.6) 60%);border-color:rgba(245,217,139,.5);padding-top:12px}
.hza .tabs{display:flex;gap:6px;overflow-x:auto;margin:0 -16px 12px;padding:2px 16px 4px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.hza .tabs::-webkit-scrollbar{display:none}
.hza .tabs button{flex:none;min-height:40px;padding:0 14px;border-radius:20px;border:1px solid var(--line);color:var(--mut);font-size:14px}
.hza .tabs button[aria-selected=true]{color:#1a1405;background:linear-gradient(180deg,var(--gold3),var(--gold2));border-color:var(--gold2);font-weight:800}
.vd{display:inline-block;font-weight:800;font-size:17px;padding:2px 16px;border-radius:20px;border:1.5px solid currentColor}
.vd.y{color:#9fe3b5}.vd.n{color:#ffb0a6}.vd.c{color:var(--gold2)}.vd.w{color:#b9c8ff}
.hza .an{font-size:18px;line-height:2;margin:10px 0 12px;font-weight:600}
.hza .ask{margin:10px 0 -4px;color:var(--mut);font-size:14.5px;line-height:1.9}
.hza .bt{display:block;width:100%;text-align:right;border-radius:14px;background:rgba(6,13,38,.5);padding:10px 14px;line-height:2;font-size:15px;color:var(--gold3)}
.hza .bt small{display:block;color:var(--mut);font-size:12.5px}
.hzp{padding:16px 10px 12px}
.hzp>p{margin:0 6px 8px;color:var(--mut);font-size:13px;text-align:center}
.by{border-radius:14px;transition:background .3s}
.by>button{display:block;width:100%;padding:9px 10px;font-size:16.5px;line-height:2;text-align:right}
.by>button span{display:block}.by>button span+span{text-align:left}
.by.k>button{color:var(--gold2);font-weight:600}
.by.t{background:rgba(245,217,139,.11)}
.by em{display:block;font-style:normal;font-size:12px;color:var(--gold2);text-align:center;font-weight:400}
.by.o{background:rgba(6,13,38,.55)}
.by dl{margin:0;padding:2px 14px 12px;font-size:14.5px;line-height:1.95}
.by dt{color:var(--gold2);margin-top:8px}.by dd{margin:0}.by dd+dd{color:#d3daf0}.by dd i{font-style:normal;color:var(--mut)}
.hzg{display:grid;gap:12px}.hzg h4,.hzd h4{margin:0;font-size:14px;color:var(--gold2)}.hzg p,.hzd p{margin:0;line-height:2;font-size:15.5px}
.hzd{padding:0 16px}.hzd summary{min-height:56px;display:flex;align-items:center;justify-content:space-between;font-weight:600;cursor:pointer;list-style:none}
.hzd summary::-webkit-details-marker{display:none}.hzd summary::after{content:"+";font-size:22px;color:var(--gold2)}.hzd[open] summary::after{content:"−"}
.hzd .hzg{padding-bottom:16px}
.hzj{text-align:center;margin:22px 8px 6px}.hzj .hz-nas{font-size:21px;line-height:2.4;color:var(--gold2);margin:0;text-wrap:balance}.hzj p{margin:6px 0 0;line-height:2}
@media (max-height:640px){.bkw{height:48vh}.bk{width:min(46vw,180px)}}
`;
    document.head.appendChild(s);
  }

  function cover() { return '<img src="art/hafez.webp" alt="">'; }   // جلد زرین مُروا

  /* ── نیت ── */
  function build() {
    css(); if ($('hzt').children.length) return;
    SHORT.forEach(function (t, i) { var b = el('button', '', t); b.setAttribute('role', 'radio'); b.setAttribute('aria-label', TOP[i]); b.onclick = function () { manual = topic !== i; topic = topic === i ? -1 : i; C.hap('sel'); chips(); }; $('hzt').appendChild(b); });
    $('hz-in').oninput = function () { if (manual) return; var g = guess(this.value); if (g !== topic) { topic = g; chips(); } };
    $('b-hz-go').onclick = go;
    $('hz-bk').innerHTML = '<i class="back"></i><i class="leaf"></i><i class="leaf fly"></i><i class="leaf fly f2"></i><i class="leaf fly f3"></i><i class="leaf fly f4"></i><i class="cov">' + cover() + '</i>';
    bindBook(); if (window.MorvaLive) MorvaLive.attach($('hz-bk').querySelector('.cov img'), 'hafez-x', 'emerald');
  }
  function chips() {
    Array.prototype.forEach.call($('hzt').children, function (b, i) { b.setAttribute('aria-checked', String(i === topic)); });
    $('hz-q').textContent = topic >= 0 ? ASK[topic] : ''; $('hz-kheyr').classList.toggle('hidden', topic !== 0 && topic !== 1);
  }
  function open() {
    build(); topic = -1; manual = false; S = null; busy = false; $('hz-in').value = ''; $('hz-care').classList.add('hidden'); chips(); C.reset();
    C.withPass('hafez', function () { C.show('s-hzp', true); if (warm) ready(); else MorvaPrelude.gate(function () { warm = true; ready(); }); });
  }
  /** همان آمادگیِ تاروت، روی زمرد؛ بعد نیت. */
  var warm = false, seen = false;
  function ready() {
    var first = !seen; seen = true;
    MorvaPrelude.run(first, function () { C.show('s-hz'); });
  }
  function intentText() { var t = $('hz-in').value.replace(/\s+/g, ' ').trim(); return ((topic >= 0 ? 'موضوع نیت: ' + TOP[topic] + '. ' : '') + t).slice(0, 300).trim(); }
  function go() {
    if (HURT.test($('hz-in').value.replace(/\u200c/g, ' '))) { $('hz-care').classList.remove('hidden'); $('hz-care').scrollIntoView({ block: 'center' }); return; }
    $('hz-care').classList.add('hidden'); C.hap('light'); $('hz-in').blur();
    C.withPass('hafez', function () { C.show('s-hzbook', true); prepare(); });
  }

  /* ── دیوان ── */
  function msg(t) { $('hz-msg').textContent = t; }
  function prepare() {
    var bk = $('hz-bk'), key = 'c' + C.rid(14), n = 0; S = null; busy = true; hold = null; bk.className = 'bk'; bk.disabled = true; $('b-hz-retry').classList.add('hidden');
    msg('نیتت را در دل بگو. مُروا دیوان را می‌آورد…');
    (function mk() {
      C.call({ action: 'create', deck: 'hafez', spread: 'one', p: 'auto', tempo: 'auto', reverse: false, create_key: key }, function (r) {
        S = r.session; busy = false; bk.disabled = false; msg('نیتت را در دل بگو، انگشتت را روی دیوان نگه دار و هر وقت دلت گفت، رها کن.'); C.hap('light');
      }, function (r) {
        if (soft(r) && ++n < 4) return setTimeout(mk, 900 * n);
        msg(r.msg || 'دیوان آماده نشد.'); retry(function () { n = 0; mk(); });
      });
    })();
  }
  function soft(r) { return r.error === 'network' || r.error === 'busy' || r.error === 'server'; }
  function retry(f) { var b = $('b-hz-retry'); b.classList.remove('hidden'); b.onclick = function () { b.classList.add('hidden'); msg('یک لحظه…'); f(); }; }
  function bindBook() {
    var b = $('hz-bk'), byKey = false;
    function start(ts) { if (!S || busy || hold) return; hold = { ts: ts, t: null }; b.className = 'bk on'; msg('ورق می‌خورد… هر وقت دلت گفت، رها کن.'); var gap = 170; (function tick() { if (!hold) return; C.buzz(.35); gap = Math.max(85, gap * .96); hold.t = setTimeout(tick, gap); })(); }
    function stop() { if (hold) clearTimeout(hold.t); hold = null; }
    function end(ts) {
      if (!hold) return; var us = Math.round(1000 * (ts - hold.ts)); stop();
      if (!(us >= 500000)) { b.className = 'bk'; msg('کمی بیشتر نگه دار تا دیوان ورق بخورد.'); return; }
      C.unlock(); draw(Math.min(us, 1700000000));
    }
    b.addEventListener('pointerdown', function (e) { if (!e.isPrimary || e.button) return; try { b.setPointerCapture(e.pointerId); } catch (x) {} start(e.timeStamp); });
    b.addEventListener('pointerup', function (e) { end(e.timeStamp); });
    b.addEventListener('pointercancel', function () { if (!hold) return; stop(); b.className = 'bk'; msg('دوباره انگشتت را روی دیوان نگه دار.'); });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    b.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); byKey = true; start(e.timeStamp); } });
    b.addEventListener('keyup', function (e) { if (byKey && (e.key === ' ' || e.key === 'Enter')) { byKey = false; end(e.timeStamp); } });
    b.addEventListener('click', function (e) { if (e.detail === 0 && !hold && !busy) { start(e.timeStamp); setTimeout(function () { end(performance.now()); }, 1200); } });   // صفحه‌خوان
    document.addEventListener('visibilitychange', function () { if (document.hidden && hold) { stop(); b.className = 'bk'; msg('هر وقت برگشتی، انگشتت را روی دیوان نگه دار.'); } });
  }
  function draw(us) {
    var body = { action: 'event', session_id: S.id, event_id: 'e' + S.next_seq + '-' + C.rid(8), seq: S.next_seq, expected_version: S.version, op: 'draw', active_us: us }, n = 0;
    busy = true; $('hz-bk').className = 'bk wait'; C.hap('heavy'); msg('همین صفحه. حافظ دارد می‌آید…');
    (function send() {
      C.call(body, function (r) {
        busy = false; remember(r.session.id, topic); C.hap('ok'); C.done(r.session, intentText());
      }, function (r) {
        if (soft(r) && ++n < 6) { msg('اتصال کند است؛ همان صفحه نگه داشته شده…'); return setTimeout(send, 800 * n); }
        msg(r.msg || 'غزل نرسید.');
        if (soft(r)) retry(function () { n = 0; send(); }); else if (r.error === 'stale' && r.session) { S = r.session; busy = false; $('hz-bk').className = 'bk'; } else retry(function () { C.withPass('hafez', prepare); });
      });
    })();
  }
  /** در این صفحه تا رسیدن جواب برگشت نیست، تا فالِ کشیده گم نشود. */
  function locked() { return !!(busy && S); }

  /* موضوع هر فال فقط روی همین گوشی می‌ماند، برای باز کردن دوباره از تاریخچه */
  function store() { try { return JSON.parse(localStorage.getItem('morva-hz') || '{}'); } catch (x) { return {}; } }
  function remember(id, t, title) { var o = store(), v = o[id] || {}; if (t != null) v.t = t; if (title) v.h = title; delete o[id]; o[id] = v; var k = Object.keys(o); while (k.length > 30) delete o[k.shift()]; try { localStorage.setItem('morva-hz', JSON.stringify(o)); } catch (x) {} }

  /* ── دادهٔ غزل ── */
  function parse(t) { var m = /^([\s\S]*?)\nMRV1 ([A-Za-z0-9_-]{22})(?: |$)/.exec(t || ''); return m ? { poem: m[1], key: m[2] } : { poem: t || '', key: '' }; }
  function b64(s) { s = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '=='); var a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
  function load(n, key) {
    if (cache[n]) return Promise.resolve(cache[n]);
    return fetch('hz/' + n + '.bin?v=1').then(function (r) { if (!r.ok) throw new Error('http'); return r.arrayBuffer(); }).then(function (buf) {
      return crypto.subtle.importKey('raw', b64(key), 'AES-GCM', false, ['decrypt']).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(buf, 0, 12) }, k, new Uint8Array(buf, 12)); });
    }).then(function (x) { return (cache[n] = JSON.parse(new TextDecoder().decode(x))); });
  }

  /* شمارهٔ ۱۰۰۰ به بالا = غزلِ نیساری که صدایش را نداریم؛ ۱۰۰۰ برداشته و شمارهٔ نیساری نشان داده می‌شود */
  function voiced(n) { return n < 1000; }
  function name(s) { return String(s || '').replace(/[0-9۰-۹]{4,}/, function (x) { var v = +x.replace(/[۰-۹]/g, function (c) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(c); }); return v > 1000 ? FA(v - 1000) : x; }); }

  /* ── نمای پاسخ ── */
  function view(d, sid) {
    css(); var p = parse(d.hafez.text), o = el('div', 'hzr hz'), head = el('div', 'top1'), body = el('div');
    var mat = el('p', 'mat hz-nas', p.poem.split('\n')[0]), h = el('h2', '', '') , src = el('p', 'src', name(d.fa));
    var pl = el('div', 'player'); pl.innerHTML = '<button class="pp" type="button" aria-label="پخش و توقف">' + MorvaIcon('play') + '</button><div class="bar" role="slider" aria-label="پیشرفت"><i></i></div><span class="tm"></span>';
    var note = el('div', 'voice'); note.id = 'voice-note';
    pl.classList.add('hidden'); note.classList.add('hidden');   // فقط وقتی صدا واقعاً رسید پیدا می‌شود
    add(o, add(head, mat, h, src), pl, note, body, el('p', 'end', CREDIT_TEXT));
    if (p.key) attempt(); else plain(p.poem);
    function attempt() {
      body.innerHTML = '<div class="skel" style="height:190px;margin-top:14px"></div><div class="skel" style="height:260px;margin-top:14px"></div>';
      load(d.hafez.n, p.key).then(function (g) { h.textContent = g.title; src.textContent = 'غزل ' + FA(g.n); remember(sid, null, g.title); body.innerHTML = ''; full(body, g, sid); },
        function () { plain(p.poem); var b = el('button', 'btn ghost', 'آوردن پاسخ و معنای بیت‌ها'); b.style.marginTop = '12px'; b.onclick = attempt; body.insertBefore(b, body.firstChild); });
    }
    function plain(t) {
      body.innerHTML = ''; var c = el('div', 'hzc poem', t); body.appendChild(c);
      if (!t) { c.textContent = '…'; fetch('hz/old.json?v=1').then(function (r) { return r.json(); }).then(function (j) { c.textContent = j[d.hafez.n] || 'متن این غزل در دسترس نیست.'; mat.textContent = (j[d.hafez.n] || '').split('\n')[0]; }, function () { c.textContent = 'متن این غزل در دسترس نیست.'; }); }
    }
    return o;
  }
  function heard() { var o = document.querySelector('.hzr'); if (!o) return; ['.player', '.voice'].forEach(function (c) { o.querySelector(c).classList.remove('hidden'); }); o.querySelector('.end').textContent = CREDIT; }
  /** بیت‌های خود حافظ دربارهٔ فال؛ متن: نیساری */
  function verse(a, b, n) { var v = el('blockquote', 'vs', a); v.appendChild(el('br')); v.appendChild(document.createTextNode(b)); v.appendChild(el('cite', '', 'غزل ' + FA(n))); return v; }
  function omen(good) { var w = el('div', 'om'); return good ? add(w, el('p', 'vh', 'حافظ هم فالی زد که درست درآمد:'), verse('روز هجران و شب فرقت یار آخر شد', 'زدم این فال و گذشت اختر و کار آخر شد', 146)) : add(w, el('p', 'vh', 'حافظ هم فال زد و امید شنید:'), verse('از غم هجر مکن ناله و فریاد که دوش', 'زده‌ام فالی و فریادرسی می‌آید', 211)); }
  function sec(t, x) { return add(el('div'), el('h4', '', t), el('p', '', x)); }
  function full(box, g, sid) {
    var cur = (store()[sid] || {}).t; if (cur == null) cur = -1;
    /* پاسخ نیت */
    var a = el('section', 'hzc hza'), tabs = el('div', 'tabs'), pane = el('div'); tabs.setAttribute('role', 'tablist'); pane.setAttribute('aria-live', 'polite');
    var order = [-1]; SHORT.forEach(function (_, i) { order.push(i); }); if (cur >= 0) { order.splice(order.indexOf(cur), 1); order.unshift(cur); }
    order.forEach(function (i) { var b = el('button', '', i < 0 ? 'کلی' : SHORT[i]); b.dataset.i = i; b.setAttribute('role', 'tab'); b.onclick = function () { cur = i; C.hap('sel'); remember(sid, i); C.topic(i < 0 ? '' : TOP[i]); paint(true); }; tabs.appendChild(b); });
    /* غزل */
    var pc = el('section', 'hzc hzp'), bs = []; pc.appendChild(el('p', '', 'روی هر بیت بزن تا معنایش باز شود.'));
    g.P.forEach(function (x, i) {
      var w = el('div', 'by' + (i + 1 === g.key ? ' k' : '')), b = el('button'), tag = el('em'), dl = null; b.setAttribute('aria-expanded', 'false');
      add(b, el('span', '', x[0]), el('span', '', x[1])); add(w, tag, b); w.tag = tag;
      b.onclick = function () {
        C.hap('sel'); var on = w.classList.toggle('o'); b.setAttribute('aria-expanded', String(on));
        if (dl) { dl.remove(); dl = null; } if (!on) return; dl = el('dl');
        [2, 3].forEach(function (k) { add(dl, el('dt', '', x[k - 2] + ' '), add(el('dd'), el('i', '', 'ظاهر: '), document.createTextNode(x[k][1])), add(el('dd'), el('i', '', 'باطن: '), document.createTextNode(x[k][2])), add(el('dd'), el('i', '', 'حس: '), document.createTextNode(x[k][0]))); });
        w.appendChild(dl);
      };
      bs.push(w); pc.appendChild(w);
    });
    function paint(user) {
      Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute('aria-selected', String(+b.dataset.i === cur)); });
      pane.innerHTML = ''; var t = cur >= 0 ? g.T[cur] : null, n = t ? t[2] : g.key;
      if (t) add(pane, el('span', 'vd ' + ({ 'بله': 'y', 'نه': 'n', 'صبر': 'w' }[t[0]] || 'c'), { 'بله': 'مساعد', 'نه': 'نامساعد' }[t[0]] || t[0]), el('p', 'an', t[1]));
      else add(pane, el('span', 'vd c', g.verdict.split(':')[0]), el('p', 'ask', 'شاید در دلت این است: «' + g.A.ppen + '»'), el('p', 'an', g.A.pniyat));
      var q = el('button', 'bt'); add(q, el('small', '', t ? 'بیتِ پشتوانهٔ این پاسخ' : 'بیتِ کلیدی این غزل'), el('span', '', g.P[n - 1][0] + ' / ' + g.P[n - 1][1]));
      q.onclick = function () { C.hap('light'); if (!bs[n - 1].classList.contains('o')) bs[n - 1].querySelector('button').click(); bs[n - 1].scrollIntoView({ behavior: document.body.classList.contains('reduce') ? 'auto' : 'smooth', block: 'center' }); };
      pane.appendChild(q); om.innerHTML = ''; om.appendChild(omen(t && t[0] === 'بله'));
      bs.forEach(function (w, i) { w.classList.toggle('t', i === n - 1); w.tag.textContent = i === n - 1 && t ? 'بیتِ پاسخِ تو' : i + 1 === g.key ? 'بیت کلیدی' : ''; });
      if (user && !C.reduced()) { pane.style.animation = 'none'; void pane.offsetWidth; pane.style.animation = 'enter .35s ease both'; }
    }
    add(a, tabs, pane); var om = el('section', 'omw');
    var A = g.A, way = add(el('section', 'hzc hzg'), sec('گام درست', A.gam), sec('پرهیز', A.parhiz), sec('زمان', A.zaman));
    function fold(t, L) { var d = el('details', 'hzc hzd'), w = el('div', 'hzg'); d.appendChild(el('summary', '', t)); L.forEach(function (x) { w.appendChild(sec(x[0], x[1])); }); d.appendChild(w); return d; }
    add(box, a, om, way, pc,
      fold('جانِ این غزل', [['روح غزل', A.ruh], ['هدف', A.hadaf], ['گره', A.gereh], ['نقطهٔ چرخش', A.charkh]]),
      fold('نگاه عمیق‌تر', [['حال درون تو', A.hal], ['تصمیم و سفر', A.tasmim], ['نمادها', A.namad], ['سیر غزل', A.seyr]]),
      add(el('div', 'hzj'), el('p', 'hz-nas', A.jan), el('p', '', A.porsesh)));
    paint(false);
    /* برگهٔ زرین با همین پاسخ؛ پیش از هر تفسیر ویژه هم آماده است */
    box.appendChild(MorvaSheet.button('btn ghost', function () {
      var t = cur >= 0 ? g.T[cur] : null, n = t ? t[2] : g.key, b = g.P[n - 1];
      return { kind: 'hafez', id: sid, sub: 'غزل ' + FA(g.n) + ' · ' + g.title, date: C.today(), poem: g.P.map(function (x) { return x[0] + '\n' + x[1]; }).join('\n'),
        sections: [[t ? 'پاسخ نیت تو · ' + TOP[cur] : 'پیام این غزل', t ? ({ 'بله': 'مساعد', 'نه': 'نامساعد' }[t[0]] || t[0]) + '؛ ' + t[1] : A.pniyat], ['بیتِ پشتوانه', b[0] + ' / ' + b[1]], ['گام درست', A.gam], ['پرهیز', A.parhiz], ['زمان', A.zaman], ['جانِ غزل', A.jan], ['پرسشی برای خودت', A.porsesh]],
        credit: CREDIT_TEXT, note: 'این غزل در لحظهٔ رها کردنِ دیوان برگزیده شد و دیگر عوض نشده است.' };
    }, C.call));
  }

  root.MorvaHafez = { init: function (c) { C = c; }, open: open, view: view, heard: heard, locked: locked, guess: guess, parse: parse, voiced: voiced, name: name, title: function (id) { return (store()[id] || {}).h || ''; }, topicOf: function (id) { var t = (store()[id] || {}).t; return t >= 0 ? 'موضوع نیت: ' + TOP[t] + '.' : ''; } };
})(window);
