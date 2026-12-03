package de.docalvers.docfit;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.ArrayList;
import java.util.List;

/**
 * The "Verlauf" tab's data (Trends): the stretches of time, blood pressure and pulse as series (oldest first, readings
 * without a pulse left out of the pulse), only fasting glucose, the times of one exercise in seconds, and the newest
 * value as text. Made-up values - nobody's real ones.
 */
public class TrendsTest {
    private static final long T = 1_795_000_000_000L, DAY = Trends.DAY_MS;

    @Test
    public void stretchesOfTime() {
        assertEquals(T - 28 * DAY, Trends.from(0, T));
        assertEquals(T - 91 * DAY, Trends.from(1, T));
        assertEquals(T - 365 * DAY, Trends.from(2, T));
        assertEquals(Long.MIN_VALUE, Trends.from(3, T));
        List<History.Point> pts = new ArrayList<>();
        pts.add(new History.Point(T - 40 * DAY, 1));
        pts.add(new History.Point(T - 10 * DAY, 2));
        assertEquals(1, Trends.since(pts, Trends.from(0, T)).size());
        assertEquals(2, Trends.since(pts, Trends.from(3, T)).size());
    }

    @Test
    public void bloodPressureOldestFirst() {
        List<Pressures.Reading> newestFirst = new ArrayList<>();
        newestFirst.add(new Pressures.Reading(T, 125, 82, 0, Pressures.OMRON, ""));
        newestFirst.add(new Pressures.Reading(T - DAY, 131, 85, 64, Pressures.HAND, ""));
        List<History.Point> sys = Trends.pressure(newestFirst, Trends.SYS);
        assertEquals(131, sys.get(0).value, 0);
        assertEquals(125, sys.get(1).value, 0);
        assertEquals(82, Trends.pressure(newestFirst, Trends.DIA).get(1).value, 0);
        List<History.Point> pulse = Trends.pressure(newestFirst, Trends.PULSE);
        assertEquals(1, pulse.size());   // the reading without a pulse is left out
        assertEquals(64, pulse.get(0).value, 0);
    }

    @Test
    public void onlyFastingGlucose() {
        List<Glucoses.Reading> newestFirst = new ArrayList<>();
        newestFirst.add(new Glucoses.Reading(T, 140, "after_meal_2h", "hand", ""));
        newestFirst.add(new Glucoses.Reading(T - DAY, 92, "fasting", "hand", ""));
        List<History.Point> f = Trends.fastingGlucose(newestFirst);
        assertEquals(1, f.size());
        assertEquals(92, f.get(0).value, 0);
    }

    @Test
    public void timesOfOneExercise() {
        List<Entries.Entry> newestFirst = new ArrayList<>();
        newestFirst.add(new Entries.Entry(T, 94_661, "Planks"));
        newestFirst.add(new Entries.Entry(T - DAY, 57_857, "Two Balls"));
        newestFirst.add(new Entries.Entry(T - 2 * DAY, 78_901, "Planks"));
        List<History.Point> planks = Trends.runs(newestFirst, "Planks");
        assertEquals(2, planks.size());
        assertEquals(78.901, planks.get(0).value, 1e-9);
        assertEquals("1:35", Trends.clock(planks.get(1).value));
        assertEquals("0:58", Trends.clock(57.857));
    }

    @Test
    public void setsAreNoTimesAndCountPerMove() {
        List<Entries.Entry> newestFirst = new ArrayList<>();
        newestFirst.add(new Entries.Entry(T, 0, "Bells", 10, 4, "Lateral Raises"));
        newestFirst.add(new Entries.Entry(T - DAY, 0, "Bells", 12, 5, "Curls"));
        newestFirst.add(new Entries.Entry(T - 2 * DAY, 41_000, "Bells"));   // a time from before it counted
        newestFirst.add(new Entries.Entry(T - 3 * DAY, 0, "Bells", 9, 5, "Curls"));
        newestFirst.add(new Entries.Entry(T - 4 * DAY, 0, "Bells", 7, 3, "Rows"));   // a name from before a rename
        newestFirst.add(new Entries.Entry(T - 5 * DAY, 0, "Legs", 15, 0, ""));
        // the times only: the sets are no times
        assertEquals(1, Trends.runs(newestFirst, "Bells").size());
        assertEquals(41, Trends.runs(newestFirst, "Bells").get(0).value, 1e-9);
        assertTrue(Trends.runs(newestFirst, "Legs").isEmpty());
        // one card per move: its own moves in their order first, then others
        assertEquals(java.util.Arrays.asList("Curls", "Lateral Raises", "Rows"), Trends.setMoves(newestFirst, "Bells"));
        assertEquals(java.util.Arrays.asList(""), Trends.setMoves(newestFirst, "Legs"));
        assertTrue(Trends.setMoves(newestFirst, "Planks").isEmpty());
        List<Entries.Entry> curls = Trends.sets(newestFirst, "Bells", "Curls");
        assertEquals(2, curls.size());
        List<History.Point> reps = Trends.reps(curls);
        assertEquals(9, reps.get(0).value, 0);          // oldest first
        assertEquals(12, reps.get(1).value, 0);
        assertEquals(T - DAY, reps.get(1).time);
        assertEquals(1, Trends.setsSince(curls, T - 2 * DAY).size());
        assertEquals("12 × 5 kg", Entries.setText(curls.get(curls.size() - 1)));
    }

    private static final java.time.ZoneId BERLIN = java.time.ZoneId.of("Europe/Berlin");
    private static final java.time.LocalDate D = java.time.LocalDate.of(2026, 11, 30);

    /** made-up steps for the {@code n} days up to and with {@code last}, oldest first: 1000, 2000, ... */
    private static List<StepDays.Day> days(java.time.LocalDate last, int n) {
        List<StepDays.Day> out = new ArrayList<>();
        for (int i = n - 1; i >= 0; i--) out.add(new StepDays.Day(last.minusDays(i), (n - i) * 1000L));
        return out;
    }

    private static long midnight(java.time.LocalDate d) {
        return d.atStartOfDay(BERLIN).toInstant().toEpochMilli();
    }

    @Test
    public void stepsPerDayAtLocalMidnightWithTodayAsShown() {
        List<StepDays.Day> stored = days(D, 3);   // 28.11. 1000, 29.11. 2000, 30.11. 3000 (stored by the last read)
        List<History.Point> pts = Trends.steps(stored, D, 3456, BERLIN);
        assertEquals(3, pts.size());
        assertEquals(midnight(D.minusDays(2)), pts.get(0).time);
        assertEquals(1000, pts.get(0).value, 0);
        assertEquals(3456, pts.get(2).value, 0);   // today as the tile shows it, with the step sensors
        // the tile not yet known (-1): the stored value; never lower than stored
        assertEquals(3000, Trends.steps(stored, D, -1, BERLIN).get(2).value, 0);
        assertEquals(3000, Trends.steps(stored, D, 2500, BERLIN).get(2).value, 0);
        // today not stored yet but shown: a point of its own at the end
        List<History.Point> noToday = Trends.steps(days(D.minusDays(1), 2), D, 800, BERLIN);
        assertEquals(3, noToday.size());
        assertEquals(midnight(D), noToday.get(2).time);
        assertEquals(800, noToday.get(2).value, 0);
        // a day over the change to winter time keeps its own date (midnight, not 24 h steps)
        java.time.LocalDate change = java.time.LocalDate.of(2026, 10, 26);
        List<History.Point> autumn = Trends.steps(days(change, 2), change, -1, BERLIN);
        assertEquals(25 * 3_600_000L, autumn.get(1).time - autumn.get(0).time);
    }

    @Test
    public void meanOfTheSevenDaysUpToEachDayFromTheDaysWithSteps() {
        List<StepDays.Day> stored = days(D, 9);   // 22.11. 1000 ... 30.11. 9000
        List<History.Point> m = Trends.stepMeans(stored, D, BERLIN);
        // every day with steps has a point, itself in its mean (22.11.: 1000; 23.11.: 1500; ...)
        assertEquals(9, m.size());
        assertEquals(midnight(D.minusDays(8)), m.get(0).time);
        assertEquals(1000, m.get(0).value, 0);
        assertEquals(1500, m.get(1).value, 0);
        // 28.11.: 22.-28.11. = 1000..7000 -> 4000; 29.11.: 23.-29.11. -> 5000; 30.11. (today): 24.-30.11. = 3000..9000 -> 6000
        assertEquals(midnight(D.minusDays(2)), m.get(6).time);
        assertEquals(4000, m.get(6).value, 0);
        assertEquals(5000, m.get(7).value, 0);
        assertEquals(midnight(D), m.get(8).time);
        assertEquals(6000, m.get(8).value, 0);
        // today not stored yet: its mean from the six days before in the window, 24.-29.11. = 2000..7000 -> 4500
        List<History.Point> before = Trends.stepMeans(days(D.minusDays(1), 7), D, BERLIN);
        assertEquals(8, before.size());
        assertEquals(midnight(D), before.get(7).time);
        assertEquals(4500, before.get(7).value, 0);
        // a gap in the week: the mean of the other six days, not a 0 pulling it down
        List<StepDays.Day> gap = days(D, 9);
        gap.remove(4);   // 26.11. (5000) missing: 24.-30.11. without it = 3000+4000+6000+7000+8000+9000 = 37000 / 6
        List<History.Point> withGap = Trends.stepMeans(gap, D, BERLIN);
        assertEquals(midnight(D), withGap.get(withGap.size() - 1).time);
        assertEquals(6167, withGap.get(withGap.size() - 1).value, 0);
        // the same number as the tab's "Tagesdurchschnitt" (one place: Steps.weekMean)
        StepDays kept = new StepDays();
        for (StepDays.Day d : gap) kept.put(d.date, d.steps, D);
        assertEquals(kept.weekMean(D), withGap.get(withGap.size() - 1).value, 0);
        // rounded: 1001 + 2000 + ... + 7000 = 28001, / 7 = 4000.14 -> 4000
        List<StepDays.Day> odd = days(D, 7);
        odd.set(0, new StepDays.Day(odd.get(0).date, 1001));
        List<History.Point> oddMeans = Trends.stepMeans(odd, D, BERLIN);
        assertEquals(4000, oddMeans.get(oddMeans.size() - 1).value, 0);
    }

    @Test
    public void stepGoalLine() {
        List<History.Goal> g = Trends.stepGoal();
        assertEquals(1, g.size());
        assertEquals(Steps.GOAL, g.get(0).value, 0);
        assertEquals("Ziel 8.000", g.get(0).label);
        // the steps in a stretch of time like every other series
        List<History.Point> pts = Trends.steps(days(D, 40), D, -1, BERLIN);
        long now = D.atTime(12, 0).atZone(BERLIN).toInstant().toEpochMilli();
        // 4 weeks back from noon on 30.11. is noon on 02.11.: the midnights of 03.11. to 30.11., 28 days
        assertEquals(28, Trends.since(pts, Trends.from(0, now)).size());
    }

    @Test
    public void newestValueAsText() {
        List<History.Point> pts = new ArrayList<>();
        assertEquals("–", Trends.latest(pts, 1, "kg"));
        pts.add(new History.Point(T - DAY, 81.25));
        pts.add(new History.Point(T, 80.0));
        assertEquals("80,0 kg", Trends.latest(pts, 1, "kg"));
        assertTrue(Trends.latest(pts, 0, "").matches("\\d+"));
    }
}
