#!/bin/sh
# Rauchtest: installieren, in vier Sprachen öffnen, eine Karte ziehen, Zurück-Taste, Bilder und JS-Fehler sammeln
A=$1; P=com.akhmd4.morva; mkdir -p out/shots; set -e
$A install -r android/app/build/outputs/apk/debug/app-debug.apk; $A shell settings put global animator_duration_scale 1; $A logcat -c
shot() { $A exec-out screencap -p > /tmp/s.png; convert /tmp/s.png -resize 45% -quality 82 "out/shots/$1.jpg" 2>/dev/null || cp /tmp/s.png "out/shots/$1.png"; }
find() { $A shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1 || true; $A exec-out cat /sdcard/u.xml | python3 -c "
import sys,re,html
t=sys.stdin.read();q=sys.argv[1]
for m in re.finditer(r'<node [^>]*>',t):
    n=html.unescape(m.group(0))
    if ('text=\"'+q in n or 'content-desc=\"'+q in n):
        a=list(map(int,re.search(r'bounds=\"\[(\d+),(\d+)\]\[(\d+),(\d+)\]',n).groups()));print((a[0]+a[2])//2,(a[1]+a[3])//2);break
" "$1"; }
tap() { i=0; while [ $i -lt 12 ]; do c=$(find "$1"); [ -n "$c" ] && { $A shell input tap $c; echo "ok: $1"; return 0; }; i=$((i+1)); sleep 3; done; echo "FEHLT: $1"; shot missing; return 1; }
open() { $A shell am force-stop $P; $A shell cmd locale set-app-locales $P --locales "$1"; $A shell am start -W -n $P/.Main >/dev/null; sleep 12; }
i=0; until $A shell ping -c1 -W2 script.google.com >/dev/null 2>&1 || [ $i -ge 40 ]; do i=$((i+1)); sleep 3; done; echo "Netz nach $i"; open en; shot en-0; tap "Without AI"; sleep 2; shot en-home; $A shell input swipe 540 1900 540 900 600; sleep 2; tap "Card of the day"; sleep 6; $A shell input tap 540 900; sleep 4; shot en-daily
$A shell input keyevent BACK; sleep 3; shot en-back; $A shell dumpsys activity activities | grep -m1 "topResumedActivity" | grep -q $P && echo "ok: Zurück bleibt in der App"
tap "The full reading"; sleep 6; shot en-ritual
open de; shot de-home; open fr; shot fr-home
$A shell pidof $P >/dev/null && echo "ok: läuft"
echo "== Log"; $A logcat -d -s MORVA-JS:V MORVA:V AndroidRuntime:E BillingClient:W | tail -40
! $A logcat -d -s AndroidRuntime:E | grep -q "FATAL"
