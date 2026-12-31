package de.docalvers.docfit;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.json.JSONObject;
import org.junit.Test;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

/**
 * A scale's resistance factor (Scales, Doc 24.12.2026: a second scale reads ~20 % higher than the reference): the
 * math, the stored table, the raw value kept in the weigh-in, and the sync with and without the server's raw_ohm /
 * scale columns (20261224_docfit_weighing_scale.sql). Made-up addresses and values - never a real scale's or person's.
 */
public class ScaleFactorTest {
    private static final String A = "00:11:22:33:44:55", B = "AA:BB:CC:DD:EE:01";
    private static final long T1 = 1_795_000_000_000L, T2 = T1 + 600_000L;

    private static Weighings.Weighing measured(long time, int ohm, String scale) {
        return new Weighings.Weighing(time, 8500, ohm, 0, 0, scale);
    }

    @Test
    public void theCorrectedResistanceIsTheMeasuredOneTimesTheFactorToTheWholeOhm() {
        assertEquals(390, Scales.correctedOhm(520, 0.75));
        assertEquals(383, Scales.correctedOhm(510, 0.75));   // 382.5 rounds up
        assertEquals(500, Scales.correctedOhm(500, 1.0));    // the reference: unchanged
        assertEquals(550, Scales.correctedOhm(500, 1.1));
        // nothing measured stays nothing: 0 and the scale's 65535 are no resistance to correct
        assertEquals(0, Scales.correctedOhm(0, 0.75));
        assertEquals(65535, Scales.correctedOhm(65535, 0.75));
    }

    @Test
    public void applyingAFactorKeepsWhatTheScaleMeasured() {
        Weighings.Weighing w = Scales.applyFactor(measured(T1, 520, A), 0.75);
        assertEquals(390, w.ohm);
        assertEquals(520, w.rawOhm);
        assertEquals(520, w.measuredOhm());
        assertEquals(A, w.scale);
        assertEquals(T1, w.time);
        assertEquals(8500, w.centiKg);
        // applied twice: the same as once (always from the measured value, never from the corrected one)
        Weighings.Weighing again = Scales.applyFactor(w, 0.75);
        assertEquals(390, again.ohm);
        assertEquals(520, again.rawOhm);
        // a new factor over the old one starts from the measured value too
        Weighings.Weighing other = Scales.applyFactor(w, 0.80);
        assertEquals(416, other.ohm);
        assertEquals(520, other.rawOhm);
        // back to 1.00: the weigh-in as measured, no raw value any more
        Weighings.Weighing back = Scales.applyFactor(w, 1.0);
        assertEquals(520, back.ohm);
        assertEquals(0, back.rawOhm);
        assertFalse(back.hasRawOhm());
    }

    @Test
    public void theReferenceAndUnmeasuredWeighInsStayAsTheyAre() {
        Weighings.Weighing ref = Scales.applyFactor(measured(T1, 400, B), 1.0);
        assertEquals(400, ref.ohm);
        assertEquals(0, ref.rawOhm);
        Weighings.Weighing weightOnly = Scales.applyFactor(measured(T1, 0, A), 0.75);
        assertEquals(0, weightOnly.ohm);
        assertEquals(0, weightOnly.rawOhm);
        // a factor out of range is no factor: as measured
        assertEquals(520, Scales.applyFactor(measured(T1, 520, A), 3.0).ohm);
    }

    @Test
    public void theFactorIsTypedTheGermanWayAndKeptInRange() {
        assertEquals(0.75, Scales.parseFactor("0,75"), 1e-9);
        assertEquals(0.75, Scales.parseFactor(" 0.75 "), 1e-9);
        assertEquals(1.0, Scales.parseFactor("1"), 1e-9);
        assertEquals(0.818, Scales.parseFactor("0,8181"), 1e-9);   // to 3 decimals
        assertEquals(0.5, Scales.parseFactor(",5"), 1e-9);
        assertTrue(Double.isNaN(Scales.parseFactor("0,4")));    // below 0.50
        assertTrue(Double.isNaN(Scales.parseFactor("1,6")));    // above 1.50
        assertTrue(Double.isNaN(Scales.parseFactor("")));
        assertTrue(Double.isNaN(Scales.parseFactor("abc")));
        assertTrue(Double.isNaN(Scales.parseFactor("0,8,2")));
        assertTrue(Double.isNaN(Scales.parseFactor(null)));
        assertEquals("0,75", Scales.formatFactor(0.75));
        assertEquals("1,00", Scales.formatFactor(1.0));
        assertEquals("0,818", Scales.formatFactor(0.818));
        assertEquals("0,80", Scales.formatFactor(0.8));
        assertEquals("Faktor 0,75", ScaleTexts.factorChip(0.75));
    }

    @Test
    public void theTableKeepsOnlyRealFactorsByAddress() {
        Map<String, Double> t = Scales.withFactor(new HashMap<>(), A.toLowerCase(), 0.75);
        t = Scales.withFactor(t, B, 1.0);          // the reference needs no entry
        t = Scales.withFactor(t, "no address", 0.9);
        assertEquals(1, t.size());
        assertEquals(0.75, Scales.factorOf(t, A), 1e-9);
        assertEquals(1.0, Scales.factorOf(t, B), 1e-9);    // unknown = 1.00
        assertEquals(1.0, Scales.factorOf(t, ""), 1e-9);
        Map<String, Double> back = Scales.parseFactors(Scales.formatFactors(t));
        assertEquals(t, back);
        assertTrue(Scales.withFactor(t, A, 1.0).isEmpty());   // 1.00 takes it away again
        // a broken or odd stored text reads as no factors (= every scale 1.00), never as a crash
        assertTrue(Scales.parseFactors("{oops").isEmpty());
        assertTrue(Scales.parseFactors(null).isEmpty());
        assertTrue(Scales.parseFactors("{\"" + A + "\":\"0.75\",\"" + B + "\":7}").isEmpty());
    }

    @Test
    public void theRawResistanceSurvivesStoringAndCompleting() throws Exception {
        Weighings.Weighing w = Scales.applyFactor(measured(T1, 520, A), 0.75);
        Weighings.Weighing read = Weighings.parse(Weighings.format(Arrays.asList(w))).rows.get(0);
        assertEquals(390, read.ohm);
        assertEquals(520, read.rawOhm);
        assertEquals(A, read.scale);
        // a row without a factor is written exactly as before (no "rawOhm")
        String plain = Weighings.format(Arrays.asList(measured(T1, 400, B)));
        assertFalse(plain.contains("rawOhm"));
        // a weigh-in the resistance arrives for later keeps the raw value too
        Weighings.Weighing first = measured(T1, 0, A);
        Weighings.Weighing later = Scales.applyFactor(new Weighings.Weighing(T1 + 5000, 8500, 520, 0, 0, A), 0.75);
        Weighings.Weighing done = Weighings.completion(first, later);
        assertEquals(390, done.ohm);
        assertEquals(520, done.rawOhm);
        // girths typed in later keep it as well
        assertEquals(520, read.withGirths(900, 1000).rawOhm);
    }

    @Test
    public void theMeanTheFactorDialogShowsIsOfWhatTheScaleMeasured() {
        List<Weighings.Weighing> l = new ArrayList<>();
        l.add(Scales.applyFactor(measured(T2, 510, A), 0.75));   // already corrected: its raw 510 counts
        l.add(measured(T1, 520, A));
        l.add(measured(T1 - 1, 400, B));                         // another scale
        l.add(measured(T1 - 2, 0, A));                           // weight only
        List<List<Weighings.Weighing>> lists = new ArrayList<>();
        lists.add(l);
        assertEquals(515, ScaleTexts.meanMeasuredOhm(lists, A));
        assertEquals(0, ScaleTexts.meanMeasuredOhm(lists, "AA:AA:AA:AA:AA:AA"));
    }

    // ---- sync ------------------------------------------------------------------------------------------------------

    private static Map<String, SyncRows.Row> rows(String json, boolean scaleCols) {
        Map<String, SyncRows.Row> m = new TreeMap<>();
        SyncRows.weighings(json, 0, m, scaleCols);
        return m;
    }

    @Test
    public void withoutTheNewColumnsTheServerGetsTheCorrectedOhmAndNothingElse() throws Exception {
        Weighings.Weighing w = Scales.applyFactor(measured(T1, 520, A), 0.75);
        String json = Weighings.format(Arrays.asList(w));
        SyncRows.Row r = rows(json, false).get(String.valueOf(T1));
        assertEquals(390, r.num("ohm"));
        assertNull(r.f.get("raw_ohm"));
        assertNull(r.f.get("scale"));
        JSONObject wire = r.wire(null);
        assertFalse(wire.has("raw_ohm"));   // a batch naming a column the table does not have is refused whole
        assertFalse(wire.has("scale"));
        assertEquals(390, wire.getInt("ohm"));
        // and the canonical text is the one of a weigh-in from before: rows already synced are not sent again
        String before = "[{\"time\":" + T1 + ",\"centiKg\":8500,\"ohm\":390}]";
        assertEquals(rows(before, false).get(String.valueOf(T1)).canon(), r.canon());
        assertTrue(SyncRows.valid(r));
    }

    @Test
    public void withTheNewColumnsTheRawOhmAndTheScaleGoAlong() throws Exception {
        Weighings.Weighing w = Scales.applyFactor(measured(T1, 520, A), 0.75);
        Weighings.Weighing ref = measured(T2, 400, B);
        Weighings.Weighing old = new Weighings.Weighing(T2 + 1, 8500, 450);   // no scale known
        String json = Weighings.format(Arrays.asList(old, ref, w));
        Map<String, SyncRows.Row> m = rows(json, true);
        SyncRows.Row r = m.get(String.valueOf(T1));
        assertEquals(390, r.num("ohm"));
        assertEquals(520, r.num("raw_ohm"));
        assertEquals(A, r.str("scale"));
        assertTrue(SyncRows.valid(r));
        JSONObject wire = r.wire(null, null, true);
        assertEquals(520, wire.getInt("raw_ohm"));
        assertEquals(A, wire.getString("scale"));
        // the reference: raw_ohm null (= as measured), its scale named
        SyncRows.Row rr = m.get(String.valueOf(T2));
        assertNull(rr.f.get("raw_ohm"));
        assertEquals(B, rr.str("scale"));
        assertTrue(rr.wire(null, null, true).isNull("raw_ohm"));
        // a row without either keeps the text it had before the columns (not sent again)
        SyncRows.Row ro = m.get(String.valueOf(T2 + 1));
        assertEquals(rows(json, false).get(String.valueOf(T2 + 1)).canon(), ro.canon());
        // what the server sends back reads the same as what went up
        assertEquals(r.canon(), SyncRows.fromDb(SyncRows.WEIGHING, wire).canon());
    }

    @Test
    public void aRowFromTheServerKeepsThePhonesRawOhmAndScale() throws Exception {
        Weighings.Weighing w = Scales.applyFactor(measured(T1, 520, A), 0.75);
        String phone = Weighings.format(Arrays.asList(w));
        // the waist typed on the web, before the migration: no raw_ohm, no scale in the row
        SyncRows.Row web = SyncRows.row(SyncRows.WEIGHING, false, "measured_at", T1, "person", 0, "centi_kg", 8500,
                "ohm", 390, "waist_mm", 900);
        Map<String, SyncRows.Row> put = new HashMap<>();
        put.put(web.key, web);
        Weighings.Weighing got = Weighings.parse(SyncRows.applyWeighings(new String[]{phone, "[]"}, put,
                new HashSet<>())[0]).rows.get(0);
        assertEquals(900, got.waistMm);
        assertEquals(390, got.ohm);
        assertEquals(520, got.rawOhm);
        assertEquals(A, got.scale);
        // a row whose ohm is no longer the phone's corrected one: the phone's raw value does not belong to it
        SyncRows.Row changed = SyncRows.row(SyncRows.WEIGHING, false, "measured_at", T1, "person", 0,
                "centi_kg", 8500, "ohm", 400);
        put.put(changed.key, changed);
        Weighings.Weighing other = Weighings.parse(SyncRows.applyWeighings(new String[]{phone, "[]"}, put,
                new HashSet<>())[0]).rows.get(0);
        assertEquals(400, other.ohm);
        assertEquals(0, other.rawOhm);
        // after the migration the server's own values count
        SyncRows.Row full = SyncRows.row(SyncRows.WEIGHING, false, "measured_at", T2, "person", 0, "centi_kg", 8500,
                "ohm", 383, "raw_ohm", 510, "scale", A);
        put.clear();
        put.put(full.key, full);
        Weighings.Weighing fromServer = Weighings.parse(SyncRows.applyWeighings(new String[]{"[]", "[]"}, put,
                new HashSet<>())[0]).rows.get(0);
        assertEquals(383, fromServer.ohm);
        assertEquals(510, fromServer.rawOhm);
        assertEquals(A, fromServer.scale);
    }

    @Test
    public void theDatabaseChecksAreMirrored() {
        assertFalse(SyncRows.valid(SyncRows.row(SyncRows.WEIGHING, false, "measured_at", T1, "person", 0,
                "centi_kg", 8500, "ohm", 390, "raw_ohm", 100)));
        assertFalse(SyncRows.valid(SyncRows.row(SyncRows.WEIGHING, false, "measured_at", T1, "person", 0,
                "centi_kg", 8500, "ohm", 390, "scale", "Kitchen")));
        assertTrue(SyncRows.valid(SyncRows.row(SyncRows.WEIGHING, false, "measured_at", T1, "person", 0,
                "centi_kg", 8500, "ohm", 390, "raw_ohm", 520, "scale", A)));
    }
}
