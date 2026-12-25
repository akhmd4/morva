
(function (root) {
  'use strict';
  var C = null, V = null, box = null, busy = false, FA = function (n) { return Number(n).toLocaleString('fr-FR'); }, AP = window.MorvaIOS && MorvaIOS.store;   
  var IT = {
    main: { t: 'Le grand tirage', h: 'Quelques minutes rien que pour toi', p: 'La question que tu portes depuis un moment, cette fois calmement et jusqu’au bout.', alt: ['La réponse autour de laquelle tu tournes', 'Tu t’assieds, tu tires toi-même, et Morva t’écrit tout jusqu’au bout.'], b: [
      ['Cinq minutes de souffle', 'Avec la voix, la lumière et la vibration, jusqu’à ce que ta tête s’apaise et que tu saches ce que tu veux vraiment demander.'],
      ['Tes propres mains', 'Tu mélanges, tu coupes et tu tires toi-même.'],
      ['Le tirage qui convient à ta question', 'Morva comprend à tes mots quel tirage peut t’aider. Tu n’as rien besoin de savoir.'],
      ['La lecture complète', 'Chaque carte, le cœur du sujet, ce qui est resté caché, et un petit pas pour demain.']],
      s: 'Le Huit de Deniers est à côté du Deux d’Épées : tu sais faire le travail, mais tu repousses la décision. Ce n’est peut-être pas la force qui manque, mais un « non » que tu n’as pas dit. Un petit pas : écris ce soir ce que tu choisirais si personne n’en était blessé.' },
    tarot: { t: 'Le petit tirage', h: 'Un regard clair, sans détour', p: 'Quand ta question est courte et que tu veux vite un autre angle.', b: [['Une carte ou plusieurs', 'Tu choisis toi-même le tirage.'], ['Le moment t’appartient', 'La carte vient au moment où tu touches.'], ['La lecture de Morva', 'Le sens de chaque carte et une question à méditer.']] },
    daily: { t: 'Lire la carte du jour', h: 'Que dit cette carte de ta journée ?', p: 'Tu as vu ta carte du jour ; la voir est toujours gratuit. Ici, son sens s’ouvre.', b: [['Lecture courte', 'Ce que cette carte veut dire pour aujourd’hui.'], ['Une question et un pas', 'De quoi t’accompagner jusqu’à ce soir.']] }
  };
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  function css() { if (document.getElementById('shop-css')) return; var s = el('style'); s.id = 'shop-css'; s.textContent =
    '.shop{position:fixed;top:0;left:0;bottom:0;right:0;z-index:40;overflow:auto;-webkit-overflow-scrolling:touch;background:radial-gradient(90% 45% at 50% 0,#27429c,transparent 70%),linear-gradient(#0f1d50,#060d26 60%);color:var(--txt);line-height:1.8;animation:shopin .35s ease both}@keyframes shopin{from{opacity:0;transform:translateY(14px)}}' +
    '.shop>div{max-width:520px;margin:0 auto;padding:calc(12px + env(safe-area-inset-top)) 20px calc(24px + env(safe-area-inset-bottom));min-height:100%;display:flex;flex-direction:column}' +
    '.shop h2{font-size:26px;line-height:1.5;margin:6px 0 4px;color:var(--gold2);font-weight:800;text-wrap:balance}.shop p{margin:0 0 12px}.shop .m{color:var(--mut);font-size:14px}' +
    '.shop ul{list-style:none;margin:6px 0 14px;padding:0}.shop li{position:relative;padding:8px 0 8px 26px}.shop li::before{content:"✦";position:absolute;left:0;color:var(--gold2)}.shop li b{display:block}.shop li span{color:var(--mut);font-size:14.5px}' +
    '.shop .cta{margin-top:auto;position:sticky;bottom:0;padding:12px 0 4px;background:linear-gradient(transparent,#070e29 26%)}' +
    '.shop button{min-height:46px}.shop .g1{display:block;width:100%;min-height:58px;border-radius:17px;font-weight:800;font-size:17px;color:#2a1d02;background:linear-gradient(#fff4d0,#f3d483 30%,#d0a43c);padding:8px 14px}.shop .g1:disabled{filter:grayscale(.6) brightness(.7)}' +
    '.shop .g2{display:block;width:100%;margin-top:8px;color:var(--gold2);border:1px solid var(--line);border-radius:15px;padding:8px 12px}.shop .g3{display:block;margin:6px auto 0;color:var(--mut);text-decoration:underline;font-size:14.5px;padding:6px 12px}' +
    '.shop .x{align-self:flex-start;color:var(--mut);padding:4px 14px 4px 0}.shop .er{color:#ffb3a8;margin:6px 0 0;text-align:center;font-size:14.5px}' +
    '.shop details{border:1px solid var(--line);border-radius:14px;padding:2px 14px;margin:0 0 14px}.shop summary{min-height:46px;display:flex;align-items:center;color:var(--gold2);cursor:pointer}' +
    '.shop .ck{display:flex;gap:12px;align-items:center;min-height:48px;margin:4px 0 8px}.shop .ck input{width:24px;height:24px;accent-color:#d4af37;flex:none}' +
    '.dots{display:flex;align-items:center;gap:8px;margin:4px 0 12px;font-weight:700;color:var(--gold2)}.dots i{width:13px;height:13px;border-radius:50%;border:1px solid var(--gold);display:block}.dots i.f{background:linear-gradient(#fff4d0,#d0a43c)}' +
    '.pks{display:grid;gap:8px;margin:4px 0 12px}.pks button{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:8px 14px;border:1px solid var(--line);border-radius:15px;background:rgba(22,38,92,.45);text-align:left;line-height:1.5}.pks button[aria-checked=true]{border:2px solid var(--gold2);background:rgba(212,175,55,.14);padding:7px 13px}.pks b{display:block}.pks small{display:block;color:var(--mut);font-size:13px}.pks i{font-style:normal;margin-left:auto;font-weight:800;color:var(--gold2);white-space:nowrap}.pks em{font-style:normal;font-size:12px;color:#1a1405;background:var(--gold2);border-radius:9px;padding:1px 8px;margin-left:6px}' +
    '.stp{display:flex;gap:6px;margin:6px 0}.stp i{flex:1;max-width:26px;height:8px;border-radius:5px;background:rgba(255,255,255,.14)}.stp i.f{background:linear-gradient(#fff4d0,#d0a43c)}' +
    '.aft{margin:18px 0 6px;padding:14px 16px;border:1px solid var(--line);border-radius:18px;background:rgba(22,38,92,.45);line-height:1.8;text-align:left}.aft p{margin:0 0 6px}.aft .m{color:var(--mut);font-size:14px}.aft hr{border:0;border-top:1px solid var(--line);margin:10px 0}.aft .row{display:flex;gap:8px;flex-wrap:wrap}.aft .row button,.aft .w{min-height:46px;padding:6px 14px;border:1px solid var(--line);border-radius:14px;color:var(--gold2)}.aft .w{display:block;width:100%;font-weight:700}.aft button:disabled{opacity:.6}' +
    '.pr{margin-left:auto;flex:none;font-size:13px;color:var(--gold2);white-space:nowrap;padding:2px 9px;border:1px solid var(--line);border-radius:12px}' +
    '.shopbar{margin:0 0 14px;padding:12px 16px;border:1px solid var(--line);border-radius:18px;background:rgba(22,38,92,.45);line-height:1.8}.shopbar p{margin:0}.shopbar .row{display:flex;gap:16px;flex-wrap:wrap}.shopbar button{display:block;text-align:left;min-height:44px;color:var(--gold2);text-decoration:underline}@media (prefers-reduced-motion:reduce){.shop{animation:none}}'; document.head.appendChild(s); }
  function api(op, item, ok, bad, more) { var q = { action: 'shop', op: op, item: item }; for (var k in more || {}) q[k] = more[k]; C.call(q, function (r) { if (r.on === false) V = { on: false }; else if (r.prices) V = r; ok(r); }, bad || function (r) { fail(r.msg); }); }
  function fail(m) { busy = false; var e = box && box.querySelector('.er'); if (e) e.textContent = m || 'Pas de connexion. Réessaie.'; lock(false); }
  function lock(on) { busy = on; if (box) box.querySelectorAll('.g1,.g2').forEach(function (b) { b.disabled = on || (b._need && !b._need()); }); }
  function close() { if (box) { box.remove(); box = null; document.documentElement.classList.remove('locked'); } busy = false; }
  function sheet(onBack) { close(); css(); box = el('div', 'shop'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); var d = el('div'); box.appendChild(d); box._back = function () { close(); if (onBack) onBack(); }; var x = el('button', 'x', '← Retour'); x.onclick = box._back; d.appendChild(x); document.body.appendChild(box); document.documentElement.classList.add('locked'); return d; }
  function btn(p, c, t, f, need) { var b = el('button', c, t); b._need = need; b.onclick = function () { if (busy) return; C.tap(); f(); }; if (need) b.disabled = !need(); p.appendChild(b); return b; }
  function dots(p) { var d = el('div', 'dots'); for (var i = 0; i < V.gifts; i++) d.appendChild(el('i', i < V.left ? 'f' : '')); d.appendChild(el('span', '', FA(V.left) + (V.left === 1 ? ' tirage offert restant' : ' tirages offerts restants'))); p.appendChild(d); }
  function star(n) { return FA(n) + ' ⭐'; }
  
  function cost(item, i) { var x = (V.packs[item] || [])[i || 0]; return !x ? '' : AP ? AP.price(x[2]) : star(x[1]); }
  function seen(item) { try { C.call({ action: 'shop', op: 'seen', item: item }, function () {}, function () {}); } catch (e) {} }
  
  function stamps(p, short) {
    var s = V.stamp; if (!s) return; var left = s.of - s.at, d = el('div', 'stp'); for (var i = 0; i < s.of; i++) d.appendChild(el('i', i < s.at ? 'f' : ''));
    d.setAttribute('role', 'img'); d.setAttribute('aria-label', FA(s.at) + ' sur ' + FA(s.of) + ' sceaux'); p.appendChild(d);
    p.appendChild(el('p', 'm', (V.bought || s.at > 2 ? '' : AP ? 'Les deux premiers sceaux sont offerts pour commencer ; encore ' : 'Tes deux premiers sceaux viennent de la confirmation de ton numéro ; encore ') + FA(left) + (AP ? ' de plus et un tirage t’est offert.' : ' de plus et un tirage t’est offert.') + (short ? '' : AP ? ' Un grand tirage donne 3 sceaux, un petit 2, la lecture du jour 1.' : ' Un grand tirage donne 3 sceaux, un petit 2, la lecture du jour 1.')));
  }
  
  function packs(p, item, on) {
    var P = V.packs[item], one = P[0][1], off = function (x) { var a = AP.val(P[0][2]) / P[0][0], b = AP.val(x[2]) / x[0]; return a > 0 && b > 0 ? Math.round((1 - b / a) * 100) : 0; }, cur = V.bought && P.length > 1 ? 1 : 0, w = el('div', 'pks'), nm = 0; w.setAttribute('role', 'radiogroup');
    P.forEach(function (x, i) { var b = el('button'), t = el('span'), h = el('b', '', FA(x[0]) + ' ' + { main: ['grand tirage', 'grands tirages'], tarot: ['tirage', 'tirages'], daily: ['matin', 'matins'] }[item][x[0] > 1 ? 1 : 0]); b.setAttribute('role', 'radio'); if (i === P.length - 1 && i) h.appendChild(el('em', '', 'Le moins cher à l’unité')); t.appendChild(h); if (i && AP) { if (off(x) > 0) t.appendChild(el('small', '', off(x) + ' % de moins qu’à l’unité')); } else if (i) t.appendChild(el('small', '', FA(Math.round(x[1] / x[0])) + ' ⭐ le tirage · ' + FA(x[0] * one - x[1]) + ' ⭐ de moins qu’à l’unité')); b.appendChild(t); b.appendChild(el('i', '', cost(item, i)));
      b.onclick = function () { if (busy) return; C.tap(); pick(i); }; w.appendChild(b); });
    function pick(i) { Array.prototype.forEach.call(w.children, function (b, j) { b.setAttribute('aria-checked', String(i === j)); }); on(i, P[i]); } p.appendChild(w); pick(cur);
  }

  
  function gate(item, ok, o) {
    o = o || {}; if (!C || (V && V.on === false)) return ok();
    var d = sheet(o.back); d.appendChild(el('p', 'm', 'Un instant…')); d.appendChild(el('p', 'er'));
    var me = box, r1 = null; (function go() { if (r1) { r1.remove(); r1 = null; } api('view', null, function (r) { if (box !== me) return; if (r.on === false || r.open[item] || (item === 'daily' && r.today)) { close(); return ok(); } if (AP) return AP.load(V.packs, function () { if (box === me) draw(item, ok, o); }); draw(item, ok, o); },
      function (r) { if (box !== me) return; fail(r.msg); r1 = btn(d, 'g1', 'Réessayer', function () { me.querySelector('.er').textContent = ''; go(); }); }); })();
  }
  function draw(item, ok, o) {
    var I = IT[item], d = sheet(o.back), free = V.left > 0 && !(item === 'main' && V.main_used), first = !V.phone || !V.agreed;
    seen(item); var alt = I.alt && V.ab === 'b';
    d.appendChild(el('h2', '', alt ? I.alt[0] : I.h)); d.appendChild(el('p', '', alt ? I.alt[1] : I.p));
    if (item === 'main' && V.last) d.appendChild(el('p', '', 'Ton dernier grand tirage : ' + (V.last.days ? (V.last.days === 1 ? 'hier' : 'il y a ' + FA(V.last.days) + ' jours') : 'aujourd’hui') + ', « ' + V.last.q + ' »'));
    var pay_ = !first && !free, u = el('ul'); I.b.forEach(function (x) { var l = el('li'); l.appendChild(el('b', '', x[0])); l.appendChild(el('span', '', x[1])); u.appendChild(l); }); if (!(pay_ && V.bought)) d.appendChild(u);
    if (I.s) { var de = el('details'); de.appendChild(el('summary', '', 'Voir un extrait de lecture (exemple)')); de.appendChild(el('p', '', I.s)); d.appendChild(de); }
    if (item === 'main' && V.main_used) d.appendChild(el('p', 'm', 'Si ta question est la même que la dernière fois, mieux vaut d’abord faire le pas, puis redemander. Pour une nouvelle question, cette porte est ouverte.'));
    var c = el('div', 'cta');
    function err() { c.appendChild(el('p', 'er')); d.appendChild(c); }
    if (first) {
      var h = el('p'); h.appendChild(el('b', '', 'Tes trois premiers tirages sont offerts par Morva. ')); h.appendChild(document.createTextNode('Prends ceux que tu veux. Mon conseil : que l’un d’eux soit le grand tirage, c’est le plus complet ici.')); d.appendChild(h);
      var lb = el('label', 'ck'), ch = el('input'); ch.type = 'checkbox'; ch.checked = V.agreed; lb.appendChild(ch); lb.appendChild(el('span', '', 'J’ai 18 ans ou plus et j’accepte les conditions.')); d.appendChild(lb);
      var t = el('details'); t.appendChild(el('summary', '', 'Conditions et prix')); [
        AP ? 'Cadeau : trois tirages par téléphone ; le grand tirage une seule fois.' : 'Cadeau : trois tirages par numéro ; le grand tirage une seule fois.', 'Après les cadeaux : grand tirage ' + cost('main') + ', petit tirage ' + cost('tarot') + (AP ? ', sept lectures du jour ' : ', lecture du jour ') + cost('daily') + '. La carte du jour elle-même est gratuite. Pas d’abonnement, pas de prélèvement automatique.',
        AP ? 'Un tirage acheté te reste acquis jusqu’à ce que tu l’ouvres. Les demandes de remboursement sont traitées par Apple.' : 'Tant que la première carte n’est pas retournée, tu peux renoncer et tes étoiles reviennent.', 'Morva est fait pour le plaisir et la réflexion. Il ne garantit pas l’avenir et ne remplace ni médecin, ni avocat, ni conseiller financier.',
        AP ? 'Ta question et tes cartes ne sont envoyées à un service d’IA, y compris aux États-Unis, qu’avec ton accord et seulement pour écrire la lecture. Nous ne demandons ni nom ni numéro.' : 'Ta question et tes cartes sont envoyées à un service d’IA, y compris aux États-Unis, pour écrire la lecture. Nous ne gardons pas ton numéro, seulement une trace chiffrée, pour que les cadeaux soient donnés une fois par numéro.'].forEach(function (x) { t.appendChild(el('p', 'm', x)); }); d.appendChild(t);
      var b = btn(c, 'g1', V.phone ? 'J’accepte' : AP ? 'Accepter et recevoir les cadeaux' : 'Confirmer mon numéro et recevoir les cadeaux', function () { join(item, ok, o); }, function () { return ch.checked; }); ch.onchange = function () { b.disabled = !ch.checked; }; return err();
    }
    if (V.left > 0) dots(d);
    if (free && item !== 'main' && !V.main_used && o.main) {
      d.appendChild(el('p', '', V.left === 1 ? 'C’est ton dernier cadeau. Un grand tirage coûte ' + cost('main') + ', celui-ci ' + cost(item) + ' ; ton cadeau y vaut davantage.' : 'Morva te conseille : garde un cadeau pour le grand tirage, c’est le plus complet ici.'));
      btn(c, 'g1', 'Utiliser le cadeau pour le grand tirage', function () { take('main', function () { o.main(); }, o); }); btn(c, 'g2', 'Non, utiliser le cadeau pour : ' + I.t, function () { take(item, ok, o); });
    } else if (free) btn(c, 'g1', 'Ouvrir en cadeau : ' + I.t, function () { take(item, ok, o); });
    else {
      if (V.left > 0) d.appendChild(el('p', 'm', AP ? 'Tes cadeaux valent pour un petit tirage ou la lecture du jour.' : 'Tes cadeaux valent pour un petit tirage ou la lecture du jour.'));
      var pk = 0, bb = btn(c, 'g1', '', function () { buy(item, ok, o, pk); }); packs(d, item, function (i, x) { pk = i; bb.textContent = (x[0] > 1 ? FA(x[0]) + ' × ' : '') + I.t + ' · ' + cost(item, i); }); priceNote(d, item); stamps(d);
      d.appendChild(el('p', 'm', AP ? 'Un seul paiement avec ton compte Apple, sans abonnement. Ton tirage n’expire pas.' : 'Un seul paiement, sans abonnement. Tant que rien de ton achat n’a été ouvert, tes étoiles sont remboursables.')).style.cssText = 'text-align:center;margin:0 0 4px';
      if (item === 'main' && o.daily) btn(d, 'g3', 'Une petite carte me suffit ce soir · gratuit', function () { close(); o.daily(); });
      else if (item !== 'main' && o.main) btn(d, 'g3', 'Ma question est plus grande ; voir le grand tirage', function () { close(); o.main(); });
    }
    err();
  }
  function opened(item, ok) { C.tap(1); var d = sheet(null); d.querySelector('.x').remove(); d.style.justifyContent = 'center'; d.style.textAlign = 'center'; d.appendChild(el('h2', '', 'La voie est ouverte')); d.appendChild(el('p', '', item === 'main' ? 'Installe-toi au calme. À partir d’ici, rien ne presse.' : 'Garde ta question dans ton cœur.')); btn(d, 'g1', 'Commencer', function () { close(); ok(); }).style.marginTop = '18px'; }
  function take(item, ok) { lock(true); api('gift', item, function () { opened(item, ok); }); }
  
  function wait(test, yes, no) { var n = 0, me = box; (function go() { api('view', null, function (r) { if (box !== me) return; if (test(r)) return yes(); if (++n > 14) return no(); setTimeout(go, 1100); }, function () { if (box !== me) return; if (++n > 14) return no(); setTimeout(go, 1500); }); })(); }
  function join(item, ok, o) {
    var T = C.tg(); lock(true);
    if (AP) return api('agree', null, function () { C.tap(1); draw(item, ok, o); });
    if (!V.phone && !(T && T.requestContact && T.isVersionAtLeast && T.isVersionAtLeast('6.9'))) return fail('Cette version de Telegram ne peut pas confirmer ton numéro. Mets Telegram à jour.');
    api('agree', null, function () { if (V.phone) return draw(item, ok, o);
      T.requestContact(function (yes) { if (!yes) return fail('Aucun numéro n’a été envoyé. Touche encore quand tu veux.'); wait(function (r) { return r.phone; }, function () { C.tap(1); draw(item, ok, o); }, function () { fail('La confirmation n’est pas encore arrivée. Touche encore dans quelques secondes.'); }); }); });
  }
  function buy(item, ok, o, pack) {
    var T = C.tg(); lock(true);
    if (AP) return AP.buy(V.packs[item][pack || 0][2], V.apple, function (st, r) {
      if (st === 'ok') { V = r; if (r.open[item]) return opened(item, ok); }
      if (st === 'wait') { box.querySelector('.er').textContent = 'Ton paiement est arrivé ; j’ouvre la porte…'; return; }
      fail(st === 'cancelled' ? 'Aucun paiement effectué.' : st === 'pending' ? 'L’achat attend une validation. Une fois validé, ton tirage s’ouvrira tout seul.' : st === 'price' ? 'Les prix ne sont pas arrivés de l’App Store. Réessaie dans un instant.' : r && r.msg || 'Ton paiement est passé mais n’est pas encore arrivé chez Morva. Ne paie pas une seconde fois ; rouvre l’app.');
    });
    if (!(T && T.openInvoice)) return fail('Le paiement ne s’ouvre que dans Telegram.');
    api('buy', item, function (r) { if (r.open[item] || !r.link) return opened(item, ok);
      T.openInvoice(r.link, function (st) {
        if (st === 'paid' || st === 'pending') { box.querySelector('.er').textContent = 'Ton paiement est arrivé ; j’ouvre la porte…'; return wait(function (x) { return x.open[item]; }, function () { opened(item, ok); }, function () { fail('Ton paiement est en route. Reviens à ce tirage dans un instant ; ne paie pas une seconde fois.'); }); }
        fail(st === 'failed' ? 'Le paiement n’a pas abouti. Rien n’a été débité.' : 'Aucun paiement effectué.'); }); }, null, { pack: pack || 0 });
  }
  
  function bar(host, go) {
    css(); host.textContent = ''; host.className = ''; if (!V || !V.on) return; var w = el('div', 'shopbar'), k = Object.keys(V.open).filter(function (i) { return IT[i]; });
    k.forEach(function (i) { w.appendChild(el('p', '', IT[i].t + (V.n[i] > 1 ? ': ' + FA(V.n[i]) + ' t’attendent.' : ' t’attend.'))); var r = el('div', 'row'), a = el('button', '', 'Continuer'), c = el('button', '', V.open[i] === 'gift' ? 'Rendre le cadeau' : 'Annuler et récupérer mes étoiles'); c.hidden = V.open[i] === 'reward' || (AP && V.open[i] !== 'gift'); a.onclick = function () { go(i); }; c.onclick = function () { c.disabled = true; api('cancel', i, function (x) { bar(host, go); C.toast(x.returned === 'paid' ? 'Tes étoiles sont revenues.' : 'Ton cadeau est revenu.'); }, function (x) { c.disabled = false; C.toast(x.msg); }); }; r.appendChild(a); r.appendChild(c); w.appendChild(r); });
    if (!k.length && V.left > 0) { if (V.phone) dots(w); w.appendChild(el('p', '', !V.phone ? 'Tes trois premiers tirages sont offerts. Morva te conseille : gardes-en un pour le grand tirage.' : !V.main_used ? 'Gardes-en un pour le grand tirage ; c’est le plus complet ici.' : AP ? 'Pour un petit tirage ou la lecture du jour.' : 'Pour un petit tirage ou la lecture du jour.')); }
    if (V.phone && !V.left) stamps(w, true);
    if (V.phone && !AP) { var iv = el('button', '', 'Offre un petit tirage à quelqu’un ; tu en reçois un aussi'); iv.onclick = function () { invite(iv); }; w.appendChild(iv); }
    if (V.rem) { var rm = el('button', '', 'Couper le rappel de ' + V.rem + ' h'); rm.onclick = function () { api('remind', null, function () { bar(host, go); }, function (x) { C.toast(x.msg); }, { h: 0 }); }; w.appendChild(rm); }
    if (w.children.length) host.appendChild(w);
  }
  function invite(b) { b.disabled = true; C.call({ action: 'shop', op: 'invite' }, function (r) { b.disabled = false; var T = C.tg(), u = 'https://t.me/share/url?url=' + encodeURIComponent(r.link) + '&text=' + encodeURIComponent('Je t’ai gardé ceci : avec ton premier tirage dans Morva, un petit tirage t’est offert.'); if (T && T.openTelegramLink) T.openTelegramLink(u); else root.open(u); }, function (x) { b.disabled = false; C.toast(x.msg); }); }
  
  function after(host, item, x) {
    if (!V || !V.on) return; x = x || {}; api('view', null, function () {
      if (!host.isConnected) return; css(); var w = el('div', 'aft'), rows = 0; function sep() { if (rows++) w.appendChild(el('hr')); }
      if (V.stamp && V.phone && !x.quiet) { sep(); stamps(w, true); }
      if (item === 'main' && x.action && !V.fu) { sep(); w.appendChild(el('p', '', 'Veux-tu que je te demande dans sept jours si tu as fait ce pas ?')); var f = el('button', 'w', 'Oui, rappelle-le-moi'); f.onclick = function () { f.disabled = true; C.tap(); api('follow', null, function () { f.textContent = 'C’est noté ; je demanderai dans sept jours'; }, function (e) { f.disabled = false; C.toast(e.msg); }, { text: x.action, z: -new Date().getTimezoneOffset() }); }; w.appendChild(f); w.appendChild(el('p', 'm', 'Seule cette phrase est gardée jusque-là.')); }
      if (!V.rem && !AP) { sep(); w.appendChild(el('p', '', item === 'daily' ? 'Demain, une nouvelle carte t’attend. À quelle heure te faire signe ?' : 'Tu as aussi une petite carte chaque jour. À quelle heure te faire signe ?')); var rw = el('div', 'row'); [7, 8, 9, 21].forEach(function (h) { var b = el('button', '', h + ' h'); b.onclick = function () { C.tap(); rw.querySelectorAll('button').forEach(function (z) { z.disabled = true; }); api('remind', null, function () { rw.textContent = 'D’accord ; chaque jour à cette heure. Tu peux l’arrêter quand tu veux depuis l’accueil.'; }, function (e) { rw.querySelectorAll('button').forEach(function (z) { z.disabled = false; }); C.toast(e.msg); }, { h: h, z: -new Date().getTimezoneOffset() }); }; rw.appendChild(b); }); w.appendChild(rw); }
      if (item !== 'main' && x.main && !x.dark && !x.quiet) { sep(); w.appendChild(el('p', '', x.card ? x.card + ' a parlé brièvement aujourd’hui. S’il y a une question derrière, le grand tirage la suit jusqu’au bout.' : 'Si cette réponse a réveillé une question plus grande, le grand tirage la suit jusqu’au bout.')); var g = el('button', 'w', 'Le grand tirage · ' + price('main')); g.onclick = function () { C.tap(); x.main(); }; w.appendChild(g); }
      if (V.phone && !x.quiet && !AP) { sep(); var iv = el('button', 'w', 'Offre un petit tirage à quelqu’un ; tu en reçois un aussi'); iv.onclick = function () { invite(iv); }; w.appendChild(iv); }
      if (rows) host.appendChild(w); }, function () {});
  }
  
  function day(t) { return new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }); }
  function priceNote(p, item) { var x = V.price; if (!x) return; var t = x.keep ? 'Tu gardes ton ancien prix jusqu’au ' + day(x.keep) + '.' : x.next ? 'À partir de ' + day(x.next.at) + ' ce tirage coûte ' + star(x.next.prices[item]) + '.' : x.lv === 0 ? 'C’est le prix de lancement de Morva.' : ''; if (t) p.appendChild(el('p', 'm', t)); }
  function price(item) { if (!V || !V.on) return ''; if (item === 'card') return 'gratuit'; if (item === 'any') return V.left > 0 ? 'cadeau' : 'À partir de ' + (AP ? cost('tarot') : star(V.prices.tarot)); if (V.open[item]) return 'ouvert'; if (item === 'daily' && V.today) return 'ouvert'; return V.left > 0 && !(item === 'main' && V.main_used) ? 'cadeau' : cost(item); }
  function tag(b, item) { css(); var o = b.querySelector('.pr'); if (o) o.remove(); var t = price(item); if (t) { var s = el('span', 'pr', t); s.setAttribute('dir', 'auto'); b.appendChild(s); } }
  root.MorvaShop = { init: function (c) { C = c; }, load: function (f) { api('view', null, function () { if (AP && V && V.on) AP.load(V.packs, f); else f(); }, function () { f(); }); }, off: function () { V = { on: false }; }, gate: gate, bar: bar, tag: tag, price: price, after: after, drawn: function () { return V && V.on ? V.drawn : undefined; }, on: function () { return !!(V && V.on); }, isOpen: function () { return !!box; }, back: function () { if (box && !busy) box._back(); }, cancel: function (i, f) { if (V && V.on) api('cancel', i, f || function () {}, function () {}); } };
})(window);
