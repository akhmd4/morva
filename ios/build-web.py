#!/usr/bin/env python3
"""صفحه‌های مُروا را برای بستهٔ آیفون آماده می‌کند. هر جایگزینی باید دقیقاً به تعداد گفته‌شده پیدا شود، وگرنه ساخت می‌ایستد."""
import pathlib, re, shutil, sys
# یک هسته، دو اپ: build-web.py tarot | hafez ؛ بی‌نام = درگاه هر دو (فقط برای آزمون)
ed = sys.argv[1] if len(sys.argv) > 1 else ''; tg = sys.argv[2:] == ['tg']; assert ed in ('', 'tarot', 'hafez')
here = pathlib.Path(__file__).resolve().parent; src = here.parent; out = here / 'build' / ('web' + (ed and '-' + ed) + ('-tg' if tg else ''))
shutil.rmtree(out, ignore_errors=True); (out / 'fonts').mkdir(parents=True)
def rep(s, a, b, n=1):
    assert s.count(a) == n, f'{s.count(a)}× statt {n}×: {a[:80]}'
    return s.replace(a, b)
JS = ['feel.js', 'shop4.js', 'engine4.js', 'cards4.js', 'spreads4.js', 'book4.js', 'voice4.js', 'lines4.js', 'orb4.js', 'breath4.js', 'stage4.js', 'live4.js', 'prelude4.js', 'sheet4.js', 'hafez4.js']
for f in JS: shutil.copy(src / f, out / f)
for f in ['apple-touch-icon.png']: shutil.copy(src / f, out / f)
for d in ['cards', 'voice', 'art', 'hz']:
    if d not in {'tarot': ['hz'], 'hafez': ['cards']}.get(ed, []): shutil.copytree(src / d, out / d)
for p in {'tarot': 'hafez hafez-x hafez-x-n hafez-s gem-hafez gem-hafez-n logo-hafez seal-h emerald-bg emerald t-hfz band-h lining qr-h'.split(), 'hafez': 'back back-x back-x-n back-s gem-tarot gem-tarot-n logo-tarot seal lapis-bg lapis t-fal band qr-t'.split()}.get(ed, []): (out / 'art' / (p + '.webp')).unlink()
if ed == 'hafez':
    for f in (out / 'voice').glob('*.mp3'):
        if f.stem[2:] not in 'hello sit trust back cup how drift earth light open'.split(): f.unlink()
for f in ['lux4.css', 'lux4.js']: shutil.copy(src / f, out / f)
for f in ['ios.js', 'ios.css']: shutil.copy(here / 'web-src' / f, out / f)
for f in (here / 'web-src').glob('*.woff2'): shutil.copy(f, out / 'fonts' / f.name)
shutil.copy(here / 'web-src' / 'Vazirmatn-OFL.txt', out / 'fonts' / 'OFL.txt')
HEAD = '<link rel="stylesheet" href="ios.css"><script src="ios.js"></script>'; TGJS = '<script src="https://telegram.org/js/telegram-web-app.js"></script>'
if tg:                                                       # بی‌پلِ آیفون؛ فقط تاریخ به زبان کاربر
    d = next(x for x in (here / 'web-src' / 'ios.js').read_text('utf8').split('\n') if x.startswith('  function date('))
    (out / 'ios.js').write_text("(function () {\n  window.MorvaDate = { date: date };\n" + d + "\n})();\n", 'utf8')
    (out / 'ios.css').write_text('\n'.join(x for x in (out / 'ios.css').read_text('utf8').split('\n') if 'ios-sheet' not in x), 'utf8')
DATE = 'MorvaDate' if tg else 'MorvaIOS'
fonts = re.compile(r'<link[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\n?')
i = (src / 'index.html').read_text('utf8')
if ed == 'hafez':                                            # آیفون: صدا هنگام پاسخ مستقیم از خود گنجور پخش می‌شود؛ نه در بسته است و نه روی سرور ما. شرط گنجور: نام خواننده و منبع بیاید
    ff = (here / 'web-src' / 'hafez-ff.json').read_text('utf8'); h = (out / 'hafez4.js').read_text('utf8')
    for a, b in [("CREDIT = 'خوانش: فریدون فرح‌اندوز · ' + CREDIT_TEXT", "CREDIT = 'خوانش: فریدون فرح‌اندوز، از سایت گنجور · ' + CREDIT_TEXT"), ('function voiced(n) { return n < 1000; }', 'var FF = ' + ff + ';\n  function voiced(n) { return !!FF[n]; }'), ('voiced: voiced,', "voiced: voiced, src: function (n) { return 'https://i.ganjoor.net/' + FF[n]; },")]: h = rep(h, a, b)
    (out / 'hafez4.js').write_text(h, 'utf8')
    s = (out / 'shop4.js').read_text('utf8')                 # فروشگاهِ اپ حافظ: فقط حافظ، با رنگ زمرد
    for a, b in [("' مُهر تا یک فال کوتاهِ هدیه.'", "' مُهر تا یک فال حافظِ هدیه.'"), ("' فال کامل ۳ مُهر دارد، فال کوتاه ۲، تفسیر فال امروز ۱.'", "' هر غزل ۱ مُهر دارد.'"),
                 ("'سه فالِ اولت هدیهٔ مُرواست. '", "'سه غزلِ اولت هدیهٔ مُرواست. '"), ("'هر کدام را خواستی بردار؛ پیشنهاد من این است که حتماً یکی‌اش فال کامل تاروت باشد، چون کامل‌ترین فالِ اینجاست.'", "'هر وقت نیتی داشتی، یکی را باز کن.'"),
                 ("'هدیه: سه فال برای هر گوشی؛ فال کامل تاروت یک بار.'", "'هدیه: سه فال حافظ برای هر گوشی.'"),
                 ("'پس از هدیه‌ها: فال کامل تاروت ' + cost('main') + '، فال کوتاه تاروت ' + cost('tarot') + (AP ? '' : '، حافظ ' + star(V.prices.hafez)) + (AP ? '، هفت تفسیر فال امروز ' : '، تفسیر فال امروز ') + cost('daily') + '. خودِ کارت امروز رایگان است. اشتراک و برداشت خودکار نداریم.'", "'پس از هدیه‌ها: یک غزل ' + cost('hafez') + '، پنج غزل ' + cost('hafez', 1) + '. اشتراک و برداشت خودکار نداریم.'"),
                 ("'پرسش و کارت‌هایت فقط با اجازهٔ", "'نیت و غزلت فقط با اجازهٔ"), ("'سه فالِ اولت هدیه است. پیشنهاد مُروا: یکی‌اش را حتماً برای فال کامل تاروت بردار.' : !V.main_used ? 'یکی را برای فال کامل تاروت نگه دار؛ کامل‌ترین فالِ اینجاست.' : AP ? 'برای فال کوتاه تاروت یا فال امروز.'", "'سه غزلِ اولت هدیه است.' : AP ? 'هر وقت نیتی داشتی، یکی را باز کن.'"),
                 ("return !AP || i !== 'hafez';", "return i === 'hafez';"), ("cost('tarot') : star(Math", "cost('hafez') : star(Math")]: s = rep(s, a, b)
    s = rep(s, "item === 'daily' ? 'فردا کارتِ تازه‌ای داری. کِی صدایت کنم؟' : 'هر روز یک کارت کوچک هم داری. کِی صدایت کنم؟'", "'شب جمعه، شب یلدا و نوروز یادت بیندازم؟'")
    s = rep(s, '[7, 8, 9, 21].forEach', '[19, 21].forEach'); s = rep(s, "h === 21 ? '۹ شب' : FA(h) + ' صبح'", "h === 21 ? 'ساعت ۹ شب' : 'ساعت ۷ شب'")
    s = rep(s, 'باشد؛ هر روز همان ساعت.', 'باشد؛ شب‌های جمعه، یلدا و نوروز.'); s = rep(s, "'یادآوری ساعت ' + FA(V.rem) + ' را خاموش کن'", "'یادآوری شب جمعه را خاموش کن'")
    j = (out / 'ios.js').read_text('utf8')
    j = rep(j, "NOTE = { body: 'کارت امروزت منتظر است. یک نفس، یک بُر، یک کارت.', week: 0, days: [] };", '''NOTE = { body: 'نیتی در دل داری؟ دیوان باز است.', week: 5, days: feast() };
  /* یلدا و نوروزِ سال‌های پیش رو از تقویم خود گوشی (week 5 = پنج‌شنبه، شب جمعه) */
  function feast() {
    var o = [], f = new Intl.DateTimeFormat('en-US-u-ca-persian', { month: 'numeric', day: 'numeric' }), d = new Date(), i, m, p = function (n) { return ('0' + n).slice(-2); }; d.setHours(12, 0, 0, 0);
    for (i = 0; i < 1100; i++, d.setDate(d.getDate() + 1)) { m = {}; f.formatToParts(d).forEach(function (x) { m[x.type] = +x.value; }); if (m.month === 9 && m.day === 30 || m.month === 1 && m.day === 1) o.push([d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()), m.month === 9 ? 'شب یلداست. نیت کن و دیوان را باز کن.' : 'نوروزت مبارک. فال سال نو منتظر توست.']); }
    return o;
  }''')
    (out / 'ios.js').write_text(j, 'utf8')
    for a, b in {'#27429c': '#0d6a4c', '#0f1d50': '#06382a', '#060d26': '#031a13', '#070e29': '#04231a', 'rgba(22,38,92,': 'rgba(8,62,46,'}.items(): assert a in s, a; s = s.replace(a, b)
    (out / 'shop4.js').write_text(s, 'utf8')
    i = rep(i, 'main: V4 ? openRitual : null', 'main: null', i.count('main: V4 ? openRitual : null'))
    i = rep(i, 'خوانش غزل‌ها: فریدون فرح‌اندوز.', 'خوانش غزل‌ها: فریدون فرح‌اندوز، از سایت گنجور.')
    a = i.index("    call({ action: 'audio',"); b = i.index('    }, function () {});\n', a) + len('    }, function () {});\n')
    i = i[:a] + """    a.onloadedmetadata = function () { MorvaHafez.heard(); paint(); };
    a.onerror = function () { a.removeAttribute('src'); };
    a.src = MorvaHafez.src(n); var p = a.play(); if (note) txt(note, '');
    if (p && p.catch) p.catch(function () { if (note && a.src) txt(note, 'برای شنیدن غزل، پخش را بزن'); paint(); });
""" + i[b:]
i = fonts.sub('', i)
if ed: i = rep(i, '<body class="boot" data-s="s-home">', f'<body class="boot" data-s="s-home" data-ed="{ed}">')
if ed: i = rep(i, 'var MORVA_ED = window.MORVA_ED ||', f"var MORVA_ED = '{ed}' ||"); i = re.sub(r'<title>.*?</title>', '<title>' + {'tarot': 'تاروت مُروا', 'hafez': 'حافظ مُروا'}[ed] + '</title>', i)
i = rep(i, TGJS, HEAD + (TGJS if tg else ''))
i = rep(i, "var API = 'https://script.google.com", "var API = window.MORVA_API = 'https://script.google.com")
if tg:
    i, n = re.subn(r'<p class="lead">این صفحه فقط از داخل ربات کار می‌کند\..*?</p>', '<p class="lead">این صفحه فقط از داخل ربات کار می‌کند.</p>', i, flags=re.S); assert n == 1
    i = rep(i, 'canShare() && state', 'false && state'); i = rep(i, 'if (canShare()) {', 'if (false) {')
else:
    i = rep(i, '<h2>مُروا را از تلگرام باز کن</h2>', '<h2>به مُروا نرسیدم</h2>')
    i, n = re.subn(r'<p class="lead">این صفحه فقط از داخل ربات کار می‌کند\..*?</p>', '<p class="lead" id="ios-msg">اتصال اینترنتت را ببین و دوباره بزن.</p><button id="ios-retry" class="btn" type="button">دوباره</button>', i, flags=re.S); assert n == 1
    i = rep(i, 'فرستادن در چت', 'هم‌رسانی', 3)
    i = rep(i, "txt(b, '✓ در چت فرستاده شد'); hap('ok'); toast('فال در چت مُروا فرستاده شد.');", "b.disabled = false; hap('ok');")
    i = rep(i, '<button id="b-motion" type="button" class="linkbtn">کاهش حرکت</button>', '<button id="b-motion" type="button" class="linkbtn">کاهش حرکت</button><button id="ios-data" type="button" class="linkbtn">حریم خصوصی و داده‌ها</button>')
# آیفون ترتیب تاریخ فارسی را به هم می‌ریزد
i = rep(i, "return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(day + 'T12:00:00Z'));", "return " + DATE + ".date(day, true);")
i = rep(i, "return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(m[1] + 'T12:00:00Z')) +", "return " + DATE + ".date(m[1], false) +")
r = (src / 'ritual.html').read_text('utf8')
r = fonts.sub('', r); r = rep(r, '<style>', HEAD + '\n<style>'); r = rep(r, 'مُروا · فال کامل تاروت</title>', 'مُروا</title>')
r = rep(r, "var s, API = 'https://script.google.com", "var s, API = window.MORVA_API = 'https://script.google.com")
r = rep(r, "new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())", DATE + ".date(new Date().toISOString().slice(0, 10), true)")
if not tg: r, n = re.subn(r"\(function \(\) \{ var x = document\.createElement\('script'\); x\.src = 'https://telegram\.org/js/telegram-web-app\.js';.*?\}\)\(\);", '', r, flags=re.S); assert n == 1
(out / 'index.html').write_text(i, 'utf8'); (out / 'ritual.html').write_text(r, 'utf8')
if not tg:
  with open(out / 'feel.js', 'a', encoding='utf8') as f:
      f.write("\n;(function () { var P = MorvaFeel.Haptic.prototype, f = P.fire; P.fire = function (I, n, k) { this.I = I; return f.call(this, I, n, k); }; P.impact = function (k) { MorvaIOS.hap(this.I, k); }; })();\n")
bad = [] if tg else [(p.name, m) for p in out.glob('*') if p.suffix in ('.html', '.js') for m in re.findall(r'(?:src|href)\s*=\s*["\']https?://[^"\']+', p.read_text('utf8'))]
assert not bad, bad
if ed == 'hafez': assert not [p.name for p in out.rglob('*') if p.suffix in ('.html', '.js', '.json') and 'نیساری' in p.read_text('utf8')]
print('web:', sum(1 for _ in out.rglob('*')), 'files;', sum(p.stat().st_size for p in out.rglob('*') if p.is_file()) // 1024, 'KB')
