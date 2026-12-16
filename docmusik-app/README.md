# DocMusik (Android)

Which song is playing right now? The native twin of docalvers.de/docmusik/ (`HTML/docmusik/index.html`) and of
`~/bin/docmusik-erkennen` on the Mac: same screen, same German words, same AudD request and error texts.
Doc, 16.12.2026, after listening to what the web page had sent: "die Qualität war zugegebenermaßen zu schlecht" -
so the phone records natively now.

Package `de.docalvers.docmusik`, label "DocMusik", plain Java + Android SDK (copied from `docruf-app`), no libraries.

## What it does

1. "Erkennen" records 12 s (settings: 8/12/16/20) with `AudioRecord`: 16-bit mono PCM at 44.1 kHz (48 kHz if the
   phone refuses 44.1), source `UNPROCESSED` when `AudioManager` reports
   `PROPERTY_SUPPORT_AUDIO_SOURCE_UNPROCESSED`, otherwise `MIC`. Any AGC / noise suppressor / echo canceller on the
   session is switched off. Countdown in the dial, level meter under it.
2. The take is lifted to about -1 dBFS (at most +26 dB, as the web page's WAV), written as a plain WAV and posted as
   multipart to `https://api.audd.io/` (`api_token`, `return=apple_music,spotify,deezer`, `market=de`, `file`).
   A silent take (peak below -70 dB) is never sent.
3. A hit shows Titel, Interpret, Album, Erschienen (+ Label, Stelle im Song) and links: YouTube **search** first
   (nothing is ever downloaded from YouTube), Spotify, Apple Music, Deezer, lis.tn. Every hit goes into the history,
   newest first (app storage, at most 1000, the web page's JSON shape).
4. "Letzte Aufnahme anhören" plays exactly the WAV that was sent, with the line
   "Aufnahme: 12,0 s bei 44100 Hz · Spitze −23 dB · Quelle UNPROCESSED" and, below it, stopwatch, size, gain and
   filter state; warnings when sound and stopwatch differ by more than 5 % or a filter refused to switch off.

## The token

Pasted once into the settings (gear, masked password field; autofill is off for the screen, so no password manager
offers to keep it) and stored only in the app's private SharedPreferences. No backup or device transfer
(`allowBackup="false"`, `res/xml/keine_sicherung.xml`). It is never in the code, the build, a log or git, and never
shown again - only its length. AudD echoes the request parameters in some error answers, so no raw answer is ever
shown or logged and every text taken from one passes `Audd.redact`. Token and balance: dashboard.audd.io.

## Build and install

    docmusik-app/build.sh             # build, copy to ~/Documents/docmusik-app/docmusik.apk, install if the Pixel is there
    docmusik-app/build.sh nur-bauen   # build and copy only

The APK is signed with this Mac's debug key (like DocSol), so later adb installs update it in place. It is
gitignored and lives only in the build output and in `~/Documents/docmusik-app/`.

Without a cable:

- **Wireless debugging** (phone and Mac in the same Wi-Fi): Settings > System > Developer options > Wireless
  debugging on ("allow on this network"). This Mac was paired on 17.11.2026, so `tools/pixel-serial.sh` usually finds
  the phone over mDNS by itself and `build.sh` installs. If not: "Pair device with pairing code" on the phone, then
  `/usr/local/bin/adb pair IP:PAIRPORT CODE` and `/usr/local/bin/adb connect IP:PORT` (the port on the main Wireless
  debugging screen, not the pairing port), then `build.sh` again.
- **Download link**: `sh docmusik-app/apk-teilen.sh` offers only `~/Documents/docmusik-app/` on port 8799 for
  15 minutes and prints a Wi-Fi link and a Tailscale link. On the phone: open the link in Chrome > download >
  open > allow installs from Chrome > Install (Play Protect may ask once: "Trotzdem installieren").

## Tests

    cd docmusik-app/android && ./gradlew testDebugUnitTest

JVM tests of the WAV writer (header, byte order, ffprobe reads a 12 s file back), the AudD answer parser (hit,
nothing found, every error text, the token never in an error), the multipart body and the history store.
`LiveAuddTest` is the only one that talks to AudD and costs one request; it runs only when asked for:

    ./gradlew testDebugUnitTest --tests '*LiveAuddTest' -PdocmusikLivePcm=<s16le mono 44.1 kHz file>

It reads the token from `~/.config/audd/token` into memory, never prints it, and sends the clip through the app's own
code (Wav.encode, Audd.Request, Audd.interpret). 16.12.2026: AudD's sample clip, 20 dB quieter, recognised as
"Everybody Wants To Rule The World" (Tears For Fears) with all five links; an invalid token came back as #900 with
the German text.
