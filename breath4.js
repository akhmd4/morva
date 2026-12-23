/* مُروا · نفس ۶-۳-۱-۱۲ (Holistic Tarot، ص ۵۳۷): نور، صدای نفس و لرزش از یک ساعت؛ با چشم بسته هم روشن است کجای نفسی. */
(function (root) {
  'use strict';
  var U = 600, IN = 6, HOLD = 9, SIP = 10, END = 22, LONG = 300, SHORT = 26;
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return 0.5 - 0.5 * Math.cos(Math.PI * x); }
  /** t: جای ما در یک نفس، بر حسب شماره (۰ تا ۲۲) → اندازهٔ نور */
  function light(t) { return t < IN ? 0.3 + 0.62 * ease(t / IN) : t < HOLD ? 0.92 : t < SIP ? 0.92 + 0.08 * ease(t - HOLD) : 1 - 0.7 * ease((t - SIP) / (END - SIP)); }
  function phase(t) { return t < IN ? 'in' : t < HOLD ? 'hold' : t < SIP ? 'sip' : 'out'; }
  /** لرزش مثل موج، نه تپش‌های جدا. دو بافت جدا تا هر لحظه‌اش با چشم بسته معلوم باشد:
   *  دم: ضربه‌های تیز که پشت هم فشرده‌تر و محکم‌تر می‌شوند. نگه‌داشتن: سکوت. دمِ آخر: دو کوبش محکم.
   *  بازدم: موجی گرد که از اوج آغاز می‌شود و آرام‌آرام کم‌جان و دورتر می‌شود تا خاموشی. هر خانه: [شماره، شدت، جنس] */
  var PULSES = (function () {
    var L = [], t = 0, x;
    while (t < IN - 0.1) { x = t / IN; L.push([t, 0.2 + 0.8 * x, x < 0.22 ? 'light' : x < 0.5 ? 'medium' : x < 0.78 ? 'rigid' : 'heavy']); t += (260 - 175 * Math.pow(x, 0.8)) / U; }
    L.push([HOLD, 1, 'heavy'], [HOLD + 0.2, 1, 'heavy']); t = SIP + 0.25;
    while (t < END - 0.8) { x = (t - SIP) / (END - SIP); L.push([t, 0.9 * (1 - x) + 0.06, x < 0.2 ? 'heavy' : x < 0.45 ? 'medium' : 'soft']); t += (105 + 620 * Math.pow(x, 1.5)) / U; }
    return L;
  })();
  /** o: {sec, light(v), pulse(I), air(kind, sec), cue(i), left(sec), alive(), ready(), cues:[sec…], now()} → Promise(true اگر تا پایان رفت) */
  function run(o) {
    var now = o.now || function () { return performance.now(); }, last = now(), el = o.from || 0, c = 0, pi = 0, ph = '', q = 0, cues = o.cues || [], lm = -1;
    while (q < cues.length && cues[q] <= el) q++;
    return new Promise(function (ok) {
      (function step() {
        if (!o.alive()) { o.air(); return ok(false); }
        if (o.ready()) { o.air(); return ok(true); }
        var t = now(), dt = Math.min(400, t - last); last = t; el += dt / 1000; c += dt / U;     // وقتی صفحه پنهان است ساعت نفس می‌ایستد
        if (c >= END) { if (el >= o.sec) { o.light(0.3); o.air(); return ok(true); } c -= END; pi = 0; ph = ''; if (q < cues.length && el >= cues[q]) o.cue(q++); }
        var p = phase(c); if (p !== ph) { ph = p; if (p === 'in') o.air('in', IN * U / 1000); else if (p === 'out') o.air('out', (END - SIP) * U / 1000); }
        o.light(light(c)); while (pi < PULSES.length && PULSES[pi][0] <= c) { if (c - PULSES[pi][0] < 0.15) o.pulse(PULSES[pi][1], PULSES[pi][2]); pi++; }
        var m = Math.max(0, Math.ceil((o.sec - el) / 60)); if (m !== lm) { lm = m; o.left(m); }
        setTimeout(step, 12);
      })();
    });
  }
  var api = { U: U, END: END, LONG: LONG, SHORT: SHORT, light: light, phase: phase, PULSES: PULSES, run: run }; if (typeof module !== 'undefined') module.exports = api; else root.MorvaBreath = api;
})(typeof window !== 'undefined' ? window : this);
