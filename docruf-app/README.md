# DocSol

Shown on the phone as "DocSol" since 20.11.2026 (before that "DocCall", from 07.11.2026); folder, package (`de.docalvers.docruf`) and
Keychain entry keep the old name DocRuf, so the update keeps data and permissions.

Solita calls Doc on his Pixel instead of over the Mac's speakers, which do not reach the
other room (Doc, 02.11.2026). A short text arrives as a notification with sound and
vibration, and when "Ansagen" is on the phone also speaks it, in Solita's own voice.

## How a call travels

1. `~/.claude/hooks/solita-ruf.mjs "text" [auto|phone|still|0-100]` renders Solita's MP3 and puts
   it with the text into `~/solita-rufe`, as before.
2. The watcher `~/.claude/hooks/solita-ruf-waechter.sh` asks DocHere. Doc at the Mac: 35
   over the speakers. Away, or `phone`: `docruf-send.mjs` publishes text and MP3 on ntfy.sh.
   `still` goes there too, without asking DocHere (see "Silent calls" below).
3. The app keeps one line open to that topic (foreground service, back after a reboot),
   shows the call, posts its id to `<topic>-ok` as a receipt and plays the MP3. Without an
   MP3, or once it expired (3 h on ntfy.sh), the phone's own voice reads the text.
4. No receipt within 20 s: the Mac plays the call at 100 as it always did.

Media volume goes up to at least 70 % for a call and back afterwards. Calls older than
10 min, found after the line was down, are only listed.

## Silent calls (since 1.4, 17.11.2026)

Doc, 17.11.2026: "No voice". A call that must only buzz, e.g. while Doc teaches:

    SOLITA_FORCE=1 node ~/.claude/hooks/solita-ruf.mjs "Doc, hier ist Solita. ..." still

The watcher sends it with `docruf-send.mjs --still`, which tags the ntfy.sh message `still`.
The app then never speaks it, whatever "Ansagen" says, and posts the banner on a channel of
its own, "Solita still": vibration, no sound (Android never lets an app change the sound of
an existing channel, hence the new one), its text readable on the lock screen (1.4.1). Since
1.4.2 it also shows like any call ("ja, aber auch unter dem Bild von Solita"): on a locked or
dark phone the call screen comes up, with DocCall in front there is no banner, only the buzz;
both times her portrait fills the circle with the whole sentence under it at once - no MP3,
no phone voice, no volume, so no karaoke. It stays as long as reading takes (70 ms a letter,
at least 6 s; a long one slides up meanwhile), then fades as usual. Receipt and
"Letzte Rufe" work as for any call, and the MP3 rides along, so a tap in the list plays it
later. Without a receipt nothing plays on the Mac either, the log only gets a line. An
answer to a silent call carries the tag too, so the Mithörer's receipt only buzzes as well.
A phone still on 1.3 ignores the tag and speaks the call, so `still` needs 1.4 on the Pixel.

## Never asleep (since 1.4.3, 27.11.2026)

Doc, 27.11.2026: "Tiefschlaf ist nie". Untouched and off the charger the Pixel fell into deep Doze, the CPU slept
and the blocking read stalled: calls of 20:57 and 20:59 waited on ntfy.sh until the screen woke at 21:02. Now

1. a partial wake lock (`docruf:leitung`) keeps the CPU on for as long as the line runs (Android honours it in
   Doze because DocCall is on the battery whitelist); it goes only with the service,
2. a watchdog cuts a line without any sign of life for more than 100 s (ntfy.sh sends a keepalive every 45 s), and
   the loop reconnects at once with `since=`, so no call is lost; each cut leaves one log line
   `watchdog: no line for … s, reconnecting` (tag DocRuf),
3. an alarm every 15 minutes (allowed while idle, inexact) starts the service again should Android kill it.

No Wi-Fi lock: Wi-Fi power save only holds packets until the next beacon, it does not drop the line; the
high-performance lock is deprecated since Android 14 and the low-latency one works only with the screen on and
the app in front, so neither helps a dark phone - and both cost battery.
The price is battery: the CPU never sleeps while the line runs.

## One block in the shade (since 1.4.4, 30.11.2026)

Doc, 30.11.2026: "oben in der Leiste sind dann oft drei, vier Sonnen ... Bitte zu einem Block zusammenfassen, das
machen andere ja auch so." Every call still is a notification of its own - its own sound or buzz (by mode), its
call screen, its "Sprechen"/"Antworten" for exactly that call, the receipt - but all calls share one Android
notification group (`CallGroup`), held together by a summary ("4 Rufe von Solita", the newest five as lines
"HH:mm  text"). The status bar shows the summary's one sun, the shade one block that opens up into the calls; a
lone call looks as before.

Why a group and not one notification updated in place: Android launches a full-screen intent only for a newly
posted notification, never for an update, so a second unread call on a dark phone would have lost its call
screen; and the buttons of one shared notification could only answer the newest call.

The summary never alerts (silent channel, `GROUP_ALERT_CHILDREN`, only-alert-once) and hides the sentences on the
lock screen (public version: only the count). Android keeps a summary whose calls are gone standing on its own,
so it follows them: a call swiped away sends its delete intent to `CallGroup`, a call tapped away is noticed when
DocSol comes to the front (`MainActivity.onResume`, again 1.5 s later); swiping the block removes every call.
Opening the app does not clear unread calls - that is still one tap or swipe per call, or one for the block.

On a phone in use a call shows as a heads-up banner that stays (it carries the call screen's full-screen intent),
and Android keeps a banner out of its group while it shows; it joins the block once the banner goes (swiped up,
shade opened, screen off). Tested 30.11.2026 06:19 with three silent calls over DocFit: all three receipts in
time, then one group (summary + 3 calls) in SystemUI's shade list, one DocSol icon in the status bar's icon list,
and one swipe on the block removed all three and the summary.

## The screen (since 1.3, 07.11.2026)

Lean, on Doc's word: only "DocCall", centred; one round button a little above the middle
(the optical centre), "Antworten" when Solita's newest call asked something (a "?", within
the hour, not yet answered), otherwise "Frag Solita" (a new question, tied to no call); its
microphone gold, grey without a line; a small green dot under it while the line stands; a
small gear centred at the bottom. With DocCall in front a call shows no banner: her portrait
fills the circle (the first frame of her welcome video on docalvers.de), her sentence runs
under it, and both stay about 4 s after she is done, then fade slowly. With the phone in use
the banner is a message from her, with her round face (a conversation, shortcut "solita");
on a locked or dark phone DocCall comes up over the lock screen like an incoming call (full-
screen intent; the app-op USE_FULL_SCREEN_INTENT must be allowed, set over adb on
07.11.2026); the gear there asks for the unlock first. A tap on the circle listens in the
circle itself, without Google's dialog: a light golden halo breathes, the circle says "Ich
höre …" and his words appear under it where hers do (the newest in sight), sentences add up,
and it goes out after about 2.5 s of quiet or at once on a second tap. Behind the gear: the
line in words, "Ansagen", "Probe-Ruf" and "Letzte Rufe"; a tap on a call plays it again.

## How Doc answers (since 1.2, 05.11.2026)

Every call carries two buttons. "Sprechen" opens DocCall straight into listening (since 1.3
without Google's dialog: the circle breathes, the words appear in it, de-DE) and sends what
Doc said right away; a tap on the circle sends early; the notification then shows what the phone understood. "Antworten" types
the answer in the notification. The app's round "Antworten" answers the newest call by voice. The
answer goes to `<topic>-antwort`, with the id of the call as its title, and shows under its
call in the app's list.

On the Mac the **Mithörer** follows that topic for good (since 08.11.2026, Doc: "absolut brillante Idee"):
`docruf-mithoerer.mjs`, run by the launchd agent `de.docalvers.docruf-mithoerer` (KeepAlive; plist in
`~/Library/LaunchAgents`, log `~/Library/Logs/docruf-mithoerer.log`). For every answer it

1. appends a line to `~/Library/Logs/docruf-antwort.log`,
2. drops it as a JSON file into the inbox `~/.claude/docruf/eingang/`,
3. lets Solita say a short receipt on the phone - one of 18 (`quittungen.mjs`: "Ich habe dich gehört.", "Bin dran.",
   "Wird gemacht, Doc." ...), at random and never the same twice in a row, each recorded once in her voice into
   `~/.claude/docruf/quittung/` (`node quittungen.mjs --render`), so no answer costs a voice request (Doc 08.11.:
   not "Angekommen"; 15.11.: "kann man das ein bisschen variieren").

A Claude Code hook in `~/.claude/settings.json` hands each answer to exactly one agent:
`~/.claude/hooks/docruf-eingang.sh` (with `docruf-eingang.mjs`) runs on UserPromptSubmit, PostToolUse and Stop.
Doc's own prompt marks the agent he works with (`~/.claude/docruf/aktiv.json`); that one gets an answer at once,
any other agent only after 20 s. A busy agent gets it with its next tool result, an idle one is woken by its Stop
hook (async, `asyncRewake`). Claiming is a rename, so no answer reaches two agents; every hand-over is logged in
`~/.claude/docruf/zustellung.log`. Hook scripts and plist live outside the repo, like `solita-ruf.mjs`.

For a look back, by hand:

    node docruf-app/docruf-antwort.mjs [--since 30m] [--once]

## The secret

The topic name is the channel's only key: whoever knows it can read and send calls. It
lives in the Keychain (service `doc-ruf`, account `ntfy-topic`), goes into `BuildConfig`
when `build.sh` runs, and never into the source. The APK carries it, so the APK stays on
this Mac (gitignored) and goes onto the Pixel over USB. New topic = new Keychain entry and
`build.sh` again. Calls should never carry pupils' names or data, ntfy.sh is a public server.

## Build and install

    docruf-app/build.sh

builds with Android Studio's JDK and installs right away when the Pixel (`43211JEKB10668`)
hangs on USB. On the phone once: allow notifications, tap "Akku-Ausnahme erlauben" (else
Android closes the line while the screen is dark), then "Probe-Ruf" behind the gear.

From the Mac, without Solita's MP3:

    node docruf-app/docruf-send.mjs "Doc, kurzer Test." --wait 20 [--still]
