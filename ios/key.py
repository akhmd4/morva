"""کلید اپل از Secret: اگر سطرها هنگام چسباندن به هم ریخته باشد، دوباره درست چیده می‌شود. خودِ کلید هرگز چاپ نمی‌شود."""
import os, re, sys, base64
t = os.environ['P8'].strip().strip('"').replace('\\n', '\n'); b = re.sub(r'-----[^-]*-----', '', t); b = re.sub(r'[^A-Za-z0-9+/=]', '', b)
try: n = len(base64.b64decode(b + '=' * (-len(b) % 4)))
except Exception: n = 0
if n > 400 or b.startswith('LS0tLS1'):                     # کل فایل یک بار دیگر base64 شده
    t = base64.b64decode(b + '=' * (-len(b) % 4)).decode('utf8', 'ignore'); b = re.sub(r'[^A-Za-z0-9+/=]', '', re.sub(r'-----[^-]*-----', '', t)); n = len(base64.b64decode(b + '=' * (-len(b) % 4)))
print('key: header', 'BEGIN' in t, '| lines', t.count('\n') + 1, '| bytes', n, '(expected about 150)')
open(sys.argv[1], 'w').write('-----BEGIN PRIVATE KEY-----\n' + '\n'.join(b[i:i + 64] for i in range(0, len(b), 64)) + '\n-----END PRIVATE KEY-----\n')
