package de.docalvers.docmusik;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.content.res.ColorStateList;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.text.Editable;
import android.text.InputType;
import android.text.SpannableStringBuilder;
import android.text.Spanned;
import android.text.TextWatcher;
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
import android.widget.BaseAdapter;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.ImageButton;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.ScrollView;
import android.widget.TableLayout;
import android.widget.TableRow;
import android.widget.TextView;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * DocMusik - which song is playing right now? The native twin of docalvers.de/docmusik/ (HTML/docmusik/index.html):
 * same screen, same words, same AudD request - but the sound comes raw from AudioRecord (see {@link Recorder})
 * instead of Chrome's filtered opus, because the web page recorded too poorly on the Pixel (Doc, 16.12.2026).
 *
 * Tap "Erkennen": 8/12/16/20 s are recorded, written as a 16-bit mono WAV and posted to https://api.audd.io/. The hit
 * shows title, artist, album, release date and links (YouTube first, then Spotify, Apple Music, Deezer, lis.tn) and
 * goes to the history, newest first.
 * "Letzte Aufnahme anhören" plays exactly the WAV that was sent.
 *
 * "▶ YouTube" (hit and history) plays the song right here, in the player bar at the bottom - one embedded YouTube
 * player as on the Mac list page ({@link Player}): pause, "weiter", the next song of the history follows by itself,
 * the playing row is marked. "Verlauf abspielen" plays the history from the newest song on, "Shuffle" all of it in
 * random order. The exact video for "Artist Title" comes from the YouTube Data API ({@link YouTube}, with the key Doc
 * pastes once into the settings) and is remembered per song ({@link VideoCache}); a link pasted in the ⋯ menu works
 * without a key. Nothing is downloaded, and the player pauses when the app leaves the screen (YouTube's terms:
 * no background player, see {@link YouTube#handover}); "Im Hintergrund hören" in the ⋯ panel hands the song over to
 * YouTube Music (else the YouTube app), which may play on in the background with YouTube Premium.
 *
 * The AudD token and the YouTube key are pasted once into the settings and live only in this app's private
 * SharedPreferences (no backup, see res/xml/keine_sicherung.xml). They are never in the code, never logged, never
 * shown again.
 *
 * The second tab "Meine Liste" is Doc's own list from the Mac ({@link Liste}: Shazam, Apple Music and DocMusic hits,
 * the Mac page http://localhost:8770/): search (forgiving, as on the Mac), ▶ per song (then the list on from it),
 * "▶ Liste abspielen", "Zufall" for what is shown, and ✕ to hide a song with "Rückgängig". The phone keeps its own
 * copy in the app's private files and fetches it from liste-server.py in the same WLAN (automatically when the app
 * comes to the front, or with "Liste vom Mac holen"); a ✕ waits on the phone until the Mac has it. Every song DocMusic
 * recognises goes into "Meine Liste" too (at once on the phone, and to the Mac's list via POST /api/erkannt, waiting
 * like a ✕ when the Mac is away; the whole history once after the update). Private: the list never goes to the
 * internet.
 */
public class MainActivity extends Activity implements Player.Listener {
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
    /** the YouTube Data API key (only ever in PREFS, like the token); the found videos live in their own file */
    private static final String K_YT_KEY = "youtube-key", PREFS_YT = "docmusik-yt";
    /** player states of the IFrame API */
    private static final int ST_ENDED = 0, ST_PLAYING = 1, ST_PAUSED = 2, ST_BUFFERING = 3;
    private static final String LAST_WAV = "letzte-aufnahme.wav";
    /** "Meine Liste": the Mac's address, the open tab, the ✕ / undo the Mac has not heard yet; the copy is a file */
    private static final String K_MAC = "mac-adresse", K_TAB = "reiter-liste", K_PENDING = "liste-warteschlange";
    private static final String LIST_FILE = "meine-liste.json";
    /** recognised songs the Mac has not taken yet, and whether the history went to the Mac once (25.12.2026) */
    private static final String K_HITS = "erkannt-warteschlange", K_HITS_INIT = "erkannt-nachgeholt";
    /** coming to the front asks the Mac at most this often */
    private static final long AUTO_FETCH_MS = 60_000;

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

    // YouTube key in the settings
    private EditText ytField;
    private TextView ytKeyState, ytDelete, ytCount;

    // the player bar at the bottom and its ⋯ panel
    private LinearLayout bar, barMenu, pasteRow, histPlay;
    private FrameLayout videoBox;
    private TextView pTitle, pArtist, pQueue, pState, pToggle, pNext, pMore, pInfo, pOpen, pOther;
    private EditText pasteField;
    private final Map<Long, View> histRows = new HashMap<>();

    // the two tabs and "Meine Liste"
    private TextView tabHist, tabList;
    private FrameLayout listFrame;
    private EditText listSearch, macField;
    private TextView listCount, listState, listMsg, listClear, listEmpty, goneToggle, undoText, undoBtn, macState;
    private LinearLayout listHead, goneList, undoBar;
    private ListView listView;
    private final RowAdapter rows = new RowAdapter();
    private boolean listTab, goneOpen, fetching;
    private Liste.Data liste = new Liste.Data(new ArrayList<>(), "", 0);
    private Liste.Shown shown = new Liste.Shown(new ArrayList<>(), -1, 0);
    /** the list's songs by the app's video key (main thread): hidden songs are skipped in a running list queue */
    private Map<String, Liste.Item> listByKey = new HashMap<>();
    private Liste.Pending pending = new Liste.Pending();
    private Liste.Hits hits = new Liste.Hits();
    /** a hit came in while the Mac was being asked: ask once more afterwards */
    private boolean fetchAgain;
    private Liste.Item undoItem;
    private long lastFetchTry;
    /** every talk with the Mac on one thread, one after another (an undo never overtakes its ✕) */
    private final ExecutorService macIo = Executors.newSingleThreadExecutor();
    private final Runnable undoHide = () -> {
        undoItem = null;
        if (undoBar != null) undoBar.setVisibility(View.GONE);
    };

    // the running attempt: idle | rec | ask
    private String phase = "idle";
    private int runId;
    private Recorder recorder;
    private Audd.Request request;
    private MediaPlayer player;   // "Letzte Aufnahme anhören"

    // the YouTube side (main thread only, except the lookups on their own thread)
    private Player yt;
    private VideoCache videos;
    private Queue queue;
    private Song playing;
    private VideoCache.Entry playingVideo;
    private volatile int ytGen;
    private int ytState = -1, skips;
    private boolean auto, visible;
    /** the player was playing when DocMusic left the screen (and was paused for it); "Im Hintergrund hören" was used */
    private boolean pausedByStop, handedOver;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final ExecutorService lookups = Executors.newSingleThreadExecutor();
    private volatile YouTube.Request ytRequest;
    /** "Liste in YouTube abspielen": the running preparation (another number = cancelled), and its button */
    private volatile int handGen;
    private boolean handing;
    private TextView handBtn;
    private static final String HAND_LABEL = "Liste in YouTube abspielen ↗";
    private String certSha1;
    private final Runnable startCheck = () -> {
        if (playingVideo != null && ytState != ST_PLAYING && ytState != ST_BUFFERING && ytState != ST_PAUSED) {
            pSay("Startet nicht? Einmal ins Video tippen.", ALARM);
        }
    };

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        prefs = getSharedPreferences(PREFS, MODE_PRIVATE);
        SharedPreferences yp = getSharedPreferences(PREFS_YT, MODE_PRIVATE);
        videos = new VideoCache(new VideoCache.Store() {
            @Override
            public String get(String key) {
                return yp.getString(key, null);
            }

            @Override
            public void put(String key, String value) {
                yp.edit().putString(key, value).apply();
            }

            @Override
            public void remove(String key) {
                yp.edit().remove(key).apply();
            }
        });
        display = getResources().getFont(R.font.orbitron);
        pending = Liste.Pending.parse(prefs.getString(K_PENDING, ""));
        hits = Liste.Hits.parse(prefs.getString(K_HITS, ""));
        if (!prefs.getBoolean(K_HITS_INIT, false)) {
            // once after the update: the whole history to the Mac's list (erkannt.py ignores what it already has)
            for (Song s : Song.parseHistory(prefs.getString(K_HIST, ""))) hits.want(s);
            prefs.edit().putString(K_HITS, hits.toJson()).putBoolean(K_HITS_INIT, true).apply();
        }
        setContentView(build());
        renderHistory();
        renderSettings();
        loadListe();
        showTab(prefs.getBoolean(K_TAB, false));
        if (token().isEmpty()) {
            showTab(false);
            openSettings(true);
            say("Einmalig: AudD-Token in den Einstellungen einfügen und speichern.", 0, null);
        }
    }

    @Override
    protected void onStart() {
        super.onStart();
        visible = true;
        if (yt != null) yt.onResume();
        if (pausedByStop && playing != null) {
            pSay("Pausiert, weil DocMusic nicht mehr zu sehen war – eingebettetes YouTube darf nur sichtbar spielen. "
                    + "Für den Hintergrund: „Im Hintergrund hören“ (YouTube Music).", 0);
            barMenu(true);
        }
        pausedByStop = false;
        handedOver = false;
        // coming to the front: the waiting ✕ go to the Mac and the list comes fresh from it (quietly)
        if (System.currentTimeMillis() - lastFetchTry > AUTO_FETCH_MS) fetchListe(false);
    }

    @Override
    protected void onStop() {
        super.onStop();
        visible = false;
        // Android hands a background app nothing but silence from the microphone: stop rather than send that
        if (phase.equals("rec") && recorder != null) recorder.cancel();
        stopPlayback();
        // YouTube plays only while it can be seen: off the screen it pauses (and does not move on by itself).
        // YouTube API Services Developer Policies III.I.9: no "background player" (YouTube.handover) - for the
        // background, "Im Hintergrund hören" hands the song to YouTube Music
        pausedByStop = !handedOver && (ytState == ST_PLAYING || ytState == ST_BUFFERING);
        if (yt != null) {
            yt.pause();
            yt.onPause();
        }
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        runId++;   // late results of a running attempt go nowhere
        if (recorder != null) recorder.cancel();
        if (request != null) request.cancel();
        stopPlayback();
        ytGen++;
        handGen++;
        YouTube.Request r = ytRequest;
        if (r != null) r.cancel();
        lookups.shutdownNow();
        macIo.shutdownNow();
        main.removeCallbacksAndMessages(null);
        if (yt != null) yt.destroy();
        yt = null;
    }

    // ---------- the screen ----------

    /** One column, at most 560 dp wide (the web's .wrap) - full width on the phone, calm on a tablet. */
    private LinearLayout column() {
        LinearLayout col = new LinearLayout(this) {
            @Override
            protected void onMeasure(int w, int h) {
                int max = px(560);
                if (MeasureSpec.getSize(w) > max) w = MeasureSpec.makeMeasureSpec(max, MeasureSpec.EXACTLY);
                super.onMeasure(w, h);
            }
        };
        col.setOrientation(LinearLayout.VERTICAL);
        return col;
    }

    private View build() {
        // fixed on top: title + gear, then the two tabs "Verlauf" (recognise + history) and "Meine Liste"
        FrameLayout headFrame = new FrameLayout(this);
        LinearLayout headCol = column();
        headCol.setPadding(px(16), 0, px(16), px(8));
        headFrame.addView(headCol, new FrameLayout.LayoutParams(-1, -2, Gravity.CENTER_HORIZONTAL));

        scroll = new ScrollView(this);
        scroll.setFillViewport(true);
        scroll.setBackgroundColor(BG);

        FrameLayout frame = new FrameLayout(this);
        scroll.addView(frame, new ViewGroup.LayoutParams(-1, -2));
        LinearLayout col = column();
        col.setPadding(px(16), 0, px(16), px(36));
        frame.addView(col, new FrameLayout.LayoutParams(-1, -2, Gravity.CENTER_HORIZONTAL));

        // head: title left, gear right
        LinearLayout top = new LinearLayout(this);
        top.setGravity(Gravity.CENTER_VERTICAL);
        top.setPadding(0, px(14), 0, px(4));
        TextView h1 = text("DocMusic", 26, HEAD);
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
        gear.setOnClickListener(v -> {
            // the settings live on the first tab: from "Meine Liste" the gear goes there and opens them
            boolean open = listTab || settings.getVisibility() != View.VISIBLE;
            if (listTab) showTab(false);
            openSettings(open);
            if (open) scroll.post(() -> scroll.smoothScrollTo(0, 0));
        });
        top.addView(gear, new LinearLayout.LayoutParams(px(50), px(50)));
        headCol.addView(top);

        LinearLayout tabs = new LinearLayout(this);
        tabHist = tab("Verlauf");
        tabHist.setOnClickListener(v -> showTab(false));
        tabs.addView(tabHist, new LinearLayout.LayoutParams(0, px(48), 1));
        tabList = tab("Meine Liste");
        tabList.setOnClickListener(v -> showTab(true));
        LinearLayout.LayoutParams tlp = new LinearLayout.LayoutParams(0, px(48), 1);
        tlp.leftMargin = px(8);
        tabs.addView(tabList, tlp);
        headCol.addView(tabs, new LinearLayout.LayoutParams(-1, -2));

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
        // play the whole history in the app: in order (newest first) or shuffled
        histPlay = new LinearLayout(this);
        histPlay.setGravity(Gravity.CENTER_VERTICAL);
        TextView playAll = button("▶ Verlauf abspielen", true);
        playAll.setOnClickListener(v -> playHistory(false));
        histPlay.addView(playAll, new LinearLayout.LayoutParams(0, -2, 1));
        TextView shuffle = button("Shuffle", false);
        shuffle.setOnClickListener(v -> playHistory(true));
        LinearLayout.LayoutParams shp = new LinearLayout.LayoutParams(-2, -2);
        shp.leftMargin = px(10);
        histPlay.addView(shuffle, shp);
        LinearLayout.LayoutParams hpp = new LinearLayout.LayoutParams(-1, -2);
        hpp.bottomMargin = px(6);
        hist.addView(histPlay, hpp);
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

        // the screen: head + tabs on top, the open tab scrolls, the player bar stays at the bottom (once something
        // plays) - the same bar for both tabs
        FrameLayout content = new FrameLayout(this);
        content.addView(scroll, new FrameLayout.LayoutParams(-1, -1));
        content.addView(buildList(), new FrameLayout.LayoutParams(-1, -1));
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(BG);
        // no autofill on this screen: Google's password manager must never offer to keep the token
        root.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS);
        root.addView(headFrame, new LinearLayout.LayoutParams(-1, -2));
        root.addView(content, new LinearLayout.LayoutParams(-1, 0, 1));
        root.addView(buildBar(), new LinearLayout.LayoutParams(-1, -2));
        return root;
    }

    // ---------- "Meine Liste" ----------

    /**
     * The list tab: the search field stays on top; count, "Liste vom Mac holen", the state line and the two play
     * buttons scroll away with the list (ListView header), "Ausgeblendet (N)" follows the last song (footer). The
     * rows are recycled, so 455 songs scroll and filter at once.
     */
    private View buildList() {
        listFrame = new FrameLayout(this);
        listFrame.setVisibility(View.GONE);
        LinearLayout col = column();
        col.setPadding(px(16), 0, px(16), 0);
        listFrame.addView(col, new FrameLayout.LayoutParams(-1, -1, Gravity.CENTER_HORIZONTAL));

        LinearLayout srow = new LinearLayout(this);
        srow.setGravity(Gravity.CENTER_VERTICAL);
        listSearch = new EditText(this);
        // a filter field: no autocorrect replacing words while typing - the search itself forgives typos
        listSearch.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_FILTER
                | InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
        listSearch.setImeOptions(EditorInfo.IME_ACTION_SEARCH | EditorInfo.IME_FLAG_NO_EXTRACT_UI);
        listSearch.setHint("Suchen: Titel oder Interpret …");
        listSearch.setTextSize(TypedValue.COMPLEX_UNIT_SP, 19);
        listSearch.setTextColor(TEXT);
        listSearch.setHintTextColor(MUTED);
        listSearch.setBackground(box(INPUT_BG, LINE, 10));
        listSearch.setPadding(px(14), px(10), px(14), px(10));
        listSearch.setMinHeight(px(50));
        listSearch.setSingleLine(true);
        listSearch.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence c, int a, int b, int d) {
            }

            @Override
            public void onTextChanged(CharSequence c, int a, int b, int d) {
            }

            @Override
            public void afterTextChanged(Editable e) {
                listClear.setVisibility(e.length() == 0 ? View.GONE : View.VISIBLE);
                applyFilter(true);
            }
        });
        listSearch.setOnEditorActionListener((v, id, e) -> {
            if (id == EditorInfo.IME_ACTION_SEARCH) {
                hideKeyboard();
                return true;
            }
            return false;
        });
        srow.addView(listSearch, new LinearLayout.LayoutParams(0, -2, 1));
        listClear = button("leeren", false);
        listClear.setVisibility(View.GONE);
        listClear.setOnClickListener(v -> {
            listSearch.setText("");
            hideKeyboard();
        });
        LinearLayout.LayoutParams lcp = new LinearLayout.LayoutParams(-2, -2);
        lcp.leftMargin = px(8);
        srow.addView(listClear, lcp);
        LinearLayout.LayoutParams srp = new LinearLayout.LayoutParams(-1, -2);
        srp.topMargin = px(4);
        col.addView(srow, srp);

        listView = new ListView(this);
        listView.setDivider(null);
        listView.setSelector(new android.graphics.drawable.ColorDrawable(0));
        listView.setCacheColorHint(BG);
        listView.setBackgroundColor(BG);
        listView.setClipToPadding(false);
        listView.setOnScrollListener(new android.widget.AbsListView.OnScrollListener() {
            @Override
            public void onScrollStateChanged(android.widget.AbsListView v, int state) {
                if (state == SCROLL_STATE_TOUCH_SCROLL) hideKeyboard();   // scrolling = done typing
            }

            @Override
            public void onScroll(android.widget.AbsListView v, int first, int count, int total) {
            }
        });

        // header: count + fetch, state, play buttons
        listHead = new LinearLayout(this);
        listHead.setOrientation(LinearLayout.VERTICAL);
        listHead.setPadding(0, px(10), 0, px(4));
        LinearLayout crow = new LinearLayout(this);
        crow.setGravity(Gravity.CENTER_VERTICAL);
        listCount = text("", 19, TEXT);
        listCount.setTypeface(Typeface.DEFAULT_BOLD);
        crow.addView(listCount, new LinearLayout.LayoutParams(0, -2, 1));
        TextView fetch = button("Liste vom Mac holen", false);
        fetch.setOnClickListener(v -> fetchListe(true));
        crow.addView(fetch, new LinearLayout.LayoutParams(-2, -2));
        listHead.addView(crow, new LinearLayout.LayoutParams(-1, -2));
        listMsg = text("", 16, TEXT);
        listMsg.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        listMsg.setVisibility(View.GONE);
        listMsg.setPadding(0, px(8), 0, 0);
        listHead.addView(listMsg, new LinearLayout.LayoutParams(-1, -2));
        listState = hint("");
        listHead.addView(listState, new LinearLayout.LayoutParams(-1, -2));
        LinearLayout prow = new LinearLayout(this);
        prow.setGravity(Gravity.CENTER_VERTICAL);
        TextView playAll = button("▶ Liste abspielen", true);
        playAll.setOnClickListener(v -> playList(0, false, true));
        prow.addView(playAll, new LinearLayout.LayoutParams(0, -2, 1));
        TextView rnd = button("Zufall", false);
        rnd.setContentDescription("Zufall: alle gezeigten Songs in zufälliger Reihenfolge");
        rnd.setOnClickListener(v -> playList(0, true, true));
        LinearLayout.LayoutParams rp = new LinearLayout.LayoutParams(-2, -2);
        rp.leftMargin = px(10);
        prow.addView(rnd, rp);
        LinearLayout.LayoutParams pp = new LinearLayout.LayoutParams(-1, -2);
        pp.topMargin = px(12);
        listHead.addView(prow, pp);
        // the YouTube app plays on in the background (Doc's Premium), which the embedded player must not
        handBtn = button(HAND_LABEL, false);
        handBtn.setOnClickListener(v -> {
            if (handing) stopHandOver();
            else handOver();
        });
        LinearLayout.LayoutParams hbp = new LinearLayout.LayoutParams(-1, -2);
        hbp.topMargin = px(10);
        listHead.addView(handBtn, hbp);
        listView.addHeaderView(listHead, null, false);

        // footer: nothing found / no list yet, then "Ausgeblendet (N)" with "wiederherstellen"
        LinearLayout foot = new LinearLayout(this);
        foot.setOrientation(LinearLayout.VERTICAL);
        foot.setPadding(0, px(6), 0, px(36));
        listEmpty = text("", 17, MUTED);
        listEmpty.setPadding(0, px(14), 0, px(6));
        foot.addView(listEmpty, new LinearLayout.LayoutParams(-1, -2));
        goneToggle = button("", false);
        goneToggle.setOnClickListener(v -> {
            goneOpen = !goneOpen;
            renderGone();
        });
        LinearLayout.LayoutParams gtp = new LinearLayout.LayoutParams(-2, -2);
        gtp.topMargin = px(18);
        foot.addView(goneToggle, gtp);
        goneList = new LinearLayout(this);
        goneList.setOrientation(LinearLayout.VERTICAL);
        foot.addView(goneList, new LinearLayout.LayoutParams(-1, -2));
        listView.addFooterView(foot, null, false);
        listView.setAdapter(rows);
        col.addView(listView, new LinearLayout.LayoutParams(-1, 0, 1));

        // "„…“ ausgeblendet  [Rückgängig]" for 7 s under the list, above the player bar
        undoBar = new LinearLayout(this);
        undoBar.setGravity(Gravity.CENTER_VERTICAL);
        undoBar.setVisibility(View.GONE);
        undoBar.setBackground(box(CARD, LAMBDA, 10));
        undoBar.setPadding(px(14), px(6), px(6), px(6));
        undoText = text("", 17, TEXT);
        undoText.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        undoText.setMaxLines(2);
        undoText.setEllipsize(android.text.TextUtils.TruncateAt.END);
        undoBar.addView(undoText, new LinearLayout.LayoutParams(0, -2, 1));
        undoBtn = button("Rückgängig", true);
        undoBtn.setOnClickListener(v -> {
            Liste.Item it = undoItem;
            if (it != null) restoreSong(it);
        });
        LinearLayout.LayoutParams ubp = new LinearLayout.LayoutParams(-2, -2);
        ubp.leftMargin = px(8);
        undoBar.addView(undoBtn, ubp);
        LinearLayout.LayoutParams ubl = new LinearLayout.LayoutParams(-1, -2);
        ubl.topMargin = px(6);
        ubl.bottomMargin = px(8);
        col.addView(undoBar, ubl);
        return listFrame;
    }

    private TextView tab(String s) {
        TextView t = text(s, 18, MUTED);
        t.setGravity(Gravity.CENTER);
        t.setClickable(true);
        t.setFocusable(true);
        return t;
    }

    private void styleTab(TextView t, boolean on) {
        t.setTextColor(on ? ON_ORANGE : MUTED);
        t.setTypeface(on ? Typeface.DEFAULT_BOLD : Typeface.DEFAULT);
        t.setBackground(ripple(on ? box(LAMBDA, 0, 10) : box(0, LINE, 10)));
        t.setSelected(on);
    }

    private void showTab(boolean list) {
        listTab = list;
        prefs.edit().putBoolean(K_TAB, list).apply();
        scroll.setVisibility(list ? View.GONE : View.VISIBLE);
        listFrame.setVisibility(list ? View.VISIBLE : View.GONE);
        styleTab(tabHist, !list);
        styleTab(tabList, list);
        hideKeyboard();
        if (list) {
            renderListState();
            if (liste.fetched == 0) fetchListe(false);   // nothing from the Mac yet: ask it right away
        }
    }

    /** The phone's copy from the app's files, with the ✕ the Mac has not confirmed yet on top. */
    private void loadListe() {
        File f = new File(getFilesDir(), LIST_FILE);
        if (f.exists()) {
            try {
                Liste.Data d = Liste.parse(new String(Files.readAllBytes(f.toPath()), StandardCharsets.UTF_8), 0);
                useListe(d);
            } catch (IOException | org.json.JSONException e) {
                listSay("Die gespeicherte Liste ist kaputt – bitte „Liste vom Mac holen“.", ALARM);
            }
        }
        // recognised songs the Mac has not taken yet are in it, too (also without any list from the Mac), then the ✕
        Liste.addHits(liste, hits);
        Liste.overlay(liste, pending);
        useListe(liste);
        applyFilter(false);
    }

    /** written next to the old copy and then renamed, so a crash never leaves half a list */
    private void saveListe() {
        File f = new File(getFilesDir(), LIST_FILE), tmp = new File(getFilesDir(), LIST_FILE + ".tmp");
        try {
            Files.write(tmp.toPath(), liste.toJson().getBytes(StandardCharsets.UTF_8));
            Files.move(tmp.toPath(), f.toPath(), StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
        } catch (IOException | org.json.JSONException e) {
            listSay("Liste konnte auf dem Smartphone nicht gespeichert werden.", ALARM);
        }
    }

    private void savePending() {
        prefs.edit().putString(K_PENDING, pending.toJson()).apply();
    }

    private void saveHits() {
        prefs.edit().putString(K_HITS, hits.toJson()).apply();
    }

    /**
     * A new hit goes into "Meine Liste" right away (newest on top, "erkannt …") and to the Mac's list - Doc,
     * 25.12.2026: "die Titel, die ich erkannt habe, die sollen natürlich auch in meiner Liste auftauchen".
     */
    private void takeHit(Song s) {
        hits.want(s);
        saveHits();
        if (Liste.addHits(liste, hits) > 0) {
            useListe(liste);
            saveListe();
            applyFilter(false);
        }
        renderListState();
        fetchListe(false);
    }

    private void useListe(Liste.Data d) {
        liste = d;
        listByKey = Liste.byVideoKey(d.songs);
        Liste.seed(videos, d.songs, System.currentTimeMillis());   // the Mac's videos play without a search
    }

    private String macBase() {
        String m = Liste.normalizeMac(prefs.getString(K_MAC, ""));
        return m == null ? Liste.DEFAULT_MAC : m;
    }

    /**
     * The waiting ✕ / undo to the Mac, then the whole list from it. {@code manual} = "Liste vom Mac holen": says what
     * happens; the automatic try (app comes to the front) only speaks up when it brought something.
     */
    private void fetchListe(boolean manual) {
        if (fetching) {
            fetchAgain = true;
            return;
        }
        fetching = true;
        lastFetchTry = System.currentTimeMillis();
        final String base = macBase();
        if (manual) listSay("Hole die Liste vom Mac …", 0);
        macIo.execute(() -> {
            String json = null, err = null, hitsErr = null;
            Liste.Client c = new Liste.Client(base);
            try {
                try {
                    Liste.flushHits(c, hits);   // first: a ✕ on a new song needs the Mac to know it
                } catch (Liste.MacFail f) {
                    hitsErr = f.getMessage();   // the list still comes; the recognised songs wait
                }
                Liste.flush(c, pending, hits);
                json = c.fetchList();
            } catch (Liste.MacFail f) {
                err = f.getMessage();
            } catch (IOException e) {
                err = "Mac nicht erreichbar (" + base.replace("http://", "") + "). Mac an und im selben WLAN, "
                        + "läuft dort liste-server.py?";
            }
            Liste.Data d = null;
            if (json != null) {
                try {
                    d = Liste.parse(json, System.currentTimeMillis());
                } catch (org.json.JSONException e) {
                    err = "Die Antwort vom Mac ist keine DocMusic-Liste (Adresse in den Einstellungen prüfen).";
                }
            }
            final Liste.Data got = d;
            final String why = err, hitsWhy = hitsErr;
            main.post(() -> {
                fetching = false;
                if (isDestroyed()) return;
                savePending();
                saveHits();
                if (got != null) {
                    Liste.addHits(got, hits);      // here, on the main thread: a recognised song the Mac has not taken
                    Liste.overlay(got, pending);   // yet stays in it, and a ✕ of the last seconds, too
                    int before = liste.visible();
                    boolean first = liste.fetched == 0;
                    useListe(got);
                    saveListe();
                    applyFilter(false);
                    int now = got.visible();
                    if (manual || first || now != before) {
                        listSay(now + " Songs vom Mac geholt" + (now != before && !first
                                ? " (" + (now > before ? "+" : "−") + Math.abs(now - before) + ")." : "."), PHI);
                    }
                    if (manual && hitsWhy != null) listSay(hitsWhy, ALARM);
                } else if (manual) {
                    listSay(why, ALARM);
                }
                renderListState();
                if (fetchAgain) {
                    fetchAgain = false;
                    fetchListe(false);
                }
            });
        });
    }

    /** The changes the Mac has not heard yet go out now (after a ✕ or an undo); quiet when it is away. */
    private void syncSoon() {
        final String base = macBase();
        macIo.execute(() -> {
            try {
                Liste.flush(new Liste.Client(base), pending, hits);
            } catch (IOException | Liste.MacFail e) {
                // stays in the queue: the next ✕, the next time the app comes to the front, or "Liste vom Mac holen"
            }
            main.post(() -> {
                if (isDestroyed()) return;
                savePending();
                renderListState();
            });
        });
    }

    private void listSay(String text, int color) {
        listMsg.setText(text == null ? "" : text);
        listMsg.setTextColor(color == 0 ? TEXT : color);
        listMsg.setVisibility(text == null || text.isEmpty() ? View.GONE : View.VISIBLE);
    }

    /** "Vom Mac geholt: Sa 19.12.2026 · 17:41 · 1 Änderung wartet auf den Mac" */
    private void renderListState() {
        StringBuilder b = new StringBuilder();
        if (liste.fetched > 0) b.append("Vom Mac geholt: ").append(Song.fmtStamp(liste.fetched));
        int n = pending.size();
        if (n > 0) {
            b.append(b.length() > 0 ? " · " : "").append(n).append(n == 1 ? " Änderung wartet" : " Änderungen warten")
                    .append(" auf den Mac");
        }
        int h = hits.size();
        if (h > 0) {
            b.append(b.length() > 0 ? " · " : "").append(h).append(h == 1 ? " erkannter Song wartet" : " erkannte Songs warten")
                    .append(" auf den Mac");
        }
        listState.setText(b);
        listState.setVisibility(b.length() == 0 ? View.GONE : View.VISIBLE);
    }

    /** The search applied to the phone's copy; {@code toTop} = a new search starts at the first hit. */
    private void applyFilter(boolean toTop) {
        String q = listSearch.getText().toString();
        shown = Liste.filter(liste.songs, q);
        rows.rebuild();
        boolean searching = !q.trim().isEmpty();
        listCount.setText(liste.songs.isEmpty() ? "Noch keine Liste" : shown.count(searching));
        if (liste.songs.isEmpty()) {
            listEmpty.setText("Noch keine Liste auf diesem Smartphone. Mac und Smartphone ins selbe WLAN, auf dem Mac "
                    + "läuft liste-server.py – dann oben „Liste vom Mac holen“. Die Liste bleibt auf dem Mac und "
                    + "diesem Smartphone, nichts geht ins Internet.");
            listEmpty.setVisibility(View.VISIBLE);
        } else if (shown.songs.isEmpty()) {
            listEmpty.setText(searching ? "Nichts gefunden." : "Alle Songs sind ausgeblendet.");
            listEmpty.setVisibility(View.VISIBLE);
        } else {
            listEmpty.setVisibility(View.GONE);
        }
        renderGone();
        renderListState();
        if (toTop) listView.setSelection(0);
    }

    /** "Ausgeblendet (5)" and, when open, each hidden song with "wiederherstellen" (last hidden first). */
    private void renderGone() {
        List<Liste.Item> gone = liste.hidden();
        goneToggle.setVisibility(gone.isEmpty() ? View.GONE : View.VISIBLE);
        goneToggle.setText((goneOpen ? "▾ " : "▸ ") + "Ausgeblendet (" + gone.size() + ")");
        goneList.removeAllViews();
        if (!goneOpen) return;
        for (Liste.Item it : gone) {
            LinearLayout li = new LinearLayout(this);
            li.setGravity(Gravity.CENTER_VERTICAL);
            li.setPadding(0, px(10), 0, px(10));
            li.setBackground(topRule());
            LinearLayout txt = new LinearLayout(this);
            txt.setOrientation(LinearLayout.VERTICAL);
            txt.addView(text(it.title + (it.artist.isEmpty() ? "" : " – " + it.artist), 17, TEXT));
            long ms = Liste.millis(it.removedAt);
            if (ms > 0) txt.addView(text("ausgeblendet " + Song.fmtStamp(ms), 15, MUTED));
            li.addView(txt, new LinearLayout.LayoutParams(0, -2, 1));
            TextView back = button("wiederherstellen", false);
            back.setOnClickListener(v -> restoreSong(it));
            LinearLayout.LayoutParams bp = new LinearLayout.LayoutParams(-2, -2);
            bp.leftMargin = px(8);
            li.addView(back, bp);
            goneList.addView(li, new LinearLayout.LayoutParams(-1, -2));
        }
    }

    /** ✕: hidden at once on the phone, sent to the Mac (or kept until it is there), 7 s "Rückgängig". */
    private void hideSong(Liste.Item it) {
        if (it.removed) return;
        it.removed = true;
        it.removedAt = Liste.localIso(System.currentTimeMillis());
        pending.want(it.key, true, it.removedAt);
        savePending();
        saveListe();
        applyFilter(false);
        undoItem = it;
        undoText.setText("„" + it.title + "“ ausgeblendet");
        undoBtn.setVisibility(View.VISIBLE);
        undoBar.setVisibility(View.VISIBLE);
        main.removeCallbacks(undoHide);
        main.postDelayed(undoHide, 7000);
        syncSoon();
        // ✕ on the song that plays: in a list queue the next (shown) song follows, otherwise the player stops
        if (playing != null && VideoCache.key(playing.artist, playing.title).equals(VideoCache.key(it.artist, it.title))) {
            if (queue != null && queue.fromList && nextShown(1) > 0) ytNext(false);
            else ytClose();
        }
    }

    /** "Rückgängig" / "wiederherstellen": back in the list, on the phone at once and on the Mac. */
    private void restoreSong(Liste.Item hidden) {
        main.removeCallbacks(undoHide);
        // the list may have been replaced since the ✕: change the entry that is in it now
        Liste.Item cur = liste.byKey(hidden.key);
        Liste.Item it = cur == null ? hidden : cur;
        it.removed = false;
        it.removedAt = "";
        pending.want(it.key, false, "");
        savePending();
        saveListe();
        applyFilter(false);
        undoItem = null;
        undoText.setText("„" + it.title + "“ ist wieder in der Liste");
        undoBtn.setVisibility(View.GONE);
        undoBar.setVisibility(View.VISIBLE);
        main.postDelayed(undoHide, 3000);
        syncSoon();
    }

    /** True for a song of a running list queue that Doc hid meanwhile (it is skipped). */
    private boolean hiddenNow(Song s) {
        if (queue == null || !queue.fromList || s == null) return false;
        Liste.Item it = listByKey.get(VideoCache.key(s.artist, s.title));
        return it != null && it.removed;
    }

    /** how many places ahead the next song of the queue is that is not hidden; 0 = none left */
    private int nextShown(int from) {
        if (queue == null) return 0;
        for (int k = from; queue.peek(k) != null; k++) if (!hiddenNow(queue.peek(k))) return k;
        return 0;
    }

    /**
     * "▶ Liste abspielen" (start 0), "Zufall" (what is shown, in random order) or ▶ of a row (that song, then the
     * list as shown on from it). {@code auto} = songs without a playable video are skipped.
     */
    private void playList(int start, boolean shuffle, boolean auto) {
        List<Song> songs = new ArrayList<>();
        for (Liste.Item it : shown.songs) songs.add(it.song());
        if (songs.isEmpty()) return;
        hideKeyboard();
        playQueue(shuffle ? Queue.shuffled(songs, new Random(), true) : Queue.inOrder(songs, start, true), auto);
    }

    /**
     * "Liste in YouTube abspielen": the shown songs, from the top, go to the YouTube app as one temporary playlist
     * (at most 50). Videos not known yet are searched first and remembered - at most 50 searches per tap; without a
     * key or after an error only known videos are taken.
     */
    private void handOver() {
        final List<Song> songs = new ArrayList<>();
        for (Liste.Item it : shown.songs) songs.add(it.song());
        if (songs.isEmpty()) return;
        hideKeyboard();
        final int gen = ++handGen;
        handing = true;
        handBtn.setText("Abbrechen");
        listSay("Stelle die Liste für YouTube zusammen …", 0);
        final String key = ytKey(), pkg = getPackageName(), cert = certSha1(false);
        lookups.execute(() -> {
            java.util.LinkedHashSet<String> ids = new java.util.LinkedHashSet<>();
            YouTube.Fail fail = null;
            int searches = 0;
            for (Song s : songs) {
                if (gen != handGen) return;
                if (ids.size() >= YouTube.PLAYLIST_MAX) break;
                VideoCache.Entry e = videos.get(s.artist, s.title);
                boolean known = e != null && (e.playable() || e.freshNone(System.currentTimeMillis()));
                if (!known && !key.isEmpty() && fail == null && searches < YouTube.PLAYLIST_MAX) {
                    searches++;
                    final int n = ids.size();
                    main.post(() -> {
                        if (gen == handGen) listSay("Suche Videos für YouTube … " + n + " / "
                                + Math.min(YouTube.PLAYLIST_MAX, songs.size()), 0);
                    });
                    try {
                        e = lookup(s, key, pkg, cert, false);
                    } catch (YouTube.Fail f) {
                        fail = f;   // no further searches; the known videos still go
                    }
                }
                if (e != null && e.playable()) ids.add(e.id);
            }
            final YouTube.Fail why = fail;
            main.post(() -> {
                if (gen == handGen && !isDestroyed()) handOverNow(new ArrayList<>(ids), why, key.isEmpty());
            });
        });
    }

    private void stopHandOver() {
        if (!handing) return;
        handGen++;
        handing = false;
        handBtn.setText(HAND_LABEL);
        listSay("", 0);
    }

    private void handOverNow(List<String> ids, YouTube.Fail why, boolean noKey) {
        handing = false;
        handBtn.setText(HAND_LABEL);
        String url = YouTube.playlistUrl(ids);
        if (url == null) {
            listSay(why != null ? why.getMessage() : noKey ? "Noch keine Videos bekannt – erst den YouTube-Schlüssel "
                    + "in den Einstellungen einfügen." : "Auf YouTube nichts Abspielbares gefunden.", ALARM);
            return;
        }
        if (!visible) {   // Android lets no app open another one from the background
            listSay("Die Liste für YouTube ist fertig – nochmal tippen.", PHI);
            return;
        }
        String done = ids.size() + (ids.size() == 1 ? " Song" : " Songs") + " an YouTube übergeben.";
        listSay(why == null ? done : done + " " + why.getMessage(), why == null ? PHI : ALARM);
        Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
        try {
            handedOver = true;   // no "Pausiert, weil …" when Doc comes back
            startActivity(new Intent(i).setPackage(YouTube.PKG_YOUTUBE));
        } catch (ActivityNotFoundException e) {
            try {
                startActivity(i);   // no YouTube app, or it does not take this link: the browser
            } catch (ActivityNotFoundException e2) {
                handedOver = false;
                listSay("Kein Programm für YouTube gefunden.", ALARM);
            }
        }
    }

    private boolean isPlaying(Liste.Item it) {
        return playing != null && VideoCache.key(playing.artist, playing.title).equals(VideoCache.key(it.artist, it.title));
    }

    /**
     * The rows of the list: a month heading ("Dezember 2026", as on the Mac page) before each month of the exact
     * hits, "Ähnlich geschrieben" before the similar ones, then the songs - title, artist, when / how often / where
     * from, ▶ and ✕.
     */
    private final class RowAdapter extends BaseAdapter {
        private final List<Object> items = new ArrayList<>();

        void rebuild() {
            items.clear();
            String month = null;
            for (int i = 0; i < shown.songs.size(); i++) {
                Liste.Item s = shown.songs.get(i);
                if (i == shown.nearFrom) {
                    items.add("Ähnlich geschrieben");
                } else if (shown.nearFrom < 0 || i < shown.nearFrom) {
                    String m = s.month();
                    if (!m.equals(month)) items.add(m);
                    month = m;
                }
                items.add(s);
            }
            notifyDataSetChanged();
        }

        @Override
        public int getCount() {
            return items.size();
        }

        @Override
        public Object getItem(int i) {
            return items.get(i);
        }

        @Override
        public long getItemId(int i) {
            return i;
        }

        @Override
        public int getViewTypeCount() {
            return 2;
        }

        @Override
        public int getItemViewType(int i) {
            return items.get(i) instanceof String ? 0 : 1;
        }

        @Override
        public boolean areAllItemsEnabled() {
            return false;
        }

        @Override
        public boolean isEnabled(int i) {
            return false;   // only the buttons in a row react, never the row itself
        }

        @Override
        public View getView(int i, View old, ViewGroup parent) {
            Object o = items.get(i);
            if (o instanceof String) {
                TextView h = old instanceof TextView ? (TextView) old : monthHead();
                h.setText((String) o);
                h.setTextColor(o.equals("Ähnlich geschrieben") ? MUTED : LAMBDA);
                return h;
            }
            Liste.Item s = (Liste.Item) o;
            View row = old instanceof LinearLayout ? old : songRow();
            Object[] v = (Object[]) row.getTag();
            ((TextView) v[0]).setText(s.title.isEmpty() ? "(ohne Titel)" : s.title);
            TextView artist = (TextView) v[1];
            artist.setText(s.artist);
            artist.setVisibility(s.artist.isEmpty() ? View.GONE : View.VISIBLE);
            ((TextView) v[2]).setText(s.when());
            boolean on = isPlaying(s);
            boolean sounding = on && (ytState == ST_PLAYING || ytState == ST_BUFFERING);
            TextView play = (TextView) v[3];
            play.setText(sounding ? "❚❚" : "▶︎");
            play.setContentDescription((sounding ? "Pause: " : "Abspielen: ") + Song.playQuery(s.artist, s.title));
            play.setOnClickListener(x -> {
                if (isPlaying(s) && playingVideo != null) {
                    ytToggle();
                    return;
                }
                int at = shown.songs.indexOf(s);
                if (at >= 0) playList(at, false, false);
            });
            TextView hide = (TextView) v[4];
            hide.setContentDescription("Aus meiner Liste nehmen: " + Song.playQuery(s.artist, s.title));
            hide.setOnClickListener(x -> hideSong(s));
            paintRow(row, on);
            return row;
        }

        private TextView monthHead() {
            TextView h = text("", 17, LAMBDA);
            h.setTypeface(display);
            h.setLetterSpacing(0.05f);
            h.setPadding(px(2), px(22), 0, px(6));
            return h;
        }

        private View songRow() {
            LinearLayout row = new LinearLayout(MainActivity.this);
            row.setGravity(Gravity.CENTER_VERTICAL);
            LinearLayout txt = new LinearLayout(MainActivity.this);
            txt.setOrientation(LinearLayout.VERTICAL);
            TextView title = text("", 19, TEXT);
            title.setTypeface(Typeface.DEFAULT_BOLD);
            txt.addView(title);
            TextView artist = text("", 17, TEXT);
            txt.addView(artist);
            TextView when = text("", 15, MUTED);
            txt.addView(when);
            row.addView(txt, new LinearLayout.LayoutParams(0, -2, 1));
            TextView play = barButton("▶︎", "Abspielen", true);
            LinearLayout.LayoutParams pp = new LinearLayout.LayoutParams(px(52), px(48));
            pp.leftMargin = px(10);
            row.addView(play, pp);
            TextView hide = barButton("✕", "Aus meiner Liste nehmen", false);
            hide.setTextColor(MUTED);
            LinearLayout.LayoutParams hp = new LinearLayout.LayoutParams(px(44), px(48));
            hp.leftMargin = px(8);
            row.addView(hide, hp);
            row.setTag(new Object[]{title, artist, when, play, hide});
            return row;
        }
    }

    /**
     * The player bar, as the Mac list page on a phone: the video tile left (200 x 200 dp, YouTube's minimum, nothing
     * ever drawn over it), title / artist / place in the queue / state right, then pause, "weiter" and ⋯. The ⋯
     * panel opens below, inside the bar - never as a popup over the video.
     */
    private View buildBar() {
        bar = new LinearLayout(this);
        bar.setOrientation(LinearLayout.VERTICAL);
        bar.setVisibility(View.GONE);
        bar.setPadding(px(8), px(8), px(8), px(8));
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(CARD);
        android.graphics.drawable.LayerDrawable edge = new android.graphics.drawable.LayerDrawable(
                new Drawable[]{bg, lineDrawable(LINE)});
        edge.setLayerGravity(1, Gravity.TOP | Gravity.FILL_HORIZONTAL);
        edge.setLayerHeight(1, Math.max(1, px(1)));
        bar.setBackground(edge);
        bar.setElevation(px(12));

        LinearLayout top = new LinearLayout(this);
        videoBox = new FrameLayout(this);
        videoBox.setBackgroundColor(0xFF000000);
        top.addView(videoBox, new LinearLayout.LayoutParams(px(200), px(200)));

        LinearLayout info = new LinearLayout(this);
        info.setOrientation(LinearLayout.VERTICAL);
        info.setPadding(px(10), px(2), 0, 0);
        pTitle = text("", 18, LAMBDA);
        pTitle.setTypeface(Typeface.DEFAULT_BOLD);
        pTitle.setMaxLines(3);
        pTitle.setEllipsize(android.text.TextUtils.TruncateAt.END);
        info.addView(pTitle);
        pArtist = text("", 16, TEXT);
        pArtist.setMaxLines(2);
        pArtist.setEllipsize(android.text.TextUtils.TruncateAt.END);
        info.addView(pArtist);
        pQueue = text("", 14, MUTED);
        pQueue.setPadding(0, px(2), 0, 0);
        info.addView(pQueue);
        info.addView(new View(this), new LinearLayout.LayoutParams(-1, 0, 1));
        LinearLayout btns = new LinearLayout(this);
        btns.setGravity(Gravity.CENTER_VERTICAL);
        pToggle = barButton("❚❚", "Pause", true);
        pToggle.setOnClickListener(v -> ytToggle());
        btns.addView(pToggle, new LinearLayout.LayoutParams(px(48), px(44)));
        pNext = barButton("⏭\uFE0E", "weiter", false);
        pNext.setOnClickListener(v -> ytNext(false));
        LinearLayout.LayoutParams np = new LinearLayout.LayoutParams(px(48), px(44));
        np.leftMargin = px(6);
        btns.addView(pNext, np);
        pMore = barButton("⋯", "Mehr", false);
        pMore.setOnClickListener(v -> barMenu(barMenu.getVisibility() != View.VISIBLE));
        btns.addView(pMore, np);
        info.addView(btns);
        top.addView(info, new LinearLayout.LayoutParams(0, px(200), 1));
        bar.addView(top);
        // searching, errors, hints: full width under the video (the Mac page's .pstate)
        pState = text("", 16, MUTED);
        pState.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        pState.setVisibility(View.GONE);
        pState.setPadding(px(2), px(8), px(2), 0);
        bar.addView(pState, new LinearLayout.LayoutParams(-1, -2));

        // ⋯ panel: which video, the next hit, a pasted link, the YouTube search as last resort, close
        barMenu = new LinearLayout(this);
        barMenu.setOrientation(LinearLayout.VERTICAL);
        barMenu.setVisibility(View.GONE);
        barMenu.setPadding(0, px(10), 0, 0);
        pInfo = text("", 15, MUTED);
        barMenu.addView(pInfo);
        Views.Flow acts = new Views.Flow(this, px(8), px(8));
        // the background goes through YouTube's own app (YouTube.handover: no background player in DocMusic)
        TextView outside = button("Im Hintergrund hören ↗", true);
        outside.setOnClickListener(v -> listenOutside());
        acts.addView(outside);
        pOther = button("nächster Treffer", false);
        pOther.setOnClickListener(v -> ytOtherHit());
        acts.addView(pOther);
        TextView paste = button("YouTube-Link einfügen", false);
        paste.setOnClickListener(v -> showPaste(pasteRow.getVisibility() != View.VISIBLE));
        acts.addView(paste);
        TextView search = button("auf YouTube suchen ↗", false);
        search.setOnClickListener(v -> {
            if (playing != null) open(Song.youtubeSearch(playing.artist, playing.title));
        });
        acts.addView(search);
        pOpen = button("Video auf YouTube ↗", false);
        pOpen.setOnClickListener(v -> {
            if (playingVideo != null && playingVideo.playable()) open(YouTube.watchUrl(playingVideo.id));
        });
        acts.addView(pOpen);
        TextView close = button("Player schließen", false);
        close.setOnClickListener(v -> ytClose());
        acts.addView(close);
        LinearLayout.LayoutParams ap = new LinearLayout.LayoutParams(-1, -2);
        ap.topMargin = px(8);
        barMenu.addView(acts, ap);

        pasteRow = new LinearLayout(this);
        pasteRow.setGravity(Gravity.CENTER_VERTICAL);
        pasteRow.setVisibility(View.GONE);
        pasteField = new EditText(this);
        pasteField.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_URI);
        pasteField.setImeOptions(EditorInfo.IME_ACTION_DONE | EditorInfo.IME_FLAG_NO_EXTRACT_UI);
        pasteField.setHint("YouTube-Link oder ID");
        pasteField.setTextSize(TypedValue.COMPLEX_UNIT_SP, 17);
        pasteField.setTextColor(TEXT);
        pasteField.setHintTextColor(MUTED);
        pasteField.setBackground(box(INPUT_BG, LINE, 10));
        pasteField.setPadding(px(12), px(8), px(12), px(8));
        pasteField.setMinHeight(px(46));
        pasteField.setOnEditorActionListener((v, id, e) -> {
            if (id == EditorInfo.IME_ACTION_DONE) {
                usePasted();
                return true;
            }
            return false;
        });
        pasteRow.addView(pasteField, new LinearLayout.LayoutParams(0, -2, 1));
        TextView take = button("übernehmen", true);
        take.setOnClickListener(v -> usePasted());
        LinearLayout.LayoutParams tp = new LinearLayout.LayoutParams(-2, -2);
        tp.leftMargin = px(8);
        pasteRow.addView(take, tp);
        LinearLayout.LayoutParams prp = new LinearLayout.LayoutParams(-1, -2);
        prp.topMargin = px(10);
        barMenu.addView(pasteRow, prp);
        bar.addView(barMenu, new LinearLayout.LayoutParams(-1, -2));
        return bar;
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

        // the YouTube Data API key: masked like the token, only in this app's storage
        settings.addView(label("YouTube-Schlüssel (Abspielen in der App)", 14));
        LinearLayout yfield = new LinearLayout(this);
        yfield.setGravity(Gravity.CENTER_VERTICAL);
        ytField = new EditText(this);
        ytField.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD);
        ytField.setTransformationMethod(PasswordTransformationMethod.getInstance());
        ytField.setImeOptions(EditorInfo.IME_ACTION_DONE | EditorInfo.IME_FLAG_NO_PERSONALIZED_LEARNING
                | EditorInfo.IME_FLAG_NO_EXTRACT_UI);
        ytField.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO);
        ytField.setTextSize(TypedValue.COMPLEX_UNIT_SP, 18);
        ytField.setTextColor(TEXT);
        ytField.setHintTextColor(MUTED);
        ytField.setBackground(box(INPUT_BG, LINE, 10));
        ytField.setPadding(px(12), px(10), px(12), px(10));
        ytField.setMinHeight(px(48));
        ytField.setOnEditorActionListener((v, id, e) -> {
            if (id == EditorInfo.IME_ACTION_DONE) {
                saveYtKey();
                return true;
            }
            return false;
        });
        yfield.addView(ytField, new LinearLayout.LayoutParams(0, -2, 1));
        TextView ysave = button("Speichern", true);
        ysave.setOnClickListener(v -> saveYtKey());
        LinearLayout.LayoutParams ysp = new LinearLayout.LayoutParams(-2, -2);
        ysp.leftMargin = px(8);
        yfield.addView(ysave, ysp);
        settings.addView(yfield, new LinearLayout.LayoutParams(-1, -2));
        ytKeyState = hint("");
        settings.addView(ytKeyState);
        TextView yhow = hint("");
        SpannableStringBuilder yh = new SpannableStringBuilder("Einmalig: ");
        int ya = yh.length();
        yh.append("console.cloud.google.com");
        yh.setSpan(new URLSpan("https://console.cloud.google.com/apis/library/youtube.googleapis.com"), ya,
                yh.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
        yh.append(" → „YouTube Data API v3“ aktivieren → Anmeldedaten → API-Schlüssel erstellen → hier einfügen. "
                + "Bleibt nur auf diesem Gerät. Jedes Lied wird einmal gesucht und dann gemerkt (100 Suchen am Tag "
                + "kostenlos). Einschränken (empfohlen): API „YouTube Data API v3“, Android-App „" + getPackageName()
                + "“, SHA-1 " + certSha1(true) + ".");
        yhow.setText(yh);
        yhow.setLinkTextColor(LAMBDA);
        yhow.setMovementMethod(LinkMovementMethod.getInstance());
        yhow.setTextIsSelectable(false);
        settings.addView(yhow);
        ytCount = hint("");
        settings.addView(ytCount);
        ytDelete = button("YouTube-Schlüssel löschen", false);
        ytDelete.setOnClickListener(v -> confirm("YouTube-Schlüssel von diesem Gerät löschen? Schon gefundene Videos "
                + "bleiben gemerkt.", () -> {
            prefs.edit().remove(K_YT_KEY).apply();
            renderSettings();
            say("YouTube-Schlüssel gelöscht.", 0, null);
        }));
        LinearLayout.LayoutParams ydp = new LinearLayout.LayoutParams(-2, -2);
        ydp.topMargin = px(10);
        settings.addView(ytDelete, ydp);

        // "Meine Liste": where the Mac's liste-server.py answers in the WLAN (no secret, a private address only)
        settings.addView(label("Mac-Adresse (Meine Liste)", 14));
        LinearLayout mfield = new LinearLayout(this);
        mfield.setGravity(Gravity.CENTER_VERTICAL);
        macField = new EditText(this);
        macField.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_URI);
        macField.setImeOptions(EditorInfo.IME_ACTION_DONE | EditorInfo.IME_FLAG_NO_EXTRACT_UI);
        macField.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO);
        macField.setTextSize(TypedValue.COMPLEX_UNIT_SP, 18);
        macField.setTextColor(TEXT);
        macField.setHintTextColor(MUTED);
        macField.setHint(Liste.DEFAULT_MAC);
        macField.setBackground(box(INPUT_BG, LINE, 10));
        macField.setPadding(px(12), px(10), px(12), px(10));
        macField.setMinHeight(px(48));
        macField.setSingleLine(true);
        macField.setOnEditorActionListener((v, id, e) -> {
            if (id == EditorInfo.IME_ACTION_DONE) {
                saveMac();
                return true;
            }
            return false;
        });
        mfield.addView(macField, new LinearLayout.LayoutParams(0, -2, 1));
        TextView msave = button("Speichern", true);
        msave.setOnClickListener(v -> saveMac());
        LinearLayout.LayoutParams msp = new LinearLayout.LayoutParams(-2, -2);
        msp.leftMargin = px(8);
        mfield.addView(msave, msp);
        settings.addView(mfield, new LinearLayout.LayoutParams(-1, -2));
        macState = hint("");
        settings.addView(macState);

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
        String k = ytKey();
        ytKeyState.setTextColor(k.isEmpty() ? MUTED : PHI);
        ytKeyState.setText(k.isEmpty() ? "Noch kein Schlüssel – ohne ihn spielt nur ein über ⋯ eingefügter Link."
                : "Schlüssel ist gespeichert (" + k.length() + " Zeichen). Zum Ersetzen einfach einen neuen einfügen.");
        ytField.setHint(k.isEmpty() ? "hier einfügen" : "gespeichert");
        ytDelete.setVisibility(k.isEmpty() ? View.GONE : View.VISIBLE);
        int n = getSharedPreferences(PREFS_YT, MODE_PRIVATE).getAll().size();
        ytCount.setText("Gemerkte Videos: " + n);
        String mac = macBase();
        if (!macField.hasFocus()) macField.setText(mac);
        macState.setText("Die App holt „Meine Liste“ von " + mac.replace("http://", "") + " – dort muss auf dem Mac "
                + "liste-server.py laufen, Mac und Smartphone im selben WLAN. Die Liste bleibt auf dem Mac und "
                + "diesem Smartphone, nichts geht ins Internet.");
    }

    private void saveMac() {
        String v = macField.getText().toString().trim();
        String m = v.isEmpty() ? Liste.DEFAULT_MAC : Liste.normalizeMac(v);
        if (m == null) {
            say("Das ist keine Adresse im eigenen WLAN (z. B. 192.168.43.136 oder http://192.168.43.136:8770) – "
                    + "nicht gespeichert.", ALARM, null);
            return;
        }
        prefs.edit().putString(K_MAC, m).apply();
        macField.clearFocus();
        hideKeyboard();
        renderSettings();
        say("Mac-Adresse gespeichert: " + m.replace("http://", "") + ".", PHI, null);
        fetchListe(false);
    }

    private String ytKey() {
        String k = prefs.getString(K_YT_KEY, "");
        return k == null ? "" : k.trim();
    }

    private void saveYtKey() {
        String v = ytField.getText().toString().trim();
        ytField.setText("");
        if (v.isEmpty()) {
            renderSettings();
            return;
        }
        // Google API keys: "AIza" + 35 characters
        if (!v.matches("AIza[0-9A-Za-z_-]{35}")) {
            say("Das sieht nicht wie ein Google-API-Schlüssel aus (beginnt mit „AIza“, 39 Zeichen) – nicht gespeichert.",
                    ALARM, null);
            return;
        }
        if (!prefs.edit().putString(K_YT_KEY, v).commit()) {
            say("Speichern ging nicht (App-Speicher voll?).", ALARM, null);
            return;
        }
        renderSettings();
        hideKeyboard();
        say("YouTube-Schlüssel gespeichert. Jetzt spielt „▶ YouTube“ das Lied hier in der App.", PHI, null);
    }

    /**
     * SHA-1 of this APK's signing certificate: sent as X-Android-Cert (with X-Android-Package), so a key restricted
     * to this app works; with colons for the settings text. "" if Android does not tell.
     */
    @SuppressWarnings("deprecation")
    private String certSha1(boolean colons) {
        if (certSha1 == null) {
            certSha1 = "";
            try {
                PackageManager pm = getPackageManager();
                Signature[] sigs;
                if (Build.VERSION.SDK_INT >= 28) {
                    PackageInfo pi = pm.getPackageInfo(getPackageName(), PackageManager.GET_SIGNING_CERTIFICATES);
                    sigs = pi.signingInfo == null ? null : pi.signingInfo.getApkContentsSigners();
                } else {
                    sigs = pm.getPackageInfo(getPackageName(), PackageManager.GET_SIGNATURES).signatures;
                }
                if (sigs != null && sigs.length > 0) {
                    byte[] d = MessageDigest.getInstance("SHA-1").digest(sigs[0].toByteArray());
                    StringBuilder b = new StringBuilder();
                    for (byte x : d) b.append(String.format(Locale.ROOT, "%02X", x));
                    certSha1 = b.toString();
                }
            } catch (Exception e) {
                // no header then; an unrestricted key still works
            }
        }
        if (!colons) return certSha1;
        return certSha1.replaceAll("(..)(?!$)", "$1:");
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
            say("Mikrofon nicht erlaubt. Einstellungen → Apps → DocMusic → Berechtigungen → Mikrofon → Zulassen.", ALARM, null);
        }
    }

    private void start(String token) {
        hideKeyboard();
        stopPlayback();   // never play the last recording into the microphone
        if (yt != null && playing != null) yt.pause();   // nor the YouTube song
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
                hits.want(song);   // for the Mac's list, even if the screen goes before the result is shown
                saveHits();
            } catch (JSONException e) {
                ui(id, () -> say("Verlauf konnte nicht gespeichert werden.", ALARM, null));
            }
            ui(id, () -> {
                showResult(song);
                renderHistory();
                say("", 0, null);
                takeHit(song);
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
        keepScreen();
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
        if (yt != null && playing != null) yt.pause();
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
            TextView a = pill(Song.isYoutube(l) ? PLAY_LABEL : l[0], Song.isYoutube(l));
            wireLink(a, e, l);
            rLinks.addView(a);
        }
        result.setVisibility(View.VISIBLE);
        result.post(() -> scroll.smoothScrollTo(0, Math.max(0, result.getBottom() - scroll.getHeight() + px(16))));
    }

    private void renderHistory() {
        List<Song> h = Song.parseHistory(prefs.getString(K_HIST, ""));
        histList.removeAllViews();
        histRows.clear();
        for (int i = 0; i < h.size() && i < HISTORY_SHOWN; i++) {
            Song e = h.get(i);
            LinearLayout li = new LinearLayout(this);
            li.setOrientation(LinearLayout.VERTICAL);
            li.setPadding(0, px(12), 0, px(12));
            li.setTag(e);
            histRows.put(e.t, li);
            paintRow(li, same(e, playing));
            li.addView(text(Song.fmtStamp(e.t), 15, MUTED));
            SpannableStringBuilder s = new SpannableStringBuilder(e.title.isEmpty() ? "(ohne Titel)" : e.title);
            s.setSpan(new android.text.style.StyleSpan(Typeface.BOLD), 0, s.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
            if (!e.artist.isEmpty()) s.append(" – ").append(e.artist);
            TextView song = text("", 18, TEXT);
            song.setText(s);
            li.addView(song);
            Views.Flow hl = new Views.Flow(this, px(16), px(0));
            for (String[] l : e.links) {
                TextView a = text(Song.isYoutube(l) ? PLAY_LABEL : l[0], 16, LAMBDA);
                a.setPaintFlags(a.getPaintFlags() | android.graphics.Paint.UNDERLINE_TEXT_FLAG);
                a.setPadding(0, px(6), 0, px(6));
                a.setBackground(ripple(null));
                wireLink(a, e, l);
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
        histPlay.setVisibility(h.isEmpty() ? View.GONE : View.VISIBLE);
    }

    /** The name the YouTube link shows in the app: it plays here instead of opening YouTube. */
    private static final String PLAY_LABEL = "▶ YouTube";

    /** A link of an entry: YouTube plays the song in the player bar (and the history on from it), the rest opens. */
    private void wireLink(TextView a, Song e, String[] l) {
        if (Song.isYoutube(l)) a.setOnClickListener(v -> playFrom(e));
        else a.setOnClickListener(v -> open(l[1]));
    }

    private void open(String url) {
        if (!Song.safeUrl(url)) return;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
        } catch (ActivityNotFoundException e) {
            say("Kein Programm für diesen Link gefunden.", ALARM, url);
        }
    }

    // ---------- the YouTube player ----------

    private static boolean same(Song a, Song b) {
        return a != null && b != null && a.t == b.t && a.title.equals(b.title) && a.artist.equals(b.artist);
    }

    /** "Verlauf abspielen" (newest first) or "Shuffle" (all of it, random order). */
    private void playHistory(boolean shuffle) {
        List<Song> h = Song.parseHistory(prefs.getString(K_HIST, ""));
        if (h.isEmpty()) return;
        playQueue(shuffle ? Queue.shuffled(h, new Random()) : Queue.inOrder(h, 0), true);
    }

    /** "▶ YouTube" of a hit or a history row: this song now, then the history on from it. Again = pause/play. */
    private void playFrom(Song e) {
        if (same(e, playing) && playingVideo != null) {
            ytToggle();
            return;
        }
        List<Song> h = Song.parseHistory(prefs.getString(K_HIST, ""));
        int at = -1;
        for (int i = 0; i < h.size() && at < 0; i++) if (same(h.get(i), e)) at = i;
        List<Song> one = new java.util.ArrayList<>();
        one.add(e);
        playQueue(at >= 0 ? Queue.inOrder(h, at) : Queue.inOrder(one, 0), false);
    }

    private void playQueue(Queue q, boolean auto) {
        if (q.isEmpty()) return;
        queue = q;
        skips = 0;
        playSong(q.current(), auto);
    }

    /**
     * One song into the player: its remembered video at once, else one YouTube search (on the lookup thread).
     * {@code auto} = part of "Verlauf abspielen" / "Shuffle" / "weiter": a song without a playable video is skipped.
     */
    private void playSong(Song s, boolean auto) {
        stopHandOver();   // a song tapped here must not wait behind its searches
        final int gen = ++ytGen;
        this.auto = auto;
        main.removeCallbacks(startCheck);
        stopPlayback();   // "Letzte Aufnahme anhören" never plays over the song
        playing = s;
        playingVideo = null;
        ytState = -1;
        bar.setVisibility(View.VISIBLE);
        pTitle.setText(s.title.isEmpty() ? "(ohne Titel)" : s.title);
        pArtist.setText(s.artist);
        pArtist.setVisibility(s.artist.isEmpty() ? View.GONE : View.VISIBLE);
        pQueue.setText(queue != null && queue.size() > 1 ? queue.label() : "");
        pQueue.setVisibility(pQueue.getText().length() == 0 ? View.GONE : View.VISIBLE);
        pInfo.setText("");
        pSay("", 0);
        barMenu(false);
        paintToggle();
        markPlaying();
        ensurePlayer();
        yt.pause();   // the previous song stops at once, even while the next one is still searched
        keepScreen();

        long now = System.currentTimeMillis();
        VideoCache.Entry e = videos.get(s.artist, s.title);
        if (e != null && e.playable()) {
            startVideo(e);
            return;
        }
        if (e != null && e.freshNone(now)) {
            notPlayable("Auf YouTube nichts Abspielbares gefunden.", gen);
            return;
        }
        String key = ytKey();
        if (key.isEmpty()) {
            // without a key only known videos play: a running queue goes on to the next song that has one
            if (auto && skipToKnown()) return;
            pSay("Noch keine Video-Quelle: einmalig einen YouTube-Schlüssel in den Einstellungen (Zahnrad oben) "
                    + "einfügen – oder unter ⋯ einen YouTube-Link einfügen.", ALARM);
            barMenu(true);
            return;
        }
        pSay("Suche das Video auf YouTube …", 0);
        search(gen, s, key, false);
    }

    /** No YouTube key: the queue jumps to its next (shown) song whose video is already known; false if none. */
    private boolean skipToKnown() {
        if (queue == null) return false;
        for (int k = 1; queue.peek(k) != null; k++) {
            Song n = queue.peek(k);
            VideoCache.Entry e = videos.get(n.artist, n.title);
            if (hiddenNow(n) || e == null || !e.playable()) continue;
            for (int i = 0; i < k; i++) queue.advance();
            playSong(n, true);
            return true;
        }
        return false;
    }

    /** Looks the song up on the lookup thread; the answer only counts while the song is still the one wanted. */
    private void search(int gen, Song s, String key, boolean again) {
        final String pkg = getPackageName(), cert = certSha1(false);
        lookups.execute(() -> {
            if (gen != ytGen) return;   // already moved on: spend no search on it
            VideoCache.Entry r;
            try {
                r = lookup(s, key, pkg, cert, again);
            } catch (YouTube.Fail f) {
                main.post(() -> {
                    if (gen != ytGen) return;
                    pInfo.setText(f.detail);
                    pSay(f.getMessage(), ALARM);
                    barMenu(true);
                });
                return;
            }
            main.post(() -> {
                if (gen != ytGen) return;
                if (r.playable()) startVideo(r);
                else notPlayable(again ? "Kein weiterer Treffer auf YouTube." : "Auf YouTube nichts Abspielbares gefunden.", gen);
            });
        });
    }

    /**
     * Lookup thread: the remembered video, or one search whose best hit is remembered for good. {@code again} = the
     * known hits were all wrong: search once more, without them.
     */
    private VideoCache.Entry lookup(Song s, String key, String pkg, String cert, boolean again) throws YouTube.Fail {
        VideoCache.Entry old = videos.get(s.artist, s.title);
        if (!again && old != null && (old.playable() || old.freshNone(System.currentTimeMillis()))) return old;
        YouTube.Request r = new YouTube.Request();
        ytRequest = r;
        try {
            List<YouTube.Hit> hits = r.search(s.artist, s.title, key, pkg, cert);
            VideoCache.Entry e = VideoCache.fromHits(hits, old == null ? null : old.bad, System.currentTimeMillis());
            videos.put(s.artist, s.title, e);
            return e;
        } finally {
            ytRequest = null;
        }
    }

    /** The next song of the queue is looked up while this one plays, so "weiter" starts at once. */
    private void prefetch() {
        int k = nextShown(1);
        Song n = k == 0 ? null : queue.peek(k);
        String key = ytKey();
        if (n == null || key.isEmpty()) return;
        VideoCache.Entry c = videos.get(n.artist, n.title);
        if (c != null && (c.playable() || c.freshNone(System.currentTimeMillis()))) return;
        final int gen = ytGen;
        final String pkg = getPackageName(), cert = certSha1(false);
        lookups.execute(() -> {
            if (gen != ytGen) return;
            try {
                lookup(n, key, pkg, cert, false);
            } catch (YouTube.Fail ignored) {
                // it shows when that song is reached
            }
        });
    }

    private void startVideo(VideoCache.Entry e) {
        playingVideo = e;
        pInfo.setText("Video: " + (e.info.isEmpty() ? YouTube.watchUrl(e.id) : e.info)
                + (e.manual ? " (von dir eingefügt)" : ""));
        pSay("", 0);
        ensurePlayer();
        // off the screen (a search that finished late, a skipped song) it is only cued and waits for ▶
        yt.load(e.id, visible);
        main.removeCallbacks(startCheck);
        if (visible) main.postDelayed(startCheck, 8000);
        prefetch();
    }

    /** No playable video for this song: in a running queue on to the next one (at most 3 in a row), else ask. */
    private void notPlayable(String why, int gen) {
        playingVideo = null;
        if (auto && queue != null && nextShown(1) > 0 && skips < 3) {
            skips++;
            pSay(why + " Weiter mit dem nächsten Lied …", ALARM);
            main.postDelayed(() -> {
                if (gen == ytGen) ytNext(true);
            }, 2500);
        } else {
            pSay(why + " Unter ⋯ einen YouTube-Link einfügen?", ALARM);
            barMenu(true);
        }
    }

    private void ensurePlayer() {
        if (yt != null) return;
        yt = new Player(this, this);
        videoBox.addView(yt.web, new FrameLayout.LayoutParams(-1, -1));
    }

    private void ytToggle() {
        if (yt == null || playingVideo == null) return;
        if (ytState == ST_PLAYING || ytState == ST_BUFFERING) {
            yt.pause();
        } else {
            stopPlayback();
            yt.play();
        }
    }

    /**
     * "weiter" or the end of a song: the next song of the queue (a list song Doc hid meanwhile is skipped); at its end
     * the player stays on the last one.
     */
    private void ytNext(boolean byItself) {
        if (queue == null) return;
        int k = nextShown(1);
        if (k == 0) {
            pSay(queue.endText(), 0);
            return;
        }
        Song n = null;
        for (int i = 0; i < k; i++) n = queue.advance();
        if (!byItself) skips = 0;
        playSong(n, true);
    }

    /** "nächster Treffer": the playing video is the wrong one - the next stored hit, else one more search. */
    private void ytOtherHit() {
        if (playing == null) return;
        long now = System.currentTimeMillis();
        VideoCache.Entry e = playingVideo != null ? playingVideo : videos.get(playing.artist, playing.title);
        if (e == null) e = new VideoCache.Entry("", "", null, null, false, now);
        VideoCache.Entry n = VideoCache.next(e, now);
        videos.put(playing.artist, playing.title, n);
        barMenu(false);
        if (n.playable()) {
            pSay("Nächster Treffer …", 0);
            startVideo(n);
            return;
        }
        String key = ytKey();
        if (key.isEmpty()) {
            playingVideo = null;
            pSay("Kein weiterer Treffer gespeichert – unter ⋯ den richtigen YouTube-Link einfügen.", ALARM);
            return;
        }
        playingVideo = null;
        auto = false;   // asked for this song: nothing found means ask, not skip
        if (yt != null) yt.pause();
        pSay("Suche weitere Treffer auf YouTube …", 0);
        search(++ytGen, playing, key, true);
    }

    private void ytClose() {
        ytGen++;
        main.removeCallbacks(startCheck);
        if (yt != null) yt.stop();
        playing = null;
        playingVideo = null;
        queue = null;
        ytState = -1;
        barMenu(false);
        hideKeyboard();
        bar.setVisibility(View.GONE);
        markPlaying();
        keepScreen();
    }

    private void showPaste(boolean show) {
        pasteRow.setVisibility(show ? View.VISIBLE : View.GONE);
        if (show) {
            pasteField.setText("");
            pasteField.requestFocus();
            InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
            if (imm != null) imm.showSoftInput(pasteField, 0);
        }
    }

    /** A pasted link or id becomes this song's video for good (a search never replaces it). */
    private void usePasted() {
        if (playing == null) return;
        String id = YouTube.videoId(pasteField.getText().toString());
        if (id == null) {
            pSay("Das ist kein YouTube-Link (und keine Video-ID).", ALARM);
            return;
        }
        VideoCache.Entry e = VideoCache.manual(id, System.currentTimeMillis());
        videos.put(playing.artist, playing.title, e);
        if (pasteField.getWindowToken() != null) {
            InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
            if (imm != null) imm.hideSoftInputFromWindow(pasteField.getWindowToken(), 0);
        }
        barMenu(false);
        ytGen++;   // a search still running for this song must not replace it
        stopPlayback();
        startVideo(e);
    }

    /**
     * "Im Hintergrund hören": the song goes to YouTube Music (else the YouTube app, else whatever opens the link) -
     * the video playing here, or YouTube's own search when there is none yet. YouTube's apps may play on with the
     * screen off or another app in front (YouTube Premium); DocMusic's own player must not (YouTube.handover), so
     * it pauses here and the other app takes over.
     */
    private void listenOutside() {
        if (playing == null) return;
        String id = playingVideo != null && playingVideo.playable() ? playingVideo.id : null;
        if (yt != null) yt.pause();
        for (String[] t : YouTube.handover(id, playing.artist, playing.title)) {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(t[1]));
            if (t[0] != null) i.setPackage(t[0]);
            try {
                handedOver = true;
                startActivity(i);
            } catch (ActivityNotFoundException e) {
                handedOver = false;
                continue;
            }
            String where = YouTube.PKG_MUSIC.equals(t[0]) ? "YouTube Music" : YouTube.PKG_YOUTUBE.equals(t[0])
                    ? "der YouTube-App" : "YouTube";
            barMenu(false);
            pSay("An " + where + " übergeben – dort läuft es auch im Hintergrund weiter (mit YouTube Premium).", PHI);
            return;
        }
        pSay("Weder YouTube Music noch YouTube gefunden.", ALARM);
    }

    private void barMenu(boolean open) {
        barMenu.setVisibility(open ? View.VISIBLE : View.GONE);
        pMore.setTextColor(open ? LAMBDA : TEXT);
        pMore.setBackground(ripple(box(BG, open ? LAMBDA : LINE, 10)));
        boolean has = playingVideo != null && playingVideo.playable();
        pOpen.setVisibility(has ? View.VISIBLE : View.GONE);
        pInfo.setVisibility(pInfo.getText().length() == 0 ? View.GONE : View.VISIBLE);
        if (!open) showPaste(false);
    }

    @Override
    public void onPlayerReady() {
        // a pending video is loaded by Player itself
    }

    @Override
    public void onPlayerState(int st) {
        boolean was = ytState == ST_PLAYING || ytState == ST_BUFFERING;
        ytState = st;
        paintToggle();
        keepScreen();
        if (was != (st == ST_PLAYING || st == ST_BUFFERING)) rows.notifyDataSetChanged();
        if (st == ST_PLAYING) {
            skips = 0;
            main.removeCallbacks(startCheck);
            if (pState.getCurrentTextColor() == ALARM && pState.getText().toString().startsWith("Startet nicht")) {
                pSay("", 0);
            }
        }
        if (st == ST_ENDED && playing != null && playingVideo != null) ytNext(true);
    }

    /**
     * 100 = video gone, 101/150 = its owner forbids embedding, 2/5 = bad id / player trouble: the next stored hit
     * (never for a pasted video). 152/153 = YouTube refuses the player itself (missing app identity).
     */
    @Override
    public void onPlayerError(int code) {
        VideoCache.Entry e = playingVideo;
        if (playing == null || e == null) return;
        main.removeCallbacks(startCheck);
        if (code == 152 || code == 153) {
            pSay("YouTube lehnt den Player ab (Fehler " + code + ": Player-Konfiguration).", ALARM);
            return;
        }
        if (!e.manual && (code == 2 || code == 5 || code == 100 || code == 101 || code == 150)) {
            VideoCache.Entry n = VideoCache.next(e, System.currentTimeMillis());
            videos.put(playing.artist, playing.title, n);
            if (n.playable()) {
                pSay("Dieses Video darf hier nicht laufen – nehme den nächsten Treffer …", 0);
                startVideo(n);
                return;
            }
            notPlayable("Dieses Lied lässt sich hier nicht abspielen (YouTube-Fehler " + code + ").", ytGen);
            return;
        }
        pSay("Dieses Video lässt sich hier nicht abspielen (YouTube-Fehler " + code + ").", ALARM);
        barMenu(true);
    }

    @Override
    public void onPlayerApiFailed() {
        pSay("Der YouTube-Player lädt nicht – Internet weg? Nochmal auf „▶ YouTube“ tippen.", ALARM);
        main.removeCallbacks(startCheck);
        playingVideo = null;
        if (yt != null) {
            videoBox.removeView(yt.web);
            yt.destroy();
            yt = null;   // the next song builds a new player
        }
        paintToggle();
    }

    private void pSay(String text, int color) {
        pState.setText(text == null ? "" : text);
        pState.setTextColor(color == 0 ? TEXT : color);
        pState.setVisibility(text == null || text.isEmpty() ? View.GONE : View.VISIBLE);
    }

    private void paintToggle() {
        boolean on = ytState == ST_PLAYING || ytState == ST_BUFFERING;
        pToggle.setText(on ? "❚❚" : "▶");
        pToggle.setContentDescription(on ? "Pause" : "Abspielen");
    }

    /** the playing row: gold left edge + a faint wash (the Mac list's .song.playing), the others their hairline */
    private void markPlaying() {
        for (View row : histRows.values()) paintRow(row, same((Song) row.getTag(), playing));
        rows.notifyDataSetChanged();   // "Meine Liste": the gold edge and ▶ / ❚❚ of the playing row
    }

    private void paintRow(View row, boolean on) {
        if (!on) {
            row.setBackground(topRule());
            row.setPadding(0, px(12), 0, px(12));
            return;
        }
        GradientDrawable wash = new GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT,
                new int[]{0x1FF5C242, 0x0DF5C242, 0x00F5C242});
        android.graphics.drawable.LayerDrawable d = new android.graphics.drawable.LayerDrawable(
                new Drawable[]{wash, lineDrawable(LAMBDA), lineDrawable(ROW_LINE)});
        d.setLayerGravity(1, Gravity.START | Gravity.FILL_VERTICAL);
        d.setLayerWidth(1, px(4));
        d.setLayerGravity(2, Gravity.TOP | Gravity.FILL_HORIZONTAL);
        d.setLayerHeight(2, Math.max(1, px(1)));
        row.setBackground(d);
        row.setPadding(px(12), px(12), 0, px(12));
    }

    /** The screen stays on while recording and while a song plays (off the screen YouTube would have to pause). */
    private void keepScreen() {
        boolean on = !phase.equals("idle") || (playing != null && (ytState == ST_PLAYING || ytState == ST_BUFFERING));
        if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    }

    private TextView barButton(String s, String desc, boolean primary) {
        TextView b = text(s, 19, primary ? ON_ORANGE : TEXT);
        b.setGravity(Gravity.CENTER);
        b.setIncludeFontPadding(false);
        b.setContentDescription(desc);
        b.setClickable(true);
        b.setFocusable(true);
        b.setBackground(ripple(primary ? box(LAMBDA, 0, 10) : box(BG, LINE, 10)));
        return b;
    }

    private static GradientDrawable lineDrawable(int color) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(color);
        return g;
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
