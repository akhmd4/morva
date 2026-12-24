
(function (root) {
  'use strict';
  var Z = '\u200c';
  
  function tidy(t) { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.slice(0, 400); }
  function joinResults(list) {
    var out = [], last;
    for (var i = 0; i < list.length; i++) { var x = String(list[i]).trim(); if (!x) continue; last = out[out.length - 1]; if (last !== undefined && x.indexOf(last) === 0) out[out.length - 1] = x; else if (last !== undefined && last.indexOf(x) === 0 && x.length > 3) continue; else out.push(x); }
    return out.join(' ');
  }
  function down(chunks, rate, to) {                          
    var n = 0, i, j; for (i = 0; i < chunks.length; i++) n += chunks[i].length;
    var a = new Float32Array(n), p = 0; for (i = 0; i < chunks.length; i++) { a.set(chunks[i], p); p += chunks[i].length; }
    if (rate <= to) return { d: a, rate: rate };
    var r = rate / to, m = Math.floor(n / r), o = new Float32Array(m); for (i = 0; i < m; i++) { var s = Math.floor(i * r), e = Math.min(n, Math.floor((i + 1) * r)), v = 0; for (j = s; j < e; j++) v += a[j]; o[i] = v / Math.max(1, e - s); }
    return { d: o, rate: to };
  }
  function wav(d, rate) {
    var b = new Uint8Array(44 + d.length * 2), v = new DataView(b.buffer), w = function (o, s) { for (var i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); };
    w(0, 'RIFF'); v.setUint32(4, 36 + d.length * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, d.length * 2, true);
    for (var i = 0; i < d.length; i++) { var x = Math.max(-1, Math.min(1, d[i])); v.setInt16(44 + i * 2, x < 0 ? x * 32768 : x * 32767, true); }
    return b;
  }
  function b64(b) { var s = ''; for (var i = 0; i < b.length; i += 8190) s += btoa(String.fromCharCode.apply(null, b.subarray(i, i + 8190))); return s; }   

  var MAXS = 40, QUIET = 3, MSG = { denied: 'Kein Zugriff aufs Mikrofon. Schalte es in den Einstellungen ein oder schreib.', nomic: 'Ich erreiche das Mikrofon nicht. Prüf die Erlaubnis in den Einstellungen oder schreib.', silent: 'Ich habe nichts gehört. Sprich etwas näher.', net: 'Deine Stimme wurde nicht aufgeschrieben. Sag es noch einmal oder schreib.', none: 'Tippe auf das Mikrofon deiner Tastatur; es schreibt direkt hier.' };
  function mode(srv) { var md = root.navigator && root.navigator.mediaDevices, AC = root.AudioContext || root.webkitAudioContext; return srv && md && md.getUserMedia && AC ? 'server' : root.SpeechRecognition || root.webkitSpeechRecognition ? 'live' : 'none'; }
  
  function start(srv, cb) {
    var m = mode(srv), dead = false, end = function () {}; function fail(k) { if (dead) return; dead = true; end(); cb.fail(MSG[k]); }
    if (m === 'none') { setTimeout(function () { fail('none'); }, 0); return { stop: end, cancel: end }; }
    if (m === 'live') {
      var R = root.SpeechRecognition || root.webkitSpeechRecognition, r = new R(), txt = '', e0 = null; r.lang = 'de-DE'; r.interimResults = true; r.continuous = true; r.maxAlternatives = 1;
      var T = 0, got = false; function arm(ms, f) { clearTimeout(T); T = setTimeout(f, ms); }
      function close() { if (dead) return; if (txt) { dead = true; end(); cb.done(tidy(txt)); } else fail('none'); }
      r.onresult = function (e) { got = true; arm(5000, function () { try { r.stop(); } catch (x) {} arm(1500, close); }); var f = []; for (var i = 0; i < e.results.length; i++) f.push(e.results[i][0].transcript); txt = joinResults(f); if (!dead) cb.partial(tidy(txt)); };
      r.onerror = function (e) { e0 = e.error; }; r.onend = function () { clearTimeout(T); if (dead) return; if (txt) { dead = true; cb.done(tidy(txt)); } else fail(e0 === 'not-allowed' || e0 === 'service-not-allowed' ? 'denied' : e0 === 'audio-capture' ? 'nomic' : e0 === 'network' || e0 === 'language-not-supported' ? 'none' : 'silent'); };
      end = function () { clearTimeout(T); try { r.abort(); } catch (x) {} }; arm(8000, close); try { r.start(); } catch (x) { fail('net'); }
      return { stop: function () { try { r.stop(); } catch (x) {} arm(1500, close); }, cancel: function () { dead = true; end(); } };
    }
    var AC = root.AudioContext || root.webkitAudioContext, ac = new AC(), st = null, node = null, src = null, ch = [], len = 0, quiet = 0, heard = 0, closed = false, floor = 0.01;
    try { ac.resume(); } catch (x) {}
    end = function () { if (closed) return; closed = true; try { if (node) node.disconnect(); if (src) src.disconnect(); if (st) st.getTracks().forEach(function (t) { t.stop(); }); ac.close(); } catch (x) {} };
    function finish() {
      if (dead || closed) return; var rate = ac.sampleRate; end(); if (heard < 0.25) return fail('silent'); cb.busy();
      var o = down(ch, rate, 16000); ch = [];
      srv({ action: 'stt4', audio: b64(wav(o.d, o.rate)) }, function (x) { if (dead) return; if (!x.text) return fail('silent'); dead = true; cb.done(tidy(x.text)); }, function (x) { if (dead) return; if (x && x.msg && x.error === 'rate') { dead = true; cb.fail(x.msg); } else fail('net'); });
    }
    root.navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(function (s) {
      st = s; if (dead || closed) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
      src = ac.createMediaStreamSource(s); node = ac.createScriptProcessor(4096, 1, 1);
      node.onaudioprocess = function (e) { if (closed) return; var d = e.inputBuffer.getChannelData(0), v = 0, i, dt = d.length / ac.sampleRate; ch.push(new Float32Array(d)); len += dt; for (i = 0; i < d.length; i++) v += d[i] * d[i]; v = Math.sqrt(v / d.length);
        floor = v < floor ? v * 0.5 + floor * 0.5 : Math.min(0.02, floor * 1.01); if (v > Math.max(0.008, floor * 2.5)) { heard += dt; quiet = 0; } else quiet += dt; cb.level(Math.min(1, v * 8)); if (len >= MAXS || (heard > 0.4 && quiet > QUIET)) finish(); };
      src.connect(node); node.connect(ac.destination); if (ac.state !== 'running') ac.resume();
    }, function (e) { fail(e && (e.name === 'NotAllowedError' || e.name === 'SecurityError') ? 'denied' : 'nomic'); });
    return { stop: finish, cancel: function () { dead = true; end(); } };
  }
  var api = { start: start, mode: mode, tidy: tidy, joinResults: joinResults, wav: wav, down: down }; if (typeof module !== 'undefined') module.exports = api; else root.MorvaVoice = api;
})(typeof window !== 'undefined' ? window : this);
