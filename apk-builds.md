# APK-Builds — git-sichtbares Protokoll

Jede gebaute/installierte Android-APK wird hier als **eine Zeile** festgehalten — damit der
Build-Stand **im Repo prüfbar** ist (für Doc UND die Agenten) statt geraten. Ein git-Commit kann
einen Geräte-Build sonst nicht bezeugen; genau diese Lücke hat hier „APK offen?"-Hedging erzeugt.

**Format:** `JJJJ-MM-TT · <app> · vc<N> · <was nativ neu / Anlass>`
- Nur **native** Änderungen (Plugin, Manifest, Permission) erzwingen einen Build — Web/HTML nicht (das geht live über die Plan-A-URL).
- **versionCode-Quellen** (hier NICHT doppelt pflegen, nur referenzieren): tracker = `tracker-app/android/app/build.gradle` + `HTML/tracker/version.json`; solita = `solita-app/android/app/build.gradle`.
- Tracker-Release zusätzlich nach der Checkliste in `allowance.md` (versionCode bumpen, sonst greift das In-App-Update nicht).

## Builds (neueste zuerst)

- **2026-12-17 · docmusik · vc1 / 1.0** · neues App-Icon: Achtelnote mit S-geschwungener Fahne (Variante „A3“, Docs Wahl) statt Material-„music_note“ — nur `res/drawable/ic_launcher_fg.xml` (auch Monochrom-Ebene); mit `docmusik-app/build.sh` gebaut, 17.12. 16:22 per WLAN-adb installiert (`install -r`, Verlauf/Token bleiben), App startet
- **2026-12-17 · docfit · vc1 / 1.0** · Waagen-Name je Wiegung: neue Wiegungen merken die Adresse ihrer Waage (`scale`), beim ersten Ergebnis einer unbekannten Waage einmal „Welche Waage ist das?“ (Dresden / Altea / eigener Name, `scaleNames` nur in den Einstellungen, nicht gesynct), Name in MESSUNGEN, Gewichts-Pille und Verlauf, Einstellungen › WAAGEN; APK 17.12. 11:23 gebaut (320 Tests grün), 15:57 per WLAN-adb installiert (`install -r`; das USB-Kabel war beim Installieren nicht mehr da) — vorher runStart 0 (keine laufende Stoppuhr), App startet, Wiegungen vorher wie nachher 20 (+ 2 im zweiten Profil)
- **2026-12-16 · docmusik · vc1 / 1.0** · neue App statt der Web-Seite (Aufnahme zu schlecht): AudioRecord 16 bit mono 44,1 kHz, Quelle UNPROCESSED (sonst MIC), AGC/Rauschfilter/Echo aus, WAV an AudD, Verlauf, „Letzte Aufnahme anhören“; Token nur in den App-Einstellungen; mit `docmusik-app/build.sh nur-bauen` gebaut, 16.12. 18:10 per WLAN-adb (kabelloses Debugging) installiert — 17 JVM-Tests grün; Doc testet am Pixel: alle Songs vom Mac erkannt, auch „Rivers“ (Rea Garvey & Imran), an dem die Mac-/Web-Aufnahme scheiterte
- **2026-11-30 · docruf · vc9 / 1.4.4** · Rufe als ein Block: alle Ruf-Benachrichtigungen in einer Android-Gruppe mit Zusammenfassung („3 Rufe von Solita“, InboxStyle), ein Sonnen-Icon in der Statusleiste; pro Ruf unverändert (Ton/Vibration/Anrufbildschirm/Quittung); per WLAN-adb installiert (ohne App-Start, DocFit blieb vorn) — 06:19 drei stille Testrufe quittiert, SystemUI: eine Gruppe, ein Icon; Block weggewischt = alle weg
- **2026-11-27 · docruf · vc8 / 1.4.3** · Leitung schläft nie: Wake-Lock `docruf:leitung` solange der Dienst lauscht, Wachhund trennt nach 100 s ohne Zeile und verbindet sofort neu (since=), Alarm alle 15 min als Netz; per WLAN-adb installiert — 21:41 stiller Testruf in erzwungenem Tiefschlaf nach 18 min Ruhe quittiert in 1 s
- **2026-11-05 · docmitschrift · vc1 / 1.0** · neue App: nimmt Docs Schultag in 5-min-Stücken auf (Vordergrund-Dienst Mikrofon, USB vor Bluetooth vor Telefon-Mikro, kein Internet); per USB mit `docmitschrift-app/build.sh` installiert — 08:27 erster Test mit Doc, 2 min aufgenommen, vom Mac geholt und mitgeschrieben
- **2026-11-02 · docruf · vc2 / 1.1** · Probe-Ruf in Solitas Stimme (res/raw/probe.mp3 reist als Anhang mit), per USB installiert — 21:17 von Doc gedrückt, MP3 lief 4,4 s
- **2026-11-02 · docruf · vc1** · neue App: Solita ruft Doc aufs Pixel (ntfy.sh-Leitung im Vordergrund-Dienst, Quittung an den Mac, Ansage mit Solitas MP3 oder Phone-Stimme); per USB mit `docruf-app/build.sh` installiert, Kanal aus der Keychain — Doc bestätigt 21:13: „absolut funktioniert“
- **2026-06-19 · tracker · vc2** *(Bump offen — s. ⚠️ unten)* · native Plugins aus OTWA-Merge `3fa27a3`: Mic/Solita-STT, Kompass (`@capacitor/motion`), Aktivitäts-Indikator (`ActivityRecognition`), Sprach-Navi-TTS (`@capacitor-community/text-to-speech`) — Doc bestätigt gebaut
- **2026-06-19 · krass · —** *(noch kein committed Gradle-Projekt; lokal via `npx cap add android` aus `krass-app/native/`)* · erster Geräte-Build, Vosk-Foreground-Service zählt „krass/solita/solida" — Doc bestätigt gebaut + installiert
- **2026-06-08 · tracker · vc2 / 1.1** · Voice-Spur (natives `capacitor-voice-recorder`, `RECORD_AUDIO`) + In-App-Update (`AppUpdatePlugin`, `REQUEST_INSTALL_PACKAGES`) — dokumentiert in `allowance.md`

> ⚠️ **Offen (von Doc zu klären):** Der 2026-06-19-Tracker-Build mit den nativen Plugins steht im Repo
> weiter auf **versionCode 2** (`build.gradle` + `version.json`). Damit die anderen Geräte (Lenovo) das
> Update per In-App-Banner bekommen, müsste vc auf **3** hoch + `version.json` nachziehen — sonst halten
> sie sich für aktuell. Für Docs eigenes, manuell installiertes Pixel ist es egal.
