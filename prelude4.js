/* مُروا · آمادگی پیش از هر فال: نور زنده روی سنگِ همان فال (لاجورد یا زمرد)، گوینده و پنج دقیقه نفس. یک کد برای تاروت و حافظ. */
var MorvaPrelude = (function () {
  'use strict';
  var sc = null, P = { pulse: function () {}, stone: 'lapis' }, B4 = MorvaBreath, FA = function (n) { return Number(n).toLocaleString('fa'); };
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  function css() {
    if (document.getElementById('pre-css')) return; var s = el('style'); s.id = 'pre-css'; s.textContent =
      '.scene{position:fixed;top:0;right:0;bottom:0;left:0;z-index:15;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:var(--t,env(safe-area-inset-top,0px)) 20px calc(20px + var(--b,env(safe-area-inset-bottom,0px)));touch-action:manipulation;user-select:none;-webkit-user-select:none;background:radial-gradient(70% 46% at 50% 42%,rgba(3,6,26,0),rgba(3,6,26,.82)),url(art/lapis-bg.webp) 50% 0/cover}.scene[data-stone=emerald]{background:radial-gradient(70% 46% at 50% 42%,rgba(1,13,10,0),rgba(1,13,10,.82)),url(art/emerald-bg.webp) 50% 0/cover}' +
      /* سنگِ زنده زیر نور است؛ صفحهٔ پشت سر پنهان می‌شود، نه تیره */
      'body.lit .scene{background:none}html.inscene main,html.inscene .top{visibility:hidden}html.inscene{overflow:hidden}' +
      '.scene canvas.orb{position:static;z-index:0;display:block;width:min(96vw,62vh);height:auto;aspect-ratio:1;flex:none;margin:0;border-radius:0;background:none;box-shadow:none;animation:none}.scene canvas.orb::before,.scene canvas.orb::after{content:none}' +
      '.scene .cap{min-height:4.2em;max-width:20em;margin:0;text-align:center;font-size:21px;line-height:1.9;color:var(--txt);opacity:0;text-wrap:balance;text-shadow:0 1px 12px rgba(0,0,0,.75),0 0 2px rgba(0,0,0,.6)}.scene .cap.in{opacity:1;animation:capin 1.1s ease both}@keyframes capin{from{opacity:0;transform:translateY(8px);filter:blur(5px)}}' +
      '.scene .cnt{min-height:1.6em;color:var(--mut);font-size:14px;text-shadow:0 1px 8px #000}.scene .sc-t{position:absolute;z-index:4;top:calc(8px + var(--t,env(safe-area-inset-top,0px)));left:12px;right:12px;display:flex;justify-content:space-between}.scene .sc-t button{min-height:44px;min-width:44px;padding:4px 12px;color:var(--mut);font-size:14.5px}' +
      '.scene .start{position:absolute;z-index:3;top:0;right:0;bottom:0;left:0;width:100%;display:flex;align-items:flex-end;justify-content:center;padding-bottom:12vh;font:400 21px var(--tt,Vazirmatn,sans-serif);color:var(--gold2);background:none;border:0;text-shadow:0 1px 10px #000}' +
      '@media (max-height:500px){.scene{flex-direction:row;gap:24px}.scene canvas.orb{width:min(46vw,88vh)}.scene .cap{flex:0 1 18em}.scene .cnt{position:absolute;bottom:14px}}@media (prefers-reduced-motion:reduce){.scene .cap.in{animation:none}}';
    document.head.appendChild(s);
  }
  function light(v) { MorvaOrb.breath(v); if (window.MorvaLive && MorvaLive.focus) MorvaLive.focus(v); }
  function scene(skip) {
    close(); css(); MorvaOrb.stone(P.stone); var e = el('div', 'scene'); e.dataset.stone = P.stone; MorvaOrb.mount(e); var c = el('p', 'cap'), n = el('div', 'cnt'), t = el('div', 'sc-t'), k = el('button', '', 'رد شدن'); c.setAttribute('aria-live', 'polite');
    if (skip) { t.appendChild(k); k.onclick = function () { P.pulse(0.2); skip(); }; } e.appendChild(c); e.appendChild(n); e.appendChild(t); document.body.appendChild(e); document.documentElement.classList.add('locked', 'inscene');
    MorvaGuide.caption(c); MorvaOrb.level(MorvaGuide.level); sc = { e: e, n: n, live: true }; return sc;
  }
  function close() { if (!sc) return; sc.live = false; MorvaGuide.hush(); MorvaGuide.caption(null); MorvaGuide.bed(false); sc.e.remove(); sc = null; if (window.MorvaLive && MorvaLive.focus) MorvaLive.focus(null); document.documentElement.classList.remove('locked', 'inscene'); }
  function sleep(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function awake() { var w = null, off = false; try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (x) { w = x; if (off) x.release(); }, function () {}); } catch (e) {} return function () { off = true; try { if (w) w.release(); } catch (e) {} }; }
  async function breathe(me, sec, from) {
    var cues = ['drift', 'earth', 'light'], cp = me.e.querySelector('.cap'), rest = awake();
    function clear() { setTimeout(function () { if (me.live) { cp.classList.remove('in'); cp.textContent = ''; } }, 2600); }
    clear();
    var ok = await B4.run({ sec: sec, from: from || 0, cues: [90, 150, 240], alive: function () { return me.live; }, paused: function () { return document.hidden; }, light: light, pulse: P.pulse, air: MorvaGuide.air,
      cue: function (i) { MorvaOrb.warm(0.35 + 0.18 * i); MorvaGuide.say(cues[i]).then(function (d) { if (d) clear(); }); }, left: function (m) { me.n.textContent = m > 1 ? FA(m) + ' دقیقه' : 'کمی مانده'; } });
    rest(); me.n.textContent = ''; return ok;
  }
  /** آنچه کار فالگیر است را مُروا می‌گوید و می‌کند، آنچه کار پرسشگر است را از او می‌خواهد. */
  async function run(first, done, then) {
    var me = scene(null), G = MorvaGuide; G.draw(); light(0.3); MorvaOrb.warm(0.15); G.bed(true); G.preload(['cup', 'how', 'drift', 'earth', 'light', 'open'].concat(then || [], first ? 'sit' : 'back')); P.pulse(0.5);
    async function line(k, gap) { if (!me.live) return; await G.say(k); if (me.live) await sleep(gap || 700); }
    if (first) { await line('hello', 500); await line('sit', 2200); await line('trust', 900); } else await line('back', 500);
    var t0 = Date.now(); await line('cup', 700); await line('how', 500); if (me.live) await breathe(me, B4.LONG, (Date.now() - t0) / 1000);   // هر فال، همان پنج دقیقه (ص ۵۳۷)
    MorvaOrb.warm(0.85); await line('open', 900); if (sc !== me) return; close(); try { localStorage.setItem('morva_met', '1'); } catch (e) {} done();
  }
  /** نور منتظر لمس است؛ همان لمس اجازهٔ صدا را هم می‌گیرد. */
  function gate(tapped) {
    var me = scene(null), b = el('button', 'start', 'نور را لمس کن'), i = 0; light(0.42); MorvaOrb.warm(0.1); me.e.insertBefore(b, me.e.lastChild); b.onclick = function () { b.onclick = null; MorvaGuide.unlock(); tapped(); };
    (function idle() { if (!me.live) return; light((i++ % 2) ? 0.42 : 0.34); setTimeout(idle, 2600); })();
  }
  return { init: function (o) { for (var k in o) P[k] = o[k]; MorvaGuide.lines(MORVA_LINES); }, scene: scene, close: close, sleep: sleep, run: run, gate: gate, on: function () { return !!sc; } };
})();
