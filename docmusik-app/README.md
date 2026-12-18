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
3. A hit shows Titel, Interpret, Album, Erschienen (+ Label, Stelle im Song) and links: "▶ YouTube" first, Spotify,
   Apple Music, Deezer, lis.tn. Every hit goes into the history, newest first (app storage, at most 1000, the web
   page's JSON shape; the YouTube link stored there is still the search, as on the web page).
4. "Letzte Aufnahme anhören" plays exactly the WAV that was sent, with the line
   "Aufnahme: 12,0 s bei 44100 Hz · Spitze −23 dB · Quelle UNPROCESSED" and, below it, stopwatch, size, gain and
   filter state; warnings when sound and stopwatch differ by more than 5 % or a filter refused to switch off.

## The player (in the app, like the Mac list page)

Doc, 17.12.2026: "Kann man das nicht auch in place machen, wie auf der Website?" - "▶ YouTube" (hit and history, old
entries too) plays the song **inside the app**, in a player bar at the bottom: the video tile left (200 x 200 dp,
YouTube's minimum, nothing ever drawn over it), title / artist / "Verlauf 3 / 27" right, pause, "weiter" (⏭) and ⋯.
After the song the next one of the history follows by itself; the playing row has a gold left edge. Above the history:
"▶ Verlauf abspielen" (newest first) and "Shuffle" (every song once, random order). The ⋯ panel (inside the bar,
never a popup over the video): which video plays, "nächster Treffer" (wrong video), "YouTube-Link einfügen" (that
video for good), "auf YouTube suchen ↗" (last resort, opens outside), "Video auf YouTube ↗", "Player schließen".

- **Embed** (`Player.java`, `assets/player.html`): a plain Android `WebView` with YouTube's IFrame Player API, one
  player, `loadVideoById` per song - no library. The page is loaded with `loadDataWithBaseURL("https://de.docalvers.docmusik/")`
  and `origin` = the same: YouTube's "Required Minimum Functionality" wants the app id as HTTP Referer for embeds in
  apps (without it: error 152/153). That is exactly what android-youtube-player (P. Soffritti, MIT, 13.1.0) does
  since 13.0.0; it would only have added Kotlin + androidx to an app without libraries.
- **Terms**: the player is visible while it plays and the screen stays on meanwhile; when the app leaves the screen
  it pauses (a song found late is only cued). YouTube's controls and logo stay; a tap on them opens YouTube outside.
  Nothing is downloaded, no audio is split off, youtube.com pages are never read by the app.
- **Which video** (`YouTube.java`): YouTube Data API v3 `search.list` (`type=video`, `videoEmbeddable`,
  `videoSyndicated`, `regionCode=DE`, 8 hits), ranked like `~/Documents/musik/skripte/liste-server.py` (title in the
  video title, the artist's own or "- Topic" channel, no live/lyrics/cover/... unless the song says so). A video that
  refuses to play (YouTube error 100/101/150) is replaced by the next hit at once. Odesli/song.link is gone (public API
  off since 31.07.2026; 17.12.2026: 401 `PUBLIC_API_ACCESS_DEPRECATED`); the Mac list server only listens on
  127.0.0.1.
- **Remembered** (`VideoCache.java`, private SharedPreferences `docmusik-yt`): one entry per song, keyed like the Mac
  list (normalized title + tab + artist), with the playing video, four more hits, the failed ids and whether Doc pasted
  it (a pasted video is never replaced). So each song costs one search (100 of the 10,000 free units a day = 100 new
  songs a day); "nothing found" is believed for a day. Lookups run on their own thread; the next song of the queue is
  looked up while the current one plays.

### The YouTube key

Like the AudD token: pasted once into the settings (masked, no autofill), only in the app's private SharedPreferences,
never in code, build, log or git; it travels as the `X-goog-api-key` header (in no URL) and every error text passes
`Audd.redact`. Without a key only pasted links play, and the player says so. To make one: console.cloud.google.com ->
new project -> "YouTube Data API v3" -> Enable -> Credentials -> Create credentials -> API key; restrict it to
"YouTube Data API v3" and (recommended) to the Android app `de.docalvers.docmusik` with the SHA-1 the settings show
(this Mac's debug key: `81:82:25:CE:FD:4C:79:82:A9:2C:FD:E3:5B:76:2E:B9:3D:A4:52:EC`) - the app sends
`X-Android-Package` / `X-Android-Cert` for that.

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
nothing found, every error text, the token never in an error), the multipart body, the history store, the YouTube
query ("Artist Title", old history entries included), the queue ("Verlauf abspielen" order, a tap plays from that
row on, Shuffle = every song exactly once), the YouTube search URL / answer parser / ranking / German errors without
the key / pasted-link parser (fixtures, no network), and the video memory (key, next hit, bad ids, pasted links,
"nothing found" for a day).
`LiveAuddTest` is the only one that talks to AudD and costs one request; it runs only when asked for:

    ./gradlew testDebugUnitTest --tests '*LiveAuddTest' -PdocmusikLivePcm=<s16le mono 44.1 kHz file>

It reads the token from `~/.config/audd/token` into memory, never prints it, and sends the clip through the app's own
code (Wav.encode, Audd.Request, Audd.interpret). 16.12.2026: AudD's sample clip, 20 dB quieter, recognised as
"Everybody Wants To Rule The World" (Tears For Fears) with all five links; an invalid token came back as #900 with
the German text.
