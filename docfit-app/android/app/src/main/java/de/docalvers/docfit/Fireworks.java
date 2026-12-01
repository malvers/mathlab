package de.docalvers.docfit;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Random;

/**
 * Small fireworks for 10,000 steps (Doc, 01.12.2026: "Bei 10.000 soll es dann noch kleine Mini-Feuerwerke geben") -
 * the model, plain Java without Android (FireworksTest); FireworksView draws it, StepFireworks says when.
 *
 * Pattern and physics follow the "fireworks" of canvas-confetti (https://github.com/catdad/canvas-confetti, ISC
 * License, Copyright (c) 2020, Kiril Vatev): bursts at a steady beat from alternating sides, fewer sparks towards the
 * end; each spark flies off in any direction (spread 360) at 0.5 to 1.5 times the start velocity, its speed times 0.9
 * every frame (decay), sinking by a constant amount per frame (gravity = start velocity / 10, as 3 px to 30 px there),
 * fading out linearly over its life (ticks). Ported, not copied: canvas-confetti is JavaScript for a web canvas,
 * DocFit's screens are native Android views - and a library for a dozen lines of physics would not pay (Konfetti, the
 * Android counterpart, ISC too, needs Kotlin, which this plain Java app does not have).
 *
 * Made small and short, not a full-screen show: the start velocity is 3.5 dp per frame instead of 30 px, so no spark
 * gets further than 52.5 dp (+ 19 dp sinking) from the middle of its burst; 8 bursts, one every 220 ms, each spark
 * lives 54 frames (0.9 s) - all over after DURATION_MS (2.45 s). Each burst takes one colour of the scheme (Palette
 * sparks), the next burst the next one. The simulation steps in fixed frames of 1/60 s like canvas-confetti, whatever
 * the screen's frame rate, so it looks the same on any phone and a test can replay it.
 */
final class Fireworks {
    /** canvas-confetti moves its sparks once per animation frame: 60 a second */
    static final int FPS = 60;
    static final int BURSTS = 8;
    static final int BURST_EVERY_MS = 220;
    /** the life of a spark in frames (canvas-confetti's fireworks: ticks 60) */
    static final int LIFE_FRAMES = 54;
    /** canvas-confetti's defaults: speed x 0.9 per frame */
    static final double DECAY = 0.9;
    /** dp per frame: the start velocity (canvas-confetti's fireworks: 30 px) and the sinking (there 3 px) */
    static final double START_DP = 3.5, GRAVITY_DP = 0.35;
    /** sparks of the first and of the last burst (canvas-confetti: 50 at first, falling with the time left) */
    static final int SPARKS_FIRST = 30, SPARKS_LAST = 14;
    /** the frame of the last burst, and the whole show: that burst plus the life of its sparks */
    static final int LAST_BURST_FRAME = (int) Math.ceil((BURSTS - 1) * BURST_EVERY_MS * FPS / 1000.0);
    static final long DURATION_MS = (long) Math.ceil((LAST_BURST_FRAME + LIFE_FRAMES) * 1000.0 / FPS);
    /** how far a spark can get from the middle of its burst: sideways the sum of its speeds, down plus the sinking */
    static final double REACH_DP = 1.5 * START_DP / (1 - DECAY), SINK_DP = LIFE_FRAMES * GRAVITY_DP;

    /** One spark: where it is and where it was a frame ago (FireworksView draws the short stroke between). */
    static final class Spark {
        double x, y, lastX, lastY;
        double velocity;
        final double angle;
        final int color;
        int frame;

        Spark(double x, double y, double velocity, double angle, int color) {
            this.x = lastX = x;
            this.y = lastY = y;
            this.velocity = velocity;
            this.angle = angle;
            this.color = color;
        }

        /** canvas-confetti's updateFetti: on by its speed, down by the gravity, slower by the decay. */
        void move(double gravity) {
            lastX = x;
            lastY = y;
            x += Math.cos(angle) * velocity;
            y += Math.sin(angle) * velocity + gravity;
            velocity *= DECAY;
            frame++;
        }

        /** 1 when new, 0 at the end of its life - fading linearly, as canvas-confetti's opacity 1 - progress. */
        float alpha() {
            return Math.max(0f, 1f - frame / (float) LIFE_FRAMES);
        }
    }

    private final Random random;
    private final double left, top, width, height, px;
    private final int[] colors;
    private final int firstColor;
    private final List<Spark> sparks = new ArrayList<>();
    private int frames, bursts;

    /**
     * The bursts go off inside the box {@code left, top, right, bottom} (px, the view's coordinates) - their sparks
     * may fly a little beyond; {@code px} pixels per dp, {@code colors} one per burst in turn.
     */
    Fireworks(Random random, double left, double top, double right, double bottom, double px, int[] colors) {
        this.random = random;
        this.left = left;
        this.top = top;
        this.width = Math.max(0, right - left);
        this.height = Math.max(0, bottom - top);
        this.px = px;
        this.colors = colors == null || colors.length == 0 ? new int[]{0xFFFFFFFF} : colors.clone();
        this.firstColor = random.nextInt(this.colors.length);
    }

    /** Runs the frames up to {@code ms} after the start (frame f is at f / 60 s); never backwards. */
    void advanceTo(long ms) {
        while ((long) frames * 1000 <= ms * FPS && !done()) step();
    }

    /** All bursts gone off and every spark faded. */
    boolean done() {
        return bursts == BURSTS && sparks.isEmpty();
    }

    List<Spark> sparks() {
        return sparks;
    }

    /** How many bursts went off so far. */
    int bursts() {
        return bursts;
    }

    private void step() {
        while (bursts < BURSTS && (long) bursts * BURST_EVERY_MS * FPS <= (long) frames * 1000) burst(bursts++);
        double gravity = GRAVITY_DP * px;
        for (Iterator<Spark> it = sparks.iterator(); it.hasNext(); ) {
            Spark s = it.next();
            s.move(gravity);
            if (s.frame >= LIFE_FRAMES) it.remove();
        }
        frames++;
    }

    /**
     * Burst {@code i}: left and right in turn (canvas-confetti's fireworks fire from 0.1-0.3 and 0.7-0.9 of the width),
     * in the middle band of the box's height, fewer sparks the later it is.
     */
    private void burst(int i) {
        double side = i % 2 == 0 ? 0.12 : 0.62;
        double cx = left + width * (side + 0.26 * random.nextDouble());
        double cy = top + height * (0.2 + 0.6 * random.nextDouble());
        int n = (int) Math.round(SPARKS_FIRST - (SPARKS_FIRST - SPARKS_LAST) * i / (double) (BURSTS - 1));
        int color = colors[(firstColor + i) % colors.length];
        double start = START_DP * px;
        for (int k = 0; k < n; k++) {
            double velocity = start * 0.5 + random.nextDouble() * start;
            double angle = random.nextDouble() * 2 * Math.PI;
            sparks.add(new Spark(cx, cy, velocity, angle, color));
        }
    }
}
