package de.docalvers.docfit;

import android.app.Activity;
import android.os.Bundle;
import android.util.TypedValue;
import android.widget.ScrollView;
import android.widget.TextView;

/**
 * What DocFit does with the steps - the page Health Connect opens from its permission screen ("Datenschutzerklärung").
 * Health Connect shows its dialog only for apps that have such a page (AndroidManifest: the activity-alias for
 * Android 14 and later, the intent filter for the Health Connect app before). Plain text in the scheme's colours.
 */
public class StepsInfoActivity extends Activity {
    static final String TEXT = "DocFit liest aus Health Connect nur die Schritte: die Summe je Kalendertag, für heute "
            + "und die Tage davor (bis 30 Tage zurück), und nur, solange DocFit offen ist. Solange der Reiter "
            + "„Schritte“ zu sehen ist, zählt DocFit mit dem Schrittsensor dieses Phones live mit "
            + "(Freigabe „Körperliche Aktivitäten“).\n\n"
            + "Die Tageswerte speichert DocFit auf diesem Phone, für die Liste und den Verlauf. Ist DocFit unter "
            + "Einstellungen › Sync angemeldet, gehen dieselben Tageswerte – eine Zahl je Kalendertag, ohne "
            + "Uhrzeiten oder Orte der Schritte – außerdem in deine private Supabase-Ablage, wie Läufe, Wiegungen und "
            + "Blutdruck: nur dein Konto kommt dran, die DocFit-Webseite zeigt sie im Verlauf. DocFit gibt sie an "
            + "niemanden weiter.\n\n"
            + "Die Freigabe lässt sich jederzeit in Health Connect zurücknehmen (Einstellungen › Health Connect › "
            + "App-Berechtigungen › DocFit).";

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        Palette pal = Palette.of(getSharedPreferences("docfit", MODE_PRIVATE).getString("theme", "dark"));
        int pad = Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, 24, getResources().getDisplayMetrics()));
        TextView t = new TextView(this);
        t.setText("Schritte in DocFit\n\n" + TEXT);
        t.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
        t.setTextColor(pal.text);
        t.setPadding(pad, pad, pad, pad);
        ScrollView scroll = new ScrollView(this);
        scroll.setBackgroundColor(pal.bg);
        scroll.addView(t);
        setContentView(scroll);
    }
}
