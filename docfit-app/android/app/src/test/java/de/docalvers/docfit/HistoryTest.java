package de.docalvers.docfit;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.Arrays;
import java.util.List;

/**
 * The course in the detail sheets (History): points oldest first, weigh-ins without the value left out, the waist's
 * goal lines from the profile, the y axis. Made-up data of the test man (180 cm, born 1990, male) - nobody real.
 */
public class HistoryTest {
    private static final long DAY = 86_400_000L, T = 1_795_000_000_000L;
    private static final Profile MAN = new Profile(180, 1990, Profile.MALE);
    private static final Profile WOMAN = new Profile(165, 1990, Profile.FEMALE);

    // newest first, as Weighings keeps them: three days, the waist only on two, a weight-only day in between
    private static final List<Weighings.Weighing> ROWS = Arrays.asList(
            new Weighings.Weighing(T + 2 * DAY, 8420, 520, 960, 1000),
            new Weighings.Weighing(T + DAY, 8460, 0),
            new Weighings.Weighing(T, 8500, 512, 985, 0));

    @Test
    public void seriesIsOldestFirstAndSkipsMissingValues() {
        List<History.Point> w = History.series(ROWS, TileInfo.Key.WEIGHT, MAN);
        assertEquals(3, w.size());
        assertEquals(T, w.get(0).time);
        assertEquals(85.0, w.get(0).value, 1e-9);
        assertEquals(84.2, w.get(2).value, 1e-9);
        List<History.Point> waist = History.series(ROWS, TileInfo.Key.WAIST, MAN);
        assertEquals(2, waist.size());                        // the weight-only day has no waist
        assertEquals(98.5, waist.get(0).value, 1e-9);
        assertEquals(96.0, waist.get(1).value, 1e-9);
        assertEquals(2, History.series(ROWS, TileInfo.Key.FAT, MAN).size());    // no resistance on day 2
        assertEquals(1, History.series(ROWS, TileInfo.Key.WHR, MAN).size());    // the hip only on the newest
        assertEquals(1.0 * 960 / 1000, History.series(ROWS, TileInfo.Key.WHR, MAN).get(0).value, 1e-9);
        assertEquals(0.53, History.series(ROWS, TileInfo.Key.WHTR, MAN).get(1).value, 1e-9);   // 96 / 180, cut
        assertEquals(0, History.series(ROWS, TileInfo.Key.FAT, new Profile(0, 0, Profile.UNSET)).size());
    }

    @Test
    public void waistGoalsComeFromTheProfile() {
        List<History.Goal> g = History.goals(TileInfo.Key.WAIST, MAN);
        assertEquals(3, g.size());
        assertEquals("> 102 WHO rot", g.get(0).label);
        assertEquals("< 94 WHO grün", g.get(1).label);
        assertEquals("< 90 Bauch/Größe 0,5", g.get(2).label);   // half of 180 cm
        assertEquals(90, g.get(2).value, 1e-9);
        List<History.Goal> w = History.goals(TileInfo.Key.WAIST, WOMAN);
        assertEquals("> 88 WHO rot", w.get(0).label);
        assertEquals("< 80 WHO grün", w.get(1).label);
        assertEquals("< 83 Bauch/Größe 0,5", w.get(2).label);   // 82.5 rounds to 83
        assertEquals(0, History.goals(TileInfo.Key.FAT, MAN).size());
        assertEquals(2, History.goals(TileInfo.Key.WAIST, new Profile(0, 1990, Profile.MALE)).size());   // no height
    }

    @Test
    public void scalesForTheSheets() {
        Weighings.Weighing newest = ROWS.get(0);
        assertEquals(Ranges.Zone.BORDER, History.scale(newest, TileInfo.Key.WAIST, MAN).zone());   // 96 cm: 94-102
        assertEquals("erhöht", History.scale(newest, TileInfo.Key.WAIST, MAN).word());
        assertNull(History.scale(newest, TileInfo.Key.HIP, MAN));                  // no threshold of its own
        assertEquals(Ranges.Zone.BORDER, History.scale(newest, TileInfo.Key.WEIGHT, MAN).zone());  // BMI 26
        assertEquals("Übergewicht", History.scale(newest, TileInfo.Key.WEIGHT, MAN).word());
        assertEquals(2, History.decimals(TileInfo.Key.WHTR));
        assertEquals("cm", History.unit(TileInfo.Key.WAIST));
        assertEquals("", History.unit(TileInfo.Key.BMI));
    }

    @Test
    public void yAxisHoldsPointsAndGoals() {
        List<History.Point> waist = History.series(ROWS, TileInfo.Key.WAIST, MAN);
        double[] y = History.yRange(waist, History.goals(TileInfo.Key.WAIST, MAN), History.minSpan(1));
        assertTrue(y[0] < 90 && y[1] > 102);                 // the 0.5 line and WHO red both in sight
        double[] one = History.yRange(History.series(ROWS, TileInfo.Key.WHR, MAN), History.goals(TileInfo.Key.WHR, MAN),
                History.minSpan(2));
        assertTrue(one[1] - one[0] >= 0.05);                 // a single point still gets an axis
        assertTrue(one[0] < 0.96 && one[1] > 0.96);
    }

    // ---- the charts' dates, readout and summary (Doc, 02.12.2026: hover and "ein paar mehr Daten unten") ----------

    private static final java.time.ZoneId BERLIN = java.time.ZoneId.of("Europe/Berlin");
    /** Wed 02.12.2026 06:30 in Berlin */
    private static final long NEWEST = java.time.ZonedDateTime.of(2026, 12, 2, 6, 30, 0, 0, BERLIN).toInstant().toEpochMilli();

    private static List<String> texts(List<History.Tick> ticks) {
        List<String> out = new java.util.ArrayList<>();
        for (History.Tick t : ticks) out.add(t.text);
        return out;
    }

    @Test
    public void ticksCountBackFromTheNewestPointAndNeverTouch() {
        // two weeks on 300 px: 21 px a day - a label of 30 px and 12 px room want 42 px, so every second day
        long from = NEWEST - 13 * DAY;
        List<History.Tick> t = History.ticks(from, NEWEST, 300.0 / 13, 30, 26, 12, BERLIN);
        assertEquals(Arrays.asList("20.11.", "22.11.", "24.11.", "26.11.", "28.11.", "30.11.", "02.12."), texts(t));
        assertEquals(NEWEST, t.get(t.size() - 1).time);                  // the newest point has its date under it
        for (int i = 1; i < t.size(); i++) assertTrue((t.get(i).time - t.get(i - 1).time) / (double) DAY * 300 / 13 >= 42 - 1e-9);
        // a narrower plot: every third day
        assertEquals(Arrays.asList("20.11.", "23.11.", "26.11.", "29.11.", "02.12."),
                texts(History.ticks(from, NEWEST, 230.0 / 13, 30, 26, 12, BERLIN)));
        // three days, wide: every day
        assertEquals(Arrays.asList("29.11.", "30.11.", "01.12.", "02.12."),
                texts(History.ticks(NEWEST - 3 * DAY, NEWEST, 100, 30, 26, 12, BERLIN)));
        // a single moment: its date alone
        assertEquals(Arrays.asList("02.12."), texts(History.ticks(NEWEST, NEWEST, 0, 30, 26, 12, BERLIN)));
    }

    @Test
    public void ticksOfLongStretchesAreMonthsWithTheYearForJanuary() {
        // a year on 300 px: 0.82 px a day - two months (46 px) are too tight for "Mär 2027" (40) + 12, three fit
        List<History.Tick> t = History.ticks(NEWEST - 365 * DAY, NEWEST, 300.0 / 365, 30, 40, 12, BERLIN);
        assertEquals(Arrays.asList("Jan 2026", "Apr", "Jul", "Okt"), texts(t));
        // wider: every second month, the first one with its year
        assertEquals(Arrays.asList("Jan 2026", "Mär", "Mai", "Jul", "Sep", "Nov"),
                texts(History.ticks(NEWEST - 365 * DAY, NEWEST, 500.0 / 365, 30, 40, 12, BERLIN)));
        assertEquals(Arrays.asList("Mär 2026", "Mai", "Jul", "Sep", "Nov"),
                texts(History.ticks(NEWEST - 330 * DAY, NEWEST + 5 * DAY, 500.0 / 335, 30, 40, 12, BERLIN)));
        // years on end: the years alone
        assertEquals(Arrays.asList("2024", "2025", "2026"),
                texts(History.ticks(NEWEST - 1100 * DAY, NEWEST, 300.0 / 1100, 30, 40, 12, BERLIN)));
        java.time.ZonedDateTime jan = java.time.Instant.ofEpochMilli(t.get(0).time).atZone(BERLIN);
        assertEquals(1, jan.getDayOfMonth());
        assertEquals(0, jan.getHour());
        // three months on 300 px: 3.3 px a day - every 14 days
        assertEquals(7, History.ticks(NEWEST - 91 * DAY, NEWEST, 300.0 / 91, 30, 26, 12, BERLIN).size());
    }

    @Test
    public void readoutDaySummaryAndSignedChanges() {
        assertEquals("Mi 02.12.", History.tipDay(NEWEST, NEWEST, false, BERLIN));
        assertEquals("Mi 02.12. · 06:30", History.tipDay(NEWEST, NEWEST, true, BERLIN));
        assertEquals("Di 02.12.2025", History.tipDay(NEWEST - 365 * DAY, NEWEST, false, BERLIN));
        assertTrue(History.sameDay(NEWEST, NEWEST + 10 * 3_600_000L, BERLIN));
        assertTrue(!History.sameDay(NEWEST, NEWEST + 18 * 3_600_000L, BERLIN));

        History.Summary s = History.summary(Arrays.asList(new History.Point(T, 80.4), new History.Point(T + DAY, 79.6),
                new History.Point(T + 2 * DAY, 80.1)));
        assertEquals(79.6, s.min, 1e-9);
        assertEquals(80.4, s.max, 1e-9);
        assertEquals(80.0333333333, s.mean, 1e-9);
        assertEquals(-0.3, s.change, 1e-9);
        assertNull(History.summary(new java.util.ArrayList<>()));

        History.Format one = v -> String.format(java.util.Locale.GERMANY, "%.1f", v);
        assertEquals("\u22120,3", History.signed(-0.3, one));
        assertEquals("+1,2", History.signed(1.2, one));
        assertEquals("±0,0", History.signed(0.04, one));
        assertEquals("±0,0", History.signed(-0.04, one));
        assertEquals("+0:12", History.signed(12, Trends::clock));
    }
    @Test
    public void fitnessIsTheCardsScoreForEveryPastWeighIn() {
        // the same function as the FITNESS card and the weigh-in rows, weigh-in by weigh-in, oldest first
        List<History.Point> f = History.fitness(ROWS, MAN);
        assertEquals(2, f.size());                            // the weight-only day has no body fat, so no score
        assertEquals(T, f.get(0).time);
        assertEquals(T + 2 * DAY, f.get(1).time);
        assertEquals(FitnessScore.of(ROWS.get(2), MAN).score, f.get(0).value, 1e-9);
        assertEquals(FitnessScore.of(ROWS.get(0), MAN).score, f.get(1).value, 1e-9);
        for (History.Point p : f) {
            assertTrue(p.value >= 1 && p.value <= 10);
            assertEquals(FitnessScore.label((int) p.value), p.label);   // the readout says "8 fit", like the card
        }
        // without a complete profile there is no score, so no course either
        assertEquals(0, History.fitness(ROWS, new Profile(0, 0, Profile.UNSET)).size());
        assertEquals(0, History.fitness(java.util.Collections.emptyList(), MAN).size());
    }

    @Test
    public void fitnessUsesTheAgeInTheYearOfEachWeighIn() {
        // born 1980: 39 in 2019 (Gallagher 20-39), 40 in 2020 (40-59) - the same body fat can score differently
        Profile p = new Profile(180, 1980, Profile.MALE);
        java.util.Calendar c = java.util.Calendar.getInstance();
        c.set(2019, java.util.Calendar.JUNE, 1, 8, 0, 0);
        Weighings.Weighing w2019 = new Weighings.Weighing(c.getTimeInMillis(), 8000, 500);
        c.set(2020, java.util.Calendar.JUNE, 1, 8, 0, 0);
        Weighings.Weighing w2020 = new Weighings.Weighing(c.getTimeInMillis(), 8000, 500);
        List<History.Point> f = History.fitness(Arrays.asList(w2020, w2019), p);
        assertEquals(FitnessScore.of(w2019, p).score, f.get(0).value, 1e-9);
        assertEquals(FitnessScore.of(w2020, p).score, f.get(1).value, 1e-9);
    }

    @Test
    public void pointsCarryTheNameOfTheirScale() {
        List<Weighings.Weighing> rows = Arrays.asList(
                new Weighings.Weighing(T + DAY, 8460, 520, 0, 0, "AA:BB:CC:DD:EE:01"),
                new Weighings.Weighing(T, 8500, 512));   // before 17.12.2026: no scale
        History.ScaleName names = w -> w.hasScale() ? "Altea" : "";
        List<History.Point> pts = History.series(rows, TileInfo.Key.WEIGHT, MAN, names);
        assertNull(pts.get(0).where);
        assertEquals("Altea", pts.get(1).where);
        assertNull(History.series(rows, TileInfo.Key.WEIGHT, MAN).get(1).where);   // no names asked: none
        List<History.Point> fit = History.fitness(rows, MAN, names);
        assertEquals(2, fit.size());
        assertNull(fit.get(0).where);
        assertEquals("Altea", fit.get(1).where);
        java.time.ZoneId z = java.time.ZoneId.of("Europe/Berlin");
        String day = History.tipDay(pts.get(1).time, T, false, z);
        assertEquals(day + " · Altea", History.tipHead(pts.get(1), T, false, z));
        assertEquals(History.tipDay(pts.get(0).time, T, false, z), History.tipHead(pts.get(0), T, false, z));
    }

    private static long at(int month, int day, int hour) {
        return java.time.ZonedDateTime.of(2026, month, day, hour, 0, 0, 0, BERLIN).toInstant().toEpochMilli();
    }

    @Test
    public void noLineAcrossADayWithoutAMeasurement() {
        assertTrue(History.joined(at(12, 24, 7), at(12, 24, 21), BERLIN));    // twice on one day
        assertTrue(History.joined(at(12, 23, 1), at(12, 24, 23), BERLIN));    // two days in a row, 46 hours
        assertFalse(History.joined(at(12, 22, 23), at(12, 24, 1), BERLIN));   // the 23rd is missing, only 26 hours
        assertTrue(History.joined(at(10, 25, 0), at(10, 26, 0), BERLIN));     // the change to winter time
    }

    @Test
    public void theSmoothLineNeverSwingsBeyondItsPoints() {
        // two points: the straight line between them
        double[] m = History.tangents(new double[]{0, 2}, new double[]{1, 5});
        assertEquals(2, m[0], 1e-12);
        assertEquals(2, m[1], 1e-12);
        // rising all the way: every slope rising too, at most twice the gentler stretch beside it
        double[] x = {0, 1, 2, 3, 4}, up = {0, 1, 3, 4, 8};
        m = History.tangents(x, up);
        assertEquals(1, m[0], 1e-12);    // the end: the slope of its stretch
        assertEquals(1.5, m[1], 1e-12);  // stretches 1 and 2: their mean 1.5, under 2 x 1
        assertEquals(1.5, m[2], 1e-12);  // 2 and 1
        assertEquals(2, m[3], 1e-12);    // 1 and 4: the mean 2.5 is more than 2 x 1 - held at 2
        assertEquals(4, m[4], 1e-12);
        for (double v : m) assertTrue(v >= 0);
        // a highest point and a flat stretch: slope 0 there, so the curve does not rise above or dip below
        m = History.tangents(new double[]{0, 1, 2, 3, 4}, new double[]{0, 4, 1, 1, 3});
        assertEquals(0, m[1], 0);   // the top
        assertEquals(0, m[2], 0);   // into the flat
        assertEquals(0, m[3], 0);   // out of the flat
        // uneven spacing (a day missing): the stretches weighed by their lengths, (2 x 1 + 0.5 x 2) / 3 = 1
        m = History.tangents(new double[]{0, 2, 3}, new double[]{0, 4, 4.5});
        assertEquals(0.5 * 2, m[1], 1e-12);   // 2 x min(2, 0.5, 1/2 x 1) = 1
        // the same curve on drawn coordinates: scaling both axes keeps the shape (slopes scale by ky / kx)
        double[] big = History.tangents(new double[]{0, 10, 20, 30, 40}, new double[]{0, -3, -9, -12, -24});
        double[] small = History.tangents(x, up);
        for (int i = 0; i < 5; i++) assertEquals(small[i] * -3 / 10, big[i], 1e-12);
        // one point or none: nothing to bend
        assertEquals(1, History.tangents(new double[]{5}, new double[]{5}).length);
        assertEquals(0, History.tangents(new double[0], new double[0]).length);
    }
}
