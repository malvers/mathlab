#!/bin/sh
# Builds DocCal, DocDo and DocTagebuch as real Android apps (one WebView shell, three flavours, see android/app/build.gradle) - signed
# release APKs that install over each other's older builds and keep the login.
#   ./build.sh                    build all three
#   ./build.sh --install SERIAL   build all three and install them on that phone (adb devices -l shows the serial)
#
# Signing: ONE key for all three apps, never in git - keystore ~/.config/docalvers-android/docshell.jks, its password in the
# macOS Keychain (service docshell-android, account keystore). Losing either means updates no longer install over
# the old app (uninstall = login gone), so both belong into the Mac's backup. The first run creates them, and only
# when BOTH are missing - never a second key next to an existing one.
#
# DocDo's bell (Firebase Cloud Messaging, see android/app/build.gradle): needs the Firebase project's
# google-services.json for the Android app de.docalvers.docdo at ~/.config/docalvers-android/docdo-google-services.json
# (never in git). Without it DocDo builds as before, without the bell - the last lines say which one was built.
set -e
cd "$(dirname "$0")/android"
KEYDIR="$HOME/.config/docalvers-android"
KEYSTORE="$KEYDIR/docshell.jks"
JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
export JAVA_HOME

PASS=$(security find-generic-password -s docshell-android -a keystore -w 2>/dev/null) || PASS=""
if [ ! -f "$KEYSTORE" ] && [ -z "$PASS" ]; then
    mkdir -p "$KEYDIR" && chmod 700 "$KEYDIR"
    PASS=$(openssl rand -base64 33 | tr -d '/+=\n')
    security add-generic-password -s docshell-android -a keystore -w "$PASS"
    DOCSHELL_KEY_PASSWORD="$PASS" "$JAVA_HOME/bin/keytool" -genkeypair -keystore "$KEYSTORE" -alias docshell \
        -keyalg RSA -keysize 4096 -validity 36500 -dname "CN=DocShell, O=docalvers.de, C=DE" \
        -storepass:env DOCSHELL_KEY_PASSWORD -keypass:env DOCSHELL_KEY_PASSWORD
    chmod 600 "$KEYSTORE"
    echo "neuer Schlüssel: $KEYSTORE (Passwort in der Keychain: docshell-android / keystore)"
elif [ ! -f "$KEYSTORE" ] || [ -z "$PASS" ]; then
    echo "FEHLER: Keystore ($KEYSTORE) und Keychain-Passwort (docshell-android / keystore) gehören zusammen - eins fehlt" >&2
    exit 1
fi
DOCSHELL_KEYSTORE="$KEYSTORE" DOCSHELL_KEY_PASSWORD="$PASS" ./gradlew -q assembleRelease
GS="${DOCDO_GOOGLE_SERVICES:-$KEYDIR/docdo-google-services.json}"
if [ -f "$GS" ]; then echo "DocDo mit Glocke (Firebase: $GS)"
else echo "DocDo OHNE Glocke: $GS fehlt (Firebase-Konsole -> Android-App de.docalvers.docdo -> google-services.json)"; fi

OUT=app/build/outputs/apk
for APP in doccal docdo doctagebuch; do
    APK="$OUT/$APP/release/app-$APP-release.apk"
    "$HOME/Library/Android/sdk/build-tools/34.0.0/apksigner" verify "$APK"
    echo "gebaut: $(pwd)/$APK ($(du -h "$APK" | cut -f1))"
done

[ "$1" = "--install" ] || exit 0
[ -n "$2" ] || { echo "Seriennummer fehlt: ./build.sh --install SERIAL" >&2; exit 1; }
ADB=$(sh ../../tools/adb.sh)   # the newest adb on this Mac (tools/adb.sh)
for APP in doccal docdo doctagebuch; do
    "$ADB" -s "$2" install -r "$OUT/$APP/release/app-$APP-release.apk"
done
echo "installiert auf $2 - DocCal, DocDo und DocTagebuch liegen jetzt in der App-Liste"
# Optional, only with the owner's OK (it changes a phone setting): let the app's own address open in the app, e.g. the
# guest link from Doc's QR code (Android 12+; the app declares only its own host):
#   $ADB -s SERIAL shell pm set-app-links-user-selection --user 0 --package de.docalvers.doccal true doc-kalender.pages.dev
#   $ADB -s SERIAL shell pm set-app-links-user-selection --user 0 --package de.docalvers.docdo true doc-todo.pages.dev
#   $ADB -s SERIAL shell pm set-app-links-user-selection --user 0 --package de.docalvers.doctagebuch true doc-tagebuch.pages.dev
