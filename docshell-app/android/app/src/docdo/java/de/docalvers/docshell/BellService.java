package de.docalvers.docshell;

import android.util.Log;

import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

import org.json.JSONObject;

import java.util.Map;

/**
 * Receives DocDo's bell from Firebase Cloud Messaging (supabase/functions/todo-bell): a data message { v: "1", n, c } -
 * the notification sealed with this phone's key (Seal) - opened here and shown (Bell.show), also when the app is closed
 * (high priority wakes the phone). Anything that does not open with the key is dropped.
 */
public class BellService extends FirebaseMessagingService {
    private static final String TAG = "DocShellBell";

    /** Google rotated the token: kept here, the page hands it to the database on its next start (bellSync) */
    @Override
    public void onNewToken(String token) {
        Bell.saveToken(this, token);
    }

    @Override
    public void onMessageReceived(RemoteMessage message) {
        Map<String, String> d = message.getData();
        if (!"1".equals(d.get("v"))) return;
        try {
            JSONObject o = new JSONObject(Seal.open(Bell.key(this), d.get("n"), d.get("c")));
            String item = o.optString("i", "list");
            if (!MainActivity.bellItem(item)) item = "list";
            Bell.show(this, o.optString("t", "DocDo"), o.optString("b", ""), item);
        } catch (Exception e) {
            Log.w(TAG, "bell dropped: " + e.getClass().getSimpleName());
        }
    }
}
