package de.docalvers.docfit;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotEquals;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

/**
 * The glitter's timing (Glitter): the gloss wanders once per cycle, the stars glint one after another and fade, never
 * a blink, and frames only while something moves - the rest of the cycle the number sleeps (battery).
 */
public class GlitterTest {
    @Test
    public void theGlossWandersOnceAcrossThenRests() {
        assertEquals(0f, Glitter.band(0), 1e-6);
        float before = -1;
        for (long t = 0; t < Glitter.SWEEP_MS; t += 10) {
            float b = Glitter.band(t);
            assertTrue(b >= before);   // only from left to right
            assertTrue(b >= 0 && b <= 1);
            before = b;
        }
        assertTrue(Glitter.band(Glitter.SWEEP_MS - 1) > 0.99f);
        assertEquals(-1f, Glitter.band(Glitter.SWEEP_MS), 0);
        assertEquals(-1f, Glitter.band(Glitter.CYCLE_MS - 1), 0);
        assertEquals(0f, Glitter.band(Glitter.CYCLE_MS), 1e-6);   // the next cycle
    }

    @Test
    public void starsGrowAndFadeNoBlink() {
        for (int i = 0; i < Glitter.STARS; i++) {
            long start = Glitter.STAR_FIRST_MS + i * Glitter.STAR_EVERY_MS;
            assertEquals(0f, Glitter.starSize(start, i), 0);
            assertEquals(1f, Glitter.starSize(start + Glitter.STAR_LIFE_MS / 2, i), 0.01f);
            assertEquals(0f, Glitter.starSize(start + Glitter.STAR_LIFE_MS, i), 0);
            // smooth: from frame to frame (60 a second) never more than a small step
            float last = 0;
            for (long t = start; t <= start + Glitter.STAR_LIFE_MS; t += 16) {
                float s = Glitter.starSize(t, i);
                assertTrue(Math.abs(s - last) < 0.08f);
                last = s;
            }
        }
        assertEquals(0f, Glitter.starSize(500, -1), 0);
        assertEquals(0f, Glitter.starSize(500, Glitter.STARS), 0);
    }

    @Test
    public void eachStarInItsThirdWhereTheGlossPasses() {
        for (long cycle = 0; cycle < 50; cycle++) {
            long t = cycle * Glitter.CYCLE_MS;
            for (int i = 0; i < Glitter.STARS; i++) {
                float x = Glitter.starX(t, i), y = Glitter.starY(t, i);
                assertTrue(x >= i / (float) Glitter.STARS && x <= (i + 1) / (float) Glitter.STARS);
                assertTrue(y >= 0.1f && y <= 0.6f);   // in the upper part of the digits
            }
        }
        // a new place every cycle, the same within one
        assertNotEquals(Glitter.starX(0, 1), Glitter.starX(Glitter.CYCLE_MS, 1), 1e-6f);
        assertEquals(Glitter.starX(100, 1), Glitter.starX(1500, 1), 0);
    }

    @Test
    public void framesOnlyWhileSomethingMoves() {
        assertEquals(0, Glitter.nextFrame(0));
        assertEquals(0, Glitter.nextFrame(Glitter.ACTIVE_MS - 1));
        assertEquals(Glitter.CYCLE_MS - Glitter.ACTIVE_MS, Glitter.nextFrame(Glitter.ACTIVE_MS));
        assertEquals(1, Glitter.nextFrame(Glitter.CYCLE_MS - 1));
        // nothing moves in the rest: no gloss, no star
        for (long t = Glitter.ACTIVE_MS; t < Glitter.CYCLE_MS; t += 10) {
            assertEquals(-1f, Glitter.band(t), 0);
            for (int i = 0; i < Glitter.STARS; i++) assertEquals(0f, Glitter.starSize(t, i), 0);
        }
        // and everything that moves lies in the active part
        assertTrue(Glitter.SWEEP_MS <= Glitter.ACTIVE_MS);
        assertTrue(Glitter.STAR_FIRST_MS + (Glitter.STARS - 1) * Glitter.STAR_EVERY_MS + Glitter.STAR_LIFE_MS
                <= Glitter.ACTIVE_MS);
        // battery: frames less than half of the time
        assertTrue(Glitter.ACTIVE_MS * 2 < Glitter.CYCLE_MS);
    }
}
