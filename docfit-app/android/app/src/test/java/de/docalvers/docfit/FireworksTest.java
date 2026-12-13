package de.docalvers.docfit;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.HashSet;
import java.util.Random;
import java.util.Set;

/**
 * The small fireworks (Fireworks): short (all over in 2-3 s, never a loop), small (no spark far from its burst, not
 * the whole screen), bursts at a steady beat with fewer sparks towards the end, sparks fading, one colour per burst.
 */
public class FireworksTest {
    private static final double PX = 2.625;   // a Pixel's pixels per dp
    private static final int[] COLORS = {0xFFF5C242, 0xFF7FA534, 0xFFF06A55, 0xFF5ABEE6, 0xFFF2F2F2};
    // the box of the bursts: a 360 dp wide, 150 dp high head of the "Schritte" tab, 40 dp from the top
    private static final double L = 0, T = 40 * PX, R = 360 * PX, B = 190 * PX;

    private static Fireworks show(long seed) {
        return new Fireworks(new Random(seed), L, T, R, B, PX, COLORS);
    }

    @Test
    public void allOverWithinTwoToThreeSeconds() {
        assertTrue(Fireworks.DURATION_MS >= 2000);
        assertTrue(Fireworks.DURATION_MS <= 3000);
        for (long seed = 1; seed <= 20; seed++) {
            Fireworks f = show(seed);
            f.advanceTo(Fireworks.DURATION_MS - 300);
            assertFalse("still going near the end", f.done());
            f.advanceTo(Fireworks.DURATION_MS);
            assertTrue("seed " + seed, f.done());
            assertTrue(f.sparks().isEmpty());
            assertEquals(Fireworks.BURSTS, f.bursts());
            f.advanceTo(60_000);   // no second round, ever
            assertTrue(f.sparks().isEmpty());
        }
    }

    @Test
    public void burstsComeAtASteadyBeat() {
        Fireworks f = show(7);
        f.advanceTo(0);
        assertEquals(1, f.bursts());
        f.advanceTo(Fireworks.BURST_EVERY_MS - 20);
        assertEquals(1, f.bursts());
        f.advanceTo(Fireworks.BURST_EVERY_MS + 20);
        assertEquals(2, f.bursts());
        f.advanceTo(3 * Fireworks.BURST_EVERY_MS + 20);
        assertEquals(4, f.bursts());
        f.advanceTo((Fireworks.BURSTS - 1) * Fireworks.BURST_EVERY_MS + 20);
        assertEquals(Fireworks.BURSTS, f.bursts());
    }

    @Test
    public void fewerSparksTowardsTheEnd() {
        Fireworks f = show(3);
        f.advanceTo(0);
        assertEquals(Fireworks.SPARKS_FIRST, f.sparks().size());
        // the last burst alone: everything before it has faded by the time it is half through its life
        Fireworks g = show(3);
        long last = (long) Math.ceil(Fireworks.LAST_BURST_FRAME * 1000.0 / Fireworks.FPS);
        g.advanceTo(last);
        int before = g.sparks().size();
        assertTrue(before >= Fireworks.SPARKS_LAST);
        assertTrue(Fireworks.SPARKS_LAST < Fireworks.SPARKS_FIRST);
    }

    @Test
    public void smallNotTheWholeScreen() {
        // no spark gets further from the box than a burst's reach (+ its sinking) - about 50 dp, a mini fireworks
        assertTrue(Fireworks.REACH_DP <= 55);
        assertTrue(Fireworks.SINK_DP <= 20);
        double side = Fireworks.REACH_DP * PX + 1, down = (Fireworks.REACH_DP + Fireworks.SINK_DP) * PX + 1;
        for (long seed = 1; seed <= 20; seed++) {
            Fireworks f = show(seed);
            for (long ms = 0; ms <= Fireworks.DURATION_MS; ms += 16) {
                f.advanceTo(ms);
                for (Fireworks.Spark s : f.sparks()) {
                    assertTrue(s.x >= L - side && s.x <= R + side);
                    assertTrue(s.y >= T - side && s.y <= B + down);
                }
            }
        }
    }

    @Test
    public void sparksSlowDownAndFade() {
        Fireworks f = show(11);
        f.advanceTo(0);
        Fireworks.Spark s = f.sparks().get(0);
        double v0 = s.velocity;
        float a0 = s.alpha();
        f.advanceTo(200);
        assertEquals(v0 * Math.pow(Fireworks.DECAY, 12), s.velocity, 1e-9);   // 12 frames later: 0.9 each
        assertTrue(s.alpha() < a0);
        assertTrue(s.alpha() > 0);
    }

    @Test
    public void oneColourPerBurstTheNextBurstTheNext() {
        Fireworks f = show(5);
        f.advanceTo(0);
        Set<Integer> first = new HashSet<>();
        for (Fireworks.Spark s : f.sparks()) first.add(s.color);
        assertEquals(1, first.size());
        f.advanceTo(Fireworks.BURST_EVERY_MS + 20);
        Set<Integer> both = new HashSet<>();
        for (Fireworks.Spark s : f.sparks()) both.add(s.color);
        assertEquals(2, both.size());
        for (int c : both) assertTrue(c == COLORS[0] || c == COLORS[1] || c == COLORS[2] || c == COLORS[3]
                || c == COLORS[4]);
    }

    @Test
    public void theSameOnAnyFrameRate() {
        // drawn at 60 or at 120 frames a second, or with a stall: the same simulation
        Fireworks a = show(42), b = show(42), c = show(42);
        for (long ms = 0; ms <= 1000; ms += 16) a.advanceTo(ms);
        for (long ms = 0; ms <= 1000; ms += 8) b.advanceTo(ms);
        a.advanceTo(1000);   // 16 ms steps end at 992
        b.advanceTo(1000);
        c.advanceTo(1000);
        assertEquals(a.sparks().size(), b.sparks().size());
        assertEquals(a.sparks().size(), c.sparks().size());
        for (int i = 0; i < a.sparks().size(); i++) {
            assertEquals(a.sparks().get(i).x, b.sparks().get(i).x, 1e-9);
            assertEquals(a.sparks().get(i).y, c.sparks().get(i).y, 1e-9);
        }
    }

    @Test
    public void withoutColoursStillSomething() {
        Fireworks f = new Fireworks(new Random(1), L, T, R, B, PX, null);
        f.advanceTo(0);
        assertEquals(0xFFFFFFFF, f.sparks().get(0).color);
    }
}
