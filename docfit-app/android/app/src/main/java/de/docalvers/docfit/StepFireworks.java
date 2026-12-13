package de.docalvers.docfit;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;

/**
 * When the small fireworks go off (Doc, 01.12.2026: "Bei 10.000 soll es dann noch kleine Mini-Feuerwerke geben"):
 * - when today's live number climbs over the mark while the steps are on screen - the "Schritte" tab or the step tile
 *   on the stopwatch tab, wherever it is seen;
 * - once a day when the "Schritte" tab opens (or DocFit comes to the front on it) with the mark already reached -
 *   right away when today's number is known, else as soon as Health Connect's answer brings it.
 * At most once a day: after it went off, not again until the next day (from local midnight on). A crossing while
 * nothing of the steps is on screen (another tab) is not used up - the tab shows it when it opens.
 *
 * The number before must be of the same day: yesterday's last number and today's first are no crossing. Plain Java
 * (StepFireworksTest); MainActivity keeps the day of the last fireworks in its prefs (KEY) - a date, no steps.
 * The mark is a parameter (Steps.FIREWORKS) - another mark with its own celebration, e.g. at the goal, can use it too.
 */
final class StepFireworks {
    static final String KEY = "fireworksDay";
    /** where they go off: nowhere, over the big number of the "Schritte" tab, over the step tile */
    static final int NONE = 0, TAB = 1, TILE = 2;

    private final long mark;
    private LocalDate seenDay;      // the day of the last number shown, and that number (-1 = none yet)
    private long seen = -1;
    private LocalDate doneDay;      // the day the fireworks went off last
    private LocalDate openDay;      // the "Schritte" tab opened on this day, today's number not yet known

    /** {@code stored}: the day of the last fireworks as kept by {@link #stored()} (null or garbage = never). */
    StepFireworks(long mark, String stored) {
        this.mark = mark;
        this.doneDay = parse(stored);
    }

    /** The day of the last fireworks, for the prefs ("2026-12-01"); null = never. */
    String stored() {
        return doneDay == null ? null : doneDay.toString();
    }

    /**
     * A number shown for {@code day} (the tile and the tab: LiveSteps, never backwards within a day), with
     * {@code onScreen} what of the steps is on screen right now (TAB, TILE or NONE). Returns where the fireworks go
     * off now, NONE mostly.
     */
    int shown(long n, LocalDate day, int onScreen) {
        if (day == null || n < 0) return NONE;
        boolean crossed = day.equals(seenDay) && seen >= 0 && seen < mark && n >= mark;
        boolean awaited = day.equals(openDay) && onScreen == TAB && n >= mark;
        seenDay = day;
        seen = n;
        if (day.equals(doneDay)) return NONE;
        if (awaited) return fire(day, TAB);
        if (crossed && onScreen != NONE) return fire(day, onScreen);
        return NONE;
    }

    /**
     * The "Schritte" tab came on screen on {@code day}: TAB when today's number is known and the mark reached (and
     * not yet celebrated today); else NONE - and the next number of today shown on the tab decides.
     */
    int opened(LocalDate day) {
        if (day == null) return NONE;
        openDay = day;
        if (day.equals(doneDay)) return NONE;
        if (day.equals(seenDay) && seen >= mark) return fire(day, TAB);
        return NONE;
    }

    /** Whether they went off on {@code day} already. */
    boolean doneOn(LocalDate day) {
        return day != null && day.equals(doneDay);
    }

    private int fire(LocalDate day, int where) {
        doneDay = day;
        openDay = null;
        return where;
    }

    private static LocalDate parse(String s) {
        if (s == null || s.isEmpty()) return null;
        try {
            return LocalDate.parse(s);
        } catch (DateTimeParseException e) {
            return null;
        }
    }
}
