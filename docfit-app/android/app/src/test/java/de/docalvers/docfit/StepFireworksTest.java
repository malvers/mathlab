package de.docalvers.docfit;

import static de.docalvers.docfit.StepFireworks.NONE;
import static de.docalvers.docfit.StepFireworks.TAB;
import static de.docalvers.docfit.StepFireworks.TILE;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.time.LocalDate;

/**
 * When the small fireworks go off (StepFireworks): the live number climbing over 10.000 where the steps are on screen,
 * the "Schritte" tab opening with 10.000 reached, at most once a day, again from midnight on, and the day kept in the
 * prefs. All numbers made up - nobody's real steps.
 */
public class StepFireworksTest {
    private static final LocalDate DAY = LocalDate.of(2026, 12, 1), NEXT = DAY.plusDays(1);

    private static StepFireworks fresh() {
        return new StepFireworks(Steps.FIREWORKS, null);
    }

    @Test
    public void theMarkIsTenThousandAndTheGoalStaysEightThousand() {
        assertEquals(10_000, Steps.FIREWORKS);
        assertEquals(8000, Steps.GOAL);
        assertTrue(Steps.reached(8000));
        assertFalse(Steps.reached(7999));
    }

    @Test
    public void climbingOverTenThousandOnTheTabFiresThereOnce() {
        StepFireworks f = fresh();
        assertEquals(NONE, f.shown(9_990, DAY, TAB));
        assertEquals(TAB, f.shown(10_003, DAY, TAB));
        assertEquals(NONE, f.shown(10_050, DAY, TAB));   // counting on: not again
        assertEquals(NONE, f.shown(12_000, DAY, TAB));
        assertTrue(f.doneOn(DAY));
    }

    @Test
    public void climbingOverOnTheStopwatchTabFiresOverTheTile() {
        StepFireworks f = fresh();
        assertEquals(NONE, f.shown(9_999, DAY, TILE));
        assertEquals(TILE, f.shown(10_000, DAY, TILE));   // exactly 10.000 counts
        assertEquals(NONE, f.shown(10_001, DAY, TILE));
    }

    @Test
    public void belowTheMarkNothingHappens() {
        StepFireworks f = fresh();
        assertEquals(NONE, f.shown(8_500, DAY, TAB));
        assertEquals(NONE, f.shown(9_999, DAY, TAB));
        assertEquals(NONE, f.opened(DAY));
        assertFalse(f.doneOn(DAY));
    }

    @Test
    public void aCrossingOffScreenIsKeptForTheTab() {
        StepFireworks f = fresh();
        assertEquals(NONE, f.shown(9_900, DAY, TILE));
        assertEquals(NONE, f.shown(10_400, DAY, NONE));   // DocFit came back on the scale tab: nothing seen
        assertFalse(f.doneOn(DAY));
        assertEquals(NONE, f.shown(10_500, DAY, TILE));   // the tile now: it is no crossing any more
        assertEquals(TAB, f.opened(DAY));                 // the "Schritte" tab shows it
        assertEquals(NONE, f.opened(DAY));
    }

    @Test
    public void openingTheTabWithTenThousandReachedFiresOnceADay() {
        StepFireworks f = fresh();
        f.shown(11_000, DAY, TILE);   // first number of the day, already over: no crossing on the tile
        assertFalse(f.doneOn(DAY));
        assertEquals(TAB, f.opened(DAY));
        assertEquals(NONE, f.opened(DAY));               // tab left and opened again
        assertEquals(NONE, f.shown(11_200, DAY, TAB));
    }

    @Test
    public void afterTheLiveCrossingTheTabStaysQuietThatDay() {
        StepFireworks f = fresh();
        f.shown(9_950, DAY, TILE);
        assertEquals(TILE, f.shown(10_020, DAY, TILE));
        assertEquals(NONE, f.opened(DAY));
    }

    @Test
    public void openedBeforeTheNumberIsKnownWaitsForIt() {
        StepFireworks f = fresh();
        assertEquals(NONE, f.opened(DAY));                // a fresh start: Health Connect has not answered yet
        assertEquals(TAB, f.shown(10_700, DAY, TAB));     // its answer: over the mark - now
        assertEquals(NONE, f.shown(10_800, DAY, TAB));
    }

    @Test
    public void aFreshStartOnTheTabWellPastTheMarkFiresWithTheFirstAnswer() {
        // Doc's case of 01.12.2026: DocFit newly installed, opens on the "Schritte" tab, about 12.000 steps, never
        // celebrated - the number glitters (past the goal) and the fireworks go off with Health Connect's first answer
        assertTrue(Steps.reached(12_345));
        StepFireworks f = new StepFireworks(Steps.FIREWORKS, null);
        assertEquals(NONE, f.opened(DAY));                // onResume: no number yet
        assertEquals(TAB, f.shown(12_345, DAY, TAB));
        assertEquals("2026-12-01", f.stored());
        assertEquals(NONE, f.shown(12_350, DAY, TAB));
    }

    @Test
    public void anAnswerBeforeTheTabIsOnScreenFiresWithTheNext() {
        StepFireworks f = fresh();
        assertEquals(NONE, f.opened(DAY));
        assertEquals(NONE, f.shown(12_345, DAY, NONE));   // the tab not on screen at that moment
        assertFalse(f.doneOn(DAY));
        assertEquals(TAB, f.shown(12_346, DAY, TAB));     // the next number on the tab
    }

    @Test
    public void yesterdaysNumberIsNotTodays() {
        StepFireworks f = fresh();
        f.shown(12_000, DAY, TILE);                       // yesterday evening, already celebrated or not
        assertEquals(NONE, f.opened(NEXT));               // DocFit back after midnight: yesterday's number counts not
        assertEquals(NONE, f.shown(300, NEXT, TAB));      // today's first answer
        assertEquals(NONE, f.shown(9_000, NEXT, TAB));
    }

    @Test
    public void opensAfterMidnightWithTheNewDaysNumberOverTheMark() {
        StepFireworks f = fresh();
        f.shown(12_000, DAY, TAB);
        assertEquals(NONE, f.opened(NEXT));
        assertEquals(TAB, f.shown(10_400, NEXT, TAB));    // the new day's number, read after opening
    }

    @Test
    public void noCrossingFromOneDayToTheNext() {
        StepFireworks f = fresh();
        f.shown(9_990, DAY, TILE);                        // 23:59
        assertEquals(NONE, f.shown(10_100, NEXT, TILE));  // a new day's number is no climb over the mark
    }

    @Test
    public void fromMidnightOnItComesAgain() {
        StepFireworks f = fresh();
        f.shown(9_990, DAY, TAB);
        assertEquals(TAB, f.shown(10_010, DAY, TAB));
        assertEquals(NONE, f.shown(15_000, DAY, TAB));
        // midnight: the count starts at 0 again
        assertEquals(NONE, f.shown(0, NEXT, TAB));
        assertEquals(NONE, f.shown(9_999, NEXT, TAB));
        assertEquals(TAB, f.shown(10_000, NEXT, TAB));
        assertTrue(f.doneOn(NEXT));
    }

    @Test
    public void theTabOpenOverMidnightDoesNotFireOnYesterdaysOpening() {
        StepFireworks f = fresh();
        assertEquals(NONE, f.opened(DAY));
        f.shown(5_000, DAY, TAB);
        // still open after midnight, never opened today: only a climb over the mark counts
        assertEquals(NONE, f.shown(20, NEXT, TAB));
        assertEquals(NONE, f.shown(9_000, NEXT, TAB));
        assertEquals(TAB, f.shown(10_000, NEXT, TAB));
    }

    @Test
    public void theDayIsKeptAndReadBack() {
        StepFireworks f = fresh();
        assertNull(f.stored());
        f.shown(9_000, DAY, TAB);
        f.shown(10_500, DAY, TAB);
        assertEquals("2026-12-01", f.stored());
        // DocFit restarted the same day: no second time
        StepFireworks again = new StepFireworks(Steps.FIREWORKS, f.stored());
        assertTrue(again.doneOn(DAY));
        assertEquals(NONE, again.opened(DAY));
        again.shown(10_600, DAY, TAB);
        assertEquals(NONE, again.opened(DAY));
        // and the next day again
        assertEquals(NONE, again.shown(9_990, NEXT, TILE));
        assertEquals(TILE, again.shown(10_001, NEXT, TILE));
    }

    @Test
    public void garbageInThePrefsMeansNever() {
        assertFalse(new StepFireworks(Steps.FIREWORKS, "gestern").doneOn(DAY));
        assertFalse(new StepFireworks(Steps.FIREWORKS, "").doneOn(DAY));
        StepFireworks f = new StepFireworks(Steps.FIREWORKS, "1.12.2026");
        f.shown(10_200, DAY, TILE);
        assertEquals(TAB, f.opened(DAY));
    }

    @Test
    public void noNumberYetIsNoNumber() {
        StepFireworks f = fresh();
        assertEquals(NONE, f.shown(-1, DAY, TAB));        // Health Connect has not answered
        assertEquals(NONE, f.shown(10_200, null, TAB));
        assertEquals(NONE, f.opened(null));
        assertEquals(NONE, f.opened(DAY));
        assertEquals(TAB, f.shown(10_200, DAY, TAB));
    }

    @Test
    public void anotherMarkWorksTheSame() {
        StepFireworks goal = new StepFireworks(Steps.GOAL, null);
        assertEquals(NONE, goal.shown(7_999, DAY, TILE));
        assertEquals(TILE, goal.shown(8_000, DAY, TILE));
    }
}
