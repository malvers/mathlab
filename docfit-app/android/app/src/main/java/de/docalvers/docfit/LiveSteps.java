package de.docalvers.docfit;

import java.time.Instant;
import java.time.ZoneId;
import java.util.ArrayDeque;
import java.util.Iterator;

/**
 * The step tile counting along while Doc looks at it (Doc, 30.11.2026: "wenn ich laufe und da drauf gucke, bleibt die
 * Schrittzahl gleich"). Health Connect gets the steps from its sources in batches - its own phone counting writes at
 * most once a minute - so reading it again and again is not enough. While the stopwatch tab is on screen DocFit also
 * listens to the phone's step sensors and adds what they counted after Health Connect's newest record:
 *
 * <pre>  tile = Health Connect's sum from midnight + steps of the step counter after the end of its newest record
 *                + steps of the step detector the counter has not reported yet (it lags up to 10 s)</pre>
 *
 * Every new answer of Health Connect sets the base anew, from scratch: what its records already hold is never counted a
 * second time. Where a step falls between two samples of the counter it is taken as already in Health Connect - the
 * tile may lag a step, it never counts one twice. Within a day the tile never counts backwards (Health Connect may
 * count a stretch a little lower than the phone, the detector may have seen a step the counter drops): it holds its
 * number until the counted steps pass it. Past midnight it starts from 0 with the steps after midnight until Health
 * Connect answers for the new day. Plain Java, no Android - MainActivity feeds it (StepsTest).
 */
final class LiveSteps {
    /** the counter's samples are kept this long - Health Connect's newest record is rarely older */
    static final long KEEP_MS = 60 * 60_000L;
    /** at most this many detector steps on top of the counter, should the counter stay silent */
    static final int MAX_PENDING = 50;

    private final ZoneId zone;
    // Health Connect's last answer: the day (its local midnight, epoch ms; MIN_VALUE = none yet), when it was asked,
    // its sum from midnight, and up to when its records reach
    private long hcDay = Long.MIN_VALUE, hcAt = Long.MIN_VALUE, hcSteps, hcUntil;
    // the step counter's samples {wall clock of the last step, steps}, oldest first; the steps run on over a reset of
    // the counter (it starts at 0 again with the phone)
    private final ArrayDeque<long[]> samples = new ArrayDeque<>();
    private long lastRaw = -1, offset;
    // steps of the step detector since the counter's last sample
    private int pending;
    // the highest number shown on the day floorDay - the tile does not count backwards
    private long floor, floorDay = Long.MIN_VALUE;

    LiveSteps(ZoneId zone) {
        this.zone = zone;
    }

    /**
     * Health Connect's answer: {@code steps} from local midnight to {@code at} (epoch ms, when it was asked), its newest
     * record of the day ending at {@code until} (anything before midnight: none today). An answer older than the one
     * already taken is dropped - two reads may cross.
     */
    void healthConnect(long at, long steps, long until) {
        if (at < hcAt) return;
        hcAt = at;
        hcDay = midnight(at);
        hcSteps = Math.max(0, steps);
        hcUntil = Math.min(Math.max(until, hcDay), at);
    }

    /**
     * A sample of the step counter: {@code raw} steps since the phone's start, the last of them at {@code at} (wall
     * clock, epoch ms).
     */
    void counter(long at, float raw) {
        long r = (long) raw;
        if (lastRaw >= 0 && r < lastRaw) offset += lastRaw;   // the counter started again from 0: count on
        lastRaw = r;
        long steps = offset + r;
        pending = 0;   // the counter has caught up with the detector
        long[] last = samples.peekLast();
        if (last != null) {
            if (steps == last[1]) return;            // nothing new (e.g. the value repeated on registering)
            at = Math.max(at, last[0]);              // samples stay in order
        }
        samples.addLast(new long[]{at, steps});
        while (samples.size() > 1 && samples.peekFirst()[0] < at - KEEP_MS) samples.pollFirst();
    }

    /** One step of the step detector: shown at once, until the counter's next sample holds it. */
    void step() {
        if (pending < MAX_PENDING) pending++;
    }

    /**
     * The sensors are off (tab hidden, DocFit paused): their samples go, the next ones start afresh (the phone may
     * restart meanwhile). Health Connect's answer and the number shown stay.
     */
    void sensorsOff() {
        samples.clear();
        lastRaw = -1;
        offset = 0;
        pending = 0;
    }

    /** Whether Health Connect has answered for the day of {@code now} - else it is time to read it (a new day). */
    boolean hasDay(long now) {
        return hcDay == midnight(now);
    }

    /**
     * The number for the tile at {@code now} (epoch ms), -1 before Health Connect's first answer. Remembers it: later
     * on the same day the tile shows at least as many.
     */
    long shown(long now) {
        long day = midnight(now);
        long base, from;
        if (hcDay == day) {
            base = hcSteps;
            from = hcUntil;
        } else if (hcDay != Long.MIN_VALUE && hcDay < day) {
            base = 0;   // past midnight, Health Connect not yet asked for the new day: the steps after midnight
            from = day;
        } else {
            return -1;  // nothing from Health Connect yet (or the clock was turned back past midnight)
        }
        long n = base + since(from) + pending;
        if (floorDay != day) {
            floorDay = day;
            floor = 0;
        }
        floor = Math.max(floor, n);
        return floor;
    }

    /** The counter's steps after {@code t}: from its first sample at or after t (a step in between counts as before). */
    private long since(long t) {
        long[] last = samples.peekLast();
        if (last == null) return 0;
        long from = last[1];   // all samples before t: nothing after it
        for (Iterator<long[]> it = samples.descendingIterator(); it.hasNext(); ) {
            long[] s = it.next();
            if (s[0] < t) break;
            from = s[1];
        }
        return last[1] - from;
    }

    private long midnight(long at) {
        return Steps.midnight(Instant.ofEpochMilli(at), zone).toEpochMilli();
    }
}
