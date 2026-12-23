/* مُروا · لایهٔ حسِ بُر زدن (نسخهٔ ۴). بدون هیچ تماس شبکه‌ای. هسته در مرورگر و Node یکسان است. */
(function (root) {
  'use strict';
  var MAX_PASSES = 1500;                                   // سقف موتور ۲۰۰۰ است
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function med(a) { if (!a.length) return 0; var b = a.slice().sort(function (x, y) { return x - y; }); return b[b.length >> 1]; }
  function mad(a, m) { return med(a.map(function (x) { return Math.abs(x - m); })); }

  /* دامنهٔ خودکار، برای وقتی تنظیم شخصی نداریم */
  function Range(floor, abs) { this.f = floor; this.abs = abs; this.lo = Infinity; this.hi = -Infinity; this.set = {}; this.n = 0; }
  Range.prototype.push = function (x) {
    var q = Math.round(x * 50); if (!this.set[q]) { this.set[q] = 1; this.n++; }
    if (x < this.lo) this.lo = x; if (x > this.hi) this.hi = x;
    var r = Math.max(this.hi - this.lo, this.abs ? this.f : this.f * Math.max(this.lo, 1e-6));
    return clamp((x - this.lo) / r);
  };

  /* از نمونه‌های «آرام» و «محکم»، نشانه‌ای را برمی‌گزیند که این دو را واقعاً از هم جدا کند */
  function calibrate(soft, firm) {
    var best = { src: 'rub', sep: 0 };
    [['p', 0.04, true], ['a', 0.08, false]].forEach(function (k) {
      var s = soft.map(function (o) { return o[k[0]]; }), f = firm.map(function (o) { return o[k[0]]; });
      if (s.length < 5 || f.length < 5) return;
      var ms = med(s), mf = med(f), d = mf - ms, need = k[2] ? k[1] : k[1] * Math.max(ms, 1e-6);
      if (d < need) return;
      var sep = d / (mad(s, ms) + mad(f, mf) + need);
      if (sep > 0.6 && sep > best.sep) best = { src: k[0], lo: ms, hi: mf, sep: sep };
    });
    return best;
  }

  /* شدتِ یک شست، ۰ تا ۱ */
  function Thumb() { this.cal = null; this.P = new Range(0.3, true); this.A = new Range(0.45, false); this.up(); }
  Thumb.prototype.up = function () { this.down = false; this.I = 0; this.base = 0; this.spd = 0; this.last = null; this.raw = null; };
  Thumb.prototype.push = function (e) {                    // e = {p,w,h,x,y,t}
    var a = Math.sqrt(Math.max(1, e.w) * Math.max(1, e.h)); this.raw = { p: e.p, a: a };
    var pn = this.P.push(e.p), an = this.A.push(a), c = this.cal;
    if (this.last) { var dt = e.t - this.last.t; if (dt > 0) this.spd = 0.7 * this.spd + 0.3 * Math.hypot(e.x - this.last.x, e.y - this.last.y) / dt * 1000; }
    if (!this.last || e.t > this.last.t) this.last = { x: e.x, y: e.y, t: e.t };
    if (c) { this.src = c.src; this.base = c.src === 'rub' ? 0 : clamp((this.raw[c.src] - c.lo) / (c.hi - c.lo)); }
    else { this.src = this.P.n >= 5 ? 'p' : this.A.n >= 5 ? 'a' : 'rub'; this.base = this.src === 'p' ? pn : this.src === 'a' ? an : 0; }
    this.set();
  };
  Thumb.prototype.set = function () { this.I = this.down ? Math.max(this.base, clamp(this.spd / 900)) : 0; };
  Thumb.prototype.tick = function (t, dt) { if (this.last && t - this.last.t > 80) this.spd *= Math.exp(-dt * 8); this.set(); };

  function rate(I) { return 0.8 + 7.2 * Math.pow(clamp(I), 1.2); }   // بُر در ثانیه برای هر طرف

  /* یک بُر: فشارِ همان شست تعداد بسته‌ها را زیاد می‌کند، فرقِ دو شست بزرگی تکه را */
  function makePass(n, I, dif, rnd) {
    var c = Math.round(n * (0.12 + 0.45 * clamp(dif)) * (0.8 + 0.4 * rnd())); c = Math.max(1, Math.min(n - 1, c));
    var m = Math.max(1, Math.min(c, 2 + Math.floor(4 * clamp(I) + rnd()))), cut = {}, k = 0;
    while (k < m - 1) { var x = 1 + Math.floor(rnd() * (c - 1)); if (!cut[x]) { cut[x] = 1; k++; } }
    var xs = Object.keys(cut).map(Number).sort(function (a, b) { return a - b; }).concat(c), p = [], prev = 0;
    xs.forEach(function (x) { p.push(x - prev); prev = x; });
    return { t: 'pass', p: p };
  }

  /* هر طرف ضرباهنگ خودش را دارد؛ فشارِ ناگهانی بی‌درنگ ضربه می‌دهد */
  function Shuffler(n, onPass, rnd) {
    this.n = n; this.on = onPass; this.rnd = rnd || Math.random; this.ops = []; this.L = new Thumb(); this.R = new Thumb();
    this.st = { L: { acc: 0, I0: -1, t: -1e9 }, R: { acc: 0, I0: -1, t: -1e9 } }; this.mirror = false; this.was = false;
  }
  Shuffler.prototype.active = function () { return this.mirror ? this.L.down || this.R.down : this.L.down && this.R.down; };
  Shuffler.prototype.full = function () { return this.ops.length >= MAX_PASSES; };
  Shuffler.prototype.beat = function (side, now, evT) {
    if (this.full()) return; var s = this.st[side], I = this[side].I, op = makePass(this.n, I, Math.abs(this.L.I - this.R.I), this.rnd);
    s.acc = 0; s.I0 = I; s.t = now; this.ops.push(op); this.on(op, side, I, evT);
  };
  Shuffler.prototype.sides = function () { var t = this; return ['L', 'R'].filter(function (k) { return t[k].down; }); };
  Shuffler.prototype.event = function (now, evT) {          // در خود رویداد لمس، نه در فریم بعد
    var on = this.active(), t = this; if (!on) { this.was = false; return; }
    if (!this.was) { this.was = true; this.sides().forEach(function (k) { t.st[k].acc = k === 'L' && !t.mirror ? 0.5 : 0; }); this.beat(this.R.down ? 'R' : 'L', now, evT); return; }
    this.sides().forEach(function (k) { var s = t.st[k]; if (t[k].I < s.I0) s.I0 = Math.max(t[k].I, s.I0 - 0.05); if (t[k].I - s.I0 > 0.25 && now - s.t >= 60) t.beat(k, now, evT); });
  };
  Shuffler.prototype.tick = function (now, dt) {
    this.L.tick(now, dt); this.R.tick(now, dt); if (!this.active()) { this.was = false; return; } if (!this.was) return;
    var t = this; this.sides().forEach(function (k) { var s = t.st[k]; s.acc += rate(t[k].I) * dt; if (s.acc >= 1) t.beat(k, now, null); });
  };
  Shuffler.prototype.rate = function () { var t = this; return this.active() ? this.sides().reduce(function (s, k) { return s + rate(t[k].I); }, 0) : 0; };

  /* لرزش: پل خودِ تلگرام (بی‌نیاز از بار شدن telegram.org) ← کتابخانهٔ تلگرام ← مرورگر. در اندروید لرزانندهٔ مرورگر هم هم‌زمان کار می‌کند. */
  function Haptic(win) {
    var tg = win.Telegram && win.Telegram.WebApp, nav = win.navigator || {}, l = [], px = win.TelegramWebviewProxy, known = tg && tg.platform && tg.platform !== 'unknown';
    this.px = px && typeof px.postEvent === 'function' ? px : null;
    if (this.px || (known && tg.HapticFeedback && (!tg.isVersionAtLeast || tg.isVersionAtLeast('6.1')))) l.push('telegram');
    this.vib = typeof nav.vibrate === 'function' && nav.maxTouchPoints > 0; if (this.vib) l.push('vibrate');
    l.push('sound'); this.l = l; this.i = 0; this.tg = tg; this.nav = nav; this.t = -1e9;
  }
  Haptic.prototype.impact = function (kind) { if (this.px) this.px.postEvent('web_app_trigger_haptic_feedback', JSON.stringify({ type: 'impact', impact_style: kind })); else this.tg.HapticFeedback.impactOccurred(kind); };
  Haptic.prototype.name = function () { return this.l[this.i]; };
  Haptic.prototype.next = function () { if (this.i < this.l.length - 1) this.i++; return this.name(); };
  /** «فقط صدا» هرگز ماندگار نیست: یک «نه» قدیمی نباید لرزش را برای همیشه خاموش کند. */
  Haptic.prototype.use = function (n) { var k = this.l.indexOf(n); if (k >= 0 && n !== 'sound') this.i = k; };
  Haptic.prototype.style = function (I) { return I < 0.2 ? 'soft' : I < 0.4 ? 'light' : I < 0.6 ? 'medium' : I < 0.8 ? 'rigid' : 'heavy'; };
  /** kind: جنس ضربه برای نفس؛ بدون آن از روی شدت انتخاب می‌شود. */
  Haptic.prototype.fire = function (I, now, kind) {
    if (now - this.t < 40) return false; this.t = now;
    try { var n = this.name(); if (n === 'sound') return false;
      if (n === 'telegram') this.impact(kind || this.style(I));
      if (this.vib) this.nav.vibrate(Math.round(kind ? 14 + 46 * clamp(I) : 10 + 30 * clamp(I)));
      return true; } catch (e) { return false; }
  };

  var api = { MAX_PASSES: MAX_PASSES, Thumb: Thumb, Shuffler: Shuffler, Haptic: Haptic, calibrate: calibrate, makePass: makePass, rate: rate };
  if (typeof module !== 'undefined') module.exports = api; else root.MorvaFeel = api;
})(typeof window !== 'undefined' ? window : this);
