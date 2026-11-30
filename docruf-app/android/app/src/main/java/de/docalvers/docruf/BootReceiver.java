package de.docalvers.docruf;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.util.Log;

/**
 * After a reboot or an app update the line opens again without Doc touching the app. Since 1.4.3 also the safety
 * net's alarm (RufService.check): every 15 minutes it starts the service, which brings it back if Android killed it.
 */
public class BootReceiver extends BroadcastReceiver {
    static final String ACTION_CHECK = "de.docalvers.docruf.CHECK";

    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if (Intent.ACTION_BOOT_COMPLETED.equals(a) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(a)
                || ACTION_CHECK.equals(a)) {
            try {
                RufService.start(c);
            } catch (Exception e) {
                // Android may refuse a start from the background; the next alarm tries again
                Log.w(RufService.TAG, "service start refused: " + e);
                if (ACTION_CHECK.equals(a)) RufService.check(c);
            }
        }
    }
}
