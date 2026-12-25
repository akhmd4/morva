/* مُروا · برگهٔ زرین فال: نتیجه را روی خود گوشی به یک برگهٔ تصویری با مُهر مُروا تبدیل می‌کند. */
var MorvaSheet = (function () {
  'use strict';
  var W = 1080, P = 92, INK = '#1b2352', GOLD = '#98701c', SOFT = '#5d6382', FF = 'px Vazirmatn,system-ui,sans-serif';
  var LAW = 'برای سرگرمی و تأمل شخصی است؛ آینده را تضمین نمی‌کند\nو جای مشاورهٔ پزشکی، حقوقی یا مالی را نمی‌گیرد.';
  /** حق طرح و نشان؛ شعر حافظ و معنای کارت از آن کسی نیست و ادعایی بر آن نمی‌کنیم. */
  var OWN = '© ' + new Date().getFullYear().toLocaleString('fa-IR', { useGrouping: false }) + ' مُروا. طرح و نشان این برگه از آنِ مُرواست و فالش از آنِ تو؛\nنگهش دار و با عزیزانت قسمت کن. فروش و بازنشر تجاری تنها با اجازهٔ مُروا.';
  function img(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  function wrap(c, t, w) { var out = []; String(t || '').split('\n').forEach(function (p) { var l = ''; p.split(/ +/).forEach(function (x) { var n = l ? l + ' ' + x : x; if (l && c.measureText(n).width > w) { out.push(l); l = x; } else l = n; }); out.push(l); }); return out; }
  function box(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function goldFill(c, h) { var g = c.createLinearGradient(0, 0, W, h); [[0, '#e9d3a0'], [.5, '#c49d55'], [1, '#dcbd7c']].forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  /** d = {kind:'tarot'|'hafez', sub, date, id, cards:[{id,fa,pos,rev}], poem, sections:[[عنوان,متن]], note} */
  function make(d) {
    var qr = null, hz = d.kind === 'hafez', fonts = document.fonts && document.fonts.load ? Promise.all(['400 30', '700 30', '800 30'].map(function (f) { return document.fonts.load(f + FF, 'فال مُروا').catch(function () {}); }).concat(document.fonts.load('400 30px MorvaTitle', 'فال').catch(function () {}))) : Promise.resolve();
    return fonts.then(function () { return Promise.all([img(hz ? 'art/t-hfz.webp' : 'art/t-fal.webp'), img(hz ? 'art/seal-h.webp' : 'art/seal.webp'), hz ? img('art/hafez.webp') : img('art/band.webp')].concat((d.cards || []).map(function (k) { return img('cards/' + ('0' + k.id).slice(-2) + '.webp'); }))); }).then(function (im) { return (hz ? img('art/band-h.webp') : Promise.resolve(im[2])).then(function (e) { d._en = e; return im; }); }).then(function (im) { return (window.MorvaIOS ? img(hz ? 'art/qr-h.webp' : 'art/qr-t.webp') : Promise.resolve(null)).then(function (q) { qr = q; return im; }); }).then(function (im) {
      var cv = document.createElement('canvas'), c = cv.getContext('2d'), y = 0, ops = []; cv.width = W; cv.height = 10; c.direction = 'rtl';
      function text(t, size, wt, col, lh, al, gap) { var fo = wt ? wt + ' ' + size + FF : '400 ' + size + 'px MorvaTitle,Vazirmatn'; c.font = fo; wrap(c, t, W - 2 * P - (al === 'c' ? 40 : 0)).forEach(function (l) { y += lh; ops.push([l, fo, col, al, y - lh * .3]); }); y += gap || 0; }
      var HEAD = 430; y = HEAD + 40;
      var cards = d.cards || [], per = cards.length < 3 ? cards.length : cards.length === 4 ? 2 : 3, cw = cards.length === 1 ? 300 : 236, ch = Math.round(cw * 860 / 480), gx = 46, top = y, rows = per ? Math.ceil(cards.length / per) : 0; if (rows) y += rows * (ch + 112) + 14;
      if (hz && im[2]) { top = y; y += 470; }
      if (d.poem) { text(d.poem, 34, 700, INK, 66, 'c', 26); }
      (d.sections || []).forEach(function (s) { if (!s[1]) return; y += 14; text(s[0], 40, 0, GOLD, 64, 'r', 4); text(s[1], 31, 400, INK, 58, 'r', 18); });
      y += 20; var seal = y; y += 330; text(d.note || '', 24, 700, SOFT, 42, 'c', 4); text(LAW, 23, 400, SOFT, 40, 'c', 18); text(OWN, 21, 400, GOLD, 37, 'c', 4); if (d.credit) text(d.credit, 20, 400, SOFT, 38, 'c', 0); var qy = 0; if (qr) { qy = y + 26; y += 214; text('تو هم فالت را بگیر', 26, 700, INK, 44, 'c', 0); } y += 96;
      var H = Math.ceil(y), k = Math.min(1, Math.sqrt(15.5e6 / (W * H))); cv.width = Math.floor(W * k); cv.height = Math.floor(H * k); c = cv.getContext('2d'); c.scale(k, k); c.direction = 'rtl';
      c.fillStyle = (hz ? '#04211f' : '#081040'); c.fillRect(0, 0, W, H); var pg = c.createLinearGradient(0, HEAD, 0, H); pg.addColorStop(0, '#fbf4e2'); pg.addColorStop(1, '#f1e5c8'); c.fillStyle = pg; box(c, 44, HEAD - 40, W - 88, H - HEAD - 4, 26); c.fill();
      var rg = c.createRadialGradient(W / 2, 150, 20, W / 2, 180, 620); rg.addColorStop(0, '#24409c'); rg.addColorStop(1, (hz ? '#04211f' : '#081040')); c.fillStyle = rg; box(c, 44, 44, W - 88, HEAD - 60, 26); c.fill(); var en = d._en; if (en) { c.save(); c.clip(); var eh = HEAD - 60, ew = eh * en.width / en.height; c.drawImage(en, W / 2 - ew / 2, 44, ew, eh); c.restore(); }
      c.strokeStyle = goldFill(c, H); c.lineWidth = 6; box(c, 22, 22, W - 44, H - 44, 40); c.stroke(); c.lineWidth = 1.6; box(c, 34, 34, W - 68, H - 68, 30); c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(44, HEAD - 28); c.lineTo(W - 44, HEAD - 28); c.stroke();
      if (im[0]) { var tw = 520, th = tw * im[0].height / im[0].width; c.drawImage(im[0], (W - tw) / 2, 170 - th / 2, tw, th); }
      c.textAlign = 'center'; c.fillStyle = '#f5d98b'; c.font = '700 34' + FF; c.fillText(d.sub || '', W / 2, 318); c.fillStyle = '#c3cbe6'; c.font = '400 27' + FF; c.fillText(d.date || '', W / 2, 364);
      cards.forEach(function (o, i) { var r = Math.floor(i / per), inrow = Math.min(per, cards.length - r * per), tot = inrow * cw + (inrow - 1) * gx, x = (W + tot) / 2 - (i % per + 1) * cw - (i % per) * gx, yy = top + r * (ch + 112), m = im[3 + i]; c.save(); c.shadowColor = 'rgba(20,20,60,.4)'; c.shadowBlur = 22; c.shadowOffsetY = 9; c.fillStyle = '#f3ead2'; box(c, x, yy, cw, ch, 14); c.fill(); c.restore();
        if (m) { c.save(); box(c, x, yy, cw, ch, 14); c.clip(); c.translate(x + cw / 2, yy + ch / 2); if (o.rev) c.rotate(Math.PI); c.drawImage(m, -cw / 2, -ch / 2, cw, ch); c.restore(); } c.strokeStyle = '#b98a2c'; c.lineWidth = 3; box(c, x, yy, cw, ch, 14); c.stroke();
        c.fillStyle = GOLD; c.font = '700 22' + FF; c.fillText(o.pos || '', x + cw / 2, yy + ch + 40, cw + 34); c.fillStyle = INK; c.font = '400 31px MorvaTitle,Vazirmatn'; c.fillText(o.fa + (o.rev ? ' (وارونه)' : ''), x + cw / 2, yy + ch + 78, cw + 34); });
      if (hz && im[2]) { var bh = 430, bw = bh * im[2].width / im[2].height; c.save(); c.shadowColor = 'rgba(20,20,60,.45)'; c.shadowBlur = 30; c.shadowOffsetY = 12; c.drawImage(im[2], (W - bw) / 2, top, bw, bh); c.restore(); }
      ops.forEach(function (o) { c.font = o[1]; c.fillStyle = o[2]; c.textAlign = o[3] === 'c' ? 'center' : 'right'; c.fillText(o[0], o[3] === 'c' ? W / 2 : W - P, o[4]); });
      if (qr) c.drawImage(qr, (W - 184) / 2, qy, 184, 184);
      if (im[1]) c.drawImage(im[1], (W - 290) / 2, seal, 290, 290); if (d.id) { c.textAlign = 'center'; c.fillStyle = SOFT; c.font = '400 20' + FF; c.direction = 'ltr'; c.fillText('MORVA · ' + String(d.id).slice(0, 8).toUpperCase(), W / 2, H - 74); }
      return cv.toDataURL('image/jpeg', .9);
    });
  }
  /** تحویل: آیفون ← برگهٔ ذخیره و هم‌رسانی؛ تلگرام ← فایل در چت خودت؛ مرورگر ← دانلود. */
  function deliver(d, call) {
    return make(d).then(function (u) { var name = 'Morva-' + String(d.id || 'fal').slice(0, 8) + '.jpg', b = u.slice(u.indexOf(',') + 1);
      if (window.MorvaIOS) { MorvaIOS.file(b, name); return ''; }
      if (call && d.id) return new Promise(function (ok, no) { call({ action: 'sheet', session_id: d.id, jpg: b }, function () { ok('برگه در چت مُروا آمد؛ از همان‌جا ذخیره یا فوروارد کن.'); }, function (r) { no(new Error(r && r.msg || 'برگه فرستاده نشد.')); }); });
      var a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); return 'برگه ذخیره شد.'; });
  }
  /** دکمهٔ آماده؛ get() داده را همان لحظهٔ لمس می‌سازد. */
  function button(cls, get, call) {
    var w = document.createElement('div'), b = document.createElement('button'), s = document.createElement('p'), T = 'برگهٔ زرین فالت را بگیر'; b.type = 'button'; b.className = cls; b.textContent = T; s.setAttribute('role', 'status'); s.style.cssText = 'text-align:center;margin:8px 0 0;font-size:13.5px;min-height:1.4em;color:var(--mut)'; w.className = 'sheet4'; w.appendChild(b); w.appendChild(s);
    b.onclick = function () { b.disabled = true; b.textContent = 'مُهر می‌زنم…'; s.textContent = ''; deliver(get(), call).then(function (m) { s.textContent = m; }).catch(function (e) { s.textContent = e.message && /[ا-ی]/.test(e.message) ? e.message : 'برگه ساخته نشد؛ دوباره بزن.'; }).then(function () { b.disabled = false; b.textContent = T; }); };
    return w;
  }
  return { make: make, deliver: deliver, button: button };
})();
