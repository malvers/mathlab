package de.docalvers.docfit;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.List;

/**
 * The steps per calendar day (StepDays, Steps.day): local midnight to midnight also over the clock changes, today
 * replaced by every read, a finished day never wiped by an unknown 0, storing and loading, and which days to read.
 * All numbers made up - nobody's real steps.
 */
public class StepDaysTest {
    private static final ZoneId BERLIN = ZoneId.of("Europe/Berlin");
    private static final LocalDate TODAY = LocalDate.of(2026, 11, 30);

    private static Instant at(int y, int m, int d, int h, int min) {
        return ZonedDateTime.of(y, m, d, h, min, 0, 0, BERLIN).toInstant();
    }

    @Test
    public void aServerValueIsSetAsItIsAndATombstoneRemovesTheDay() {
        StepDays d = StepDays.parse("{\"2026-11-28\":6400}");
        d.set(LocalDate.of(2026, 11, 27), 0);                 // put() would keep a finished day's 0 out, set() not
        assertEquals(0, d.get(LocalDate.of(2026, 11, 27)));
        d.set(LocalDate.of(2026, 11, 28), 6100);              // lower than before: the server's value wins
        assertEquals(6100, d.get(LocalDate.of(2026, 11, 28)));
        d.set(LocalDate.of(2026, 11, 26), -5);                // never a negative count
        assertEquals(-1, d.get(LocalDate.of(2026, 11, 26)));
        assertTrue(d.remove(LocalDate.of(2026, 11, 28)));
        assertFalse(d.remove(LocalDate.of(2026, 11, 28)));
        assertEquals("{\"2026-11-27\":0}", d.format());
    }

    @Test
    public void aDayRunsFromLocalMidnightToLocalMidnight() {
        Instant[] d = Steps.day(TODAY, BERLIN);
        assertEquals(at(2026, 11, 30, 0, 0), d[0]);
        assertEquals(at(2026, 12, 1, 0, 0), d[1]);
        assertEquals(Duration.ofHours(24), Duration.between(d[0], d[1]));
    }

    @Test
    public void theDaysOfTheClockChangesHave23And25Hours() {
        // summer time begins 29.03.2026 (02:00 -> 03:00), ends 25.10.2026 (03:00 -> 02:00)
        Instant[] spring = Steps.day(LocalDate.of(2026, 3, 29), BERLIN);
        assertEquals(Duration.ofHours(23), Duration.between(spring[0], spring[1]));
        Instant[] autumn = Steps.day(LocalDate.of(2026, 10, 25), BERLIN);
        assertEquals(Duration.ofHours(25), Duration.between(autumn[0], autumn[1]));
        // the days fit seamlessly: one day's end is the next day's start
        assertEquals(autumn[1], Steps.day(LocalDate.of(2026, 10, 26), BERLIN)[0]);
        assertEquals(Steps.day(LocalDate.of(2026, 3, 28), BERLIN)[1], spring[0]);
    }

    @Test
    public void anInstantBelongsToItsLocalDay() {
        assertEquals(TODAY, StepDays.dayOf(at(2026, 11, 30, 0, 1).toEpochMilli(), BERLIN));
        assertEquals(TODAY.minusDays(1), StepDays.dayOf(at(2026, 11, 29, 23, 59).toEpochMilli(), BERLIN));
        // the local day counts, not the UTC one: 00:30 in summer is 22:30 UTC of the day before
        assertEquals(LocalDate.of(2026, 7, 1), StepDays.dayOf(at(2026, 7, 1, 0, 30).toEpochMilli(), BERLIN));
    }

    @Test
    public void todayIsReplacedByEveryRead() {
        StepDays s = new StepDays();
        assertTrue(s.put(TODAY, 1200, TODAY));
        assertTrue(s.put(TODAY, 3456, TODAY));
        assertEquals(3456, s.get(TODAY));
        assertFalse(s.put(TODAY, 3456, TODAY));   // the same number again changes nothing
        // also a lower number (Health Connect may count a stretch a little differently) and 0 right after midnight
        assertTrue(s.put(TODAY, 3400, TODAY));
        assertEquals(3400, s.get(TODAY));
        StepDays fresh = new StepDays();
        assertTrue(fresh.put(TODAY, 0, TODAY));
        assertEquals(0, fresh.get(TODAY));
    }

    @Test
    public void aFinishedDayTakesTheNewestValueButNeverAnUnknownZero() {
        StepDays s = new StepDays();
        LocalDate yesterday = TODAY.minusDays(1);
        s.put(yesterday, 6100, yesterday);        // read late yesterday evening, still the running day then
        assertTrue(s.put(yesterday, 6420, TODAY)); // the next morning: the final value
        assertEquals(6420, s.get(yesterday));
        assertFalse(s.put(yesterday, 0, TODAY));   // beyond Health Connect's window it answers 0: keep the day
        assertEquals(6420, s.get(yesterday));
        // a day never stored and read as 0 is not stored (before the phone counted)
        assertFalse(s.put(TODAY.minusDays(20), 0, TODAY));
        assertEquals(-1, s.get(TODAY.minusDays(20)));
        // no future days, no negative steps
        assertFalse(s.put(TODAY.plusDays(1), 500, TODAY));
        assertFalse(s.put(yesterday, -5, TODAY));
        assertEquals(1, s.size());
    }

    @Test
    public void yesterdaysRunningValueBecomesFinalAfterMidnight() {
        // the read just before midnight stored the day as "today"; the first read after midnight is a new day
        StepDays s = new StepDays();
        s.put(TODAY, 7800, TODAY);
        LocalDate tomorrow = TODAY.plusDays(1);
        assertTrue(s.put(tomorrow, 40, tomorrow));
        assertTrue(s.put(TODAY, 7990, tomorrow));
        assertEquals(7990, s.get(TODAY));
        assertEquals(40, s.get(tomorrow));
    }

    @Test
    public void storedAndLoadedAgain() {
        StepDays s = new StepDays();
        s.put(TODAY.minusDays(2), 9001, TODAY);
        s.put(TODAY.minusDays(1), 4321, TODAY);
        s.put(TODAY, 123, TODAY);
        String text = s.format();
        assertTrue(text.contains("\"2026-11-28\":9001"));
        StepDays back = StepDays.parse(text);
        assertEquals(3, back.size());
        assertEquals(9001, back.get(TODAY.minusDays(2)));
        assertEquals(4321, back.get(TODAY.minusDays(1)));
        assertEquals(123, back.get(TODAY));
        List<StepDays.Day> newest = back.newestFirst();
        assertEquals(TODAY, newest.get(0).date);
        assertEquals(TODAY.minusDays(2), newest.get(2).date);
        assertEquals(TODAY.minusDays(2), back.oldestFirst().get(0).date);
    }

    @Test
    public void aBrokenEntryIsSkippedNotTheWholeList() {
        StepDays s = StepDays.parse("{\"2026-11-29\":5000,\"kaputt\":12,\"2026-11-30\":\"viele\",\"2026-11-28\":-3}");
        assertEquals(1, s.size());
        assertEquals(5000, s.get(LocalDate.of(2026, 11, 29)));
        assertEquals(0, StepDays.parse("nicht json").size());
        assertEquals(0, StepDays.parse(null).size());
        assertEquals(0, StepDays.parse("").size());
    }

    @Test
    public void onceADayThirtyDaysBackElseTheTwoBefore() {
        List<LocalDate> first = StepDays.toRead(TODAY, null);
        assertEquals(StepDays.BACKFILL_DAYS, first.size());
        assertEquals(TODAY.minusDays(1), first.get(0));
        assertEquals(TODAY.minusDays(30), first.get(29));
        assertTrue(StepDays.isFull(TODAY, null));
        assertTrue(StepDays.isFull(TODAY, "2026-11-29"));   // a new day: the long way back again
        List<LocalDate> later = StepDays.toRead(TODAY, "2026-11-30");
        assertEquals(StepDays.RECENT_DAYS, later.size());
        assertEquals(TODAY.minusDays(1), later.get(0));
        assertEquals(TODAY.minusDays(2), later.get(1));
        assertFalse(StepDays.isFull(TODAY, "2026-11-30"));
        assertFalse(later.contains(TODAY));   // today comes with the tile's read
    }
}
