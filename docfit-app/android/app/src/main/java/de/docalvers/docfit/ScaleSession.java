package de.docalvers.docfit;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * One connection to the Vitafit scale, from the greeting to the result (protocol: Vt701). Pure Java, no Bluetooth -
 * ScaleLink feeds it the notifications and writes whatever it answers, ScaleTest feeds it frames by hand.
 *
 * The course of a weigh-in: the scale streams the weight while it settles; the first stable weight is kept and
 * confirmed, which makes the scale measure the resistance. The kept weight is handed out at once ({@link #takeWeight}),
 * so it is saved even if everything after it goes wrong. Then the session waits for a resistance the scale really
 * measured (BodyComposition.isMeasured): that frame is confirmed and ends the weigh-in with the full result
 * ({@link #takeResult}) - the same weigh-in, completed, never a second one.
 *
 * Doc, 29.12.2026: "ich hatte doch keine Socken an. Und die Waage selber hat auch gemessen, das hat man gesehen. Aber
 * es wurde nicht übertragen." Until then the first resistance frame ended the weigh-in, whatever it held: that
 * morning a 0xFFFF came about 0.2 s after the weight was confirmed - far too early for a measurement, the scale's own
 * display showed the body fat afterwards - and DocFit let go of the scale 0.8 s later. Now a resistance the scale could
 * not measure (0xFFFF, or any value outside BodyComposition's range) is confirmed as before (the scale wants that) but
 * does not end anything; the session keeps listening. While no measured resistance has come, the weight is confirmed
 * once more every {@link #ASK_AGAIN_MS} - a scale that answered "not yet" is asked again, a normal measurement is over
 * long before. Only after {@link #IMPEDANCE_WAIT_MS}, or when the connection drops, the weight alone is the result,
 * with the reason why ({@link Weighings#MISS_FFFF}, {@link Weighings#MISS_RANGE}, {@link Weighings#MISS_TIMEOUT},
 * {@link Weighings#MISS_LOST}) and the last value the scale sent. Whatever the scale repeats after the result is
 * ignored: one session gives at most one weigh-in.
 */
final class ScaleSession {
    enum Phase {
        /** connected, nobody on the scale yet */
        WAITING,
        /** the weight is coming in but has not settled */
        SETTLING,
        /** the weight is kept (and handed out), the scale measures the resistance */
        IMPEDANCE,
        /** the result is out; everything else is ignored */
        DONE
    }

    /**
     * How long to wait for a measured resistance after the weight settled. openScale waits 6 s for the first
     * resistance frame; this has room for a "not yet" (0xFFFF) first and the real value after it.
     */
    static final long IMPEDANCE_WAIT_MS = 15_000;
    /** Without a measured resistance this long after the last request, the weight is confirmed again (at 6 and 12 s). */
    static final long ASK_AGAIN_MS = 6_000;
    /** Below this a "stable" weight is the empty scale, not a person (units of 10 g). */
    static final int MIN_CENTI_KG = 300;

    private Phase phase = Phase.WAITING;
    private int live;                // the latest weight while settling, units of 10 g
    private int kept = -1;           // the stable weight
    private long keptAt, askedAt;
    private Weighings.Weighing weight, result;
    /** the last resistance frame that was no measurement: its value and why (Weighings.MISS_*), "" = none yet */
    private int badOhm;
    private String bad = Weighings.MISS_NONE;
    /** the Bluetooth address of the scale this session talks to (Scales.address), "" = unknown */
    private final String scale;

    ScaleSession() {
        this("");
    }

    /** A session with the scale at this Bluetooth address: its result carries it (Doc, 17.12.2026: which scale). */
    ScaleSession(String scale) {
        this.scale = Scales.address(scale);
    }

    Phase phase() {
        return phase;
    }

    /** The weight to show right now (units of 10 g): the kept one once stable, else the live one, 0 = none. */
    int shownWeight() {
        return kept >= 0 ? kept : live;
    }

    /** The frames to write once notifications are on. */
    List<byte[]> start() {
        return Vt701.hello();
    }

    /** One notification from the scale; returns the frames to write back (often none). */
    List<byte[]> onNotification(byte[] data, long now) {
        if (phase == Phase.DONE) return Collections.emptyList();
        List<byte[]> out = new ArrayList<>();
        for (byte[] f : Vt701.frames(data)) {
            if (phase == Phase.DONE) break;
            int kg = Vt701.weight(f);
            if (kg >= 0) {
                if (phase == Phase.IMPEDANCE) continue;             // weight already kept, repeats change nothing
                if (Vt701.isStable(f) && kg >= MIN_CENTI_KG) {
                    kept = kg;
                    keptAt = now;
                    askedAt = now;
                    phase = Phase.IMPEDANCE;
                    weight = new Weighings.Weighing(keptAt, kept, 0, 0, 0, scale);   // saved at once
                    out.add(Vt701.ackWeight());
                } else {
                    live = kg;
                    phase = kg > 0 ? Phase.SETTLING : Phase.WAITING;
                }
                continue;
            }
            int ohm = Vt701.impedance(f);
            if (ohm > 0 && phase == Phase.IMPEDANCE) {             // a resistance without a kept weight means nothing
                out.add(Vt701.ackImpedance());                     // the scale expects it, measured or not
                if (BodyComposition.isMeasured(ohm)) {
                    finish(ohm, Weighings.MISS_NONE, 0);
                } else {                                           // "could not (yet)": keep listening
                    badOhm = ohm;
                    bad = ohm == Vt701.NO_IMPEDANCE ? Weighings.MISS_FFFF : Weighings.MISS_RANGE;
                }
            }
        }
        return out;
    }

    /**
     * Call now and then while waiting for the resistance: returns the frames to write (the weight confirmed again
     * when no measured resistance came for a while); past the wait the weight alone becomes the result.
     */
    List<byte[]> tick(long now) {
        if (phase != Phase.IMPEDANCE) return Collections.emptyList();
        if (now - keptAt >= IMPEDANCE_WAIT_MS) {
            finishWithout(Weighings.MISS_TIMEOUT);
            return Collections.emptyList();
        }
        if (now - askedAt < ASK_AGAIN_MS) return Collections.emptyList();
        askedAt = now;
        List<byte[]> out = new ArrayList<>();
        out.add(Vt701.ackWeight());
        return out;
    }

    /** The connection is gone: a kept weight is not lost, the weigh-in ends without a resistance. */
    void connectionLost(long now) {
        if (phase == Phase.IMPEDANCE) finishWithout(Weighings.MISS_LOST);
    }

    /** Whether a resistance frame that was no measurement has come (Weighings.MISS_FFFF / MISS_RANGE, else ""). */
    String badReason() {
        return bad;
    }

    /**
     * The weight alone, once, as soon as it has settled (ohm 0, no reason yet - the resistance is still being
     * measured): to be saved at once. Afterwards null again.
     */
    Weighings.Weighing takeWeight() {
        Weighings.Weighing w = weight;
        weight = null;
        return w;
    }

    /**
     * The end of the weigh-in, once: the same moment and weight as {@link #takeWeight}, with the measured resistance
     * or the reason there is none. Afterwards null again.
     */
    Weighings.Weighing takeResult() {
        Weighings.Weighing r = result;
        result = null;
        return r;
    }

    /** No measured resistance: the reason is what the scale last sent, if it sent anything, else {@code why}. */
    private void finishWithout(String why) {
        if (bad.isEmpty()) finish(0, why, 0);
        else finish(0, bad, badOhm);
    }

    private void finish(int ohm, String miss, int missOhm) {
        // the moment of the weigh-in is when the weight settled, not when the resistance came
        result = new Weighings.Weighing(keptAt, kept, ohm, 0, 0, scale, 0, miss, missOhm);
        phase = Phase.DONE;
    }
}
