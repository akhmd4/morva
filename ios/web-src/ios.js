/* مُروا · پل آیفون. پیش از همهٔ فایل‌ها بار می‌شود و جای کتابخانهٔ تلگرام را می‌گیرد. */
(function () {
  'use strict';
  var I = window.__MORVA_IOS__ || { token: '', message: '' }, API = 'https://script.google.com/', KEY = 'morva_ai_ok';
  function post(o) { try { window.webkit.messageHandlers.morva.postMessage(o); } catch (e) {} }
  var LINK = 'https://akhmd4.github.io/morva/app/?a=' + (/hafez$/.test(I.bundle || '') ? 'h' : 't') + '&l=' + (document.documentElement.lang || 'fa').slice(0, 2);
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  window.MorvaIOS = { hap: function (i, k) { post({ t: 'hap', i: +i || 0.5, k: k || 'medium' }); }, retry: function () { post({ t: 'retry' }); }, message: I.message, data: data, date: date, file: function (b, n) { post({ t: 'file', b: b, n: n }); } };
  window.Telegram = { WebApp: { initData: I.token, initDataUnsafe: {}, platform: 'ios', version: '8.0', ready: function () {}, expand: function () {}, isVersionAtLeast: function () { return true; }, HapticFeedback: { impactOccurred: function (k) { window.MorvaIOS.hap(0.6, k); } } } };
  window.addEventListener('error', function (e) { post({ t: 'log', s: String(e.message) + ' @' + String(e.filename).split('/').pop() + ':' + e.lineno }); });
  try { Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: function () { post({ t: 'awake', on: true }); return Promise.resolve({ release: function () { post({ t: 'awake', on: false }); return Promise.resolve(); }, addEventListener: function () {} }); } } }); } catch (e) {}

  function date(day, full) { var o = {}; new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).formatToParts(new Date(day + 'T12:00:00Z')).forEach(function (x) { o[x.type] = x.value; }); return full ? o.weekday + ' ' + o.day + ' ' + o.month + ' ' + o.year : o.day + ' ' + o.month; }

  /* ── سرور: نشان آیفون به جای ورود تلگرام؛ هوش مصنوعی فقط با اجازه ── */
  var AI = { interpret: 1, interpret4: 1, daily_read: 1, stt4: 1 }, real = window.fetch.bind(window);
  function reply(o) { return Promise.resolve(new Response(JSON.stringify(o), { headers: { 'Content-Type': 'application/json' } })); }
  window.fetch = function (u, o) {
    if (typeof u !== 'string' || u.indexOf(API) !== 0) return real(u, o);
    var b = JSON.parse(o.body), a = b.req && b.req.action;
    if (a === 'share') { share(); return reply({ ok: true }); }
    if (AI[a] && get(KEY) !== '1') { consent(); return reply({ ok: false, error: 'consent', msg: 'برای این کار اجازهٔ تو لازم است. پس از انتخاب، دوباره بزن.' }); }
    b.auth = { ios: I.token }; o.body = JSON.stringify(b);
    return real(u, o).then(function (r) { r.clone().json().then(function (j) { if (j.error === 'auth') renew(); }).catch(function () {}); return r; });
  };
  /* نشان باطل شده: یک بار نشان تازه بگیر؛ پرچم نمی‌گذارد دور بیفتد */
  function renew() { try { if (sessionStorage.getItem('renew')) return; sessionStorage.setItem('renew', '1'); } catch (e) { return; } post({ t: 'reset' }); }
  function share() { var r = document.getElementById('reading'), s = r ? r.innerText.trim() : ''; post({ t: 'share', s: 'فال مُروا\n\n' + s.slice(0, 6000) + '\n\nبرای سرگرمی و تأمل شخصی.' + '\n' + LINK }); }

  /* ── App Store: گوشی خرید می‌کند، سرور رسید امضاشده را می‌سنجد، بعد خرید بسته می‌شود. رسیدِ ناتمام هر بار دوباره فرستاده می‌شود. ── */
  var PR = {}, asked = 0, loadCb = [], buyCb = null, busy = {}, pre = I.bundle ? I.bundle + '.' : '';
  function loaded() { asked = 2; loadCb.splice(0).forEach(function (f) { f(); }); }
  function send(rec, id, n) {   // rec: رسید اپل {jws} یا گوگل {data, sig}
    if (busy[id]) return; busy[id] = 1; if (buyCb) buyCb('wait');
    window.fetch(window.MORVA_API + '?api=1', { method: 'POST', body: JSON.stringify({ req: Object.assign({ action: 'shop', op: rec.jws ? 'apple' : 'google' }, rec) }) }).then(function (r) { return r.json(); }).then(function (r) {
      busy[id] = 0; if (r.ok && r.done || r.error === 'revoked') post({ t: 'store', op: 'finish', id: id });
      if (buyCb && (r.ok || !n)) { var f = buyCb; buyCb = null; f(r.ok ? 'ok' : 'err', r); }
    }).catch(function () { busy[id] = 0; if (n > 0) return setTimeout(function () { send(rec, id, n - 1); }, 2500); if (buyCb) { var f = buyCb; buyCb = null; f('err'); } });
  }
  /* یادآوریِ خودخواسته: اعلان محلیِ گوشی. متن را همین‌جا می‌دهیم تا به زبان کاربر باشد؛ چیزی به سرور نمی‌رود. */
  var remCb = null, NOTE = { body: 'کارت امروزت منتظر است. یک نفس، یک بُر، یک کارت.', week: 0, days: [] };
  function remind(h, ok, bad) { remCb = [h, ok, bad]; post({ t: 'remind', h: h, body: NOTE.body, week: NOTE.week, days: h ? NOTE.days : [] }); }
  window.MorvaIOS._remind = function (r) { var c = remCb; remCb = null; if (r) set('morva_rem', String(c ? c[0] : 0)); if (c) r ? c[1]() : c[2]({ msg: 'اعلان‌ها بسته است. در تنظیمات گوشی برای مُروا روشنش کن.' }); };
  window.MorvaIOS._store = function (m) {
    if (m.op === 'products') { m.list.forEach(function (x) { PR[x.id] = x; }); loaded(); }
    if (m.op === 'tx') send(m.jws ? { jws: m.jws } : { data: m.data, sig: m.sig }, m.id, buyCb ? 3 : 0);
    if (m.op === 'bought' && buyCb) { var f = buyCb; buyCb = null; f(m.st); }
  };
  window.MorvaIOS.store = {
    remind: I.remind ? remind : null, rem: function () { return I.remind ? +get('morva_rem') || 0 : 0; },
    price: function (k) { return PR[pre + k] ? PR[pre + k].price : '…'; }, val: function (k) { return PR[pre + k] ? PR[pre + k].value : 0; },
    load: function (packs, f) { if (asked === 2 && Object.keys(PR).length) return f(); loadCb.push(f); if (asked === 1) return; asked = 1; var ids = []; Object.keys(packs).forEach(function (i) { packs[i].forEach(function (x) { ids.push(pre + x[2]); }); }); post({ t: 'store', op: 'load', ids: ids }); setTimeout(function () { if (asked === 1) { loaded(); asked = 0; } }, 7000); },
    buy: function (k, tag, f) { if (!PR[pre + k]) { asked = 0; return f('price'); } buyCb = f; post({ t: 'store', op: 'buy', p: pre + k, a: tag }); }
  };

  /* ── برگه‌ها ── */
  function sheet(title, paras, btns) {
    var old = document.getElementById('ios-sheet'); if (old) old.remove();
    var w = document.createElement('div'), p = document.createElement('div'), h = document.createElement('h2'); w.id = 'ios-sheet'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); h.id = 'ios-h'; w.setAttribute('aria-labelledby', 'ios-h');
    h.textContent = title; p.className = 'p'; p.appendChild(h);
    paras.forEach(function (t) { var e = document.createElement('p'); e.textContent = t; p.appendChild(e); });
    btns.forEach(function (b, i) { var e = document.createElement('button'); e.type = 'button'; e.textContent = b[0]; e.className = i ? 'q' : 'g'; e.onclick = function () { w.remove(); b[1](); }; p.appendChild(e); });
    w.appendChild(p); document.body.appendChild(w); h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true });
  }
  function consent() {
    sheet('اجازه برای تفسیر', ['تفسیر را هوش مصنوعی می‌نویسد. برای این کار کارت‌ها و پرسشی که می‌نویسی به سرویس‌های هوش مصنوعیِ شرکت‌های دیگر، از جمله در آمریکا، فرستاده می‌شود.', 'اگر به جای نوشتن حرف بزنی، صدایت هم فقط برای نوشته شدن به همین سرویس‌ها می‌رود.', 'نام، شماره و مکانت گرفته نمی‌شود. بهتر است در پرسش نام کامل کسی را ننویسی.', 'بی این اجازه هم می‌توانی کارت بکشی و معنای کارت‌ها را ببینی.'],
      [['اجازه می‌دهم', function () { set(KEY, '1'); }], ['بدون هوش مصنوعی', function () { set(KEY, '0'); }]]);
  }
  function data() {
    var on = get(KEY) === '1';
    sheet('حریم خصوصی و داده‌ها', ['مُروا بدون نام و بدون حساب کار می‌کند. سرور فقط یک شناسهٔ تصادفی، کارت‌ها و تفسیر فال‌هایت را نگه می‌دارد و پس از ۳۰ روز پاک می‌کند.', 'متن پرسش ذخیره نمی‌شود و تبلیغ و ردیابی نداریم.', 'هوش مصنوعی: ' + (on ? 'روشن است.' : 'خاموش است.')],
      [['بستن', function () {}], [on ? 'اجازهٔ هوش مصنوعی را پس می‌گیرم' : 'اجازهٔ هوش مصنوعی', on ? function () { set(KEY, '0'); } : consent], ['همهٔ داده‌هایم را پاک کن', wipe]]);
  }
  function wipe() {
    sheet('همه چیز پاک شود؟', ['همهٔ فال‌ها از سرور و همهٔ تنظیم‌ها از این گوشی پاک می‌شود. برگشت ندارد. فال‌هایی که خریده‌ای و هنوز باز نکرده‌ای می‌ماند.'], [['نه، نگه دار', function () {}], ['بله، پاک کن', function () {
      real(window.MORVA_API + '?api=1', { method: 'POST', body: JSON.stringify({ auth: { ios: I.token }, req: { action: 'erase' } }) }).then(function (r) { return r.json(); }).then(function (r) { if (!r.ok) throw 0; if (I.remind) post({ t: 'remind', h: 0 }); try { localStorage.clear(); } catch (e) {} post({ t: 'retry' }); }).catch(function () { sheet('پاک نشد', ['به سرور نرسیدم. چیزی پاک نشده است.'], [['باشه', function () {}]]); });
    }]]);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var m = document.getElementById('ios-msg'); if (m && I.message) m.textContent = I.message; var r = document.getElementById('ios-retry'); if (r) r.onclick = window.MorvaIOS.retry; var d = document.getElementById('ios-data'); if (d) d.onclick = data;
    if (I.token && get(KEY) === null) consent(); if (I.token) setTimeout(function () { post({ t: 'store', op: 'flush' }); }, 1500);
  });
})();
