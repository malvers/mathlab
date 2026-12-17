package de.docalvers.docfit;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.json.JSONObject;
import org.junit.Test;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Which scale a weigh-in came from (Scales, Doc 17.12.2026): the address -> name table as stored, the question only for
 * a scale not seen yet, the suggestions, the list in the settings. Made-up addresses - never a real scale's.
 */
public class ScalesTest {
    private static final String A = "00:11:22:33:44:55", B = "AA:BB:CC:DD:EE:01";
    private static final long T = 1_795_000_000_000L, DAY = 86_400_000L;

    @Test
    public void addressesAreKeptInOneSpelling() {
        assertEquals(A, Scales.address(A));
        assertEquals(B, Scales.address(" aa:bb:cc:dd:ee:01 "));
        assertEquals("", Scales.address(null));
        assertEquals("", Scales.address(""));
        assertEquals("", Scales.address("Vitafit Body Fat"));
        assertEquals("", Scales.address("00:11:22:33:44"));          // too short
        assertEquals("", Scales.address("00-11-22-33-44-55"));       // not Android's spelling
        assertEquals("…:44:55", Scales.shortAddress(A));
        assertEquals("", Scales.shortAddress("nope"));
    }

    @Test
    public void namesAreShortAndTidy() {
        assertEquals("Altea", Scales.cleanName("  Altea "));
        assertEquals("Bad oben", Scales.cleanName("Bad   oben"));
        assertEquals("", Scales.cleanName("   "));
        assertEquals("", Scales.cleanName(null));
        assertEquals(Scales.MAX_NAME, Scales.cleanName("Eine sehr lange Beschreibung der Waage").length());
    }

    @Test
    public void tableSurvivesSavingAndReading() throws Exception {
        Map<String, String> t = Scales.withName(new LinkedHashMap<>(), A, "Dresden");
        t = Scales.withName(t, "aa:bb:cc:dd:ee:01", " Altea ");
        String saved = Scales.format(t);
        Map<String, String> back = Scales.parse(saved);
        assertEquals(2, back.size());
        assertEquals("Dresden", Scales.nameOf(back, A));
        assertEquals("Altea", Scales.nameOf(back, B));
        assertEquals("Altea", Scales.nameOf(back, "aa:bb:cc:dd:ee:01"));
        assertEquals(2, new JSONObject(saved).length());
    }

    @Test
    public void aBrokenTableReadsAsEmptyAndBadEntriesAreLeftOut() {
        assertTrue(Scales.parse(null).isEmpty());
        assertTrue(Scales.parse("").isEmpty());
        assertTrue(Scales.parse("{oops").isEmpty());
        assertTrue(Scales.parse("[1,2]").isEmpty());
        Map<String, String> t = Scales.parse("{\"" + A + "\":\"Dresden\",\"no address\":\"X\",\"" + B + "\":7,"
                + "\"AA:BB:CC:DD:EE:02\":\"  \"}");
        assertEquals(1, t.size());
        assertEquals("Dresden", Scales.nameOf(t, A));
    }

    @Test
    public void onlyAnUnseenScaleAsks() {
        Map<String, String> t = Scales.withName(new LinkedHashMap<>(), A, "Dresden");
        assertFalse(Scales.needsName(t, A));                 // known: no question
        assertFalse(Scales.needsName(t, A.toLowerCase()));
        assertTrue(Scales.needsName(t, B));                  // new: ask once
        assertFalse(Scales.needsName(t, ""));                // no address (an older weigh-in): never
        assertFalse(Scales.needsName(t, null));
        // an empty name takes it away again - the next weigh-in from it asks anew
        Map<String, String> without = Scales.withName(t, A, " ");
        assertTrue(Scales.needsName(without, A));
        assertEquals("", Scales.nameOf(without, A));
        assertEquals("Dresden", Scales.nameOf(t, A));        // the table itself is not changed
        assertEquals(0, Scales.withName(new LinkedHashMap<>(), "nope", "Altea").size());
    }

    @Test
    public void renamingKeepsTheAddress() {
        Map<String, String> t = Scales.withName(new LinkedHashMap<>(), B, "Dresden");   // a slip
        t = Scales.withName(t, B, "Altea");
        assertEquals(1, t.size());
        assertEquals("Altea", Scales.nameOf(t, B));
    }

    @Test
    public void suggestionsLeaveOutNamesOfOtherScales() {
        Map<String, String> none = new LinkedHashMap<>();
        assertEquals(Arrays.asList("Dresden", "Altea"), Scales.freeSuggestions(none, B));
        Map<String, String> t = Scales.withName(none, A, "dresden");
        assertEquals(Collections.singletonList("Altea"), Scales.freeSuggestions(t, B));
        assertEquals(Arrays.asList("Dresden", "Altea"), Scales.freeSuggestions(t, A));   // its own name stays on offer
        t = Scales.withName(t, B, "Altea");
        assertTrue(Scales.freeSuggestions(t, "AA:BB:CC:DD:EE:02").isEmpty());
    }

    @Test
    public void theSettingsListNamedThenUnnamedScales() {
        List<Weighings.Weighing> doc = Arrays.asList(
                new Weighings.Weighing(T + 3 * DAY, 8500, 500, 0, 0, B),
                new Weighings.Weighing(T + 2 * DAY, 8520, 0),                  // before 17.12.2026: no address
                new Weighings.Weighing(T + DAY, 8540, 0, 0, 0, A));
        List<Weighings.Weighing> her = Collections.singletonList(
                new Weighings.Weighing(T + 4 * DAY, 6200, 600, 0, 0, "AA:BB:CC:DD:EE:02"));
        List<List<Weighings.Weighing>> lists = Arrays.asList(doc, her);
        Map<String, String> t = Scales.withName(new LinkedHashMap<>(), A, "Dresden");
        List<String> known = Scales.known(t, lists);
        assertEquals(Arrays.asList(A, "AA:BB:CC:DD:EE:02", B), known);   // named first, then the unnamed newest first
        assertEquals(1, Scales.count(lists, A));
        assertEquals(1, Scales.count(lists, B));
        assertEquals(0, Scales.count(lists, ""));
        assertEquals(T + 3 * DAY, Scales.newest(lists, B).time);
        assertNull(Scales.newest(lists, "AA:BB:CC:DD:EE:03"));
        assertTrue(Scales.known(new LinkedHashMap<>(), Collections.singletonList(new ArrayList<>())).isEmpty());
    }

    @Test
    public void theSettingsWords() {
        assertEquals("Altea", ScaleTexts.scaleTitle("Altea", B));
        assertEquals("Ohne Namen …:EE:01", ScaleTexts.scaleTitle("", B));
        assertEquals("1 Messung", ScaleTexts.scaleLine(1, null));
        assertTrue(ScaleTexts.scaleLine(3, new Weighings.Weighing(T, 8500, 0)).startsWith("3 Messungen · zuletzt "));
    }
}
