"""App Store Connect: Texte, Alterseinstufung, Preise und Käufe von Tarot Morva. Wiederholbar; reicht NICHTS zur Prüfung ein."""
import json, os, sys, time, urllib.request, urllib.error, urllib.parse, hashlib, glob, jwt
HZ = len(sys.argv) > 2 and sys.argv[2] == 'hafez'
APP, BID, B = '' if HZ else '6851740866', 'com.akhmd4.morvahafez' if HZ else 'com.akhmd4.morva', 'https://api.appstoreconnect.apple.com'
NAME = 'Hafez Morva' if HZ else 'Tarot Morva'
P = 'https://akhmd4.github.io/morva/'
T = json.load(open(os.path.join(os.path.dirname(__file__), 'texts-hafez.json' if HZ else 'texts.json'), encoding='utf8'))
WL = lambda l: 'fa' if l == 'ar-SA' else l[:2]            # Persisch gibt es im Store nicht; die arabische Seite trägt den persischen Text
PRICE = {'hafez1': 1, 'hafez5': 4} if HZ else {'main1': 2, 'main3': 5, 'tarot1': 1, 'tarot3': 2.5, 'daily7': 1, 'daily30': 3}   # CHF
key = open(sys.argv[1]).read(); bad = 0
def tok(): return jwt.encode({'iss': os.environ['ISS'], 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, key, algorithm='ES256', headers={'kid': os.environ['KID']})
def call(m, path, body=None, soft=False):
    global bad
    r = urllib.request.Request(path if path.startswith('http') else B + path, method=m, data=json.dumps(body).encode() if body else None, headers={'Authorization': 'Bearer ' + tok(), 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r, timeout=60) as x: t = x.read(); return json.loads(t) if t else {}
    except urllib.error.HTTPError as e:
        t = e.read().decode('utf8', 'ignore')
        try: t = ' | '.join(f"{x.get('code')}: {x.get('detail')}" for x in json.loads(t)['errors'])
        except Exception: t = t[:300]
        if not soft: bad += 1
        print('FEHLER' if not soft else '  (weich)', m, path.split('?')[0][-90:], e.code, t[:700]); return None
def every(path):
    out = []
    while path:
        j = call('GET', path)
        if not j: break
        out += j['data']; path = j.get('links', {}).get('next')
    return out
def rel(t, i): return {'data': {'type': t, 'id': i}}
def put(t, i, attrs, **r):
    d = {'type': t, 'id': i, 'attributes': attrs}
    if r: d['relationships'] = r
    return call('PATCH', f'/v1/{t}/{i}', {'data': d})
def new(path, t, attrs, soft=False, inc=None, **r):
    b = {'data': {'type': t, 'relationships': r}}
    if attrs is not None: b['data']['attributes'] = attrs
    if inc: b['included'] = inc
    return call('POST', path, b, soft)
def upload(path, t, f, r):
    d = open(f, 'rb').read(); j = new(path, t, {'fileName': hashlib.md5(d).hexdigest()[:12] + '.jpg', 'fileSize': len(d)}, **r)
    if not j: return
    for o in j['data']['attributes']['uploadOperations']:
        urllib.request.urlopen(urllib.request.Request(o['url'], method=o['method'], data=d[o['offset']:o['offset'] + o['length']], headers={h['name']: h['value'] for h in o['requestHeaders']}), timeout=120).read()
    put(t, j['data']['id'], {'uploaded': True, 'sourceFileChecksum': hashlib.md5(d).hexdigest()})
def mark(f): return hashlib.md5(open(f, 'rb').read()).hexdigest()[:12] + '.jpg'
PIC = os.path.join(os.path.dirname(__file__), 'pics-hafez' if HZ else 'pics')
for l, x in T.items():                                    # Längen prüfen, bevor irgendetwas gesendet wird
    assert len(x.get('name', NAME)) <= 30 and len(x['subtitle']) <= 30 and len(x['keywords']) <= 100 and len(x['promo']) <= 170 and len(x['description']) <= 4000, l
    for k, (n, d) in x['items'].items(): assert 2 <= len(n) <= 30 and len(d) <= 45 and k in PRICE, (l, k, len(d))
if key == 'x': sys.exit('Längen ok')
if HZ:                                                    # Kennung anlegen; den App-Eintrag selbst kann nur der Inhaber auf der Website anlegen
    if not any(x['attributes']['identifier'] == BID for x in every('/v1/bundleIds?filter[identifier]=' + BID)):
        new('/v1/bundleIds', 'bundleIds', {'identifier': BID, 'name': 'Hafez Morva', 'platform': 'IOS'}); print('Kennung angelegt')
    f_ = [x for x in every('/v1/apps?filter[bundleId]=' + BID) if x['attributes']['bundleId'] == BID]
    if not f_: print('Hafez: App-Eintrag fehlt noch'); sys.exit(1 if bad else 0)
    APP = f_[0]['id']
app = call('GET', '/v1/apps/' + APP)
if not app or app['data']['attributes']['bundleId'] != BID: sys.exit('falsche App')
if not HZ: put('apps', APP, {'contentRightsDeclaration': 'DOES_NOT_USE_THIRD_PARTY_CONTENT'})   # Hafez spielt fremde Rezitationen: diese Erklärung gibt der Inhaber selbst ab
N = 'https://script.google.com/macros/s/AKfycbzLs0ZfyMacIL5bJ9oXfrTowFPSgnhNyzaOzMicvEIRDzachNvvLoF1ScYVXcRNgtgUow/exec?api=1'                              # Apple meldet Rückerstattungen an den Server
if put('apps', APP, {'subscriptionStatusUrl': N, 'subscriptionStatusUrlVersion': 'V2', 'subscriptionStatusUrlForSandbox': N, 'subscriptionStatusUrlVersionForSandbox': 'V2'}): print('Rückerstattungs-Meldung gesetzt')
info = [i for i in every(f'/v1/apps/{APP}/appInfos') if i['attributes'].get('state', i['attributes'].get('appStoreState')) != 'READY_FOR_DISTRIBUTION'][0]['id']
put('appInfos', info, {}, primaryCategory=rel('appCategories', 'BOOKS' if HZ else 'ENTERTAINMENT'), secondaryCategory=rel('appCategories', 'ENTERTAINMENT' if HZ else 'LIFESTYLE'))
have = {x['attributes']['locale']: x['id'] for x in every(f'/v1/appInfos/{info}/appInfoLocalizations')}
for l, x in T.items():
    a = {'name': x.get('name', NAME), 'subtitle': x['subtitle'], 'privacyPolicyUrl': P + 'privacy.html?l=' + WL(l)}
    if l in have: put('appInfoLocalizations', have[l], a)
    else: new('/v1/appInfoLocalizations', 'appInfoLocalizations', dict(a, locale=l), appInfo=rel('appInfos', info))
age = call('GET', f'/v1/appInfos/{info}/ageRatingDeclaration')['data']
cur = age['attributes']; print('Alter-Felder:', ', '.join(sorted(cur)))
want = {k: 'NONE' for k in ['alcoholTobaccoOrDrugUseOrReferences', 'contests', 'gamblingSimulated', 'gunsOrOtherWeapons', 'medicalOrTreatmentInformation', 'profanityOrCrudeHumor', 'sexualContentGraphicAndNudity', 'matureOrSuggestiveThemes', 'violenceRealistic', 'violenceRealisticProlongedGraphicOrSadistic']}
want.update({k: 'INFREQUENT' for k in ['sexualContentOrNudity', 'horrorOrFearThemes', 'violenceCartoonOrFantasy']})   # klassische Kartenbilder
want.update({k: False for k in ['advertising', 'ageAssurance', 'datingAndRelationships', 'sharedLocation', 'gambling', 'healthOrWellnessTopics', 'lootBox', 'messagingAndChat', 'parentalControls', 'unrestrictedWebAccess', 'userGeneratedContent', 'socialMedia', 'socialMediaAgeRestricted']})
want['ageRatingOverrideV2'] = 'EIGHTEEN_PLUS'
put('ageRatingDeclarations', age['id'], {k: v for k, v in want.items() if k in cur})
ver = [v for v in every(f'/v1/apps/{APP}/appStoreVersions') if v['attributes']['platform'] == 'IOS'][0]
put('appStoreVersions', ver['id'], {'copyright': '2026 Amir Khosravi', 'releaseType': 'AFTER_APPROVAL', 'versionString': '1.0.0'})
have = {x['attributes']['locale']: x['id'] for x in every(f"/v1/appStoreVersions/{ver['id']}/appStoreVersionLocalizations")}
for l, x in T.items():
    a = {'description': x['description'], 'keywords': x['keywords'], 'promotionalText': x['promo'], 'supportUrl': P + 'support.html?l=' + WL(l)}
    if l in have: put('appStoreVersionLocalizations', have[l], a)
    else: new('/v1/appStoreVersionLocalizations', 'appStoreVersionLocalizations', dict(a, locale=l), appStoreVersion=rel('appStoreVersions', ver['id']))
for x in every(f"/v1/appStoreVersions/{ver['id']}/appStoreVersionLocalizations"):
    l = x['attributes']['locale']; fs = sorted(glob.glob(f'{PIC}/{l}/*.jpg'))
    if not fs: continue
    sets = [z for z in every(f"/v1/appStoreVersionLocalizations/{x['id']}/appScreenshotSets") if z['attributes']['screenshotDisplayType'] == 'APP_IPHONE_67']
    sid = sets[0]['id'] if sets else new('/v1/appScreenshotSets', 'appScreenshotSets', {'screenshotDisplayType': 'APP_IPHONE_67'}, appStoreVersionLocalization=rel('appStoreVersionLocalizations', x['id']))['data']['id']
    old = every(f'/v1/appScreenshotSets/{sid}/appScreenshots')
    if [z['attributes']['fileName'] for z in old] != [mark(f) for f in fs] or any((z['attributes'].get('assetDeliveryState') or {}).get('state') == 'FAILED' for z in old):
        for z in old: call('DELETE', '/v1/appScreenshots/' + z['id'])
        for f in fs: upload('/v1/appScreenshots', 'appScreenshots', f, {'appScreenshotSet': rel('appScreenshotSets', sid)})
        time.sleep(15)
    print('Bilder', l, [(z['attributes'].get('assetDeliveryState') or {}).get('state') for z in every(f'/v1/appScreenshotSets/{sid}/appScreenshots')])
# Kontakt für die Prüfung: aus der bereits veröffentlichten eigenen App übernommen, nie ausgegeben
NOTES = """Tarot Morva is a guided self-reflection app built on the 78 tarot cards. It does not predict the future and says so in the app.

What is different here: the user does the reading with their own hands. A full reading starts with a few minutes of guided breathing (voice, light, haptics matched to the breath). Then the user shuffles, cuts and draws. A card is fixed the moment it is touched. The reading is written for the cards, their positions and the user's own question.

No account and no login. On first start the app asks for consent before anything is sent to AI services of other companies. "Without AI" is a full choice: cards can be drawn and their meanings read.

Where to find the in-app purchases: the first three readings are free. Open a reading on the home page and use the three free readings (the full reading is free once). After that, the next reading shows the consumable packs. Quickest way: on the home page tap "The full reading", accept the free one, then go back and tap "The full reading" again.

Delete data: home page, "Privacy and data", "Delete all my data".

Reminder: only if the user asks for it. After the card of the day (or a reading) the app offers four times of day; it then schedules a local notification. It is switched off on the home page.

Golden sheet: a finished reading can be saved or shared as a picture. It carries a QR code that leads to our own page about the app.

Languages: English, German, French, Persian (buttons at the bottom of the home page). For ages 18 and over."""
if HZ: NOTES = """Hafez Morva is a calm, literary companion to the Persian poet Hafez (14th century). The whole app is in Persian, because the poems are. It does not predict the future and says so in the app.

What is different here: 424 ghazals with our own couplet-by-couplet explanations in simple Persian, an answer for each of twelve topics, a short guided breathing before opening the book, and a sheet to keep.

The recitations are streamed from Ganjoor (ganjoor.net) and credited in the app. Ganjoor states that recitations sent to it may be reused, also commercially, if reader and source are named: https://ava.ganjoor.net/about/

No account and no login. On first start the app asks for consent before anything is sent to AI services of other companies. The second button ("without AI") is a full choice.

Reminder: only if the user asks for it. After a reading the app offers a reminder on Thursday evenings, Yalda night and Nowruz; these are local notifications, switched off on the home page.

Golden sheet: a finished reading can be saved or shared as a picture. It carries a QR code that leads to our own page about the app.

In-app purchases: the first three ghazals are free. The big book on the home page opens a page with the free ones; after the third, the same page shows one ghazal or a pack of five.

Delete data: home page, "حریم خصوصی و داده‌ها", last button. For ages 18 and over."""
CK = ['contactFirstName', 'contactLastName', 'contactPhone', 'contactEmail']; con = {}
for a_ in every('/v1/apps?limit=50'):
    if con or a_['id'] == APP: continue
    for v_ in every(f"/v1/apps/{a_['id']}/appStoreVersions"):
        d_ = call('GET', f"/v1/appStoreVersions/{v_['id']}/appStoreReviewDetail", soft=True)
        if d_ and d_.get('data') and all(d_['data']['attributes'].get(k) for k in CK): con = {k: d_['data']['attributes'][k] for k in CK}; break
d_ = call('GET', f"/v1/appStoreVersions/{ver['id']}/appStoreReviewDetail", soft=True); at_ = dict(con, notes=NOTES, demoAccountRequired=False)
if d_ and d_.get('data'):
    if all(d_['data']['attributes'].get(k) for k in CK): at_ = {'notes': NOTES, 'demoAccountRequired': False}
    put('appStoreReviewDetails', d_['data']['id'], at_)
else: new('/v1/appStoreReviewDetails', 'appStoreReviewDetails', at_, appStoreVersion=rel('appStoreVersions', ver['id']))
d_ = call('GET', f"/v1/appStoreVersions/{ver['id']}/appStoreReviewDetail"); print('Kontakt vollständig:', bool(d_) and all(d_['data']['attributes'].get(k) for k in CK))
for x in every(f'/v1/apps/{APP}/reviewSubmissions'): print('Einreichung', x['attributes'].get('state'))
terr = [t['id'] for t in every('/v1/territories?limit=200')]; sell = [t for t in terr if t != 'CHN']; print('Länder', len(terr), 'ohne CHN', len(sell))
if not (call('GET', f'/v1/appPriceSchedules/{APP}/manualPrices', soft=True) or {}).get('data'):
    p0 = [p for p in every(f'/v1/apps/{APP}/appPricePoints?filter[territory]=CHE&limit=200') if float(p['attributes']['customerPrice']) == 0][0]['id']
    new('/v1/appPriceSchedules', 'appPriceSchedules', None, inc=[{'type': 'appPrices', 'id': '${p}', 'attributes': {'startDate': None, 'endDate': None}, 'relationships': {'appPricePoint': rel('appPricePoints', p0)}}], app=rel('apps', APP), baseTerritory=rel('territories', 'CHE'), manualPrices={'data': [{'type': 'appPrices', 'id': '${p}'}]}); print('App gratis')
if not call('GET', f'/v1/apps/{APP}/appAvailabilityV2', soft=True):
    new('/v2/appAvailabilities', 'appAvailabilities', {'availableInNewTerritories': True}, inc=[{'type': 'territoryAvailabilities', 'id': '${%s}' % t, 'attributes': {'available': t != 'CHN'}, 'relationships': {'territory': rel('territories', t)}} for t in terr], app=rel('apps', APP), territoryAvailabilities={'data': [{'type': 'territoryAvailabilities', 'id': '${%s}' % t} for t in terr]})
iaps = {x['attributes']['productId']: x for x in every(f'/v1/apps/{APP}/inAppPurchasesV2?limit=200')}
for k, chf in PRICE.items():
    pid = BID + '.' + k; x = iaps.get(pid)
    if not x:
        r = new('/v2/inAppPurchases', 'inAppPurchases', {'name': 'Morva ' + T['en-GB']['items'][k][0], 'productId': pid, 'inAppPurchaseType': 'CONSUMABLE', 'reviewNote': 'Consumable. Opens the reading(s) named here inside the app. The first three readings are free, then this offer appears before a reading starts.'}, app=rel('apps', APP))
        if not r: continue
        x = r['data']
    i = x['id']; have = {y['attributes']['locale']: y['id'] for y in every(f'/v2/inAppPurchases/{i}/inAppPurchaseLocalizations')}
    for l in T:
        n, d = T[l]['items'][k]
        if l in have: put('inAppPurchaseLocalizations', have[l], {'name': n, 'description': d})
        else: new('/v1/inAppPurchaseLocalizations', 'inAppPurchaseLocalizations', {'locale': l, 'name': n, 'description': d}, inAppPurchaseV2=rel('inAppPurchases', i))
    if not call('GET', f'/v2/inAppPurchases/{i}/inAppPurchaseAvailability', soft=True):
        new('/v1/inAppPurchaseAvailabilities', 'inAppPurchaseAvailabilities', {'availableInNewTerritories': True}, inAppPurchase=rel('inAppPurchases', i), availableTerritories={'data': [{'type': 'territories', 'id': t} for t in sell]})
    pic = f"{PIC}/{k.rstrip('0123456789')}.jpg"; shot = call('GET', f'/v2/inAppPurchases/{i}/appStoreReviewScreenshot', soft=True)
    if shot and shot.get('data') and (shot['data']['attributes'].get('imageAsset') or {}).get('width') not in (None, 1320): call('DELETE', '/v1/inAppPurchaseAppStoreReviewScreenshots/' + shot['data']['id']); shot = None
    if not (shot and shot.get('data')): upload('/v1/inAppPurchaseAppStoreReviewScreenshots', 'inAppPurchaseAppStoreReviewScreenshots', pic, {'inAppPurchaseV2': rel('inAppPurchases', i)})
    def price(i):
        j = call('GET', f'/v1/inAppPurchasePriceSchedules/{i}/manualPrices?include=inAppPurchasePricePoint,territory', soft=True) or {}
        return [(z['relationships']['territory']['data']['id'], [q['attributes']['customerPrice'] for q in j.get('included', []) if q['id'] == z['relationships']['inAppPurchasePricePoint']['data']['id']][0]) for z in j.get('data') or []]
    was = price(i)
    if not was or float(was[0][1]) != chf:
        pts = every(f'/v2/inAppPurchases/{i}/pricePoints?filter[territory]=CHE&limit=8000')
        if pts:
            p = min(pts, key=lambda q: abs(float(q['attributes']['customerPrice']) - chf)); print(k, 'CHF', p['attributes']['customerPrice'], 'Erlös', p['attributes'].get('proceeds'))
            new('/v1/inAppPurchasePriceSchedules', 'inAppPurchasePriceSchedules', None, inc=[{'type': 'inAppPurchasePrices', 'id': '${p}', 'attributes': {'startDate': None, 'endDate': None}, 'relationships': {'inAppPurchasePricePoint': rel('inAppPurchasePricePoints', p['id']), 'inAppPurchaseV2': rel('inAppPurchases', i)}}], inAppPurchase=rel('inAppPurchases', i), baseTerritory=rel('territories', 'CHE'), manualPrices={'data': [{'type': 'inAppPurchasePrices', 'id': '${p}'}]})
time.sleep(20)                                           # Apple verarbeitet neue Prüfbilder erst nach einigen Sekunden
for x in every(f'/v1/apps/{APP}/inAppPurchasesV2?limit=200'):
    s_ = (call('GET', f"/v2/inAppPurchases/{x['id']}/appStoreReviewScreenshot", soft=True) or {}).get('data'); s_ = s_ and s_['attributes']
    print(x['attributes']['productId'], x['attributes']['state'], price(x['id']), 'Prüfbild', s_ and (s_.get('fileName'), (s_.get('assetDeliveryState') or {}).get('state'), (s_.get('imageAsset') or {}).get('width'), (s_.get('imageAsset') or {}).get('height')))
for x in every(f'/v1/builds?filter[app]={APP}&limit=5'): print('Build', x['attributes']['version'], x['attributes']['processingState'])
# TestFlight: interne Gruppe nur mit dem Kontoinhaber selbst; keine Adresse wird ausgegeben
g = [x for x in every(f'/v1/apps/{APP}/betaGroups') if x['attributes']['isInternalGroup']]
gid = g[0]['id'] if g else (new('/v1/betaGroups', 'betaGroups', {'name': 'Intern', 'isInternalGroup': True, 'hasAccessToAllBuilds': True}, app=rel('apps', APP)) or {'data': {'id': ''}})['data']['id']
if gid and not every(f'/v1/betaGroups/{gid}/betaTesters'):
    me = [u for u in every('/v1/users?limit=50') if 'ACCOUNT_HOLDER' in u['attributes']['roles']]
    if me:
        u = me[0]['attributes']; new('/v1/betaTesters', 'betaTesters', {'email': u['username'], 'firstName': u['firstName'], 'lastName': u['lastName']}, betaGroups={'data': [{'type': 'betaGroups', 'id': gid}]})
print('Tester intern:', len(every(f'/v1/betaGroups/{gid}/betaTesters')) if gid else 0)
for x in every(f'/v1/betaGroups/{gid}/betaTesters'): print('Einladung', x['attributes'].get('state'), x['attributes'].get('inviteType'))
for b in every(f'/v1/builds?filter[app]={APP}&limit=3'):
    q = call('GET', f"/v1/builds/{b['id']}/buildBetaDetail", soft=True); print('Build', b['attributes']['version'], 'verschlüsselung', b['attributes'].get('usesNonExemptEncryption'), q and {k: v for k, v in q['data']['attributes'].items()})
print('Gruppen', [(x['attributes']['name'], x['attributes'].get('hasAccessToAllBuilds')) for x in every(f'/v1/apps/{APP}/betaGroups')])
bs = [b for b in every(f'/v1/builds?filter[app]={APP}&sort=-uploadedDate&limit=5') if b['attributes']['processingState'] == 'VALID']
if bs: call('PATCH', f"/v1/appStoreVersions/{ver['id']}/relationships/build", rel('builds', bs[0]['id'])); print('Version 1.0.0 nutzt Build', bs[0]['attributes']['version'])
print('Fehler:', bad); sys.exit(1 if bad else 0)

# Statuslauf 24.12. 22:52

# Hafez-Eintrag: 6852049706, Build 37
