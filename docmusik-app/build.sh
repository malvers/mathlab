#!/bin/sh
# Builds DocMusik's APK, puts a copy at ~/Documents/docmusik-app/docmusik.apk (what apk-teilen.sh offers the phone)
# and installs it on the Pixel when it is reachable - cable, WLAN or tailnet, see tools/pixel-serial.sh.
#   docmusik-app/build.sh             build, copy, install if the Pixel is there
#   docmusik-app/build.sh nur-bauen   build and copy only, never touch the phone
# Nothing secret goes into the build: the AudD token is pasted on the phone and stays in the app's own storage.
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
cd "$HERE/android"
JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home" ./gradlew -q assembleDebug
APK="$HERE/android/app/build/outputs/apk/debug/app-debug.apk"
OUT="$HOME/Documents/docmusik-app"
mkdir -p "$OUT"
cp "$APK" "$OUT/docmusik.apk"
echo "gebaut: $APK"
echo "Kopie:  $OUT/docmusik.apk"
[ "$1" = nur-bauen ] && exit 0
ADB=$(sh "$HERE/../tools/adb.sh")   # the newest adb on this Mac (tools/adb.sh)
if PIXEL=$(sh "$HERE/../tools/pixel-serial.sh"); then
    "$ADB" -s "$PIXEL" install -r "$APK"
    "$ADB" -s "$PIXEL" shell am start -n de.docalvers.docmusik/.MainActivity >/dev/null
    echo "auf dem Pixel installiert und gestartet ($PIXEL)"
else
    echo "Pixel weder per USB noch per WLAN da: installieren mit  $ADB install -r $APK"
    echo "oder ohne adb:  sh $HERE/apk-teilen.sh  (Download-Link fürs Pixel)"
fi
