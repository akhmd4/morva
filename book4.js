/**
 * مُروا ۴ · چشم‌انداز کل فال با قاعده‌های Holistic Tarot (ص ۴۲۵–۴۵۸، ۳۸۲، ۵۴۰). جمله‌ها نوشتهٔ مُرواست.
 * ورودی: draws=[{card_id,reversed}]، area یکی از work/love/society/money یا null. خروجی به ترتیب اهمیت: [{t:متن, p:صفحه}].
 */
var NUM4_ = [null, 'آغاز و نیرو', 'تعادل و انتخاب', 'ثمر و گسترش', 'ثبات و مرز', 'بحران و جابه‌جایی', 'هماهنگی و مهر', 'رشد و فهمیدن', 'نظم و پدید آوردن', 'دگرگونیِ خوب', 'پایان یک دور'];
var TRI4_ = [null, 'کامیابی', 'جدا افتادن', 'هشدارِ فریب', 'کوشش و فراوانی', 'رقابت', 'کامیابی', 'هم‌پیمانی', 'سفر کوتاه', 'آخرین گره پیش از رسیدن', null];
var SUIT4_ = { W: ['عصا', 'کار، انگیزه و آفریدن'], C: ['جام', 'احساس و رابطه'], S: ['شمشیر', 'اندیشه و کشمکش؛ مراقب از دست دادن باش'], P: ['سکه', 'پول و کار عملی'] };
var AREASUIT4_ = { work: 'W', love: 'C', society: 'S', money: 'P' };
/** کارت‌هایی که دیدنشان می‌ترساند؛ فقط راستِ آن‌ها. */
var HARD4_ = [13, 15, 16, 31, 40, 52, 54, 57, 58, 59, 68];
function suit4_(id) { return id < 22 ? 'M' : 'WCSP'.charAt(Math.floor((id - 22) / 14)); }
function rank4_(id) { return id < 22 ? 0 : (id - 22) % 14 + 1; }                     // ۱ تا ۱۰ عددی، ۱۱ تا ۱۴ درباری
function hard4_(d) { return !d.reversed && HARD4_.indexOf(d.card_id) >= 0; }
function landscape4_(draws, area) {
  var n = draws.length, out = [], c = { M: 0, W: 0, C: 0, S: 0, P: 0 }, num = {}, courts = 0, kn = 0, lo = 0, hi = 0;
  if (n < 3) return out;
  draws.forEach(function (d) { var r = rank4_(d.card_id); c[suit4_(d.card_id)]++; if (r > 10) { courts++; if (r === 12) kn++; } else if (r) { num[r] = (num[r] || 0) + 1; if (r <= 4) lo++; else if (r >= 6) hi++; } });
  if (c.M >= 4 || (c.M >= 2 && c.M * 2 >= n)) out.push({ t: 'کارت‌های بزرگ زیادند: این موضوع اثر ماندگار دارد یا نیروهای بیرونی در آن قوی‌اند. اختیارِ تو بیشتر در پاسخی است که می‌دهی.', p: '۴۲۵، ۴۲۶' });
  var s = ['W', 'C', 'S', 'P'].sort(function (a, b) { return c[b] - c[a]; });
  if (c[s[0]] >= 2 && c[s[0]] > c[s[1]] && c[s[0]] * 5 >= n * 2) out.push({ t: SUIT4_[s[0]][0] + ' از همه بیشتر است: حرف اصلی فال ' + SUIT4_[s[0]][1] + '.', p: '۴۳۴' });
  else if (c[s[0]] >= 2 && c[s[0]] === c[s[1]] && c[s[2]] < c[s[1]] && ['CW', 'PS'].indexOf([s[0], s[1]].sort().join('')) >= 0) out.push({ t: SUIT4_[s[0]][0] + ' و ' + SUIT4_[s[1]][0] + ' با هم رقابت می‌کنند: درونت دو نیرو در کشمکش‌اند.', p: '۴۳۷' });
  var as = AREASUIT4_[area]; if (as && n >= 5 && !c[as]) out.push({ t: 'هیچ ' + SUIT4_[as][0] + 'ی نیامد، در حالی که موضوع همان است. همین نبودن خودش پاسخ است: ببین چه چیزی در این میدان خالی مانده.', p: '۳۱۶' });
  Object.keys(num).map(Number).filter(function (r) { return num[r] >= 2 && (num[r] >= 3 || n <= 8); }).sort(function (a, b) { return num[b] - num[a]; }).slice(0, 1).forEach(function (r) {
    out.push({ t: 'عدد ' + ['', 'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه', 'ده'][r] + ' تکرار شد: ' + NUM4_[r] + (num[r] === 3 && TRI4_[r] ? '؛ سه‌باره‌اش نشانهٔ ' + TRI4_[r] + ' است' : '') + '.', p: '۴۳۲، ۴۳۳' }); });
  if (courts >= 3 && courts * 5 >= n * 2) out.push({ t: 'چهره‌ها زیادند: آدم‌های پرنفوذی در این ماجرا هستند' + (kn >= 2 ? ' و میانشان کشمکش است' : '') + '.', p: '۴۲۷' });
  var act = c.W + c.S, rec = c.C + c.P; if (act + rec >= 4) { if (act >= rec * 3) out.push({ t: 'نیروهای تند چیره‌اند: شاید زیاد مهار می‌کنی؛ جایی را رها کن.', p: '۴۳۷، ۶۳۹' }); else if (rec >= act * 3) out.push({ t: 'نیروهای پذیرا چیره‌اند: شاید ایستاده‌ای؛ یک قدمِ قاطع بردار.', p: '۴۳۷، ۶۳۹' }); }
  if (lo + hi >= 3) { if (lo >= hi * 3) out.push({ t: 'عددها کوچک‌اند: هنوز اول راه است.', p: '۴۳۱' }); else if (hi >= lo * 3) out.push({ t: 'عددها بزرگ‌اند: این ماجرا مدتی است در جریان است.', p: '۴۳۱' }); }
  if (!c.M && n >= 5) out.push({ t: 'هیچ کارت بزرگی نیامد: این‌ها کارِ روزمره است و بیشترش در دست خودت.', p: '۴۵۸' });
  return out;
}
/** سه آس (ص ۳۸۲): چپ فوری، راست نهایی. */
function aces4_(draws) {
  var a = draws.map(function (d) { return rank4_(d.card_id) === 1 ? (d.reversed ? -1 : 1) : 0; }), k = a.filter(Boolean);
  if (!k.length) return 'هنوز پاسخ ندارد؛ همهٔ عامل‌ها پیدا نشده‌اند.';
  if (k.length === 1) return k[0] > 0 ? 'رو به آری.' : 'رو به نه.';
  if (k.length === 3) return k.indexOf(-1) < 0 ? 'آری.' : 'آری، اما با تأخیر یا هشدار.';
  return 'اول ' + (k[0] > 0 ? 'آری' : 'نه') + '، در پایان ' + (k[1] > 0 ? 'آری' : 'نه') + '.';
}
/** فالِ تیره → پیشنهاد تریکترا (ص ۳۷۰). */
function dark4_(draws) { return draws.length >= 3 && draws.filter(hard4_).length * 5 >= draws.length * 2; }
