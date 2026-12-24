#!/bin/sh
# صفحه‌های اپ اندروید = همان صفحه‌های آیفون (چهار زبان)، فقط نام فروشگاه عوض می‌شود
set -e; cd "$(dirname "$0")/.."; python3 ios/build-web.py tarot; node ios/i18n/build-world.js | tail -1
rm -rf android/build-assets; mkdir -p android/build-assets; cp -r ios/build/web-world android/build-assets/web
python3 - <<'P'
import glob,re
R=[('with your Apple Account','with your Google account'),('mit deinem Apple Account','mit deinem Google-Konto'),('با حساب اپل','با حساب گوگل'),('خود اپل','گوگل'),('App Store','Google Play')]
n=0
for f in glob.glob('android/build-assets/web/shop4.*.js'):
    s=open(f,encoding='utf8').read()
    s=re.sub(r"avec ton compte Apple",'avec ton compte Google',s); s=s.replace("de l\\'App Store",'de Google Play').replace("de l'App Store",'de Google Play').replace("de l’App Store",'de Google Play').replace('vom App Store','von Google Play').replace('from the App Store','from Google Play')
    for a,b in R: s=s.replace(a,b)
    s=re.sub(r'\bApple\b','Google',s); assert 'اپل' not in re.sub(r'/\*.*?\*/|//.*','',s) and 'Apple' not in s,f
    open(f,'w',encoding='utf8').write(s); n+=1
assert n==4,n
for f in glob.glob('android/build-assets/web/*.*'):
    if re.search(r'\.(js|html)$',f):
        s=re.sub(r'/\*.*?\*/|^\s*//.*$','',open(f,encoding='utf8').read(),flags=re.S|re.M); m=re.search(r'.{30}(iPhone|iPad|Apple|آیفون|اپل).{30}',s)
        if m: print('Hinweis',f.split('/')[-1],m.group(0))
print('android web ok')
P
