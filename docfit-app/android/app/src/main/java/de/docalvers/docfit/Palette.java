package de.docalvers.docfit;

/**
 * Doc's three colour schemes, "wie immer" (Doc, 19.11.2026: "ein Gray-Design ... und auch ein helles"): the names,
 * keys and values of DocDo and the Stoffverteilungsplan (HTML/svp/svp-tokens.css, HTML/todo/index.html):
 * - "Blau" (key dark): DocFit's own navy, unchanged;
 * - "Grau" (key grey, html.svp-grey): neutral grey grounds, the accents as in Blau; page and cards one step further
 *   apart than in the svp (Doc, 20.11.2026: "Im Graumodus müsste sich der Hintergrund und die Cards noch ein bisschen
 *   mehr absetzen"): page #131315 instead of #1A1A1C, cards #2C2C30 instead of #252528 - contrast 1.33 instead of 1.14;
 * - "Hell" (key light, html.svp-light): white cards and dark text; orange as text would vanish on white, so lambda as
 *   text takes the svp blue (as in DocDo), the fills keep Doc's orange, softened like DocDo's pills (38 %); phi stays
 *   Doc's real green #799E31 (Doc, 09.12.2026: "echtes φ-Grün auch im hellen Design"; white on it ~3.1:1, his call).
 * The one place for DocFit's colours - the screen (MainActivity) takes every colour from here; the fasting page has
 * the same three in its CSS (web/fasting/fasting.css) and gets the key through DocFitApp.theme().
 */
final class Palette {
    static final String[] KEYS = {"dark", "grey", "light"};
    static final String[] NAMES = {"Blau", "Grau", "Hell"};
    /** the page colour of each scheme, for the dot next to its name */
    static final int[] DOTS = {0xFF0A1428, 0xFF131315, 0xFFF6F8FC};

    private static final int ORANGE = 0xFFF5C242, RED = 0xFFB02418, GREEN = 0xFF799E31;
    /** the svp's cyan (svp-tokens.css --cyan): rgb(90, 190, 230) on the dark grounds, rgb(28, 118, 158) on white */
    private static final int CYAN = 0xFF5ABEE6, CYAN_LIGHT = 0xFF1C769E;
    /** near white on the dark grounds, anthracite on white (Doc, 23.11.2026: "fast weiß", "Hell-Modus Anthrazit") */
    private static final int NEAR_WHITE = 0xFFF2F2F2, ANTHRACITE = 0xFF2F3236;

    final String key;
    final boolean light;
    final int bg, card, text, muted;
    /** lambda as text and lines (title, links, states, the times in the list) */
    final int accent;
    final int phi, upsilon;
    /** the text on a phi (Start) or upsilon (Stopp) button */
    final int onPhi, onUpsilon;
    /** the chosen tab */
    final int chipOn, chipOnInk;
    /** the fitness bar from 1 to 10 (red, orange, green); Hell one step darker so the number stays readable on white */
    final int scoreLow, scoreMid, scoreHigh;
    /**
     * upsilon red as ink - a value in the "high" zone, an error, "Löschen": Doc's red is too dark on the navy and grey
     * grounds, so there a brighter red (#E5533F, contrast >= 4.5 on the page); Hell keeps Doc's red. Until 23.11.2026
     * also the running stopwatch (now runInk).
     */
    final int alarm;
    /**
     * the running stopwatch's digits ("DocFit Stopp" above them too, until commandInk). Red at first (Doc, 20.11.2026:
     * "wir machen die rot, wenn sie läuft"), cyan as a trial since Doc, 23.11.2026: "die Stoppuhr bitte mal in Cyan
     * probieren" - the svp's cyan, #5ABEE6 on Blau and Grau (contrast 8.7 / 8.8 on the page), the svp's darker
     * light-scheme cyan #1C769E on Hell (4.8 on the page). Back to red = alarm here; nothing else changes.
     */
    final int runInk;
    /**
     * the stopwatch digits while they read 00:00 (ready, or after Reset): green at first (Doc, 20.11.2026: "wenn das
     * Ding bereit ist, machen wir die Zahlen ... grün"), since Doc, 23.11.2026: "Wenn da steht 00:00, mach das bitte
     * fast weiß. Also im Dunkelmodus." - #F2F2F2 on Blau and Grau (contrast 16.4 / 16.6 on the page) - "Und im
     * Hell-Modus bitte Anthrazit." - #2F3236 on Hell (12.1 on the page).
     */
    final int idleInk;
    /**
     * the command above the stopwatch, "DocFit Start" while ready and "DocFit Stopp" while running: green / the running
     * colour at first, since Doc, 23.11.2026: "Macht DocFit Start/Stopp weiß bitte." - the near white of 00:00 on Blau
     * and Grau, and like 00:00 anthracite on Hell, where white would vanish
     */
    final int commandInk;
    /**
     * the ends of the score as text on a card - "7 fit" in a weigh-in row (Doc, 23.11.2026: "in der entsprechenden
     * Farbe"): the bar's red, orange and green, each moved just enough for 4.5:1 on the card at every score - on Blau and
     * Grau a lighter red (#F06A55) and green (#7FA534), on Hell a darker orange (#946600) and green (#56731E)
     */
    private final int scoreInkLow, scoreInkMid, scoreInkHigh;
    /**
     * an icon that is not chosen (the tab bar): between muted and text - clearly readable, still visibly off (Doc,
     * 21.11.2026: the inactive icons "ein bisschen heller")
     */
    final int iconIdle;
    /**
     * the small fireworks at 10,000 steps (Doc, 01.12.2026: "kleine Mini-Feuerwerke"), one colour per burst in turn:
     * the scheme's readable orange, green and red of the score (scoreInk), the stopwatch's cyan and the near white of
     * 00:00 (anthracite on Hell) - each one readable on card and page, so no burst vanishes on a light ground
     */
    final int[] sparks;
    /**
     * the glitter of a step count from the goal on (Doc, 01.12.2026: "über 8000 Schritte ... soll die Zahl glitzern"),
     * {gold, shine, star} for DigitsView.setGlitter: on Blau and Grau the number in Doc's lambda gold (#F5C242), a
     * pale gold gloss (#FFF3CF) and warm white stars (#FFFBEA); on Hell, where light gold would vanish on white, the
     * number in the readable dark gold of the score (#946600), Doc's gold as the gloss and a deeper gold for the stars
     * (#B07A00). The gold alone is also the calm colour when Android's animations are switched off.
     */
    final int[] glitter;

    private Palette(String key, boolean light, int bg, int card, int text, int muted, int accent, int phi,
                    int onPhi, int onUpsilon, int chipOn, int chipOnInk) {
        this.key = key;
        this.light = light;
        this.bg = bg;
        this.card = card;
        this.text = text;
        this.muted = muted;
        this.accent = accent;
        this.phi = phi;
        this.upsilon = RED;
        this.onPhi = onPhi;
        this.onUpsilon = onUpsilon;
        this.chipOn = chipOn;
        this.chipOnInk = chipOnInk;
        this.scoreLow = RED;
        this.scoreMid = light ? 0xFFB07A00 : ORANGE;
        this.scoreHigh = GREEN;   // Doc's real phi in every scheme (Doc, 09.12.2026: "echtes φ-Grün auch im hellen Design")
        this.alarm = light ? RED : 0xFFE5533F;
        this.runInk = light ? CYAN_LIGHT : CYAN;
        this.idleInk = light ? ANTHRACITE : NEAR_WHITE;
        this.commandInk = light ? ANTHRACITE : NEAR_WHITE;
        this.scoreInkLow = light ? RED : 0xFFF06A55;
        this.scoreInkMid = light ? 0xFF946600 : ORANGE;
        this.scoreInkHigh = light ? 0xFF56731E : 0xFF7FA534;
        this.iconIdle = over(text, 0.45f, muted);
        this.sparks = new int[]{scoreInkMid, scoreInkHigh, scoreInkLow, runInk, idleInk};
        this.glitter = light ? new int[]{0xFF946600, ORANGE, 0xFFB07A00} : new int[]{ORANGE, 0xFFFFF3CF, 0xFFFFFBEA};
    }

    static Palette of(String key) {
        if ("light".equals(key)) {
            return new Palette("light", true, 0xFFF6F8FC, 0xFFFFFFFF, 0xFF182234, 0xFF60708C, 0xFF1E3C78, GREEN,
                    0xFFFFFFFF, 0xFFFFFFFF, over(ORANGE, 0.38f, 0xFFFFFFFF), 0xFF182234);
        }
        if ("grey".equals(key)) {
            // muted = rgba(212, 212, 216, .62) of svp-grey on its ground
            return new Palette("grey", false, 0xFF131315, 0xFF2C2C30, 0xFFD4D4D8, 0xFF8D8D90, ORANGE, GREEN,
                    0xFF131315, 0xFFD4D4D8, ORANGE, 0xFF131315);
        }
        return new Palette("dark", false, 0xFF0A1428, 0xFF0E244E, 0xFFEEEEEE, 0xFF8A93A6, ORANGE, GREEN,
                0xFF0A1428, 0xFFEEEEEE, ORANGE, 0xFF0A1428);
    }

    /** A fitness score 1..10 as text on a card, in its colour on the bar's scale (ScoreBar.colorFor), readable. */
    int scoreInk(int score) {
        return ScoreBar.colorFor(score, scoreInkLow, scoreInkMid, scoreInkHigh);
    }

    /**
     * The ink of a step count (Doc, 30.11.2026: "Mach fließend von Rot über Orange nach Grün"): red at 0, orange at
     * half the goal (4.000), green from the goal on (8.000), smoothly in between - the big number of the "Schritte"
     * tab, the step tile and the numbers of the list of days. The ends are the score's readable inks of the scheme
     * (scoreInk: on Blau and Grau a lighter red and green, on Hell a darker orange and green), each >= 4.5:1 on card
     * and page; mixed in OKLab, so the way from red to orange to green keeps its colour instead of turning muddy.
     */
    int stepInk(long steps) {
        return stepColor(steps, Steps.GOAL, scoreInkLow, scoreInkMid, scoreInkHigh);
    }

    /** {@code low} at 0 steps, {@code mid} at half the goal, {@code high} from the goal on; OKLab in between. */
    static int stepColor(long steps, int goal, int low, int mid, int high) {
        double t = goal <= 0 ? 1 : Math.max(0, Math.min(1, steps / (double) goal));
        return t <= 0.5 ? mixOklab(low, mid, t * 2) : mixOklab(mid, high, (t - 0.5) * 2);
    }

    /** Opaque colours a and b mixed in OKLab (Björn Ottosson 2020): t = 0 is a, t = 1 is b. */
    static int mixOklab(int a, int b, double t) {
        if (t <= 0) return a | 0xFF000000;
        if (t >= 1) return b | 0xFF000000;
        double[] x = oklab(a), y = oklab(b);
        return fromOklab(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t);
    }

    /** An sRGB colour as OKLab {L, a, b}. */
    static double[] oklab(int c) {
        double r = linear((c >> 16) & 0xFF), g = linear((c >> 8) & 0xFF), b = linear(c & 0xFF);
        double l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
        double m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
        double s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
        return new double[]{
                0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
                1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
                0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s};
    }

    private static int fromOklab(double L, double A, double B) {
        double l = L + 0.3963377774 * A + 0.2158037573 * B;
        double m = L - 0.1055613458 * A - 0.0638541728 * B;
        double s = L - 0.0894841775 * A - 1.2914855480 * B;
        l = l * l * l;
        m = m * m * m;
        s = s * s * s;
        double r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
        double g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
        double b = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
        return 0xFF000000 | (srgb(r) << 16) | (srgb(g) << 8) | srgb(b);
    }

    private static double linear(int c8) {
        double c = c8 / 255.0;
        return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }

    private static int srgb(double c) {
        c = Math.max(0, Math.min(1, c));
        double v = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
        return (int) Math.round(v * 255);
    }

    static int index(String key) {
        for (int i = 0; i < KEYS.length; i++) if (KEYS[i].equals(key)) return i;
        return 0;
    }

    /** colour c with alpha a laid over the opaque ground g */
    static int over(int c, float a, int g) {
        int r = 0xFF000000;
        for (int shift = 0; shift < 24; shift += 8) {
            int cc = (c >> shift) & 0xFF, gg = (g >> shift) & 0xFF;
            r |= Math.round(gg + (cc - gg) * a) << shift;
        }
        return r;
    }
}
