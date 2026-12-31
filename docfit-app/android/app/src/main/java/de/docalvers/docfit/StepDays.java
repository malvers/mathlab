package de.docalvers.docfit;

import org.json.JSONException;
import org.json.JSONObject;

import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

/**
 * The steps per calendar day, collected on the phone (Doc, 30.11.2026: "Mach da ein extra für Schrittzähler. Dass wir
 * die sozusagen pro Tag sammeln, wie in den anderen Karten. Und mit in die Statistik natürlich aufnehmen."). Each value
 * is Health Connect's own sum (StepsRecord.STEPS_COUNT_TOTAL) from one local midnight to the next - Steps.readDays,
 * a day of a clock change has 23 or 25 hours. Kept in the app's preferences (key "stepDays", like the other lists)
 * as one JSON object {"2026-11-30": 7432, ...}, so the list keeps days Health Connect no longer gives (its own
 * auto-delete, a source app removed, the permission taken back and given again: then it reads only 30 days back).
 *
 * The rules for a new value ({@link #put}): today's value is replaced by every read (the running day); a finished day
 * takes the newest value Health Connect gives for it - except 0, which keeps what is stored: Health Connect answers 0
 * also for days it does not give (before its read window), and an unknown day must never wipe a known one. A day
 * never stored and read as 0 is not stored either (a list of zeros from before the phone counted says nothing).
 *
 * Synced since 04.12.2026 (Doc: "Wir bauten eigentlich den Step-Counter in DocFit online ein. Das ist immer noch nicht
 * da."): Sync watches this key and sends every day as a row of docfit_steps (SyncRows.steps) - today's row again as it
 * grows, the days before all at once on the first sync; the web shows them in Verlauf. StepsInfoActivity says so.
 * Pure Java (org.json only), tested in StepDaysTest.
 */
final class StepDays {
    static final String KEY = "stepDays";
    /** how far back the once-a-day read goes: Health Connect's default read window (30 days before the first grant) */
    static final int BACKFILL_DAYS = 30;
    /** finished days read again on every other read - a late batch of the phone's counting lands in them */
    static final int RECENT_DAYS = 2;

    /** One day: its date and its steps. */
    static final class Day {
        final LocalDate date;
        final long steps;

        Day(LocalDate date, long steps) {
            this.date = date;
            this.steps = steps;
        }
    }

    private final TreeMap<LocalDate, Long> days = new TreeMap<>();

    /** The stored text as days; an entry that cannot be read is skipped, never the whole list. */
    static StepDays parse(String json) {
        StepDays out = new StepDays();
        if (json == null || json.isEmpty()) return out;
        JSONObject o;
        try {
            o = new JSONObject(json);
        } catch (JSONException e) {
            return out;
        }
        for (Iterator<String> it = o.keys(); it.hasNext(); ) {
            String k = it.next();
            try {
                long n = o.getLong(k);
                if (n >= 0) out.days.put(LocalDate.parse(k), n);
            } catch (JSONException | DateTimeParseException e) {
                // skip this day only
            }
        }
        return out;
    }

    /** The text to store, the days in order ("2026-11-29", "2026-11-30", ...). */
    String format() {
        JSONObject o = new JSONObject();
        try {
            for (Map.Entry<LocalDate, Long> e : days.entrySet()) o.put(e.getKey().toString(), (long) e.getValue());
        } catch (JSONException e) {
            // cannot happen with dates as keys and numbers as values
        }
        return o.toString();
    }

    /**
     * A value read for {@code day}, with {@code today} the day of the read (see the class comment for the rules).
     * Returns whether the stored days changed.
     */
    boolean put(LocalDate day, long steps, LocalDate today) {
        if (steps < 0 || day.isAfter(today)) return false;
        Long had = days.get(day);
        if (!day.equals(today) && steps == 0) return false;   // unknown, or nothing yet: keep what is there
        if (had != null && had == steps) return false;
        days.put(day, steps);
        return true;
    }

    /**
     * A day's value as it is, without the rules of {@link #put} - for a value the server holds (SyncRows.applySteps:
     * the phone's own earlier value, or one from a reinstall's first pull). Negative values are not stored.
     */
    void set(LocalDate day, long steps) {
        if (day != null && steps >= 0) days.put(day, steps);
    }

    /** Removes a day (a tombstone made on the server); whether it was stored. */
    boolean remove(LocalDate day) {
        return days.remove(day) != null;
    }

    /** The stored value of a day, -1 when the day is not stored. */
    long get(LocalDate day) {
        Long n = days.get(day);
        return n == null ? -1 : n;
    }

    int size() {
        return days.size();
    }

    /** The mean per day of the seven days up to and with {@code day} that have steps (Steps.weekMean); -1 without any. */
    long weekMean(LocalDate day) {
        return Steps.weekMean(days, day);
    }

    /** The mean per day of all days that have steps (Steps.allMean); -1 without any. */
    long allMean() {
        return Steps.allMean(days);
    }

    /** How many days have steps - the days of {@link #allMean} (Steps.allDays). */
    int allDays() {
        return Steps.allDays(days);
    }

    /** All days, newest first - the list of the "Schritte" tab. */
    List<Day> newestFirst() {
        List<Day> out = new ArrayList<>();
        for (Map.Entry<LocalDate, Long> e : days.descendingMap().entrySet()) out.add(new Day(e.getKey(), e.getValue()));
        return out;
    }

    /** All days, oldest first - for the "Verlauf" card (Trends.steps). */
    List<Day> oldestFirst() {
        List<Day> out = new ArrayList<>();
        for (Map.Entry<LocalDate, Long> e : days.entrySet()) out.add(new Day(e.getKey(), e.getValue()));
        return out;
    }

    /**
     * The finished days to read from Health Connect now, newest first: the first read of a calendar day ({@code
     * lastFull}, the day of the last such read, is not {@code today}) goes {@link #BACKFILL_DAYS} back - it also
     * gives yesterday its final value -, every other read only the {@link #RECENT_DAYS} before today. Today itself
     * comes with the tile's read.
     */
    static List<LocalDate> toRead(LocalDate today, String lastFull) {
        int back = today.toString().equals(lastFull) ? RECENT_DAYS : BACKFILL_DAYS;
        List<LocalDate> out = new ArrayList<>();
        for (int i = 1; i <= back; i++) out.add(today.minusDays(i));
        return out;
    }

    /** Whether {@link #toRead} goes the long way back - then {@code today} becomes the new {@code lastFull}. */
    static boolean isFull(LocalDate today, String lastFull) {
        return !today.toString().equals(lastFull);
    }

    /** The calendar day an instant (epoch ms) falls in. */
    static LocalDate dayOf(long epochMs, ZoneId zone) {
        return java.time.Instant.ofEpochMilli(epochMs).atZone(zone).toLocalDate();
    }
}
