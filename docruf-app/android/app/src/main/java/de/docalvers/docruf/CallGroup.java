package de.docalvers.docruf;

import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;
import android.service.notification.StatusBarNotification;
import android.text.format.DateFormat;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

/**
 * All of Solita's calls in the shade as one block, with one sun in the status bar (Doc, 30.11.2026: "Bitte zu einem
 * Block zusammenfassen, das machen andere ja auch so"). Every call stays a notification of its own - its own sound
 * or buzz, its call screen, its "Sprechen"/"Antworten" for exactly that call, all as before - but the calls share
 * one group, held together by a summary: Android shows the summary's single icon and one block that opens up into
 * the calls, and a lone call looks as it always did. Swiping the block away removes every call.
 *
 * Android keeps a summary whose calls are all gone standing on its own, so the summary follows its calls: a call
 * swiped away (its delete intent lands here) or tapped away (MainActivity tidies on resume) updates or removes it.
 */
public class CallGroup extends BroadcastReceiver {
    static final String GROUP = "de.docalvers.docruf.RUFE";
    static final int NOTE_SUMMARY = 2;                          // NOTE_LINE is 1, calls use their id's hash
    static final String EXTRA_CALL = "de.docalvers.docruf.CALL";   // the call id, inside each call's notification
    static final String ACTION_GONE = "de.docalvers.docruf.WEG";
    private static final int LINES = 5;                         // the newest calls listed in the summary

    /** Puts a call's notification into the group. Every builder that posts under a call's id goes through here. */
    static Notification.Builder join(Context c, Notification.Builder b, String id) {
        Bundle x = new Bundle();
        x.putString(EXTRA_CALL, id);
        return b.setGroup(GROUP).addExtras(x).setDeleteIntent(gone(c, id));
    }

    /** Swiped away: a call (id) or the whole block (""). */
    private static PendingIntent gone(Context c, String id) {
        Intent i = new Intent(c, CallGroup.class).setAction(ACTION_GONE).putExtra("id", id);
        return PendingIntent.getBroadcast(c, ("weg" + id).hashCode(), i,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    @Override
    public void onReceive(Context c, Intent i) {
        if (!ACTION_GONE.equals(i.getAction())) return;
        String id = i.getStringExtra("id");
        // the whole block: Android took the calls with it, the update only finds nothing left
        update(c, null, id == null || id.isEmpty() ? null : id);
    }

    /** After the app came to the front: a call tapped away leaves the summary behind, so it is brought up to date. */
    static void tidy(Context c) {
        update(c, null, null);
    }

    /**
     * Writes the summary for the calls in the shade, or removes it when none is left. Android posts notifications
     * asynchronously, so a call just posted may be missing from the active list (added) and one just swiped away
     * may still be in it (removed). The summary never makes a sound or buzz of its own: only the calls alert.
     */
    static synchronized void update(Context c, String added, String removed) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        List<String> ids = new ArrayList<>();
        if (added != null) ids.add(added);
        for (StatusBarNotification s : nm.getActiveNotifications()) {
            Notification n = s.getNotification();
            if (!GROUP.equals(n.getGroup()) || (n.flags & Notification.FLAG_GROUP_SUMMARY) != 0) continue;
            String id = n.extras.getString(EXTRA_CALL);
            if (id != null && !id.equals(removed) && !ids.contains(id)) ids.add(id);
        }
        if (ids.isEmpty()) {
            nm.cancel(NOTE_SUMMARY);
            return;
        }
        // the stored calls are newest first: that is the order of the lines too
        List<JSONObject> calls = new ArrayList<>();
        JSONArray all = Rufe.all(c);
        for (int k = 0; k < all.length(); k++) {
            JSONObject r = all.optJSONObject(k);
            if (r != null && ids.contains(r.optString("id"))) calls.add(r);
        }
        int count = ids.size();
        String title = count == 1 ? "1 Ruf von Solita" : count + " Rufe von Solita";
        Notification.InboxStyle inbox = new Notification.InboxStyle().setBigContentTitle(title);
        for (int k = 0; k < calls.size() && k < LINES; k++) inbox.addLine(line(calls.get(k)));
        if (count > LINES) inbox.setSummaryText("+ " + (count - LINES) + " weitere");
        long newest = calls.isEmpty() ? System.currentTimeMillis() : calls.get(0).optLong("time") * 1000;

        // on a locked phone that hides private contents: only the count, never the sentences
        Notification shy = base(c, newest).setContentTitle(title).build();
        Notification.Builder b = base(c, newest)
                .setContentTitle(title)
                .setContentText(calls.isEmpty() ? "" : calls.get(0).optString("text"))
                .setStyle(inbox)
                .setGroupSummary(true)
                .setVisibility(Notification.VISIBILITY_PRIVATE)
                .setPublicVersion(shy)
                .setDeleteIntent(gone(c, ""));
        nm.notify(NOTE_SUMMARY, b.build());
    }

    /**
     * What summary and public version share. The silent channel and GROUP_ALERT_CHILDREN keep the summary quiet,
     * so a call alerts exactly once, by itself, as before; only-alert-once covers every later update.
     */
    private static Notification.Builder base(Context c, long when) {
        return new Notification.Builder(c, RufService.CH_STILL)
                .setSmallIcon(R.drawable.ic_ruf)
                .setColor(RufService.NOTE_COLOR)
                .setCategory(Notification.CATEGORY_MESSAGE)
                .setWhen(when)
                .setShowWhen(true)
                .setGroup(GROUP)
                .setGroupAlertBehavior(Notification.GROUP_ALERT_CHILDREN)
                .setOnlyAlertOnce(true)
                .setAutoCancel(true)
                .setContentIntent(RufService.openApp(c));
    }

    /** One line of the summary: the time of the call and its sentence. */
    private static String line(JSONObject r) {
        return DateFormat.format("HH:mm", r.optLong("time") * 1000) + "  " + r.optString("text");
    }
}
