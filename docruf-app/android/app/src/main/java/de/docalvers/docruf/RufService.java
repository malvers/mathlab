package de.docalvers.docruf;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Person;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.content.pm.ShortcutInfo;
import android.content.pm.ShortcutManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.PorterDuff;
import android.graphics.PorterDuffXfermode;
import android.graphics.Rect;
import android.graphics.drawable.Icon;
import android.media.AudioAttributes;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;
import android.os.SystemClock;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

/**
 * Keeps one open line to the call topic on ntfy.sh. Every call becomes a notification, a receipt for the
 * Mac (the message id on <topic>-ok, so the watcher knows the phone got it) and, when Doc wants it,
 * Solita's voice from the phone. Runs as a foreground service, restarts after a reboot or an update.
 *
 * Since 1.4.3 the line never sleeps (Doc, 27.11.2026: "Tiefschlaf ist nie"): untouched and off the charger the
 * phone fell into deep Doze, the CPU slept, the blocking read stalled and calls only came in when the screen woke.
 * Now a partial wake lock keeps the CPU on while the line runs, a watchdog renews a line that went quiet, and an
 * alarm every 15 minutes brings the service back should Android kill it anyway.
 */
public class RufService extends Service {
    static final String TAG = "DocRuf";
    static final String HOST = "https://ntfy.sh/";
    static final String CH_LINE = "leitung";
    static final String CH_CALL = "rufe";
    // a channel of its own for silent calls: Android never lets an app change the sound of an existing channel
    static final String CH_STILL = "rufe_still";
    static final String TAG_STILL = "still";   // the ntfy.sh tag of a silent call (docruf-send.mjs --still)
    static final int NOTE_LINE = 1;
    static final long STALE_S = 600;            // a call found after a long gap is only listed, not rung
    // the colour of every notification DocCall posts, and so of the launcher's dot on its icon:
    // phi-green of Doc's palette, rgb(121, 158, 49), like MainActivity.PHI (Doc, 19.11.2026: green instead of gold)
    static final int NOTE_COLOR = 0xFF799E31;
    // ntfy.sh sends a keepalive every 45 s: two missed in a row and the line counts as dead
    static final long QUIET_MS = 100_000;
    static final long WATCH_MS = 10_000;        // how often the watchdog looks
    static final long CHECK_MS = 15 * 60_000;   // the safety-net alarm (BootReceiver.ACTION_CHECK)

    // read by the screen once a second
    static volatile String state = "aus";        // aus | verbinde | verbunden | getrennt | kein Kanal
    static volatile long lastBeat;               // ms of the last line from ntfy.sh

    private volatile boolean running;
    private HttpURLConnection conn;              // guarded by this: the listener sets it, the watchdog cuts it
    private volatile long lastLine;              // elapsedRealtime of the last line, keepalives included
    private volatile boolean kicked;             // the watchdog cut the line: reconnect at once, no backoff
    private Thread listener;
    private Thread watchdog;
    private PowerManager.WakeLock awake;

    public static void start(Context c) {
        c.startForegroundService(new Intent(c, RufService.class));
    }

    @Override
    public void onCreate() {
        super.onCreate();
        channels(this);
        running = true;
        if (!BuildConfig.TOPIC.isEmpty()) {
            // the CPU stays on for as long as the line runs, also in deep Doze (DocCall is on the Doze whitelist,
            // so Android honours the lock); Doc takes the battery cost
            awake = getSystemService(PowerManager.class).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "docruf:leitung");
            awake.setReferenceCounted(false);
            awake.acquire();
            watchdog = new Thread(this::watch, "docruf-watchdog");
            watchdog.start();
            Log.i(TAG, "line service up, CPU kept awake");
        }
        listener = new Thread(this::listen, "docruf-listen");
        listener.start();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        Notification n = new Notification.Builder(this, CH_LINE)
                .setSmallIcon(R.drawable.ic_ruf)
                .setColor(NOTE_COLOR)
                .setContentTitle("DocSol hört zu")
                .setContentText("Solita kann Dich hier rufen.")
                .setOngoing(true)
                .setContentIntent(openApp(this))
                .build();
        if (Build.VERSION.SDK_INT >= 34) startForeground(NOTE_LINE, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_REMOTE_MESSAGING);
        else startForeground(NOTE_LINE, n);
        // the safety net's alarm lands here too: a listener that died for any reason gets a new life
        if (running && !BuildConfig.TOPIC.isEmpty() && !listener.isAlive()) {
            Log.w(TAG, "listener was gone, starting it again");
            listener = new Thread(this::listen, "docruf-listen");
            listener.start();
        }
        check(this);
        return START_STICKY;
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onDestroy() {
        running = false;
        cut();
        if (listener != null) listener.interrupt();
        if (watchdog != null) watchdog.interrupt();
        // a clean stop needs no safety net; a killed process never gets here, so its alarm stays
        getSystemService(AlarmManager.class).cancel(checkIntent(this));
        if (awake != null && awake.isHeld()) awake.release();
        state = "aus";
        super.onDestroy();
    }

    /**
     * The safety net: in 15 minutes BootReceiver starts the service again - a no-op while it runs, a restart when
     * Android killed it. Allowed while idle, so it fires in deep Doze too; inexact, so it needs no exact-alarm
     * permission (a safety net does not need the minute; START_STICKY usually restarts the service sooner).
     */
    static void check(Context c) {
        c.getSystemService(AlarmManager.class).setAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP,
                SystemClock.elapsedRealtime() + CHECK_MS, checkIntent(c));
    }

    private static PendingIntent checkIntent(Context c) {
        Intent i = new Intent(c, BootReceiver.class).setAction(BootReceiver.ACTION_CHECK);
        return PendingIntent.getBroadcast(c, 0, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** Closes the open line, if any; the blocking read then fails and the loop reconnects. */
    private synchronized boolean cut() {
        HttpURLConnection c = conn;
        conn = null;
        if (c == null) return false;
        c.disconnect();
        return true;
    }

    private synchronized void opened(HttpURLConnection c) {
        conn = c;
    }

    /**
     * The watchdog: a line without any sign of life (open event, keepalive or call) for more than 100 s is cut,
     * so the loop reconnects at once - with since=, so no call is lost. A half-dead TCP line otherwise only ends
     * with the read timeout, and that clock stands still whenever the CPU sleeps.
     */
    private void watch() {
        while (running) {
            try {
                Thread.sleep(WATCH_MS);
            } catch (InterruptedException e) {
                return;
            }
            long quiet = SystemClock.elapsedRealtime() - lastLine;
            if (quiet <= QUIET_MS) continue;
            synchronized (this) {
                if (conn == null) continue;   // between two tries: nothing to cut
                kicked = true;
                Log.w(TAG, "watchdog: no line for " + quiet / 1000 + " s, reconnecting");
                cut();
            }
        }
    }

    static void channels(Context c) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        NotificationChannel line = new NotificationChannel(CH_LINE, "Leitung", NotificationManager.IMPORTANCE_LOW);
        line.setShowBadge(false);
        NotificationChannel call = new NotificationChannel(CH_CALL, "Rufe", NotificationManager.IMPORTANCE_HIGH);
        call.enableVibration(true);
        call.setVibrationPattern(new long[]{0, 400, 200, 400, 200, 400});
        // silent calls: the same buzz and banner, no sound at all (Doc, 17.11.2026: "No voice")
        NotificationChannel still = new NotificationChannel(CH_STILL, "Solita still", NotificationManager.IMPORTANCE_HIGH);
        still.setSound(null, null);
        still.enableVibration(true);
        still.setVibrationPattern(new long[]{0, 400, 200, 400, 200, 400});
        nm.createNotificationChannel(line);
        nm.createNotificationChannel(call);
        nm.createNotificationChannel(still);
    }

    static PendingIntent openApp(Context c) {
        Intent i = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_IMMUTABLE);
    }

    /** The stream: one JSON object per line, an open event, a keepalive every 45 s, and the calls. */
    private void listen() {
        String topic = BuildConfig.TOPIC;
        if (topic.isEmpty()) {
            state = "kein Kanal";
            return;
        }
        int wait = 2;
        while (running) {
            state = "verbinde";
            lastLine = SystemClock.elapsedRealtime();   // a connect that hangs is cut by the watchdog as well
            try {
                // since = time of the last line we saw, so a call sent during a gap still comes in (ntfy.sh keeps 12 h)
                long since = Rufe.prefs(this).getLong("since", 0);
                URL u = new URL(HOST + topic + "/json" + (since > 0 ? "?since=" + since : ""));
                HttpURLConnection c = (HttpURLConnection) u.openConnection();
                opened(c);
                c.setConnectTimeout(15000);
                c.setReadTimeout(120000);
                BufferedReader in = new BufferedReader(new InputStreamReader(c.getInputStream(), StandardCharsets.UTF_8));
                String line;
                while (running && (line = in.readLine()) != null) {
                    lastLine = SystemClock.elapsedRealtime();
                    if (line.isEmpty()) continue;
                    JSONObject m = new JSONObject(line);
                    lastBeat = System.currentTimeMillis();
                    String event = m.optString("event");
                    if (event.equals("open")) {
                        state = "verbunden";
                        wait = 2;
                    } else if (event.equals("message")) {
                        arrived(topic, m);
                    }
                    if (m.optLong("time") > 0) Rufe.prefs(this).edit().putLong("since", m.optLong("time")).apply();
                }
                in.close();
            } catch (Exception e) {
                if (!kicked) Log.w(TAG, "line dropped: " + e);   // a watchdog cut has logged its own line
            }
            cut();
            if (!running) break;
            state = "getrennt";
            if (kicked) {
                kicked = false;
                continue;
            }
            try {
                Thread.sleep(wait * 1000L);
            } catch (InterruptedException e) {
                break;
            }
            wait = Math.min(wait * 2, 30);
        }
    }

    private void arrived(String topic, JSONObject m) {
        String id = m.optString("id");
        if (id.isEmpty() || Rufe.has(this, id)) return;
        long time = m.optLong("time");
        JSONObject att = m.optJSONObject("attachment");
        String audio = "";
        if (att != null && (att.optString("type").startsWith("audio") || att.optString("name").endsWith(".mp3"))) {
            audio = att.optString("url");
        }
        String title = m.optString("title", "Solita");
        if (title.isEmpty()) title = "Solita";
        String text = m.optString("message");
        // a silent call never makes a sound: never her voice, whatever "Ansagen" says, only a buzz - but it shows like
        // any call, her portrait with the sentence under it (Doc, 17.11.2026: "No voice", "ja, aber auch unter dem
        // Bild von Solita"); it is listed like any call, so a tap under "Letzte Rufe" still plays it
        boolean still = tagged(m, TAG_STILL);
        Rufe.add(this, id, time, title, text, audio, still);
        if (System.currentTimeMillis() / 1000 - time > STALE_S) return;

        NotificationManager nm = getSystemService(NotificationManager.class);
        boolean speak = !still && Rufe.speak(this);
        // DocCall in front and speaking aloud (or a silent call): no banner, Solita appears in the circle with her
        // sentence under it (Doc, 07.11.2026); otherwise a message from her, with her face, and on a dark phone her
        // call screen
        boolean inApp = MainActivity.visible && (speak || still);
        if (!inApp) {
            nm.notify(id.hashCode(), callNote(id, time, title, text, still));
            CallGroup.update(this, id, null);   // one block in the shade, one sun in the status bar (since 1.4.4)
        } else if (still) buzz(this);   // no banner, so no channel to buzz: the same pattern by hand
        if (still) Ansage.get(this).show(text);   // before the receipt: the screen needs no network
        // a receipt promises that Doc notices the call, otherwise the Mac falls back to its speakers
        if ((inApp || nm.areNotificationsEnabled() || speak) && receipt(topic, id)) Rufe.acked(this, id);
        if (speak) Ansage.get(this).say(text, audio);
    }

    static final long[] BUZZ = {0, 400, 200, 400, 200, 400};

    /** The calls' vibration without a notification, for a silent call while DocCall is in front. */
    @SuppressWarnings("deprecation")
    private static void buzz(Context c) {
        Vibrator v = c.getSystemService(Vibrator.class);
        if (v == null || !v.hasVibrator()) return;
        // as a notification, so the phone's own vibration settings (and silent mode) still apply
        v.vibrate(VibrationEffect.createWaveform(BUZZ, -1),
                new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION).build());
    }

    /** True when the message carries this ntfy.sh tag ("tags": ["still"]). */
    private static boolean tagged(JSONObject m, String tag) {
        JSONArray tags = m.optJSONArray("tags");
        for (int i = 0; tags != null && i < tags.length(); i++) {
            if (tag.equals(tags.optString(i))) return true;
        }
        return false;
    }

    /**
     * The call as a message from Solita, with her round portrait (a conversation, so Android shows her face),
     * and a full-screen intent: on a locked or dark phone DocCall itself comes up like an incoming call
     * ("Denk an den Film Her", Doc, 07.11.2026). With the phone in use Android shows the banner instead.
     * A silent call goes to its own channel without sound; its call screen shows her sentence without a voice.
     * Since 1.4.4 every call joins one group (CallGroup), so unread calls stack into one block with one icon.
     */
    private Notification callNote(String id, long time, String title, String text, boolean still) {
        Notification.Builder b = new Notification.Builder(this, still ? CH_STILL : CH_CALL)
                .setSmallIcon(R.drawable.ic_ruf)
                .setColor(NOTE_COLOR)
                .setCategory(Notification.CATEGORY_MESSAGE)
                .setWhen(time * 1000)
                .setShowWhen(true)
                .setAutoCancel(true)
                .setContentIntent(openApp(this))
                .addAction(Sprechen.action(this, id, id.hashCode()))
                .addAction(Antwort.action(this, id, id.hashCode()));
        CallGroup.join(this, b, id);
        // a silent call brings up the call screen too: her portrait and the whole sentence, without a sound
        // (Doc, 17.11.2026: "ja, aber auch unter dem Bild von Solita")
        b.setFullScreenIntent(PendingIntent.getActivity(this, id.hashCode() + 2,
                new Intent(this, MainActivity.class).setAction(MainActivity.ACTION_CALL)
                        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE), true);
        if (still) {
            // Doc's lock screen hides the contents of private notifications; a silent call says nothing aloud,
            // so its text must be readable on the lock screen too
            // (Doc, 17.11.2026: "es vibriert aber nur und ich kann keinen Text lesen")
            b.setVisibility(Notification.VISIBILITY_PUBLIC);
        }
        if (Build.VERSION.SDK_INT >= 30) {
            Person her = solita(this);
            conversation(this, her);
            Person doc = new Person.Builder().setName("Doc").build();
            Notification.MessagingStyle style = new Notification.MessagingStyle(doc)
                    .addMessage(new Notification.MessagingStyle.Message(text, time * 1000, her));
            if (!title.equals("Solita")) style.setConversationTitle(title);   // e.g. "Probe"
            b.setStyle(style).setShortcutId(SHORTCUT);
        } else {
            b.setContentTitle(title).setContentText(text).setStyle(new Notification.BigTextStyle().bigText(text));
        }
        return b.build();
    }

    static final String SHORTCUT = "solita";
    private static Icon face;

    /** Solita's portrait cut round, for her messages and her conversation. */
    static synchronized Icon solitaIcon(Context c) {
        if (face != null) return face;
        Bitmap src = BitmapFactory.decodeResource(c.getResources(), R.drawable.solita);
        int n = 256;
        Bitmap out = Bitmap.createBitmap(n, n, Bitmap.Config.ARGB_8888);
        Canvas cv = new Canvas(out);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);
        cv.drawCircle(n / 2f, n / 2f, n / 2f, p);
        p.setXfermode(new PorterDuffXfermode(PorterDuff.Mode.SRC_IN));
        cv.drawBitmap(src, null, new Rect(0, 0, n, n), p);
        src.recycle();
        face = Icon.createWithBitmap(out);
        return face;
    }

    static Person solita(Context c) {
        return new Person.Builder().setName("Solita").setKey(SHORTCUT).setIcon(solitaIcon(c)).setImportant(true).build();
    }

    /** Android shows a message with a face only for a conversation, which needs a long-lived shortcut. */
    private static void conversation(Context c, Person her) {
        if (Build.VERSION.SDK_INT < 30) return;
        try {
            ShortcutInfo si = new ShortcutInfo.Builder(c, SHORTCUT)
                    .setShortLabel("Solita")
                    .setLongLived(true)
                    .setPerson(her)
                    .setIcon(solitaIcon(c))
                    .setIntent(new Intent(c, MainActivity.class).setAction(Intent.ACTION_MAIN))
                    .build();
            c.getSystemService(ShortcutManager.class).pushDynamicShortcut(si);
        } catch (Exception e) {
            Log.w(TAG, "no conversation shortcut: " + e);
        }
    }

    /** Tells the Mac that this call reached the phone, so it does not fall back to its speakers. */
    private static boolean receipt(String topic, String id) {
        try {
            HttpURLConnection c = (HttpURLConnection) new URL(HOST + topic + "-ok").openConnection();
            c.setConnectTimeout(10000);
            c.setReadTimeout(10000);
            c.setDoOutput(true);
            c.setRequestMethod("POST");
            try (OutputStream o = c.getOutputStream()) {
                o.write(id.getBytes(StandardCharsets.UTF_8));
            }
            boolean ok = c.getResponseCode() == 200;
            c.disconnect();
            return ok;
        } catch (Exception e) {
            Log.w(TAG, "receipt failed: " + e);
            return false;
        }
    }

    /**
     * A call from the phone to itself: the whole way through ntfy.sh, receipt included. The phone cannot make
     * Solita's voice, so her recording of the sentence (res/raw/probe.mp3, Google Studio-C) travels along.
     */
    static void probe(Context c) {
        String topic = BuildConfig.TOPIC;
        if (topic.isEmpty()) return;
        String text = "Doc, hier ist Solita. Das ist mein Probe-Ruf. Wenn Du mich hörst, steht die Leitung.";
        new Thread(() -> {
            try {
                // the text rides in the query, which keeps umlauts intact; the body is the attachment
                URL u = new URL(HOST + topic + "?title=Probe&message=" + URLEncoder.encode(text, "UTF-8"));
                HttpURLConnection h = (HttpURLConnection) u.openConnection();
                h.setConnectTimeout(10000);
                h.setReadTimeout(20000);
                h.setDoOutput(true);
                h.setRequestMethod("PUT");
                h.setRequestProperty("Filename", "solita.mp3");
                try (InputStream in = c.getResources().openRawResource(R.raw.probe); OutputStream o = h.getOutputStream()) {
                    byte[] buf = new byte[16384];
                    for (int n; (n = in.read(buf)) > 0; ) o.write(buf, 0, n);
                }
                h.getResponseCode();
                h.disconnect();
            } catch (Exception e) {
                Log.w(TAG, "probe failed: " + e);
            }
        }, "docruf-probe").start();
    }
}
