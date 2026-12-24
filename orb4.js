/* مُروا · نور زنده + راهنمای صوتی. یک موج، سه خروجی: نور، صدا، تپش. */
var MorvaOrb = (function () {
  'use strict';
  var cv, gl, u = {}, c2, st = { b: 0.35, B: 0.35, a: 0, A: 0, w: 0, W: 0, x: 0, X: 0, y: 0, Y: 0 }, src = null, on = false, t0 = 0, last = 0, calm = false, hue = [.10, .22, .80];
  try { calm = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var FS = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nuniform vec2 r,q;uniform float t,b,a,w;uniform vec3 s;' +
    'float sq(float x){return x*x;}' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}' +
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
    'float f(vec2 p){float s=0.,m=.5;for(int i=0;i<4;i++){s+=m*n(p);p=p*2.03+7.1;m*=.5;}return s;}' +
    'void main(){vec2 p=(gl_FragCoord.xy*2.-r)/min(r.x,r.y);p-=q*.07;float d=length(p),R=.24+.24*b+.03*a,T=t*.11;' +
    // دو لایهٔ مه که همدیگر را می‌پیچانند؛ روی خود صفحه، نه روی زاویه، تا مرکز رگه نشود
    'float g1=n(p*1.5+vec2(T,-T*.7)),g2=n(p*1.8+vec2(-T*.8,T*.6)+4.3);vec2 k=p*1.7+1.1*vec2(g1,g2);float z=.62*n(k*1.3+vec2(T*.6,-T))+.28*n(k*2.7-T)+.10*n(k*5.4+T);' +
    'float e=d+(z-.5)*(.16+.14*a)*smoothstep(0.,.30,d);' +
    'float core=exp(-sq(mix(d,e,.35)/(R*.44))),mid=exp(-sq(mix(d,e,.75)/(R*1.02))),halo=exp(-d/(R*.95));' +
    'float s1=.5+.5*sin(z*15.+d*5.-T*4.);float silk=s1*s1*exp(-sq((d-R*.80)/(R*.50)));' +
    'float ring=sq(.5+.5*sin(d*24.-t*4.2))*a*exp(-sq((d-R*1.45)/(R*.45)));' +
    'vec3 blue=s,gold=vec3(1.,.60,.17),wht=vec3(1.,.84,.50);' +
    'vec3 warm=mix(vec3(.86,.52,.42),gold,.45+.55*w);' +
    'vec3 c=mix(blue,gold*.55,.12+.38*w)*halo*(.70+.40*b+.45*a)+warm*mid*(.50+.28*b+.40*a)*(.45+1.1*z)+mix(warm,wht,.35)*silk*(.16+.20*b+.35*a)+wht*core*(1.25+.55*b+.8*a)+mix(blue,gold,.4+.5*w)*ring*.16;' +
    'c=1.-exp(-c*1.6);c*=1.-smoothstep(.45,1.,d);c+=(h(mod(gl_FragCoord.xy,64.)+fract(t))-.5)/200.*step(.004,c.b);gl_FragColor=vec4(c,clamp(max(c.r,max(c.g,c.b)),0.,1.));}';
  function sh(ty, s) { var x = gl.createShader(ty); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
  function init() {
    cv = document.createElement('canvas'); cv.className = 'orb'; cv.setAttribute('aria-hidden', 'true');
    try { gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); if (!gl) throw 0;
      var P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}')); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw 0; gl.useProgram(P);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); var l = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
      ['r', 'q', 't', 'b', 'a', 'w', 's'].forEach(function (k) { u[k] = gl.getUniformLocation(P, k); });
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); on = false; });
    } catch (e) { var o = cv; cv = document.createElement('canvas'); cv.className = o.className; gl = null; c2 = cv.getContext('2d'); }
    addEventListener('pointermove', function (e) { if (!cv.isConnected) return; var r = cv.getBoundingClientRect(); st.X = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)); st.Y = -Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1)); });
    addEventListener('pointerup', function () { st.X = st.Y = 0; });
  }
  function frame(now) {
    if (!cv.isConnected || document.hidden) { on = false; return; } now = performance.now(); var dt = Math.min(0.1, (now - last) / 1000), k = function (s) { return 1 - Math.exp(-dt * s); }; last = now;
    if (src) st.A = src(); st.a += (st.A - st.a) * k(st.A > st.a ? 18 : 7); st.b += (st.B - st.b) * k(9); st.w += (st.W - st.w) * k(1.5); st.x += (st.X - st.x) * k(4); st.y += (st.Y - st.y) * k(4);
    var W = Math.min(520, Math.round(cv.clientWidth * Math.min(1.5, devicePixelRatio || 1))); if (W && cv.width !== W) { cv.width = cv.height = W; } var t = (now - t0) / 1000 * (calm ? 0.3 : 1);
    if (gl) { gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(u.r, cv.width, cv.height); gl.uniform2f(u.q, st.x, st.y); gl.uniform1f(u.t, t % 600); gl.uniform1f(u.b, st.b); gl.uniform1f(u.a, calm ? st.a * 0.4 : st.a); gl.uniform1f(u.w, st.w); gl.uniform3fv(u.s, hue); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    else { var h = cv.width / 2, R = h * (0.3 + 0.35 * st.b + 0.08 * st.a), g = c2.createRadialGradient(h, h, 0, h, h, R * 1.6); c2.clearRect(0, 0, cv.width, cv.height); g.addColorStop(0, 'rgba(255,247,222,.95)'); g.addColorStop(0.35, 'rgba(245,205,110,.7)'); g.addColorStop(0.62, 'rgba(60,95,235,.35)'); g.addColorStop(1, 'rgba(40,70,200,0)'); c2.fillStyle = g; c2.fillRect(0, 0, cv.width, cv.height); }
    requestAnimationFrame(frame);
  }
  function kick() { if (!cv || on || !cv.isConnected) return; on = true; last = performance.now(); if (!t0) t0 = last; requestAnimationFrame(frame); }
  document.addEventListener('visibilitychange', kick);
  return { stone: function (s) { hue = s === 'emerald' ? [.05, .40, .46] : [.10, .22, .80]; }, mount: function (box, cls) { if (!cv) init(); cv.className = 'orb ' + (cls || ''); box.appendChild(cv); requestAnimationFrame(kick); return cv; }, breath: function (v) { st.B = v; }, warm: function (v) { st.W = v; }, level: function (f) { src = f; if (!f) st.A = 0; }, state: st };
})();

var MorvaGuide = (function () {
  'use strict';
  var PK = 0.16, LINES = {}, v = 'f', AC, an, buf, out, pad, wind, cache = {}, cur = null, cap = null, gen = 0;
  /** گویندهٔ هر فال قرعه است، نه انتخاب: یک بیتِ بی‌طرف از مولد رمزنگاری، همان قاعدهٔ راست/وارونهٔ کارت‌ها (هر کدام دقیقاً یک‌دوم، مستقل از فال پیش و از ترتیب کارت‌ها). تا پایان همان فال ثابت می‌ماند. */
  function draw() { var a = new Uint8Array(1); (window.crypto || window.msCrypto).getRandomValues(a); return (v = a[0] & 1 ? 'm' : 'f'); }
  draw();
  function unlock() { try { if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); an = AC.createAnalyser(); an.fftSize = 512; buf = new Uint8Array(512); out = AC.createGain(); out.connect(AC.destination); an.connect(out); } if (AC.state !== 'running') AC.resume(); } catch (e) { AC = null; } }
  function level() { if (!an || !cur || !cur.n) return 0; an.getByteTimeDomainData(buf); var s = 0; for (var i = 0; i < buf.length; i++) { var x = (buf[i] - 128) / 128; s += x * x; } return Math.min(1, Math.sqrt(s / buf.length) * 5); }
  function load(k) { var id = v + '_' + k; if (!cache[id]) cache[id] = fetch('voice/' + id + '.mp3?v=3').then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) { return new Promise(function (ok, no) { AC.decodeAudioData(b, ok, no); }); }).catch(function (e) { delete cache[id]; throw e; }); return cache[id]; }
  function hush() { gen++; if (cur) { try { if (cur.n) cur.n.stop(); } catch (e) {} var c = cur; cur = null; clearTimeout(c.t); c.ok(false); } }
  /** جمله را می‌گوید و زیر نور می‌نویسد؛ اگر صدا نباشد به اندازهٔ خواندنِ متن صبر می‌کند. Promise<bool>: کامل گفته شد؟ */
  function say(k, silentCap) {
    hush(); var g = gen, t = LINES[k] || ''; if (cap) { cap.textContent = ''; cap.classList.remove('in'); }
    function show() { if (cap && !silentCap) { void cap.offsetWidth; cap.textContent = t; cap.classList.add('in'); } }
    return new Promise(function (ok) {
      var me = cur = { ok: ok, n: null, t: 0 }; function end() { if (cur === me) { cur = null; ok(true); } } function wait() { show(); me.t = setTimeout(end, 900 + t.length * 62); }
      if (v === 'off' || !AC) return wait(); var late = setTimeout(function () { if (cur === me && !me.n) { me.gone = true; wait(); } }, 2500);
      load(k).then(function (b) { clearTimeout(late); if (g !== gen || me.gone) return; var s = AC.createBufferSource(); s.buffer = b; s.connect(an); s.onended = end; me.n = s; me.t = setTimeout(end, b.duration * 1000 + 700); s.start(); }, function () { clearTimeout(late); if (g === gen && !me.gone) wait(); });
    });
  }
  /** فقط صدای نفس: نویزِ نرم و بم، بسیار آرام‌تر از گوینده؛ ساختهٔ همین‌جا. */
  function noise() {                                     // نویز صورتی، حلقهٔ بی‌درز
    var sr = AC.sampleRate, n = sr * 8, x = sr, d = new Float32Array(n + x), b0 = 0, b1 = 0, b2 = 0, sum = 0, i;
    for (i = 0; i < n + x; i++) { var w = Math.random() * 2 - 1; b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913; d[i] = b0 + b1 + b2 + w * 0.1848; }
    for (i = 0; i < x; i++) { var k = i / x; d[i] = d[i] * Math.sqrt(k) + d[n + i] * Math.sqrt(1 - k); }
    for (i = 0; i < n; i++) sum += d[i] * d[i]; var g = 0.1 / Math.sqrt(sum / n), buf2 = AC.createBuffer(1, n, sr), o = buf2.getChannelData(0); for (i = 0; i < n; i++) o[i] = d[i] * g; return buf2;
  }
  function bed(onn) {
    if (!AC) return; if (!onn) { if (pad) { var p = pad; pad = wind = null; try { p.g.gain.setTargetAtTime(0, AC.currentTime, 0.3); setTimeout(function () { try { p.s.stop(); } catch (e) {} p.g.disconnect(); }, 1500); } catch (e) {} } return; }
    if (pad || v === 'off') return; var s = AC.createBufferSource(), hp = AC.createBiquadFilter(), l1 = AC.createBiquadFilter(), l2 = AC.createBiquadFilter(), w = AC.createGain(), g = AC.createGain();
    s.buffer = noise(); s.loop = true; hp.type = 'highpass'; hp.frequency.value = 140; l1.type = l2.type = 'lowpass'; l1.frequency.value = l2.frequency.value = 450; l1.Q.value = l2.Q.value = -3; w.gain.value = 0;
    s.connect(hp); hp.connect(l1); l1.connect(l2); l2.connect(w); w.connect(g); g.connect(out); s.start(); wind = { g: w, a: l1.frequency, b: l2.frequency }; pad = { g: g, s: s };
  }
  /** kind: 'in' دم (آرام بالا می‌آید و پیش از پایان محو می‌شود)، 'out' بازدم (نرم آغاز و آهسته خاموش). بدون kind: سکوت. */
  function air(kind, sec, at) {
    if (!wind) return; var t = at === undefined ? AC.currentTime : at, G = wind.g.gain;
    G.cancelScheduledValues(t); if (!kind) { G.setTargetAtTime(0, t, 0.15); return; }
    var N = 64, c = new Float32Array(N), top = kind === 'in' ? 0.62 : 0.22, peak = kind === 'in' ? PK : PK * 0.85, i;
    for (i = 0; i < N; i++) { var x = i / (N - 1), y = x < top ? x / top : (1 - x) / (1 - top), e = Math.sin(y * Math.PI / 2); c[i] = peak * e * e; }
    G.setValueCurveAtTime(c, t + 0.02, sec);
    [wind.a, wind.b].forEach(function (f) { f.cancelScheduledValues(t); f.setValueAtTime(kind === 'in' ? 320 : 520, t); f.linearRampToValueAtTime(kind === 'in' ? 620 : 260, t + sec); });
  }
  function voice() { return v; }
  return { lines: function (o) { LINES = o; }, unlock: unlock, say: say, hush: hush, bed: bed, air: air, voice: voice, draw: draw, level: level, caption: function (e) { cap = e; }, preload: function (ks) { if (AC && v !== 'off') ks.forEach(function (k) { load(k).catch(function () {}); }); } };
})();
