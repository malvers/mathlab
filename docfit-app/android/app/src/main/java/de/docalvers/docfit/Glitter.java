package de.docalvers.docfit;

/**
 * The glitter of a step count from the goal on (Doc, 01.12.2026: "alles, was über 8000 Schritte ist, dann soll die
 * Zahl glitzern") - its timing, plain Java without Android (GlitterTest); DigitsView draws it on the number in the
 * scheme's gold (Palette glitter).
 *
 * A calm cycle of 4.5 s, never a blink: first a gloss wanders across the number from left to right (1.3 s, eased in
 * and out), three small four-pointed stars glint one after another in the left, middle and right third - each where
 * the gloss is just passing - growing and fading again (0.75 s each); then the number rests in plain gold until the
 * next cycle. Sparing with the battery: frames are only drawn while something moves (the first 1.84 s of the cycle,
 * about 40 %), in the rest the view sleeps until the next cycle ({@link #nextFrame}) - and nothing at all while the
 * number is not on screen (no frame is asked for then).
 */
final class Glitter {
    static final long CYCLE_MS = 4500, SWEEP_MS = 1300;
    static final int STARS = 3;
    static final long STAR_FIRST_MS = 250, STAR_EVERY_MS = 420, STAR_LIFE_MS = 750;
    /** the moving part of a cycle: up to the end of the last star */
    static final long ACTIVE_MS = Math.max(SWEEP_MS, STAR_FIRST_MS + (STARS - 1) * STAR_EVERY_MS + STAR_LIFE_MS);

    private Glitter() {
    }

    private static long phase(long t) {
        return Math.floorMod(t, CYCLE_MS);
    }

    private static long cycle(long t) {
        return Math.floorDiv(t, CYCLE_MS);
    }

    /**
     * Where the gloss stands {@code t} ms after the glitter began: 0 (just left of the number) to 1 (just right of
     * it), eased in and out (smoothstep); -1 while it rests.
     */
    static float band(long t) {
        long p = phase(t);
        if (p >= SWEEP_MS) return -1;
        float x = p / (float) SWEEP_MS;
        return x * x * (3 - 2 * x);
    }

    /** The size of star {@code i} at {@code t}: 0 while it does not shine, up to 1 in the middle of its life. */
    static float starSize(long t, int i) {
        long since = phase(t) - (STAR_FIRST_MS + i * STAR_EVERY_MS);
        if (i < 0 || i >= STARS || since <= 0 || since >= STAR_LIFE_MS) return 0;
        return (float) Math.sin(Math.PI * since / STAR_LIFE_MS);
    }

    /**
     * Where star {@code i} stands across the number, 0 (left edge of the digits) to 1 (right edge): in its own third
     * (0 left, 1 middle, 2 right), a new place every cycle.
     */
    static float starX(long t, int i) {
        return (float) ((i + 0.15 + 0.7 * unit(cycle(t) * 16 + i * 2)) / STARS);
    }

    /** Where star {@code i} stands in the height of the digits, 0 (their top) to 1 (their foot): in the upper part. */
    static float starY(long t, int i) {
        return (float) (0.1 + 0.5 * unit(cycle(t) * 16 + i * 2 + 1));
    }

    /**
     * How long the view may sleep after the frame at {@code t}: 0 while something moves (draw the next frame), else
     * the rest of the cycle - the next frame is the start of the next gloss.
     */
    static long nextFrame(long t) {
        long p = phase(t);
        return p < ACTIVE_MS ? 0 : CYCLE_MS - p;
    }

    /** A fixed number in [0, 1) for {@code seed} (SplitMix64) - the same places on every run, no Random per frame. */
    private static double unit(long seed) {
        long z = seed + 0x9E3779B97F4A7C15L;
        z = (z ^ (z >>> 30)) * 0xBF58476D1CE4E5B9L;
        z = (z ^ (z >>> 27)) * 0x94D049BB133111EBL;
        z = z ^ (z >>> 31);
        return (z >>> 11) * 0x1.0p-53;
    }
}
