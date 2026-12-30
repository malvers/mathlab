package de.docalvers.docfit;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.bluetooth.BluetoothAdapter;
import android.content.ActivityNotFoundException;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.ColorStateList;
import android.content.res.Configuration;
import android.content.pm.ActivityInfo;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.Paint;
import android.graphics.Rect;
import android.graphics.Typeface;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.media.AudioManager;
import android.media.ToneGenerator;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.Settings;
import android.text.InputFilter;
import android.app.DatePickerDialog;
import android.app.TimePickerDialog;
import android.text.InputType;
import android.text.SpannableString;
import android.text.Spanned;
import android.text.TextUtils;
import android.text.style.ForegroundColorSpan;
import android.text.method.DigitsKeyListener;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.TouchDelegate;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.ItemTouchHelper;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import org.vosk.LibVosk;
import org.vosk.LogLevel;
import org.vosk.Model;
import org.vosk.android.StorageService;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;
import java.util.TimeZone;
import java.util.function.IntConsumer;

/**
 * DocFit - a stopwatch for the morning workout that listens (Doc, 16.11.2026: "wenn ich sage DocFit ... soll das Ding
 * ... eine Stoppuhr starten. Und wenn ich sage Stopp, soll der die Stoppuhr stoppen. ... die Zeit soll dann in eine Liste
 * eingetragen werden mit Datum und Uhrzeit"), and the Vitafit body-fat scale (Doc, 19.11.2026: "ja, bau das in DocFit
 * ein").
 *
 * Three tabs under the title - Stoppuhr, Waage, Blutdruck - and the fasting view behind the gear:
 * - "Stoppuhr": the command to say next ("DocFit Start", while running "DocFit Stopp" - Doc, 20.11.2026: "‚bereit'
 *   und ‚gestoppt' bitte weg, nimmt Platz weg") with a line saying whether the phone is listening, the big stopwatch
 *   (green while ready), Start, Stopp and Reset as three equal buttons (Reset clears the stopped time), and the list
 *   of times - newest first, swipe a row away to delete it (with "Rückgängig"; deleting the time on the display clears
 *   the display too, LastRun). While DocFit is open the screen stays on. The microphone listens (KeywordListener) for
 *   "DocFit Start" / "DocFit Stopp" only while this tab is shown - on "Waage" and in the background voice control is
 *   off (Doc, 19.11.2026: the stopwatch started while he was on the scale tab); a running stopwatch keeps its start.
 *   Start and stop confirm with a short buzz and a beep. On top of the tab, under the tab bar, the exercise the time
 *   is for (Doc, 20.11.2026: two "Rubriken", "Planks" and "Two Balls"): one of two chips, the last choice remembered
 *   ("kind"); a stopped time takes the chip chosen at that moment (it may still be switched while the clock runs).
 *   One list per exercise (Doc, 26.11.2026: "eine Liste für Planks, eine für Balls, eine für Dumbbells, eine für
 *   Legs"): the list below shows only the chosen chip's times or sets, its head names it ("ZEITEN · PLANKS").
 *   Voice control is the same for all timed exercises.
 *   Counted exercises (Doc, 26.11.2026: "Bei Dumbbells und Legs müssen wir Repeats zählen. Nicht die Zeit." - "Klar
 *   brauchen wir auch das Gewicht."; "Dumbbells" is "Bells" since the evening): with Bells or Legs chosen the
 *   stopwatch gives way to the repetitions (big, with – and +, a tap types them) and the weight (– / + in 0.5 kg, a
 *   tap types it; for dumbbells ONE dumbbell, 0 = without), "Eintragen" under the weight row stores the set with the
 *   time of now; Bells shows its moves (Curls, Lateral Raises) as a second chip row. No voice control for a set. A
 *   running clock is never left for them.
 * - "Waage": while it is open the phone looks for the scale (ScaleLink). A state line says what happens ("Stell dich
 *   auf die Waage …", connecting, measuring, done), the last weigh-in stands big with fat, water, muscle and BMI
 *   (BodyComposition, from the profile Doc enters under "Profil"), waist and hip typed in by hand with their ratios
 *   (Girths), a fitness score 1-10 with what the values mean (FitnessScore, ScoreBar), and the list of weigh-ins
 *   below, swipe to delete; a tap shows that weigh-in in the card (again, or on the newest: back to the newest), a long
 *   press enters waist and hip (Doc, 23.11.2026). Scrolling the list up pushes the big card away until a compact
 *   bar is left (CollapsingHeader: date and weight, fat, fitness - or the state of a running weigh-in).
 *   Two people use the scale (Doc, 20.11.2026): Doc and a second person, each with her own profile, list, tiles and
 *   girths (Profile / Weighings slot "" and "2"; her name only in the phone's preferences). A result goes to the one
 *   whose newest weight is within 5 kg (the nearer of both; Weighings.whose), near neither DocFit asks "Doc oder …?"
 *   with "Keiner" to drop it. A switch on top of the tab shows the other person; DocFit opens on Doc, and the view
 *   follows a result to its person. "Zu …" in a weigh-in's waist and hip dialog moves it to the other person, if the
 *   guess was wrong (until 23.11.2026 the long press did).
 *   Under the gear, "Personen": each one on or off ("profileOn" / "profile2On"); off = out of the switch and of the
 *   assignment, her data stays. With one on there is no switch and every result is hers - still asked when it is
 *   more than 5 kg from her newest ("Ist das …?"). At least one stays on.
 * - "Blutdruck" (Doc, 20.11.2026, where "Fasten" was): readings typed in by hand (Doc, 21.11.2026 - replacing the
 *   rule of 19.11. "no typing", for when the Omron does not send or in Spain without it): systolic, diastolic, pulse,
 *   date and time (now, changeable), a note; per person like the scale (the same switch). The list colours each
 *   reading by its ESH category and says where it came from ("Hand" or "Omron"). The Omron M400 Intelli IT (Doc,
 *   24.11.2026): "Omron koppeln" once (its Bluetooth key held until "P" blinks), then while this tab is open its
 *   readings come in by themselves over the open Bluetooth blood pressure standard (BpLink, Bpm): user 1 to Doc, user
 *   2 to the second person, nothing from before the day of the first pairing, the monitor's clock set each time.
 *   Swipe or long press deletes, with "Rückgängig" (Pressures).
 * - "Blutzucker" (Doc, 21.11.2026, the drop): readings typed in by hand - one number, its unit found by itself (below 35
 *   mmol/L, else mg/dL, a chip to override), date and time, when it was measured (nüchtern / vor dem Essen / nach dem
 *   Essen (2 h) / sonstige), a note; always shown in both units (his meter says mmol/L, he thinks in mg/dL). Fasting and
 *   two hours after a meal are coloured by their limits. Per person like the scale; long press deletes (Glucoses).
 * - "Verlauf" (Doc, 26.11.2026): the course of the running values - Gewicht, Körperfett, Muskel, Bauch, Blutdruck
 *   (Sys/Dia), Puls, Blutzucker nüchtern, for Doc the steps per day (with the mean of the seven days before and the
 *   goal line) and the stopwatch times per exercise - over 4 weeks, 3 months, 1 year or everything, per person
 *   (Trends, HistoryChart).
 * - "Schritte" (Doc, 30.11.2026, the footprints next to the stopwatch: "eine extra Rubrik oben ... für
 *   Schrittzähler. Dass wir die sozusagen pro Tag sammeln"): today's steps big, counting along live (LiveSteps), goal
 *   and the mean of the seven days before, a card asking for a missing permission,
 *   and one row per day - Health Connect's sum per calendar day, kept on the phone (StepDays) and synced as one
 *   docfit_steps row per day, so the web shows them too (Doc, 04.12.2026). In the stopwatch's ZEITEN a tap selects
 *   a time; the exercise chips then move it to another exercise, with "Rückgängig" (Doc, 26.11.2026).
 * - Fastenmodus (Doc, 21.11.2026): in the fasting view "Fasten starten" (planned 5 / 7 days / own, start now or
 *   earlier), a running fast shows a slim banner on top ("Fasten · Tag 3 von 5 · 62 h", "Beenden"). A fast is a time
 *   range (Fasts): every measurement in it belongs to it by its time, also after start or end are changed. It stands
 *   as a card next to the workbook's fasts on the fasting page, built from the live measurements (FastLive, through
 *   DocFitApp.liveFasts()). While it runs: a red / orange hint card when the newest systolic value or glucose is low
 *   (a hint, not a diagnosis), and a morning reminder "Wiegen + Blutzucker nüchtern" (FastReminder, set under the gear).
 * - "Fasten" (Doc, 19.11.2026: "DocFit ... eine extra Rubrik ... Fasting", 20.11.: "schreibt bitte Fasten, wir haben es
 *   ja nun mal Deutsch"): Doc's fasts from his workbook, a chart
 *   grid per fast like his Excel dashboard and all fasts on top of each other from day 1 - the page web/fasting/
 *   (Chart.js, offline) shown in a WebView from the APK's assets; its data file is private and never in git. Since
 *   20.11.2026 no longer a tab but the first entry of the settings (Doc: into the menu under the gear, at the very
 *   top); while it is shown neither tab is lit, a tap on one of them or Back (at the page's start) leaves it again.
 * No title row (since 21.11.2026): the small gear at the right end of the tab row opens the settings: "Fasten", the
 * colour scheme as in Doc's other apps - Blau, Grau, Hell (Palette) - "Personen" and "Messmethode", where the scale's
 * values come from. All pages share one page margin (PAGE_SIDE).
 * Everything is kept on the phone (Entries, Weighings, Profile in the app's preferences); once Doc has logged in under
 * Einstellungen › Sync it also goes to his private online storage (Sync, docfit_* tables, only his account).
 */
public class MainActivity extends Activity implements KeywordListener.Callback, ScaleLink.Callback, BpLink.Callback {
    // the colours of the chosen scheme (Palette: Blau / Grau / Hell), set in onCreate before the screen is built;
    // LAMBDA = lambda as text (Hell: the svp blue), the fills take theirs from pal
    private Palette pal;
    private int LAMBDA, UPSILON, PHI, TEXT, MUTED, CARD, BG;
    private static final int ASK_MIC = 1, ASK_BT = 2, ASK_STEPS = 3, ASK_ACTIVITY = 4;
    // the paired Omron's address and the first day whose readings count (only on this phone, never synced)
    private static final String OMRON_ADDRESS = "omronAddress", OMRON_SINCE = "omronSince", OMRON_KEY = "omronKey",
            OMRON_CLOCK = "omronClockSet", OMRON_CLOCK_OFFSET = "omronClockOffset", OMRON_CLOCK_NEEDED = "omronClockNeeded";
    // the Omron's clock is set rarely (BpLink: a clock transmission makes the monitor keep that connection's readings
    // for the next one): when a reading had no time (batteries out), when summer/winter time changed since, or after
    // 30 days (drift)
    private static final long OMRON_CLOCK_EVERY_MS = 30L * 24 * 3_600_000L;
    // TAB_FAST is the fasting view, opened from the settings (no tab of its own since 20.11.2026)
    private static final int TAB_WATCH = 0, TAB_SCALE = 1, TAB_FAST = 2, TAB_BP = 3, TAB_GLU = 4, TAB_HIST = 5,
            TAB_STEPS = 6;
    private static final String FASTING_PAGE = "file:///android_asset/fasting/index.html";
    private static final long DEBOUNCE_MS = 1500;   // one word must not start and at once stop again
    private static final long UNDO_MS = 5000;
    // the page margin left and right, the same on every tab (Doc, 20.11.2026: "Links und rechts geht das breiter")
    private static final int PAGE_SIDE = 12;
    // the height of a tab and of a person chip (Doc, 21.11.2026: the tabs "genau so flach" as Doc | …), in dp
    private static final int TAB_HEIGHT = 36;
    // one height, font size and corner for the person switch and the buttons under it ("+ Messung eintragen", "Omron
    // koppeln") - Doc, 09.12.2026: "Und die Buttons bitte gleiche Höhe machen lassen" (the orange button stood 52 dp
    // under 36 dp chips). As flat as the tabs, which are as flat as the person chips (Doc, 21.11.2026), so tabs, people
    // and buttons are one row height; change it here and all of them follow.
    private static final int BUTTON_HEIGHT = TAB_HEIGHT;
    private static final float BUTTON_SP = 15, BUTTON_RADIUS = 10;

    private final Handler ui = new Handler(Looper.getMainLooper());
    private SharedPreferences prefs;
    private Entries entries;
    private Typeface orbitron;
    private TextView state, ear, empty, undoText;
    private DigitsView timer;
    private Button startBtn, stopBtn, resetBtn;
    private View undoBar, watchPage, scalePage, bpPage, gluPage, histPage;
    // the "Verlauf" tab (Doc, 26.11.2026): its cards, the stretch of time (Trends.RANGE_WORDS) and the person switch
    private LinearLayout histCards;
    private final TextView[] histRangeChips = new TextView[Trends.RANGE_WORDS.length];
    private final TextView[] histPersonChips = new TextView[SLOTS.length];
    private View histPersonRow;
    private int histRange;
    private RecyclerView list;
    private WatchAdapter adapter;
    private Model model;
    private KeywordListener listener;
    private String earProblem;
    private boolean resumed, askedMic, askedBt, asking;
    // today's steps (Steps, Health Connect): read on start and resume; while the "Schritte" tab is on screen they count
    // along with the phone's step sensors and Health Connect is read again once a minute (LiveSteps) - nothing of it in
    // the background; the sums per day go to the private storage with the other data (StepDays, Sync). No step
    // tile on the stopwatch tab any more (Doc, 02.12.2026: "die Schrittzähler bei der Stoppuhr rausnimmt. Wir haben
    // ja jetzt dafür eine eigene Rubrik.")
    private final LiveSteps stepsLive = new LiveSteps(ZoneId.systemDefault());
    private static final long STEPS_REREAD_MS = 60_000, STEPS_REREAD_MIN_MS = 10_000;
    private SensorManager sensors;
    private boolean stepsLiveOn, stepSensorsOn;
    private long stepsReadAt;
    // the "Schritte" tab (Doc, 30.11.2026: "eine extra Rubrik oben ... für Schrittzähler"): today big (LiveSteps),
    // the request for a missing permission, and the list of days (StepDays, kept on the phone)
    private View stepsPage, stepsAsk;
    private View stepsMeanRow;
    private DigitsView stepsMean;
    private TextView stepsMeanDays;   // "· 41 Tage": how many days the mean is over
    private TextView stepsAskTitle, stepsAskText, stepsLine, stepsKm, stepsKcal, stepsDaysEmpty;
    private Button stepsAskBtn;
    private DigitsView stepsBig;
    private StepsAdapter stepsAdapter;
    private StepDays stepDays = new StepDays();
    private final List<StepDays.Day> stepRows = new ArrayList<>();
    // the number shown for today (-1 before Health Connect's first answer), a failed read's reason, a read of the days
    // under way
    private long stepsShown = -1;
    private String stepsProblem;
    private boolean stepDaysReading;
    // the small fireworks from 10,000 steps on (Doc, 01.12.2026: "Bei 10.000 soll es dann noch kleine
    // Mini-Feuerwerke geben"): one view over all pages, gone while nothing plays; StepFireworks says when (once a day)
    private FireworksView fireworks;
    private StepFireworks stepParty = new StepFireworks(Steps.FIREWORKS, null);
    private FrameLayout pagesBox;
    private View fireworksWaiting;   // the target waiting for its layout before the fireworks play (null = none)
    private long runStart;          // wall clock of the start, 0 = not running
    private LastRun last = LastRun.NONE;   // the last stopped run, shown until the next start or a reset
    private long lastChange;
    private ToneGenerator tone;

    // the scale: both people's lists and profiles (0 = Doc, 1 = the second person), and the one shown - weighings and
    // profile always point at the shown person's, so the whole tab draws whoever is chosen
    private static final String[] SLOTS = {"", "2"};
    private final Weighings[] lists = new Weighings[2];
    /** the names of Doc's scales by their Bluetooth address (Doc, 17.12.2026: Dresden and Altea), on this phone only */
    private Scales scales;
    /** the open "Welche Waage ist das?", so a second result from the same scale does not ask twice */
    private AlertDialog scaleNameDialog;
    private final Profile[] profiles = new Profile[2];
    private final String[] names = new String[2];
    private final TextView[] personChips = new TextView[2];
    private TextView listTitle;
    // blood pressure: both people's readings, the shown person's, and the tab's own person switch
    private final Pressures[] bpLists = new Pressures[SLOTS.length];
    private Pressures pressures;
    private RecyclerView bpList;
    private BpAdapter bpAdapter;
    private TextView bpEmpty, bpTitle;
    // the Omron M400 Intelli IT over Bluetooth (BpLink): its state line, "Omron koppeln", what the last transfer brought
    private BpLink bp;
    private TextView bpState;
    private Button bpPair;
    private String bpDoneText;
    private int bpNew, bpNewOther, bpSkipped, bpNoTime;
    private boolean bpJustPaired, pendingPair, bpClockNow;
    private BpLink.Status bpLast = BpLink.Status.IDLE;
    private final TextView[] bpPersonChips = new TextView[SLOTS.length];
    private View bpPersonRow;
    // blood glucose: both people's readings, the shown person's, and the tab's own person switch
    private final Glucoses[] gluLists = new Glucoses[SLOTS.length];
    private Glucoses glucoses;
    private RecyclerView gluList;
    private GluAdapter gluAdapter;
    private TextView gluEmpty, gluTitle;
    private final TextView[] gluPersonChips = new TextView[SLOTS.length];
    private View gluPersonRow;
    // the fasting mode: both people's fasts and the shown person's, the banner on top with its hint card, the head of
    // the fasting view above the page, and the page's live data (DocFitApp.liveFasts, built on the main thread)
    private final Fasts[] fastLists = new Fasts[SLOTS.length];
    private Fasts fasts;
    private LinearLayout fastBanner, fastHead;
    private TextView fastBannerText, fastWarn;
    private FrameLayout fastWebBox;
    private volatile String liveFastsJson = "{\"fasts\":[],\"days\":{}}";
    private static final int REQ_NOTIFY = 41;
    private final Runnable fastTick = new Runnable() {
        @Override
        public void run() {
            refreshFast();
            ui.postDelayed(this, 60_000);
        }
    };
    // who is switched on in the settings ("Personen"); off = not in the switch, not assigned, data kept
    private final boolean[] on = new boolean[SLOTS.length];
    private View personRow;
    private int person;
    private Weighings weighings;
    /** the weigh-in the scale card shows, by its moment (Weighings.shownIndex); 0 = the newest */
    private long pickedWeighing;
    private Profile profile;
    private ScaleLink scale;
    // the private Supabase tables, so the web page /docfit/ shows the same (Sync, SyncPanel; offline first)
    private Sync sync;
    // member mode (Sync.memberPerson, 20261209_docfit_member.sql): the mode the screen shows (-1 = Doc's own phone),
    // and the "+ Messung eintragen" buttons that step aside while another person's values are shown there
    private int shownMode = -1;
    private Button bpAdd, gluAdd;
    private int tab;
    private String doneText;
    // a result near neither person waits for the answer to "Doc oder …?" (pendingWeigh); one answered "Keiner" is
    // remembered, so the scale's repeats of it (the resistance comes a moment later) are not stored either
    private Weighings.Weighing pendingWeigh, rejectedWeigh;
    // whether pendingWeigh is the end of its weigh-in (ScaleLink.Callback: last) or only the weight, saved at once
    private boolean pendingLast;
    // the moment of the weigh-in whose weight was saved at once and whose end is still to come (0 = none): its end
    // says "Fertig – gespeichert", not "Körperfett ergänzt" (Doc, 29.12.2026: the resistance comes after the weight)
    private long savedEarly;
    private AlertDialog askDialog;
    private ImageView tabWatch, tabSteps, tabScale, tabBp, tabGlu, tabHist;
    private TextView scaleState, resWhen, resNote, scaleEmpty;
    // the tab the fasting view was opened from - Back at the page's start returns there
    private int backTab = TAB_WATCH;
    // the exercise a stopped time is filed under (Entries.KINDS) and its chips on the stopwatch tab
    private String kind;
    private final TextView[] kindChips = new TextView[Entries.KINDS.length];
    // one list per exercise (Doc, 26.11.2026): the positions in entries of the chosen exercise's rows, and the head
    // above them that names it
    private List<Integer> shownRows = new ArrayList<>();
    private TextView listHead;
    // a time selected in ZEITEN (its start, 0 = none) and the line under the chips that says so
    private long pickedRun;
    private TextView pickHint;
    // a short note in the pickHint line ("Erst die Uhr stoppen"), gone after a moment
    private String hintNote;
    private final Runnable endNote = () -> {
        hintNote = null;
        paintKinds();
    };
    // counted exercises (Doc, 26.11.2026): the move chips under the exercise chips (built for the exercise in
    // moveRowKind), the next set's repetitions and weight with their – / +, and "Eintragen" under the weight row;
    // the stopwatch's Start / Stopp / Reset row steps aside meanwhile
    private LinearLayout moveRow;
    private String moveRowKind;
    private TextView[] moveChips = new TextView[0];
    private View countBox, watchButtons;
    private DigitsView repsView, kgView;
    private TextView kgLabel;
    private Button enterBtn;
    private int reps;
    private double kg;
    private boolean shownCounting;
    private DigitsView resWeight;
    // the tiles under the weight: value, range bar and reference line (Ranges)
    private Tile tFat, tWater, tMuscle, tBmi, tWaist, tWhtr, tHip, tWhr;
    // the big card gives way to the list; collapsed, the compact bar shows the newest weigh-in or a running one
    private CollapsingHeader scaleHead;
    private View compactPills;
    private TextView compactWhen, compactState;
    private DigitsView compactWeight, compactFat, compactFit;
    private boolean scaleWasBusy;
    private RecyclerView scaleList;
    private ScaleAdapter scaleAdapter;
    private View fitBox, fitHead;
    private DigitsView fitNumber;
    private TextView fitWord, fitText, fitNote;
    private ScoreBar fitBar;

    // the fasting page, created the first time its tab opens
    private FrameLayout fastPage;
    private WebView fastWeb;
    // the screen's frame: the tab bar (with the gear) and the column around the pages - they step aside when the
    // fasting view is shown on its side
    private LinearLayout frame;
    private View tabBar;

    private final Runnable tick = new Runnable() {
        @Override
        public void run() {
            if (runStart == 0) return;
            timer.setText(Times.duration(System.currentTimeMillis() - runStart));
            ui.postDelayed(this, 50);
        }
    };

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);   // Doc: the screen stays on while open
        prefs = getSharedPreferences("docfit", MODE_PRIVATE);
        runStart = prefs.getLong("runStart", 0);
        entries = new Entries(this);
        long shownDuration = prefs.getLong("lastDuration", -1);
        if (prefs.contains("lastStart")) {
            last = new LastRun(prefs.getLong("lastStart", 0), shownDuration);
        } else {   // stored before 19.11.2026: only the duration
            last = LastRun.upgrade(shownDuration, entries.size() > 0 ? entries.get(0) : null);
            saveLast();
        }
        scales = new Scales(this);
        for (int i = 0; i < SLOTS.length; i++) {
            lists[i] = new Weighings(this, SLOTS[i]);
            bpLists[i] = new Pressures(this, SLOTS[i]);
            gluLists[i] = new Glucoses(this, SLOTS[i]);
            fastLists[i] = new Fasts(this, SLOTS[i]);
            profiles[i] = Profile.load(prefs, SLOTS[i]);
            on[i] = prefs.getBoolean("profile" + SLOTS[i] + "On", true);
        }
        if (Weighings.countOn(on) == 0) on[0] = true;   // at least one stays on
        names[0] = "Doc";
        names[1] = prefs.getString("profile2Name", "Gast");   // her name: on the phone and, with Sync, in docfit_profile
        person = Weighings.firstOn(on);   // DocFit opens on Doc (or the first one on)
        weighings = lists[person];
        profile = profiles[person];
        pressures = bpLists[person];
        glucoses = gluLists[person];
        fasts = fastLists[person];
        renameExerciseKeys();
        stepDays = StepDays.parse(prefs.getString(StepDays.KEY, null));
        stepParty = new StepFireworks(Steps.FIREWORKS, prefs.getString(StepFireworks.KEY, null));
        kind = Entries.kindOrDefault(prefs.getString("kind", null));
        scale = new ScaleLink(this, this);
        bp = new BpLink(this, this);
        bp.setKey(omronKey());
        bp.setClockDue(omronClockDue());
        bp.setPaired(prefs.getString(OMRON_ADDRESS, null));
        sync = new Sync(this, changed -> {
            if (changed) reloadFromSync();
            applyMode();   // a login, a logout or a changed membership
        });
        sync.start();
        shownMode = sync.memberPerson();
        if (shownMode >= 0) {   // a member's phone opens on her own person (Cutie), never on Doc
            keepMineOn();
            pointAt(shownMode);
        }
        orbitron = getResources().getFont(R.font.orbitron);
        pal = Palette.of(prefs.getString("theme", "dark"));
        LAMBDA = pal.accent;
        UPSILON = pal.upsilon;
        PHI = pal.phi;
        TEXT = pal.text;
        MUTED = pal.muted;
        CARD = pal.card;
        BG = pal.bg;
        paintWindow();
        setContentView(build());
        int savedTab = prefs.getInt("tab", TAB_WATCH);
        showTab(savedTab == TAB_SCALE || savedTab == TAB_FAST || savedTab == TAB_BP
                || savedTab == TAB_GLU || savedTab == TAB_HIST || savedTab == TAB_STEPS ? savedTab : TAB_WATCH);
        refresh();
        if (runStart != 0) ui.post(tick);
        try {
            tone = new ToneGenerator(AudioManager.STREAM_MUSIC, 80);
        } catch (RuntimeException e) {
            tone = null;   // no beep then, the buzz is still there
        }
        // the German model ships in the APK's assets and is unpacked once into the app's own storage
        LibVosk.setLogLevel(LogLevel.WARNINGS);
        StorageService.unpack(this, "model-de", "model", m -> {
            model = m;
            listener = new KeywordListener(m, this);
            listener.setWatchRunning(runStart != 0);
            listenIfAllowed();
            refresh();
        }, e -> {
            earProblem = "Spracherkennung fehlt: " + e.getMessage();
            refresh();
        });
    }

    @Override
    protected void onResume() {
        super.onResume();
        resumed = true;
        sync.foreground(true);
        listenIfAllowed();
        updateScale();
        updateBp();
        refresh();
        refreshSteps();   // read again whenever DocFit comes to the front - never in the background
        updateStepsLive();
        if (tab == TAB_STEPS) ui.post(this::askStepsOnce);
        if (tab == TAB_STEPS) celebrate(stepParty.opened(LocalDate.now()));   // 10,000 reached: once a day
        if (tab == TAB_HIST) refreshHist();
        if (fastWeb != null) fastWeb.onResume();
        applyFastingChrome();   // the phone may have been turned while another app was in front
        refreshFast();
        ui.removeCallbacks(fastTick);
        ui.postDelayed(fastTick, 60_000);
        FastReminder.schedule(this);   // set again after a restart of the phone
    }

    @Override
    protected void onPause() {
        super.onPause();
        resumed = false;
        sync.foreground(false);
        if (listener != null) listener.stop();
        stopStepsLive();   // the step sensors only while DocFit is in front
        stopFireworks();
        scale.stop();
        if (!bp.isPairing()) bp.stop();   // Android's "Koppeln?" question pauses DocFit - the pairing goes on
        refresh();
        refreshScale();
        refreshBpState();
        if (fastWeb != null) fastWeb.onPause();
        ui.removeCallbacks(fastTick);
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        ui.removeCallbacksAndMessages(null);
        scale.stop();
        bp.stop();
        if (listener != null) listener.stop();
        if (model != null) model.close();
        if (tone != null) tone.release();
        if (fastWeb != null) fastWeb.destroy();
        if (askDialog != null) askDialog.dismiss();   // an unanswered question stores nothing
        sync.stop();
    }

    /**
     * Sync took over changes from the server (made on the web): read the lists, readings and profiles again from the
     * preferences - the objects held here would otherwise write their old state back.
     */
    private void reloadFromSync() {
        entries = new Entries(this);
        for (int i = 0; i < SLOTS.length; i++) {
            lists[i] = new Weighings(this, SLOTS[i]);
            bpLists[i] = new Pressures(this, SLOTS[i]);
            gluLists[i] = new Glucoses(this, SLOTS[i]);
            fastLists[i] = new Fasts(this, SLOTS[i]);
            profiles[i] = Profile.load(prefs, SLOTS[i]);
            on[i] = prefs.getBoolean("profile" + SLOTS[i] + "On", true);
        }
        if (Weighings.countOn(on) == 0) on[0] = true;
        keepMineOn();
        names[1] = prefs.getString("profile2Name", "Gast");
        if (member()) relabelPersons();   // her name came with the first pull
        if (!on[person]) person = Weighings.firstOn(on);
        weighings = lists[person];
        profile = profiles[person];
        pressures = bpLists[person];
        glucoses = gluLists[person];
        fasts = fastLists[person];
        if (adapter != null) relist();
        if (scaleAdapter != null) scaleAdapter.notifyDataSetChanged();
        if (bpAdapter != null) bpAdapter.notifyDataSetChanged();
        if (gluAdapter != null) gluAdapter.notifyDataSetChanged();
        paintPersons();
        refresh();
        refreshScale();
        refreshBp();
        refreshGlu();
        refreshFast();   // a fast started or ended on the web: banner and fasting page
        // the steps per day as the server has them (after a reinstall's first sync, or a day removed there) - the held
        // StepDays would otherwise write its old state back
        stepDays = StepDays.parse(prefs.getString(StepDays.KEY, null));
        relistStepDays();
        paintStepsHead();
        if (tab == TAB_HIST) refreshHist();
    }

    // ---------- member mode (Doc, 09.12.2026: "ihre Daten unter Cutie, meine unter Doc, aber einsehbar") ----------

    /** A member's phone: the second person signed in with her own account (Sync.memberPerson). */
    private boolean member() {
        return sync != null && sync.memberPerson() >= 0;
    }

    /** On a member's phone another person (Doc) is shown: his values are only to look at. */
    private boolean viewOnly() {
        return member() && person != sync.memberPerson();
    }

    /** viewOnly with a short word why nothing happens - for every action that would change the shown values. */
    private boolean refuseViewOnly() {
        if (!viewOnly()) return false;
        Toast.makeText(this, "Nur ansehen – " + names[person] + "s Werte ändert " + names[person] + ".",
                Toast.LENGTH_SHORT).show();
        return true;
    }

    /** Her own person is always in the switch on her phone (in memory only - Doc's switch stays his). */
    private void keepMineOn() {
        int mine = sync == null ? -1 : sync.memberPerson();
        if (mine >= 0 && mine < on.length) on[mine] = true;
    }

    /** The shown person without any drawing (onCreate, before the screen is built). */
    private void pointAt(int who) {
        person = who;
        weighings = lists[who];
        profile = profiles[who];
        pressures = bpLists[who];
        glucoses = gluLists[who];
        fasts = fastLists[who];
    }

    /** The person chips with the names as they are now (her name arrives with the first pull). */
    private void relabelPersons() {
        for (TextView[] chips : new TextView[][]{personChips, bpPersonChips, gluPersonChips, histPersonChips}) {
            for (int i = 0; i < chips.length; i++) if (chips[i] != null) chips[i].setText(names[i]);
        }
    }

    /**
     * After a login, a logout or a changed membership: member mode on (her person shown, Doc's values only to look at,
     * no stopwatch, no step counting, no Omron) or off again.
     */
    private void applyMode() {
        int mode = sync.memberPerson();
        if (mode == shownMode) return;
        shownMode = mode;
        if (mode >= 0) {
            keepMineOn();
            if (listener != null) listener.stop();
            stopStepsLive();
            bp.stop();
            relabelPersons();
            showPerson(mode);
        }
        paintPersons();
        if (adapter != null) relist();
        refresh();
        refreshBpState();
        updateBp();
        paintStepsHead();
        paintStepsAsk();
        refreshSteps();
        updateStepsLive();
        listenIfAllowed();
    }

    /** Page, status bar and navigation bar in the scheme's ground; dark system icons on Hell. */
    @SuppressWarnings("deprecation")
    private void paintWindow() {
        Window w = getWindow();
        w.setBackgroundDrawable(new ColorDrawable(BG));
        w.setStatusBarColor(BG);
        w.setNavigationBarColor(BG);
        View d = w.getDecorView();
        int lightBars = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        d.setSystemUiVisibility(pal.light ? d.getSystemUiVisibility() | lightBars : d.getSystemUiVisibility() & ~lightBars);
    }

    /**
     * The settings behind the gear. First "Fasten", the fasting view (Doc, 20.11.2026: no longer a tab, into the menu
     * under the gear, at the very top), a row outlined like the scheme chips with a "›". "Farbschema": Blau / Grau /
     * Hell like in DocDo, each with a dot of its page colour; the choice is kept in the app's preferences ("theme",
     * DocDo's keys) and the screen is built again in it.
     * "Messmethode": the newest resistance and where the scale tab's values come from (Doc, 20.11.2026: "tu ihn unter
     * Einstellungen irgendwohin, damit wir da nicht den Platz verschwenden").
     */
    private void openSettings() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(20), 0, dp(20), dp(8));
        LinearLayout fast = new LinearLayout(this);
        fast.setOrientation(LinearLayout.HORIZONTAL);
        fast.setGravity(Gravity.CENTER_VERTICAL);
        fast.setPadding(dp(14), 0, dp(14), 0);
        // phi green like everything below the tabs (Doc, 21.11.2026: top row orange, the rest green)
        GradientDrawable fg = round(0x00000000, 10);
        fg.setStroke(Math.max(1, dp(1)), PHI);
        fast.setBackground(fg);
        fast.addView(text("Fasten", 15, PHI, true), new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        TextView chevron = text("›", 22, PHI, false);
        chevron.setTranslationY(-dp(3));   // the glyph sits low in its line; centred on "Fasten" by eye
        fast.addView(chevron);
        fast.setContentDescription("Fasten öffnen");
        box.addView(fast, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(48)));
        TextView schemeLabel = smallLabel("FARBSCHEMA");
        LinearLayout.LayoutParams sp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        sp.topMargin = dp(22);
        box.addView(schemeLabel, sp);
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams rp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        rp.topMargin = dp(8);
        box.addView(row, rp);
        // "Personen": who is on - off takes her out of the switch and the assignment, her data stays (Doc, 20.11.2026)
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(22);
        box.addView(smallLabel("PERSONEN"), lp);
        LinearLayout people = new LinearLayout(this);
        people.setOrientation(LinearLayout.HORIZONTAL);
        TextView peopleHint = text("Aus: nicht im Umschalter, keine Zuordnung – die Daten bleiben gespeichert.", 12,
                MUTED, false);
        for (int i = 0; i < SLOTS.length; i++) {
            int who = i;
            TextView c = text(names[i], 14, TEXT, true);
            c.setGravity(Gravity.CENTER);
            c.setMaxLines(1);
            c.setPadding(dp(8), 0, dp(8), 0);
            paintGreen(c, on[i]);
            c.setOnClickListener(v -> {
                if (togglePerson(who)) {
                    paintGreen(c, on[who]);
                    peopleHint.setTextColor(MUTED);
                } else {
                    peopleHint.setText("Mindestens eine Person bleibt an.");
                    peopleHint.setTextColor(UPSILON);
                }
            });
            LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(0, dp(44), 1f);
            cp.setMargins(i == 0 ? 0 : dp(4), 0, i == SLOTS.length - 1 ? 0 : dp(4), 0);
            people.addView(c, cp);
        }
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(8);
        box.addView(people, lp);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(6);
        box.addView(peopleHint, lp);

        AlertDialog[] settingsDialog = new AlertDialog[1];   // set below; the sync row closes it before its own dialog
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(22);
        box.addView(new SyncPanel(this, sync, pal, orbitron).section(() -> {
            if (settingsDialog[0] != null) settingsDialog[0].dismiss();
        }), lp);

        // the morning reminder while a fast runs (FastReminder): on/off and the time
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(22);
        box.addView(smallLabel("ERINNERUNG BEIM FASTEN"), lp);
        LinearLayout remindRow = new LinearLayout(this);
        remindRow.setOrientation(LinearLayout.HORIZONTAL);
        remindRow.setGravity(Gravity.CENTER_VERTICAL);
        TextView remindOn = text("", 14, TEXT, true);
        remindOn.setGravity(Gravity.CENTER);
        TextView remindAt = text("", 16, LAMBDA, true);
        remindAt.setGravity(Gravity.CENTER);
        Runnable paintRemind = () -> {
            boolean onNow = FastReminder.on(this);
            remindOn.setText(onNow ? "an" : "aus");
            paintPick(remindOn, onNow);
            int m = FastReminder.minute(this);
            remindAt.setText(String.format(java.util.Locale.GERMANY, "%02d:%02d Uhr", m / 60, m % 60));
            remindAt.setAlpha(onNow ? 1f : 0.4f);
        };
        remindOn.setOnClickListener(v -> {
            prefs.edit().putBoolean("fastRemind", !FastReminder.on(this)).apply();
            FastReminder.schedule(this);
            paintRemind.run();
        });
        remindAt.setOnClickListener(v -> {
            int m = FastReminder.minute(this);
            new TimePickerDialog(this, pal.light ? android.R.style.Theme_DeviceDefault_Light_Dialog
                    : android.R.style.Theme_DeviceDefault_Dialog, (clock, h, min) -> {
                prefs.edit().putInt("fastRemindAt", h * 60 + min).apply();
                FastReminder.schedule(this);
                paintRemind.run();
            }, m / 60, m % 60, true).show();
        });
        paintRemind.run();
        remindRow.addView(remindOn, new LinearLayout.LayoutParams(dp(72), dp(TAB_HEIGHT)));
        LinearLayout.LayoutParams ap = new LinearLayout.LayoutParams(0, dp(TAB_HEIGHT), 1f);
        ap.leftMargin = dp(10);
        remindRow.addView(remindAt, ap);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(8);
        box.addView(remindRow, lp);
        box.addView(text("„Wiegen + Blutzucker nüchtern“ – nur solange ein Fasten läuft.", 12, MUTED, false));

        // "Waagen": the scales DocFit knows by their address, a tap names one anew (Doc, 17.12.2026)
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(22);
        box.addView(smallLabel("WAAGEN"), lp);
        List<List<Weighings.Weighing>> every = new ArrayList<>();
        for (Weighings l : lists) every.add(new ArrayList<>(l.all()));
        List<String> known = Scales.known(scales.all(), every);
        if (known.isEmpty()) {
            box.addView(text(ScaleTexts.SCALES_NONE, 12, MUTED, false), topParams(6));
        }
        for (String a : known) {
            LinearLayout r = new LinearLayout(this);
            r.setOrientation(LinearLayout.HORIZONTAL);
            r.setGravity(Gravity.CENTER_VERTICAL);
            r.setPadding(dp(14), dp(6), dp(14), dp(6));
            GradientDrawable rg = round(0x00000000, 10);
            rg.setStroke(Math.max(1, dp(1)), MUTED);
            r.setBackground(rg);
            LinearLayout words = new LinearLayout(this);
            words.setOrientation(LinearLayout.VERTICAL);
            words.addView(text(ScaleTexts.scaleTitle(scales.name(a), a), 15, TEXT, true));
            words.addView(text(ScaleTexts.scaleLine(Scales.count(every, a), Scales.newest(every, a)), 12, MUTED, false));
            r.addView(words, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
            // the scale's factor (Doc, 24.12.2026): a chip of its own, the row itself still names the scale
            double f = scales.factor(a);
            TextView factor = text(ScaleTexts.factorChip(f), 13, f == Scales.NO_FACTOR ? MUTED : LAMBDA, true);
            factor.setGravity(Gravity.CENTER);
            factor.setMaxLines(1);
            factor.setPadding(dp(10), 0, dp(10), 0);
            GradientDrawable fgd = round(0x00000000, 10);
            fgd.setStroke(Math.max(1, dp(1)), f == Scales.NO_FACTOR ? MUTED : LAMBDA);
            factor.setBackground(fgd);
            factor.setContentDescription("Faktor der Waage ändern");
            factor.setOnClickListener(v -> {
                if (settingsDialog[0] != null) settingsDialog[0].dismiss();
                askScaleFactor(a, every);
            });
            LinearLayout.LayoutParams fcp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(40));
            fcp.setMargins(dp(8), 0, dp(10), 0);
            r.addView(factor, fcp);
            ImageView pen = new ImageView(this);
            pen.setImageResource(R.drawable.ic_edit);
            pen.setColorFilter(pal.iconIdle);
            r.addView(pen, new LinearLayout.LayoutParams(dp(24), dp(24)));
            r.setContentDescription("Waage benennen");
            r.setOnClickListener(v -> {
                if (settingsDialog[0] != null) settingsDialog[0].dismiss();
                askScaleName(a, true);
            });
            LinearLayout.LayoutParams sl = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            sl.topMargin = dp(8);
            r.setMinimumHeight(dp(48));
            box.addView(r, sl);
        }
        if (!known.isEmpty()) box.addView(text(ScaleTexts.FACTOR_HINT, 12, MUTED, false), topParams(6));

        TextView methodLabel = smallLabel("MESSMETHODE");
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(22);
        box.addView(methodLabel, lp);
        TextView method = text(ScaleTexts.method(weighings.newestMeasured()), 13, TEXT, false);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(6);
        box.addView(method, lp);
        ScrollView scroll = new ScrollView(this);
        scroll.addView(box);
        // no "Schließen" button at the bottom: a cross at the top right, in the title row (Doc, 21.11.2026)
        FrameLayout titleRow = new FrameLayout(this);
        TextView titleText = text("Einstellungen", 18, LAMBDA, true);
        titleText.setPadding(dp(24), dp(20), dp(56), dp(4));
        titleRow.addView(titleText, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        ImageView close = new ImageView(this);
        close.setImageResource(R.drawable.ic_close);
        close.setColorFilter(pal.iconIdle);
        close.setPadding(dp(12), dp(12), dp(12), dp(12));   // a 24 dp cross in a 48 dp touch target
        close.setContentDescription("Schließen");
        FrameLayout.LayoutParams cl = new FrameLayout.LayoutParams(dp(48), dp(48), Gravity.END | Gravity.TOP);
        cl.setMargins(0, dp(8), dp(8), 0);
        titleRow.addView(close, cl);
        AlertDialog d = dialog("Einstellungen").setCustomTitle(titleRow).setView(scroll).create();
        settingsDialog[0] = d;
        close.setOnClickListener(v -> d.dismiss());
        fast.setOnClickListener(v -> {
            d.dismiss();
            if (tab != TAB_FAST) showTab(TAB_FAST);
        });
        int current = Palette.index(pal.key);
        for (int i = 0; i < Palette.KEYS.length; i++) {
            boolean on = i == current;
            TextView b = text(Palette.NAMES[i], 14, TEXT, true);
            b.setGravity(Gravity.CENTER);
            b.setMaxLines(1);
            GradientDrawable dot = new GradientDrawable();
            dot.setShape(GradientDrawable.OVAL);
            dot.setColor(Palette.DOTS[i]);
            dot.setStroke(Math.max(1, dp(1)), MUTED);
            dot.setSize(dp(14), dp(14));
            b.setCompoundDrawablesRelativeWithIntrinsicBounds(dot, null, null, null);
            b.setCompoundDrawablePadding(dp(6));
            b.setPadding(dp(8), 0, dp(8), 0);
            paintPick(b, on);
            String key = Palette.KEYS[i];
            b.setOnClickListener(v -> {
                d.dismiss();
                if (key.equals(pal.key)) return;
                prefs.edit().putString("theme", key).apply();
                recreate();
            });
            LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(0, dp(44), 1f);
            cp.setMargins(i == 0 ? 0 : dp(4), 0, i == Palette.KEYS.length - 1 ? 0 : dp(4), 0);
            row.addView(b, cp);
        }
        show(d);
    }

    /**
     * Turning the phone (Doc, 19.11.2026: "ja, drehen lassen" - the big fasting charts on their side): the manifest keeps
     * the activity on a turn (configChanges), so the stopwatch, the voice listener, a weigh-in and the page with an open
     * big chart simply go on. Only the "Fasten" tab may turn; Stoppuhr and Waage stay upright - their buttons and the
     * scale card do not fit into a phone's height on its side.
     */
    private void allowTurn() {
        setRequestedOrientation(tab == TAB_FAST ? ActivityInfo.SCREEN_ORIENTATION_FULL_USER
                : ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        applyFastingChrome();
    }

    @Override
    public void onConfigurationChanged(@NonNull Configuration c) {
        super.onConfigurationChanged(c);
        applyFastingChrome();
    }

    /**
     * The fasting tab on its side shows only the charts (Doc, 19.11.2026: "Wenn man es quer dreht, kann der Header oben
     * mit DocFit natürlich weg ... Und selbst das Zahnrad kann dann weg"): the tabs with the gear and the status bar step
     * aside until the phone stands upright again. The way out on its side: turn it, or Back (inside the page first).
     */
    @SuppressWarnings("deprecation")
    private void applyFastingChrome() {
        if (frame == null) return;
        boolean full = tab == TAB_FAST
                && getResources().getConfiguration().orientation == Configuration.ORIENTATION_LANDSCAPE;
        tabBar.setVisibility(full ? View.GONE : View.VISIBLE);
        if (fastHead != null) fastHead.setVisibility(full ? View.GONE : View.VISIBLE);
        refreshFast();
        frame.setPadding(full ? 0 : dp(PAGE_SIDE), full ? 0 : dp(12), full ? 0 : dp(PAGE_SIDE), full ? 0 : dp(12));
        if (full) getWindow().addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
    }

    /**
     * In the fasting view Back first goes back inside the page (a fast -> the comparison, a big chart -> closed), then to
     * the tab it was opened from - it is no tab of its own any more, so Back does not close DocFit there.
     */
    @Override
    public void onBackPressed() {
        if (tab == TAB_FAST && fastWeb != null && fastWeb.canGoBack()) {
            fastWeb.goBack();
        } else if (tab == TAB_FAST) {
            showTab(backTab);
        } else {
            super.onBackPressed();
        }
    }

    /** Voice control runs only while DocFit is in front with the "Stoppuhr" tab shown - and not for a counted set. */
    private void listenIfAllowed() {
        if (!resumed || tab != TAB_WATCH || listener == null || listener.isRunning() || counting() || member()) return;
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            if (!askedMic && !asking) {   // one permission question at a time, Android drops a second one
                askedMic = true;
                asking = true;
                requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, ASK_MIC);
            }
            return;
        }
        earProblem = null;
        listener.start();
    }

    @Override
    public void onRequestPermissionsResult(int req, String[] perms, int[] results) {
        super.onRequestPermissionsResult(req, perms, results);
        asking = false;
        if (req == ASK_MIC && (results.length == 0 || results[0] != PackageManager.PERMISSION_GRANTED)) {
            earProblem = "Ohne Mikrofon nur mit den Knöpfen";
        }
        if (req == ASK_STEPS) refreshSteps();
        if (req == ASK_ACTIVITY) paintSteps();
        paintStepsAsk();
        updateStepsLive();
        listenIfAllowed();
        updateScale();
        updateBp();
        refresh();
    }

    // ---------- the stopwatch ----------

    @Override
    public void onCommand(Commands.Kind kind, long wallMillis) {
        long now = System.currentTimeMillis();
        if (tab != TAB_WATCH || now - lastChange < DEBOUNCE_MS || counting()) return;   // never from the scale tab
        if (kind == Commands.Kind.START && runStart == 0) start(Math.max(now - 3000, Math.min(wallMillis, now)));
        else if (kind == Commands.Kind.STOP && runStart != 0) stop(Math.max(runStart, Math.min(wallMillis, now)));
    }

    @Override
    public void onProblem(String what) {
        earProblem = "Hört nicht zu: " + what;
        refresh();
    }

    private void start(long at) {
        if (member()) return;   // Doc's stopwatch: only to look at on her phone
        runStart = at;
        lastChange = System.currentTimeMillis();
        prefs.edit().putLong("runStart", runStart).apply();
        if (listener != null) listener.setWatchRunning(true);
        confirm(true);
        ui.removeCallbacks(tick);
        ui.post(tick);
        refresh();
    }

    private void stop(long at) {
        long duration = at - runStart;
        entries.addNewest(new Entries.Entry(runStart, duration, kind));
        relist();
        list.scrollToPosition(0);
        last = new LastRun(runStart, duration);
        runStart = 0;
        lastChange = System.currentTimeMillis();
        prefs.edit().putLong("runStart", 0).apply();
        if (listener != null) listener.setWatchRunning(false);
        saveLast();
        ui.removeCallbacks(tick);
        confirm(false);
        refresh();
    }

    /** "Reset": the display back to 00:00 (ready, green); the time stays in the list. */
    private void reset() {
        if (!LastRun.canReset(runStart != 0, last)) return;
        last = LastRun.NONE;
        saveLast();
        refresh();
    }

    private void saveLast() {
        prefs.edit().putLong("lastStart", last.start).putLong("lastDuration", last.duration).apply();
    }

    /** A short buzz and a beep for the start (and a finished weigh-in), two for the stop. */
    private void confirm(boolean started) {
        Vibrator v = getSystemService(Vibrator.class);
        if (v != null && v.hasVibrator()) {
            v.vibrate(started ? VibrationEffect.createOneShot(120, VibrationEffect.DEFAULT_AMPLITUDE)
                    : VibrationEffect.createWaveform(new long[]{0, 90, 90, 90}, -1));
        }
        if (tone != null) tone.startTone(started ? ToneGenerator.TONE_PROP_BEEP : ToneGenerator.TONE_PROP_BEEP2, 250);
    }

    private void refresh() {
        paintMode();
        paintKinds();
        boolean running = runStart != 0;
        // the command to say next instead of a state word (Doc, 20.11.2026: "schreiben nur hin, ohne
        // Anführungszeichen, DocFit Start. Und wenn es läuft, DocFit Stopp") - exactly the words Commands listens for
        state.setText(member() ? "Docs Zeiten · nur ansehen" : running ? "DocFit Stopp" : "DocFit Start");
        // the same ink ready and running (Doc, 23.11.2026: "Macht DocFit Start/Stopp weiß bitte.")
        state.setTextColor(pal.commandInk);
        String shown = Times.duration(last.shown() ? last.duration : 0);
        if (!running) timer.setText(shown);
        // 00:00 pal.idleInk, running pal.runInk, a stopped time orange - never grey (Doc, 20.11.2026: "Wenn die
        // Stoppuhr läuft, ist die grau ... wir machen die rot"; 23.11.2026 cyan as a trial: "die Stoppuhr bitte mal in
        // Cyan probieren", and "Wenn da steht 00:00, mach das bitte fast weiß", in Hell "Anthrazit")
        boolean zero = shown.equals(Times.duration(0));
        timer.setTextColor(running ? pal.runInk : zero ? pal.idleInk : LAMBDA);
        boolean canReset = LastRun.canReset(running, last);
        startBtn.setEnabled(!running);
        stopBtn.setEnabled(running);
        resetBtn.setEnabled(canReset);
        startBtn.setAlpha(running ? 0.35f : 1f);
        stopBtn.setAlpha(running ? 1f : 0.35f);
        resetBtn.setAlpha(canReset ? 1f : 0.35f);
        // no word and no sign for listening (Doc, 20.11.2026: "‚hört zu' braucht man nicht", then "den Kreis bitte
        // wegmachen"); only a problem says what it is
        ear.setText(earProblem == null ? "" : earProblem);
        ear.setVisibility(earProblem == null || counting() ? View.GONE : View.VISIBLE);
        empty.setVisibility(shownRows.isEmpty() ? View.VISIBLE : View.GONE);
    }

    /** The chosen exercise's rows of entries anew (no redraw) - after every change of the list or of the exercise. */
    private void rebuildRows() {
        shownRows = Entries.rowsOf(entries.all(), kind);
        boolean counted = Entries.counted(kind);
        if (listHead != null) listHead.setText((counted ? "SÄTZE · " : "ZEITEN · ") + kind.toUpperCase(java.util.Locale.GERMAN));
        if (empty != null) {
            empty.setText(counted ? "Noch keine Sätze." : "Noch keine Zeiten.");
            empty.setVisibility(shownRows.isEmpty() ? View.VISIBLE : View.GONE);
        }
    }

    /** The chosen exercise's list anew and redrawn. */
    private void relist() {
        rebuildRows();
        if (adapter != null) adapter.notifyDataSetChanged();
    }

    /** The position in entries of a row of the shown list; -1 when there is none. */
    private int entryAt(int pos) {
        return pos >= 0 && pos < shownRows.size() ? shownRows.get(pos) : -1;
    }

    // ---------- counted exercises (Doc, 26.11.2026) ----------

    /**
     * "Dumbbells" is "Bells" since 26.11.2026 (Doc): the remembered move and the next set's numbers move to the new
     * name once (Entries.renamedKey), so nothing chosen is lost; a key already under the new name wins.
     */
    private void renameExerciseKeys() {
        SharedPreferences.Editor ed = null;
        for (java.util.Map.Entry<String, ?> e : prefs.getAll().entrySet()) {
            String to = Entries.renamedKey(e.getKey());
            if (to == null) continue;
            if (ed == null) ed = prefs.edit();
            Object v = e.getValue();
            if (!prefs.contains(to)) {
                if (v instanceof String) ed.putString(to, (String) v);
                else if (v instanceof Integer) ed.putInt(to, (Integer) v);
                else if (v instanceof Float) ed.putFloat(to, (Float) v);
            }
            ed.remove(e.getKey());
        }
        if (ed != null) ed.apply();
    }

    /** Repetitions instead of the stopwatch: a counted exercise chosen and no time running (a running one stays). */
    private boolean counting() {
        return runStart == 0 && Entries.counted(kind);
    }

    /** The move of the next set: the remembered one of the chosen exercise, else its first ("" without moves). */
    private String move() {
        return Entries.moveOrDefault(kind, prefs.getString("move:" + kind, null));
    }

    private String setKey() {
        return "set:" + kind + ":" + move();
    }

    /** Stopwatch or repetitions: which parts show, and the microphone off for a set (as on the other tabs). */
    private void paintMode() {
        if (countBox == null) return;
        boolean count = counting();
        boolean look = member();   // a member's phone: Doc's times and sets, no clock, no buttons
        state.setVisibility(count && !look ? View.GONE : View.VISIBLE);
        enterBtn.setVisibility(count && !look ? View.VISIBLE : View.GONE);
        timer.setVisibility(count || look ? View.GONE : View.VISIBLE);
        watchButtons.setVisibility(count || look ? View.GONE : View.VISIBLE);
        countBox.setVisibility(count && !look ? View.VISIBLE : View.GONE);
        if (count == shownCounting) return;
        shownCounting = count;
        if (count) {
            if (listener != null) listener.stop();
        } else {
            listenIfAllowed();
        }
    }

    /**
     * The next set's repetitions and weight: as last set for this exercise and move (kept on every change, so a number
     * set and not yet entered stays), else as its newest set in the list, else 10 without weight.
     */
    private void loadSet() {
        String key = setKey();
        Entries.Entry last = Entries.lastSet(entries.all(), kind, move());
        reps = prefs.getInt(key + ":reps", last != null ? last.reps : 10);
        reps = Math.max(1, Math.min(reps, Entries.MAX_REPS));
        kg = prefs.contains(key + ":kg") ? Entries.roundKg(prefs.getFloat(key + ":kg", 0f)) : last != null ? last.kg : 0;
        paintSet();
    }

    private void keepSet() {
        prefs.edit().putInt(setKey() + ":reps", reps).putFloat(setKey() + ":kg", (float) kg).apply();
        paintSet();
    }

    private void paintSet() {
        if (repsView == null) return;
        repsView.setText(String.valueOf(reps));
        kgView.setText(kg > 0 ? Entries.kgText(kg) : "ohne Gewicht");
        kgView.setTextColor(kg > 0 ? TEXT : MUTED);
        kgLabel.setText(Entries.weightLabel(kind));
    }

    private void stepReps(int by) {
        reps = Math.max(1, Math.min(reps + by, Entries.MAX_REPS));
        keepSet();
    }

    private void stepKg(double by) {
        kg = Math.max(0, Math.min(Entries.roundKg(kg + by), Entries.MAX_KG));
        keepSet();
    }

    /** "Eintragen": the set with the time of now on top of the list. */
    private void enterSet() {
        if (!counting() || member()) return;
        long now = System.currentTimeMillis();
        while (entries.indexOf(now) >= 0) now++;   // the moment is the key: never over another entry
        entries.addNewest(new Entries.Entry(now, 0, kind, reps, kg, move()));
        relist();
        list.scrollToPosition(0);
        keepSet();
        confirm(true);
        refresh();
    }

    /** A tap on the repetitions: typed on the number pad (Doc: "Muss ich also irgendwie per Hand eingeben"). */
    private void typeReps() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(24), dp(4), dp(24), dp(8));
        EditText e = numberField(box, "WIEDERHOLUNGEN", String.valueOf(reps), 4);
        e.setSelectAllOnFocus(true);
        AlertDialog d = dialog("Wiederholungen").setView(box)
                .setPositiveButton("OK", null)   // set below, so a wrong entry keeps the dialog open
                .setNegativeButton("Abbrechen", null).create();
        e.requestFocus();
        Window win = d.getWindow();
        if (win != null) win.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE);
        show(d);
        Button ok = d.getButton(DialogInterface.BUTTON_POSITIVE);
        e.setOnEditorActionListener((v, id, ev) -> ok.performClick());
        ok.setOnClickListener(v -> {
            int n = number(e);
            if (n < 1 || n > Entries.MAX_REPS) {
                e.setError("1 bis " + Entries.MAX_REPS);
                return;
            }
            reps = n;
            keepSet();
            d.dismiss();
        });
    }

    /** A tap on the weight: typed with a decimal comma; empty = without weight. */
    private void typeKg() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(24), dp(4), dp(24), dp(8));
        EditText e = numberField(box, Entries.weightLabel(kind) + " IN KG", kg > 0 ? Entries.kgNumber(kg) : "", 6);
        e.setKeyListener(DigitsKeyListener.getInstance("0123456789,."));
        e.setRawInputType(InputType.TYPE_CLASS_NUMBER | InputType.TYPE_NUMBER_FLAG_DECIMAL);   // number pad, with ","
        e.setHint("z. B. 5 oder 2,5");
        e.setHintTextColor(MUTED);
        e.setSelectAllOnFocus(true);
        box.addView(text("leer = ohne Gewicht", 12, MUTED, false));
        AlertDialog d = dialog("Gewicht").setView(box)
                .setPositiveButton("OK", null)
                .setNegativeButton("Abbrechen", null).create();
        e.requestFocus();
        Window win = d.getWindow();
        if (win != null) win.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE);
        show(d);
        Button ok = d.getButton(DialogInterface.BUTTON_POSITIVE);
        e.setOnEditorActionListener((v, id, ev) -> ok.performClick());
        ok.setOnClickListener(v -> {
            double typed = Entries.parseKg(e.getText().toString());
            if (typed < 0) {
                e.setError("0 bis " + Entries.kgNumber(Entries.MAX_KG) + " kg, z. B. 2,5");
                return;
            }
            kg = typed;
            keepSet();
            d.dismiss();
        });
    }

    /** A short note in the line under the chips for a moment. */
    private void note(String s) {
        hintNote = s;
        ui.removeCallbacks(endNote);
        ui.postDelayed(endNote, 2500);
        paintKinds();
    }

    /** The exercises a time (timed) or a set (counted) may go to, for the note on a dimmed chip: "Planks / Balls". */
    private static String kindsOf(boolean counted) {
        List<String> out = new ArrayList<>();
        for (String k : Entries.KINDS) if (Entries.counted(k) == counted) out.add(k);
        return String.join(" / ", out);
    }

    /**
     * A move chip: with a set selected in ZEITEN it changes that set's move, with "Rückgängig"; otherwise it chooses
     * the move of the next set (remembered per exercise).
     */
    private void chooseMove(String m) {
        int at = pickedRun == 0 ? -1 : entries.indexOf(pickedRun);
        if (at >= 0) {
            Entries.Entry old = entries.get(at);
            pickedRun = 0;
            if (!m.equals(old.move)) {
                entries.replace(at, Entries.withMove(old, m));
                offerUndo(Times.day(old.start) + " → " + m, () -> {
                    int i = entries.indexOf(old.start);
                    if (i >= 0) {
                        entries.replace(i, old);
                        relist();
                    }
                });
            }
            relist();
            paintKinds();
            return;
        }
        if (m.equals(move())) return;
        prefs.edit().putString("move:" + kind, m).apply();
        loadSet();
        paintKinds();
    }

    /** The move chips of {@code k} (built anew when the exercise changes), the shown move green; none = no row. */
    private void paintMoves(String k, String shownMove) {
        if (moveRow == null) return;
        if (!k.equals(moveRowKind)) {
            moveRowKind = k;
            moveRow.removeAllViews();
            String[] ms = Entries.moves(k);
            moveChips = new TextView[ms.length];
            for (int i = 0; i < ms.length; i++) {
                String m = ms[i];
                // the same chips as the exercises above: one size, one line, each as wide as its name needs
                TextView c = text(m, 13, TEXT, true);
                c.setGravity(Gravity.CENTER);
                c.setSingleLine(true);
                c.setIncludeFontPadding(false);
                c.setPadding(dp(4), 0, dp(4), 0);
                c.setOnClickListener(v -> chooseMove(m));
                moveChips[i] = c;
                float need = c.getPaint().measureText(m) + dp(18);
                LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(0, dp(TAB_HEIGHT), need);
                cp.leftMargin = i == 0 ? 0 : dp(5);
                cp.rightMargin = i == ms.length - 1 ? 0 : dp(5);
                moveRow.addView(c, cp);
            }
        }
        moveRow.setVisibility(moveChips.length == 0 ? View.GONE : View.VISIBLE);
        for (TextView c : moveChips) paintPick(c, c.getText().toString().equals(shownMove));
    }

    // ---------- the scale ----------

    private String[] bluetoothPermissions() {
        return Build.VERSION.SDK_INT >= 31
                ? new String[]{Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_CONNECT}
                : new String[]{Manifest.permission.ACCESS_FINE_LOCATION};
    }

    private boolean hasBluetoothPermission() {
        for (String p : bluetoothPermissions()) {
            if (checkSelfPermission(p) != PackageManager.PERMISSION_GRANTED) return false;
        }
        return true;
    }

    /** The scale is looked for only while the "Waage" tab is open and DocFit is in front. */
    private void updateScale() {
        if (!resumed || tab != TAB_SCALE) {
            scale.stop();
        } else if (!hasBluetoothPermission()) {
            askBluetooth(false);
        } else {
            scale.start();
        }
        refreshScale();
    }

    /**
     * Explains in German why DocFit wants "Geräte in der Nähe", then asks Android. On its own only once per start of
     * the app; a tap on the state line asks again - or opens the app's settings once Android no longer asks.
     */
    private void askBluetooth(boolean byTap) {
        if (asking || (!byTap && askedBt)) return;
        if (byTap && askedBt && !anyRationale()) {
            try {
                startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                        Uri.fromParts("package", getPackageName(), null)));
            } catch (ActivityNotFoundException e) {
                // no settings app: nothing more to offer
            }
            return;
        }
        askedBt = true;
        asking = true;
        String what = Build.VERSION.SDK_INT >= 31
                ? "Dafür fragt Android gleich nach „Geräte in der Nähe“. Den Standort benutzt DocFit nicht."
                : "Dafür fragt Android gleich nach dem Standort – das verlangt Android für die Bluetooth-Suche, "
                + "DocFit benutzt ihn nicht.";
        boolean omron = tab == TAB_BP;
        AlertDialog d = dialog(omron ? "Blutdruck per Bluetooth" : "Waage per Bluetooth")
                .setMessage((omron ? "DocFit verbindet sich per Bluetooth mit deinem Omron und liest Blutdruck und Puls. "
                        : "DocFit sucht deine Vitafit-Waage per Bluetooth und liest Gewicht und Körperwiderstand. ")
                        + what + " Die Messungen speichert DocFit auf diesem Smartphone. Ist DocFit unter "
                        + "Einstellungen › Sync angemeldet, gehen sie außerdem in deine private Online-Ablage – nur "
                        + "dein Konto kommt dran. DocFit gibt sie an niemanden weiter.")
                .setPositiveButton("Weiter", (x, w) -> requestPermissions(bluetoothPermissions(), ASK_BT))
                .setNegativeButton("Nicht jetzt", (x, w) -> {
                    asking = false;
                    pendingPair = false;
                    refreshScale();
                    refreshBpState();
                })
                .setOnCancelListener(x -> {
                    asking = false;
                    pendingPair = false;
                    refreshScale();
                    refreshBpState();
                })
                .create();
        show(d);
    }

    private boolean anyRationale() {
        for (String p : bluetoothPermissions()) if (shouldShowRequestPermissionRationale(p)) return true;
        return false;
    }

    private void onScaleStateTapped() {
        if (tab != TAB_SCALE) return;
        if (!hasBluetoothPermission()) {
            askBluetooth(true);
        } else if (scale.status() == ScaleLink.Status.BLUETOOTH_OFF) {
            try {
                startActivity(new Intent(BluetoothAdapter.ACTION_REQUEST_ENABLE));
            } catch (SecurityException | ActivityNotFoundException e) {
                // then Doc switches Bluetooth on in the quick settings; ScaleLink notices it
            }
        }
    }

    @Override
    public void onScaleStatus(ScaleLink.Status status, int centiKg) {
        boolean busy = scaleBusy();
        // somebody steps on the scale: the big card comes back, whatever the list was scrolled to
        if (busy && !scaleWasBusy && scaleHead != null) scaleHead.setOpen(true, true);
        scaleWasBusy = busy;
        refreshScale();
    }

    /** A weigh-in is under way: the scale is connecting, waiting for a foot, weighing or measuring the resistance. */
    private boolean scaleBusy() {
        if (!scale.isActive()) return false;
        switch (scale.status()) {
            case CONNECTING:
            case WAITING:
            case SETTLING:
            case IMPEDANCE:
                return true;
            default:
                return false;
        }
    }

    /**
     * A result from the scale goes to the person whose newest weight is near (Weighings.whose); near neither, DocFit
     * asks "Doc oder …?" first and stores nothing until then (Doc, 20.11.2026: another person's weigh-in had landed in
     * his list). The scale's factor (Scales, Doc 24.12.2026) is applied first, so everything after works with the
     * corrected resistance and the measured one is kept in the weigh-in.
     * The weight comes first ({@code last} false, saved at once), the end of the same weigh-in with the resistance a
     * few seconds later ({@code last} true) and completes that row (Weighings.add) - only then the beep, so nobody
     * steps off before the scale has measured (Doc, 29.12.2026).
     */
    @Override
    public void onScaleResult(Weighings.Weighing measured, boolean last) {
        Weighings.Weighing w = scales.corrected(measured);
        if (rejectedWeigh != null && Weighings.isRepeat(rejectedWeigh, w)) {   // the rest of a weigh-in dropped
            doneText = ScaleTexts.DISCARDED;
            refreshScale();
            return;
        }
        if (pendingWeigh != null && Weighings.isRepeat(pendingWeigh, w)) {     // e.g. the resistance, while asking
            Weighings.Weighing completed = Weighings.completion(pendingWeigh, w);
            if (completed != null) pendingWeigh = completed;
            pendingLast |= last;
            return;
        }
        Weighings.Weighing[] newest = new Weighings.Weighing[SLOTS.length];
        for (int i = 0; i < newest.length; i++) newest[i] = newest(i);
        int who = Weighings.whose(newest, scaleOn(), w);
        if (who == Weighings.ASK) {
            askWhose(w, last);
            return;
        }
        store(w, who, last);
    }

    /** Who a weigh-in may go to: those switched on - on a member's phone only she (she weighs herself there). */
    private boolean[] scaleOn() {
        if (!member()) return on;
        boolean[] only = new boolean[on.length];
        only[sync.memberPerson()] = true;
        return only;
    }

    private Weighings.Weighing newest(int who) {
        return lists[who].size() == 0 ? null : lists[who].get(0);
    }

    /** "Doc oder …?" in the app's dialog: a button per person, "Keiner" drops it. No typing, no way around. */
    private void askWhose(Weighings.Weighing w, boolean last) {
        if (askDialog != null) askDialog.dismiss();
        pendingWeigh = w;
        pendingLast = last;
        rejectedWeigh = null;
        doneText = ScaleTexts.ASKING;
        refreshScale();
        if (scaleHead != null) scaleHead.setOpen(true, true);
        boolean one = Weighings.countOn(scaleOn()) == 1;
        int only = Weighings.firstOn(scaleOn());
        TextView msg = text(one ? ScaleTexts.askOneText(w) : ScaleTexts.ask(w), 16, TEXT, false);
        msg.setLineSpacing(0, 1.2f);
        msg.setPadding(dp(24), dp(10), dp(24), dp(6));
        AlertDialog.Builder b = one
                ? dialog(ScaleTexts.askOne(names[only])).setView(msg)
                        .setPositiveButton("Ja", (x, y) -> answerWhose(only))
                        .setNegativeButton("Nein", (x, y) -> answerWhose(Weighings.ASK))
                : dialog(ScaleTexts.askTitle(names[0], names[1])).setView(msg)
                        .setPositiveButton(names[0], (x, y) -> answerWhose(0))
                        .setNegativeButton(names[1], (x, y) -> answerWhose(1))
                        .setNeutralButton("Keiner", (x, y) -> answerWhose(Weighings.ASK));
        AlertDialog d = b.setCancelable(false).create();
        askDialog = d;
        show(d);
        if (one) return;
        Button second = d.getButton(DialogInterface.BUTTON_NEGATIVE);
        if (second != null) second.setTextColor(LAMBDA);   // both people alike; only "Keiner" stays quiet
        Button none = d.getButton(DialogInterface.BUTTON_NEUTRAL);
        if (none != null) {
            none.setTypeface(orbitron);
            none.setAllCaps(false);
            none.setTextColor(MUTED);
        }
    }

    private void answerWhose(int who) {
        Weighings.Weighing w = pendingWeigh;
        pendingWeigh = null;
        askDialog = null;
        if (w == null) return;
        if (who == Weighings.ASK) {
            rejectedWeigh = w;
            doneText = ScaleTexts.DISCARDED;
            refreshScale();
        } else {
            store(w, who, pendingLast);
        }
    }

    /** The person shown on the scale tab: her list, tiles and profile; Doc on every start. */
    private void showPerson(int who) {
        if (who == person) return;
        person = who;
        weighings = lists[who];
        profile = profiles[who];
        pressures = bpLists[who];
        if (bpAdapter != null) bpAdapter.notifyDataSetChanged();
        refreshBp();
        glucoses = gluLists[who];
        if (gluAdapter != null) gluAdapter.notifyDataSetChanged();
        refreshGlu();
        fasts = fastLists[who];
        refreshFast();
        if (tab == TAB_FAST) reloadFastPage();
        undoBar.setVisibility(View.GONE);   // an undo belongs to the list it came from
        ui.removeCallbacks(hideUndo);
        pickedWeighing = 0;                 // and so does a picked weigh-in: the other person starts at her newest
        paintPersons();
        if (scaleAdapter != null) scaleAdapter.notifyDataSetChanged();
        refreshScale();
        if (tab == TAB_HIST) refreshHist();
    }

    private void paintPersons() {
        // phi green (Doc, 21.11.2026: "probieren wir mal grün"): the shown person filled, the other outlined
        for (int i = 0; i < personChips.length; i++) if (personChips[i] != null) paintGreen(personChips[i], i == person);
        if (listTitle != null) listTitle.setText("MESSUNGEN · " + names[person].toUpperCase(java.util.Locale.GERMAN));
        // only those on are in the switch, and with one on there is none
        for (int i = 0; i < personChips.length; i++) {
            if (personChips[i] != null) personChips[i].setVisibility(on[i] ? View.VISIBLE : View.GONE);
        }
        if (personRow != null) personRow.setVisibility(Weighings.countOn(on) > 1 ? View.VISIBLE : View.GONE);
        for (int i = 0; i < bpPersonChips.length; i++) {
            if (bpPersonChips[i] == null) continue;
            paintGreen(bpPersonChips[i], i == person);
            bpPersonChips[i].setVisibility(on[i] ? View.VISIBLE : View.GONE);
        }
        if (bpPersonRow != null) bpPersonRow.setVisibility(Weighings.countOn(on) > 1 ? View.VISIBLE : View.GONE);
        if (bpTitle != null) bpTitle.setText("MESSUNGEN · " + names[person].toUpperCase(java.util.Locale.GERMAN));
        if (bpAdd != null) bpAdd.setVisibility(viewOnly() ? View.GONE : View.VISIBLE);
        if (gluAdd != null) gluAdd.setVisibility(viewOnly() ? View.GONE : View.VISIBLE);
        for (int i = 0; i < gluPersonChips.length; i++) {
            if (gluPersonChips[i] == null) continue;
            paintGreen(gluPersonChips[i], i == person);
            gluPersonChips[i].setVisibility(on[i] ? View.VISIBLE : View.GONE);
        }
        if (gluPersonRow != null) gluPersonRow.setVisibility(Weighings.countOn(on) > 1 ? View.VISIBLE : View.GONE);
        if (gluTitle != null) gluTitle.setText("MESSUNGEN · " + names[person].toUpperCase(java.util.Locale.GERMAN));
        for (int i = 0; i < histPersonChips.length; i++) {
            if (histPersonChips[i] == null) continue;
            paintGreen(histPersonChips[i], i == person);
            histPersonChips[i].setVisibility(on[i] ? View.VISIBLE : View.GONE);
        }
        if (histPersonRow != null) histPersonRow.setVisibility(Weighings.countOn(on) > 1 ? View.VISIBLE : View.GONE);
    }

    /** "Personen" in the settings: a person on or off; the last one on stays on. Her data is never touched. */
    private boolean togglePerson(int i) {
        if (member()) {   // the switch is Doc's (docfit_profile.active) - on her phone both stay as he set them
            Toast.makeText(this, "Personen stellt Doc ein.", Toast.LENGTH_SHORT).show();
            return false;
        }
        if (on[i] && Weighings.countOn(on) == 1) return false;
        on[i] = !on[i];
        prefs.edit().putBoolean("profile" + SLOTS[i] + "On", on[i]).apply();
        if (!on[person]) {
            showPerson(Weighings.firstOn(on));
        } else {
            paintPersons();
        }
        return true;
    }

    /**
     * "Zu …" in a weigh-in's waist and hip dialog (the long press until 23.11.2026): move it to the other person (a wrong
     * guess by weight), with "Rückgängig".
     */
    private void moveWeighing(int pos) {
        if (pos < 0 || pos >= weighings.size() || member()) return;   // a member's rows stay hers
        int from = person, to = 1 - person;
        if (!on[to]) return;   // the other one is switched off: nowhere to move it
        Weighings.Weighing w = weighings.get(pos);
        TextView msg = text(ScaleTexts.moveQuestion(w, names[to]), 16, TEXT, false);
        msg.setLineSpacing(0, 1.2f);
        msg.setPadding(dp(24), dp(10), dp(24), dp(6));
        AlertDialog d = dialog("Verschieben").setView(msg)
                .setPositiveButton("Zu " + names[to], (x, y) -> {
                    if (pos >= lists[from].size() || lists[from].get(pos) != w) return;   // the list changed meanwhile
                    lists[from].remove(pos);
                    int at = lists[to].insertByTime(w);
                    scaleAdapter.notifyItemRemoved(pos);
                    offerUndo("Zu " + names[to] + " verschoben", () -> {
                        if (at < lists[to].size() && lists[to].get(at) == w) lists[to].remove(at);
                        lists[from].insert(pos, w);
                        if (person == from) scaleAdapter.notifyItemInserted(Math.min(pos, weighings.size() - 1));
                        else scaleAdapter.notifyDataSetChanged();
                        refreshScale();
                    });
                    refreshScale();
                })
                .setNegativeButton("Abbrechen", null)
                .create();
        show(d);
    }

    /**
     * A result into a person's list (or completing her newest weigh-in), and the tab shows that person. {@code last}
     * false: the weight alone, saved at once while the scale still measures - no beep yet.
     */
    private void store(Weighings.Weighing w, int who, boolean last) {
        showPerson(who);
        if (pickedWeighing != 0) {   // a result from the scale always shows the newest again, no row framed
            pickedWeighing = 0;
            scaleAdapter.notifyDataSetChanged();
        }
        boolean followUp = last && savedEarly != 0 && savedEarly == w.time;
        Weighings.Added added = weighings.add(w);
        if (!last) savedEarly = added == Weighings.Added.NEW ? w.time : 0;
        else savedEarly = 0;
        switch (added) {
            case NEW:
                scaleAdapter.notifyItemInserted(0);
                scaleList.scrollToPosition(0);
                scaleHead.setOpen(true, true);
                if (last) confirm(true);
                break;
            case COMPLETED:
                scaleAdapter.notifyItemChanged(0);
                scaleHead.setOpen(true, true);
                if (last) confirm(true);
                break;
            default:
                if (followUp) confirm(true);   // the end changed nothing in the row saved before: still the beep
                break;
        }
        doneText = ScaleTexts.doneFor(names[who], added, w, last, followUp);
        refreshScale();
        if (Scales.address(w.scale).isEmpty() || !scales.needsName(w.scale)) return;
        askScaleName(w.scale, false);   // a scale DocFit has not seen yet: once, its name
    }

    /** The name of the scale a weigh-in came from, "" for none (an older weigh-in, an unnamed scale). */
    private String scaleNameOf(Weighings.Weighing w) {
        return w == null || !w.hasScale() ? "" : scales.name(w.scale);
    }

    /**
     * "Welche Waage ist das?" (Doc, 17.12.2026): the name of the scale with this address - tap "Dresden" / "Altea"
     * (those not given to another scale yet) or type one. "Später" leaves it unnamed, the next weigh-in from it asks
     * again. {@code rename}: from the settings, for a scale already known (an empty name takes the name away).
     */
    private void askScaleName(String address, boolean rename) {
        String a = Scales.address(address);
        if (a.isEmpty()) return;
        if (scaleNameDialog != null && scaleNameDialog.isShowing()) {
            if (!rename) return;   // already asking
            scaleNameDialog.dismiss();
        }
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(24), dp(4), dp(24), dp(12));
        TextView msg = text(rename ? ScaleTexts.RENAME_TEXT : ScaleTexts.NAME_TEXT, 15, TEXT, false);
        msg.setLineSpacing(0, 1.2f);
        box.addView(msg);
        EditText field = new EditText(this);
        field.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_CAP_WORDS);
        field.setFilters(new InputFilter[]{new InputFilter.LengthFilter(Scales.MAX_NAME)});
        field.setTypeface(orbitron);
        field.setTextSize(TypedValue.COMPLEX_UNIT_SP, 18);
        field.setTextColor(TEXT);
        field.setSingleLine(true);
        field.setHint("Name");
        field.setText(scales.name(a));
        field.setSelection(field.getText().length());
        List<String> offer = Scales.freeSuggestions(scales.all(), a);
        if (!offer.isEmpty()) {
            LinearLayout row = new LinearLayout(this);
            row.setOrientation(LinearLayout.HORIZONTAL);
            for (int i = 0; i < offer.size(); i++) {
                String word = offer.get(i);
                TextView c = text(word, 14, TEXT, true);
                c.setGravity(Gravity.CENTER);
                c.setMaxLines(1);
                paintPick(c, false);
                c.setOnClickListener(v -> {
                    field.setText(word);
                    field.setSelection(word.length());
                });
                LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(0, dp(44), 1f);
                cp.setMargins(i == 0 ? 0 : dp(4), 0, i == offer.size() - 1 ? 0 : dp(4), 0);
                row.addView(c, cp);
            }
            box.addView(row, topParams(14));
        }
        box.addView(field, topParams(8));
        AlertDialog d = dialog(rename ? ScaleTexts.RENAME_TITLE : ScaleTexts.NAME_TITLE).setView(box)
                .setPositiveButton("Speichern", (x, y) -> {
                    String n = Scales.cleanName(field.getText().toString());
                    if (n.isEmpty() && !rename) return;   // nothing typed: as "Später"
                    scales.setName(a, n);
                    afterScaleNamed();
                })
                .setNegativeButton(rename ? "Abbrechen" : "Später", null)
                .create();
        scaleNameDialog = d;
        show(d);
    }

    /**
     * The factor of a scale (Doc, 24.12.2026: a second scale reads ~20 % higher than the Dresden one, the reference):
     * typed with a decimal comma, 0,50 to 1,50; 1,00 = none. Saved, it is applied anew to every weigh-in from that
     * scale in every person's list (from what the scale measured), and Sync sends the changed rows by itself.
     */
    private void askScaleFactor(String address, List<List<Weighings.Weighing>> every) {
        String a = Scales.address(address);
        if (a.isEmpty()) return;
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(24), dp(4), dp(24), dp(8));
        // the field first, the explanation below it in a scroll view: with a big system font and the keyboard up the
        // text alone is taller than the dialog (on the Pixel, 24.12.2026, it pushed the field out of sight)
        EditText e = numberField(box, ScaleTexts.FACTOR_LABEL, Scales.formatFactor(scales.factor(a)), 6);
        e.setKeyListener(DigitsKeyListener.getInstance("0123456789,."));
        e.setRawInputType(InputType.TYPE_CLASS_NUMBER | InputType.TYPE_NUMBER_FLAG_DECIMAL);   // number pad, with ","
        e.setHint("z. B. 0,80");
        e.setHintTextColor(MUTED);
        e.setSelectAllOnFocus(true);
        TextView msg = text(ScaleTexts.factorText(ScaleTexts.meanMeasuredOhm(every, a)), 14, TEXT, false);
        msg.setLineSpacing(0, 1.2f);
        box.addView(msg, topParams(12));
        ScrollView scroll = new ScrollView(this);
        scroll.addView(box);
        AlertDialog d = dialog(ScaleTexts.factorTitle(scales.name(a), a)).setView(scroll)
                .setPositiveButton("Speichern", null)
                .setNegativeButton("Abbrechen", null).create();
        e.requestFocus();
        Window win = d.getWindow();
        if (win != null) win.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE);
        show(d);
        Button ok = d.getButton(DialogInterface.BUTTON_POSITIVE);
        e.setOnEditorActionListener((v, id, ev) -> ok.performClick());
        ok.setOnClickListener(v -> {
            double f = Scales.parseFactor(e.getText().toString());
            if (Double.isNaN(f) || !scales.setFactor(a, f)) {
                e.setError(ScaleTexts.FACTOR_ERROR);
                return;
            }
            int changed = 0;
            for (int i = 0; i < lists.length; i++) {   // a member's phone only touches her own list (Doc's is read-only)
                if (!member() || i == sync.memberPerson()) changed += lists[i].applyFactor(a, f);
            }
            d.dismiss();
            if (scaleAdapter != null) scaleAdapter.notifyDataSetChanged();
            refreshScale();
            if (tab == TAB_HIST) refreshHist();
            Toast.makeText(this, ScaleTexts.factorDone(f, changed), Toast.LENGTH_LONG).show();
        });
    }

    /** A scale got (or lost) its name: the labels in the list, on the card and in the course follow. */
    private void afterScaleNamed() {
        if (scaleAdapter != null) scaleAdapter.notifyDataSetChanged();
        refreshScale();
        if (tab == TAB_HIST) refreshHist();
    }

    private void refreshScale() {
        if (scaleState == null) return;
        String s;
        int color;
        int w = scale.statusWeight();
        boolean problem = false;   // something to fix: the compact bar shows it instead of the values, like a weigh-in
        if (!hasBluetoothPermission() || scale.status() == ScaleLink.Status.NO_PERMISSION && scale.isActive()) {
            s = "Bluetooth nicht erlaubt – hier tippen";
            color = UPSILON;
            problem = true;
        } else if (!scale.isActive()) {
            s = "";   // nothing happening: no line (Doc, 21.11.2026: "Stell dich auf die Waage" weg)
            color = MUTED;
        } else {
            switch (scale.status()) {
                case BLUETOOTH_OFF:
                    s = "Bluetooth ist aus – hier tippen zum Einschalten";
                    color = UPSILON;
                    problem = true;
                    break;
                case CONNECTING:
                    s = "Waage gefunden – verbinde …";
                    color = LAMBDA;
                    break;
                case WAITING:
                    s = "Verbunden – stell dich drauf …";
                    color = LAMBDA;
                    break;
                case SETTLING:
                    s = "Misst … " + Times.kg(w / 100.0);
                    color = LAMBDA;
                    break;
                case IMPEDANCE:
                    s = Times.kg(w / 100.0) + " – still stehen, misst Körperfett …";
                    color = LAMBDA;
                    break;
                case DONE:
                    s = doneText != null ? doneText : "Fertig ✓";
                    color = PHI;
                    break;
                default:
                    s = "";
                    color = TEXT;
            }
        }
        scaleState.setText(s);
        scaleState.setTextColor(color);
        scaleState.setVisibility(s.isEmpty() ? View.GONE : View.VISIBLE);
        boolean live = problem || scaleBusy();
        compactState.setText(s);
        compactState.setTextColor(color);
        compactState.setVisibility(live ? View.VISIBLE : View.INVISIBLE);
        compactPills.setVisibility(live ? View.INVISIBLE : View.VISIBLE);

        if (weighings.size() == 0) {
            resWeight.setText("–");
            resWeight.setTextColor(MUTED);
            resWhen.setText(ScaleTexts.when(null));
            for (Tile t : new Tile[]{tFat, tWater, tMuscle, tBmi, tWaist, tWhtr, tHip, tWhr}) t.show("–", null);
            showNote(ScaleTexts.note(null, profile), MUTED);
            fitBox.setVisibility(View.GONE);
            compactWhen.setText("");
            compactWeight.setText("–");
            compactFat.setText("–");
            compactFit.setText("–");
            compactFit.setTextColor(MUTED);
        } else {
            // the newest - or the weigh-in tapped in the list (Doc, 23.11.2026: "wenn es nur klickt, würde ich gerne
            // oben die Werte sehen, die zu dem Eintrag gehören"); the pill above says from when
            Weighings.Weighing last = weighings.get(shownWeighing());
            BodyComposition bc = BodyComposition.of(last, profile);
            FitnessScore fit = FitnessScore.of(last, profile);
            resWeight.setText(Times.kg(last.kg()));
            resWeight.setTextColor(LAMBDA);
            resWhen.setText(ScaleTexts.when(last, scaleNameOf(last)));   // "… · 07:12 UHR · ALTEA"
            Calendar when = Calendar.getInstance();
            when.setTimeInMillis(last.time);
            int age = profile.ageIn(when.get(Calendar.YEAR));
            if (bc.fatImplausible) tFat.implausible(Times.one(bc.fatPercent, "%"));
            else tFat.show(Times.one(bc.fatPercent, "%"), Ranges.fat(bc.fatPercent, profile.sex, age));
            tWater.show(Times.one(bc.waterPercent, "%"), Ranges.water(bc.waterPercent, profile.sex));
            tMuscle.show(Times.one(bc.muscleKg, "kg"), Ranges.muscle(bc.muscleKg, profile.heightCm, profile.sex));
            tBmi.show(Times.one(bc.bmi, ""), Double.isNaN(bc.bmi) ? null : Ranges.bmi(bc.bmi));
            showGirths(last);
            // a weight without a usable resistance says so plainly instead of four silent dashes - not while the scale
            // is still measuring it (the weight is saved at once, the resistance follows)
            boolean measuring = scale.isActive() && scale.status() == ScaleLink.Status.IMPEDANCE
                    && shownWeighing() == 0;
            String note = ScaleTexts.note(last, profile, measuring);
            showNote(note, note.equals(ScaleTexts.NOTE_NO_FAT) ? LAMBDA : MUTED);
            showFitness(fit);
            compactWhen.setText(ScaleTexts.whenShort(last));
            compactWeight.setText(Times.kg(last.kg()));
            compactFat.setText(bc.fatImplausible ? "?" : Times.one(bc.fatPercent, "%"));
            compactFit.setText(fit.score > 0 ? String.valueOf(fit.score) : "–");
            compactFit.setTextColor(fit.score > 0
                    ? ScoreBar.colorFor(fit.score, pal.scoreLow, pal.scoreMid, pal.scoreHigh) : MUTED);
        }
        scaleEmpty.setVisibility(weighings.size() == 0 ? View.VISIBLE : View.GONE);
    }

    /** The note under the score; gone when there is nothing to say. */
    private void showNote(String note, int color) {
        resNote.setText(note);
        resNote.setTextColor(color);
        resNote.setVisibility(note.isEmpty() ? View.GONE : View.VISIBLE);
    }

    /**
     * BAUCH and HÜFTE of the newest weigh-in ("+" = tap to enter them), BAUCH/GRÖSSE and BAUCH/HÜFTE made of them,
     * each with its range bar (Ranges: WHO 2008, Ashwell 2016).
     */
    private void showGirths(Weighings.Weighing last) {
        if (last.hasWaist()) {
            tWaist.show(Girths.cm(last.waistMm), Ranges.waist(last.waistMm, profile.sex));
        } else {
            tWaist.offer("+ Bauch eintragen");
        }
        if (last.hasHip()) {
            tHip.show(Girths.cm(last.hipMm), null);
            tHip.note.setText("für Bauch/Hüfte");   // no reading of its own
        } else {
            tHip.offer("+ Hüfte eintragen");
        }
        int whtr = Girths.waistToHeight(last.waistMm, profile.heightCm);
        if (whtr > 0) tWhtr.show(Girths.ratio(whtr), Ranges.waistToHeight(whtr));
        else tWhtr.offer(last.hasWaist() ? "Größe im Profil fehlt" : "+ Bauch eintragen");
        int whr = Girths.waistToHip(last.waistMm, last.hipMm);
        if (whr > 0) tWhr.show(Girths.ratio(whr), Ranges.waistToHip(whr, profile.sex));
        else tWhr.offer(last.hasWaist() ? "+ Hüfte eintragen" : "+ Bauch eintragen");
    }

    /** The ink of a value in the colour of its zone: green good, orange borderline, red high; plain without one. */
    private int zoneColor(Ranges.Scale s) {
        Ranges.Zone z = s == null ? null : s.zone();
        if (z == null) return TEXT;
        return z == Ranges.Zone.GOOD ? PHI : z == Ranges.Zone.BORDER ? pal.scoreMid : pal.alarm;
    }

    /**
     * One tile under the weight (Doc, 20.11.2026: "Wir müssen die Informationen immer in die jeweilige Kachel bringen
     * ... Und in jede Kachel so einen kleinen Slider"): label, value in the colour of its zone, the range bar and the
     * reference line - all in the shared pill.
     */
    private final class Tile {
        final TileInfo.Key key;
        final DigitsView value;
        final RangeBar bar;
        final TextView note;
        boolean offering;   // empty, showing "+ … eintragen"

        Tile(TileInfo.Key key, DigitsView value, RangeBar bar, TextView note) {
            this.key = key;
            this.value = value;
            this.bar = bar;
            this.note = note;
        }

        /**
         * A tap: the detail sheet with explanation and course (Doc, 20.11.2026); an empty Bauch / Hüfte tile goes
         * straight to the entry, the filled ones have "Ändern" in their sheet - always for the weigh-in on the card.
         */
        void tapped() {
            if (weighings.size() == 0) return;
            if (offering && TileInfo.typedIn(key)) editGirths(shownWeighing());
            else openInfo(key);
        }

        /** A value with its reading; without a value ("–") no bar and no line - nothing to read yet. */
        void show(String text, Ranges.Scale s) {
            offering = false;
            boolean has = s != null && s.hasValue();
            value.setText(text);
            value.setTextColor(has ? zoneColor(s) : TEXT);
            bar.setScale(has ? s : null);
            note.setText(has ? s.note : "");
            note.setTextColor(MUTED);
        }

        /**
         * A body fat that cannot be right (BodyComposition.fatImplausible, Doc, 21.11.2026): the number in orange, no
         * bar, and the line says what to do.
         */
        void implausible(String text) {
            offering = false;
            value.setText(text);
            value.setTextColor(pal.scoreMid);
            bar.setScale(null);
            note.setText("unplausibel – bitte wiederholen");
            note.setTextColor(pal.scoreMid);
        }

        /**
         * Nothing typed in yet: "–" and, where the bar would be, what to tap in λ (Doc, 20.11.2026, looking for where
         * to enter the hip: it must be obvious). The whole tile opens the dialog.
         */
        void offer(String what) {
            offering = true;
            value.setText("–");
            value.setTextColor(MUTED);
            bar.setScale(null);
            note.setText(what);
            note.setTextColor(what.startsWith("+") ? LAMBDA : MUTED);
        }
    }

    /**
     * The average bar over the fitness course (Doc, 09.12.2026: "die Bar, so wie sie da ist, oben drüber in bunt, aber
     * als Durchschnitt von allen"): the FITNESS card's ten segments, lit up to the mean of all the shown person's
     * weigh-ins with a score (the last segment in part), and "Ø 7,4 fit" in the colour of the mean on the bar's scale,
     * with how many weigh-ins it is made of.
     */
    private View fitnessMean(List<History.Point> all) {
        double mean = FitnessScore.mean(all);
        int color = ScoreBar.colorFor(mean, pal.scoreLow, pal.scoreMid, pal.scoreHigh);
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        LinearLayout head = new LinearLayout(this);
        head.setOrientation(LinearLayout.HORIZONTAL);
        head.setGravity(Gravity.CENTER_VERTICAL);
        TextView value = text(FitnessScore.meanLabel(mean), 20, color, true);
        value.setMaxLines(1);
        head.addView(value, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        TextView of = text(all.size() == 1 ? "aus 1 Messung" : "aus allen " + all.size() + " Messungen", 13, MUTED, false);
        of.setPadding(dp(8), 0, 0, 0);
        head.addView(of);
        box.addView(head);
        ScoreBar bar = new ScoreBar(this, pal.scoreLow, pal.scoreMid, pal.scoreHigh);
        bar.setLevel(mean);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(12));
        lp.topMargin = dp(6);
        box.addView(bar, lp);
        return box;
    }

    /**
     * A chart of fitness scores: the fixed scale 1 to 10 (not fitted to the points, so a 6 always stands at the same
     * height), each point and piece of line in its colour on the bar's red-to-green scale, whole scores bare.
     */
    private void fitnessChart(HistoryChart chart) {
        chart.setAxis(0.5, 10.5, 1, 4, 7, 10);
        chart.setTint(v -> ScoreBar.colorFor(v, pal.scoreLow, pal.scoreMid, pal.scoreHigh));
    }

    /**
     * The detail sheet of the FITNESS card (a tap on it, like the tiles): the score of the weigh-in on the card, the
     * average bar over all weigh-ins, the course of the score over every weigh-in that has one (computed with the
     * card's own FitnessScore.of, History.fitness), the five steps with the card's marked, and the disclaimer.
     */
    private void openFitness() {
        if (weighings.size() == 0) return;
        List<Weighings.Weighing> all = new ArrayList<>();
        for (int i = 0; i < weighings.size(); i++) all.add(weighings.get(i));
        List<History.Point> points = History.fitness(all, profile, this::scaleNameOf);
        if (points.isEmpty()) return;
        int score = FitnessScore.of(weighings.get(shownWeighing()), profile).score;

        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(20), 0, dp(20), dp(8));
        if (score > 0) {
            box.addView(text(FitnessScore.label(score), 20,
                    ScoreBar.colorFor(score, pal.scoreLow, pal.scoreMid, pal.scoreHigh), true));
        }
        box.addView(smallLabel("DURCHSCHNITT"), sectionParams(16));
        box.addView(fitnessMean(points), sectionParams(6));
        box.addView(smallLabel("VERLAUF"), sectionParams(16));
        HistoryChart chart = new HistoryChart(this, orbitron, LAMBDA, TEXT, MUTED, CARD,
                pal.scoreHigh, pal.scoreMid, pal.scoreLow);
        chart.setData(points, null, new ArrayList<>(), 0);
        chart.setFormat(FitnessScore::number, "");
        chart.setTipColor(BG);
        fitnessChart(chart);
        LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT,
                dp(170) + chart.statsHeight());
        cp.topMargin = dp(6);
        box.addView(chart, cp);
        if (points.size() == 1) box.addView(text(TileInfo.FEW, 12, MUTED, false), sectionParams(2));

        // the five steps from the top, each in the colour of its upper score, the card's own marked
        box.addView(smallLabel("STUFEN"), sectionParams(16));
        for (int top = 10; top >= 2; top -= 2) {
            LinearLayout row = new LinearLayout(this);
            row.setOrientation(LinearLayout.HORIZONTAL);
            row.setGravity(Gravity.CENTER_VERTICAL);
            GradientDrawable dot = new GradientDrawable();
            dot.setShape(GradientDrawable.OVAL);
            dot.setColor(ScoreBar.colorFor(top, pal.scoreLow, pal.scoreMid, pal.scoreHigh));
            dot.setSize(dp(10), dp(10));
            boolean here = score == top || score == top - 1;
            TextView w = text(FitnessScore.word(top) + (here ? "  ← jetzt" : ""), 14, here ? TEXT : MUTED, here);
            w.setCompoundDrawablesRelativeWithIntrinsicBounds(dot, null, null, null);
            w.setCompoundDrawablePadding(dp(8));
            row.addView(w, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
            row.addView(text((top - 1) + "–" + top, 14, here ? TEXT : MUTED, false));
            box.addView(row, sectionParams(4));
        }
        box.addView(text(FitnessScore.DISCLAIMER, 12, MUTED, false), sectionParams(16));

        ScrollView scroll = new ScrollView(this);
        scroll.setOnScrollChangeListener((sv, x, y, ox, oy) -> HistoryChart.letGoAll());
        scroll.addView(box);
        show(dialog("Fitness").setView(scroll).setNegativeButton("Schließen", null).create());
    }

    /** The score block under the tiles; without a score only the short hint why. */
    private void showFitness(FitnessScore f) {
        fitBox.setVisibility(View.VISIBLE);
        boolean has = f.score > 0;
        fitHead.setVisibility(has ? View.VISIBLE : View.GONE);
        fitBar.setVisibility(has ? View.VISIBLE : View.GONE);
        fitNote.setVisibility(has ? View.VISIBLE : View.GONE);
        // with a score only the bar, its word and the disclaimer - what the values mean stands in their tiles (Doc,
        // 20.11.2026: "Den Text unter ‚8 fit' weg ... das steht ja schon oben"); without one the hint why
        fitText.setText(f.text);
        fitText.setTextColor(MUTED);
        fitText.setVisibility(has ? View.GONE : View.VISIBLE);
        if (!has) return;
        int color = ScoreBar.colorFor(f.score, pal.scoreLow, pal.scoreMid, pal.scoreHigh);
        fitNumber.setText(String.valueOf(f.score));
        fitNumber.setTextColor(color);
        fitWord.setText(FitnessScore.word(f.score));
        fitWord.setTextColor(color);
        fitBar.setScore(f.score);
    }

    /** Height, birth year and sex - empty until Doc types them, stored on the phone and synced (docfit_profile). */
    private void editProfile() {
        if (refuseViewOnly()) return;
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(24), dp(4), dp(24), 0);
        box.addView(text("Für Körperfett, Wasser, Muskel, BMI und Bauch/Größe. Gespeichert auf diesem Smartphone und, "
                + "angemeldet unter Einstellungen › Sync, in deiner privaten Online-Ablage – nur dein Konto kommt dran.", 14,
                MUTED, false));
        EditText height = numberField(box, "GRÖSSE IN CM", profile.hasHeight() ? String.valueOf(profile.heightCm) : "", 3);
        EditText year = numberField(box, "GEBURTSJAHR", profile.birthYear >= Profile.MIN_YEAR
                ? String.valueOf(profile.birthYear) : "", 4);
        TextView label = smallLabel("GESCHLECHT");
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(16);
        box.addView(label, lp);
        final char[] sex = {profile.sex};
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        TextView male = chip("männlich"), female = chip("weiblich");
        Runnable paint = () -> {
            paintChip(male, sex[0] == Profile.MALE);
            paintChip(female, sex[0] == Profile.FEMALE);
        };
        male.setOnClickListener(v -> {
            sex[0] = Profile.MALE;
            paint.run();
        });
        female.setOnClickListener(v -> {
            sex[0] = Profile.FEMALE;
            paint.run();
        });
        paint.run();
        LinearLayout.LayoutParams c1 = new LinearLayout.LayoutParams(0, dp(44), 1f);
        c1.rightMargin = dp(5);
        LinearLayout.LayoutParams c2 = new LinearLayout.LayoutParams(0, dp(44), 1f);
        c2.leftMargin = dp(5);
        row.addView(male, c1);
        row.addView(female, c2);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(6);
        box.addView(row, lp);

        AlertDialog d = dialog(person == 0 ? "Profil" : "Profil · " + names[person])
                .setView(box)
                .setPositiveButton("Speichern", null)   // set below, so a wrong entry keeps the dialog open
                .setNegativeButton("Abbrechen", null)
                .create();
        show(d);
        d.getButton(DialogInterface.BUTTON_POSITIVE).setOnClickListener(v -> {
            int h = number(height), y = number(year);
            int thisYear = Calendar.getInstance().get(Calendar.YEAR);
            if (h != 0 && (h < Profile.MIN_HEIGHT || h > Profile.MAX_HEIGHT)) {
                height.setError("zwischen " + Profile.MIN_HEIGHT + " und " + Profile.MAX_HEIGHT + " cm");
                return;
            }
            if (y != 0 && (y < Profile.MIN_YEAR || y > thisYear)) {
                year.setError("vierstellig, zwischen " + Profile.MIN_YEAR + " und " + thisYear);
                return;
            }
            profile = new Profile(h, y, sex[0]);
            profiles[person] = profile;
            profile.save(prefs, SLOTS[person]);
            d.dismiss();
            scaleAdapter.notifyDataSetChanged();
            refreshScale();
            paintSteps();   // the height gives the step length: the distances follow
            paintStepsHead();
            relistStepDays();
        });
    }

    /** The row of the weigh-in the scale card shows: the picked one, else the newest (0). */
    private int shownWeighing() {
        return weighings.shownIndex(pickedWeighing);
    }

    /**
     * A tap on a weigh-in in MESSUNGEN: the card shows its values (Doc, 23.11.2026: "wenn es nur klickt, würde ich
     * gerne oben die Werte sehen, die zu dem Eintrag gehören"); the picked one again, or the newest, brings the newest
     * back. A card pushed away comes down, so the values are in sight.
     */
    private void pickWeighing(int pos) {
        if (pos < 0 || pos >= weighings.size()) return;
        int before = shownWeighing();
        pickedWeighing = weighings.pickAfterTap(pickedWeighing, pos);
        int after = shownWeighing();
        scaleAdapter.notifyItemChanged(before);
        if (after != before) scaleAdapter.notifyItemChanged(after);
        refreshScale();
        scaleHead.setOpen(true, true);
    }

    /**
     * Waist and hip for one weigh-in (Doc, 20.11.2026: "Zum Eingeben brauchen wir noch irgendwo ein Feld für
     * Bauchumfang", "ja, bitte auch ein Feld für Hüftumfang"): cm with one decimal, either field may stay empty. Opened
     * by a long press on a row of MESSUNGEN (Doc, 23.11.2026: "Das müssen wir auf langes Klicken machen"), or on BAUCH /
     * HÜFTE for the weigh-in on the card. Stored with that weigh-in only. "Zu …" moves the weigh-in to the other person
     * (the long press did that before), if she is switched on.
     * A weigh-in without a hip gets this person's last hip in the field (Doc, 23.11.2026: "defaultmäßig beim Hüftumfang
     * ... einsetzen"), selected on focus so a new value simply types over it; emptied, the weigh-in keeps no hip.
     */
    private void editGirths(int pos) {
        if (pos < 0 || pos >= weighings.size() || refuseViewOnly()) return;
        Weighings.Weighing w = weighings.get(pos);
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(24), dp(4), dp(24), dp(8));
        box.addView(text("Messung vom " + Times.day(w.time) + ", " + Times.clock(w.time) + " Uhr. In cm, z. B. 94,5 – "
                + "leer lassen, was nicht gemessen ist.", 14, MUTED, false));
        EditText waist = cmField(box, "BAUCHUMFANG IN CM", w.waistMm);
        box.addView(text("in der Mitte zwischen unterster Rippe und Beckenkamm, nach dem Ausatmen", 12, MUTED, false));
        EditText hip = cmField(box, "HÜFTUMFANG IN CM", weighings.hipForField(w));
        if (!w.hasHip()) hip.setSelectAllOnFocus(true);
        box.addView(text("an der breitesten Stelle des Gesäßes", 12, MUTED, false));
        // and the same as a sketch (Doc, 20.11.2026: "mach bitte ein Bild drunter, so eine Art Skizze")
        GirthSketch sketch = new GirthSketch(this, orbitron, MUTED, LAMBDA, PHI, "Bauch", "Hüfte");
        LinearLayout.LayoutParams sp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(150));
        sp.topMargin = dp(10);
        box.addView(sketch, sp);
        ScrollView scroll = new ScrollView(this);
        scroll.addView(box);
        AlertDialog.Builder db = dialog("Bauch und Hüfte")
                .setView(scroll)
                .setPositiveButton("Speichern", null)   // set below, so a wrong entry keeps the dialog open
                .setNegativeButton("Abbrechen", null);
        int other = 1 - person;
        if (on[other] && !member()) {
            db.setNeutralButton("Zu " + names[other], (x, y) -> moveWeighing(weighings.indexOf(w.time)));
        }
        AlertDialog d = db.create();
        waist.requestFocus();
        Window win = d.getWindow();
        if (win != null) win.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE);
        show(d);
        d.getButton(DialogInterface.BUTTON_POSITIVE).setOnClickListener(v -> {
            String range = "zwischen " + Girths.MIN_MM / 10 + " und " + Girths.MAX_MM / 10 + " cm, z. B. 94,5";
            int a = Girths.parseMm(waist.getText().toString()), b = Girths.parseMm(hip.getText().toString());
            if (a < 0) {
                waist.setError(range);
                return;
            }
            if (b < 0) {
                hip.setError(range);
                return;
            }
            int row = weighings.setGirths(w.time, a, b);
            d.dismiss();
            if (row >= 0) scaleAdapter.notifyItemChanged(row);
            refreshScale();
        });
    }

    /** A field for a circumference: digits with a decimal comma (or point), on the phone's number pad. */
    private EditText cmField(LinearLayout box, String label, int mm) {
        EditText e = numberField(box, label, Girths.field(mm), 6);
        e.setKeyListener(DigitsKeyListener.getInstance("0123456789,."));
        e.setRawInputType(InputType.TYPE_CLASS_NUMBER | InputType.TYPE_NUMBER_FLAG_DECIMAL);   // number pad, with ","
        e.setHint("z. B. 94,5");
        e.setHintTextColor(MUTED);
        return e;
    }

    /** The number in a field: 0 when empty, -1 when it is no number. */
    private static int number(EditText e) {
        String s = e.getText().toString().trim();
        if (s.isEmpty()) return 0;
        try {
            return Integer.parseInt(s);
        } catch (NumberFormatException x) {
            return -1;
        }
    }

    // ---------- the screen ----------

    private int dp(float v) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()));
    }

    private GradientDrawable round(int color, float radiusDp) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(color);
        g.setCornerRadius(dp(radiusDp));
        return g;
    }

    private TextView text(String s, float sp, int color, boolean orb) {
        TextView t = new TextView(this);
        t.setText(s);
        t.setTextSize(TypedValue.COMPLEX_UNIT_SP, sp);
        t.setTextColor(color);
        if (orb) t.setTypeface(orbitron);
        return t;
    }

    private Button button(String s, int color) {
        Button b = new Button(this);
        b.setText(s);
        b.setAllCaps(false);
        b.setTypeface(orbitron);
        b.setTextSize(TypedValue.COMPLEX_UNIT_SP, 17);
        b.setTextColor(pal.onPhi);
        b.setBackground(round(color, 14));
        b.setStateListAnimator(null);
        return b;
    }

    /**
     * A button in the row height of the person switch above it ("+ Messung eintragen", "Omron koppeln"): BUTTON_HEIGHT
     * (set by its layout), BUTTON_SP and BUTTON_RADIUS like the person chips, no padding of the theme that would push
     * the word out of the flat button.
     */
    private Button rowButton(String s, int color) {
        Button b = button(s, color);
        b.setTextSize(TypedValue.COMPLEX_UNIT_SP, BUTTON_SP);
        b.setBackground(round(color, BUTTON_RADIUS));
        b.setPadding(dp(8), 0, dp(8), 0);
        b.setMinHeight(0);
        b.setMinimumHeight(0);
        b.setMaxLines(1);
        return b;
    }

    private TextView chip(String s) {
        TextView t = text(s, 15, MUTED, true);
        t.setGravity(Gravity.CENTER);
        return t;
    }

    private void paintChip(TextView t, boolean on) {
        t.setBackground(round(on ? pal.chipOn : CARD, 11));
        t.setTextColor(on ? pal.chipOnInk : MUTED);
    }

    /** A person chip in phi green: filled when on (shown, or switched on in the settings), else outlined. */
    private void paintGreen(TextView t, boolean on) {
        GradientDrawable g = round(on ? PHI : 0x00000000, BUTTON_RADIUS);
        g.setStroke(Math.max(1, dp(1)), PHI);
        t.setBackground(g);
        t.setTextColor(on ? pal.onPhi : PHI);
    }

    /**
     * A choice among a few below the tabs - the colour schemes in the settings and the exercise on the stopwatch tab:
     * the chosen one phi green, the others a neutral grey outline (Doc, 21.11.2026: the tab row is orange, everything
     * below it green).
     */
    private void paintPick(TextView t, boolean on) {
        if (on) {
            paintGreen(t, true);
            return;
        }
        GradientDrawable g = round(0x00000000, 10);
        g.setStroke(Math.max(1, dp(1)), MUTED);
        t.setBackground(g);
        t.setTextColor(pal.iconIdle);
    }

    // DocFit's pills: rounded boxes in the card colour with a small label above the value - one style for the weight,
    // the tiles (KÖRPERFETT, WASSER, ... BAUCH/GRÖSSE) and the compact bar (Doc, 19.11.2026: "Der Einzige, der keine
    // Pille hat, ist Gewicht"; the weight's label is the date and time of the weigh-in, not "Gewicht"). They stand
    // right on the page, no card around them (Doc, 20.11.2026: "erst die große Kachel, wo alles drin ist, dann noch
    // kleine Kacheln darin").
    private static final float PILL_RADIUS = 12, PILL_LABEL_SP = 11, PILL_SPACING = 0.08f;
    private static final int PILL_GAP = 6;

    private TextView pillLabel(String s) {
        TextView l = text(s, PILL_LABEL_SP, MUTED, true);
        l.setLetterSpacing(PILL_SPACING);
        l.setMaxLines(1);
        l.setGravity(Gravity.CENTER_HORIZONTAL);
        // a long label ("BAUCH/GRÖSSE" with a big system font) gets a little smaller instead of being cut
        l.setAutoSizeTextTypeUniformWithConfiguration(8, (int) PILL_LABEL_SP, 1, TypedValue.COMPLEX_UNIT_SP);
        return l;
    }

    /** A value in its pill: a rounded box in the card colour on the page, the small label above, the value below. */
    private LinearLayout pill(TextView label, DigitsView value, int valueHeightDp) {
        LinearLayout t = new LinearLayout(this);
        t.setOrientation(LinearLayout.VERTICAL);
        t.setGravity(Gravity.CENTER_HORIZONTAL);
        t.setBackground(round(CARD, PILL_RADIUS));
        t.setPadding(dp(6), dp(6), dp(6), dp(6));
        t.addView(label, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        t.addView(value, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(valueHeightDp)));
        return t;
    }

    /** Pills keep a small gap above and to their left neighbour; the outer ones line up with the page margin. */
    private LinearLayout.LayoutParams pillParams(int width, float weight, boolean first) {
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(width, ViewGroup.LayoutParams.WRAP_CONTENT, weight);
        lp.setMargins(first ? 0 : dp(PILL_GAP), dp(PILL_GAP), 0, 0);
        return lp;
    }

    /** The small Orbitron label above a field or a section of a dialog. */
    private TextView smallLabel(String s) {
        TextView l = text(s, 12, MUTED, true);
        l.setLetterSpacing(0.1f);
        return l;
    }

    private EditText numberField(LinearLayout box, String label, String value, int maxLen) {
        TextView l = smallLabel(label);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(16);
        box.addView(l, lp);
        EditText e = new EditText(this);
        e.setInputType(InputType.TYPE_CLASS_NUMBER);
        e.setFilters(new InputFilter[]{new InputFilter.LengthFilter(maxLen)});
        e.setTypeface(orbitron);
        e.setTextSize(TypedValue.COMPLEX_UNIT_SP, 18);
        e.setTextColor(TEXT);
        e.setText(value);
        e.setSingleLine(true);
        box.addView(e, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        return e;
    }

    /** A dialog in the scheme (dark, or light on Hell) with the title in Orbitron. */
    private AlertDialog.Builder dialog(String title) {
        TextView t = text(title, 18, LAMBDA, true);
        t.setPadding(dp(24), dp(20), dp(24), dp(4));
        int style = pal.light ? android.R.style.Theme_DeviceDefault_Light_Dialog_Alert
                : android.R.style.Theme_DeviceDefault_Dialog_Alert;
        return new AlertDialog.Builder(this, style).setCustomTitle(t);
    }

    private void show(AlertDialog d) {
        d.show();
        for (int which : new int[]{DialogInterface.BUTTON_POSITIVE, DialogInterface.BUTTON_NEGATIVE}) {
            Button b = d.getButton(which);
            if (b == null) continue;
            b.setTypeface(orbitron);
            b.setAllCaps(false);
            b.setTextColor(which == DialogInterface.BUTTON_POSITIVE ? LAMBDA : MUTED);
        }
    }

    /** One cell of the tab bar: an icon, centred, with its name for TalkBack. */
    private ImageView tabIcon(int drawable, String name, View.OnClickListener onTap) {
        ImageView t = new ImageView(this);
        t.setImageResource(drawable);
        t.setScaleType(ImageView.ScaleType.FIT_CENTER);
        t.setPadding(0, dp(7), 0, dp(7));   // a 22 dp icon in the 36 dp cell
        t.setContentDescription(name);
        t.setOnClickListener(onTap);
        return t;
    }

    /**
     * The shown tab: the icon on lambda orange, the chosen-chip colours of the scheme (Doc, 21.11.2026: not green like
     * Doc | …); the others a little brighter than muted (pal.iconIdle).
     */
    private void paintTab(ImageView t, boolean on) {
        t.setBackground(on ? round(pal.chipOn, 11) : null);
        t.setColorFilter(on ? pal.chipOnInk : pal.iconIdle);
        t.setSelected(on);
    }

    private void showTab(int which) {
        if (which == TAB_FAST && tab != TAB_FAST) backTab = tab;
        if (which != tab) stopFireworks();   // the fireworks belong to the page they went off on
        if (which != TAB_WATCH && pickedRun != 0) {
            pickedRun = 0;
            if (adapter != null) adapter.notifyDataSetChanged();
            paintKinds();
        }
        tab = which;
        prefs.edit().putInt("tab", which).apply();
        watchPage.setVisibility(which == TAB_WATCH ? View.VISIBLE : View.GONE);
        scalePage.setVisibility(which == TAB_SCALE ? View.VISIBLE : View.GONE);
        bpPage.setVisibility(which == TAB_BP ? View.VISIBLE : View.GONE);
        gluPage.setVisibility(which == TAB_GLU ? View.VISIBLE : View.GONE);
        histPage.setVisibility(which == TAB_HIST ? View.VISIBLE : View.GONE);
        if (which == TAB_HIST) refreshHist();
        stepsPage.setVisibility(which == TAB_STEPS ? View.VISIBLE : View.GONE);
        if (which == TAB_STEPS) {
            paintStepsAsk();
            paintStepsHead();   // the profile's height may have changed meanwhile (the distance)
            relistStepDays();
            ui.post(this::askStepsOnce);
            if (resumed) celebrate(stepParty.opened(LocalDate.now()));   // 10,000 reached: once a day (onResume too)
        }
        fastPage.setVisibility(which == TAB_FAST ? View.VISIBLE : View.GONE);
        if (which == TAB_FAST) {
            openFasting();
            reloadFastPage();
        }
        allowTurn();
        paintTab(tabWatch, which == TAB_WATCH);   // in the fasting view none is lit
        paintTab(tabSteps, which == TAB_STEPS);
        paintTab(tabScale, which == TAB_SCALE);
        paintTab(tabBp, which == TAB_BP);
        paintTab(tabGlu, which == TAB_GLU);
        paintTab(tabHist, which == TAB_HIST);
        undoBar.setVisibility(View.GONE);   // an undo belongs to the list it came from
        ui.removeCallbacks(hideUndo);
        if (which == TAB_WATCH) listenIfAllowed();
        else if (listener != null) listener.stop();   // scale and fasting tab: voice control off
        updateStepsLive();   // the "Schritte" tab counts along only while on screen
        updateScale();
        updateBp();
        refresh();
    }

    private View build() {
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(BG);
        LinearLayout col = new LinearLayout(this);
        frame = col;
        col.setOrientation(LinearLayout.VERTICAL);
        col.setPadding(dp(PAGE_SIDE), dp(12), dp(PAGE_SIDE), dp(12));
        root.addView(col, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        // no title row any more (Doc, 21.11.2026: the header with "DocFit" and the gear took far too much room), and the
        // tabs are icons: stopwatch, footprints (Schritte, 30.11.2026), scale, heart, drop, chart and the gear - cells of
        // exactly the same width, TAB_HEIGHT high
        // ("das Zahnrad rechts sieht komisch aus"); the shown tab sits on lambda orange (paintTab)
        // while the shown person fasts: a slim banner on top, "Fasten · Tag 3 von 5 · 62 h" and "Beenden", and under it
        // the hint card when a value is low (refreshFast)
        fastBanner = new LinearLayout(this);
        fastBanner.setOrientation(LinearLayout.HORIZONTAL);
        fastBanner.setGravity(Gravity.CENTER_VERTICAL);
        fastBanner.setBackground(round(CARD, 12));
        fastBanner.setPadding(dp(12), dp(4), dp(4), dp(4));
        fastBannerText = text("", 13, TEXT, true);
        fastBannerText.setMaxLines(1);
        fastBannerText.setAutoSizeTextTypeUniformWithConfiguration(9, 13, 1, TypedValue.COMPLEX_UNIT_SP);
        fastBannerText.setOnClickListener(v -> showTab(TAB_FAST));
        fastBanner.addView(fastBannerText, new LinearLayout.LayoutParams(0, dp(32), 1f));
        fastBannerText.setGravity(Gravity.CENTER_VERTICAL);
        TextView endFast = text("Beenden", 13, pal.chipOnInk, true);
        endFast.setGravity(Gravity.CENTER);
        endFast.setPadding(dp(12), 0, dp(12), 0);
        endFast.setBackground(round(pal.chipOn, 9));
        endFast.setOnClickListener(v -> {
            if (fasts.active() != null) endFast(fasts.active());
        });
        fastBanner.addView(endFast, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(30)));
        fastBanner.setVisibility(View.GONE);
        LinearLayout.LayoutParams bl = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        bl.bottomMargin = dp(6);
        col.addView(fastBanner, bl);
        fastWarn = text("", 13, TEXT, false);
        fastWarn.setPadding(dp(12), dp(8), dp(12), dp(8));
        fastWarn.setLineSpacing(0, 1.15f);
        fastWarn.setVisibility(View.GONE);
        col.addView(fastWarn, bl);

        LinearLayout tabs = new LinearLayout(this);
        tabBar = tabs;
        tabs.setOrientation(LinearLayout.HORIZONTAL);
        tabs.setGravity(Gravity.CENTER_VERTICAL);
        tabs.setBackground(round(CARD, 14));
        tabs.setPadding(dp(3), dp(3), dp(3), dp(3));
        tabWatch = tabIcon(R.drawable.ic_tab_timer, "Stoppuhr", v -> showTab(TAB_WATCH));
        tabSteps = tabIcon(R.drawable.ic_tab_steps, "Schritte", v -> showTab(TAB_STEPS));
        tabScale = tabIcon(R.drawable.ic_tab_scale, "Waage", v -> showTab(TAB_SCALE));
        tabBp = tabIcon(R.drawable.ic_tab_heart, "Blutdruck", v -> showTab(TAB_BP));
        tabGlu = tabIcon(R.drawable.ic_tab_drop, "Blutzucker", v -> showTab(TAB_GLU));
        tabHist = tabIcon(R.drawable.ic_tab_chart, "Verlauf", v -> showTab(TAB_HIST));
        ImageView gear = tabIcon(R.drawable.ic_tab_settings, "Einstellungen", v -> openSettings());
        paintTab(gear, false);   // the gear opens a dialog, it is never "the shown tab"
        for (ImageView t : new ImageView[]{tabWatch, tabSteps, tabScale, tabBp, tabGlu, tabHist, gear}) {
            tabs.addView(t, new LinearLayout.LayoutParams(0, dp(TAB_HEIGHT), 1f));
        }
        col.addView(tabs, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));

        FrameLayout pages = new FrameLayout(this);
        watchPage = buildWatchPage();
        scalePage = buildScalePage();
        pages.addView(watchPage, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        pages.addView(scalePage, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        bpPage = buildBpPage();
        pages.addView(bpPage, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        gluPage = buildGluPage();
        pages.addView(gluPage, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        histPage = buildHistPage();
        pages.addView(histPage, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        stepsPage = buildStepsPage();
        pages.addView(stepsPage, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        fastPage = new FrameLayout(this);
        fastPage.setBackgroundColor(BG);
        LinearLayout fastCol = new LinearLayout(this);
        fastCol.setOrientation(LinearLayout.VERTICAL);
        fastHead = new LinearLayout(this);
        fastHead.setOrientation(LinearLayout.VERTICAL);
        fastHead.setPadding(0, dp(10), 0, dp(6));
        fastCol.addView(fastHead, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        fastWebBox = new FrameLayout(this);
        fastCol.addView(fastWebBox, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        fastPage.addView(fastCol, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        pages.addView(fastPage, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        // the fireworks on top of every page - never clickable, gone while nothing plays
        fireworks = new FireworksView(this);
        pages.addView(fireworks, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        pagesBox = pages;
        col.addView(pages, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));

        // "Gelöscht … Rückgängig", for a few seconds after a swipe
        LinearLayout bar = new LinearLayout(this);
        bar.setOrientation(LinearLayout.HORIZONTAL);
        bar.setGravity(Gravity.CENTER_VERTICAL);
        bar.setBackground(round(CARD, 12));
        bar.setPadding(dp(16), dp(4), dp(8), dp(4));
        undoText = text("", 14, TEXT, false);
        bar.addView(undoText, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        TextView undoBtn = text("Rückgängig", 14, LAMBDA, true);
        undoBtn.setPadding(dp(12), dp(14), dp(12), dp(14));
        bar.addView(undoBtn);
        bar.setVisibility(View.GONE);
        FrameLayout.LayoutParams fl = new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.BOTTOM);
        fl.setMargins(dp(16), 0, dp(16), dp(16));
        root.addView(bar, fl);
        undoBar = bar;
        bar.setTag(undoBtn);
        return root;
    }

    /**
     * The fasting page (web/fasting/ in the APK's assets) in a WebView, made the first time the tab opens. JavaScript for
     * the charts, DOM storage for the chosen measure; no file or content access beyond the assets, and the page loads
     * nothing from the net (the app's internet permission is only for Sync) - its workbook data never leave the phone.
     * Debug builds can be inspected from the Mac (chrome://inspect).
     */
    private void openFasting() {
        if (fastWeb != null) return;
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        fastWeb = new WebView(this);
        fastWeb.setBackgroundColor(BG);
        WebSettings s = fastWeb.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);    // file:///android_asset stays readable
        s.setAllowContentAccess(false);
        // the page asks for the scheme and for the fasts recorded in DocFit (FastLive)
        fastWeb.addJavascriptInterface(new FastingBridge(pal.key, () -> liveFastsJson), "DocFitApp");
        fastWeb.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !"file".equals(request.getUrl().getScheme());   // nothing outside the page
            }
        });
        fastWebBox.addView(fastWeb, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        liveFastsJson = buildLiveJson();
        fastWeb.loadUrl(FASTING_PAGE);
    }

    /** The exercise chip tapped: remembered, and the time stopped next is filed under it. */
    /**
     * An exercise chip: with a time selected in ZEITEN it moves that time to this exercise (Doc, 26.11.2026: "den Wert
     * selektieren und oben die Tasten drücken, bringt den in die andere Kategorie"), with "Rückgängig"; otherwise it
     * chooses the exercise of the next time.
     */
    private void chooseKind(String k) {
        int at = pickedRun == 0 ? -1 : entries.indexOf(pickedRun);
        if (at >= 0) {
            Entries.Entry old = entries.get(at);
            if (!k.equals(old.kind) && !Entries.canMove(old, k)) {   // a time never becomes a set, nor a set a time
                note((old.isCounted() ? "Wiederholungen nur zu " : "Zeiten nur zu ") + kindsOf(old.isCounted()));
                return;
            }
            pickedRun = 0;
            if (!k.equals(old.kind)) {
                entries.replace(at, Entries.withKind(old, k));   // it leaves this list for the other one
                offerUndo(Times.day(old.start) + " → " + k, () -> {
                    int i = entries.indexOf(old.start);
                    if (i >= 0) {
                        entries.replace(i, old);
                        relist();
                    }
                });
            }
            relist();
            paintKinds();
            return;
        }
        pickedRun = 0;
        if (k.equals(kind)) return;
        if (runStart != 0 && Entries.counted(k)) {   // never lose a running time (Doc, 26.11.2026)
            note("Erst die Uhr stoppen");
            return;
        }
        kind = k;
        prefs.edit().putString("kind", k).apply();
        loadSet();
        relist();   // the list below follows the chip: only this exercise's times or sets
        list.scrollToPosition(0);
        refresh();
    }

    /** A tap on a time in ZEITEN selects it (the chips then show and change its exercise); a second tap lets go. */
    private void pickRun(int pos) {
        int at = entryAt(pos);
        if (at < 0 || member()) return;   // Doc's times: nothing to move on her phone
        long start = entries.get(at).start;
        pickedRun = pickedRun == start ? 0 : start;
        adapter.notifyDataSetChanged();
        paintKinds();
    }

    private void paintKinds() {
        int at = pickedRun == 0 ? -1 : entries.indexOf(pickedRun);
        if (at < 0) pickedRun = 0;
        Entries.Entry picked = at >= 0 ? entries.get(at) : null;
        // with a time selected the chips show ITS exercise; otherwise the one for the next time
        String shown = picked != null ? picked.kind : kind;
        boolean running = runStart != 0;
        for (int i = 0; i < kindChips.length; i++) {
            if (kindChips[i] == null) continue;
            String k = Entries.KINDS[i];
            // the second row is green, the top row orange (Doc, 21.11.2026): the chosen exercise phi green, the other a
            // neutral grey outline - both alike, no colour of their own
            paintPick(kindChips[i], k.equals(shown));
            // dimmed: where the selected entry cannot go (a time to a counted exercise, a set to a timed one), and the
            // counted exercises while the clock runs
            boolean off = picked != null ? !k.equals(shown) && !Entries.canMove(picked, k) : running && Entries.counted(k);
            kindChips[i].setAlpha(off ? 0.35f : 1f);
        }
        // the move chips: of the selected set, else of the exercise of the next set (none while a time runs)
        String moveKind = picked != null ? (picked.isCounted() ? picked.kind : "") : counting() ? kind : "";
        paintMoves(moveKind, picked != null ? picked.move : move());
        if (pickHint != null) {
            String h = hintNote != null ? hintNote
                    : picked != null ? Times.day(picked.start) + " ausgewählt – oben die Übung tippen" : "";
            pickHint.setText(h);
            pickHint.setVisibility(h.isEmpty() ? View.GONE : View.VISIBLE);
        }
    }

    /**
     * A number between a big "–" and "+" (finger-sized, the quiet style of "Reset"): the repetitions and the weight of
     * a counted exercise.
     */
    private LinearLayout stepRow(DigitsView value, int heightDp, int buttonDp, String less, String more,
                                 Runnable down, Runnable up) {
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setGravity(Gravity.CENTER_VERTICAL);
        row.setBaselineAligned(false);
        Button minus = button("–", CARD), plus = button("+", CARD);
        for (Button b : new Button[]{minus, plus}) {
            b.setTextColor(LAMBDA);
            b.setTextSize(TypedValue.COMPLEX_UNIT_SP, 28);
            b.setPadding(0, 0, 0, 0);
            b.setIncludeFontPadding(false);
        }
        minus.setContentDescription(less);
        plus.setContentDescription(more);
        minus.setOnClickListener(v -> down.run());
        plus.setOnClickListener(v -> up.run());
        row.addView(minus, new LinearLayout.LayoutParams(dp(72), dp(buttonDp)));
        LinearLayout.LayoutParams vp = new LinearLayout.LayoutParams(0, dp(heightDp), 1f);
        vp.leftMargin = dp(8);
        vp.rightMargin = dp(8);
        row.addView(value, vp);
        row.addView(plus, new LinearLayout.LayoutParams(dp(72), dp(buttonDp)));
        return row;
    }

    private View buildWatchPage() {
        LinearLayout page = new LinearLayout(this);
        page.setOrientation(LinearLayout.VERTICAL);

        // the exercise the next time is for, under the tab bar and above the command (Doc, 20.11.2026)
        LinearLayout kinds = new LinearLayout(this);
        kinds.setOrientation(LinearLayout.HORIZONTAL);
        for (int i = 0; i < Entries.KINDS.length; i++) {
            String k = Entries.KINDS[i];
            // four exercises in one row, all chips equally wide (Doc, 26.11.2026: "Ich finde das doof, wenn die nicht
            // gleich breit sind" - with "Bells" instead of "Dumbbells" a quarter fits at 1.3)
            TextView c = text(k, 13, TEXT, true);
            c.setGravity(Gravity.CENTER);
            c.setSingleLine(true);
            c.setIncludeFontPadding(false);
            c.setPadding(dp(4), 0, dp(4), 0);
            c.setOnClickListener(v -> chooseKind(k));
            kindChips[i] = c;
            LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(0, dp(40), 1f);
            cp.leftMargin = i == 0 ? 0 : dp(5);
            cp.rightMargin = i == Entries.KINDS.length - 1 ? 0 : dp(5);
            kinds.addView(c, cp);
        }
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(16);
        page.addView(kinds, lp);
        // the moves of a counted exercise (Bells: Curls, Lateral Raises) in a second row, only where it has some
        moveRow = new LinearLayout(this);
        moveRow.setOrientation(LinearLayout.HORIZONTAL);
        moveRow.setVisibility(View.GONE);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(8);
        page.addView(moveRow, lp);
        pickHint = text("", 12, LAMBDA, false);
        pickHint.setGravity(Gravity.CENTER);
        pickHint.setVisibility(View.GONE);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(6);
        page.addView(pickHint, lp);
        paintKinds();

        state = text("DocFit Start", 26, pal.commandInk, true);
        state.setGravity(Gravity.CENTER);
        state.setLetterSpacing(0.12f);
        // more air between the parts (Doc, 20.11.2026: "in Y auseinanderziehen, damit es gefälliger aussieht")
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(24);
        page.addView(state, lp);

        // only when the microphone is missing or the recognizer failed
        ear = text("", 14, UPSILON, false);
        ear.setGravity(Gravity.CENTER);
        ear.setVisibility(View.GONE);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(4);
        page.addView(ear, lp);

        // the big stopwatch: digits in fixed cells so the running time does not wobble, as wide as the buttons below
        // (Doc, 20.11.2026: "Die Stoppuhr kann so breit wie die Buttons – dann wird sie insgesamt größer")
        timer = new DigitsView(this, orbitron, 96, MUTED);
        timer.setFitWidth(Times.duration(0));
        timer.setText(Times.duration(0));
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(28);
        page.addView(timer, lp);

        // a counted exercise instead of the stopwatch: the repetitions big in the idle stopwatch's ink between – and +,
        // below the weight in steps of 0.5 kg; a tap on a number types it
        LinearLayout count = new LinearLayout(this);
        count.setOrientation(LinearLayout.VERTICAL);
        count.setVisibility(View.GONE);
        countBox = count;
        TextView repsLabel = smallLabel("WIEDERHOLUNGEN");
        repsLabel.setGravity(Gravity.CENTER);
        count.addView(repsLabel, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        repsView = new DigitsView(this, orbitron, 80, pal.idleInk);
        repsView.setOnClickListener(v -> typeReps());
        count.addView(stepRow(repsView, 96, 72, "Eine Wiederholung weniger", "Eine Wiederholung mehr",
                () -> stepReps(-1), () -> stepReps(1)), topParams(4));
        kgLabel = smallLabel("GEWICHT");
        kgLabel.setGravity(Gravity.CENTER);
        count.addView(kgLabel, topParams(14));
        kgView = new DigitsView(this, orbitron, 26, TEXT);
        kgView.setOnClickListener(v -> typeKg());
        count.addView(stepRow(kgView, 56, 56, "Ein halbes Kilo weniger", "Ein halbes Kilo mehr",
                () -> stepKg(-0.5), () -> stepKg(0.5)), topParams(4));
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(20);
        page.addView(count, lp);
        loadSet();
        // a counted exercise: "Eintragen" under the weight row stores the set shown above (Doc, 26.11.2026:
        // "Eintragen-Knopf unter die kg-Zeile")
        enterBtn = button("Eintragen", PHI);
        enterBtn.setMaxLines(1);
        enterBtn.setOnClickListener(v -> enterSet());
        enterBtn.setVisibility(View.GONE);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(56));
        lp.topMargin = dp(20);
        page.addView(enterBtn, lp);

        // no hint line under the stopwatch: the command stands above it (Doc, 20.11.2026: "das ist doppelt")
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setBaselineAligned(false);
        startBtn = button("Start", PHI);
        stopBtn = button("Stopp", UPSILON);
        stopBtn.setTextColor(pal.onUpsilon);
        startBtn.setOnClickListener(v -> { if (runStart == 0) start(System.currentTimeMillis()); });
        stopBtn.setOnClickListener(v -> { if (runStart != 0) stop(System.currentTimeMillis()); });
        // the quiet third button: clears the stopped time from the display, the list keeps it (Doc, 20.11.2026:
        // "das Zurücksetzen nennen wir Reset, und versucht die bitte gleich breit zu machen")
        resetBtn = button("Reset", CARD);
        resetBtn.setTextColor(LAMBDA);
        resetBtn.setOnClickListener(v -> reset());
        Button[] buttons = {startBtn, stopBtn, resetBtn};
        for (int i = 0; i < buttons.length; i++) {
            Button b = buttons[i];
            b.setMaxLines(1);
            b.setPadding(dp(6), 0, dp(6), 0);
            b.setAutoSizeTextTypeUniformWithConfiguration(10, 17, 1, TypedValue.COMPLEX_UNIT_SP);
            LinearLayout.LayoutParams bp = new LinearLayout.LayoutParams(0, dp(56), 1f);   // three equal widths
            bp.leftMargin = i == 0 ? 0 : dp(5);
            bp.rightMargin = i == buttons.length - 1 ? 0 : dp(5);
            row.addView(b, bp);
        }
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(32);
        page.addView(row, lp);
        watchButtons = row;

        // the head names the list: one per exercise, "ZEITEN · PLANKS", "SÄTZE · DUMBBELLS" (rebuildRows)
        LinearLayout head = (LinearLayout) sectionHead("ZEITEN", null, null);
        listHead = (TextView) head.getChildAt(0);
        page.addView(head, headParams());

        adapter = new WatchAdapter();
        list = listView(adapter, pos -> {
            int at = entryAt(pos);
            if (at < 0 || member()) {
                adapter.notifyDataSetChanged();
                return;
            }
            Entries.Entry gone = entries.remove(at);
            rebuildRows();
            adapter.notifyItemRemoved(pos);
            LastRun before = last;
            last = last.afterDelete(gone);   // the time on the display goes with its row
            saveLast();
            offerUndo("Gelöscht: " + (gone.isCounted() ? Entries.setText(gone) : Times.duration(gone.duration)), () -> {
                entries.insert(at, gone);
                relist();
                last = last.afterUndo(gone, before, runStart != 0);
                saveLast();
                refresh();
            });
            refresh();
        }, this::member);
        empty = emptyText("Noch keine Zeiten.");
        rebuildRows();
        page.addView(listBox(list, empty), new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        return page;
    }

    /**
     * The blood pressure tab: the person switch, "+ Messung eintragen" (Doc, 21.11.2026), "Omron koppeln" while no
     * Omron is paired and the Omron's state line (Doc, 24.11.2026), then the list.
     */
    private View buildBpPage() {
        LinearLayout page = new LinearLayout(this);
        page.setOrientation(LinearLayout.VERTICAL);

        // whose readings: the same person as on the scale tab (one switch state for both)
        LinearLayout persons = personSwitch(bpPersonChips);
        bpPersonRow = persons;
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(12);
        page.addView(persons, lp);

        // lambda orange like the shown tab, with the scheme's ink on it (Doc, 21.11.2026)
        Button add = rowButton("+ Messung eintragen", pal.chipOn);
        add.setTextColor(pal.chipOnInk);
        add.setOnClickListener(v -> enterPressure());
        bpAdd = add;
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(BUTTON_HEIGHT));
        lp.topMargin = dp(16);
        page.addView(add, lp);

        // the Omron M400 Intelli IT (Doc, 24.11.2026): paired once from here, then its readings come in by themselves
        bpPair = rowButton("Omron koppeln", CARD);
        bpPair.setTextColor(LAMBDA);
        bpPair.setOnClickListener(v -> pairOmron());
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(BUTTON_HEIGHT));
        lp.topMargin = dp(10);
        page.addView(bpPair, lp);
        bpState = text("", 13, MUTED, false);
        bpState.setGravity(Gravity.CENTER);
        bpState.setPadding(0, dp(4), 0, dp(4));
        bpState.setOnClickListener(v -> onBpStateTapped());
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(6);
        page.addView(bpState, lp);

        View head = sectionHead("MESSUNGEN", null, null);
        bpTitle = (TextView) ((ViewGroup) head).getChildAt(0);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(16);
        page.addView(head, lp);

        bpAdapter = new BpAdapter();
        bpList = listView(bpAdapter, this::deletePressure, this::viewOnly);
        bpEmpty = emptyText("Noch keine Messungen.");
        page.addView(listBox(bpList, bpEmpty), new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        paintPersons();
        refreshBp();
        refreshBpState();
        return page;
    }

    private void refreshBp() {
        if (bpEmpty != null) bpEmpty.setVisibility(pressures.size() == 0 ? View.VISIBLE : View.GONE);
        refreshFast();   // a low value during a fast shows the hint card at once
    }

    /** A reading gone (swipe or long press), with "Rückgängig". */
    private void deletePressure(int pos) {
        if (pos < 0 || pos >= pressures.size() || refuseViewOnly()) return;
        Pressures list = pressures;
        Pressures.Reading gone = list.remove(pos);
        bpAdapter.notifyItemRemoved(pos);
        offerUndo("Gelöscht: " + gone.sys + "/" + gone.dia, () -> {
            list.insert(pos, gone);
            if (list == pressures) bpAdapter.notifyItemInserted(Math.min(pos, pressures.size() - 1));
            refreshBp();
        });
        refreshBp();
    }

    // ---------- the Omron ----------

    /**
     * The 16-byte key DocFit stores in the Omron when pairing (BpLink): random, made once on this phone and kept only in
     * its settings - never in the code, never synced.
     */
    private byte[] omronKey() {
        byte[] k = Bpm.unhex(prefs.getString(OMRON_KEY, null));
        if (k != null && k.length == 16) return k;
        k = new byte[16];
        new java.security.SecureRandom().nextBytes(k);
        prefs.edit().putString(OMRON_KEY, Bpm.hex(k)).apply();
        return k;
    }

    private boolean omronClockDue() {
        if (prefs.getBoolean(OMRON_CLOCK_NEEDED, false)) return true;
        long set = prefs.getLong(OMRON_CLOCK, 0), now = System.currentTimeMillis();
        if (set == 0) return false;   // not known yet: the first reading with a time says the clock runs
        int offset = TimeZone.getDefault().getOffset(now);
        return prefs.getInt(OMRON_CLOCK_OFFSET, offset) != offset || now - set > OMRON_CLOCK_EVERY_MS;
    }

    /** The Omron's clock runs right as of now (set by DocFit, or a reading came with a time). */
    private void omronClockFine() {
        long now = System.currentTimeMillis();
        prefs.edit().putLong(OMRON_CLOCK, now).putInt(OMRON_CLOCK_OFFSET, TimeZone.getDefault().getOffset(now))
                .remove(OMRON_CLOCK_NEEDED).apply();
    }

    @Override
    public void onBpClockSet() {
        omronClockFine();
        bpClockNow = true;
        bp.setClockDue(false);
    }

    private boolean omronPaired() {
        return prefs.getString(OMRON_ADDRESS, null) != null;
    }

    /** The Omron is waited for only while the "Blutdruck" tab is open and DocFit is in front (like the scale). */
    private void updateBp() {
        if (bp == null) return;
        if (!resumed || tab != TAB_BP || member()) {   // the Omron is paired with Doc's phone only
            bp.stop();
        } else if (!hasBluetoothPermission()) {
            if (omronPaired() || pendingPair) askBluetooth(false);
        } else {
            bp.setClockDue(omronClockDue());
            bp.start();
            if (pendingPair) {
                pendingPair = false;
                bp.pair();
            }
        }
        refreshBpState();
    }

    /** "Omron koppeln": how to put the monitor into pairing mode, then the search. */
    private void pairOmron() {
        AlertDialog d = dialog("Omron koppeln")
                .setMessage("Schalte das Omron aus. Dann halte seine Bluetooth-Taste 3 bis 5 Sekunden gedrückt, bis "
                        + "„P“ blinkt, und tippe hier auf „Suchen“. Android fragt einmal, ob es koppeln darf – bitte "
                        + "bestätigen.\n\nBeim ersten Koppeln übernimmt DocFit nur Messungen ab heute; ältere im "
                        + "Gerät bleiben draußen.")
                .setPositiveButton("Suchen", (x, w) -> {
                    if (!hasBluetoothPermission()) {
                        pendingPair = true;
                        askBluetooth(true);
                        return;
                    }
                    bp.start();
                    bp.pair();
                })
                .setNegativeButton("Abbrechen", null)
                .create();
        show(d);
    }

    private void onBpStateTapped() {
        if (tab != TAB_BP) return;
        if (!hasBluetoothPermission()) {
            askBluetooth(true);
            return;
        }
        switch (bp.status()) {
            case BLUETOOTH_OFF:
                try {
                    startActivity(new Intent(BluetoothAdapter.ACTION_REQUEST_ENABLE));
                } catch (SecurityException | ActivityNotFoundException e) {
                    // then Doc switches Bluetooth on in the quick settings; BpLink notices it
                }
                break;
            case PAIR_FAILED:
            case BOND_LOST:
                pairOmron();
                break;
            case PAIR_SEARCH:
            case PAIRING:
                break;
            default:
                if (omronPaired()) omronMenu();
        }
    }

    /** A tap on the state line of a paired Omron: what to do when nothing comes, pair again, or forget it. */
    private void omronMenu() {
        AlertDialog d = dialog("Omron M400 Intelli IT")
                .setMessage("Nach dem Messen kommen die Werte von selbst, solange dieser Reiter offen ist. Kommt "
                        + "nichts, drück kurz die Bluetooth-Taste am Omron.\n\n„Entkoppeln“ vergisst das Omron in "
                        + "DocFit; aus Android entfernst du es unter Einstellungen › Bluetooth.")
                .setPositiveButton("Neu koppeln", (x, w) -> pairOmron())
                .setNegativeButton("Entkoppeln", (x, w) -> {
                    prefs.edit().remove(OMRON_ADDRESS).apply();
                    bp.setPaired(null);
                    bpDoneText = null;
                    refreshBpState();
                })
                .create();
        show(d);
    }

    @Override
    public void onBpStatus(BpLink.Status status) {
        if (status == BpLink.Status.LOADING && bpLast != BpLink.Status.LOADING) {   // a transfer begins
            bpNew = 0;
            bpNewOther = 0;
            bpSkipped = 0;
            bpNoTime = 0;
        }
        bpLast = status;
        refreshBpState();
    }

    /** Paired: keep the address; the first pairing also fixes the first day whose readings count (Doc, 24.11.2026). */
    @Override
    public void onBpPaired(String address) {
        SharedPreferences.Editor e = prefs.edit().putString(OMRON_ADDRESS, address);
        if (!prefs.contains(OMRON_SINCE)) {
            e.putLong(OMRON_SINCE, Bpm.startOfDay(System.currentTimeMillis(), TimeZone.getDefault()));
        }
        e.apply();
        bpJustPaired = true;
        refreshBpState();
    }

    /**
     * A reading from the Omron: its time (moved by how far the monitor's clock was off), left out when it has no time
     * of its own, when it is from before the day of the first pairing (e.g. the seller's) or already there, else stored with the monitor's user 1
     * for Doc and user 2 for the second person, its warnings as the note.
     */
    @Override
    public void onBpReading(Bpm.Measurement m, long clockLag) {
        long now = System.currentTimeMillis();
        // no time of its own (the monitor's clock was never set) or one in the future: left out - otherwise the old
        // readings in the memory all arrive "now" (24.11.2026: 57 of them, the seller's among them, at 19:37)
        if (Bpm.timeIsArrival(m, clockLag, now)) {
            bpNoTime++;
            prefs.edit().putBoolean(OMRON_CLOCK_NEEDED, true).apply();   // its clock is off: set it next time
            bp.setClockDue(true);
            return;
        }
        if (prefs.getLong(OMRON_CLOCK, 0) == 0) omronClockFine();
        long t = Bpm.when(m, clockLag, now);
        if (t < prefs.getLong(OMRON_SINCE, 0)) {
            bpSkipped++;
            return;
        }
        int slot = Bpm.person(m.user);
        Pressures list = bpLists[slot];
        if (list.has(t, m.sys, m.dia)) return;
        int at = list.add(new Pressures.Reading(t, m.sys, m.dia, m.pulse, Pressures.OMRON, Bpm.note(m.status, false)));
        if (slot == 0) bpNew++;
        else bpNewOther++;
        if (list == pressures && bpAdapter != null) {
            bpAdapter.notifyItemInserted(at);
            bpList.scrollToPosition(at);
        }
        refreshBp();
    }

    /** The Omron let go: what the transfer brought, in one line. */
    @Override
    public void onBpTransferDone() {
        int n = bpNew + bpNewOther;
        String s = bpJustPaired ? "Omron gekoppelt ✓"
                : bpClockNow && n == 0 ? "Uhr des Omron gestellt ✓ – neue Werte kommen beim nächsten Mal"
                : n == 0 ? "Omron: nichts Neues" : n == 1 ? "1 neue Messung vom Omron ✓" : n + " neue Messungen vom Omron ✓";
        if (bpJustPaired && n > 0) s += " · " + n + " neu";
        if (bpNewOther > 0) s += " (" + bpNewOther + " für " + names[1] + ")";
        if (bpSkipped > 0) s += " · " + bpSkipped + " ältere übersprungen";
        if (bpNoTime > 0) s += " · " + bpNoTime + " ohne Uhrzeit übersprungen";
        bpDoneText = s;
        bpJustPaired = false;
        bpClockNow = false;
        refreshBpState();
    }

    private void refreshBpState() {
        if (bpState == null || bp == null) return;
        boolean paired = omronPaired();
        BpLink.Status st = bp.status();
        String s;
        int color;
        if (!hasBluetoothPermission()) {
            s = paired || pendingPair ? "Bluetooth nicht erlaubt – hier tippen" : "";
            color = UPSILON;
        } else if (!bp.isActive()) {
            s = "";
            color = MUTED;
        } else {
            switch (st) {
                case BLUETOOTH_OFF:
                    s = "Bluetooth ist aus – hier tippen zum Einschalten";
                    color = UPSILON;
                    break;
                case NO_PERMISSION:
                    s = "Bluetooth nicht erlaubt – hier tippen";
                    color = UPSILON;
                    break;
                case PAIR_SEARCH:
                    s = "Suche das Omron – „P“ muss blinken …";
                    color = LAMBDA;
                    break;
                case PAIRING:
                    s = "Omron gefunden – kopple … bitte am Smartphone bestätigen";
                    color = LAMBDA;
                    break;
                case PAIR_FAILED:
                    s = "Koppeln hat nicht geklappt – hier tippen für einen neuen Versuch";
                    color = UPSILON;
                    break;
                case BOND_LOST:
                    s = "Kopplung verloren – hier tippen und neu koppeln";
                    color = UPSILON;
                    break;
                case WAITING:
                    s = "Omron gekoppelt – nach dem Messen kommen die Werte von selbst";
                    color = MUTED;
                    break;
                case LOADING:
                    s = "Omron verbunden – lädt Messungen …";
                    color = LAMBDA;
                    break;
                case DONE:
                    s = bpDoneText != null ? bpDoneText : "Fertig ✓";
                    color = PHI;
                    break;
                default:
                    s = "";
                    color = MUTED;
            }
        }
        bpState.setText(s);
        bpState.setTextColor(color);
        bpState.setVisibility(s.isEmpty() ? View.GONE : View.VISIBLE);
        boolean busy = st == BpLink.Status.PAIR_SEARCH || st == BpLink.Status.PAIRING;
        bpPair.setVisibility(member() || paired || busy && bp.isActive() ? View.GONE : View.VISIBLE);
    }

    /** The ESH category as a colour: optimal / normal green, high-normal orange, hypertension red. */
    private int bpColor(Pressures.Category c) {
        switch (c) {
            case OPTIMAL:
            case NORMAL:
                return PHI;
            case HIGH_NORMAL:
                return pal.scoreMid;
            default:
                return pal.alarm;
        }
    }

    /**
     * Typing a reading in (Doc, 21.11.2026): systolic, diastolic and pulse on the number pad, date and time (now,
     * tap to change), an optional note. "Speichern" checks the values (Pressures.check) and keeps the dialog open with
     * the reason when something is off.
     */
    private void enterPressure() {
        if (refuseViewOnly()) return;
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(24), dp(4), dp(24), 0);
        if (Weighings.countOn(on) > 1) box.addView(text("Für " + names[person] + ".", 14, MUTED, false));
        EditText sys = numberField(box, "SYSTOLISCH (mmHg)", "", 3);
        EditText dia = numberField(box, "DIASTOLISCH (mmHg)", "", 3);
        EditText pulse = numberField(box, "PULS (pro Minute)", "", 3);
        Calendar when = Calendar.getInstance();
        when.set(Calendar.SECOND, 0);
        when.set(Calendar.MILLISECOND, 0);
        TextView whenLabel = smallLabel("DATUM / UHRZEIT");
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(16);
        box.addView(whenLabel, lp);
        TextView whenText = text("", 16, LAMBDA, true);
        whenText.setPadding(0, dp(10), 0, dp(10));
        Runnable showWhen = () -> whenText.setText(Times.day(when.getTimeInMillis()) + " · "
                + Times.clock(when.getTimeInMillis()) + " Uhr");
        showWhen.run();
        int style = pal.light ? android.R.style.Theme_DeviceDefault_Light_Dialog
                : android.R.style.Theme_DeviceDefault_Dialog;
        whenText.setOnClickListener(v -> new DatePickerDialog(this, style, (picker, y, m, day) -> {
            when.set(y, m, day);
            showWhen.run();
            new TimePickerDialog(this, style, (clock, h, min) -> {
                when.set(Calendar.HOUR_OF_DAY, h);
                when.set(Calendar.MINUTE, min);
                showWhen.run();
            }, when.get(Calendar.HOUR_OF_DAY), when.get(Calendar.MINUTE), true).show();
        }, when.get(Calendar.YEAR), when.get(Calendar.MONTH), when.get(Calendar.DAY_OF_MONTH)).show());
        box.addView(whenText);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(8);
        box.addView(smallLabel("NOTIZ (OPTIONAL)"), lp);
        EditText note = new EditText(this);
        note.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_CAP_SENTENCES);
        note.setFilters(new InputFilter[]{new InputFilter.LengthFilter(Pressures.NOTE_MAX)});
        note.setTextColor(TEXT);
        note.setSingleLine(true);
        box.addView(note, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        TextView error = text("", 14, pal.alarm, false);
        error.setVisibility(View.GONE);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(10);
        box.addView(error, lp);
        ScrollView scroll = new ScrollView(this);
        scroll.addView(box);

        AlertDialog d = dialog("Blutdruck eintragen").setView(scroll)
                .setPositiveButton("Speichern", null)   // set below, so a wrong entry keeps the dialog open
                .setNegativeButton("Abbrechen", null)
                .create();
        show(d);
        d.getButton(DialogInterface.BUTTON_POSITIVE).setOnClickListener(v -> {
            int s1 = number(sys), d1 = number(dia), p1 = number(pulse);
            String why = Pressures.check(s1, d1, p1);
            if (why != null) {
                error.setText(why);
                error.setVisibility(View.VISIBLE);
                return;
            }
            int at = pressures.add(new Pressures.Reading(when.getTimeInMillis(), s1, d1, p1, Pressures.HAND,
                    note.getText().toString()));
            bpAdapter.notifyItemInserted(at);
            bpList.scrollToPosition(at);
            refreshBp();
            d.dismiss();
        });
    }

    /**
     * The person switch of every tab (scale, blood pressure, blood glucose, Verlauf): the people in phi green, the shown
     * one filled (paintPersons) - BUTTON_HEIGHT high and in BUTTON_SP, like the buttons under it; a long name gets a
     * little smaller rather than cut.
     */
    private LinearLayout personSwitch(TextView[] chips) {
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        for (int i = 0; i < SLOTS.length; i++) {
            int who = i;
            TextView c = text(names[i], BUTTON_SP, TEXT, true);
            c.setGravity(Gravity.CENTER);
            c.setMaxLines(1);
            c.setPadding(dp(8), 0, dp(8), 0);
            c.setAutoSizeTextTypeUniformWithConfiguration(10, (int) BUTTON_SP, 1, TypedValue.COMPLEX_UNIT_SP);
            c.setOnClickListener(v -> showPerson(who));
            chips[i] = c;
            LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(0, dp(BUTTON_HEIGHT), 1f);
            cp.leftMargin = i == 0 ? 0 : dp(5);
            cp.rightMargin = i == SLOTS.length - 1 ? 0 : dp(5);
            row.addView(c, cp);
        }
        return row;
    }

    // ---------- the "Verlauf" tab ----------

    /**
     * The "Verlauf" tab (Doc, 26.11.2026: "ein Tab mit den Verlaufsdaten ... für die laufenden Werte"; the fasting view
     * stays where it is): the person switch, the stretch of time (4 Wochen / 3 Monate / 1 Jahr / Alles) and a card per
     * value with its newest value and its course - Fitness (the score of every weigh-in under the average bar of all,
     * Doc 09.12.2026: "eine Grafik mit dem Fitness-Level, wie der sich entwickelt"), Gewicht, Körperfett, Muskel (Doc,
     * 09.12.2026: "keine Verlaufsgrafik ... für die Muskelmasse"), Bauch (with the zones and goal lines of the detail sheets), Blutdruck
     * (systolic and diastolic in one chart), Puls, Blutzucker nüchtern and, for Doc, the stopwatch times per exercise
     * (Trends, HistoryChart).
     */
    private View buildHistPage() {
        LinearLayout page = new LinearLayout(this);
        page.setOrientation(LinearLayout.VERTICAL);
        histRange = Math.max(0, Math.min(prefs.getInt("histRange", 1), Trends.RANGE_WORDS.length - 1));

        LinearLayout persons = personSwitch(histPersonChips);
        histPersonRow = persons;
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(12);
        page.addView(persons, lp);

        LinearLayout ranges = new LinearLayout(this);
        ranges.setOrientation(LinearLayout.HORIZONTAL);
        for (int i = 0; i < Trends.RANGE_WORDS.length; i++) {
            int r = i;
            // one size for all four, one line, centred in the height of the person chips; each chip as wide as its word
            // needs (Doc, 26.11.2026: "schön machen" - squeezed into equal quarters "4 Wochen" / "3 Monate" shrank,
            // then broke into two lines at his font size 1.3)
            TextView c = text(Trends.RANGE_WORDS[i], 13, TEXT, true);
            c.setGravity(Gravity.CENTER);
            c.setSingleLine(true);
            c.setIncludeFontPadding(false);
            c.setPadding(dp(4), 0, dp(4), 0);
            float need = c.getPaint().measureText(Trends.RANGE_WORDS[i]) + dp(18);
            c.setOnClickListener(v -> {
                histRange = r;
                prefs.edit().putInt("histRange", r).apply();
                refreshHist();
            });
            histRangeChips[i] = c;
            LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(0, dp(TAB_HEIGHT), need);
            cp.leftMargin = i == 0 ? 0 : dp(5);
            cp.rightMargin = i == Trends.RANGE_WORDS.length - 1 ? 0 : dp(5);
            ranges.addView(c, cp);
        }
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(12);
        page.addView(ranges, lp);

        ScrollView scroll = new ScrollView(this);
        // the page scrolled (started outside a chart): a chart's readout lets go, as on the web
        scroll.setOnScrollChangeListener((sv, x, y, ox, oy) -> HistoryChart.letGoAll());
        histCards = new LinearLayout(this);
        histCards.setOrientation(LinearLayout.VERTICAL);
        histCards.setPadding(0, 0, 0, dp(64));
        scroll.addView(histCards, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f);
        lp.topMargin = dp(4);
        page.addView(scroll, lp);
        paintPersons();
        return page;
    }

    /** The cards of the "Verlauf" tab, built anew for the shown person and the chosen stretch of time. */
    private void refreshHist() {
        if (histCards == null) return;
        for (int i = 0; i < histRangeChips.length; i++) if (histRangeChips[i] != null) paintPick(histRangeChips[i], i == histRange);
        histCards.removeAllViews();
        long from = Trends.from(histRange, System.currentTimeMillis());

        List<Weighings.Weighing> all = new ArrayList<>();
        for (int i = 0; i < weighings.size(); i++) all.add(weighings.get(i));
        Weighings.Weighing newest = all.isEmpty() ? null : all.get(0);
        // the fitness score over time, under the average bar of all the person's weigh-ins (Doc, 09.12.2026)
        List<History.Point> fitAll = History.fitness(all, profile, this::scaleNameOf);
        List<History.Point> fitPts = Trends.since(fitAll, from);
        histCard("Fitness", fitPts, null, null, new ArrayList<>(), 0,
                fitPts.isEmpty() ? "–" : FitnessScore.label((int) fitPts.get(fitPts.size() - 1).value), null,
                new String[]{"", ""}, FitnessScore::number, "", true,
                fitAll.isEmpty() ? null : fitnessMean(fitAll), this::fitnessChart);
        // fat and muscle side by side: both come from the scale's resistance (BodyComposition), zones as on the tiles
        for (TileInfo.Key k : new TileInfo.Key[]{TileInfo.Key.WEIGHT, TileInfo.Key.FAT, TileInfo.Key.MUSCLE,
                TileInfo.Key.WAIST}) {
            List<History.Point> pts = Trends.since(History.series(all, k, profile, this::scaleNameOf), from);
            int dec = History.decimals(k);
            String unit = History.unit(k);
            histCard(TileInfo.of(k).title, pts, null, newest == null ? null : History.scale(newest, k, profile),
                    History.goals(k, profile), dec, Trends.latest(pts, dec, unit), null, unit);
        }

        List<Pressures.Reading> bp = new ArrayList<>();
        for (int i = 0; i < pressures.size(); i++) bp.add(pressures.get(i));
        List<History.Point> sys = Trends.since(Trends.pressure(bp, Trends.SYS), from);
        List<History.Point> dia = Trends.since(Trends.pressure(bp, Trends.DIA), from);
        String bpNow = sys.isEmpty() ? "–" : Math.round(sys.get(sys.size() - 1).value) + "/"
                + Math.round(dia.get(dia.size() - 1).value) + " mmHg";
        histCard("Blutdruck", sys, dia, null, new ArrayList<>(), 0, bpNow, null, "mmHg");
        List<History.Point> pulse = Trends.since(Trends.pressure(bp, Trends.PULSE), from);
        histCard("Puls", pulse, null, null, new ArrayList<>(), 0, Trends.latest(pulse, 0, "/min"), null, "/min");

        List<Glucoses.Reading> glu = new ArrayList<>();
        for (int i = 0; i < glucoses.size(); i++) glu.add(glucoses.get(i));
        List<History.Point> fasting = Trends.since(Trends.fastingGlucose(glu), from);
        histCard("Blutzucker nüchtern", fasting, null, null, new ArrayList<>(), 0, Trends.latest(fasting, 0, "mg/dL"),
                null, "mg/dL");

        // the steps per day with their 7-day moving average as a smooth line (Trends.stepMeans - Doc, 25.12.2026:
        // "In der Grafik 7 Tage gleitend") and the goal line (Doc, 30.11.2026: "mit in die Statistik natürlich
        // aufnehmen") - the phone's steps are Doc's, like the stopwatch
        if (person == 0 && Steps.supported() && (Steps.allowed(this) || stepDays.size() > 0)) {
            ZoneId zone = ZoneId.systemDefault();
            LocalDate today = LocalDate.now(zone);
            List<StepDays.Day> days = stepDays.oldestFirst();
            List<History.Point> pts = Trends.since(Trends.steps(days, today, stepsToday(), zone), from);
            List<History.Point> means = Trends.since(Trends.stepMeans(days, today, zone), from);
            // a finished day with 0 (Health Connect gave nothing for it) is a day without a measurement: a gap
            long midnight = today.atStartOfDay(zone).toInstant().toEpochMilli();
            pts.removeIf(p -> p.value <= 0 && p.time < midnight);
            java.util.Set<Long> measured = new java.util.HashSet<>();
            for (History.Point p : pts) measured.add(p.time);
            means.removeIf(p -> !measured.contains(p.time));
            // under the head the newest day's walking kcal, at the weight of that day (or what is missing for them)
            String kcal = "";
            if (!pts.isEmpty()) {
                History.Point last = pts.get(pts.size() - 1);
                LocalDate day = Instant.ofEpochMilli(last.time).atZone(zone).toLocalDate();
                double kg = stepKg(day);
                kcal = Steps.kcalLabelled(Math.round(last.value), stepLength(), kg);
                if (kcal.isEmpty()) kcal = Steps.kcalHint(stepLength(), kg);
            }
            histCard("Schritte", pts, means.isEmpty() ? null : means, null, Trends.stepGoal(), 0,
                    pts.isEmpty() ? "–" : stepsHead(Math.round(pts.get(pts.size() - 1).value)),
                    kcal, new String[]{"Tage", Trends.STEP_MEAN_LEGEND, Trends.STEP_MEAN_WORD},
                    v -> Steps.number(Math.round(v)), "", false);
        }

        if (person == 0) {   // the stopwatch is Doc's
            List<Entries.Entry> runs = new ArrayList<>();
            for (int i = 0; i < entries.size(); i++) runs.add(entries.get(i));
            for (String k : Entries.KINDS) {
                List<History.Point> ever = Trends.runs(runs, k);
                if (!ever.isEmpty()) {   // an exercise never timed gets no card yet
                    List<History.Point> pts = Trends.since(ever, from);
                    histCard(k + " · Sekunden", pts, null, null, new ArrayList<>(), 0,
                            pts.isEmpty() ? "–" : Trends.clock(pts.get(pts.size() - 1).value), Trends::clock, "");
                }
                // a counted exercise: the repetitions per set, one card per move (Bells: Curls, Lateral Raises),
                // the newest set with its weight on top ("12 × 5 kg"); a move without a set gets no card yet
                for (String m : Trends.setMoves(runs, k)) {
                    List<Entries.Entry> sets = Trends.setsSince(Trends.sets(runs, k, m), from);
                    histCard(m.isEmpty() ? k : m, Trends.reps(sets), null, null, new ArrayList<>(), 0,
                            sets.isEmpty() ? "–" : Entries.setText(sets.get(sets.size() - 1)), null, "Wdh.");
                }
            }
        }
    }

    /**
     * One card: title and newest value on top, then the course (or a line that there is none in this stretch); the
     * chart's readout and its row write the values with {@code fmt} (null: with {@code decimals}) and {@code unit}.
     */
    private void histCard(String title, List<History.Point> pts, List<History.Point> second, Ranges.Scale scale,
                          List<History.Goal> goals, int decimals, String now, History.Format fmt, String unit) {
        histCard(title, pts, second, scale, goals, decimals, now, null, new String[]{"Sys", "Dia"}, fmt, unit, true);
    }

    /**
     * ... with a small muted line right under the head's value ({@code nowUnder}, e.g. the steps' "≈ 261 kcal (Gehen)"
     * where the head is full; none when null or empty), the words of the legend under a chart of two series
     * ({@code words}: first line, second line[, the second's name in the readout of a picked point - else the
     * legend's]) and whether the two are one reading ({@code pair}: systolic and
     * diastolic, "128/82") or two things (the steps and their mean: the readout names the second by its word).
     */
    private void histCard(String title, List<History.Point> pts, List<History.Point> second, Ranges.Scale scale,
                          List<History.Goal> goals, int decimals, String now, String nowUnder, String[] words,
                          History.Format fmt, String unit, boolean pair) {
        histCard(title, pts, second, scale, goals, decimals, now, nowUnder, words, fmt, unit, pair, null, null);
    }

    /**
     * ... with a block between the head and the chart ({@code above}: the fitness card's average bar; none when null)
     * and a last touch to the chart ({@code setup}: the fitness scale and colours; none when null).
     */
    private void histCard(String title, List<History.Point> pts, List<History.Point> second, Ranges.Scale scale,
                          List<History.Goal> goals, int decimals, String now, String nowUnder, String[] words,
                          History.Format fmt, String unit, boolean pair, View above,
                          java.util.function.Consumer<HistoryChart> setup) {
        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setBackground(round(CARD, 12));
        card.setPadding(dp(12), dp(10), dp(12), dp(10));
        LinearLayout head = new LinearLayout(this);
        head.setOrientation(LinearLayout.HORIZONTAL);
        head.setGravity(Gravity.CENTER_VERTICAL);
        TextView t = text(title.toUpperCase(java.util.Locale.GERMAN), 12, MUTED, true);
        t.setMaxLines(1);
        t.setEllipsize(TextUtils.TruncateAt.END);   // never under the value
        head.addView(t, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        TextView v = text(now, 15, TEXT, true);
        v.setPadding(dp(8), 0, 0, 0);
        head.addView(v);
        card.addView(head);
        if (nowUnder != null && !nowUnder.isEmpty()) {
            TextView u = text(nowUnder, 12, MUTED, false);
            u.setGravity(Gravity.END);
            u.setMaxLines(1);
            u.setEllipsize(TextUtils.TruncateAt.END);
            card.addView(u, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        }
        if (above != null) card.addView(above, sectionParams(8));
        if (pts.isEmpty()) {
            TextView none = text("Keine Werte in diesem Zeitraum.", 13, MUTED, false);
            none.setPadding(0, dp(6), 0, dp(2));
            card.addView(none);
        } else {
            HistoryChart chart = new HistoryChart(this, orbitron, LAMBDA, TEXT, MUTED, CARD,
                    pal.scoreHigh, pal.scoreMid, pal.scoreLow);
            chart.setData(pts, scale, goals, decimals);
            if (second != null) chart.setSecond(second, PHI, pair ? null : words[words.length > 2 ? 2 : 1]);
            chart.setFormat(fmt, unit);
            chart.setTipColor(BG);
            if (setup != null) setup.accept(chart);
            // the big number shows the point a finger picks, in lambda, and springs back after (Doc, 02.12.2026)
            chart.setOnPick(picked -> {
                v.setText(picked == null ? now : picked);
                v.setTextColor(picked == null ? TEXT : LAMBDA);
            });
            LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT,
                    dp(150) + chart.statsHeight());
            cp.topMargin = dp(6);
            card.addView(chart, cp);
            if (second != null) {   // which line is which: under the chart, in the lines' colours
                SpannableString key = new SpannableString("●  " + words[0] + "      ●  " + words[1]);
                key.setSpan(new ForegroundColorSpan(LAMBDA), 0, 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
                int dia = key.toString().lastIndexOf('●');
                key.setSpan(new ForegroundColorSpan(PHI), dia, dia + 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
                TextView legend = text("", 12, MUTED, false);
                legend.setText(key);
                legend.setGravity(Gravity.CENTER);
                legend.setPadding(0, dp(4), 0, 0);
                card.addView(legend);
            }
        }
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(10);
        histCards.addView(card, lp);
    }

    /** The blood glucose tab: the person switch, "+ Messung eintragen" and the list. */
    private View buildGluPage() {
        LinearLayout page = new LinearLayout(this);
        page.setOrientation(LinearLayout.VERTICAL);
        LinearLayout persons = personSwitch(gluPersonChips);
        gluPersonRow = persons;
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(12);
        page.addView(persons, lp);

        // lambda orange like the shown tab, with the scheme's ink on it (Doc, 21.11.2026)
        Button add = rowButton("+ Messung eintragen", pal.chipOn);
        add.setTextColor(pal.chipOnInk);
        add.setOnClickListener(v -> enterGlucose());
        gluAdd = add;
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(BUTTON_HEIGHT));
        lp.topMargin = dp(16);
        page.addView(add, lp);

        View head = sectionHead("MESSUNGEN", null, null);
        gluTitle = (TextView) ((ViewGroup) head).getChildAt(0);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(16);
        page.addView(head, lp);

        gluAdapter = new GluAdapter();
        gluList = listView(gluAdapter, this::deleteGlucose, this::viewOnly);
        gluEmpty = emptyText("Noch keine Messungen.");
        page.addView(listBox(gluList, gluEmpty), new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        paintPersons();
        refreshGlu();
        return page;
    }

    private void refreshGlu() {
        if (gluEmpty != null) gluEmpty.setVisibility(glucoses.size() == 0 ? View.VISIBLE : View.GONE);
        refreshFast();
    }

    /** A reading gone (swipe or long press), with "Rückgängig". */
    private void deleteGlucose(int pos) {
        if (pos < 0 || pos >= glucoses.size() || refuseViewOnly()) return;
        Glucoses list = glucoses;
        Glucoses.Reading gone = list.remove(pos);
        gluAdapter.notifyItemRemoved(pos);
        offerUndo("Gelöscht: " + gone.mgdl + " mg/dL", () -> {
            list.insert(pos, gone);
            if (list == glucoses) gluAdapter.notifyItemInserted(Math.min(pos, glucoses.size() - 1));
            refreshGlu();
        });
        refreshGlu();
    }

    /** Fasting / after a meal: normal green, raised orange, high red; the other contexts plain. */
    private int gluColor(Glucoses.Category c) {
        switch (c) {
            case NORMAL:
                return PHI;
            case RAISED:
                return pal.scoreMid;
            case HIGH:
                return pal.alarm;
            default:
                return TEXT;
        }
    }

    /**
     * Typing a reading in (Doc, 21.11.2026): one number on the decimal pad - its unit found by itself (below 35 mmol/L,
     * else mg/dL) and shown in both right away, a chip to override -, when it was measured, date and time (now, tap to
     * change), a note. "Speichern" checks the value (Glucoses.check) and keeps the dialog open with the reason.
     */
    private void enterGlucose() {
        if (refuseViewOnly()) return;
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(24), dp(4), dp(24), 0);
        if (Weighings.countOn(on) > 1) box.addView(text("Für " + names[person] + ".", 14, MUTED, false));
        box.addView(smallLabel("WERT"), topParams(16));
        EditText value = new EditText(this);
        value.setInputType(InputType.TYPE_CLASS_NUMBER | InputType.TYPE_NUMBER_FLAG_DECIMAL);
        value.setKeyListener(android.text.method.DigitsKeyListener.getInstance("0123456789.,"));
        value.setTypeface(orbitron);
        value.setTextSize(TypedValue.COMPLEX_UNIT_SP, 18);
        value.setTextColor(TEXT);
        value.setHint("z. B. 5,6 oder 101");
        value.setSingleLine(true);
        box.addView(value, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        // the unit: found from the number, a tap fixes it
        String[] unit = {Glucoses.MMOL};
        boolean[] fixed = {false};
        LinearLayout units = new LinearLayout(this);
        units.setOrientation(LinearLayout.HORIZONTAL);
        TextView mmol = text("mmol/L", 14, TEXT, true), mgdl = text("mg/dL", 14, TEXT, true);
        TextView both = text("", 13, MUTED, false);
        Runnable paintUnit = () -> {
            paintPick(mmol, Glucoses.MMOL.equals(unit[0]));
            paintPick(mgdl, Glucoses.MGDL.equals(unit[0]));
            double v = Glucoses.parse(value.getText());
            both.setText(Double.isNaN(v) || Glucoses.check(v, unit[0]) != null ? ""
                    : "= " + Glucoses.both(Glucoses.toMgdl(v, unit[0])));
        };
        for (TextView c : new TextView[]{mmol, mgdl}) {
            c.setGravity(Gravity.CENTER);
            c.setOnClickListener(v -> {
                unit[0] = c == mmol ? Glucoses.MMOL : Glucoses.MGDL;
                fixed[0] = true;
                paintUnit.run();
            });
            LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(0, dp(TAB_HEIGHT), 1f);
            cp.setMargins(c == mmol ? 0 : dp(5), 0, c == mmol ? dp(5) : 0, 0);
            units.addView(c, cp);
        }
        value.addTextChangedListener(new android.text.TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence t, int a, int b, int c) {
            }

            @Override
            public void onTextChanged(CharSequence t, int a, int b, int c) {
            }

            @Override
            public void afterTextChanged(android.text.Editable e) {
                double v = Glucoses.parse(e);
                if (!fixed[0] && !Double.isNaN(v)) unit[0] = Glucoses.detectUnit(v);
                paintUnit.run();
            }
        });
        paintUnit.run();
        box.addView(units, topParams(8));
        box.addView(both, topParams(6));

        // when it was measured: four chips, two by two (the labels are long); "nüchtern" first (Doc, 21.11.2026: the
        // default is always "nüchtern", no guess by the time of day)
        box.addView(smallLabel("WANN GEMESSEN"), topParams(16));
        Calendar when = Calendar.getInstance();
        when.set(Calendar.SECOND, 0);
        when.set(Calendar.MILLISECOND, 0);
        int[] context = {0};
        TextView[] ctx = new TextView[Glucoses.CONTEXTS.length];
        Runnable paintCtx = () -> {
            for (int i = 0; i < ctx.length; i++) paintPick(ctx[i], i == context[0]);
        };
        // two rows of two, each row as high as its chips (the gap between the rows is the row's margin, never a chip's -
        // "nach dem Essen (2 h)" was cut at the bottom, Doc, 21.11.2026)
        LinearLayout grid = new LinearLayout(this);
        grid.setOrientation(LinearLayout.VERTICAL);
        for (int r = 0; r < 2; r++) {
            LinearLayout row = new LinearLayout(this);
            row.setOrientation(LinearLayout.HORIZONTAL);
            for (int k = 0; k < 2; k++) {
                int i = r * 2 + k;
                TextView c = text(Glucoses.CONTEXT_WORDS[i], 13, TEXT, true);
                c.setGravity(Gravity.CENTER);
                c.setMaxLines(1);
                c.setIncludeFontPadding(false);
                c.setPadding(dp(6), 0, dp(6), 0);
                c.setAutoSizeTextTypeUniformWithConfiguration(9, 13, 1, TypedValue.COMPLEX_UNIT_SP);
                c.setOnClickListener(v -> {
                    context[0] = i;
                    paintCtx.run();
                });
                ctx[i] = c;
                LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.MATCH_PARENT, 1f);
                cp.setMargins(k == 0 ? 0 : dp(5), 0, k == 0 ? dp(5) : 0, 0);
                row.addView(c, cp);
            }
            LinearLayout.LayoutParams rp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(40));
            rp.topMargin = r == 0 ? 0 : dp(8);
            grid.addView(row, rp);
        }
        paintCtx.run();
        box.addView(grid, topParams(8));

        box.addView(smallLabel("DATUM / UHRZEIT"), topParams(16));
        TextView whenText = text("", 16, LAMBDA, true);
        whenText.setPadding(0, dp(10), 0, dp(10));
        Runnable showWhen = () -> whenText.setText(Times.day(when.getTimeInMillis()) + " · "
                + Times.clock(when.getTimeInMillis()) + " Uhr");
        showWhen.run();
        int style = pal.light ? android.R.style.Theme_DeviceDefault_Light_Dialog
                : android.R.style.Theme_DeviceDefault_Dialog;
        whenText.setOnClickListener(v -> new DatePickerDialog(this, style, (picker, y, m, day) -> {
            when.set(y, m, day);
            showWhen.run();
            new TimePickerDialog(this, style, (clock, h, min) -> {
                when.set(Calendar.HOUR_OF_DAY, h);
                when.set(Calendar.MINUTE, min);
                showWhen.run();
            }, when.get(Calendar.HOUR_OF_DAY), when.get(Calendar.MINUTE), true).show();
        }, when.get(Calendar.YEAR), when.get(Calendar.MONTH), when.get(Calendar.DAY_OF_MONTH)).show());
        box.addView(whenText);
        box.addView(smallLabel("NOTIZ (OPTIONAL)"), topParams(8));
        EditText note = new EditText(this);
        note.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_CAP_SENTENCES);
        note.setFilters(new InputFilter[]{new InputFilter.LengthFilter(Glucoses.NOTE_MAX)});
        note.setTextColor(TEXT);
        note.setSingleLine(true);
        box.addView(note, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        TextView error = text("", 14, pal.alarm, false);
        error.setVisibility(View.GONE);
        box.addView(error, topParams(10));
        // room under the last field, so nothing ends right at the buttons; the sheet scrolls, and with the keyboard
        // open it shrinks instead of sliding under it (adjustResize) - everything stays reachable
        box.setPadding(box.getPaddingLeft(), box.getPaddingTop(), box.getPaddingRight(), dp(20));
        ScrollView scroll = new ScrollView(this);
        scroll.setFillViewport(true);
        scroll.addView(box);

        AlertDialog d = dialog("Blutzucker eintragen").setView(scroll)
                .setPositiveButton("Speichern", null)   // set below, so a wrong entry keeps the dialog open
                .setNegativeButton("Abbrechen", null)
                .create();
        if (d.getWindow() != null) d.getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
        show(d);
        d.getButton(DialogInterface.BUTTON_POSITIVE).setOnClickListener(v -> {
            double typed = Glucoses.parse(value.getText());
            String why = Glucoses.check(typed, unit[0]);
            if (why != null) {
                error.setText(why);
                error.setVisibility(View.VISIBLE);
                return;
            }
            int at = glucoses.add(new Glucoses.Reading(when.getTimeInMillis(), Glucoses.toMgdl(typed, unit[0]),
                    Glucoses.CONTEXTS[context[0]], Glucoses.HAND, note.getText().toString()));
            gluAdapter.notifyItemInserted(at);
            gluList.scrollToPosition(at);
            refreshGlu();
            d.dismiss();
        });
    }

    private LinearLayout.LayoutParams topParams(int topDp) {
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(topDp);
        return lp;
    }

    // ---------- the fasting mode ----------

    /** Whether the fasting view stands on its side (only the charts, nothing else on screen). */
    private boolean fastingFull() {
        return tab == TAB_FAST && getResources().getConfiguration().orientation == Configuration.ORIENTATION_LANDSCAPE;
    }

    /** The banner, the hint card and the head of the fasting view for the shown person's fasts. */
    private void refreshFast() {
        if (fastBanner == null || fasts == null) return;
        Fasts.Fast f = fasts.active();
        long now = System.currentTimeMillis();
        boolean show = f != null && !fastingFull();
        fastBanner.setVisibility(show ? View.VISIBLE : View.GONE);
        if (f != null) fastBannerText.setText(Fasts.banner(f, now, java.util.TimeZone.getDefault()));
        // the newest systolic value and glucose inside the running fast
        int sys = 0, glu = 0;
        if (f != null) {
            for (int i = 0; i < pressures.size(); i++) {
                if (f.contains(pressures.get(i).time)) {
                    sys = pressures.get(i).sys;
                    break;
                }
            }
            for (int i = 0; i < glucoses.size(); i++) {
                if (f.contains(glucoses.get(i).time)) {
                    glu = glucoses.get(i).mgdl;
                    break;
                }
            }
        }
        Fasts.Level level = f == null ? Fasts.Level.NONE : Fasts.safety(sys, glu);
        if (level == Fasts.Level.NONE || !show) {
            fastWarn.setVisibility(View.GONE);
        } else {
            boolean red = level == Fasts.Level.RED;
            int c = red ? pal.alarm : pal.scoreMid;
            String title = red ? "Vorsicht – Werte sehr niedrig. Fasten unterbrechen und ärztlich abklären."
                    : "Werte niedrig – achte auf Schwindel oder Schwäche; bei Beschwerden Fasten unterbrechen.";
            String values = (sys > 0 ? "SYS " + sys : "") + (sys > 0 && glu > 0 ? " · " : "")
                    + (glu > 0 ? "Zucker " + Glucoses.both(glu) : "");
            SpannableString sp = new SpannableString(title + "\n" + values + " – ein Hinweis, keine Diagnose.");
            sp.setSpan(new ForegroundColorSpan(c), 0, title.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
            sp.setSpan(new ForegroundColorSpan(MUTED), title.length(), sp.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
            fastWarn.setText(sp);
            GradientDrawable g = round(CARD, 12);
            g.setStroke(Math.max(2, dp(2)), c);
            fastWarn.setBackground(g);
            fastWarn.setVisibility(View.VISIBLE);
        }
        refreshFastHead(f);
    }

    /** The head of the fasting view: start, or the running fast with "Bearbeiten" and "Fasten beenden". */
    private void refreshFastHead(Fasts.Fast active) {
        if (fastHead == null) return;
        fastHead.removeAllViews();
        if (active != null) {
            fastHead.addView(text("Läuft seit " + Times.day(active.start) + ", " + Times.clock(active.start) + " Uhr"
                    + (active.plannedDays > 0 ? " · geplant " + active.plannedDays + " Tage" : ""), 13, TEXT, false));
            LinearLayout row = new LinearLayout(this);
            row.setOrientation(LinearLayout.HORIZONTAL);
            TextView edit = text("Bearbeiten", 14, TEXT, true);
            edit.setGravity(Gravity.CENTER);
            paintGreen(edit, false);
            edit.setOnClickListener(v -> editFast(active));
            Button end = button("Fasten beenden", pal.chipOn);
            end.setTextColor(pal.chipOnInk);
            end.setOnClickListener(v -> endFast(active));
            LinearLayout.LayoutParams a = new LinearLayout.LayoutParams(0, dp(44), 1f);
            a.rightMargin = dp(5);
            row.addView(edit, a);
            LinearLayout.LayoutParams b = new LinearLayout.LayoutParams(0, dp(44), 1f);
            b.leftMargin = dp(5);
            row.addView(end, b);
            fastHead.addView(row, topParams(8));
            return;
        }
        Button start = button("Fasten starten", pal.chipOn);
        start.setTextColor(pal.chipOnInk);
        start.setOnClickListener(v -> startFast());
        fastHead.addView(start, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(48)));
        Fasts.Fast last = fasts.newest();
        if (last != null) {
            TextView t = text("Zuletzt: " + Times.day(last.start) + " bis " + Times.day(last.end) + " · bearbeiten",
                    13, PHI, false);
            t.setPadding(0, dp(8), 0, 0);
            t.setOnClickListener(v -> editFast(last));
            fastHead.addView(t);
        }
    }

    /** The page's live data again, and the page reloaded only when it changed. */
    private void reloadFastPage() {
        String j = buildLiveJson();
        if (j.equals(liveFastsJson)) return;
        liveFastsJson = j;
        if (fastWeb != null) fastWeb.reload();
    }

    private String buildLiveJson() {
        try {
            List<Weighings.Weighing> w = new ArrayList<>();
            for (int i = 0; i < weighings.size(); i++) w.add(weighings.get(i));
            List<Pressures.Reading> b = new ArrayList<>();
            for (int i = 0; i < pressures.size(); i++) b.add(pressures.get(i));
            List<Glucoses.Reading> g = new ArrayList<>();
            for (int i = 0; i < glucoses.size(); i++) g.add(glucoses.get(i));
            return FastLive.build(fasts.all(), w, profile, b, g, System.currentTimeMillis(),
                    java.util.TimeZone.getDefault()).toString();
        } catch (org.json.JSONException e) {
            return "{\"fasts\":[],\"days\":{}}";
        }
    }

    /** After a change of a fast: banner, head, page, reminder. */
    private void fastsChanged() {
        refreshFast();
        reloadFastPage();
        FastReminder.schedule(this);
    }

    /** Date and time chosen in Android's pickers, then {@code after}. */
    private void pickDateTime(Calendar when, Runnable after) {
        int style = pal.light ? android.R.style.Theme_DeviceDefault_Light_Dialog
                : android.R.style.Theme_DeviceDefault_Dialog;
        new DatePickerDialog(this, style, (picker, y, m, day) -> {
            when.set(y, m, day);
            after.run();
            new TimePickerDialog(this, style, (clock, h, min) -> {
                when.set(Calendar.HOUR_OF_DAY, h);
                when.set(Calendar.MINUTE, min);
                after.run();
            }, when.get(Calendar.HOUR_OF_DAY), when.get(Calendar.MINUTE), true).show();
        }, when.get(Calendar.YEAR), when.get(Calendar.MONTH), when.get(Calendar.DAY_OF_MONTH)).show();
    }

    private TextView whenField(LinearLayout box, String label, Calendar when) {
        box.addView(smallLabel(label), topParams(16));
        TextView t = text("", 16, LAMBDA, true);
        t.setPadding(0, dp(10), 0, dp(10));
        Runnable show = () -> t.setText(Times.day(when.getTimeInMillis()) + " · " + Times.clock(when.getTimeInMillis())
                + " Uhr");
        show.run();
        t.setOnClickListener(v -> pickDateTime(when, show));
        box.addView(t);
        return t;
    }

    private static Calendar nowMinute() {
        Calendar c = Calendar.getInstance();
        c.set(Calendar.SECOND, 0);
        c.set(Calendar.MILLISECOND, 0);
        return c;
    }

    /** The planned length: 5 days, 7 days or own (a number field), green when chosen. Returns the getter. */
    private java.util.function.IntSupplier plannedField(LinearLayout box, int current) {
        box.addView(smallLabel("GEPLANT"), topParams(16));
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        String[] words = {"5 Tage", "7 Tage", "eigene"};
        TextView[] chips = new TextView[3];
        int[] chosen = {current == 5 ? 0 : current == 7 ? 1 : current > 0 ? 2 : 0};
        EditText own = new EditText(this);
        own.setInputType(InputType.TYPE_CLASS_NUMBER);
        own.setFilters(new InputFilter[]{new InputFilter.LengthFilter(2)});
        own.setTextColor(TEXT);
        own.setHint("Tage");
        own.setText(chosen[0] == 2 ? String.valueOf(current) : "");
        Runnable paint = () -> {
            for (int i = 0; i < 3; i++) paintPick(chips[i], i == chosen[0]);
            own.setVisibility(chosen[0] == 2 ? View.VISIBLE : View.GONE);
        };
        for (int i = 0; i < 3; i++) {
            int k = i;
            TextView c = text(words[i], 14, TEXT, true);
            c.setGravity(Gravity.CENTER);
            c.setOnClickListener(v -> {
                chosen[0] = k;
                paint.run();
            });
            chips[i] = c;
            LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(0, dp(TAB_HEIGHT), 1f);
            cp.setMargins(i == 0 ? 0 : dp(4), 0, i == 2 ? 0 : dp(4), 0);
            row.addView(c, cp);
        }
        paint.run();
        box.addView(row, topParams(8));
        box.addView(own, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        return () -> chosen[0] == 0 ? 5 : chosen[0] == 1 ? 7 : number(own);
    }

    private EditText noteField(LinearLayout box, String value) {
        box.addView(smallLabel("NOTIZ (OPTIONAL)"), topParams(16));
        EditText note = new EditText(this);
        note.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_CAP_SENTENCES);
        note.setFilters(new InputFilter[]{new InputFilter.LengthFilter(Fasts.NOTE_MAX)});
        note.setTextColor(TEXT);
        note.setSingleLine(true);
        note.setText(value);
        box.addView(note, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        return note;
    }

    private LinearLayout formBox() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(24), dp(4), dp(24), dp(20));
        if (Weighings.countOn(on) > 1) box.addView(text("Für " + names[person] + ".", 14, MUTED, false));
        return box;
    }

    private AlertDialog formDialog(String title, LinearLayout box, String ok) {
        ScrollView scroll = new ScrollView(this);
        scroll.addView(box);
        AlertDialog d = dialog(title).setView(scroll).setPositiveButton(ok, null).setNegativeButton("Abbrechen", null)
                .create();
        if (d.getWindow() != null) d.getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
        return d;
    }

    private TextView errorLine(LinearLayout box) {
        TextView e = text("", 14, pal.alarm, false);
        e.setVisibility(View.GONE);
        box.addView(e, topParams(10));
        return e;
    }

    private static void fail(TextView error, String why) {
        error.setText(why);
        error.setVisibility(View.VISIBLE);
    }

    /** "Fasten starten": planned length, start (now, or earlier), a note. */
    private void startFast() {
        if (fasts.active() != null || refuseViewOnly()) return;
        LinearLayout box = formBox();
        java.util.function.IntSupplier planned = plannedField(box, 5);
        Calendar start = nowMinute();
        whenField(box, "BEGINN", start);
        EditText note = noteField(box, "");
        TextView error = errorLine(box);
        AlertDialog d = formDialog("Fasten starten", box, "Starten");
        show(d);
        d.getButton(DialogInterface.BUTTON_POSITIVE).setOnClickListener(v -> {
            int days = planned.getAsInt();
            if (days < 1 || days > 60) {
                fail(error, "Geplante Dauer zwischen 1 und 60 Tagen.");
                return;
            }
            if (start.getTimeInMillis() > System.currentTimeMillis() + 60_000) {
                fail(error, "Der Beginn liegt in der Zukunft.");
                return;
            }
            fasts.put(new Fasts.Fast(null, start.getTimeInMillis(), 0, days, note.getText().toString()));
            d.dismiss();
            // the morning reminder needs the permission to show notifications (Android 13 and later)
            if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                    != PackageManager.PERMISSION_GRANTED) {
                requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIFY);
            }
            fastsChanged();
        });
    }

    /** "Fasten beenden": the end, now or earlier. */
    private void endFast(Fasts.Fast f) {
        if (refuseViewOnly()) return;
        LinearLayout box = formBox();
        Calendar end = nowMinute();
        whenField(box, "ENDE", end);
        TextView error = errorLine(box);
        AlertDialog d = formDialog("Fasten beenden", box, "Beenden");
        show(d);
        d.getButton(DialogInterface.BUTTON_POSITIVE).setOnClickListener(v -> {
            long e = end.getTimeInMillis();
            if (e <= f.start) {
                fail(error, "Das Ende muss nach dem Beginn liegen.");
                return;
            }
            fasts.put(f.withEnd(Math.min(e, System.currentTimeMillis() + 60_000)));
            d.dismiss();
            fastsChanged();
        });
    }

    /** Start, end (once ended), plan and note changed afterwards - the measurements follow by their time; or deleted. */
    private void editFast(Fasts.Fast f) {
        if (refuseViewOnly()) return;
        LinearLayout box = formBox();
        java.util.function.IntSupplier planned = plannedField(box, f.plannedDays);
        Calendar start = Calendar.getInstance();
        start.setTimeInMillis(f.start);
        whenField(box, "BEGINN", start);
        Calendar end = Calendar.getInstance();
        if (!f.open()) {
            end.setTimeInMillis(f.end);
            whenField(box, "ENDE", end);
        } else {
            box.addView(text("Läuft noch – das Ende setzt „Fasten beenden“.", 13, MUTED, false), topParams(12));
        }
        EditText note = noteField(box, f.note);
        TextView error = errorLine(box);
        AlertDialog d = formDialog("Fasten bearbeiten", box, "Speichern");
        d.setButton(DialogInterface.BUTTON_NEUTRAL, "Löschen", (x, y) -> { });
        show(d);
        Button del = d.getButton(DialogInterface.BUTTON_NEUTRAL);
        if (del != null) {
            del.setTypeface(orbitron);
            del.setAllCaps(false);
            del.setTextColor(pal.alarm);
            del.setOnClickListener(v -> {
                AlertDialog sure = dialog("Fasten löschen?").setMessage("Die Messungen bleiben, nur dieses Fasten verschwindet.")
                        .setPositiveButton("Löschen", (a, b) -> {
                            fasts.remove(f.id);
                            d.dismiss();
                            fastsChanged();
                        }).setNegativeButton("Abbrechen", null).create();
                show(sure);
            });
        }
        d.getButton(DialogInterface.BUTTON_POSITIVE).setOnClickListener(v -> {
            int days = planned.getAsInt();
            if (days < 1 || days > 60) {
                fail(error, "Geplante Dauer zwischen 1 und 60 Tagen.");
                return;
            }
            long s0 = start.getTimeInMillis(), e0 = f.open() ? 0 : end.getTimeInMillis();
            if (!f.open() && e0 <= s0) {
                fail(error, "Das Ende muss nach dem Beginn liegen.");
                return;
            }
            fasts.put(new Fasts.Fast(f.id, s0, e0, days, note.getText().toString()));
            d.dismiss();
            fastsChanged();
        });
    }

    /**
     * The scale tab: the big card (state line, the newest weigh-in in pills, the fitness score) over the list of
     * weigh-ins. Scrolling the list up pushes the card away until the compact bar is left (CollapsingHeader); back at
     * the list's top the card comes down again (Doc, 20.11.2026: "Wenn ich nach oben scrolle, müssen wir das
     * intelligenter machen, so dass ich unten die einzelnen Daten sehen kann").
     */
    private View buildScalePage() {
        LinearLayout head = new LinearLayout(this);
        head.setOrientation(LinearLayout.VERTICAL);

        // whose values are shown: Doc | the second person (Doc, 20.11.2026: two people use the scale)
        LinearLayout persons = personSwitch(personChips);
        personRow = persons;
        paintPersons();
        LinearLayout.LayoutParams pp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        pp.topMargin = dp(12);
        pp.bottomMargin = dp(4);
        head.addView(persons, pp);

        // what is happening, only while something does (connecting, measuring, done, a problem); a tap fixes
        // permission or Bluetooth
        scaleState = text("", 16, TEXT, true);
        scaleState.setGravity(Gravity.CENTER);
        scaleState.setVisibility(View.GONE);
        scaleState.setPadding(0, dp(6), 0, dp(4));
        scaleState.setOnClickListener(v -> onScaleStateTapped());
        head.addView(scaleState, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));

        // the weight in a pill like the tiles below, its label the moment of the weigh-in (Doc, 19.11.2026: "Gewicht
        // braucht man da nicht schreiben ... in die Pille rein, das Datum und die Uhrzeit")
        resWhen = pillLabel("");
        resWeight = new DigitsView(this, orbitron, 48, MUTED);
        resWeight.setText("–");
        LinearLayout weightPill = pill(resWhen, resWeight, 66);
        weightPill.setOnClickListener(v -> { if (weighings.size() > 0) openInfo(TileInfo.Key.WEIGHT); });
        head.addView(weightPill, pillParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, true));
        LinearLayout r1 = new LinearLayout(this), r2 = new LinearLayout(this), r3 = new LinearLayout(this),
                r4 = new LinearLayout(this);
        tFat = tile(r1, "KÖRPERFETT", TileInfo.Key.FAT);
        tWater = tile(r1, "WASSER", TileInfo.Key.WATER);
        tMuscle = tile(r2, "MUSKELMASSE", TileInfo.Key.MUSCLE);   // Doc, 09.12.2026: "Muskelmasse OHNE Schätzung"
        tBmi = tile(r2, "BMI", TileInfo.Key.BMI);
        tWaist = tile(r3, "BAUCH", TileInfo.Key.WAIST);
        tWhtr = tile(r3, "BAUCH/GRÖSSE", TileInfo.Key.WHTR);
        tHip = tile(r4, "HÜFTE", TileInfo.Key.HIP);
        tWhr = tile(r4, "BAUCH/HÜFTE", TileInfo.Key.WHR);
        head.addView(r1);
        head.addView(r2);
        head.addView(r3);
        head.addView(r4);
        head.addView(buildFitness());
        resNote = text("", 12, MUTED, false);
        resNote.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(6);
        head.addView(resNote, lp);

        View tail = sectionHead("MESSUNGEN", "Profil", v -> editProfile());
        listTitle = (TextView) ((ViewGroup) tail).getChildAt(0);   // "MESSUNGEN · DOC": whose list this is
        tail.setPadding(0, dp(6), 0, 0);

        scaleAdapter = new ScaleAdapter();
        scaleList = listView(scaleAdapter, pos -> {
            if (refuseViewOnly()) {
                scaleAdapter.notifyItemChanged(pos);
                return;
            }
            Weighings.Weighing gone = weighings.remove(pos);
            scaleAdapter.notifyItemRemoved(pos);
            offerUndo("Gelöscht: " + Times.kg(gone.kg()), () -> {
                weighings.insert(pos, gone);
                scaleAdapter.notifyItemInserted(Math.min(pos, weighings.size() - 1));
                refreshScale();
            });
            refreshScale();
        }, this::viewOnly);
        scaleEmpty = emptyText("Noch keine Messungen.");
        paintPersons();
        scaleHead = new CollapsingHeader(this, head, tail, listBox(scaleList, scaleEmpty), scaleList, buildCompact());
        return scaleHead;
    }

    /**
     * The compact bar of the collapsed scale card: date and weight, fat and fitness of the newest weigh-in in pills -
     * or, while a weigh-in runs or something needs fixing, the state line in their place. A tap opens the card again.
     */
    private View buildCompact() {
        FrameLayout bar = new FrameLayout(this);
        bar.setBackgroundColor(BG);   // covers the strip of the card left under it
        bar.setPadding(0, 0, 0, dp(2));
        LinearLayout pills = new LinearLayout(this);
        pills.setOrientation(LinearLayout.HORIZONTAL);
        pills.setBaselineAligned(false);
        compactWhen = pillLabel("");
        compactWeight = new DigitsView(this, orbitron, 18, LAMBDA);
        pills.addView(pill(compactWhen, compactWeight, 24), pillParams(0, 1.4f, true));
        compactFat = new DigitsView(this, orbitron, 18, TEXT);
        pills.addView(pill(pillLabel("FETT"), compactFat, 24), pillParams(0, 1f, false));
        compactFit = new DigitsView(this, orbitron, 18, MUTED);
        pills.addView(pill(pillLabel("FITNESS"), compactFit, 24), pillParams(0, 1f, false));
        bar.addView(pills, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        compactPills = pills;
        compactState = text("", 14, TEXT, true);
        compactState.setGravity(Gravity.CENTER);
        compactState.setMaxLines(2);
        compactState.setPadding(0, dp(PILL_GAP), 0, 0);
        compactState.setVisibility(View.INVISIBLE);
        bar.addView(compactState, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        bar.setOnClickListener(v -> {
            scaleList.scrollToPosition(0);
            scaleHead.setOpen(true, true);
        });
        return bar;
    }

    /**
     * The fitness score under the tiles (Doc, 19.11.2026: "Ein Indikator von grottenschlecht bis 10 Top-Athlet"):
     * the number and its word in the colour of the bar, the bar, one or two sentences on the values, the disclaimer.
     * A box in the card colour on the page, like the pills.
     */
    private View buildFitness() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setBackground(round(CARD, PILL_RADIUS));
        box.setPadding(dp(12), dp(4), dp(12), dp(8));
        LinearLayout head = new LinearLayout(this);
        head.setOrientation(LinearLayout.HORIZONTAL);
        head.setGravity(Gravity.CENTER_VERTICAL);
        fitNumber = new DigitsView(this, orbitron, 30, MUTED);
        fitNumber.setGravity(Gravity.START);
        fitNumber.setPadding(0, 0, dp(10), 0);
        head.addView(fitNumber, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(42)));
        fitWord = text("", 18, MUTED, true);
        head.addView(fitWord, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        TextView label = text("FITNESS", 11, MUTED, true);
        label.setLetterSpacing(0.08f);
        head.addView(label);
        box.addView(head);
        fitBar = new ScoreBar(this, pal.scoreLow, pal.scoreMid, pal.scoreHigh);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(10));
        lp.topMargin = dp(2);
        box.addView(fitBar, lp);
        fitText = text("", 13, TEXT, false);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(8);
        box.addView(fitText, lp);
        fitNote = text(FitnessScore.DISCLAIMER, 11, MUTED, false);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(4);
        box.addView(fitNote, lp);
        box.setLayoutParams(pillParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, true));
        // a tap opens the course of the score with the average bar (Doc, 09.12.2026), as the tiles open theirs
        box.setOnClickListener(v -> openFitness());
        fitBox = box;
        fitHead = head;
        box.setVisibility(View.GONE);
        return box;
    }

    /**
     * One tile under the weight, two to a row: the shared pill with the value, and under it the range bar and the
     * reference line. Both tiles of a row are as high as the higher one.
     */
    private Tile tile(LinearLayout row, String label, TileInfo.Key key) {
        DigitsView v = new DigitsView(this, orbitron, 20, TEXT);
        v.setText("–");
        RangeBar bar = new RangeBar(this, pal.scoreHigh, pal.scoreMid, pal.scoreLow, TEXT, CARD);
        bar.setScale(null);
        TextView note = text("", 10, MUTED, false);
        note.setGravity(Gravity.CENTER_HORIZONTAL);
        // always one line (Doc, 20.11.2026: "dass da immer nur eine Zeile steht"): a little smaller rather than wrapped
        note.setMaxLines(1);
        note.setAutoSizeTextTypeUniformWithConfiguration(7, 10, 1, TypedValue.COMPLEX_UNIT_SP);
        LinearLayout p = pill(pillLabel(label), v, 28);
        LinearLayout.LayoutParams bp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(12));
        bp.topMargin = dp(4);
        p.addView(bar, bp);
        LinearLayout.LayoutParams np = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        np.topMargin = dp(3);
        p.addView(note, np);
        row.setBaselineAligned(false);
        LinearLayout.LayoutParams lp = pillParams(0, 1f, row.getChildCount() == 0);
        lp.height = ViewGroup.LayoutParams.MATCH_PARENT;   // as high as its neighbour
        row.addView(p, lp);
        Tile t = new Tile(key, v, bar, note);
        p.setOnClickListener(x -> t.tapped());
        return t;
    }

    /**
     * The detail sheet of a value (Doc, 20.11.2026: "dass man dort genauere Informationen findet, warum das schlecht,
     * gut oder whatsoever ist", then "natürlich der Verlauf"): the value of the weigh-in on the card (the newest, or the
     * one tapped in the list) with its word, the course over all
     * weigh-ins with the zones behind it (and the goal lines for the waist), every zone with its numbers, then what it
     * is, how it is measured, what moves it, why it matters, the source and the disclaimer (TileInfo, History).
     */
    private void openInfo(TileInfo.Key key) {
        if (weighings.size() == 0) return;
        TileInfo info = TileInfo.of(key);
        int at = shownWeighing();
        Weighings.Weighing newest = weighings.get(at);   // the one on the card
        Ranges.Scale scale = History.scale(newest, key, profile);
        List<Weighings.Weighing> all = new ArrayList<>();
        for (int i = 0; i < weighings.size(); i++) all.add(weighings.get(i));
        List<History.Point> points = History.series(all, key, profile, this::scaleNameOf);
        int dec = History.decimals(key);
        String unit = History.unit(key);

        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(20), 0, dp(20), dp(8));
        double now = History.value(newest, key, profile);
        String shown = Double.isNaN(now) ? "–"
                : String.format(java.util.Locale.GERMANY, "%." + dec + "f", now) + (unit.isEmpty() ? "" : " " + unit);
        String word = scale == null ? null : scale.word();
        TextView value = text(shown + (word == null ? "" : "  ·  " + word), 20, scale == null ? TEXT : zoneColor(scale), true);
        box.addView(value);

        // the course
        box.addView(smallLabel("VERLAUF"), sectionParams(16));
        if (points.isEmpty()) {
            box.addView(text("Noch kein Wert eingetragen.", 13, MUTED, false), sectionParams(4));
        } else {
            HistoryChart chart = new HistoryChart(this, orbitron, LAMBDA, TEXT, MUTED, CARD,
                    pal.scoreHigh, pal.scoreMid, pal.scoreLow);
            chart.setData(points, scale, History.goals(key, profile), dec);
            chart.setFormat(null, unit);
            chart.setTipColor(BG);
            LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT,
                    dp(170) + chart.statsHeight());
            cp.topMargin = dp(6);
            box.addView(chart, cp);
            if (points.size() == 1) box.addView(text(TileInfo.FEW, 12, MUTED, false), sectionParams(2));
        }

        // the zones with their numbers, the value's own marked
        if (scale != null) {
            box.addView(smallLabel("BEREICHE"), sectionParams(16));
            Ranges.Band current = scale.band();
            for (int i = 0; i < scale.bands.length; i++) {
                Ranges.Band b = scale.bands[i];
                LinearLayout row = new LinearLayout(this);
                row.setOrientation(LinearLayout.HORIZONTAL);
                row.setGravity(Gravity.CENTER_VERTICAL);
                GradientDrawable dot = new GradientDrawable();
                dot.setShape(GradientDrawable.OVAL);
                dot.setColor(b.zone == Ranges.Zone.GOOD ? pal.scoreHigh : b.zone == Ranges.Zone.BORDER ? pal.scoreMid : pal.scoreLow);
                dot.setSize(dp(10), dp(10));
                boolean here = b == current;
                TextView w = text(b.word + (here ? "  ← jetzt" : ""), 14, here ? TEXT : MUTED, here);
                w.setCompoundDrawablesRelativeWithIntrinsicBounds(dot, null, null, null);
                w.setCompoundDrawablePadding(dp(8));
                row.addView(w, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
                row.addView(text(scale.span(i), 14, here ? TEXT : MUTED, false));
                box.addView(row, sectionParams(4));
            }
        }

        String[][] parts = {{"WAS ES IST", info.what}, {"WIE GEMESSEN", info.how}, {"WAS ES VERÄNDERT", info.moves},
                {"WARUM ES ZÄHLT", info.why}, {"QUELLE", info.source}};
        for (String[] part : parts) {
            box.addView(smallLabel(part[0]), sectionParams(16));
            box.addView(text(part[1], 14, TEXT, false), sectionParams(4));
        }
        box.addView(text(TileInfo.LEGEND, 12, MUTED, false), sectionParams(16));
        box.addView(text(FitnessScore.DISCLAIMER, 12, MUTED, false), sectionParams(4));

        ScrollView scroll = new ScrollView(this);
        scroll.setOnScrollChangeListener((sv, x, y, ox, oy) -> HistoryChart.letGoAll());
        scroll.addView(box);
        AlertDialog.Builder b = dialog(info.title).setView(scroll).setNegativeButton("Schließen", null);
        if (TileInfo.typedIn(key)) {
            b.setPositiveButton(newest.hasWaist() || newest.hasHip() ? "Ändern" : "Eintragen", (x, which) -> editGirths(at));
        }
        show(b.create());
    }

    private LinearLayout.LayoutParams sectionParams(int topDp) {
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(topDp);
        return lp;
    }

    private View sectionHead(String title, String action, View.OnClickListener onAction) {
        LinearLayout head = new LinearLayout(this);
        head.setOrientation(LinearLayout.HORIZONTAL);
        head.setGravity(Gravity.CENTER_VERTICAL);
        TextView t = text(title, 13, MUTED, true);
        t.setLetterSpacing(0.12f);
        head.addView(t, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        if (action != null) {
            TextView a = text(action, 13, LAMBDA, true);
            a.setPadding(dp(10), dp(10), 0, dp(10));
            a.setOnClickListener(onAction);
            head.addView(a);
        } else {
            head.setMinimumHeight(dp(38));
        }
        return head;
    }

    private LinearLayout.LayoutParams headParams() {
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(28);
        return lp;
    }

    /** A list with swipe-to-delete; the bottom stays free for the undo bar. */
    private RecyclerView listView(RecyclerView.Adapter<?> a, IntConsumer onSwiped) {
        return listView(a, onSwiped, () -> false);
    }

    /** The same; while {@code locked} says so (a member's phone, Doc's values shown) a row does not swipe at all. */
    private RecyclerView listView(RecyclerView.Adapter<?> a, IntConsumer onSwiped,
                                  java.util.function.BooleanSupplier locked) {
        RecyclerView rv = new RecyclerView(this);
        rv.setLayoutManager(new LinearLayoutManager(this));
        rv.setAdapter(a);
        rv.setPadding(0, 0, 0, dp(64));
        rv.setClipToPadding(false);
        new ItemTouchHelper(new ItemTouchHelper.SimpleCallback(0, ItemTouchHelper.LEFT | ItemTouchHelper.RIGHT) {
            @Override
            public boolean onMove(@NonNull RecyclerView r, @NonNull RecyclerView.ViewHolder x, @NonNull RecyclerView.ViewHolder y) {
                return false;
            }

            @Override
            public int getSwipeDirs(@NonNull RecyclerView r, @NonNull RecyclerView.ViewHolder vh) {
                return locked.getAsBoolean() ? 0 : super.getSwipeDirs(r, vh);
            }

            @Override
            public void onSwiped(@NonNull RecyclerView.ViewHolder vh, int dir) {
                int pos = vh.getBindingAdapterPosition();
                if (pos != RecyclerView.NO_POSITION) onSwiped.accept(pos);
            }
        }).attachToRecyclerView(rv);
        return rv;
    }

    private TextView emptyText(String s) {
        TextView t = text(s, 14, MUTED, false);
        t.setGravity(Gravity.CENTER_HORIZONTAL);
        t.setPadding(0, dp(18), 0, 0);
        return t;
    }

    private FrameLayout listBox(RecyclerView rv, TextView emptyView) {
        FrameLayout box = new FrameLayout(this);
        box.addView(rv, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        box.addView(emptyView, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        return box;
    }

    private final Runnable hideUndo = () -> undoBar.setVisibility(View.GONE);

    private void offerUndo(String what, Runnable restore) {
        undoText.setText(what);
        ((View) undoBar.getTag()).setOnClickListener(v -> {
            restore.run();
            undoBar.setVisibility(View.GONE);
            ui.removeCallbacks(hideUndo);
        });
        undoBar.setVisibility(View.VISIBLE);
        ui.removeCallbacks(hideUndo);
        ui.postDelayed(hideUndo, UNDO_MS);
    }

    /** What the fasting page may ask the app: only the key of the colour scheme (dark / grey / light). */
    private static final class FastingBridge {
        private final String theme;
        private final java.util.function.Supplier<String> live;

        FastingBridge(String theme, java.util.function.Supplier<String> live) {
            this.theme = theme;
            this.live = live;
        }

        @JavascriptInterface
        public String theme() {
            return theme;
        }

        /** the fasts recorded in DocFit and the days of their measurements, in the page's shape (FastLive) */
        @JavascriptInterface
        public String liveFasts() {
            return live.get();
        }
    }

    private static final class Row extends RecyclerView.ViewHolder {
        final TextView day, sub;
        final DigitsView value;
        /** only in a list row (newRow): the small second value right under the big one (pulse, mmol/L), else null */
        final TextView under;
        /** only in a weigh-in row (newScaleRow): the fitness score behind the date and the edit pencil, else null */
        final TextView score;
        final ImageView edit;
        /** only in a weigh-in row: the name of the scale it came from, else null */
        TextView where;

        Row(View v, TextView day, TextView sub, DigitsView value, TextView under) {
            this(v, day, sub, value, under, null, null);
        }

        Row(View v, TextView day, TextView sub, DigitsView value, TextView under, TextView score, ImageView edit) {
            super(v);
            this.day = day;
            this.sub = sub;
            this.value = value;
            this.under = under;
            this.score = score;
            this.edit = edit;
        }
    }

    /**
     * One row of the lists of times, blood pressure and glucose - flat (Doc, 30.11.2026: "die Kacheln flacher ... den
     * Puls mit rüber unter die Zahlen"): on the left the day with the time in one line ({@link #when}) and under it
     * what else belongs to the reading (a note at its end); on the right the big value, as high as its digits need,
     * in the room of {@code widest}, and a second value small right under it. Every line stays one line (oneLine), so
     * all rows of a list are equally high ("Geht nie", Doc, 30.11.2026, about rows of different heights). The adapter
     * shows or hides the second line and the small value for its whole list, never row by row.
     */
    private Row newRow(String widest) {
        LinearLayout v = new LinearLayout(this);
        v.setOrientation(LinearLayout.HORIZONTAL);
        v.setGravity(Gravity.CENTER_VERTICAL);
        v.setBackground(round(CARD, 12));
        // the rows use the width: date flush left, value flush right (Doc, 20.11.2026: "Das kann durchaus noch ein
        // bisschen nach links und rechts")
        v.setPadding(dp(12), dp(8), dp(12), dp(8));
        RecyclerView.LayoutParams lp = new RecyclerView.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(8);
        v.setLayoutParams(lp);
        LinearLayout left = new LinearLayout(this);
        left.setOrientation(LinearLayout.VERTICAL);
        TextView day = oneLine(15, TEXT);
        TextView sub = oneLine(13, MUTED);
        sub.setVisibility(View.GONE);
        left.addView(day);
        left.addView(sub);
        v.addView(left, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        LinearLayout right = new LinearLayout(this);
        right.setOrientation(LinearLayout.VERTICAL);
        right.setGravity(Gravity.END);
        right.setPadding(dp(10), 0, 0, 0);
        DigitsView value = new DigitsView(this, orbitron, 22, LAMBDA);   // the times stand digit under digit
        value.setGravity(Gravity.END);
        value.setTight(true);
        value.setReserve(widest);
        right.addView(value, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        TextView under = oneLine(12, MUTED);
        under.setGravity(Gravity.END);
        under.setVisibility(View.GONE);
        right.addView(under, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        v.addView(right);
        return new Row(v, day, sub, value, under);
    }

    /**
     * A line of a list row that never wraps: one line, at most 2 sp smaller before it is cut with "…",
     * and always as high as at its own size - a shrunk line must not make its row lower than the others.
     */
    private TextView oneLine(int sp, int color) {
        TextView t = text("", sp, color, false);
        t.setMaxLines(1);
        t.setEllipsize(TextUtils.TruncateAt.END);
        Paint.FontMetricsInt fm = t.getPaint().getFontMetricsInt();
        t.setMinHeight(fm.bottom - fm.top);
        t.setAutoSizeTextTypeUniformWithConfiguration(sp - 2, sp, 1, TypedValue.COMPLEX_UNIT_SP);
        return t;
    }

    /**
     * Today's steps anew for the "Schritte" tab: without Health Connect's permission the tab asks for it, with it
     * today's steps and the days before (the mean per day comes from them, Steps.allMean). Only the sums per day leave
     * the phone - Sync sends them to the private storage (StepDays).
     */
    private void refreshSteps() {
        if (stepsBig == null) return;
        if (member()) {   // her phone counts nothing: Doc's steps per day come with the sync, only to look at
            paintStepsHead();
            paintStepsAsk();
            return;
        }
        if (!Steps.supported()) {
            paintStepsHead();
            return;
        }
        if (!Steps.allowed(this)) {
            paintStepsHead();
            paintStepsAsk();
            return;
        }
        stepsReadAt = System.currentTimeMillis();
        Steps.read(this, getMainExecutor(), new Steps.Callback() {
            @Override
            public void onSteps(long today, Instant at, Instant until) {
                stepsProblem = null;
                stepsLive.healthConnect(at.toEpochMilli(), today, until.toEpochMilli());
                keepToday(today, at);
                paintSteps();
                readStepDays();   // and the days before, for the list of the "Schritte" tab
            }

            @Override
            public void onStepsFailed(String why) {
                stepsProblem = why;
                paintStepsHead();
            }
        });
        paintStepsAsk();
    }

    /**
     * Today's number from LiveSteps: Health Connect's sum plus what the step sensors counted since - into the
     * "Schritte" tab (its big number and today's row of the list) and the fireworks.
     */
    private void paintSteps() {
        if (stepsBig == null) return;
        long n = stepsLive.shown(System.currentTimeMillis());
        if (n < 0) return;   // Health Connect has not answered yet
        stepsShown = n;
        paintStepsHead();
        // today's row of the tab's list counts along with the big number
        if (tab == TAB_STEPS && stepsAdapter != null) {
            if (!stepRows.isEmpty() && stepRows.get(0).date.equals(LocalDate.now())) stepsAdapter.notifyItemChanged(0);
            else relistStepDays();
        }
        // over 10,000 while the steps are on screen: the small fireworks (once a day, StepFireworks)
        celebrate(stepParty.shown(n, LocalDate.now(), stepsOnScreen()));
    }

    /** The fireworks gone at once, also one still waiting for its layout. */
    private void stopFireworks() {
        fireworksWaiting = null;
        if (fireworks != null) fireworks.stop();
    }

    /** What of the steps is on screen now: the "Schritte" tab's number or nothing (StepFireworks). */
    private int stepsOnScreen() {
        if (!resumed) return StepFireworks.NONE;
        if (tab == TAB_STEPS && onScreen(stepsBig)) return StepFireworks.TAB;
        return StepFireworks.NONE;
    }

    /**
     * Shown and at least partly inside the window. Not laid out yet counts as on screen: on a fresh start Health
     * Connect may answer before the first frame, and the fireworks wait for the layout anyway (fireworksAround) - else
     * they would wait for the next step or minute.
     */
    private static boolean onScreen(View v) {
        if (v == null || !v.isShown()) return false;
        return !v.isLaidOut() || v.getGlobalVisibleRect(new Rect());
    }

    /**
     * The small fireworks where StepFireworks said (Doc, 01.12.2026: "Bei 10.000 ... kleine Mini-Feuerwerke"): around
     * the big number of the "Schritte" tab, about 2.5 s, once - and the day is kept, so they come again only tomorrow.
     */
    private void celebrate(int where) {
        if (where == StepFireworks.NONE) return;
        prefs.edit().putString(StepFireworks.KEY, stepParty.stored()).apply();
        fireworksAround(stepsBig, 34);   // up over the label, down over km and kcal
    }

    /**
     * Plays the fireworks with their bursts in the box of {@code target}, {@code growDp} higher and lower - as soon as
     * the target is laid out (a tab that has just been opened is measured only before its next frame).
     */
    private void fireworksAround(View target, int growDp) {
        if (fireworks == null || pagesBox == null || target == null) return;
        if (!target.isLaidOut() || target.isLayoutRequested()) {
            fireworksWaiting = target;
            target.getViewTreeObserver().addOnPreDrawListener(new android.view.ViewTreeObserver.OnPreDrawListener() {
                @Override
                public boolean onPreDraw() {
                    target.getViewTreeObserver().removeOnPreDrawListener(this);
                    // not when the tab was left or DocFit went to the background meanwhile
                    if (fireworksWaiting == target && target.isLaidOut()) fireworksAround(target, growDp);
                    return true;
                }
            });
            return;
        }
        fireworksWaiting = null;
        int[] at = new int[2], box = new int[2];
        target.getLocationInWindow(at);
        pagesBox.getLocationInWindow(box);
        float left = at[0] - box[0], top = at[1] - box[1];
        fireworks.play(left, top - dp(growDp), left + target.getWidth(), top + target.getHeight() + dp(growDp),
                pal.sparks);
    }

    /** Health Connect's sum anew, without the days before and quietly: a failure leaves the number as it is. */
    private void rereadSteps() {
        stepsReadAt = System.currentTimeMillis();
        Steps.read(this, getMainExecutor(), new Steps.Callback() {
            @Override
            public void onSteps(long today, Instant at, Instant until) {
                stepsLive.healthConnect(at.toEpochMilli(), today, until.toEpochMilli());
                keepToday(today, at);
                paintSteps();
            }

            @Override
            public void onStepsFailed(String why) {
                // the next minute tries again; the sensors count on meanwhile
            }
        });
    }

    /**
     * Once a minute while the "Schritte" tab is on screen: Health Connect again - after midnight with the days
     * before (the finished day into the list, the mean per day moves on with it).
     */
    private final Runnable stepsTick = new Runnable() {
        @Override
        public void run() {
            if (!stepsLiveOn) return;
            long now = System.currentTimeMillis();
            if (now - stepsReadAt >= STEPS_REREAD_MIN_MS) {   // not right after a read (resume, tap)
                if (stepsLive.hasDay(now)) rereadSteps();
                else refreshSteps();   // a new day: the days before and their mean move on too
            }
            ui.removeCallbacks(this);
            ui.postDelayed(this, STEPS_REREAD_MS);
        }
    };

    /**
     * The steps count along only while DocFit is in front with the "Schritte" tab (no longer on the stopwatch tab,
     * Doc 02.12.2026), Health Connect's permission granted: Health Connect once a minute, the step sensors with
     * Android's "Körperliche Aktivitäten" - else off.
     */
    private void updateStepsLive() {
        if (!resumed || tab != TAB_STEPS || stepsBig == null || member() || !Steps.allowed(this)) {
            stopStepsLive();
            return;
        }
        if (!stepsLiveOn) {
            stepsLiveOn = true;
            ui.post(stepsTick);   // on a tab change reads at once, on resume refreshSteps has just read
        }
        if (!stepSensorsOn && stepSensorAllowed()) {
            Sensor counter = stepSensor(Sensor.TYPE_STEP_COUNTER);
            if (counter == null) return;
            // no batching (latency 0): the counter reports within seconds, the detector each step at once
            try {
                stepSensorsOn = sensors.registerListener(stepListener, counter, SensorManager.SENSOR_DELAY_NORMAL, 0);
                Sensor detector = stepSensor(Sensor.TYPE_STEP_DETECTOR);
                if (stepSensorsOn && detector != null) {
                    sensors.registerListener(stepListener, detector, SensorManager.SENSOR_DELAY_NORMAL, 0);
                }
            } catch (SecurityException e) {
                stepSensorsOn = false;   // the permission was taken back meanwhile
            }
        }
    }

    private void stopStepsLive() {
        stepsLiveOn = false;
        ui.removeCallbacks(stepsTick);
        if (stepSensorsOn) sensors.unregisterListener(stepListener);
        stepSensorsOn = false;
        stepsLive.sensorsOff();
    }

    private final SensorEventListener stepListener = new SensorEventListener() {
        @Override
        public void onSensorChanged(SensorEvent e) {
            // the event's time (elapsed realtime) on the wall clock - the counter's is the moment of its last step
            long now = System.currentTimeMillis();
            long at = now - (SystemClock.elapsedRealtimeNanos() - e.timestamp) / 1_000_000L;
            if (at > now || at < now - LiveSteps.KEEP_MS) at = now;
            if (e.sensor.getType() == Sensor.TYPE_STEP_COUNTER) stepsLive.counter(at, e.values[0]);
            else stepsLive.step();
            paintSteps();
        }

        @Override
        public void onAccuracyChanged(Sensor sensor, int accuracy) {
        }
    };

    private Sensor stepSensor(int type) {
        if (sensors == null) sensors = getSystemService(SensorManager.class);
        return sensors == null ? null : sensors.getDefaultSensor(type);
    }

    private boolean stepSensorAllowed() {
        return checkSelfPermission(Manifest.permission.ACTIVITY_RECOGNITION) == PackageManager.PERMISSION_GRANTED;
    }

    /** The phone has a step counter, Health Connect is granted, only "Körperliche Aktivitäten" is missing. */
    private boolean stepSensorMissing() {
        return Steps.allowed(this) && !stepSensorAllowed() && stepSensor(Sensor.TYPE_STEP_COUNTER) != null;
    }

    /**
     * Asks Android for "Körperliche Aktivitäten" (the step sensors) - after two "no"s Android no longer asks, then
     * DocFit's page in the settings (Berechtigungen › Körperliche Aktivitäten).
     */
    private void askActivity() {
        if (asking) return;
        if (prefs.getBoolean("activityAsked", false)
                && !shouldShowRequestPermissionRationale(Manifest.permission.ACTIVITY_RECOGNITION)) {
            try {
                startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                        Uri.fromParts("package", getPackageName(), null)));
                return;
            } catch (ActivityNotFoundException e) {
                // no settings app: ask once more below
            }
        }
        prefs.edit().putBoolean("activityAsked", true).apply();
        asking = true;
        requestPermissions(new String[]{Manifest.permission.ACTIVITY_RECOGNITION}, ASK_ACTIVITY);
    }

    /**
     * A tap on the big number of the "Schritte" tab: with the permission it reads again - or, while the step sensors
     * are not granted, asks for them; without, the first time Android's Health Connect dialog (Doc answers it
     * himself), after a "no" Health Connect's own page for DocFit - Android shows the dialog only once.
     */
    private void onStepsTapped() {
        if (!Steps.supported() || member()) return;
        if (Steps.allowed(this)) {
            if (stepSensorMissing()) askActivity();
            else refreshSteps();
            return;
        }
        askHealthConnect();
    }

    /**
     * Health Connect's permission for the steps: the first time Android's Health Connect dialog (Doc answers it
     * himself), after a "no" Health Connect's own page for DocFit - Android shows the dialog only once.
     */
    private void askHealthConnect() {
        if (asking) return;
        if (prefs.getBoolean("stepsAsked", false)) {
            try {
                startActivity(new Intent(android.health.connect.HealthConnectManager.ACTION_MANAGE_HEALTH_PERMISSIONS)
                        .putExtra(Intent.EXTRA_PACKAGE_NAME, getPackageName()));
                return;
            } catch (ActivityNotFoundException e) {
                // no such page on this phone: ask once more below
            }
        }
        prefs.edit().putBoolean("stepsAsked", true).apply();
        asking = true;
        requestPermissions(new String[]{Steps.PERMISSION}, ASK_STEPS);
    }

    // ---------- the "Schritte" tab ----------

    /**
     * The "Schritte" tab (Doc, 30.11.2026: "Mach bitte eine extra Rubrik oben ... Mach da ein extra für Schrittzähler.
     * Dass wir die sozusagen pro Tag sammeln, wie in den anderen Karten"): while a permission is missing a card that
     * asks for it in plain words with a big button (the small "· tippen = live" on the former step tile was overlooked,
     * so Android never asked); today's steps big - counting along with LiveSteps -, the goal and the mean of the seven
     * days before under it; then one row per day, newest first, in the list rows' shape (StepDays). The step tile on
     * the stopwatch tab is gone (Doc, 02.12.2026: "Wir haben ja jetzt dafür eine eigene Rubrik.").
     */
    private View buildStepsPage() {
        LinearLayout page = new LinearLayout(this);
        page.setOrientation(LinearLayout.VERTICAL);

        // the request: a card with a lambda-orange frame, what is missing and why, and one button
        LinearLayout ask = new LinearLayout(this);
        ask.setOrientation(LinearLayout.VERTICAL);
        GradientDrawable askBg = round(CARD, 12);
        askBg.setStroke(dp(2), LAMBDA);
        ask.setBackground(askBg);
        ask.setPadding(dp(14), dp(12), dp(14), dp(14));
        stepsAskTitle = text("", 15, LAMBDA, true);
        ask.addView(stepsAskTitle);
        stepsAskText = text("", 14, TEXT, false);
        stepsAskText.setLineSpacing(0, 1.15f);
        stepsAskText.setPadding(0, dp(6), 0, 0);
        ask.addView(stepsAskText);
        stepsAskBtn = button("", pal.chipOn);
        stepsAskBtn.setTextColor(pal.chipOnInk);
        stepsAskBtn.setMaxLines(2);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(12);
        stepsAskBtn.setMinHeight(dp(52));
        ask.addView(stepsAskBtn, lp);
        ask.setVisibility(View.GONE);
        stepsAsk = ask;
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(12);
        page.addView(ask, lp);

        // today: the label, the number big (red over orange to green at the goal, Palette.stepInk), goal and mean
        TextView label = text("SCHRITTE HEUTE", 13, MUTED, true);
        label.setLetterSpacing(0.12f);
        label.setGravity(Gravity.CENTER);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(20);
        page.addView(label, lp);
        stepsBig = new DigitsView(this, orbitron, 64, LAMBDA);   // drawn smaller by itself where 12.345 would not fit
        stepsBig.setText("–");
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(6);
        page.addView(stepsBig, lp);
        // right under it the mean per day over all days, clearly readable (Doc, 25.12.2026: "den Durchschnitt deutlich
        // besser sichtbar", "nur ein Durchschnittszeichen ... und dann die Zahl dahinter", "wie viele Tage das sind"):
        // "⌀ 7.420 · 41 Tage" - the number in the ink its steps have in the list. The sign is the round diameter sign
        // (Doc, 25.12.2026: "das Durchschnittszeichen sieht irgendwie doof aus" - Roboto's oval "Ø" beside Orbitron's
        // square digits), muted like the days. Orbitron has no "⌀": Android draws it from Noto Sans Symbols, 0.116 to
        // 0.586 em over the baseline - its middle (0.351 em) where a DigitsView puts the digits' middle (0.36 em), so
        // in a DigitsView of its own the sign stands centred on the number; 34 sp makes it about 4/5 of the digits'
        // height (0.47 · 34 ≈ 16 sp beside 0.72 · 28 ≈ 20 sp)
        LinearLayout meanRow = new LinearLayout(this);
        meanRow.setGravity(Gravity.CENTER);
        DigitsView avg = new DigitsView(this, orbitron, 34, MUTED);
        avg.setTight(true);
        avg.setText("⌀");
        meanRow.addView(avg);
        stepsMean = new DigitsView(this, orbitron, 28, TEXT);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.leftMargin = dp(6);
        meanRow.addView(stepsMean, lp);
        stepsMeanDays = text("", 17, MUTED, false);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.leftMargin = dp(10);
        meanRow.addView(stepsMeanDays, lp);
        meanRow.setVisibility(View.GONE);
        stepsMeanRow = meanRow;
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(2);
        page.addView(meanRow, lp);
        // the distance, from the step length of the profile, and the walking's kcal (Steps.kcal) in one line:
        // "≈ 5,3 km · ≈ 261 kcal (Gehen)"; gone without a height
        stepsKm = text("", 16, TEXT, false);
        stepsKm.setGravity(Gravity.CENTER);
        stepsKm.setMaxLines(2);   // one line, unless the phone's font is set very large
        stepsKm.setVisibility(View.GONE);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(2);
        page.addView(stepsKm, lp);
        // only when the kcal cannot be worked out: what is missing for them
        stepsKcal = text("", 14, MUTED, false);
        stepsKcal.setGravity(Gravity.CENTER);
        stepsKcal.setMaxLines(2);
        stepsKcal.setVisibility(View.GONE);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(2);
        page.addView(stepsKcal, lp);
        // a muted line only when there is something to say (a problem, a member's "Docs Schritte"); no goal any more
        // (Doc, 25.12.2026: "Da steht Ziel 8000, das kann man weglassen") - the days' "Ziel erreicht" stays
        stepsLine = text("", 14, MUTED, false);
        stepsLine.setGravity(Gravity.CENTER);
        stepsLine.setMaxLines(2);
        stepsLine.setVisibility(View.GONE);
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(4);
        page.addView(stepsLine, lp);
        stepsBig.setOnClickListener(v -> onStepsTapped());   // read again (or ask)

        // the days: no swipe to delete - Health Connect would bring a recent day back at the next read anyway; no
        // "TAGE" heading over them (Doc, 25.12.2026: "steht als Überschrift Tage ... Können wir weglassen")
        stepsAdapter = new StepsAdapter();
        RecyclerView rv = new RecyclerView(this);
        rv.setLayoutManager(new LinearLayoutManager(this));
        rv.setAdapter(stepsAdapter);
        rv.setPadding(0, 0, 0, dp(64));
        rv.setClipToPadding(false);
        stepsDaysEmpty = emptyText("Noch keine Tage gesammelt.");
        lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f);
        lp.topMargin = dp(24);
        page.addView(listBox(rv, stepsDaysEmpty), lp);
        relistStepDays();
        paintStepsHead();
        paintStepsAsk();
        return page;
    }

    /** The big number of the "Schritte" tab and the line under it, from LiveSteps (or the kept day). */
    private void paintStepsHead() {
        if (stepsBig == null) return;
        stepsKm.setVisibility(View.GONE);
        stepsKcal.setVisibility(View.GONE);
        stepsMeanRow.setVisibility(View.GONE);
        boolean look = member();   // Doc's steps from the sync: no Health Connect needed on her phone
        if (!look && !Steps.supported()) {
            stepsBig.setText("–");
            stepsBig.setTextColor(MUTED);
            stepsBig.setGlitter(null);
            sayStepsLine("Schritte erst ab Android 14");
            return;
        }
        if (!look && !Steps.allowed(this)) {
            stepsBig.setText("–");
            stepsBig.setTextColor(MUTED);
            stepsBig.setGlitter(null);
            sayStepsLine(null);   // the request card above says what is missing
            return;
        }
        long n = stepsShown >= 0 && !look ? stepsShown : stepDays.get(LocalDate.now());
        String km = n >= 0 ? Steps.kmText(n, stepLength()) : "";
        if (n >= 0) {   // the kcal beside the km, or - without a weight or a height - a muted word on what is missing
            double kg = stepKg(LocalDate.now());
            String kcal = Steps.kcalLabelled(n, stepLength(), kg);
            if (kcal.isEmpty()) {
                stepsKcal.setText(Steps.kcalHint(stepLength(), kg));
                stepsKcal.setVisibility(stepsKcal.getText().length() == 0 ? View.GONE : View.VISIBLE);
            } else {
                km = km.isEmpty() ? kcal : km + " · " + kcal;
            }
        }
        stepsKm.setText(km);
        stepsKm.setVisibility(km.isEmpty() ? View.GONE : View.VISIBLE);
        stepsBig.setText(n >= 0 ? Steps.number(n) : "–");
        stepsBig.setTextColor(n >= 0 ? pal.stepInk(n) : MUTED);
        stepsBig.setGlitter(n >= 0 && Steps.reached(n) ? pal.glitter : null);   // gold glitter from the goal on
        // the mean per day of all days of the list, today with them (Doc, 25.12.2026: "den Tagesdurchschnitt über
        // alle"), only those with steps (Steps.allMean), and how many they are (Steps.allDays); none yet: no row
        long mean = stepDays.allMean();
        if (mean >= 0) {
            stepsMean.setText(Steps.number(mean));
            stepsMean.setTextColor(pal.stepInk(mean));
            stepsMeanDays.setText("· " + Steps.daysText(stepDays.allDays()));
            stepsMeanRow.setVisibility(View.VISIBLE);
        }
        sayStepsLine(look ? "Docs Schritte" : stepsProblem);
    }

    /** The muted line under today's steps: shown only with something to say (null or empty: gone). */
    private void sayStepsLine(String s) {
        stepsLine.setText(s == null ? "" : s);
        stepsLine.setVisibility(s == null || s.isEmpty() ? View.GONE : View.VISIBLE);
    }

    /**
     * The request card: shown while Health Connect's permission for the steps is missing, or - with it - Android's
     * "Körperliche Aktivitäten" (the step sensors, counting live); gone when both are there.
     */
    private void paintStepsAsk() {
        if (stepsAsk == null) return;
        if (member()) {
            stepsAsk.setVisibility(View.GONE);   // nothing to allow on her phone
        } else if (Steps.supported() && !Steps.allowed(this)) {
            stepsAskTitle.setText("Schritte freigeben");
            stepsAskText.setText("DocFit liest die Schritte aus Health Connect. Dafür braucht es dort die Freigabe "
                    + "„Schritte“ – die Summe je Tag bleibt auf diesem Phone und in deiner privaten Ablage.");
            stepsAskBtn.setText("Health Connect freigeben");
            stepsAskBtn.setOnClickListener(v -> askHealthConnect());
            stepsAsk.setVisibility(View.VISIBLE);
        } else if (stepSensorMissing()) {
            stepsAskTitle.setText("Live mitzählen freigeben");
            stepsAskText.setText("Damit die Zahl beim Gehen sofort mitläuft, braucht DocFit Androids Freigabe "
                    + "„Körperliche Aktivitäten“. Ohne sie kommen die Schritte erst mit Health Connect, bis zu einer "
                    + "Minute später.");
            stepsAskBtn.setText("Körperliche Aktivitäten freigeben");
            stepsAskBtn.setOnClickListener(v -> askActivity());
            stepsAsk.setVisibility(View.VISIBLE);
        } else {
            stepsAsk.setVisibility(View.GONE);
        }
    }

    /**
     * The first time the "Schritte" tab opens with a permission missing, Android's own question comes at once - only
     * while Android would still show it (not after its "no"s); the card stays for later.
     */
    private void askStepsOnce() {
        if (!resumed || asking || tab != TAB_STEPS || member() || prefs.getBoolean("stepsTabAsked", false)) return;
        if (Steps.supported() && !Steps.allowed(this)) {
            if (prefs.getBoolean("stepsAsked", false)) return;   // Health Connect asks only once
            prefs.edit().putBoolean("stepsTabAsked", true).apply();
            askHealthConnect();
        } else if (stepSensorMissing()) {
            if (prefs.getBoolean("activityAsked", false)
                    && !shouldShowRequestPermissionRationale(Manifest.permission.ACTIVITY_RECOGNITION)) return;
            prefs.edit().putBoolean("stepsTabAsked", true).apply();
            askActivity();
        }
    }

    /** Health Connect's answer for today goes into the list of days (the running day: replaced by every read). */
    private void keepToday(long today, Instant at) {
        if (member()) return;   // the list of days is Doc's (from the sync) on her phone
        ZoneId zone = ZoneId.systemDefault();
        LocalDate day = StepDays.dayOf(at.toEpochMilli(), zone);
        if (stepDays.put(day, today, LocalDate.now(zone))) saveStepDays();
    }

    /**
     * The finished days from Health Connect (StepDays.toRead: once a day 30 days back, else the two days before) -
     * after today's read, while DocFit is open, never in the background.
     */
    private void readStepDays() {
        if (stepDaysReading || member() || !Steps.allowed(this)) return;
        ZoneId zone = ZoneId.systemDefault();
        LocalDate today = LocalDate.now(zone);
        String lastFull = prefs.getString("stepDaysFull", null);
        List<LocalDate> days = StepDays.toRead(today, lastFull);
        boolean full = StepDays.isFull(today, lastFull);
        stepDaysReading = true;
        Steps.readDays(this, getMainExecutor(), days, zone, read -> {
            stepDaysReading = false;
            boolean changed = false;
            for (java.util.Map.Entry<LocalDate, Long> e : read.entrySet()) {
                changed |= stepDays.put(e.getKey(), e.getValue(), today);
            }
            if (full && !read.isEmpty()) prefs.edit().putString("stepDaysFull", today.toString()).apply();
            if (changed) {
                saveStepDays();
                relistStepDays();
                paintStepsHead();   // the mean per day comes from these days
                if (tab == TAB_HIST) refreshHist();
            }
        });
    }

    private void saveStepDays() {
        prefs.edit().putString(StepDays.KEY, stepDays.format()).apply();
    }

    /** The rows of the tab's list anew: the stored days, newest first, today on top as soon as it is known. */
    private void relistStepDays() {
        if (stepsAdapter == null) return;
        stepRows.clear();
        stepRows.addAll(stepDays.newestFirst());
        LocalDate today = LocalDate.now();
        if (stepsShown >= 0 && (stepRows.isEmpty() || !stepRows.get(0).date.equals(today))) {
            stepRows.add(0, new StepDays.Day(today, stepsShown));
        }
        stepsAdapter.notifyDataSetChanged();
        if (stepsDaysEmpty != null) stepsDaysEmpty.setVisibility(stepRows.isEmpty() ? View.VISIBLE : View.GONE);
    }

    /**
     * The head of the steps card in "Verlauf": the newest day's steps and, with a height in the profile, its km (its
     * kcal go in the small line under it - the head has no room for them).
     */
    private String stepsHead(long n) {
        String km = Steps.kmText(n, stepLength());
        return Steps.number(n) + (km.isEmpty() ? "" : " · " + km);
    }

    /** The step length in metres from Doc's profile (the phone's steps are his); 0 without a height - no distance. */
    private double stepLength() {
        return Steps.stepLength(profiles[0]);
    }

    /** Doc's weight on {@code day} for the kcal of his steps, from his weigh-ins (Steps.weightOn); 0 without any. */
    private double stepKg(LocalDate day) {
        return lists[0] == null ? 0 : Steps.weightOn(lists[0].all(), day, ZoneId.systemDefault());
    }

    /** "✦ text" with the star in the glitter's gold (Palette glitter) - a day of the list that reached the goal. */
    private CharSequence goldStar(String text) {
        SpannableString s = new SpannableString("✦ " + text);
        s.setSpan(new ForegroundColorSpan(pal.glitter[0]), 0, 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
        return s;
    }

    /** "head tail" with the tail in the muted ink - a quiet extra at the end of a line. */
    private CharSequence muteTail(String head, String tail) {
        SpannableString s = new SpannableString(head + tail);
        s.setSpan(new ForegroundColorSpan(MUTED), head.length(), s.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
        return s;
    }

    /** Today's number as shown (Health Connect's sum plus the step sensors), else the stored one; -1 when unknown. */
    private long stepsToday() {
        return Math.max(stepsShown, stepDays.get(LocalDate.now()));
    }

    /**
     * One day of the "Schritte" tab: the date (today "· heute"), under it "Ziel erreicht" in phi green or how much of
     * the goal it reached, on the right the steps - from red over orange to green at the goal, as the big number - and
     * small under them the distance ("≈ 5,3 km", from the profile's height; none without it) and the walking's kcal
     * ("≈ 261 kcal", net, Steps.kcal; none without a weigh-in).
     */
    private final class StepsAdapter extends RecyclerView.Adapter<Row> {
        @NonNull
        @Override
        public Row onCreateViewHolder(@NonNull ViewGroup parent, int type) {
            Row r = newRow("00.000");
            r.sub.setVisibility(View.VISIBLE);
            return r;
        }

        @Override
        public void onBindViewHolder(@NonNull Row r, int i) {
            StepDays.Day d = stepRows.get(i);
            boolean today = d.date.equals(LocalDate.now());
            long n = today ? Math.max(d.steps, stepsShown) : d.steps;
            long at = d.date.atStartOfDay(ZoneId.systemDefault()).toInstant().toEpochMilli();
            r.day.setText(Times.day(at) + (today ? " · heute" : ""));
            boolean reached = Steps.reached(n);
            // a reached day: a small gold star before "Ziel erreicht" - the quiet echo of the glitter, no animation
            r.sub.setText(reached ? goldStar("Ziel erreicht") : Steps.ofGoal(n) + " % vom Ziel");
            r.sub.setTextColor(reached ? PHI : MUTED);
            r.value.setText(Steps.number(n));
            r.value.setTextColor(pal.stepInk(n));
            // the day's distance and its walking kcal small under the steps ("≈ 7,5 km · ≈ 261 kcal") - the km for the
            // whole list or not at all (no height in the profile), the kcal only with a weigh-in (the weight of that day)
            String km = Steps.kmText(n, stepLength());
            String kcal = Steps.kcalText(n, stepLength(), stepKg(d.date));
            r.under.setText(km.isEmpty() || kcal.isEmpty() ? km : km + " · " + kcal);
            r.under.setVisibility(km.isEmpty() ? View.GONE : View.VISIBLE);
        }

        @Override
        public int getItemCount() {
            return stepRows.size();
        }
    }

    /** A tap on a row with a note shows the whole note - in the row it may stand shortened at the end of its line. */
    private void showNote(String note) {
        if (note != null && !note.isEmpty()) Toast.makeText(this, note, Toast.LENGTH_LONG).show();
    }

    /** "head · note", with the note muted like the line - for the end of a row's second line. */
    private static CharSequence withNote(CharSequence head, String note) {
        if (note == null || note.isEmpty()) return head;
        android.text.SpannableStringBuilder b = new android.text.SpannableStringBuilder(head);
        b.append(" · ").append(note);
        return b;
    }

    /** The first line of a list row: "Mo 30.11.2026 · 06:01". */
    private static String when(long t) {
        return Times.day(t) + " · " + Times.clock(t);
    }

    private final class WatchAdapter extends RecyclerView.Adapter<Row> {
        @NonNull
        @Override
        public Row onCreateViewHolder(@NonNull ViewGroup parent, int type) {
            Row r = newRow(null);   // the room for the value follows the row (bound to times or to sets)
            r.itemView.setOnClickListener(v -> pickRun(r.getBindingAdapterPosition()));
            return r;
        }

        @Override
        public void onBindViewHolder(@NonNull Row r, int i) {
            Entries.Entry e = entries.get(shownRows.get(i));
            GradientDrawable bg = round(CARD, 12);
            if (e.start == pickedRun) bg.setStroke(dp(2), LAMBDA);   // the selected time
            r.itemView.setBackground(bg);
            // the day with the start (or, for a set, the moment it was entered); the exercise stands in the list's
            // head, so a row no longer repeats it (one list per exercise)
            r.day.setText(when(e.start));
            if (e.isCounted()) {
                // a set: its move and the weight under the day, "12 ×" right; the line stays even when empty, so every
                // row of the list of sets is as high as the others
                r.sub.setText((e.move.isEmpty() ? "" : e.move) + (e.kg > 0 ? (e.move.isEmpty() ? "" : " · ") + Entries.kgText(e.kg) : ""));
                r.sub.setVisibility(View.VISIBLE);
                r.value.setReserve("00 ×");
                r.value.setText(e.reps + " ×");
                return;
            }
            r.sub.setVisibility(View.GONE);   // a time: one line, the day with the start
            r.value.setReserve("00:00");
            r.value.setText(Times.duration(e.duration));
        }

        @Override
        public int getItemCount() {
            return shownRows.size();
        }
    }

    private final class GluAdapter extends RecyclerView.Adapter<Row> {
        @NonNull
        @Override
        public Row onCreateViewHolder(@NonNull ViewGroup parent, int type) {
            Row r = newRow("000 mg/dL");
            r.sub.setVisibility(View.VISIBLE);
            r.under.setVisibility(View.VISIBLE);
            r.itemView.setOnLongClickListener(v -> {   // long press deletes, with "Rückgängig"
                deleteGlucose(r.getBindingAdapterPosition());
                return true;
            });
            r.itemView.setOnClickListener(v -> {
                int at = r.getBindingAdapterPosition();
                if (at >= 0 && at < glucoses.size()) showNote(glucoses.get(at).note);
            });
            return r;
        }

        @Override
        public void onBindViewHolder(@NonNull Row r, int i) {
            Glucoses.Reading g = glucoses.get(i);
            Glucoses.Category c = Glucoses.category(g.mgdl, g.context);
            int k = Glucoses.contextIndex(g.context);
            r.day.setText(when(g.time));
            // the context and - where there are limits - the reading in its colour; where it came from only when that
            // tells something (every value is typed in so far, "Hand" in each row only took room - 30.11.2026)
            String head = (k >= 0 ? Glucoses.CONTEXT_WORDS[k] : "") + (Glucoses.HAND.equals(g.source) ? "" : " · Messgerät");
            String word = c == Glucoses.Category.NORMAL ? "normal" : c == Glucoses.Category.RAISED ? "erhöht"
                    : c == Glucoses.Category.HIGH ? "hoch" : "";
            SpannableString sp = new SpannableString(word.isEmpty() ? head : head + " · " + word);
            if (!word.isEmpty()) {
                sp.setSpan(new ForegroundColorSpan(gluColor(c)), sp.length() - word.length(), sp.length(),
                        Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
            }
            r.sub.setText(withNote(sp, g.note));
            // always both units (Doc: the meter says mmol/L, he thinks in mg/dL): mmol/L small under the mg/dL
            r.value.setText(g.mgdl + " mg/dL");
            r.value.setTextColor(gluColor(c));
            r.under.setText(Glucoses.mmol(g.mgdl));
        }

        @Override
        public int getItemCount() {
            return glucoses.size();
        }
    }

    private final class BpAdapter extends RecyclerView.Adapter<Row> {
        @NonNull
        @Override
        public Row onCreateViewHolder(@NonNull ViewGroup parent, int type) {
            Row r = newRow("000/000");
            r.sub.setVisibility(View.VISIBLE);
            r.under.setVisibility(View.VISIBLE);
            r.itemView.setOnLongClickListener(v -> {   // long press deletes too, with "Rückgängig"
                deletePressure(r.getBindingAdapterPosition());
                return true;
            });
            r.itemView.setOnClickListener(v -> {
                int at = r.getBindingAdapterPosition();
                if (at >= 0 && at < pressures.size()) showNote(pressures.get(at).note);
            });
            return r;
        }

        @Override
        public void onBindViewHolder(@NonNull Row r, int i) {
            Pressures.Reading b = pressures.get(i);
            Pressures.Category c = Pressures.category(b.sys, b.dia);
            r.day.setText(when(b.time));
            // where it came from and the category in its colour; the pulse small under the numbers (Doc, 30.11.2026)
            String head = (Pressures.OMRON.equals(b.source) ? "Omron" : "Hand") + " · ";
            SpannableString sp = new SpannableString(head + c.word);
            sp.setSpan(new ForegroundColorSpan(bpColor(c)), head.length(), sp.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
            r.sub.setText(withNote(sp, b.note));   // the Omron's note ("Bewegung beim Messen") at the line's end
            r.value.setText(b.sys + "/" + b.dia);
            r.value.setTextColor(bpColor(c));
            r.under.setText(b.pulse > 0 ? "Puls " + b.pulse : "");   // empty, not gone: every row alike
        }

        @Override
        public int getItemCount() {
            return pressures.size();
        }
    }

    /**
     * One weigh-in of MESSUNGEN, flat like the other lists (Doc, 30.11.2026: "auch die Kacheln für das Gewicht flacher
     * machen"): on top the day with the time, the score behind it ("7 fit" in its colour, Doc, 23.11.2026) and at the
     * right end the edit pencil (24 dp, its touch target 48 dp around it, its right edge on the weight's); below fat
     * and waist on the left, the weight on the right in the room of "000,00 kg" - every line one line, so every row
     * is as high as the others. Water, muscle and hip stand in the tiles above, a tap on the row shows them there.
     */
    private Row newScaleRow() {
        LinearLayout v = new LinearLayout(this);
        v.setOrientation(LinearLayout.VERTICAL);
        v.setBackground(round(CARD, 12));
        v.setPadding(dp(12), dp(8), dp(12), dp(8));
        RecyclerView.LayoutParams lp = new RecyclerView.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(8);
        v.setLayoutParams(lp);
        LinearLayout top = new LinearLayout(this);
        top.setOrientation(LinearLayout.HORIZONTAL);
        top.setGravity(Gravity.CENTER_VERTICAL);
        TextView day = oneLine(15, TEXT);
        TextView score = oneLine(15, TEXT);
        score.setTypeface(score.getTypeface(), Typeface.BOLD);
        score.setPadding(dp(10), 0, dp(8), 0);
        top.addView(day, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        top.addView(score, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        // the name of the scale it came from, small, before the pencil (Doc, 17.12.2026: Dresden / Altea)
        TextView where = text("", 12, MUTED, false);
        where.setMaxLines(1);
        where.setPadding(0, 0, dp(10), 0);
        top.addView(where, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        ImageView edit = new ImageView(this);
        edit.setImageResource(R.drawable.ic_edit);
        edit.setColorFilter(pal.iconIdle);
        edit.setContentDescription("Bauch und Hüfte eintragen");
        top.addView(edit, new LinearLayout.LayoutParams(dp(24), dp(24)));
        v.addView(top, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.HORIZONTAL);
        body.setGravity(Gravity.CENTER_VERTICAL);
        TextView sub = oneLine(13, MUTED);
        body.addView(sub, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        DigitsView value = new DigitsView(this, orbitron, 20, LAMBDA);
        value.setGravity(Gravity.END);
        value.setPadding(dp(10), 0, 0, 0);
        value.setTight(true);
        value.setReserve("000,00 kg");
        body.addView(value);
        v.addView(body, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        // the pencil stays easy to hit although its line is only as high as the text: 48 dp around the 24 dp icon
        v.addOnLayoutChangeListener((x, l, t, r, b, ol, ot, or, ob) -> {
            Rect hit = new Rect();
            edit.getHitRect(hit);
            hit.offset(top.getLeft(), top.getTop());
            int grow = (dp(48) - dp(24)) / 2;
            hit.inset(-grow, -grow);
            v.setTouchDelegate(new TouchDelegate(hit, edit));
        });
        Row row = new Row(v, day, sub, value, null, score, edit);
        row.where = where;
        return row;
    }

    private final class ScaleAdapter extends RecyclerView.Adapter<Row> {
        @NonNull
        @Override
        public Row onCreateViewHolder(@NonNull ViewGroup parent, int type) {
            Row r = newScaleRow();
            // a tap shows this weigh-in in the card, a long press enters its waist and hip (Doc, 23.11.2026: "Das müssen
            // wir auf langes Klicken machen - wenn es nur klickt, würde ich gerne oben die Werte sehen"), and so does
            // the pencil ("Long Press identisch"); the row answers with a ripple, its background is set in
            // onBindViewHolder
            r.itemView.setOnClickListener(v -> pickWeighing(r.getBindingAdapterPosition()));
            View.OnLongClickListener girths = v -> {
                editGirths(r.getBindingAdapterPosition());
                return true;
            };
            r.itemView.setOnLongClickListener(girths);
            r.edit.setOnClickListener(girths::onLongClick);
            return r;
        }

        @Override
        public void onBindViewHolder(@NonNull Row r, int i) {
            Weighings.Weighing w = weighings.get(i);
            r.edit.setVisibility(viewOnly() ? View.INVISIBLE : View.VISIBLE);   // Doc's rows on her phone: no pencil
            // the weigh-in on the card has a phi green frame like a chosen chip - only one picked, not the newest
            boolean picked = pickedWeighing != 0 && w.time == pickedWeighing;
            GradientDrawable bgRow = round(CARD, 12);
            if (picked) bgRow.setStroke(Math.max(2, dp(2)), PHI);
            int ink = (MUTED & 0x00FFFFFF) | 0x40000000;
            r.itemView.setBackground(new RippleDrawable(ColorStateList.valueOf(ink), bgRow, null));
            BodyComposition bc = BodyComposition.of(w, profile);
            r.day.setText(when(w.time));
            // the score behind the date in its colour, nothing without one (no fat, implausible, profile incomplete)
            int fit = FitnessScore.of(w, profile).score;
            r.score.setText(FitnessScore.label(fit));
            r.score.setTextColor(pal.scoreInk(fit));
            String scaleName = scaleNameOf(w);   // older weigh-ins and unnamed scales: nothing
            r.where.setText(scaleName);
            r.where.setVisibility(scaleName.isEmpty() ? View.GONE : View.VISIBLE);
            // fat and waist - the values with a goal; water, muscle and hip in the tiles once the row is tapped
            List<String> parts = new ArrayList<>();
            if (!Double.isNaN(bc.fatPercent)) parts.add("Fett " + Times.one(bc.fatPercent, "%"));
            else if (!w.hasResistance()) parts.add("nur Gewicht");
            if (w.hasWaist()) parts.add("Bauch " + Girths.cm(w.waistMm));
            r.sub.setText(String.join(" · ", parts));   // the line stays even when empty: every row alike
            r.value.setText(Times.kg(w.kg()));
        }

        @Override
        public int getItemCount() {
            return weighings.size();
        }
    }
}
