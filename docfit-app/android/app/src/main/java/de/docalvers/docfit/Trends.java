package de.docalvers.docfit;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * The data of the "Verlauf" tab (Doc, 26.11.2026: "ein Tab mit den Verlaufsdaten ... für die laufenden Werte" - next to
 * the fasting view): the chosen stretch of time (4 weeks, 3 months, 1 year, everything) and one series per value -
 * the blood pressure (systolic, diastolic), the pulse, the fasting blood glucose, the stopwatch times per exercise and
 * the repetitions per set of the counted exercises, per move (Doc, 26.11.2026), and the steps per day with the mean of
 * the seven days before (Doc, 30.11.2026); the scale values come from History.series. All series oldest first, as
 * HistoryChart draws them. Pure Java, tested in TrendsTest.
 */
final class Trends {
    static final String[] RANGE_WORDS = {"4 Wochen", "3 Monate", "1 Jahr", "Alles"};
    private static final long[] RANGE_DAYS = {28, 91, 365, 0};
    static final long DAY_MS = 86_400_000L;
    static final int SYS = 0, DIA = 1, PULSE = 2;

    private Trends() {
    }

    /** The first moment of a stretch (index into RANGE_WORDS); everything: Long.MIN_VALUE. */
    static long from(int range, long now) {
        int r = Math.max(0, Math.min(range, RANGE_DAYS.length - 1));
        return RANGE_DAYS[r] == 0 ? Long.MIN_VALUE : now - RANGE_DAYS[r] * DAY_MS;
    }

    /** The points from {@code from} on. */
    static List<History.Point> since(List<History.Point> oldestFirst, long from) {
        List<History.Point> out = new ArrayList<>();
        for (History.Point p : oldestFirst) if (p.time >= from) out.add(p);
        return out;
    }

    /** Systolic, diastolic or pulse (readings without a pulse are left out), oldest first. */
    static List<History.Point> pressure(List<Pressures.Reading> newestFirst, int which) {
        List<History.Point> out = new ArrayList<>();
        for (int i = newestFirst.size() - 1; i >= 0; i--) {
            Pressures.Reading r = newestFirst.get(i);
            if (which == PULSE && r.pulse <= 0) continue;
            out.add(new History.Point(r.time, which == SYS ? r.sys : which == DIA ? r.dia : r.pulse));
        }
        return out;
    }

    /** The fasting blood glucose in mg/dL, oldest first (other contexts are not comparable day to day). */
    static List<History.Point> fastingGlucose(List<Glucoses.Reading> newestFirst) {
        List<History.Point> out = new ArrayList<>();
        for (int i = newestFirst.size() - 1; i >= 0; i--) {
            Glucoses.Reading r = newestFirst.get(i);
            if (Glucoses.CONTEXTS[0].equals(r.context)) out.add(new History.Point(r.time, r.mgdl));
        }
        return out;
    }

    /** The stopwatch times of one exercise in seconds, oldest first (its counted sets are no times). */
    static List<History.Point> runs(List<Entries.Entry> newestFirst, String kind) {
        List<History.Point> out = new ArrayList<>();
        for (int i = newestFirst.size() - 1; i >= 0; i--) {
            Entries.Entry e = newestFirst.get(i);
            if (kind.equals(e.kind) && !e.isCounted()) out.add(new History.Point(e.start, e.duration / 1000.0));
        }
        return out;
    }

    /** The counted sets of one exercise made as {@code move} ("" = without a move), oldest first. */
    static List<Entries.Entry> sets(List<Entries.Entry> newestFirst, String kind, String move) {
        List<Entries.Entry> out = new ArrayList<>();
        for (int i = newestFirst.size() - 1; i >= 0; i--) {
            Entries.Entry e = newestFirst.get(i);
            if (e.isCounted() && kind.equals(e.kind) && e.move.equals(move)) out.add(e);
        }
        return out;
    }

    /**
     * The moves the sets of an exercise were made as - one card each: the exercise's own moves in their order first,
     * then any other (a name from before a rename, "" for sets without a move). Only moves with a set.
     */
    static List<String> setMoves(List<Entries.Entry> newestFirst, String kind) {
        List<String> seen = new ArrayList<>();
        for (int i = newestFirst.size() - 1; i >= 0; i--) {
            Entries.Entry e = newestFirst.get(i);
            if (e.isCounted() && kind.equals(e.kind) && !seen.contains(e.move)) seen.add(e.move);
        }
        List<String> out = new ArrayList<>();
        for (String m : Entries.moves(kind)) if (seen.contains(m)) out.add(m);
        for (String m : seen) if (!out.contains(m)) out.add(m);
        return out;
    }

    /** The sets from {@code from} on. */
    static List<Entries.Entry> setsSince(List<Entries.Entry> oldestFirst, long from) {
        List<Entries.Entry> out = new ArrayList<>();
        for (Entries.Entry e : oldestFirst) if (e.start >= from) out.add(e);
        return out;
    }

    /**
     * The repetitions of sets as points, in their order - a set with a weight named as such for the readout
     * ("12 × 5 kg"); without one the readout writes the bare repetitions.
     */
    static List<History.Point> reps(List<Entries.Entry> sets) {
        List<History.Point> out = new ArrayList<>();
        for (Entries.Entry e : sets) out.add(new History.Point(e.start, e.reps, e.kg > 0 ? Entries.setText(e) : null));
        return out;
    }

    /**
     * The steps per day as points, oldest first (Doc, 30.11.2026: the step counter "mit in die Statistik"): each day
     * at its local midnight, so the chart's dates are the days. {@code today} >= 0 replaces today's stored value - the
     * number the tile and the tab show (Health Connect's sum plus the step sensors); a day not stored gets no point.
     */
    static List<History.Point> steps(List<StepDays.Day> oldestFirst, java.time.LocalDate todayDate, long today,
                                     java.time.ZoneId zone) {
        List<History.Point> out = new ArrayList<>();
        boolean hadToday = false;
        for (StepDays.Day d : oldestFirst) {
            long n = d.steps;
            if (d.date.equals(todayDate)) {
                hadToday = true;
                if (today >= 0) n = Math.max(n, today);
            }
            out.add(new History.Point(d.date.atStartOfDay(zone).toInstant().toEpochMilli(), n));
        }
        if (!hadToday && today >= 0) {
            out.add(new History.Point(todayDate.atStartOfDay(zone).toInstant().toEpochMilli(), today));
        }
        return out;
    }

    /** The moving average's name in the legend under the steps chart, and in the readout of a picked day. */
    static final String STEP_MEAN_LEGEND = "Ø 7 Tage (gleitend)", STEP_MEAN_WORD = "Ø 7 Tage";

    /**
     * The 7-day moving average of the steps (Doc, 25.12.2026: "in der Grafik einen 7 Tage Moving Average", "7 Tage
     * gleitend"), oldest first: at each day with steps the mean of the seven days up to and with it (Steps.weekMean -
     * a day without steps in the window is left out instead of counting as 0, so it does not pull the mean down).
     * It starts on the seventh day from the first day with steps, so every point stands for a whole week - before
     * that a mean of one, two, three days would jump like the daily values. A day without steps gets no point, so
     * the line stops there as the daily line does; today gets one as it stands so far (not stored yet: from the days
     * before).
     */
    static List<History.Point> stepMeans(List<StepDays.Day> oldestFirst, java.time.LocalDate todayDate,
                                         java.time.ZoneId zone) {
        java.util.Map<java.time.LocalDate, Long> by = new java.util.HashMap<>();
        java.time.LocalDate first = null;
        for (StepDays.Day d : oldestFirst) {
            by.put(d.date, d.steps);
            if (d.steps > 0 && (first == null || d.date.isBefore(first))) first = d.date;
        }
        List<History.Point> out = new ArrayList<>();
        if (first == null) return out;
        java.time.LocalDate start = first.plusDays(Steps.WEEK_DAYS - 1);
        List<java.time.LocalDate> dates = new ArrayList<>();
        for (StepDays.Day d : oldestFirst) dates.add(d.date);
        if (!by.containsKey(todayDate)) dates.add(todayDate);
        for (java.time.LocalDate day : dates) {
            Long s = by.get(day);
            if (day.isBefore(start) || ((s == null || s <= 0) && !day.equals(todayDate))) continue;
            long mean = Steps.weekMean(by, day);
            if (mean >= 0) out.add(new History.Point(day.atStartOfDay(zone).toInstant().toEpochMilli(), mean));
        }
        return out;
    }

    /** The goal line of the steps card: "Ziel 8.000". */
    static List<History.Goal> stepGoal() {
        List<History.Goal> out = new ArrayList<>();
        out.add(new History.Goal(Steps.GOAL, "Ziel " + Steps.number(Steps.GOAL)));
        return out;
    }

    /** The newest value as shown in a card's head ("80,0 kg"); "–" without any. */
    static String latest(List<History.Point> oldestFirst, int decimals, String unit) {
        if (oldestFirst.isEmpty()) return "–";
        double v = oldestFirst.get(oldestFirst.size() - 1).value;
        String n = String.format(Locale.GERMANY, "%." + decimals + "f", v);
        return unit.isEmpty() ? n : n + " " + unit;
    }

    /** Seconds as the stopwatch shows them ("1:34"). */
    static String clock(double seconds) {
        long s = Math.round(seconds);
        return (s / 60) + ":" + String.format(Locale.ROOT, "%02d", s % 60);
    }
}
