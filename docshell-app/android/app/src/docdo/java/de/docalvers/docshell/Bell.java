package de.docalvers.docshell;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import android.provider.Settings;

import com.google.firebase.FirebaseApp;
import com.google.firebase.messaging.FirebaseMessaging;

import org.json.JSONException;
import org.json.JSONObject;

/**
 * DocDo's bell (Doc, 30.12.2026: "wenn ich irgendwie eine Glocke drücke, sodass [sie] da dran erinnert wird in der App,
 * dass sie da mal reingucken muss"): Doc taps 🔔 in DocDo, the Edge Function todo-bell sends a data message through
 * Firebase Cloud Messaging, BellService shows it, a tap opens DocDo at that item (MainActivity.EXTRA_BELL).
 *
 * The page switches it on (window.DocShell.bellEnable, the guest's settings): Android's notification permission, a fresh
 * AES key of this phone (Seal) and the FCM registration token; the page hands token and key to the database
 * (todo_shared_bell_on) - the server seals every notification with that key, so Google carries only ciphertext.
 * Nothing registers with Google before that (firebase_messaging_auto_init_enabled = false in the manifest).
 * Firebase starts by itself from the string resources build.gradle writes (google_app_id ...); without them - no
 * google-services.json at build time - available() is false and the page offers no bell.
 * The other two apps have a silent stand-in of this class (src/nobell).
 */
final class Bell {
    static final String CHANNEL = "bell";
    private static final String DEVICE = "bell_device";   // the FCM registration token
    private static final String KEY = "bell_key";         // this phone's AES key, base64
    private static final String ASKED = "bell_asked";     // Android's permission question was shown once

    private Bell() {
    }

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("docshell", Context.MODE_PRIVATE);
    }

    static boolean available(Context c) {
        return !FirebaseApp.getApps(c).isEmpty();
    }

    /** "granted", "ask" (Android may still ask) or "denied" (only the app's settings can switch it on) */
    private static String permission(MainActivity a) {
        NotificationManager nm = a.getSystemService(NotificationManager.class);
        boolean on = nm != null && nm.areNotificationsEnabled();
        if (Build.VERSION.SDK_INT >= 33
                && a.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            boolean asked = prefs(a).getBoolean(ASKED, false);
            return asked && !a.shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS) ? "denied" : "ask";
        }
        return on ? "granted" : "denied";
    }

    /** what the page asks for: { available, permission, device, key, error } as JSON */
    static String state(MainActivity a, String error) {
        JSONObject o = new JSONObject();
        try {
            boolean ok = available(a);
            o.put("available", ok);
            if (ok) {
                SharedPreferences p = prefs(a);
                String device = p.getString(DEVICE, "");
                o.put("permission", permission(a));
                o.put("device", device);
                o.put("key", device.isEmpty() ? "" : p.getString(KEY, ""));
            }
            if (error != null) o.put("error", error);
        } catch (JSONException ignored) {
            // plain strings and booleans: cannot happen
        }
        return o.toString();
    }

    /** switch on: the permission first (Android 13+), then key and token; the answer goes to the page (bellResult) */
    static void enable(MainActivity a) {
        if (!available(a)) {
            a.bellResult(state(a, "ohne Firebase gebaut"));
            return;
        }
        if (Build.VERSION.SDK_INT >= 33
                && a.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            if ("denied".equals(permission(a))) {   // Android no longer asks: the app's notification settings instead
                openSettings(a);
                a.bellResult(state(a, null));
                return;
            }
            prefs(a).edit().putBoolean(ASKED, true).apply();
            a.requestPermissions(new String[] { Manifest.permission.POST_NOTIFICATIONS }, MainActivity.REQ_BELL);
            return;   // onPermission goes on
        }
        token(a);
    }

    static void onPermission(MainActivity a, boolean granted) {
        if (granted) token(a);
        else a.bellResult(state(a, null));
    }

    private static void token(MainActivity a) {
        channel(a);
        SharedPreferences p = prefs(a);
        if (p.getString(KEY, "").isEmpty()) p.edit().putString(KEY, Seal.newKey()).apply();
        FirebaseMessaging fm = FirebaseMessaging.getInstance();
        fm.setAutoInitEnabled(true);   // from now on Firebase keeps the token fresh (BellService.onNewToken)
        fm.getToken().addOnCompleteListener(t -> {
            String error = null;
            if (t.isSuccessful() && t.getResult() != null) p.edit().putString(DEVICE, t.getResult()).apply();
            else error = t.getException() != null ? String.valueOf(t.getException().getMessage()) : "kein Token";
            a.bellResult(state(a, error));
        });
    }

    /** switch off: Google forgets this phone's token; the page has already removed it from the database */
    static void disable(MainActivity a) {
        prefs(a).edit().remove(DEVICE).apply();
        if (!available(a)) return;
        FirebaseMessaging fm = FirebaseMessaging.getInstance();
        fm.setAutoInitEnabled(false);
        fm.deleteToken();
    }

    static void saveToken(Context c, String token) {
        prefs(c).edit().putString(DEVICE, token).apply();
    }

    static String key(Context c) {
        return prefs(c).getString(KEY, null);
    }

    /** Android's notification settings of this app (when the permission was refused for good) */
    static void openSettings(Context c) {
        Intent i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                .putExtra(Settings.EXTRA_APP_PACKAGE, c.getPackageName())
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            c.startActivity(i);
        } catch (RuntimeException ignored) {
            // no such screen on this phone
        }
    }

    /** "Glocke": loud enough to be seen on a locked phone - sound, heads-up banner, lock screen */
    static void channel(Context c) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (nm == null || nm.getNotificationChannel(CHANNEL) != null) return;
        NotificationChannel ch = new NotificationChannel(CHANNEL, "Glocke", NotificationManager.IMPORTANCE_HIGH);
        ch.setDescription("Wenn in DocDo jemand die Glocke drückt");
        ch.setLockscreenVisibility(Notification.VISIBILITY_PRIVATE);
        ch.enableVibration(true);
        nm.createNotificationChannel(ch);
    }

    /** the notification; a tap opens DocDo at `item` ('d123', 'o45' or 'list'). The same item replaces its last one */
    static void show(Context c, String title, String body, String item) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (nm == null) return;
        channel(c);
        Intent open = new Intent(c, MainActivity.class)
                .putExtra(MainActivity.EXTRA_BELL, item)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        int id = ("bell:" + item).hashCode();
        PendingIntent tap = PendingIntent.getActivity(c, id, open,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        int gold = c.getColor(R.color.lambda);
        // on a locked phone that hides private content: only the title, never the item's text
        Notification hidden = new Notification.Builder(c, CHANNEL)
                .setSmallIcon(R.drawable.ic_bell).setColor(gold).setContentTitle(title).build();
        Notification.Builder n = new Notification.Builder(c, CHANNEL)
                .setSmallIcon(R.drawable.ic_bell)
                .setColor(gold)
                .setContentTitle(title)
                .setContentIntent(tap)
                .setAutoCancel(true)
                .setCategory(Notification.CATEGORY_REMINDER)
                .setVisibility(Notification.VISIBILITY_PRIVATE)
                .setPublicVersion(hidden)
                .setShowWhen(true);
        if (body != null && !body.isEmpty()) {
            n.setContentText(body).setStyle(new Notification.BigTextStyle().bigText(body));
        }
        nm.notify(id, n.build());
    }
}
