/* مُروا · سنگ زنده: طلا، زمرد و لاجورد زیر نوری که با انگشت و کج‌شدن گوشی می‌لغزد. یک موتور WebGL برای همهٔ تصویرها؛ بدون آن، همان عکس می‌ماند. */
var MorvaLive = (function () {
  'use strict';
  var two = false, gl, cv, prog, U, items = [], tex = {}, raf = 0, last = 0, tx = 0, ty = 0, gx = 0, gy = 0, sx = 0, sy = 0, touched = -9e9, dead = false;
  var STILL = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  /* نقشهٔ n: سرخ/سبز = شیب سطح، آبی = جنس (۰ سنگ … ۱ فلز و مروارید) */
  var FS = 'precision highp float;varying vec2 v;uniform sampler2D c,n,d;uniform vec2 t;uniform vec3 deep;uniform vec2 a;uniform float k;' +
    'float h(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+34.5);return fract(p.x*p.y);}' +
    'void main(){vec4 m=texture2D(n,v);float metal=smoothstep(.25,.75,m.b);vec2 u=v+t*vec2(.0045,.0045)*(metal-.35);u=clamp(u,.002,.998);m=texture2D(n,u);metal=smoothstep(.25,.75,m.b);' +
    'vec4 A=texture2D(c,u);vec3 C=A.rgb;vec3 N=normalize(vec3((m.rg-.502)*2.2,1.));' +
    'vec3 L0=normalize(vec3(-.45,-.6,.75)),L=normalize(vec3(-.45+t.x*1.25,-.6+t.y*1.25,.75));float df=dot(N,L)-dot(N,L0);' +
    /* درون سنگ: دو لایه در دو عمق، خلاف جهت سطح */
    'vec2 w=v*a;vec3 d1=texture2D(d,w*.62+.17-t*.055).rgb,d2=texture2D(d,w.yx*.41+.31-t*.115).rgb;float l1=dot(d1,vec3(.3,.6,.1)),l2=dot(d2,vec3(.3,.6,.1));' +
    'float lum=dot(C,vec3(.3,.6,.1));vec3 S=C*(.80+.55*l1)+deep*(l1*l1*.34+l2*l2*l2*.55)*(.30+1.4*lum);' +
    /* پولیش سنگ: یک بازتاب نرم پنجره که رد می‌شود */
    'float q=dot(v-.5,vec2(.78,.62))-(t.x*.62+t.y*.45)+(l2-.4)*.05;S+=(deep*.55+.45)*(smoothstep(.16,.0,abs(q-.05))*.085+smoothstep(.02,.0,abs(q+.17))*.05);' +
    'vec3 H=normalize(L+vec3(0.,0.,1.));float sp=pow(max(dot(N,H),0.),46.),br=pow(max(dot(N,H),0.),9.);' +
    'vec3 G=C*(1.+df*.78)+vec3(1.,.86,.58)*sp*(.08+.46*lum)+C*max(br-.55,0.)*.2;' +
    'vec3 o=mix(S*(1.+df*.35),G,metal);' +
    /* جرقه‌ها: هر دانه فقط در یک زاویه می‌درخشد */
    'vec2 g=floor(v*a*k),f=fract(v*a*k)-.5;float r=h(g),e=fract(r*7.3+t.x*1.7+t.y*1.3);float s=step(.965,r)*smoothstep(.06,.0,abs(e-.5));float st=max(0.,1.-abs(f.x)*abs(f.y)*260.)*smoothstep(.5,.0,length(f));o+=vec3(1.,.96,.86)*s*st*st*(.25+.75*lum)*1.3;' +
    'gl_FragColor=vec4(o*A.a,A.a);}';
  function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
  function init() {
    if (gl || dead) return !!gl;
    try {
      cv = document.createElement('canvas'); var OP = { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true, powerPreference: 'low-power' }; gl = cv.getContext('webgl2', OP); two = !!gl; gl = gl || cv.getContext('webgl', OP); if (!gl) throw 0;
      prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw 0; gl.useProgram(prog);
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p'); gl.linkProgram(prog); gl.useProgram(prog); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      U = {}; ['c', 'n', 'd', 't', 'deep', 'a', 'k'].forEach(function (x) { U[x] = gl.getUniformLocation(prog, x); }); gl.uniform1i(U.c, 0); gl.uniform1i(U.n, 1); gl.uniform1i(U.d, 2);
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); off(); });
      sense(); return true;
    } catch (x) { off(); return false; }
  }
  function off() { dead = true; gl = null; items.forEach(function (o) { o.w.classList.remove('on'); }); }
  function load(src, rep) {
    if (tex[src]) return tex[src];
    var o = tex[src] = { ok: false, t: null }, i = new Image();
    i.onload = function () { if (!gl) return; o.t = gl.createTexture(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, o.t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); var P = rep ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, P); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, P); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      var p2 = function (n) { return (n & (n - 1)) === 0; }; if (two || p2(i.width) && p2(i.height)) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); o.ok = true; kick(); };
    i.src = src; return o;
  }
  function sense() {
    window.addEventListener('pointermove', function (e) { touched = performance.now(); gx = (e.clientX / innerWidth - .5) * 1.7; gy = (e.clientY / innerHeight - .5) * 1.5; }, { passive: true });
    window.addEventListener('deviceorientation', function (e) { if (e.gamma != null) tilt(e.gamma / 28, (e.beta - 42) / 34); }, { passive: true });
    try { var D = window.Telegram && Telegram.WebApp && Telegram.WebApp.DeviceOrientation, W = window.Telegram && Telegram.WebApp; if (D && W.isVersionAtLeast && W.isVersionAtLeast('8.0')) { D.start({ refresh_rate: 40 }); W.onEvent('deviceOrientationChanged', function () { if (D.gamma != null) tilt(D.gamma * 57.3 / 28, (D.beta * 57.3 - 42) / 34); }); } } catch (x) {}
    document.addEventListener('visibilitychange', kick);
  }
  var hasT = false; function cl(x) { return Math.max(-1, Math.min(1, x)); }
  function tilt(x, y) { hasT = true; sx = cl(x); sy = cl(y); }
  function visible(o) { if (!o.w.isConnected || !o.w.offsetParent) return false; var r = o.w.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 8; }
  function kick() { if (!raf && gl && !document.hidden) raf = requestAnimationFrame(tick); }
  function tick(now) {
    raf = 0; if (!gl || document.hidden) return;
    items = items.filter(function (o) { return o.w.isConnected || now - o.at < 4000; });
    var any = false, still = STILL || document.body.classList.contains('reduce');
    if (now - last > 22) {
      last = now; var hand = now - touched < 900, ix = Math.sin(now / 2900) * .42, iy = Math.sin(now / 4100 + 1) * .30;   // بی‌لمس: نور خیلی آرام خودش راه می‌رود
      var X = still ? 0 : hand ? gx : hasT ? sx + ix * .25 : ix, Y = still ? 0 : hand ? gy : hasT ? sy + iy * .25 : iy; tx += (X - tx) * .085; ty += (Y - ty) * .085;
      items.forEach(function (o) { if (visible(o)) { any = true; draw(o, still); } });
    } else any = items.some(visible);
    if (any && !still) raf = requestAnimationFrame(tick); else if (items.length) setTimeout(kick, 350);
  }
  function draw(o, still) {
    if (!(o.c.ok && o.n.ok && o.d.ok) || (still && o.w.classList.contains('on'))) return;
    var r = o.cv, dp = Math.min(3, window.devicePixelRatio || 1), W = Math.min(o.max, Math.round(o.w.offsetWidth * dp)), H = Math.round(W * o.w.offsetHeight / o.w.offsetWidth); if (!W || !H) return;
    if (r.width !== W || r.height !== H) { r.width = W; r.height = H; } if (cv.width < W || cv.height < H) { cv.width = Math.max(cv.width, W); cv.height = Math.max(cv.height, H); }
    gl.viewport(0, cv.height - H, W, H); gl.disable(gl.BLEND); [o.c, o.n, o.d].forEach(function (t, i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t.t); });
    gl.uniform2f(U.t, tx, ty); gl.uniform3fv(U.deep, o.deep); gl.uniform2f(U.a, 1, H / W); gl.uniform1f(U.k, o.grain); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    var c = r.getContext('2d'); c.clearRect(0, 0, W, H); c.drawImage(cv, 0, 0, W, H, 0, 0, W, H);
    if (o.turn) o.w.style.transform = 'perspective(900px) rotateX(' + (-ty * o.turn).toFixed(2) + 'deg) rotateY(' + (tx * o.turn).toFixed(2) + 'deg)';
    if (!o.w.classList.contains('on')) o.w.classList.add('on');
  }
  /** img = عکس ثابت؛ name = art/<name>.webp + art/<name>-n.webp ؛ stone = emerald | lapis */
  function attach(img, name, stone, opt) {
    if (!img || img.dataset.live) return; opt = opt || {}; img.dataset.live = 1; if (!init()) return;
    var w, c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); if (img.tagName === 'IMG') { w = document.createElement('span'); img.parentNode.insertBefore(w, img); w.appendChild(img); } else w = img; w.classList.add('live'); w.appendChild(c);
    items.push({ w: w, cv: c, at: performance.now(), c: load('art/' + name + '.webp'), n: load('art/' + name + '-n.webp'), d: load('art/' + stone + '.webp', true), deep: stone === 'emerald' ? [.10, .95, .46] : [.20, .38, 1.], turn: opt.turn || 0, grain: opt.grain || 46, max: opt.max || 1100 }); kick();
  }
  return { attach: attach, tilt: tilt, _t: function (x, y) { hasT = true; sx = tx = x; sy = ty = y; }, _on: function () { return !dead && items.length; } };
})();
