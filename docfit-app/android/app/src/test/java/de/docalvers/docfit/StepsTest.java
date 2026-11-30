package de.docalvers.docfit;

import static org.junit.Assert.assertEquals;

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
}
