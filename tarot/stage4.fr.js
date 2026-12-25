
var MorvaStage = (function () {
  'use strict';
  var F = MorvaFeel, KEY = 'morva_feel_v2', $ = function (q) { return root.querySelector(q); }, root, S, H = new F.Haptic(window), pads, ids = { L: null, R: null }, mode = 'off', skipCal = false, cal, cb, prev = 0, flying = [], N = 78, want = false, AC, noise, sound = true, lastSay;
  var fa = function (x) { return Number(x).toLocaleString('fr-FR', { maximumFractionDigits: 1 }); };
  function store(v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(KEY) || 'null'); localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { return null; } }
  function tgReady() { var h = new F.Haptic(window); if (h.l[0] === 'telegram') { H = h; var c = store(); if (c && c.hap) H.use(c.hap); } }

  function unlock() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); if (!noise) { noise = AC.createBuffer(1, AC.sampleRate * 0.2 | 0, AC.sampleRate); var d = noise.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } } catch (e) {} }
  function env(t, p, len) { var g = AC.createGain(); g.gain.setValueAtTime(p, t); g.gain.exponentialRampToValueAtTime(0.0008, t + len); return g; }
  function swish(m, I, pan) {
    if (!AC || !sound || AC.state !== 'running') return;
    try { var out = AC.destination, t = AC.currentTime; if (AC.createStereoPanner) { var p = AC.createStereoPanner(); p.pan.value = pan; p.connect(out); out = p; }
      for (var j = 0; j < m; j++) { var s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = env(t + j * 0.05 / m, (0.1 + 0.3 * I) / Math.sqrt(m), 0.03 + 0.03 * (1 - I)); s.buffer = noise; f.type = 'bandpass'; f.frequency.value = 1800 + 2600 * I; f.Q.value = 0.8; s.connect(f); f.connect(g); g.connect(out); s.start(t + j * 0.05 / m, Math.random() * 0.1, 0.08); }
      var only = H.name() === 'sound', o = AC.createOscillator(), b = env(t, (only ? 0.5 : 0.15) * (0.4 + 0.6 * I), 0.06); o.frequency.value = only ? 150 : 90; o.connect(b); b.connect(out); o.start(t); o.stop(t + 0.07); } catch (e) {}
  }
  
  function tap(I, pan) { unlock(); H.fire(I, performance.now()); swish(2, I, pan || 0); }

  
  function pulse(I, kind) { H.fire(I, performance.now(), kind); }

  var MIN = 12;                                               
  function onPass(op, side, I) { var now = performance.now(); H.fire(I, now); swish(op.p.length, I, side === 'R' ? 0.7 : -0.7);
    flying = flying.filter(function (f) { return f.side !== side; }); flying.push({ side: side, p: op.p, c: op.p.reduce(function (a, b) { return a + b; }, 0), t0: now, dur: Math.max(110, Math.min(420, 850 / F.rate(I))) }); }
  function off(k) { ids[k] = null; S[k].up(); pads[k].classList.remove('on'); refresh(); }
  function allOff() { if (S) { off('L'); off('R'); } }
  function refresh() { if (mode === 'play') { var on = S.active(); var m = MIN - S.ops.length; $('.st-ok').disabled = m > 0 || on; if (!on) say(!S.ops.length ? hint() : m > 0 ? 'Encore <b>' + fa(m) + '</b> fois pour bien mélanger le jeu.' : '<b>' + fa(S.ops.length) + '</b> fois mélangé. Continue, ou touche « Assez ».'); } }
  function say(h) { if (h !== lastSay) { lastSay = h; $('.st-msg').innerHTML = h; } }
  function hint() { return [S.L.cal, S.R.cal].some(function (x) { return x && x.src === 'rub'; }) ? 'Ce téléphone ne sent pas la pression : <b>frotte</b> tes pouces sur les deux zones.' : 'Garde les deux pouces <b>en même temps</b> sur les deux zones. Plus fort, plus vite.'; }

  function build() {
    root = document.createElement('div'); root.className = 'stage4'; root.hidden = true;
    root.innerHTML = '<div class="st-in"><div class="st-top"><b class="st-t"></b><span><button type="button" class="st-x" hidden>Retour</button><button type="button" class="st-s" aria-label="Son">Son : activé</button><button type="button" class="st-c">Régler</button><button type="button" class="st-r">Paysage</button></span></div>' +
      '<div class="st-mid"><canvas></canvas><div class="st-pad" data-k="L"><i></i><span>Pouce gauche</span></div><button type="button" class="st-ok">Assez</button><div class="st-pad" data-k="R"><i></i><span>Pouce droit</span></div></div><div class="st-msg"></div><div class="st-card" hidden><div><p></p><span></span></div></div></div>';
    document.body.appendChild(root); pads = { L: $('[data-k=L]'), R: $('[data-k=R]') };
    Object.keys(pads).forEach(function (k) { var el = pads[k], o = k === 'L' ? 'R' : 'L';
      function feed(e) { S[k].push({ p: e.pressure, w: e.width, h: e.height, x: e.clientX, y: e.clientY, t: e.timeStamp }); if (S.mirror) S[o].I = S[k].I; if (mode === 'play') S.event(performance.now(), e.timeStamp); }
      el.addEventListener('pointerdown', function (e) { e.preventDefault(); if (ids[k] !== null) return; ids[k] = e.pointerId; S.mirror = e.pointerType === 'mouse'; S[k].up(); S[k].down = true; try { el.setPointerCapture(e.pointerId); } catch (x) {} el.classList.add('on'); unlock(); feed(e); refresh(); });
      el.addEventListener('pointermove', function (e) { if (e.pointerId === ids[k]) { e.preventDefault(); feed(e); } });
      ['pointerup', 'pointercancel'].forEach(function (n) { el.addEventListener(n, function (e) { if (e.pointerId === ids[k]) off(k); }); }); });
    addEventListener('blur', function () { if (mode !== 'off') allOff(); }); document.addEventListener('visibilitychange', function () { if (document.hidden && mode !== 'off') allOff(); });
    root.addEventListener('contextmenu', function (e) { e.preventDefault(); }); root.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false }); addEventListener('resize', layout);
    $('.st-r').onclick = function () { want = !want; this.textContent = want ? 'Portrait' : 'Paysage'; try { var T = H.tg; if (want && H.l[0] === 'telegram' && T.isVersionAtLeast('8.0') && /ios|android/.test(T.platform) && !T.isFullscreen) T.requestFullscreen(); } catch (e) {} layout(); };
    $('.st-s').onclick = function () { sound = !sound; this.textContent = sound ? 'Son : activé' : 'Son : coupé'; unlock(); }; $('.st-c').onclick = startCal;
    $('.st-ok').onclick = function () { if (mode !== 'play' || S.ops.length < MIN || S.active()) return; var o = S.ops, f = cb; mode = 'off'; root.hidden = true; document.documentElement.classList.remove('locked'); tap(0.6); f(o); };
  }
  function layout() { var r = want && innerHeight > innerWidth, s = $('.st-in').style; $('.st-in').classList.toggle('rot', r); s.width = r ? innerHeight + 'px' : ''; s.height = r ? innerWidth + 'px' : ''; s.transform = r ? 'translateX(' + innerWidth + 'px) rotate(90deg)' : ''; }

  function card(t, bs) { var c = $('.st-card'); c.hidden = !t; if (!t) return; c.querySelector('p').textContent = t; var b = c.querySelector('span'); b.textContent = ''; bs.forEach(function (x, i) { var e = document.createElement('button'); e.type = 'button'; e.textContent = x[0]; if (!i) e.className = 'g'; e.onclick = function () { unlock(); x[1](); }; b.appendChild(e); }); }
  function startCal() { allOff(); S.L.cal = S.R.cal = null; cal = { ph: 0, t: 0, h: 0, d: [{ L: [], R: [] }, { L: [], R: [] }] }; mode = 'cal'; $('.st-ok').disabled = true; card(); }
  function calTick(now, dt) { var T = ['doucement', 'fermement'][cal.ph];
    if (!S.active()) { if (cal.t) { cal.t = 0; cal.d[cal.ph] = { L: [], R: [] }; } say('Pose les deux pouces <b>' + T + '</b>.'); return; }
    cal.t += dt; if (cal.t > 0.5) ['L', 'R'].forEach(function (k) { if (S[k].raw) cal.d[cal.ph][k].push(S[k].raw); });
    say((cal.ph ? 'Maintenant appuie <b>fort</b>' : 'Tiens <b>doucement</b>') + ' … ' + fa(Math.max(0, Math.ceil(2 - cal.t))));
    if (now - cal.h > (cal.ph ? 90 : 420)) { cal.h = now; H.fire(cal.ph ? 1 : 0.1, now); swish(2, cal.ph ? 1 : 0.1, 0); }
    if (cal.t >= 2) { if (!cal.ph) { cal.ph = 1; cal.t = 0; } else { S.L.cal = F.calibrate(cal.d[0].L, cal.d[1].L); S.R.cal = F.calibrate(cal.d[0].R, cal.d[1].R); mode = 'ask'; allOff(); ask(); } } }
  function ask() { function fin() { store({ L: S.L.cal, R: S.R.cal, hap: H.name() }); play(); }
    if (H.name() === 'sound') return fin();
    card('As-tu senti la vibration ?', [['Oui', fin], ['Non', function () { card('iPhone : dans Réglages, « Sons et vibrations », l’option « Vibrations du système » doit être activée.', [['Vibrer encore', function () { H.fire(1, performance.now()); ask(); }], ['Continuer', fin]]); }]]); }
  function play() { allOff(); mode = 'play'; card(); refresh(); }

  
  var cx, spr = {}, dim = '', g = {};
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  var BACK = new Image(); BACK.onload = function () { dim = ''; }; BACK.src = 'art/back.webp';
  function sprite(w, h, d, fill, a) { var s = document.createElement('canvas'); s.width = Math.ceil(w * d); s.height = Math.ceil(h * d); var c = s.getContext('2d'); c.scale(d, d); rr(c, .5, .5, w - 1, h - 1, w * .08); c.fillStyle = fill; c.fill(); c.strokeStyle = 'rgba(231,195,106,' + a + ')'; c.stroke(); rr(c, w * .08, w * .08, w * .84, h - w * .16, w * .05); c.stroke(); c.fillStyle = 'rgba(231,195,106,.85)'; c.font = '600 ' + w * .2 + 'px Vazirmatn,system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; if (BACK.naturalWidth) { rr(c, .5, .5, w - 1, h - 1, w * .08); c.save(); c.clip(); c.drawImage(BACK, 0, 0, w, h); if (a > .9) { c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(60,80,190,.28)'; c.fillRect(0, 0, w, h); } c.restore(); } else c.fillText('Morva', w / 2, h / 2); return s; }
  function edges(c) { var s = document.createElement('canvas'); s.width = c.width; s.height = Math.ceil((g.ch + 78 * g.th) * g.d); var x = s.getContext('2d'); for (var i = 0; i < 78; i++) x.drawImage(c, 0, (78 - i) * g.th * g.d); return s; }
  function size() { var cv = $('canvas'), w = cv.offsetWidth, h = cv.offsetHeight, d = Math.min(2, devicePixelRatio || 1), k = w + 'x' + h + 'x' + d; if (k === dim || !w || !h) return; dim = k; cv.width = w * d; cv.height = h * d; cx = cv.getContext('2d');
    var ch = Math.min(h * .62, w * .58), cw = ch / 1.65, th = Math.min(1.1, h * .12 / 78); g = { w: w, h: h, d: d, cw: cw, ch: ch, th: th, x: (w - cw) / 2, y: (h - 50 + ch + 78 * th) / 2 - ch }; spr = { a: sprite(cw, ch, d, '#1d2a6e', .45), b: sprite(cw, ch, d, '#2c3d98', .95) }; spr.ea = edges(spr.a); spr.eb = edges(spr.b); }
  function ease(x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
  function pile(o) { var d = g.d, q = o.s === spr.a ? spr.ea : spr.eb, top = Math.floor((78 * g.th + g.ch / 2 - o.n * g.th) * d); cx.save(); cx.translate(o.x + g.cw / 2, o.y + g.ch / 2); if (o.r) cx.rotate(o.r); cx.translate(-g.cw / 2, -g.ch / 2);
    cx.drawImage(q, 0, top, q.width, q.height - top, 0, top / d - 78 * g.th, g.cw, (q.height - top) / d); cx.drawImage(o.s, 0, -(o.n - 1) * g.th, g.cw, g.ch); cx.restore(); }
  function draw(now) { size(); if (!cx) return; cx.setTransform(g.d, 0, 0, g.d, 0, 0); cx.clearRect(0, 0, g.w, g.h); flying = flying.filter(function (f) { return now - f.t0 < f.dur; }); var fc = 0, back = [], front = [];
    flying.forEach(function (f) { var k = (now - f.t0) / f.dur, m = f.p.length; f.p.forEach(function (p, j) { var kj = Math.max(0, Math.min(1, k * 1.5 - .5 * j / m)), e = ease(kj), a = Math.sin(Math.PI * e), s = f.side === 'R' ? 1 : -1; (kj < .5 ? back : front).push({ n: p, x: g.x + s * a * g.cw * (.55 + .1 * j), y: g.y - (N - p) * g.th * e - a * g.ch * .05, r: s * a * .12, s: spr.b }); }); fc += f.c; });
    back.forEach(pile); pile({ n: Math.max(8, N - fc), x: g.x, y: g.y, s: spr.a }); front.forEach(pile); }
  function loop() { if (mode === 'off') return; var now = performance.now(), dt = Math.min(.1, (now - prev) / 1000); prev = now;
    if (mode === 'cal') { S.L.tick(now, dt); S.R.tick(now, dt); calTick(now, dt); }
    else if (mode === 'play') { S.tick(now, dt); if (S.active()) say(S.full() ? 'Le jeu est bien mélangé ; retire tes pouces.' : '<b>' + fa(S.ops.length) + '</b> fois' + (S.ops.length >= MIN ? ' · retire tes pouces quand tu sens que c’est assez' : '')); else if (S.L.down || S.R.down) say('Pose aussi l’autre pouce.'); }
    ['L', 'R'].forEach(function (k) { pads[k].firstElementChild.style.transform = 'scaleY(' + S[k].I.toFixed(3) + ')'; }); draw(now); requestAnimationFrame(loop); }

  function close() { if (mode === 'off') return false; allOff(); mode = 'off'; root.hidden = true; document.documentElement.classList.remove('locked'); return true; }
  function open(n, title, done, quit) { if (!root) build(); N = n; cb = done; $('.st-x').hidden = !quit; $('.st-x').onclick = function () { if (close()) quit(); }; S = new F.Shuffler(n, onPass); api.S = S; flying = []; lastSay = null; $('.st-t').textContent = title; root.hidden = false; document.documentElement.classList.add('locked'); layout(); $('.st-ok').disabled = true;
    var c = store(); if (c) { S.L.cal = c.L; S.R.cal = c.R; H.use(c.hap); play(); } else if (skipCal) play(); else { mode = 'ask'; card('Prends le téléphone à deux mains, de préférence en paysage. D’abord, quatre secondes pour connaître ta main : deux doucement, deux fort.', [['Commencer', startCal], ['Sans réglage', function () { skipCal = true; play(); }]]); }
    prev = performance.now(); requestAnimationFrame(loop); }
  var api = { open: open, close: close, tap: tap, pulse: pulse, tgReady: tgReady, S: null }; return api;
})();
