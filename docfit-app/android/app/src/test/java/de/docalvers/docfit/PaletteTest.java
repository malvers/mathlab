package de.docalvers.docfit;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

/** The three colour schemes: DocDo's keys, unknown keys fall back to Blau, and every text is readable on its ground. */
public class PaletteTest {
    @Test
    public void keysLikeDocDo() {
        assertEquals("dark", Palette.of("dark").key);
        assertEquals("grey", Palette.of("grey").key);
        assertEquals("light", Palette.of("light").key);
        assertEquals("dark", Palette.of(null).key);
        assertEquals("dark", Palette.of("blue").key);
        assertEquals(2, Palette.index("light"));
        assertEquals(0, Palette.index("nonsense"));
    }

    @Test
    public void blauStaysDocFitsNavy() {
        Palette p = Palette.of("dark");
        assertEquals(0xFF0A1428, p.bg);
        assertEquals(0xFF0E244E, p.card);
        assertEquals(0xFFF5C242, p.accent);
    }

    @Test
    public void greyCardsStandOutFromThePage() {
        // Doc, 20.11.2026: "Im Graumodus müsste sich der Hintergrund und die Cards noch ein bisschen mehr absetzen"
        Palette g = Palette.of("grey");
        assertEquals(0xFF131315, g.bg);
        assertEquals(0xFF2C2C30, g.card);
        assertTrue(contrast(g.card, g.bg) >= 1.3);                            // was 1.14 (#252528 on #1A1A1C)
        assertTrue(contrast(g.card, g.bg) > contrast(Palette.of("dark").card, Palette.of("dark").bg));
        assertEquals(g.bg, Palette.DOTS[Palette.index("grey")]);
    }

    @Test
    public void runningStopwatchTriesCyanAndLeavesTheRedAlone() {
        // Doc, 23.11.2026: "die Stoppuhr bitte mal in Cyan probieren" - the svp's cyan, darker on white
        assertEquals(0xFF5ABEE6, Palette.of("dark").runInk);
        assertEquals(0xFF5ABEE6, Palette.of("grey").runInk);
        assertEquals(0xFF1C769E, Palette.of("light").runInk);
        // the red of a high value, an error or "Löschen" stays as it was
        assertEquals(0xFFE5533F, Palette.of("dark").alarm);
        assertEquals(0xFFE5533F, Palette.of("grey").alarm);
        assertEquals(0xFFB02418, Palette.of("light").alarm);
    }

    @Test
    public void zeroOnTheStopwatchIsNearWhiteOrAnthracite() {
        // Doc, 23.11.2026: "Wenn da steht 00:00, mach das bitte fast weiß. Also im Dunkelmodus.", "Und im Hell-Modus
        // bitte Anthrazit."
        assertEquals(0xFFF2F2F2, Palette.of("dark").idleInk);
        assertEquals(0xFFF2F2F2, Palette.of("grey").idleInk);
        assertEquals(0xFF2F3236, Palette.of("light").idleInk);
    }

    @Test
    public void theCommandAboveTheStopwatchIsWhiteOrAnthracite() {
        // Doc, 23.11.2026: "Macht DocFit Start/Stopp weiß bitte." - on Hell anthracite like 00:00
        assertEquals(0xFFF2F2F2, Palette.of("dark").commandInk);
        assertEquals(0xFFF2F2F2, Palette.of("grey").commandInk);
        assertEquals(0xFF2F3236, Palette.of("light").commandInk);
    }

    @Test
    public void theScoreInARowIsReadableAtEveryScore() {
        // Doc, 23.11.2026: "hinter das Datum die jeweilige Note, also '7 fit', in der entsprechenden Farbe"
        for (String k : Palette.KEYS) {
            Palette p = Palette.of(k);
            for (int s = 1; s <= 10; s++) {
                assertTrue(k + " score " + s, contrast(p.scoreInk(s), p.card) >= 4.5);
                assertTrue(k + " score " + s + " on the page", contrast(p.scoreInk(s), p.bg) >= 4.5);
            }
        }
        // the same hues as the bar: red at the bottom, orange in the middle, green at the top
        Palette d = Palette.of("dark");
        assertEquals(0xFFF06A55, d.scoreInk(1));
        assertEquals(0xFF7FA534, d.scoreInk(10));
        assertEquals(0xFFB02418, Palette.of("light").scoreInk(1));
    }

    @Test
    public void overMixesTowardsTheGround() {
        assertEquals(0xFFFFFFFF, Palette.over(0xFF000000, 0f, 0xFFFFFFFF));
        assertEquals(0xFF000000, Palette.over(0xFF000000, 1f, 0xFFFFFFFF));
        assertEquals(0xFF808080, Palette.over(0xFF000000, 0.5f, 0xFFFFFFFF));   // 127.5 rounds to 128
    }

    @Test
    public void textIsReadableInEveryScheme() {
        for (String k : Palette.KEYS) {
            Palette p = Palette.of(k);
            assertTrue(k + " text", contrast(p.text, p.card) >= 7);
            assertTrue(k + " muted", contrast(p.muted, p.card) >= 3);
            assertTrue(k + " accent", contrast(p.accent, p.card) >= 4.5);
            // the pills stand on the page in the card colour (since 20.11.2026): label, values, weight on the card
            assertTrue(k + " pill label", contrast(p.muted, p.card) >= 3);   // date, KÖRPERFETT, WHtR · GUT ...
            assertTrue(k + " pill value", contrast(p.text, p.card) >= 7);    // the tiles' values
            assertTrue(k + " weight", contrast(p.accent, p.card) >= 4.5);    // the weight in its pill, "+" for a girth
            // WHtR / WHR in the colour of their reading, 20sp Orbitron in a pill: good, increased, high
            assertTrue(k + " good", contrast(p.phi, p.card) >= 3);
            assertTrue(k + " increased", contrast(p.scoreMid, p.card) >= 3);
            assertTrue(k + " high", contrast(p.alarm, p.card) >= 3);
            // "DocFit Start" / "DocFit Stopp" above the stopwatch and the digits at 00:00: near white / anthracite
            // "Fertig ✓", the BP/glucose readings: phi as text. Hell keeps Doc's real phi on purpose (Doc, 09.12.2026:
            // "echtes φ-Grün auch im hellen Design") - about 3:1 on white, so only the dark grounds promise 4.5
            if (p.light) assertEquals(k + " real phi", 0xFF799E31, p.phi);
            else assertTrue(k + " ready", contrast(p.phi, p.bg) >= 4.5);
            assertTrue(k + " command", contrast(p.commandInk, p.bg) >= 4.5);
            assertTrue(k + " zero", contrast(p.idleInk, p.bg) >= 4.5);
            assertTrue(k + " zero on card", contrast(p.idleInk, p.card) >= 4.5);
            assertTrue(k + " running", contrast(p.runInk, p.bg) >= 4.5);  // the digits while the stopwatch runs
            assertTrue(k + " running on card", contrast(p.runInk, p.card) >= 4.5);
            assertTrue(k + " tab", contrast(p.chipOnInk, p.chipOn) >= 4.5);
            assertTrue(k + " stopp", contrast(p.onUpsilon, p.upsilon) >= 3);
            assertTrue(k + " start", contrast(p.onPhi, p.phi) >= 3);
        }
    }

    // ---- the glitter from 8.000 and the fireworks from 10.000 steps on (Doc, 01.12.2026) ----

    @Test
    public void theGlitterIsGoldAndReadableInEveryScheme() {
        for (String k : Palette.KEYS) {
            Palette p = Palette.of(k);
            assertEquals(k, 3, p.glitter.length);
            // the gold of the number is also the calm colour without animations: readable on card and page
            assertTrue(k + " gold", contrast(p.glitter[0], p.card) >= 4.5);
            assertTrue(k + " gold on the page", contrast(p.glitter[0], p.bg) >= 4.5);
            for (int c : p.glitter) assertEquals(k, 0xFF, c >>> 24);   // opaque
        }
        assertEquals(0xFFF5C242, Palette.of("dark").glitter[0]);   // Doc's lambda gold
        assertEquals(0xFF946600, Palette.of("light").glitter[0]);  // the dark gold that reads on white
    }

    @Test
    public void everyBurstOfTheFireworksShowsOnCardAndPage() {
        for (String k : Palette.KEYS) {
            Palette p = Palette.of(k);
            assertTrue(k, p.sparks.length >= 3);
            for (int c : p.sparks) {
                assertTrue(k + " spark", contrast(c, p.card) >= 3);
                assertTrue(k + " spark on the page", contrast(c, p.bg) >= 3);
            }
        }
    }

    // ---- the ink of a step count: red over orange to green at the goal (Doc, 30.11.2026) ----

    @Test
    public void stepInkRedAtZeroOrangeAtHalfGreenFromTheGoalOn() {
        // Blau and Grau: the readable lighter red and green of the score, Doc's orange
        for (String k : new String[]{"dark", "grey"}) {
            Palette p = Palette.of(k);
            assertEquals(k, 0xFFF06A55, p.stepInk(0));
            assertEquals(k, 0xFFF5C242, p.stepInk(4000));
            assertEquals(k, 0xFF7FA534, p.stepInk(8000));
            assertEquals(k, 0xFF7FA534, p.stepInk(12345));   // past the goal it stays green
            assertEquals(k, 0xFFF06A55, p.stepInk(-1));
        }
        // Hell: Doc's red, the darker orange and green that read on white
        Palette l = Palette.of("light");
        assertEquals(0xFFB02418, l.stepInk(0));
        assertEquals(0xFF946600, l.stepInk(4000));
        assertEquals(0xFF56731E, l.stepInk(8000));
        assertEquals(0xFF56731E, l.stepInk(20000));
        // the plain function with Doc's three colours (Υ, λ, φ)
        assertEquals(0xFFB02418, Palette.stepColor(0, 8000, 0xFFB02418, 0xFFF5C242, 0xFF799E31));
        assertEquals(0xFFF5C242, Palette.stepColor(4000, 8000, 0xFFB02418, 0xFFF5C242, 0xFF799E31));
        assertEquals(0xFF799E31, Palette.stepColor(8000, 8000, 0xFFB02418, 0xFFF5C242, 0xFF799E31));
    }

    @Test
    public void stepInkMovesSteadilyAndStaysColourful() {
        for (String k : Palette.KEYS) {
            Palette p = Palette.of(k);
            double lastHue = -1;
            for (int n = 0; n <= 8000; n += 250) {
                double[] c = Palette.oklab(p.stepInk(n));
                double hue = Math.toDegrees(Math.atan2(c[2], c[1]));
                // the hue only moves one way, from red (~30°) over orange to green (~126°)
                assertTrue(k + " hue at " + n, hue > lastHue);
                lastHue = hue;
            }
            // each half moves steadily away from its start and towards its end
            int[][] halves = {{0, 4000}, {4000, 8000}};
            for (int[] h : halves) {
                double[] from = Palette.oklab(p.stepInk(h[0])), to = Palette.oklab(p.stepInk(h[1]));
                double lastFrom = -1, lastTo = Double.MAX_VALUE;
                for (int n = h[0] + 250; n <= h[1]; n += 250) {
                    double[] c = Palette.oklab(p.stepInk(n));
                    double dFrom = dist(c, from), dTo = dist(c, to);
                    assertTrue(k + " away from the start at " + n, dFrom > lastFrom);
                    assertTrue(k + " towards the end at " + n, dTo < lastTo);
                    lastFrom = dFrom;
                    lastTo = dTo;
                }
                // not muddy in the middle: the colourfulness stays near the ends'
                double[] mid = Palette.oklab(p.stepInk((h[0] + h[1]) / 2));
                assertTrue(k + " colourful between " + h[0] + " and " + h[1],
                        chroma(mid) >= 0.85 * Math.min(chroma(from), chroma(to)));
            }
            // readable all the way, on the cards (tile, list) and on the page (the big number)
            for (int n = 0; n <= 8000; n += 100) {
                assertTrue(k + " " + n + " on the card", contrast(p.stepInk(n), p.card) >= 4.5);
                assertTrue(k + " " + n + " on the page", contrast(p.stepInk(n), p.bg) >= 4.5);
            }
        }
    }

    @Test
    public void oklabOfBlackWhiteAndARoundTrip() {
        double[] w = Palette.oklab(0xFFFFFFFF);
        assertEquals(1, w[0], 1e-3);
        assertEquals(0, w[1], 1e-3);
        assertEquals(0, w[2], 1e-3);
        assertEquals(0, Palette.oklab(0xFF000000)[0], 1e-9);
        // a colour mixed with itself comes back exactly
        for (int c : new int[]{0xFFB02418, 0xFFF5C242, 0xFF799E31, 0xFF0A1428}) {
            assertEquals(c, Palette.mixOklab(c, c, 0.5));
        }
    }

    private static double dist(double[] a, double[] b) {
        return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1]) + (a[2] - b[2]) * (a[2] - b[2]));
    }

    private static double chroma(double[] lab) {
        return Math.hypot(lab[1], lab[2]);
    }

    private static double contrast(int a, int b) {
        double la = luminance(a), lb = luminance(b);
        return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
    }

    private static double luminance(int c) {
        double[] rgb = {(c >> 16) & 0xFF, (c >> 8) & 0xFF, c & 0xFF};
        for (int i = 0; i < 3; i++) {
            double v = rgb[i] / 255.0;
            rgb[i] = v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        }
        return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    }
}
