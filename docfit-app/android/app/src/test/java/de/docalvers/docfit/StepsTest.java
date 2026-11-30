package de.docalvers.docfit;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.time.Duration;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class StepsTest {
    private static final ZoneId BERLIN = ZoneId.of("Europe/Berlin");

    private static Instant at(int y, int m, int d, int h, int min) {
        return ZonedDateTime.of(y, m, d, h, min, 0, 0, BERLIN).toInstant();
    }

    /** 30.11.2026 at h:min:sec, epoch ms - the live tests' clock (all numbers made up) */
    private static long t(int h, int min, int sec) {
        return ZonedDateTime.of(2026, 11, 30, h, min, sec, 0, BERLIN).toInstant().toEpochMilli();
    }

    /** the same on 1.12.2026, the day after */
    private static long next(int h, int min, int sec) {
        return ZonedDateTime.of(2026, 12, 1, h, min, sec, 0, BERLIN).toInstant().toEpochMilli();
    }

    @Test
    public void todayStartsAtLocalMidnight() {
        assertEquals(at(2026, 11, 30, 0, 0), Steps.midnight(at(2026, 11, 30, 5, 41), BERLIN));
        // just after midnight it is already the new day, just before still the old one
        assertEquals(at(2026, 11, 30, 0, 0), Steps.midnight(at(2026, 11, 30, 0, 1), BERLIN));
        assertEquals(at(2026, 11, 29, 0, 0), Steps.midnight(at(2026, 11, 29, 23, 59), BERLIN));
    }

    @Test
    public void theWeekIsSevenCalendarDaysAlsoOverAClockChange() {
        Instant now = at(2026, 11, 30, 18, 0);
        Instant from = Steps.daysBefore(now, BERLIN, Steps.WEEK_DAYS);
        assertEquals(at(2026, 11, 23, 0, 0), from);
        assertEquals(Duration.ofDays(7), Duration.between(from, Steps.midnight(now, BERLIN)));
        // the week over the change to winter time (25.10.2026) has one hour more, still seven days from midnight
        Instant afterChange = at(2026, 10, 28, 12, 0);
        assertEquals(at(2026, 10, 21, 0, 0), Steps.daysBefore(afterChange, BERLIN, 7));
        assertEquals(Duration.ofHours(7 * 24 + 1),
                Duration.between(Steps.daysBefore(afterChange, BERLIN, 7), Steps.midnight(afterChange, BERLIN)));
    }

    @Test
    public void stepLengthFromHeightAndSex() {
        // made-up profiles (Testmann 180 cm, a woman of 165 cm) - nobody's real height
        assertEquals(0.747, Steps.stepLength(new Profile(180, 1990, Profile.MALE)), 1e-9);      // 0.415 x 1.80 m
        assertEquals(0.68145, Steps.stepLength(new Profile(165, 1990, Profile.FEMALE)), 1e-9);  // 0.413 x 1.65 m
        assertEquals(0.414 * 1.80, Steps.stepLength(new Profile(180, 1990, Profile.UNSET)), 1e-9);  // no sex: the mean
    }

    @Test
    public void noHeightNoDistance() {
        assertEquals(0, Steps.stepLength(null), 0);
        assertEquals(0, Steps.stepLength(new Profile(0, 1990, Profile.MALE)), 0);    // not entered
        assertEquals(0, Steps.stepLength(new Profile(90, 1990, Profile.MALE)), 0);   // outside 100-250 cm
        assertEquals("", Steps.kmText(8000, 0));                                     // no guess, nothing shown
        assertEquals(0, Steps.km(8000, 0), 0);
    }

    @Test
    public void kilometresWithOneDecimalAndAGermanComma() {
        double step = Steps.stepLength(new Profile(180, 1990, Profile.MALE));
        assertEquals(7.47, Steps.km(10000, step), 1e-9);
        assertEquals("≈ 7,5 km", Steps.kmText(10000, step));
        assertEquals("≈ 0,0 km", Steps.kmText(0, step));
        assertEquals("≈ 0,1 km", Steps.kmText(100, step));     // 74.7 m
        assertEquals("≈ 12,3 km", Steps.kmText(16466, step));  // 12.300 km
        assertEquals(0, Steps.km(-5, step), 0);
    }

    @Test
    public void partOfTheGoalIsCutNotRounded() {
        assertEquals(0, Steps.ofGoal(0));
        assertEquals(50, Steps.ofGoal(4000));
        assertEquals(99, Steps.ofGoal(7990));   // not yet reached: never "100 %"
        assertEquals(100, Steps.ofGoal(8000));
        assertEquals(100, Steps.ofGoal(12345));
    }

    @Test
    public void meanPerDayIsRounded() {
        assertEquals(0, Steps.mean(0, 7));
        assertEquals(1000, Steps.mean(7000, 7));
        assertEquals(1429, Steps.mean(10000, 7));   // 1428.57
        assertEquals(0, Steps.mean(500, 0));
    }

    @Test
    public void numbersAreGroupedTheGermanWay() {
        assertEquals("0", Steps.number(0));
        assertEquals("812", Steps.number(812));
        assertEquals("8.000", Steps.number(8000));
        assertEquals("12.345", Steps.number(12345));
    }

    // ---------- LiveSteps: the tile counting along (Health Connect's sum + the step sensors) ----------

    @Test
    public void beforeHealthConnectAnswersThereIsNoNumber() {
        LiveSteps live = new LiveSteps(BERLIN);
        live.counter(t(11, 0, 0), 20000);
        assertEquals(-1, live.shown(t(11, 0, 1)));
        assertFalse(live.hasDay(t(11, 0, 1)));
    }

    @Test
    public void theSensorsStepsAddToHealthConnectsSum() {
        LiveSteps live = new LiveSteps(BERLIN);
        live.healthConnect(t(11, 1, 0), 5000, t(11, 0, 0));
        assertTrue(live.hasDay(t(11, 1, 0)));
        assertEquals(5000, live.shown(t(11, 1, 0)));          // no sample yet: Health Connect's sum alone
        live.counter(t(11, 1, 10), 20000);                    // the first sample: steps since the phone's start
        assertEquals(5000, live.shown(t(11, 1, 10)));
        live.counter(t(11, 1, 15), 20004);
        live.counter(t(11, 1, 20), 20010);
        assertEquals(5010, live.shown(t(11, 1, 20)));
    }

    @Test
    public void aNewAnswerOfHealthConnectSetsTheBaseWithoutCountingTwice() {
        LiveSteps live = new LiveSteps(BERLIN);
        live.healthConnect(t(11, 1, 0), 5000, t(11, 0, 0));
        live.counter(t(11, 1, 10), 20000);
        live.counter(t(11, 1, 59), 20060);
        live.counter(t(11, 2, 0), 20080);
        live.counter(t(11, 2, 30), 20100);
        assertEquals(5100, live.shown(t(11, 2, 30)));
        // Health Connect still behind (nothing new written): the same number, nothing lost
        live.healthConnect(t(11, 2, 35), 5000, t(11, 0, 0));
        assertEquals(5100, live.shown(t(11, 2, 35)));
        // Health Connect has the steps up to 11:02:00 now (80 of the 100): only the 20 after them come on top
        live.healthConnect(t(11, 2, 40), 5080, t(11, 2, 0));
        assertEquals(5100, live.shown(t(11, 2, 40)));
        live.counter(t(11, 2, 45), 20110);
        assertEquals(5110, live.shown(t(11, 2, 45)));
        // ... and all of them: the sensor adds nothing older than Health Connect's newest record
        live.healthConnect(t(11, 2, 50), 5110, t(11, 2, 45));
        assertEquals(5110, live.shown(t(11, 2, 50)));
        live.counter(t(11, 2, 55), 20115);
        assertEquals(5115, live.shown(t(11, 2, 55)));
    }

    @Test
    public void aStepBetweenTwoSamplesCountsAsAlreadyInHealthConnect() {
        LiveSteps live = new LiveSteps(BERLIN);
        live.healthConnect(t(11, 0, 0), 1000, t(10, 0, 0));
        live.counter(t(11, 0, 0), 300);
        live.counter(t(11, 0, 20), 310);
        assertEquals(1010, live.shown(t(11, 0, 20)));
        // the newest record ends at 11:00:10, between the samples: the 10 steps up to 11:00:20 count as in it
        live.healthConnect(t(11, 0, 25), 1005, t(11, 0, 10));
        assertEquals(1010, live.shown(t(11, 0, 25)));   // held from before, never 1015
        live.counter(t(11, 0, 30), 320);
        assertEquals(1015, live.shown(t(11, 0, 30)));   // 1005 + the 10 after 11:00:20
    }

    @Test
    public void theTileNeverCountsBackwardsWithinADay() {
        LiveSteps live = new LiveSteps(BERLIN);
        live.healthConnect(t(9, 0, 0), 3000, t(8, 59, 0));
        live.counter(t(9, 0, 5), 100);
        live.counter(t(9, 1, 0), 200);
        assertEquals(3100, live.shown(t(9, 1, 0)));
        // Health Connect counted the same stretch lower (another source first): the tile holds 3100 ...
        live.healthConnect(t(9, 1, 5), 3080, t(9, 1, 0));
        assertEquals(3100, live.shown(t(9, 1, 5)));
        live.counter(t(9, 1, 10), 210);
        assertEquals(3100, live.shown(t(9, 1, 10)));    // 3090 < 3100
        // ... until the steps counted pass it
        live.counter(t(9, 1, 20), 230);
        assertEquals(3110, live.shown(t(9, 1, 20)));
    }

    @Test
    public void theDetectorShowsEachStepUntilTheCounterHasIt() {
        LiveSteps live = new LiveSteps(BERLIN);
        live.healthConnect(t(12, 0, 0), 1000, t(11, 59, 0));
        live.counter(t(12, 0, 1), 500);
        live.step();
        live.step();
        live.step();
        assertEquals(1003, live.shown(t(12, 0, 3)));   // at once, before the counter's next sample
        live.counter(t(12, 0, 4), 503);                // the counter has the three: not counted twice
        assertEquals(1003, live.shown(t(12, 0, 4)));
        live.step();
        live.step();
        assertEquals(1005, live.shown(t(12, 0, 5)));
        live.counter(t(12, 0, 6), 504);                // the counter reports one of the two only: held at 1005
        assertEquals(1005, live.shown(t(12, 0, 6)));
        live.counter(t(12, 0, 8), 506);
        assertEquals(1006, live.shown(t(12, 0, 8)));
        for (int i = 0; i < 200; i++) live.step();     // a silent counter: at most MAX_PENDING on top
        assertEquals(1006 + LiveSteps.MAX_PENDING, live.shown(t(12, 0, 9)));
    }

    @Test
    public void pastMidnightTheNewDayStartsWithTheStepsAfterMidnight() {
        LiveSteps live = new LiveSteps(BERLIN);
        live.healthConnect(t(23, 58, 0), 7000, t(23, 57, 0));
        live.counter(t(23, 58, 0), 1000);
        live.counter(t(23, 59, 50), 1040);
        assertEquals(7040, live.shown(t(23, 59, 55)));
        live.counter(next(0, 0, 5), 1045);
        live.counter(next(0, 0, 40), 1070);
        // Health Connect not yet asked for the 1.12.: from 0, the steps after midnight - not 7070
        assertFalse(live.hasDay(next(0, 0, 45)));
        assertEquals(25, live.shown(next(0, 0, 45)));
        // its first answer for the new day sets the base, without the steps before midnight
        live.healthConnect(next(0, 1, 0), 20, next(0, 0, 30));
        assertTrue(live.hasDay(next(0, 1, 0)));
        assertEquals(25, live.shown(next(0, 1, 0)));
        live.counter(next(0, 1, 10), 1080);
        assertEquals(30, live.shown(next(0, 1, 10)));
        // a late answer for the day before is dropped
        live.healthConnect(t(23, 59, 59), 7100, t(23, 59, 0));
        assertEquals(30, live.shown(next(0, 1, 10)));
    }

    @Test
    public void healthConnectsRecordEndIsKeptWithinTheDay() {
        LiveSteps live = new LiveSteps(BERLIN);
        live.counter(t(7, 0, 0), 50);
        live.counter(t(7, 0, 30), 80);
        // no record today (until before midnight): the sum is 0, the sensor's steps count from its first sample
        live.healthConnect(t(7, 0, 30), 0, t(0, 0, 0) - 3_600_000);
        assertEquals(30, live.shown(t(7, 0, 30)));
        // a record end after the moment of asking counts as that moment
        LiveSteps later = new LiveSteps(BERLIN);
        later.counter(t(7, 0, 0), 50);
        later.healthConnect(t(7, 0, 10), 400, t(7, 5, 0));
        later.counter(t(7, 0, 20), 60);
        later.counter(t(7, 0, 40), 75);
        assertEquals(415, later.shown(t(7, 0, 40)));    // from the sample at 7:00:20, not from 7:05
    }

    @Test
    public void aCounterStartingAgainAfterARestartCountsOn() {
        LiveSteps live = new LiveSteps(BERLIN);
        live.healthConnect(t(10, 0, 0), 5000, t(9, 59, 0));
        live.counter(t(10, 0, 5), 30000);
        live.counter(t(10, 0, 30), 30010);
        live.counter(t(10, 1, 0), 3);       // the phone started again: the counter from 0
        live.counter(t(10, 1, 10), 8);
        assertEquals(5018, live.shown(t(10, 1, 10)));
        // sensors off (DocFit in the background), Health Connect has the steps meanwhile, the phone restarted:
        // the new samples start afresh - nothing negative, nothing twice
        live.sensorsOff();
        live.healthConnect(t(10, 5, 0), 5030, t(10, 4, 50));
        assertEquals(5030, live.shown(t(10, 5, 0)));
        live.counter(t(10, 5, 5), 5);
        live.counter(t(10, 5, 20), 15);
        assertEquals(5040, live.shown(t(10, 5, 20)));
    }

    @Test
    public void oldSamplesGoButTheCountStays() {
        LiveSteps live = new LiveSteps(BERLIN);
        live.healthConnect(t(8, 0, 0), 2000, t(7, 59, 0));
        long raw = 1000;
        for (long ms = t(8, 0, 1); ms <= t(10, 0, 0); ms += 1000) live.counter(ms, raw++);
        // two hours of samples, one an hour kept: the count from Health Connect's record end reaches back to the
        // oldest kept sample only (Health Connect's record is never that old in practice)
        long kept = LiveSteps.KEEP_MS / 1000;
        assertEquals(2000 + kept, live.shown(t(10, 0, 0)));
    }
}
