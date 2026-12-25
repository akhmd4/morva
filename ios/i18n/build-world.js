#!/usr/bin/env node
/* Tarot Morva به انگلیسی، آلمانی و فرانسوی. از خروجی build/web-tarot ساخته می‌شود؛ کد فارسی دست نمی‌خورد.
   هر رشتهٔ فارسیِ دیده‌شونده باید در جدول باشد، وگرنه ساخت می‌ایستد. */
const fs = require('fs'), path = require('path'), here = __dirname, TG = process.argv[2] === 'tg', src = path.join(here, '../build/web-tarot' + (TG ? '-tg' : '')), out = path.join(here, '../build/web-world' + (TG ? '-tg' : ''));   // tg = ربات Tarot Morva، با هدیه و ستاره
const P = /[\u0600-\u06ff]/, LANGS = ['en', 'de', 'fr'], LOC = { en: 'en-GB', de: 'de-DE', fr: 'fr-FR' }, STT = { en: 'en-US', de: 'de-DE', fr: 'fr-FR' }, names = require('./names'), route = require('./route');
const NB = '\u00a0', FAD = '۰۱۲۳۴۵۶۷۸۹';
/* ß: «ss» سوئیسی در جدول؛ در بسته املای رایج آلمان */
const SZ = [[/\bweisst\b/g, 'weißt'], [/\b(G|g)ross(?=e|\b|zügig|artig)/g, '$1roß'], [/größere?/g, m => m], [/(gr|Gr)össe/g, '$1öße'], [/chliess/g, 'chließ'], [/\bhiess\b/g, 'hieß'], [/liess(?=en|t|e\b)/g, 'ließ'], [/\b(h|H)eiss(?=t|en|e\b)/g, '$1eiß'], [/\b(w|W)eiss\b/g, '$1eiß'], [/Fusssohle/g, 'Fußsohle'], [/Füsse/g, 'Füße'], [/dreissig/g, 'dreißig'], [/\b(F|f)leiss/g, '$1leiß'], [/usssen/g, 'ußen'], [/\b(a|A)ussen/g, '$1ußen'], [/\b(ä|Ä)usser/g, '$1ußer'], [/(ü|Ü)bermass/g, '$1bermaß'], [/\bMass\b/g, 'Maß'], [/Mässig/g, 'Mäßig'], [/miss alles/g, 'miss alles']];
function typo(l, t) {
  t = t.replace(/'/g, '’');
  if (l === 'fr') t = t.replace(/« /g, '«' + NB).replace(/ (»)/g, NB + '$1').replace(/ ([;:?!])/g, NB + '$1');
  if (l === 'de') { SZ.forEach(r => { t = t.replace(r[0], r[1]); }); t = t.replace(/«/g, '„').replace(/»/g, '“'); }
  return t;
}
const keys = JSON.parse(fs.readFileSync(path.join(here, 'keys.json'), 'utf8')), byId = new Map(keys.map(k => [k.i, k.t]));
const T = { en: new Map(), de: new Map(), fr: new Map() };
const rows = f => fs.readFileSync(path.join(here, f), 'utf8').split('\n').filter(Boolean).map(r => r.split('|'));
['t1.txt', 't2.txt', 't3.txt'].forEach(f => rows(f).forEach(c => { if (c.length !== 4) throw Error(f + ': ' + c.join('|')); LANGS.forEach((l, i) => T[l].set(byId.get(+c[0]), c[i + 1] === '-' ? '' : typo(l, c[i + 1]))); }));
rows('extra.txt').concat(rows('tg.txt')).forEach(c => LANGS.forEach((l, i) => T[l].set(c[0], typo(l, c[i + 1]))));
/* گفته‌های راهنما: متن بومیِ هر زبان، نه ترجمه (voice-lines.py) */
{ const V = JSON.parse(fs.readFileSync(path.join(here, 'voice-lines.json'), 'utf8')), M = new Function(fs.readFileSync(path.join(src, 'lines4.js'), 'utf8') + ';return MORVA_LINES')(); Object.keys(V).forEach(k => { if (!M[k]) throw Error('line ' + k); LANGS.forEach(l => T[l].set(M[k], typo(l, V[k][l]))); }); }
const OOPS = { en: 'That did not work. Please try again.', de: 'Das hat nicht geklappt. Versuch es noch einmal.', fr: typo('fr', "Cela n'a pas marché. Réessaie.") };
const missing = new Set();
function tr(l, t, f) {
  const k = t.trim(); if (!P.test(t)) return t; if (k === 'فارسی') return t;
  if (t === 'نه' && f === 'stage4.js') return { en: 'No', de: 'Nein', fr: 'Non' }[l];
  if (T[l].has(t)) return T[l].get(t); if (T[l].has(k)) return T[l].get(k);
  if (/^[۰-۹، ]+$/.test(t)) return t.replace(/[۰-۹]/g, d => FAD.indexOf(d)).replace(/،/g, ',');
  missing.add(f + ': ' + t); return t;
}
/* همان پیمایشگر استخراج: رشته‌ها ترجمه، توضیح‌ها حذف */
function js(s, l, f) {
  let o = '', i = 0; const n = s.length;
  while (i < n) {
    const c = s[i];
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') { while (i < n && s[i] !== '\n') i++; continue; }
    if (c === '/' && s[i + 1] === '*') { i = s.indexOf('*/', i) + 2; continue; }
    if (c === '/' && /(^|[(,=:\[!&|?;{}\n]|return)\s*$/.test(o.slice(-8))) { let j = i + 1, b = 0; while (j < n && (b || s[j] !== '/')) { if (s[j] === '\\') j++; else if (s[j] === '[') b = 1; else if (s[j] === ']') b = 0; j++; } o += s.slice(i, j + 1); i = j + 1; continue; }
    if (c === "'" || c === '"' || c === '`') { let j = i + 1; while (j < n && s[j] !== c) { if (s[j] === '\\') j++; j++; } const t = tr(l, s.slice(i + 1, j), f); if (c === '"' && t !== s.slice(i + 1, j) && t.includes('"')) throw Error('quote ' + t); o += c + t + c; i = j + 1; continue; }
    o += c; i++;
  }
  return o;
}
function html(s, l, f) {
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  return s.split(/(<script[^>]*>[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/).map(p => {
    const m = /^(<script[^>]*>)([\s\S]*)(<\/script>)$/.exec(p); if (m) return m[1] + js(m[2], l, f) + m[3];
    if (p.startsWith('<style')) return p.replace(/\/\*[\s\S]*?\*\//g, '');
    return p.replace(/>([^<>]*[\u0600-\u06ff][^<>]*)</g, (a, t) => '>' + /^\s*/.exec(t)[0] + tr(l, t.trim(), f) + /\s*$/.exec(t)[0] + '<').replace(/((?:placeholder|aria-label|alt|title|content)=")([^"]*[\u0600-\u06ff][^"]*)"/g, (a, h, t) => h + tr(l, t, f) + '"');
  }).join('');
}
function rep(s, a, b, n = 1) { const c = s.split(a).length - 1; if (c !== n) throw Error(c + '× statt ' + n + '×: ' + a); return s.split(a).join(b); }
/* جمع و مفرد و جاهایی که چسباندن رشته در زبان دیگر درست نمی‌شود */
const PLU = {
  en: { card: ['card', 'cards'], show: [' card shows: ', ' cards show: '], cut: [' cut left', ' cuts left'], more: [' more card', ' more cards'], draw: ['card to draw', 'cards to draw'], times: ['time', 'times'] },
  de: { card: ['Karte', 'Karten'], show: [' Karte zeigt: ', ' Karten zeigen: '], cut: [' Mal noch', ' Mal noch'], more: [' weitere Karte', ' weitere Karten'] },
  fr: { card: ['carte', 'cartes'], show: [' carte montre' + NB + ': ', ' cartes montrent' + NB + ': '], cut: [' coupe restante', ' coupes restantes'], more: [' autre carte', ' autres cartes'] }
};
const EMERG = {
  crisis: { en: [['United States, Canada', '988'], ['United Kingdom, Ireland', '116 123'], ['Switzerland', '143'], ['Germany', '0800 111 0 111'], ['Austria', '142'], ['France', '3114']],
    de: [['Schweiz', 'Dargebotene Hand 143'], ['Deutschland', 'TelefonSeelsorge 0800 111 0 111'], ['Österreich', 'Telefonseelsorge 142']], fr: [['Suisse', 'La Main Tendue 143'], ['France', '3114'], ['Belgique', '0800 32 123'], ['Canada', '988']] },
  danger: { en: [['Europe, including Ireland', '112'], ['United Kingdom', '999'], ['United States, Canada', '911']], de: [['Schweiz', 'Polizei 117'], ['Deutschland', 'Polizei 110'], ['Österreich', 'Polizei 133'], ['Überall in Europa', '112']], fr: [['Suisse', 'Police 117'], ['France', 'Police 17'], ['Partout en Europe', '112'], ['Canada', '911']] }
};
const CARD = l => { const N = names[l], M = N.M.split('|'), S = N.S.split('|'), R = N.R.split('|'), a = M.slice(); S.forEach(s => R.forEach(r => a.push(N.n(r, s)))); if (a.length !== 78) throw Error('78'); return a.map(x => typo(l, x)); };
/* فارسیِ کارت‌ها از خود کد */
const faCards = new Function(fs.readFileSync(path.join(src, 'cards4.js'), 'utf8') + ';return cards_().map(function(c){return c.fa})')();

fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });
['art', 'cards'].forEach(d => fs.cpSync(path.join(src, d), path.join(out, d), { recursive: true }));
['title.woff2', 't-fal.webp'].forEach(f => fs.rmSync(path.join(out, 'art', f), { force: true }));
fs.readdirSync(path.join(here, 'fonts')).forEach(f => fs.copyFileSync(path.join(here, 'fonts', f), path.join(out, 'fonts', f)));
fs.readdirSync(path.join(here, 'art')).forEach(f => fs.copyFileSync(path.join(here, 'art', f), path.join(out, 'art', f)));
if (fs.existsSync(path.join(here, 'voice'))) fs.cpSync(path.join(here, 'voice'), path.join(out, 'voice'), { recursive: true });
fs.copyFileSync(path.join(src, 'apple-touch-icon.png'), path.join(out, 'apple-touch-icon.png')); fs.writeFileSync(path.join(out, 'index.html'), fs.readFileSync(path.join(here, 'go.html'), 'utf8').replace("['en','de','fr']", TG ? "['en','de','fr']" : "['en','de','fr','fa']"));
/* CSS: یک بار برای هر سه زبان */
const FACES = fs.readdirSync(path.join(here, 'fonts')).filter(f => /woff2$/.test(f)).map(f => { const m = /^(.*)-(latin|latin-ext)-(\d+)-/.exec(f); return `@font-face{font-family:${m[1] === 'marcellus' ? 'MorvaTitle' : 'Vazirmatn'};src:url(fonts/${f}) format("woff2");font-weight:${m[3]};font-display:block;unicode-range:${m[2] === 'latin' ? 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' : 'U+0100-0130,U+0132-0151,U+0154-02BA,U+1E00-1E9F,U+1EF2-1EFF'}}`; }).join('\n');
const ltr = s => s.replace(/text-align:right/g, 'text-align:left').replace(/direction:rtl/g, 'direction:ltr');
let css = fs.readFileSync(path.join(src, 'lux4.css'), 'utf8'); css = rep(css, '@font-face{font-family:MorvaTitle;src:url(art/title.woff2) format("woff2");font-display:swap}', '').replace(/\/\*[\s\S]*?\*\//g, '');
css = rep(css, 'background-image:url(art/emerald-bg.webp);', '');
fs.writeFileSync(path.join(out, 'lux4.css'), ltr(css) + '\n' + fs.readFileSync(path.join(here, 'world.css'), 'utf8'));
fs.writeFileSync(path.join(out, 'ios.css'), FACES + '\n' + ltr(fs.readFileSync(path.join(src, 'ios.css'), 'utf8').split('\n').filter(x => !x.startsWith('@font-face')).join('\n').replace(/\/\*[\s\S]*?\*\//g, '')));

const JS = ['feel.js', 'engine4.js', 'cards4.js', 'spreads4.js', 'book4.js', 'voice4.js', 'lines4.js', 'orb4.js', 'breath4.js', 'prelude4.js', 'stage4.js', 'live4.js', 'sheet4.js', 'lux4.js', 'ios.js'].concat(['shop4.js']);
for (const l of LANGS) {
  const C = CARD(l), W = PLU[l], loc = LOC[l], ren = s => { JS.concat(['shop4.js', 'hafez4.js']).forEach(f => { s = s.replace(new RegExp('(["\'])' + f.replace('.', '\\.') + '(\\?v=\\d+)?\\1', 'g'), '$1' + f.replace('.js', '.' + l + '.js') + '$1'); }); return s.replace(/(['"])(index|ritual)\.html/g, '$1$2.' + l + '.html'); };
  const locale = s => s.replace(/'fa-IR-u-ca-persian'/g, `'${loc}'`).replace(/toLocale(String|DateString)\('fa(-IR)?'/g, `toLocale$1('${loc}'`);
  const F = {};
  JS.forEach(f => { F[f] = fs.readFileSync(path.join(src, f), 'utf8'); });
  /* ── تغییرهای کد پیش از ترجمه ── */
  F['cards4.js'] = rep(F['cards4.js'], 'function cards_() {', 'function cards_() { var o = cards0_(), N = ' + JSON.stringify(C) + ', S = ' + JSON.stringify(names[l].S.split('|')) + '; o.forEach(function (c, i) { c.fa = N[i]; if (c.suit) c.suit = S[Math.floor((i - 22) / 14)]; }); return o; }\nfunction cards0_() {');
  F['cards4.js'] = F['cards4.js'].replace(/^(  \[)'[^']*', '([^']+)'(, ')/gm, "$1'', '$2'$3").replace(/^var RANKS = [\s\S]*?\]\];/m, "var RANKS = 'Ace Two Three Four Five Six Seven Eight Nine Ten Page Knight Queen King'.split(' ').map(function (x) { return ['', x]; });");
  let sp = F['spreads4.js']; const a = sp.indexOf('var TOPIC4_'), b = sp.indexOf('var GUARD_Q4_'), c = sp.indexOf('function norm4_'), d = sp.indexOf('function aim4_'), e = sp.indexOf('function route4_'), g = sp.indexOf('function spread_('); if ([a, b, c, d, e, g].some(x => x < 0)) throw Error('spreads');
  const R = route[l], ids = [...sp.matchAll(/^  \['(\w+)', 'w_\w+', (\/.*?\/|null), '/gm)]; if (ids.length !== 38 && ids.length < 30) throw Error('aims ' + ids.length);
  const obj = o => '{ ' + Object.keys(o).map(k => k + ': ' + o[k]).join(', ') + ' }', used = new Set();
  sp = sp.slice(0, a) + `var TOPIC4_ = [${Object.keys(R.topic).map(k => `['${k}', ${R.topic[k]}]`).join(', ')}];\nvar STOP4_ = ${obj(R.stop)}, GUARD4_ = ${obj(R.guard)};\n` + sp.slice(b, c) +
    "function norm4_(t) { return String(t || '').toLowerCase().replace(/\\u00df/g, 'ss').normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/\\u0153/g, 'oe').replace(/[\\u2018\\u2019`]/g, \"'\").replace(/\\s+/g, ' ').trim(); }\n" + sp.slice(d, e) +
    `function route4_(text) {
  var t = norm4_(text), out = { aim: 'open', topic: null, term: null, guard: null, stop: null, yesno: false }, i, k;
  if (!t) { out.aim = 'lost'; return out; }
  for (k in STOP4_) if (STOP4_[k].test(t)) { out.stop = k; return out; }
  for (k in GUARD4_) if (GUARD4_[k].test(t)) { out.guard = k; break; }
  for (i = 0; i < TOPIC4_.length; i++) if (TOPIC4_[i][1].test(t)) { out.topic = TOPIC4_[i][0]; break; }
  out.yesno = !out.guard && ${R.q}.test(t);
  if (out.guard) { out.aim = { health: 'energy', law: 'help', bet: 'balance', death: 'deep', spy: 'bond' }[out.guard]; return out; }
  if (aim4_('fields').rx.test(t)) { out.aim = 'fields'; return out; }
  for (i = 0; i < AIMS4.length; i++) if (AIMS4[i].rx && AIMS4[i].rx.test(t)) { out.aim = AIMS4[i].id; break; }
  if (t.length > 160 && /^(open|matter|love|life|act)$/.test(out.aim)) out.aim = 'complex';
  if (out.aim === 'term') out.term = ${R.year}.test(t) ? 'یک سال' : ${R.m3}.test(t) ? 'سه ماه' : ${R.week}.test(t) ? 'یک هفته' : 'یک ماه';
  return out;
}
` + sp.slice(g);
  sp = sp.replace(/^(  \['(\w+)', 'w_\w+', )(\/.*?\/)(, ')/gm, (m, h, id, rx, z) => { if (!R.aim[id]) throw Error(l + ' aim ' + id); used.add(id); return h + R.aim[id] + z; });
  Object.keys(R.aim).forEach(k => { if (!used.has(k)) throw Error(l + ' unused aim ' + k); });
  F['spreads4.js'] = sp;
  let v = F['voice4.js']; const v1 = v.indexOf('  function tidy(t) {'), v2 = v.indexOf('  function joinResults'); v = v.slice(0, v1) + "  function tidy(t) { t = String(t || '').replace(/\\s+/g, ' ').trim(); return t.slice(0, 400); }\n" + v.slice(v2); F['voice4.js'] = rep(v, "r.lang = 'fa-IR'", `r.lang = '${STT[l]}'`);
  F['book4.js'] = rep(rep(F['book4.js'], "'عدد ' + ['', 'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه', 'ده'][r]", { en: "'The number ' + r", de: "'Die Zahl ' + r", fr: "'Le nombre ' + r" }[l]), "SUIT4_[as][0] + 'ی نیامد", "SUIT4_[as][0] + 'ی نیامد");
  F['orb4.js'] = rep(F['orb4.js'], "fetch('voice/' + id + '.mp3?v=3')", `fetch('voice/${l}/' + id + '.mp3')`);
  { // راهنما به قرعه؛ ولی فقط بین صداهایی که همهٔ جمله‌هایشان ساخته شده. اگر هیچ‌کدام کامل نیست، کامل‌ترین.
    const d = __dirname + '/voice/' + l, n = r => { try { return require('fs').readdirSync(d).filter(x => x.startsWith(r + '_')).reduce((q, x) => q + (/_(hello|sit|trust|cup|how|drift|earth|light|open|ask|heard|silent)\./.test(x) ? 10 : 1), 0); } catch (e) { return 0; } }, f = n('f'), m = n('m');
    if (f !== m) F['orb4.js'] = rep(F['orb4.js'], "return (v = a[0] & 1 ? 'm' : 'f');", `return (v = '${m > f ? 'm' : 'f'}');`);
    console.log('voice', l, 'f', f, 'm', m, f === m ? 'lot' : m > f ? 'm' : 'f');
  }
  {
    let s = F['shop4.js'], cut2 = (x, y) => { const p = s.indexOf(x), q = s.indexOf(y, p); if (p < 0 || q < 0) throw Error('shop ' + x); s = s.slice(0, p) + s.slice(q); };
    cut2("    hafez: { t: 'فال حافظ'", "    daily: { t: 'تفسیر");
    s = s.replace(/s\.textContent =\n[\s\S]*?document\.head\.appendChild\(s\); \}/, m => m.replace(/\b(left|right)\b/g, x => x === 'left' ? 'right' : 'left').replace('padding:8px 26px 8px 0', 'padding:8px 0 8px 26px').replace('padding:4px 0 4px 14px', 'padding:4px 14px 4px 0'));
    s = rep(s, "FA(x[0]) + ' ' + nm)", "FA(x[0]) + ' ' + " + { en: "({ main: 'full reading', tarot: 'reading', daily: 'morning' }[item] + (x[0] > 1 ? 's' : '')))", de: "{ main: ['grosse Legung', 'grosse Legungen'], tarot: ['Legung', 'Legungen'], daily: ['Morgen', 'Morgen'] }[item][x[0] > 1 ? 1 : 0])".replace(/gross/g, 'große'.slice(0, 4)), fr: "{ main: ['grand tirage', 'grands tirages'], tarot: ['tirage', 'tirages'], daily: ['matin', 'matins'] }[item][x[0] > 1 ? 1 : 0])" }[l]);
    s = rep(s, "nm = { main: 'فال کامل', tarot: 'فال', hafez: 'غزل', daily: 'صبح' }[item]", 'nm = 0');
    s = rep(s, "'هر ' + nm + ' ' + FA(Math.round(x[1] / x[0])) + ' ⭐ · ' + FA(x[0] * one - x[1]) + ' ⭐ کمتر از تکی'", 'FA(Math.round(x[1] / x[0])) + ' + { en: "' ⭐ each · ' + FA(x[0] * one - x[1]) + ' ⭐ less than one by one'", de: "' ⭐ pro Legung · ' + FA(x[0] * one - x[1]) + ' ⭐ weniger als einzeln'", fr: "' ⭐ le tirage · ' + FA(x[0] * one - x[1]) + ' ⭐ de moins qu’à l’unité'" }[l]);
    s = rep(s, "'آخرین فال کاملت ' + (V.last.days ? FA(V.last.days) + ' روز پیش' : 'همین امروز') + ' بود: «' + V.last.q + '»'", { en: "'Your last full reading was ' + (V.last.days ? (V.last.days === 1 ? 'yesterday' : FA(V.last.days) + ' days ago') : 'today') + ': “' + V.last.q + '”'", de: "'Deine letzte große Legung war ' + (V.last.days ? (V.last.days === 1 ? 'gestern' : 'vor ' + FA(V.last.days) + ' Tagen') : 'heute') + ': „' + V.last.q + '“'", fr: "'Ton dernier grand tirage : ' + (V.last.days ? (V.last.days === 1 ? 'hier' : 'il y a ' + FA(V.last.days) + ' jours') : 'aujourd’hui') + ', « ' + V.last.q + ' »'" }[l]);
    s = rep(s, "(AP ? '' : '، حافظ ' + star(V.prices.hafez)) + ", ''); s = rep(s, "Math.min(V.prices.tarot, V.prices.hafez)", 'V.prices.tarot');
    s = rep(s, "'نه، ' + I.t + ' را با هدیه می‌گیرم'", { en: "'No, use the gift for: ' + I.t", de: "'Nein, Geschenk einlösen für: ' + I.t", fr: "'Non, utiliser le cadeau pour : ' + I.t" }[l]);
    s = rep(s, "I.t + ' را با هدیه باز کن'", { en: "'Open as a gift: ' + I.t", de: "'Als Geschenk öffnen: ' + I.t", fr: "'Ouvrir en cadeau : ' + I.t" }[l]);
    s = rep(s, "(x[0] > 1 ? FA(x[0]) + ' ' : '')", "(x[0] > 1 ? FA(x[0]) + ' × ' : '')");
    s = rep(s, "'آغاز ' + IT[item].t", { en: "'Begin'", de: "'Beginnen'", fr: "'Commencer'" }[l]);
    s = rep(s, "return !AP || i !== 'hafez';", 'return IT[i];');
    s = rep(s, "'«' + x.card + '» امروز کوتاه", "x.card + ' امروز کوتاه");
    s = rep(s, "h === 21 ? '۹ شب' : FA(h) + ' صبح'", { en: "h === 21 ? '9 pm' : h + ' am'", de: "h + ' Uhr'", fr: "h + ' h'" }[l]);
    s = rep(s, "FA(off(x)) + '٪ ارزان‌تر از تکی'", { en: "off(x) + '% less than one by one'", de: "off(x) + ' % weniger als einzeln'", fr: "off(x) + ' % de moins qu’à l’unité'" }[l]);
    s = rep(s, "'یادآوری ساعت ' + FA(V.rem) + ' را خاموش کن'", { en: "'Switch off the ' + (V.rem === 21 ? '9 pm' : V.rem + ' am') + ' reminder'", de: "'Erinnerung um ' + V.rem + ' Uhr ausschalten'", fr: "'Couper le rappel de ' + V.rem + ' h'" }[l]);
    if (l === 'en') s = rep(s, "FA(V.left) + ' فالِ هدیه داری'", "FA(V.left) + (V.left === 1 ? ' gift reading left' : ' gift readings left')"); if (l === 'de') s = rep(s, "FA(V.left) + ' فالِ هدیه داری'", "FA(V.left) + (V.left === 1 ? ' geschenkte Legung übrig' : ' geschenkte Legungen übrig')"); if (l === 'fr') s = rep(s, "FA(V.left) + ' فالِ هدیه داری'", "FA(V.left) + (V.left === 1 ? ' tirage offert restant' : ' tirages offerts restants')");
    F['shop4.js'] = s; F['sheet4.js'] = rep(F['sheet4.js'], "e.message && /[ا-ی]/.test(e.message) ? e.message", 'e.message && !/^(undefined|null|Failed)/.test(e.message) ? e.message');
  }
  F['ios.js'] = rep(F['ios.js'], "return full ? o.weekday + ' ' + o.day + ' ' + o.month + ' ' + o.year : o.day + ' ' + o.month;", `return new Intl.DateTimeFormat('${loc}', full ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' } : { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(day + 'T12:00:00Z'));`);
  let sh = F['sheet4.js']; sh = rep(sh, "c.direction = 'rtl'", "c.direction = 'ltr'", 2); sh = rep(sh, "o[3] === 'c' ? 'center' : 'right'", "o[3] === 'c' ? 'center' : 'left'"); sh = rep(sh, "o[3] === 'c' ? W / 2 : W - P", "o[3] === 'c' ? W / 2 : P"); sh = rep(sh, 'x = (W + tot) / 2 - (i % per + 1) * cw - (i % per) * gx', 'x = (W - tot) / 2 + (i % per) * (cw + gx)'); sh = rep(sh, "'art/t-fal.webp'", "'art/t-world.webp'"); sh = sh.replace("/[ا-ی]/.test(e.message)", 'e instanceof Error && !/undefined|null|not a/.test(e.message)'); F['sheet4.js'] = sh;
  let st = F['stage4.js']; if (l === 'en') st = rep(st, "</b> بار' + (S.ops.length", "</b> ' + (S.ops.length === 1 ? 'time' : 'times') + (S.ops.length"); F['stage4.js'] = st;
  /* نام خال‌ها در AREA/TEMPER و بانک کوتاه */
  const FAS = ['عصا', 'جام', 'شمشیر', 'سکه'], SN = names[l].S.split('|'); FAS.forEach((x, i) => T[l].set(x, SN[i]));
  let I = fs.readFileSync(path.join(src, 'index.html'), 'utf8'), Q = fs.readFileSync(path.join(src, 'ritual.html'), 'utf8');
  I = rep(I, ".replace(/^موضوع نیت: [^.]*\\.\\s*/, '')", ''); I = rep(I, 'split(/[،,]', 'split(/[,]');
  [' MorvaLive.attach($(\'gem-h\'), \'gem-hafez\', \'emerald\');', '  MorvaLive.attach($(\'live-h\'), \'hafez-x\', \'emerald\');'].forEach(x => { I = rep(I, x, ''); });
  const cut = (s, x, y) => { const p = s.indexOf(x), q = s.indexOf(y, p); if (p < 0 || q < 0) throw Error('cut ' + x); return s.slice(0, p) + s.slice(q); };
  I = I.replace(/ *<(h3|p|div) class="oh[^"]*">[\s\S]*?<\/\1>\n/g, ''); I = I.replace(/ *<blockquote class="oh">[\s\S]*?<\/blockquote>\n/g, ''); I = rep(I, '<div class="hero edh">', '<div class="hero edh" hidden>');
  I = rep(I, '<img class="lg-h" src="art/logo-hafez.webp" alt="">', '', 2); I = I.replace(/ src="art\/(gem-hafez|hafez|logo-hafez)\.webp(\?v=\d+)?"/g, '');
  I = rep(I, '<div class="foot">', '<div class="langs" role="group" aria-label="Language">' + [['en', 'English'], ['de', 'Deutsch'], ['fr', 'Français']].concat(TG ? [] : [['fa', '\u0641\u0627\u0631\u0633\u06cc']]).map(x => `<button type="button" lang="${x[0]}"${x[0] === l ? ' aria-current="true"' : ''} onclick="MorvaLangs.set('${x[0]}')">${x[1]}</button>`).join('') + '</div>\n    <div class="foot">');
  I = rep(I, "FA(sp.k) + ' کارت · '", `FA(sp.k) + (sp.k === 1 ? ' ${W.card[0]} · ' : ' ${W.card[1]} · ')`);
  I = rep(I, "پرسش مهمی داری و وقت داری: فال کامل تاروت.<br>جوابی کوتاه می‌خواهی: فال کوتاه تاروت.<br>دلت شعر و پند می‌خواهد: فال حافظ.", "پرسش مهمی داری و وقت داری: فال کامل تاروت.<br>جوابی کوتاه می‌خواهی: فال کوتاه تاروت.");
  Q = rep(Q, "FA(x.k) + ' کارت می‌گوید: '", `FA(x.k) + (x.k === 1 ? '${W.show[0]}' : '${W.show[1]}')`); Q = rep(Q, "FA(col) + ' کوپ مانده'", `FA(col) + (col === 1 ? '${W.cut[0]}' : '${W.cut[1]}')`); Q = rep(Q, "FA(rest.length) + ' کارتِ دیگر'", `FA(rest.length) + (rest.length === 1 ? '${W.more[0]}' : '${W.more[1]}')`);
  const low = l === 'de' ? 'AREA[s.topic][0]' : "AREA[s.topic][0].replace(/^./, function (c) { return c.toLowerCase(); })"; Q = rep(Q, "s.aim.q.replace('این موضوع', AREA[s.topic][0])", `s.aim.q.replace('این موضوع', ${low})`);
  { const p = Q.indexOf("['ایران'"), q = Q.indexOf("].concat([['کشورهای دیگر'", p); if (p < 0 || q < 0) throw Error('emerg'); Q = Q.slice(0, p).replace(/, $/, '') + '].concat(k === \'crisis\' ? ' + JSON.stringify(EMERG.crisis[l]) + ' : ' + JSON.stringify(EMERG.danger[l]) + ').concat([[\'کشورهای دیگر\'' + Q.slice(q + "].concat([['کشورهای دیگر'".length); }
  const page = s => { s = rep(s, '<html lang="fa" dir="rtl">', `<html lang="${l}" dir="ltr">`); s = rep(s, '<script src="ios.js"></script>', `<script src="lang.${l}.js"></script><script src="ios.js"></script>`); return ltr(ren(locale(html(s, l, 'page')))); };
  fs.writeFileSync(path.join(out, `index.${l}.html`), page(I)); fs.writeFileSync(path.join(out, `ritual.${l}.html`), page(Q));
  JS.forEach(f => fs.writeFileSync(path.join(out, f.replace('.js', '.' + l + '.js')), ltr(ren(locale(js(F[f], l, f))))));
 fs.copyFileSync(path.join(here, 'hafez.js'), path.join(out, `hafez4.${l}.js`));
  /* فرهنگ پاسخ‌های سرور */
  const D = {}; keys.filter(k => /^(cards4|spreads4)\.js$/.test(k.f)).forEach(k => { const t = T[l].get(k.t); if (t) D[k.t] = t; });
  FAS.forEach((x, i) => { D[x] = SN[i]; }); T[l].forEach((t, k) => { if (/^(کار و رشد|عشق و خانواده|جمع و کشمکش|پول و دارایی|شهود|احساس|اندیشه|حس عملی|آغاز راه و ساختنِ خود|آدم‌ها و پیوندها|گفت‌وگو، اختلاف و خیر همگانی|پایه و منابع)$/.test(k)) D[k] = t; });
  /* چیدمان‌های چندتکه: نامِ جایگاه‌ها از خود کد دو زبان */
  const ev = code => new Function(code + ';return {A:SPREADS4,B:SPREADS}')(), fa = ev(fs.readFileSync(path.join(src, 'cards4.js'), 'utf8') + fs.readFileSync(path.join(src, 'spreads4.js'), 'utf8')), tx = ev(fs.readFileSync(path.join(out, `cards4.${l}.js`), 'utf8') + fs.readFileSync(path.join(out, `spreads4.${l}.js`), 'utf8'));
  ['A', 'B'].forEach(z => Object.keys(fa[z]).forEach(k => ['pos', 'mean'].forEach(w => (fa[z][k][w] || []).forEach((x, i) => { if (!D[x]) D[x] = tx[z][k][w][i]; }))));
  faCards.forEach((x, i) => { D[x] = C[i]; }); rows('server.txt').concat(rows('tg-server.txt')).forEach(c => { D[c[0]] = typo(l, c[LANGS.indexOf(l) + 1]); }); T[l].forEach((t, k) => { if (/^(فال حافظ|مُروا)$/.test(k)) return; });
  const O = {}; ['یک سال', 'سه ماه', 'یک هفته', 'یک ماه'].forEach(x => { O[T[l].get(x)] = x; });
  fs.writeFileSync(path.join(out, `lang.${l}.js`), fs.readFileSync(path.join(here, 'lang.js'), 'utf8').replace('__LANG__', l).replace('__DICT__', () => JSON.stringify(D)).replace('__OUT__', () => JSON.stringify(O)).replace('__OOPS__', () => OOPS[l]));
}
/* اپ آیفون و اندروید: فارسی هم در همین بسته، بی هیچ تغییر در متن؛ فقط نام فایل‌ها .fa می‌گیرد */
if (!TG) {
  const nm = s => { JS.concat(['hafez4.js']).forEach(f => { s = s.replace(new RegExp('(["\'])' + f.replace('.', '\\.') + '(\\?v=\\d+)?\\1', 'g'), '$1' + f.replace('.js', '.fa.js') + '$1'); }); return s.replace(/(['"])(index|ritual)\.html/g, '$1$2.fa.html').replace(/(["'])(lux4|ios)\.css(\?v=\d+)?\1/g, '$1$2.fa.css$1'); };
  JS.concat(['hafez4.js']).forEach(f => fs.writeFileSync(path.join(out, f.replace('.js', '.fa.js')), nm(fs.readFileSync(path.join(src, f), 'utf8'))));
  ['lux4', 'ios'].forEach(f => fs.copyFileSync(path.join(src, f + '.css'), path.join(out, f + '.fa.css')));
  fs.appendFileSync(path.join(out, 'lux4.fa.css'), '\n.langs{display:flex;justify-content:center;gap:6px;margin:18px 0 2px;direction:ltr}.langs button{min-height:44px;padding:6px 14px;color:var(--mut);font-size:15px}.langs [aria-current]{color:var(--gold2);border-bottom:1px solid var(--gold)}\n');
  ['fonts', 'art'].forEach(d => fs.readdirSync(path.join(src, d)).forEach(f => { const t = path.join(out, d, f); if (!fs.existsSync(t)) fs.copyFileSync(path.join(src, d, f), t); }));
  fs.readdirSync(path.join(src, 'voice')).forEach(f => fs.copyFileSync(path.join(src, 'voice', f), path.join(out, 'voice', f)));
  const bar = '<div class="langs" role="group" aria-label="زبان">' + [['en', 'English'], ['de', 'Deutsch'], ['fr', 'Français'], ['fa', 'فارسی']].map(x => `<button type="button" lang="${x[0]}"${x[0] === 'fa' ? ' aria-current="true"' : ''} onclick="try{localStorage.setItem('morva_lang','${x[0]}')}catch(e){}location.replace('index.${x[0]}.html')">${x[1]}</button>`).join('') + '</div>\n    <div class="foot">';
  fs.writeFileSync(path.join(out, 'index.fa.html'), rep(nm(fs.readFileSync(path.join(src, 'index.html'), 'utf8')), '<div class="foot">', bar)); fs.writeFileSync(path.join(out, 'ritual.fa.html'), nm(fs.readFileSync(path.join(src, 'ritual.html'), 'utf8')));
}
if (missing.size) { console.error([...missing].join('\n')); process.exit(1); }
/* بازماندهٔ فارسی: فقط در فرهنگ lang.*.js مجاز است */
let bad = 0; fs.readdirSync(out).filter(f => /\.(html|js|css)$/.test(f) && !/^lang\.|\.fa\.(html|js|css)$/.test(f)).forEach(f => { fs.readFileSync(path.join(out, f), 'utf8').split('\n').forEach((x, i) => { const m = /.{0,60}[\u0600-\u06ff].{0,60}/.exec(x.replace('>فارسی<', '')); if (m) { bad++; console.error(f + ':' + (i + 1) + ' ' + m[0]); } }); });
if (bad) process.exit(1);
if (TG) fs.readdirSync(out).filter(f => /\.html$/.test(f)).forEach(f => {            // نسخه از روی محتوا: گوشی هرگز صفحهٔ نو را با کد کهنه باز نمی‌کند
  const p = path.join(out, f), H = require('crypto'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/(<script src=")([\w.]+\.js)(\?v=\d+)?"/g, (m, a, n) => a + n + '?v=' + H.createHash('sha1').update(fs.readFileSync(path.join(out, n))).digest('hex').slice(0, 8) + '"'));
});
console.log('world:', fs.readdirSync(out).length, 'entries');
