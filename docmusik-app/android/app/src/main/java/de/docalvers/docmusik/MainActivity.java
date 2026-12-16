package de.docalvers.docmusik;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.res.ColorStateList;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Bundle;
import android.text.InputType;
import android.text.SpannableStringBuilder;
import android.text.Spanned;
import android.text.method.LinkMovementMethod;
import android.text.method.PasswordTransformationMethod;
import android.text.style.URLSpan;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputMethodManager;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.ImageButton;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TableLayout;
import android.widget.TableRow;
import android.widget.TextView;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.List;
import java.util.Locale;

/**
 * DocMusik - which song is playing right now? The native twin of docalvers.de/docmusik/ (HTML/docmusik/index.html):
 * same screen, same words, same AudD request - but the sound comes raw from AudioRecord (see {@link Recorder})
 * instead of Chrome's filtered opus, because the web page recorded too poorly on the Pixel (Doc, 16.12.2026).
 *
 * Tap "Erkennen": 8/12/16/20 s are recorded, written as a 16-bit mono WAV and posted to https://api.audd.io/. The hit
 * shows title, artist, album, release date and links (YouTube search first - nothing is ever downloaded from
 * YouTube - then Spotify, Apple Music, Deezer, lis.tn) and goes to the history, newest first.
 * "Letzte Aufnahme anhören" plays exactly the WAV that was sent.
 *
 * The AudD token is pasted once into the settings and lives only in this app's private SharedPreferences (no backup,
 * see res/xml/keine_sicherung.xml). It is never in the code, never logged, never shown again.
 */
public class MainActivity extends Activity {
    // Doc's palette, the values of HTML/svp/svp-tokens.css (navy scheme)
    static final int BG = 0xFF08142A, CARD = 0xFF0E244E, HEAD = 0xFFF8FBFF;
    static final int TEXT = 0xEBE1EBFA, MUTED = 0xA6AABEDC, LINE = 0x3878A0DC, ROW_LINE = 0x1F78A0DC;
    static final int LAMBDA = 0xFFF5C242, ON_ORANGE = 0xFF0E244E, PHI = 0xFF799E31;
    static final int SUNKEN = 0x7308142A, INPUT_BG = 0xB308142A;
    /** readable red on navy (the web page's --alarm; the house red 176,36,24 is too dark here) */
    static final int ALARM = 0xFFF06A55;

    private static final int ASK_MIC = 1;
    private static final int[] SECS_ALLOWED = {8, 12, 16, 20};
    private static final int HISTORY_SHOWN = 200;
    // app-private SharedPreferences; the token is only ever stored here
    private static final String PREFS = "docmusik";
    private static final String K_TOKEN = "audd-token", K_SECS = "sekunden", K_HIST = "verlauf", K_COUNT = "anfragen";
    private static final String LAST_WAV = "letzte-aufnahme.wav";

    private SharedPreferences prefs;
    private Typeface display;   // Orbitron Bold (700); headings as on the web page

    private ImageButton gear;
    private LinearLayout settings, histList, diag, result;
    private Views.Flow rLinks, secsFlow;
    private EditText tokenField;
    private TextView tokenState, countLine, tokenDelete, status, statusDetail, diagText, playBtn, histEmpty, histClear;
    private TextView rTitle, rArtist;
    private TableLayout rFacts;
    private Views.Dial dial;
    private Views.Meter meter;
    private ScrollView scroll;

    // the running attempt: idle | rec | ask
    private String phase = "idle";
    private int runId;
    private Recorder recorder;
    private Audd.Request request;
    private MediaPlayer player;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        prefs = getSharedPreferences(PREFS, MODE_PRIVATE);
        display = getResources().getFont(R.font.orbitron);
        setContentView(build());
        renderHistory();
        renderSettings();
        if (token().isEmpty()) {
            openSettings(true);
            say("Einmalig: AudD-Token in den Einstellungen einfügen und speichern.", 0, null);
        }
    }

    @Override
    protected void onStop() {
        super.onStop();
        // Android hands a background app nothing but silence from the microphone: stop rather than send that
        if (phase.equals("rec") && recorder != null) recorder.cancel();
        stopPlayback();
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        runId++;   // late results of a running attempt go nowhere
        if (recorder != null) recorder.cancel();
        if (request != null) request.cancel();
        stopPlayback();
    }

    // ---------- the screen ----------

    private View build() {
        scroll = new ScrollView(this);
        scroll.setFillViewport(true);
        scroll.setBackgroundColor(BG);
        // no autofill on this screen: Google's password manager must never offer to keep the token
        scroll.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS);

        FrameLayout frame = new FrameLayout(this);
        scroll.addView(frame, new ViewGroup.LayoutParams(-1, -2));
        // one column, at most 560 dp wide and centred (the web's .wrap) - full width on the phone, calm on a tablet
        LinearLayout col = new LinearLayout(this) {
            @Override
            protected void onMeasure(int w, int h) {
                int max = px(560);
                if (MeasureSpec.getSize(w) > max) w = MeasureSpec.makeMeasureSpec(max, MeasureSpec.EXACTLY);
                super.onMeasure(w, h);
            }
        };
        col.setOrientation(LinearLayout.VERTICAL);
        col.setPadding(px(16), 0, px(16), px(36));
        frame.addView(col, new FrameLayout.LayoutParams(-1, -2, Gravity.CENTER_HORIZONTAL));

        // head: title left, gear right
        LinearLayout top = new LinearLayout(this);
        top.setGravity(Gravity.CENTER_VERTICAL);
        top.setPadding(0, px(14), 0, px(4));
        TextView h1 = text("DocMusik", 26, HEAD);
        h1.setTypeface(display);
        h1.getPaint().setFakeBoldText(true);   // the web's weight 900
        h1.setLetterSpacing(0.04f);
        top.addView(h1, new LinearLayout.LayoutParams(0, -2, 1));
        gear = new ImageButton(this);
        gear.setImageResource(R.drawable.ic_gear);
        gear.setScaleType(android.widget.ImageView.ScaleType.FIT_CENTER);
        gear.setPadding(px(10), px(10), px(10), px(10));
        gear.setContentDescription("Einstellungen");
        gear.setBackground(ripple(null));
        gear.setImageTintList(ColorStateList.valueOf(MUTED));
        gear.setOnClickListener(v -> openSettings(settings.getVisibility() != View.VISIBLE));
        top.addView(gear, new LinearLayout.LayoutParams(px(50), px(50)));
        col.addView(top);

        col.addView(buildSettings());

        // the dial, the level meter, the status line and the diagnostics of the last recording
        LinearLayout stage = new LinearLayout(this);
        stage.setOrientation(LinearLayout.VERTICAL);
        stage.setGravity(Gravity.CENTER_HORIZONTAL);
        stage.setPadding(0, px(20), 0, px(4));
        dial = new Views.Dial(this, display, LAMBDA, ON_ORANGE, CARD, LINE, TEXT, MUTED);
        dial.setElevation(px(8));
        dial.setOutlineProvider(new android.view.ViewOutlineProvider() {
            @Override
            public void getOutline(View v, android.graphics.Outline o) {
                o.setOval(0, 0, v.getWidth(), v.getHeight());
            }
        });
        dial.setOnClickListener(v -> onDial());
        stage.addView(dial, new LinearLayout.LayoutParams(-2, -2));
        meter = new Views.Meter(this, SUNKEN, PHI, LAMBDA);
        meter.setVisibility(View.INVISIBLE);
        LinearLayout.LayoutParams mp = new LinearLayout.LayoutParams(-2, -2);
        mp.topMargin = px(18);
        stage.addView(meter, mp);
        status = text("", 18, TEXT);
        status.setGravity(Gravity.CENTER);
        status.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        LinearLayout.LayoutParams sp = new LinearLayout.LayoutParams(-1, -2);
        sp.topMargin = px(14);
        stage.addView(status, sp);
        statusDetail = text("", 15, MUTED);
        statusDetail.setGravity(Gravity.CENTER);
        statusDetail.setVisibility(View.GONE);
        stage.addView(statusDetail, new LinearLayout.LayoutParams(-1, -2));
        diag = new LinearLayout(this);
        diag.setOrientation(LinearLayout.VERTICAL);
        diag.setGravity(Gravity.CENTER_HORIZONTAL);
        diag.setVisibility(View.GONE);
        diagText = text("", 16, MUTED);
        diagText.setGravity(Gravity.CENTER);
        diag.addView(diagText, new LinearLayout.LayoutParams(-1, -2));
        playBtn = button("Letzte Aufnahme anhören", false);
        playBtn.setOnClickListener(v -> togglePlay());
        LinearLayout.LayoutParams pp = new LinearLayout.LayoutParams(-2, -2);
        pp.topMargin = px(10);
        diag.addView(playBtn, pp);
        LinearLayout.LayoutParams dp = new LinearLayout.LayoutParams(-1, -2);
        dp.topMargin = px(10);
        stage.addView(diag, dp);
        col.addView(stage);

        // the hit
        result = card();
        result.setVisibility(View.GONE);
        result.addView(h2("Erkannt"));
        rTitle = text("", 26, TEXT);
        rTitle.setTypeface(Typeface.DEFAULT_BOLD);
        rTitle.setLineSpacing(0, 1.1f);
        result.addView(rTitle);
        rArtist = text("", 20, TEXT);
        LinearLayout.LayoutParams ap = new LinearLayout.LayoutParams(-1, -2);
        ap.topMargin = px(4);
        result.addView(rArtist, ap);
        rFacts = new TableLayout(this);
        rFacts.setColumnShrinkable(1, true);
        rFacts.setColumnStretchable(1, true);
        LinearLayout.LayoutParams fp = new LinearLayout.LayoutParams(-1, -2);
        fp.topMargin = px(14);
        result.addView(rFacts, fp);
        rLinks = new Views.Flow(this, px(10), px(10));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = px(18);
        result.addView(rLinks, lp);
        col.addView(result);

        // the history, newest first
        LinearLayout hist = new LinearLayout(this);
        hist.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams hp = new LinearLayout.LayoutParams(-1, -2);
        hp.topMargin = px(26);
        hist.addView(h2("Verlauf"));
        histEmpty = text("Noch nichts erkannt.", 16, MUTED);
        hist.addView(histEmpty);
        histList = new LinearLayout(this);
        histList.setOrientation(LinearLayout.VERTICAL);
        hist.addView(histList, new LinearLayout.LayoutParams(-1, -2));
        histClear = button("Verlauf löschen", false);
        histClear.setOnClickListener(v -> confirm("Den ganzen Verlauf auf diesem Gerät löschen?", () -> {
            prefs.edit().remove(K_HIST).apply();
            renderHistory();
        }));
        LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(-2, -2);
        cp.topMargin = px(14);
        hist.addView(histClear, cp);
        col.addView(hist, hp);
        return scroll;
    }

    private View buildSettings() {
        settings = card();
        settings.setVisibility(View.GONE);
        settings.addView(h2("Einstellungen"));
        settings.addView(label("AudD-Token", 0));

        LinearLayout field = new LinearLayout(this);
        field.setGravity(Gravity.CENTER_VERTICAL);
        tokenField = new EditText(this);
        // a password field for the keyboard (no learning, no suggestions, dots), but autofill is off for the whole
        // screen, so no password manager offers to save it
        // (no setSingleLine afterwards: it swaps the dots for plain text; a text field without MULTI_LINE is one line)
        tokenField.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD);
        tokenField.setTransformationMethod(PasswordTransformationMethod.getInstance());
        tokenField.setImeOptions(EditorInfo.IME_ACTION_DONE | EditorInfo.IME_FLAG_NO_PERSONALIZED_LEARNING
                | EditorInfo.IME_FLAG_NO_EXTRACT_UI);
        tokenField.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO);
        tokenField.setTextSize(TypedValue.COMPLEX_UNIT_SP, 18);
        tokenField.setTextColor(TEXT);
        tokenField.setHintTextColor(MUTED);
        tokenField.setBackground(box(INPUT_BG, LINE, 10));
        tokenField.setPadding(px(12), px(10), px(12), px(10));
        tokenField.setMinHeight(px(48));
        tokenField.setOnEditorActionListener((v, id, e) -> {
            if (id == EditorInfo.IME_ACTION_DONE) {
                saveToken();
                return true;
            }
            return false;
        });
        field.addView(tokenField, new LinearLayout.LayoutParams(0, -2, 1));
        TextView save = button("Speichern", true);
        save.setOnClickListener(v -> saveToken());
        LinearLayout.LayoutParams svp = new LinearLayout.LayoutParams(-2, -2);
        svp.leftMargin = px(8);
        field.addView(save, svp);
        settings.addView(field, new LinearLayout.LayoutParams(-1, -2));

        tokenState = hint("");
        settings.addView(tokenState);
        TextView where = hint("");
        SpannableStringBuilder s = new SpannableStringBuilder(
                "Der Token bleibt nur auf diesem Gerät (App-Speicher). Er steht nirgends im Code. Token und Kontostand: ");
        int a = s.length();
        s.append("dashboard.audd.io");
        s.setSpan(new URLSpan("https://dashboard.audd.io"), a, s.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
        where.setText(s);
        where.setLinkTextColor(LAMBDA);
        where.setMovementMethod(LinkMovementMethod.getInstance());
        settings.addView(where);

        settings.addView(label("Zuhören", 14));
        Views.Flow row = new Views.Flow(this, px(8), px(8));
        for (int n : SECS_ALLOWED) {
            TextView b = button(n + " Sekunden", false);
            b.setTag(n);
            b.setOnClickListener(v -> {
                prefs.edit().putInt(K_SECS, (Integer) v.getTag()).apply();
                renderSettings();
            });
            row.addView(b);
        }
        settings.addView(row, new LinearLayout.LayoutParams(-1, -2));
        secsFlow = row;
        countLine = hint("");
        settings.addView(countLine);

        tokenDelete = button("Token von diesem Gerät löschen", false);
        tokenDelete.setOnClickListener(v -> confirm("AudD-Token von diesem Gerät löschen?", () -> {
            prefs.edit().remove(K_TOKEN).apply();
            renderSettings();
            say("Token gelöscht.", 0, null);
        }));
        LinearLayout.LayoutParams dp = new LinearLayout.LayoutParams(-2, -2);
        dp.topMargin = px(14);
        settings.addView(tokenDelete, dp);
        return settings;
    }

    // ---------- settings ----------

    private String token() {
        String t = prefs.getString(K_TOKEN, "");
        return t == null ? "" : t.trim();
    }

    private int secs() {
        int n = prefs.getInt(K_SECS, 12);
        for (int a : SECS_ALLOWED) if (a == n) return n;
        return 12;
    }

    private void renderSettings() {
        String t = token();
        tokenState.setTextColor(t.isEmpty() ? MUTED : PHI);
        tokenState.setText(t.isEmpty() ? "Noch kein Token. Einmalig hier einfügen und speichern."
                : "Token ist gespeichert (" + t.length() + " Zeichen). Zum Ersetzen einfach einen neuen einfügen.");
        tokenField.setHint(t.isEmpty() ? "hier einfügen" : "gespeichert");
        tokenDelete.setVisibility(t.isEmpty() ? View.GONE : View.VISIBLE);
        int secs = secs();
        for (int i = 0; i < secsFlow.getChildCount(); i++) {
            TextView b = (TextView) secsFlow.getChildAt(i);
            styleButton(b, (Integer) b.getTag() == secs);
        }
        countLine.setText("Anfragen von diesem Gerät bisher: " + prefs.getInt(K_COUNT, 0));
    }

    private void openSettings(boolean open) {
        settings.setVisibility(open ? View.VISIBLE : View.GONE);
        gear.setImageTintList(ColorStateList.valueOf(open ? LAMBDA : MUTED));
        gear.setBackground(open ? box(0x24F5C242, 0, 10) : ripple(null));
        if (open) renderSettings();
        else hideKeyboard();
    }

    private void saveToken() {
        String v = tokenField.getText().toString().trim();
        tokenField.setText("");
        if (v.isEmpty()) {
            renderSettings();
            return;
        }
        if (v.matches(".*\\s.*") || v.length() < 8) {
            say("Das sieht nicht wie ein AudD-Token aus – nicht gespeichert.", ALARM, null);
            return;
        }
        if (!prefs.edit().putString(K_TOKEN, v).commit()) {
            say("Speichern ging nicht (App-Speicher voll?).", ALARM, null);
            return;
        }
        renderSettings();
        openSettings(false);   // done once: the big button moves back to the top
        say("Token gespeichert. Jetzt „Erkennen“ drücken.", PHI, null);
    }

    // ---------- the run: listen -> ask -> show ----------

    private void onDial() {
        if (!phase.equals("idle")) {
            // a tap while busy cancels, whichever step is running (both flags, so the gap between them is covered)
            if (recorder != null) recorder.cancel();
            if (request != null) request.cancel();
            return;
        }
        recognise();
    }

    private void recognise() {
        String token = token();
        if (token.isEmpty()) {
            openSettings(true);
            say("Einmalig: AudD-Token in den Einstellungen einfügen und speichern.", ALARM, null);
            tokenField.requestFocus();
            return;
        }
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, ASK_MIC);
            return;
        }
        start(token);
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        if (code != ASK_MIC) return;
        if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) {
            recognise();
        } else {
            say("Mikrofon nicht erlaubt. Einstellungen → Apps → DocMusik → Berechtigungen → Mikrofon → Zulassen.", ALARM, null);
        }
    }

    private void start(String token) {
        hideKeyboard();
        stopPlayback();   // never play the last recording into the microphone
        diag.setVisibility(View.GONE);
        final int secs = secs();
        final int id = ++runId;
        final Recorder rec = new Recorder(this);
        final Audd.Request req = new Audd.Request();
        recorder = rec;
        request = req;
        phase = "rec";
        dial.set("rec", String.valueOf(secs), "Sekunden", 0);
        meter.set(-100);
        meter.setVisibility(View.VISIBLE);
        say("Halte das Smartphone Richtung Lautsprecher.", 0, null);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        final File wavFile = new File(getCacheDir(), LAST_WAV);
        new Thread(() -> work(id, rec, req, token, secs, wavFile), "docmusik").start();
    }

    /** One attempt, on its own thread. Everything for the screen goes through {@link #ui}. */
    private void work(int id, Recorder rec, Audd.Request req, String token, int secs, File wavFile) {
        final double[] loudest = {Double.NEGATIVE_INFINITY};
        final boolean[] told = {false};
        try {
            Recorder.Take take = rec.record(secs, (db, done, total) -> {
                if (db > loudest[0]) loudest[0] = db;
                final double lo = loudest[0];
                final boolean first = !told[0];
                told[0] = true;
                ui(id, () -> {
                    meter.set(db);
                    float el = done / (float) total;
                    int left = (int) Math.ceil(secs * (1 - el) - 1e-6);
                    dial.set("rec", String.valueOf(Math.max(0, left)), "Sekunden", el);
                    if (first) say("Höre zu …", 0, null);
                    if (el * secs > 4 && lo < -55) say("Sehr leise – näher an den Lautsprecher.", 0, null);
                });
            });
            if (take == null) throw new Audd.Fail("Abgebrochen, Aufnahme verworfen.");
            if (take.count < take.rate) throw new Audd.Fail("Kein Ton aufgenommen.");

            double peakDb = Wav.db(take.peak);
            boolean silent = peakDb < Wav.SILENCE_DB;
            // the sent file is lifted to about -1 dBFS (as the web page's WAV): the fingerprint ignores loudness,
            // but a quiet UNPROCESSED take then is audible on "Letzte Aufnahme anhören" and never "too quiet"
            double gain = silent ? 1 : Wav.gainFor(take.peak);
            short[] out = gain > 1 ? Wav.amplify(take.pcm, take.count, gain) : take.pcm;
            byte[] wav = Wav.encode(out, take.count, take.rate);
            boolean kept = write(wavFile, wav);
            ui(id, () -> showDiag(take, peakDb, gain, wav.length, !silent, kept));
            if (silent) {
                throw new Audd.Fail("Die Aufnahme ist stumm – am Mikrofon kommt nichts an. Nichts an AudD geschickt (spart Kontingent).");
            }

            ui(id, () -> {
                phase = "ask";
                dial.set("ask", "Frage AudD …", "", 1);
                meter.setVisibility(View.INVISIBLE);
                say("", 0, null);
            });
            prefs.edit().putInt(K_COUNT, prefs.getInt(K_COUNT, 0) + 1).apply();
            JSONObject body = req.send(wav, "aufnahme.wav", token);
            Song song = Audd.interpret(body, token, System.currentTimeMillis());
            if (song == null) {
                ui(id, () -> say("Nichts erkannt. Tipp: näher an den Lautsprecher, lauter, oder in den Einstellungen länger zuhören.", ALARM, null));
                return;
            }
            try {
                prefs.edit().putString(K_HIST, Song.prepend(prefs.getString(K_HIST, ""), song)).apply();
            } catch (JSONException e) {
                ui(id, () -> say("Verlauf konnte nicht gespeichert werden.", ALARM, null));
            }
            ui(id, () -> {
                showResult(song);
                renderHistory();
                say("", 0, null);
            });
        } catch (Audd.Fail f) {
            ui(id, () -> say(f.getMessage(), ALARM, f.detail));
        } catch (RuntimeException e) {
            ui(id, () -> say("Unerwarteter Fehler.", ALARM, Audd.redact(e.toString(), token)));
        } finally {
            ui(id, this::idle);
        }
    }

    /** Runs on the main thread, unless a newer attempt (or onDestroy) came in between. */
    private void ui(int id, Runnable r) {
        runOnUiThread(() -> {
            if (id == runId && !isDestroyed()) r.run();
        });
    }

    private void idle() {
        phase = "idle";
        recorder = null;
        request = null;
        dial.set("idle", "Erkennen", "", 0);
        meter.setVisibility(View.INVISIBLE);
        getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (settings.getVisibility() == View.VISIBLE) renderSettings();   // request counter
    }

    private static boolean write(File f, byte[] data) {
        try (FileOutputStream out = new FileOutputStream(f)) {
            out.write(data);
            return true;
        } catch (IOException e) {
            return false;
        }
    }

    // ---------- diagnostics of the last recording ----------

    private void showDiag(Recorder.Take t, double peakDb, double gain, int bytes, boolean sent, boolean kept) {
        double secs = t.count / (double) t.rate, wall = t.wallMs / 1000.0;
        String peak = Double.isInfinite(peakDb) ? "Spitze −∞ dB"
                : "Spitze " + String.valueOf(Math.round(peakDb)).replace("-", "−") + " dB";
        StringBuilder s = new StringBuilder();
        s.append("Aufnahme: ").append(fmt1(secs)).append(" s bei ").append(t.rate).append(" Hz · ").append(peak)
                .append(" · Quelle ").append(t.source);
        s.append("\nStoppuhr ").append(fmt1(wall)).append(" s · ");
        if (sent) {
            s.append("gesendet: WAV, ").append(Math.round(bytes / 1024.0)).append(" KB");
            if (gain > 1.05) s.append(" · um ").append(Math.round(20 * Math.log10(gain))).append(" dB angehoben");
        } else {
            s.append("nicht gesendet");
        }
        if (t.filtersOn.isEmpty()) s.append(" · Mikro-Filter aus");
        SpannableStringBuilder b = new SpannableStringBuilder(s);
        // more than 5 % between sound and stopwatch = audio was lost on the way
        if (wall > 2 && Math.abs(secs / wall - 1) > 0.05) {
            warn(b, "Achtung: " + fmt1(secs) + " s Ton in " + fmt1(wall) + " s Aufnahmezeit – Tonstücke fehlen.");
        }
        if (!t.filtersOn.isEmpty()) {
            warn(b, "Achtung: Mikro-Filter an (" + String.join(", ", t.filtersOn) + ") – die verschlucken Musik.");
        }
        diagText.setText(b);
        playBtn.setText("Letzte Aufnahme anhören");
        playBtn.setVisibility(kept ? View.VISIBLE : View.GONE);
        diag.setVisibility(View.VISIBLE);
    }

    private static void warn(SpannableStringBuilder b, String line) {
        b.append('\n');
        int a = b.length();
        b.append(line);
        b.setSpan(new android.text.style.ForegroundColorSpan(ALARM), a, b.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
    }

    private static String fmt1(double x) {
        return String.format(Locale.GERMANY, "%.1f", x);
    }

    private void togglePlay() {
        if (player != null) {
            stopPlayback();
            return;
        }
        File f = new File(getCacheDir(), LAST_WAV);
        if (!f.exists()) return;
        MediaPlayer p = new MediaPlayer();
        try {
            p.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC).build());
            p.setDataSource(f.getPath());   // exactly the bytes that went to AudD
            p.setOnCompletionListener(mp -> stopPlayback());
            p.prepare();
            p.start();
            player = p;
            playBtn.setText("Anhören stoppen");
        } catch (IOException | RuntimeException e) {
            p.release();
            say("Abspielen ging nicht.", ALARM, e.toString());
        }
    }

    private void stopPlayback() {
        if (player != null) {
            try {
                player.stop();
            } catch (IllegalStateException ignored) {
                // already done
            }
            player.release();
            player = null;
        }
        if (playBtn != null) playBtn.setText("Letzte Aufnahme anhören");
    }

    // ---------- result + history ----------

    private void showResult(Song e) {
        rTitle.setText(e.title.isEmpty() ? "(ohne Titel)" : e.title);
        rArtist.setText(e.artist);
        rArtist.setVisibility(e.artist.isEmpty() ? View.GONE : View.VISIBLE);
        rFacts.removeAllViews();
        String[][] facts = {{"Album", e.album}, {"Erschienen", Song.fmtRelease(e.release)}, {"Label", e.label},
                {"Stelle im Song", e.timecode}};
        for (String[] f : facts) {
            if (f[1] == null || f[1].isEmpty()) continue;
            TableRow row = new TableRow(this);
            TextView k = text(f[0], 18, MUTED);
            k.setPadding(0, px(2), px(14), px(2));
            TextView v = text(f[1], 18, TEXT);
            v.setPadding(0, px(2), 0, px(2));
            row.addView(k);
            row.addView(v);
            rFacts.addView(row);
        }
        rLinks.removeAllViews();
        for (String[] l : e.links) {
            TextView a = pill(l[0], l[0].equals("YouTube"));
            a.setOnClickListener(v -> open(l[1]));
            rLinks.addView(a);
        }
        result.setVisibility(View.VISIBLE);
        result.post(() -> scroll.smoothScrollTo(0, Math.max(0, result.getBottom() - scroll.getHeight() + px(16))));
    }

    private void renderHistory() {
        List<Song> h = Song.parseHistory(prefs.getString(K_HIST, ""));
        histList.removeAllViews();
        for (int i = 0; i < h.size() && i < HISTORY_SHOWN; i++) {
            Song e = h.get(i);
            LinearLayout li = new LinearLayout(this);
            li.setOrientation(LinearLayout.VERTICAL);
            li.setPadding(0, px(12), 0, px(12));
            li.setBackground(topRule());
            li.addView(text(Song.fmtStamp(e.t), 15, MUTED));
            SpannableStringBuilder s = new SpannableStringBuilder(e.title.isEmpty() ? "(ohne Titel)" : e.title);
            s.setSpan(new android.text.style.StyleSpan(Typeface.BOLD), 0, s.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
            if (!e.artist.isEmpty()) s.append(" – ").append(e.artist);
            TextView song = text("", 18, TEXT);
            song.setText(s);
            li.addView(song);
            Views.Flow hl = new Views.Flow(this, px(16), px(0));
            for (String[] l : e.links) {
                TextView a = text(l[0], 16, LAMBDA);
                a.setPaintFlags(a.getPaintFlags() | android.graphics.Paint.UNDERLINE_TEXT_FLAG);
                a.setPadding(0, px(6), 0, px(6));
                a.setBackground(ripple(null));
                a.setOnClickListener(v -> open(l[1]));
                hl.addView(a);
            }
            LinearLayout.LayoutParams hp = new LinearLayout.LayoutParams(-1, -2);
            hp.topMargin = px(2);
            li.addView(hl, hp);
            histList.addView(li, new LinearLayout.LayoutParams(-1, -2));
        }
        if (h.size() > HISTORY_SHOWN) {
            TextView more = text("… und " + (h.size() - HISTORY_SHOWN) + " ältere (gespeichert).", 15, MUTED);
            more.setPadding(0, px(12), 0, 0);
            histList.addView(more);
        }
        histEmpty.setVisibility(h.isEmpty() ? View.VISIBLE : View.GONE);
        histClear.setVisibility(h.isEmpty() ? View.GONE : View.VISIBLE);
    }

    private void open(String url) {
        if (!Song.safeUrl(url)) return;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
        } catch (ActivityNotFoundException e) {
            say("Kein Programm für diesen Link gefunden.", ALARM, url);
        }
    }

    // ---------- status line ----------

    /** color 0 = normal text */
    private void say(String text, int color, String detail) {
        status.setText(text == null ? "" : text);
        status.setTextColor(color == 0 ? TEXT : color);
        if (detail != null && !detail.isEmpty()) {
            statusDetail.setText(detail.length() > 180 ? detail.substring(0, 177) + "…" : detail);
            statusDetail.setVisibility(View.VISIBLE);
        } else {
            statusDetail.setVisibility(View.GONE);
        }
    }

    // ---------- small builders ----------

    private int px(float dp) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, dp, getResources().getDisplayMetrics()));
    }

    private TextView text(String s, float sp, int color) {
        TextView t = new TextView(this);
        t.setText(s);
        t.setTextSize(TypedValue.COMPLEX_UNIT_SP, sp);
        t.setTextColor(color);
        t.setLineSpacing(0, 1.2f);
        return t;
    }

    private TextView h2(String s) {
        TextView t = text(s.toUpperCase(Locale.GERMANY), 15, LAMBDA);
        t.setTypeface(display);
        t.setLetterSpacing(0.1f);
        t.setPadding(0, 0, 0, px(10));
        return t;
    }

    private TextView label(String s, int topDp) {
        TextView t = text(s, 18, TEXT);
        t.setTypeface(Typeface.DEFAULT_BOLD);
        t.setPadding(0, px(topDp), 0, px(6));
        return t;
    }

    private TextView hint(String s) {
        TextView t = text(s, 16, MUTED);
        t.setPadding(0, px(8), 0, 0);
        return t;
    }

    private LinearLayout card() {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        c.setBackground(box(CARD, LINE, 16));
        c.setPadding(px(18), px(18), px(18), px(18));
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(-1, -2);
        p.topMargin = px(16);
        p.bottomMargin = px(16);
        c.setLayoutParams(p);
        return c;
    }

    /** The web's .btn (orange, navy letters) or .btn.quiet (outline, muted). */
    private TextView button(String s, boolean primary) {
        TextView b = text(s, 18, TEXT);
        b.setGravity(Gravity.CENTER);
        b.setMinHeight(px(48));
        b.setPadding(px(18), 0, px(18), 0);
        b.setClickable(true);
        b.setFocusable(true);
        styleButton(b, primary);
        return b;
    }

    private void styleButton(TextView b, boolean primary) {
        b.setTextColor(primary ? ON_ORANGE : MUTED);
        b.setTypeface(primary ? Typeface.DEFAULT_BOLD : Typeface.DEFAULT);
        b.setBackground(ripple(primary ? box(LAMBDA, 0, 10) : box(0, LINE, 10)));
    }

    /** The result's links: round pills, YouTube filled orange. */
    private TextView pill(String s, boolean main) {
        TextView a = text(s, 17, main ? ON_ORANGE : TEXT);
        a.setGravity(Gravity.CENTER);
        a.setMinHeight(px(46));
        a.setPadding(px(18), 0, px(18), 0);
        if (main) a.setTypeface(Typeface.DEFAULT_BOLD);
        a.setBackground(ripple(main ? box(LAMBDA, 0, 999) : box(SUNKEN, LINE, 999)));
        a.setClickable(true);
        return a;
    }

    private GradientDrawable box(int fill, int stroke, int radiusDp) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(fill);
        if (stroke != 0) g.setStroke(Math.max(1, px(1)), stroke);
        g.setCornerRadius(px(radiusDp));
        return g;
    }

    private Drawable ripple(Drawable content) {
        GradientDrawable mask = new GradientDrawable();
        mask.setColor(0xFFFFFFFF);
        mask.setCornerRadius(px(10));
        return new RippleDrawable(ColorStateList.valueOf(0x33F5C242), content, content == null ? mask : null);
    }

    /** a hairline above every history entry (the web's border-top: var(--row-line)) */
    private Drawable topRule() {
        GradientDrawable line = new GradientDrawable();
        line.setColor(ROW_LINE);
        android.graphics.drawable.LayerDrawable d = new android.graphics.drawable.LayerDrawable(new Drawable[]{line});
        d.setLayerGravity(0, Gravity.TOP | Gravity.FILL_HORIZONTAL);
        d.setLayerHeight(0, Math.max(1, px(1)));
        return d;
    }

    private void confirm(String question, Runnable yes) {
        new AlertDialog.Builder(this, R.style.DocMusik_Dialog)
                .setMessage(question)
                .setPositiveButton("Löschen", (d, w) -> yes.run())
                .setNegativeButton("Abbrechen", null)
                .show();
    }

    private void hideKeyboard() {
        InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
        if (imm != null && tokenField != null) imm.hideSoftInputFromWindow(tokenField.getWindowToken(), 0);
    }
}
