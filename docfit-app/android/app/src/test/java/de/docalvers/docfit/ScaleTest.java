package de.docalvers.docfit;

import static org.junit.Assert.assertArrayEquals;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.Calendar;
import java.util.List;

/**
 * The Vitafit VT701 protocol (Vt701), one weigh-in (ScaleSession), the repeat rule (Weighings.isRepeat, completion)
 * and the lines the scale tab shows for a result (ScaleTexts).
 *
 * The "real" frames are the bytes of a vendor-app weigh-in as published with openScale's description of the scale
 * (a stable 85.00 kg, a settling 85.15 kg, the resistances 393 and 389 ohms, the greeting frames). The others are put
 * together by hand from the frame rule; their check bytes are worked out in the comments.
 */
public class ScaleTest {
    private static byte[] hex(String s) {
        String[] p = s.trim().split("\\s+");
        byte[] b = new byte[p.length];
        for (int i = 0; i < p.length; i++) b[i] = (byte) Integer.parseInt(p[i], 16);
        return b;
    }

    // real frames
    private static final byte[] STABLE_8500 = hex("5a 0a 26 10 02 00 00 21 21 34 0a aa");
    private static final byte[] SETTLING_8515 = hex("5a 0a 26 10 01 00 00 21 21 43 7e aa");
    private static final byte[] OHM_393 = hex("5a 0b 26 11 00 00 00 00 00 01 89 b4 aa");
    private static final byte[] OHM_389 = hex("5a 0b 26 11 00 00 00 00 00 01 85 b8 aa");
    // by hand: the empty scale, stable at 0 kg - 0a^26^10^02 = 3e
    private static final byte[] STABLE_EMPTY = hex("5a 0a 26 10 02 00 00 00 00 00 3e aa");
    // by hand: 123.45 kg = 0x3039, stable - 0a^26^10^02^30^39 = 37
    private static final byte[] STABLE_12345 = hex("5a 0a 26 10 02 00 00 00 30 39 37 aa");
    // by hand: a resistance frame with 0 ohms (no contact) - 0b^26^11 = 3c
    private static final byte[] OHM_0 = hex("5a 0b 26 11 00 00 00 00 00 00 00 3c aa");
    // by hand: 0xFFFF = the scale could not measure (as on Doc's scale 19.11.2026) - 3c^ff^ff = 3c
    private static final byte[] OHM_FFFF = hex("5a 0b 26 11 00 00 00 00 00 ff ff 3c aa");
    // by hand: 2000 ohms = 0x07d0, beyond BodyComposition.MAX_OHM - 3c^07^d0 = eb
    private static final byte[] OHM_2000 = hex("5a 0b 26 11 00 00 00 00 00 07 d0 eb aa");

    // ---------- frames ----------

    @Test
    public void intactFramesAreRecognised() {
        assertTrue(Vt701.isScaleFrame(STABLE_8500));
        assertTrue(Vt701.isScaleFrame(SETTLING_8515));
        assertTrue(Vt701.isScaleFrame(OHM_393));
        assertTrue(Vt701.isScaleFrame(STABLE_12345));
        assertTrue(Vt701.isScaleFrame(OHM_0));
        assertTrue(Vt701.isScaleFrame(OHM_FFFF));
        assertTrue(Vt701.isScaleFrame(OHM_2000));
    }

    @Test
    public void brokenFramesAreRejected() {
        assertFalse(Vt701.isScaleFrame(hex("5a 0a 26 10 02 00 00 21 21 34 ff aa")));   // wrong check
        assertFalse(Vt701.isScaleFrame(hex("5a 0b 26 10 02 00 00 21 21 34 0a aa")));   // wrong length
        assertFalse(Vt701.isScaleFrame(hex("5a 0a 27 10 02 00 00 21 21 34 0a aa")));   // wrong product
        assertFalse(Vt701.isScaleFrame(hex("5a 0a 26 10 02 00 00 21 21 34 0a ab")));   // wrong end
        assertFalse(Vt701.isScaleFrame(hex("a5 05 26 33 00 10 aa")));                  // from the phone
        assertFalse(Vt701.isScaleFrame(new byte[5]));
        assertFalse(Vt701.isScaleFrame(null));
        assertEquals(-1, Vt701.weight(hex("5a 0a 26 10 02 00 00 21 21 34 ff aa")));
        assertEquals(-1, Vt701.impedance(hex("5a 0b 26 11 00 00 00 00 00 01 89 ff aa")));
    }

    @Test
    public void weightAndStability() {
        assertEquals(8500, Vt701.weight(STABLE_8500));
        assertTrue(Vt701.isStable(STABLE_8500));
        assertEquals(8515, Vt701.weight(SETTLING_8515));
        assertFalse(Vt701.isStable(SETTLING_8515));
        assertEquals(12345, Vt701.weight(STABLE_12345));
    }

    @Test
    public void resistance() {
        assertEquals(393, Vt701.impedance(OHM_393));
        assertEquals(389, Vt701.impedance(OHM_389));
        assertEquals(0, Vt701.impedance(OHM_0));
        assertEquals(Vt701.NO_IMPEDANCE, Vt701.impedance(OHM_FFFF));
        assertEquals(2000, Vt701.impedance(OHM_2000));
    }

    @Test
    public void weightAndResistanceFramesAreNotMixedUp() {
        assertEquals(-1, Vt701.impedance(STABLE_8500));
        assertEquals(-1, Vt701.weight(OHM_393));
        assertFalse(Vt701.isStable(OHM_393));
    }

    @Test
    public void phoneFrames() {
        List<byte[]> hello = Vt701.hello();
        assertEquals(3, hello.size());
        assertArrayEquals(hex("a5 05 26 33 00 10 aa"), hello.get(0));
        assertArrayEquals(hex("a5 04 26 44 66 aa"), hello.get(1));
        assertArrayEquals(hex("a5 05 26 17 01 35 aa"), hello.get(2));
        assertArrayEquals(hex("a5 05 26 10 02 31 aa"), Vt701.ackWeight());      // 05^26^10^02 = 31
        assertArrayEquals(hex("a5 05 26 11 00 32 aa"), Vt701.ackImpedance());   // 05^26^11^00 = 32
    }

    @Test
    public void framesInOneNotification() {
        assertEquals(1, Vt701.frames(STABLE_8500).size());
        byte[] glued = new byte[1 + STABLE_8500.length + OHM_393.length];
        glued[0] = 0x00;   // a stray byte in front
        System.arraycopy(STABLE_8500, 0, glued, 1, STABLE_8500.length);
        System.arraycopy(OHM_393, 0, glued, 1 + STABLE_8500.length, OHM_393.length);
        List<byte[]> f = Vt701.frames(glued);
        assertEquals(2, f.size());
        assertArrayEquals(STABLE_8500, f.get(0));
        assertArrayEquals(OHM_393, f.get(1));
        assertEquals(0, Vt701.frames(hex("5a 0a 26 10")).size());   // cut off
        assertEquals(0, Vt701.frames(null).size());
    }

    @Test
    public void framesAsHexForTheLog() {
        assertEquals("5a 0b 26 11 00 00 00 00 00 ff ff 3c aa", Vt701.hex(OHM_FFFF));
        assertEquals("a5 05 26 10 02 31 aa", Vt701.hex(Vt701.ackWeight()));
        assertEquals("", Vt701.hex(new byte[0]));
        assertEquals("", Vt701.hex(null));
    }

    @Test
    public void scaleName() {
        assertTrue(Vt701.isScaleName("Vitafit"));
        assertTrue(Vt701.isScaleName("VITAFIT-701"));
        assertFalse(Vt701.isScaleName("Pixel Buds"));
        assertFalse(Vt701.isScaleName(null));
    }

    // ---------- one weigh-in ----------

    @Test
    public void wholeWeighIn() {
        ScaleSession s = new ScaleSession();
        assertEquals(3, s.start().size());
        assertEquals(ScaleSession.Phase.WAITING, s.phase());

        assertTrue(s.onNotification(SETTLING_8515, 1000).isEmpty());
        assertEquals(ScaleSession.Phase.SETTLING, s.phase());
        assertEquals(8515, s.shownWeight());

        List<byte[]> out = s.onNotification(STABLE_8500, 2000);
        assertEquals(1, out.size());
        assertArrayEquals(Vt701.ackWeight(), out.get(0));
        assertEquals(ScaleSession.Phase.IMPEDANCE, s.phase());
        assertEquals(8500, s.shownWeight());
        assertNull(s.takeResult());
        // the weight is handed out at once, to be saved before the resistance comes
        Weighings.Weighing early = s.takeWeight();
        assertNotNull(early);
        assertEquals(8500, early.centiKg);
        assertEquals(2000, early.time);
        assertEquals(0, early.ohm);
        assertFalse(early.hasMiss());   // no reason: it is still being measured
        assertNull(s.takeWeight());     // only once

        // the scale repeats the stable weight: no second confirmation, the kept weight stays
        assertTrue(s.onNotification(STABLE_8500, 2200).isEmpty());
        assertTrue(s.onNotification(SETTLING_8515, 2300).isEmpty());
        assertEquals(8500, s.shownWeight());

        out = s.onNotification(OHM_393, 3500);
        assertEquals(1, out.size());
        assertArrayEquals(Vt701.ackImpedance(), out.get(0));
        assertEquals(ScaleSession.Phase.DONE, s.phase());
        Weighings.Weighing r = s.takeResult();
        assertNotNull(r);
        assertEquals(8500, r.centiKg);
        assertEquals(393, r.ohm);
        assertEquals(2000, r.time);   // the moment the weight settled - the same as the weight saved at once
        assertEquals(85.0, r.kg(), 1e-9);
        assertFalse(r.hasMiss());
        assertNull(s.takeResult());   // only once
        assertNull(s.takeWeight());
    }

    @Test
    public void repeatedResultFramesGiveNoSecondResult() {
        ScaleSession s = new ScaleSession();
        s.onNotification(STABLE_8500, 1000);
        s.onNotification(OHM_393, 2000);
        assertNotNull(s.takeResult());
        assertTrue(s.onNotification(OHM_393, 2100).isEmpty());
        assertTrue(s.onNotification(OHM_389, 2200).isEmpty());
        assertTrue(s.onNotification(STABLE_8500, 2300).isEmpty());
        s.tick(99_000);
        s.connectionLost(99_000);
        assertNull(s.takeResult());
    }

    @Test
    public void resistanceWithoutWeightAndEmptyScaleAreIgnored() {
        ScaleSession s = new ScaleSession();
        assertTrue(s.onNotification(OHM_393, 1000).isEmpty());
        assertTrue(s.onNotification(STABLE_EMPTY, 1100).isEmpty());
        assertEquals(ScaleSession.Phase.WAITING, s.phase());
        assertNull(s.takeResult());
    }

    @Test
    public void zeroResistanceWaitsAndThenSavesTheWeightAlone() {
        ScaleSession s = new ScaleSession();
        s.onNotification(STABLE_8500, 10_000);
        assertTrue(s.onNotification(OHM_0, 11_000).isEmpty());   // no contact: keep waiting
        s.tick(10_000 + ScaleSession.IMPEDANCE_WAIT_MS - 1);
        assertNull(s.takeResult());
        s.tick(10_000 + ScaleSession.IMPEDANCE_WAIT_MS);
        Weighings.Weighing r = s.takeResult();
        assertNotNull(r);
        assertEquals(8500, r.centiKg);
        assertEquals(0, r.ohm);
        assertEquals(Weighings.MISS_TIMEOUT, r.miss);            // nothing usable came within the wait
        assertEquals(0, r.missOhm);
        assertEquals(ScaleSession.Phase.DONE, s.phase());
    }

    /**
     * Doc's morning of 29.12.2026, as Bluetooth logged it: weight settled at 09:33:55.41, DocFit let go of the scale
     * at 09:33:56.44 - so the resistance frame that ended the weigh-in came about 0.2 s after the confirmation, while
     * the scale's display went on to show the body fat. Such an early 0xFFFF is confirmed but ends nothing now: the
     * measured value a few seconds later completes the same weigh-in.
     */
    @Test
    public void anEarlyFfffIsNotTheEnd() {
        long settled = 55_410;
        ScaleSession s = new ScaleSession();
        s.onNotification(STABLE_8500, settled);
        assertNotNull(s.takeWeight());                         // saved at once
        List<byte[]> out = s.onNotification(OHM_FFFF, settled + 230);
        assertEquals(1, out.size());
        assertArrayEquals(Vt701.ackImpedance(), out.get(0));   // the scale wants its confirmation all the same
        assertEquals(ScaleSession.Phase.IMPEDANCE, s.phase()); // ... but it is not the end
        assertEquals(Weighings.MISS_FFFF, s.badReason());
        assertNull(s.takeResult());
        for (long t = settled + 500; t < settled + 4000; t += 500) s.tick(t);
        assertNull(s.takeResult());                            // DocFit let go here before - now it listens on
        out = s.onNotification(OHM_393, settled + 4200);
        assertEquals(1, out.size());
        assertArrayEquals(Vt701.ackImpedance(), out.get(0));
        Weighings.Weighing r = s.takeResult();
        assertNotNull(r);
        assertEquals(393, r.ohm);
        assertEquals(settled, r.time);                         // the same weigh-in as the weight saved at once
        assertFalse(r.hasMiss());
        assertEquals(ScaleSession.Phase.DONE, s.phase());
        assertTrue(s.onNotification(OHM_389, settled + 4500).isEmpty());   // one session, one result
        assertNull(s.takeResult());
    }

    @Test
    public void unmeasurableResistanceToTheEndSavesTheWeightAloneWithTheReason() {
        ScaleSession s = new ScaleSession();
        s.onNotification(STABLE_8500, 10_000);
        assertEquals(1, s.onNotification(OHM_FFFF, 11_000).size());
        assertEquals(1, s.onNotification(OHM_FFFF, 12_000).size());   // the scale repeats it: confirmed each time
        s.tick(10_000 + ScaleSession.IMPEDANCE_WAIT_MS - 1);
        assertNull(s.takeResult());
        s.tick(10_000 + ScaleSession.IMPEDANCE_WAIT_MS);
        Weighings.Weighing r = s.takeResult();
        assertNotNull(r);
        assertEquals(8500, r.centiKg);
        assertEquals(0, r.ohm);                                // stored as "not measured", never as 65535
        assertEquals(10_000, r.time);
        assertFalse(r.hasResistance());
        assertEquals(Weighings.MISS_FFFF, r.miss);             // what the scale said, and its value
        assertEquals(Vt701.NO_IMPEDANCE, r.missOhm);

        ScaleSession far = new ScaleSession();   // any value outside BodyComposition's range is no measurement either
        far.onNotification(STABLE_8500, 0);
        assertEquals(1, far.onNotification(OHM_2000, 500).size());
        assertNull(far.takeResult());
        far.connectionLost(3000);
        Weighings.Weighing f = far.takeResult();
        assertEquals(0, f.ohm);
        assertEquals(Weighings.MISS_RANGE, f.miss);            // the scale's word counts more than the lost link
        assertEquals(2000, f.missOhm);
    }

    @Test
    public void withoutAMeasuredResistanceTheWeightIsConfirmedAgain() {
        ScaleSession s = new ScaleSession();
        s.onNotification(STABLE_8500, 0);
        assertTrue(s.tick(ScaleSession.ASK_AGAIN_MS - 1).isEmpty());   // a normal measurement is over long before
        List<byte[]> again = s.tick(ScaleSession.ASK_AGAIN_MS);
        assertEquals(1, again.size());
        assertArrayEquals(Vt701.ackWeight(), again.get(0));
        assertTrue(s.tick(ScaleSession.ASK_AGAIN_MS + 500).isEmpty());   // not at every tick
        s.onNotification(OHM_FFFF, ScaleSession.ASK_AGAIN_MS + 300);     // "not yet" - keeps waiting
        assertEquals(1, s.tick(2 * ScaleSession.ASK_AGAIN_MS).size());
        assertTrue(s.tick(ScaleSession.IMPEDANCE_WAIT_MS).isEmpty());    // the end, no more asking
        assertEquals(Weighings.MISS_FFFF, s.takeResult().miss);
        assertTrue(s.tick(ScaleSession.IMPEDANCE_WAIT_MS + 6000).isEmpty());

        ScaleSession good = new ScaleSession();   // a measured resistance in time: nothing asked again
        good.onNotification(STABLE_8500, 0);
        good.onNotification(OHM_393, 3000);
        assertTrue(good.tick(ScaleSession.ASK_AGAIN_MS).isEmpty());
        assertEquals(393, good.takeResult().ohm);
    }

    @Test
    public void lostConnectionKeepsTheWeight() {
        ScaleSession s = new ScaleSession();
        s.onNotification(STABLE_12345, 5000);
        s.connectionLost(6000);
        Weighings.Weighing r = s.takeResult();
        assertNotNull(r);
        assertEquals(12345, r.centiKg);
        assertEquals(0, r.ohm);
        assertEquals(Weighings.MISS_LOST, r.miss);

        ScaleSession nobody = new ScaleSession();
        nobody.onNotification(SETTLING_8515, 5000);
        nobody.connectionLost(6000);
        assertNull(nobody.takeResult());   // nothing settled, nothing saved
        assertNull(nobody.takeWeight());
    }

    @Test
    public void bothFramesInOneNotification() {
        byte[] glued = new byte[STABLE_8500.length + OHM_389.length];
        System.arraycopy(STABLE_8500, 0, glued, 0, STABLE_8500.length);
        System.arraycopy(OHM_389, 0, glued, STABLE_8500.length, OHM_389.length);
        ScaleSession s = new ScaleSession();
        List<byte[]> out = s.onNotification(glued, 1000);
        assertEquals(2, out.size());
        assertArrayEquals(Vt701.ackWeight(), out.get(0));
        assertArrayEquals(Vt701.ackImpedance(), out.get(1));
        assertEquals(0, s.takeWeight().ohm);   // first the weight alone, then the end with the resistance
        assertEquals(389, s.takeResult().ohm);
    }

    // ---------- repeats across connections ----------

    @Test
    public void repeatRule() {
        Weighings.Weighing a = new Weighings.Weighing(1_000_000, 8500, 0);
        assertTrue(Weighings.isRepeat(a, new Weighings.Weighing(1_000_000 + 60_000, 8500, 393)));
        assertTrue(Weighings.isRepeat(a, new Weighings.Weighing(1_000_000 + Weighings.SAME_WEIGH_IN_MS, 8500, 0)));
        assertFalse(Weighings.isRepeat(a, new Weighings.Weighing(1_000_000 + Weighings.SAME_WEIGH_IN_MS + 1, 8500, 0)));
        assertFalse(Weighings.isRepeat(a, new Weighings.Weighing(1_000_000 + 60_000, 8505, 0)));
        assertFalse(Weighings.isRepeat(null, a));
    }

    @Test
    public void aLaterResistanceCompletesAWeightOnlyRow() {
        Weighings.Weighing weightOnly = new Weighings.Weighing(1_000_000, 8500, 0);
        Weighings.Weighing old65535 = new Weighings.Weighing(1_000_000, 8500, Vt701.NO_IMPEDANCE);   // saved before
        Weighings.Weighing good = new Weighings.Weighing(1_000_000 + 90_000, 8500, 512);
        for (Weighings.Weighing last : new Weighings.Weighing[]{weightOnly, old65535}) {
            Weighings.Weighing c = Weighings.completion(last, good);
            assertNotNull(c);
            assertEquals(1_000_000, c.time);
            assertEquals(8500, c.centiKg);
            assertEquals(512, c.ohm);
        }
        assertNull(Weighings.completion(weightOnly, new Weighings.Weighing(1_090_000, 8500, 0)));        // still none
        assertNull(Weighings.completion(new Weighings.Weighing(1_000_000, 8500, 480), good));           // has one
        assertNull(Weighings.completion(weightOnly,
                new Weighings.Weighing(1_000_000 + Weighings.SAME_WEIGH_IN_MS + 1, 8500, 512)));        // too late
    }

    // ---------- what the scale tab says ----------

    private static final long NOV_2026 = 1_795_000_000_000L;   // a moment in November 2026
    private static final Profile COMPLETE = new Profile(180, 1990, Profile.MALE);   // the test man, nobody real
    private static final Profile EMPTY = new Profile(0, 0, Profile.UNSET);

    @Test
    public void weightWithoutResistanceSaysSo() {
        Weighings.Weighing none = new Weighings.Weighing(NOV_2026, 8500, 0);
        Weighings.Weighing old65535 = new Weighings.Weighing(NOV_2026, 8500, Vt701.NO_IMPEDANCE);
        for (Weighings.Weighing w : new Weighings.Weighing[]{none, old65535}) {
            assertTrue(ScaleTexts.weightOnly(w));
            assertFalse(w.hasResistance());
            assertTrue(ScaleTexts.fatMissing(w, COMPLETE));
            assertEquals(ScaleTexts.NOTE_NO_FAT, ScaleTexts.note(w, COMPLETE));
            assertEquals("Gewicht gespeichert – Körperfett nicht gemessen", ScaleTexts.done(Weighings.Added.NEW, w));
            assertTrue(Double.isNaN(BodyComposition.of(w, COMPLETE).fatPercent));
            assertEquals(85.00 / (1.8 * 1.8), BodyComposition.of(w, COMPLETE).bmi, 1e-9);   // the BMI still shows
        }
        assertTrue(ScaleTexts.NOTE_NO_FAT.startsWith("Kein Körperfett gemessen – barfuß"));
    }

    @Test
    public void missingProfileKeepsPriority() {
        Weighings.Weighing none = new Weighings.Weighing(NOV_2026, 8500, 0);
        assertFalse(ScaleTexts.fatMissing(none, EMPTY));
        assertEquals(ScaleTexts.NOTE_PROFILE, ScaleTexts.note(none, EMPTY));
        assertEquals(ScaleTexts.NOTE_PROFILE, ScaleTexts.note(new Weighings.Weighing(NOV_2026, 8500, 512), EMPTY));
    }

    @Test
    public void measuredWeighInAndOtherLines() {
        Weighings.Weighing good = new Weighings.Weighing(NOV_2026, 8500, 512);
        assertFalse(ScaleTexts.weightOnly(good));
        assertFalse(ScaleTexts.fatMissing(good, COMPLETE));
        // all well: no note under the tiles - the method and the resistance are under "Messmethode" in the settings
        assertEquals("", ScaleTexts.note(good, COMPLETE));
        assertTrue(ScaleTexts.method(good).startsWith("Letzter Widerstand: 512 Ω ("));
        assertTrue(ScaleTexts.method(good).contains("Jebb 2000"));
        assertTrue(ScaleTexts.method(good).contains("unplausibel"));
        assertTrue(ScaleTexts.method(good).contains("Ashwell 2016"));
        assertTrue(ScaleTexts.method(null).startsWith("Noch keine Messung mit Widerstand."));
        assertEquals("Fertig – gespeichert ✓", ScaleTexts.done(Weighings.Added.NEW, good));
        assertEquals("Fertig – Körperfett ergänzt ✓", ScaleTexts.done(Weighings.Added.COMPLETED, good));
        assertEquals("Fertig – war schon gespeichert", ScaleTexts.done(Weighings.Added.REPEAT, good));
        assertEquals("Fertig – war schon gespeichert",
                ScaleTexts.done(Weighings.Added.REPEAT, new Weighings.Weighing(NOV_2026, 8500, 0)));
        assertEquals(ScaleTexts.NOTE_EMPTY, ScaleTexts.note(null, COMPLETE));
        assertFalse(ScaleTexts.fatMissing(null, COMPLETE));
    }

    @Test
    public void aWeighInInTwoStepsSaysWhatTheWholeGave() {
        Weighings.Weighing early = new Weighings.Weighing(NOV_2026, 8500, 0);
        Weighings.Weighing good = new Weighings.Weighing(NOV_2026, 8500, 512);
        Weighings.Weighing none = early.withMiss(Weighings.MISS_FFFF, Vt701.NO_IMPEDANCE);
        // the weight saved at once: the scale still measures
        assertEquals(ScaleTexts.SAVED_MEASURING, ScaleTexts.done(Weighings.Added.NEW, early, false, false));
        assertEquals("Doc: Gewicht gespeichert – misst Körperfett …",
                ScaleTexts.doneFor("Doc", Weighings.Added.NEW, early, false, false));
        assertEquals(ScaleTexts.REPEAT, ScaleTexts.done(Weighings.Added.REPEAT, early, false, false));
        // its end completes that row: "gespeichert", not "ergänzt"
        assertEquals(ScaleTexts.SAVED, ScaleTexts.done(Weighings.Added.COMPLETED, good, true, true));
        assertEquals(ScaleTexts.SAVED_WEIGHT_ONLY, ScaleTexts.done(Weighings.Added.COMPLETED, none, true, true));
        // a reconnect minutes later as before
        assertEquals(ScaleTexts.COMPLETED, ScaleTexts.done(Weighings.Added.COMPLETED, good, true, false));
        assertEquals(ScaleTexts.REPEAT, ScaleTexts.done(Weighings.Added.COMPLETED, none, true, false));
        assertEquals(ScaleTexts.done(Weighings.Added.NEW, good), ScaleTexts.done(Weighings.Added.NEW, good, true, false));
        // under the tiles: no warning while the scale still measures
        assertEquals(ScaleTexts.NOTE_MEASURING, ScaleTexts.note(early, COMPLETE, true));
        assertEquals(ScaleTexts.NOTE_NO_FAT, ScaleTexts.note(early, COMPLETE, false));
        assertEquals(ScaleTexts.NOTE_NO_FAT, ScaleTexts.note(none, COMPLETE));
        assertEquals("", ScaleTexts.note(good, COMPLETE, true));
        assertEquals(ScaleTexts.NOTE_PROFILE, ScaleTexts.note(early, EMPTY, true));
    }

    @Test
    public void weightPillLabelIsTheMomentInCapitals() {
        Calendar c = Calendar.getInstance();
        c.clear();
        c.set(2026, Calendar.NOVEMBER, 19, 7, 5);   // a Thursday morning
        assertEquals("DO 19.11.2026 · 07:05 UHR", ScaleTexts.when(new Weighings.Weighing(c.getTimeInMillis(), 8000, 0)));
        assertEquals("", ScaleTexts.when(null));
        // the compact bar: day and date only
        assertEquals("DO 19.11.", ScaleTexts.whenShort(new Weighings.Weighing(c.getTimeInMillis(), 8000, 0)));
        assertEquals("", ScaleTexts.whenShort(null));
    }

    @Test
    public void aResultCarriesTheScalesAddress() {
        ScaleSession s = new ScaleSession("aa:bb:cc:dd:ee:01");   // made up; Android may spell it either way
        s.start();
        s.onNotification(STABLE_8500, 2000);
        s.onNotification(OHM_393, 3500);
        assertEquals("AA:BB:CC:DD:EE:01", s.takeWeight().scale);
        Weighings.Weighing r = s.takeResult();
        assertNotNull(r);
        assertEquals("AA:BB:CC:DD:EE:01", r.scale);
        // without one (and with something that is no address) the result has none
        ScaleSession plain = new ScaleSession();
        plain.onNotification(STABLE_8500, 2000);
        plain.connectionLost(2500);
        assertEquals("", plain.takeResult().scale);
        ScaleSession odd = new ScaleSession("Vitafit Body Fat");
        odd.onNotification(STABLE_8500, 2000);
        odd.connectionLost(2500);
        assertEquals("", odd.takeResult().scale);
    }

    @Test
    public void theCardNamesTheScaleBehindTheMoment() {
        Weighings.Weighing w = new Weighings.Weighing(1_795_000_000_000L, 8500, 0);
        String plain = ScaleTexts.when(w);
        assertEquals(plain + " · ALTEA", ScaleTexts.when(w, "Altea"));
        assertEquals(plain, ScaleTexts.when(w, ""));
        assertEquals(plain, ScaleTexts.when(w, null));
        assertEquals("", ScaleTexts.when(null, "Altea"));
    }
}
