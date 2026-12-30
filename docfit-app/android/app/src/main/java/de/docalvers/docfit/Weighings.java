package de.docalvers.docfit;

import android.content.Context;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

/**
 * The list of weigh-ins from the Vitafit scale, newest first, kept on the phone exactly like the stopwatch times
 * (Entries): in the app's own preferences (no Android backup); once Doc has logged in, Sync sends them to his private
 * online storage (docfit_weighing) - nowhere else.
 *
 * Only what the scale measured is stored - the moment, the weight and the resistance between the feet - and, typed in
 * by hand, the waist and hip circumference (Doc, 20.11.2026: "Zum Eingeben brauchen wir noch irgendwo ein Feld für
 * Bauchumfang", "ja, bitte auch ein Feld für Hüftumfang"). Fat, water, muscle, BMI, waist-to-height and waist-to-hip
 * are computed when shown (BodyComposition, Girths) from the profile, so a profile entered or corrected later also
 * fixes the old weigh-ins.
 *
 * The stored text is a JSON array of {"time", "centiKg", "ohm"} plus "waistMm" / "hipMm" only where one was typed in -
 * so the rows saved before 20.11.2026 read as they are (no girths), and a row without them is written exactly as
 * before. Since 17.12.2026 a weigh-in from the scale also keeps the Bluetooth address of the scale it came from
 * ("scale", e.g. "A1:B2:C3:D4:E5:F6"; Doc has one in Dresden and one in Altea): every Bluetooth scale has its own
 * fixed address, the name Doc gives it lives in Scales, on the phone only. Rows from before, or synced in from the
 * web, have none and stay unlabelled; a row without it is written exactly as before. No location is used.
 * Since 24.12.2026 a scale can carry a factor (Scales: a second scale reads the resistance ~20 % higher than the one
 * in Dresden, which Doc checked against the gym's 4-electrode analyser): then "ohm" is the corrected
 * resistance everything is computed from, and "rawOhm" keeps what the scale itself measured - only in such rows, so a
 * row without a factor is written exactly as before.
 * Since 30.12.2026 a weigh-in whose resistance did not come keeps why ("miss": the scale sent 0xFFFF, a value outside
 * BodyComposition's range, nothing within the wait, or the connection broke) and, for the first two, the value the
 * scale sent ("missOhm") - only in such rows, on the phone only (not synced), so a measured row is written exactly as
 * before. Doc, 29.12.2026: "Die Waage selber hat auch gemessen ... Aber es wurde nicht übertragen."
 * A row that cannot be read is skipped, never the whole list; and before anything is written over a list that could
 * not be read completely, its text is kept once under its own key (KEY_KEPT), so no weigh-in on the phone gets lost.
 */
final class Weighings {
    /**
     * One weigh-in: wall clock in ms, weight in units of 10 g, resistance in ohms (0 = not measured; rows saved before
     * 19.11.2026 may hold the scale's 65535 instead, which counts as not measured as well).
     */
    static final class Weighing {
        final long time;
        final int centiKg, ohm;
        /** waist and hip circumference typed in by hand, in mm (= tenths of a cm), 0 = none */
        final int waistMm, hipMm;
        /** the Bluetooth address of the scale it came from (Scales.address), "" = unknown (older rows, synced rows) */
        final String scale;
        /**
         * the resistance as the scale measured it, before its factor (Scales.applyFactor); 0 = no factor applied,
         * {@link #ohm} is the measured value itself
         */
        final int rawOhm;
        /**
         * why there is no resistance (MISS_FFFF, MISS_RANGE, MISS_TIMEOUT, MISS_LOST), "" = none given (measured, an
         * older row, or the weight saved at once while the scale still measures); always "" with a measured resistance
         */
        final String miss;
        /** with MISS_FFFF / MISS_RANGE: the value the scale sent (65535, or the one out of range), else 0 */
        final int missOhm;

        Weighing(long time, int centiKg, int ohm) {
            this(time, centiKg, ohm, 0, 0, "");
        }

        Weighing(long time, int centiKg, int ohm, int waistMm, int hipMm) {
            this(time, centiKg, ohm, waistMm, hipMm, "");
        }

        Weighing(long time, int centiKg, int ohm, int waistMm, int hipMm, String scale) {
            this(time, centiKg, ohm, waistMm, hipMm, scale, 0);
        }

        Weighing(long time, int centiKg, int ohm, int waistMm, int hipMm, String scale, int rawOhm) {
            this(time, centiKg, ohm, waistMm, hipMm, scale, rawOhm, MISS_NONE, 0);
        }

        Weighing(long time, int centiKg, int ohm, int waistMm, int hipMm, String scale, int rawOhm, String miss,
                 int missOhm) {
            this.time = time;
            this.centiKg = centiKg;
            this.ohm = ohm;
            this.waistMm = Math.max(0, waistMm);
            this.hipMm = Math.max(0, hipMm);
            this.scale = Scales.address(scale);
            this.rawOhm = BodyComposition.isMeasured(rawOhm) ? rawOhm : 0;
            boolean measured = BodyComposition.isMeasured(ohm);
            this.miss = measured ? MISS_NONE : missReason(miss);
            boolean sent = this.miss.equals(MISS_FFFF) || this.miss.equals(MISS_RANGE);
            this.missOhm = sent && missOhm > 0 && missOhm <= 0xFFFF ? missOhm : 0;
        }

        /** The same weigh-in with other girths (mm, 0 = none). */
        Weighing withGirths(int waistMm, int hipMm) {
            return new Weighing(time, centiKg, ohm, waistMm, hipMm, scale, rawOhm, miss, missOhm);
        }

        /** The same weigh-in from the scale with this Bluetooth address ("" = unknown). */
        Weighing withScale(String address) {
            return new Weighing(time, centiKg, ohm, waistMm, hipMm, address, rawOhm, miss, missOhm);
        }

        /** The same weigh-in with another resistance: {@code ohm} to compute from, {@code rawOhm} as measured (0 = same). */
        Weighing withOhm(int ohm, int rawOhm) {
            return new Weighing(time, centiKg, ohm, waistMm, hipMm, scale, rawOhm, miss, missOhm);
        }

        /** The same weigh-in with the reason it has no resistance (MISS_*) and the value the scale sent (0 = none). */
        Weighing withMiss(String miss, int missOhm) {
            return new Weighing(time, centiKg, ohm, waistMm, hipMm, scale, rawOhm, miss, missOhm);
        }

        /** Whether the reason for a missing resistance is known (see {@link #miss}). */
        boolean hasMiss() {
            return !miss.isEmpty();
        }

        /** The resistance as the scale measured it: {@link #rawOhm} where a factor was applied, else {@link #ohm}. */
        int measuredOhm() {
            return rawOhm > 0 ? rawOhm : ohm;
        }

        boolean hasRawOhm() {
            return rawOhm > 0;
        }

        boolean hasScale() {
            return !scale.isEmpty();
        }

        boolean hasWaist() {
            return waistMm > 0;
        }

        boolean hasHip() {
            return hipMm > 0;
        }

        double kg() {
            return centiKg / 100.0;
        }

        /** Whether this weigh-in has a resistance fat, water and muscle can be computed from. */
        boolean hasResistance() {
            return BodyComposition.isMeasured(ohm);
        }
    }

    /**
     * Why a weigh-in has no resistance (Weighing.miss): the scale sent 0xFFFF ("could not measure"), it sent a value
     * outside BodyComposition's range, no measured value came within ScaleSession.IMPEDANCE_WAIT_MS, or the connection
     * broke first. "" = none given.
     */
    static final String MISS_NONE = "", MISS_FFFF = "ffff", MISS_RANGE = "range", MISS_TIMEOUT = "timeout",
            MISS_LOST = "lost";

    /** One of the MISS_* codes, anything else (an unknown or broken one) as none. */
    static String missReason(String s) {
        if (s == null) return MISS_NONE;
        switch (s) {
            case MISS_FFFF:
            case MISS_RANGE:
            case MISS_TIMEOUT:
            case MISS_LOST:
                return s;
            default:
                return MISS_NONE;
        }
    }

    /** A second result of the same weigh-in arrives within this time (a reconnect while the scale still shows it). */
    static final long SAME_WEIGH_IN_MS = 3 * 60_000;

    private static final String PREFS = "docfit", KEY = "weighings";
    /** the stored text of a list that could not be read completely, kept before the first save writes over it */
    static final String KEY_KEPT = "weighingsUnread";
    private final SharedPreferences prefs;
    private final String key;
    private final List<Weighing> list = new ArrayList<>();

    Weighings(Context context) {
        this(context, "");
    }

    /**
     * The list of one person: slot "" = Doc's ("weighings", as always), "2" = the second person's ("weighings2"), the
     * same slots as Profile.
     */
    Weighings(Context context, String slot) {
        prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        key = KEY + slot;
        String stored = prefs.getString(key, null);
        Parsed p = parse(stored);
        list.addAll(p.rows);
        String kept = slot.isEmpty() ? KEY_KEPT : key + "Unread";
        if (!p.complete() && !prefs.contains(kept)) prefs.edit().putString(kept, stored).apply();
    }

    /** What {@link #parse} could read: the rows, and whether something in the text had to be left out. */
    static final class Parsed {
        final List<Weighing> rows;
        final int skipped;          // rows that could not be read
        final boolean unreadable;   // the text as a whole is no list

        Parsed(List<Weighing> rows, int skipped, boolean unreadable) {
            this.rows = rows;
            this.skipped = skipped;
            this.unreadable = unreadable;
        }

        boolean complete() {
            return skipped == 0 && !unreadable;
        }
    }

    /**
     * Reads the stored list, newest first as stored; null or "" = no weigh-ins yet. Rows from before 20.11.2026 have no
     * "waistMm" / "hipMm" (and the very first ones maybe no "ohm") - these then count as 0; rows from before 17.12.2026
     * have no "scale" (and one that is no address counts as none) - the weigh-in itself is kept all the same; rows
     * without a scale factor have no "rawOhm". A row without a time or a weight is skipped and counted, the others are
     * kept.
     */
    static Parsed parse(String json) {
        List<Weighing> rows = new ArrayList<>();
        if (json == null || json.trim().isEmpty()) return new Parsed(rows, 0, false);
        JSONArray a;
        try {
            a = new JSONArray(json);
        } catch (JSONException e) {
            return new Parsed(rows, 0, true);
        }
        int skipped = 0;
        for (int i = 0; i < a.length(); i++) {
            JSONObject o = a.optJSONObject(i);
            try {
                if (o == null) throw new JSONException("no object");
                Object scale = o.opt("scale");
                Object miss = o.opt("miss");
                rows.add(new Weighing(o.getLong("time"), o.getInt("centiKg"), o.optInt("ohm", 0),
                        o.optInt("waistMm", 0), o.optInt("hipMm", 0), scale instanceof String ? (String) scale : "",
                        o.optInt("rawOhm", 0), miss instanceof String ? (String) miss : "", o.optInt("missOhm", 0)));
            } catch (JSONException e) {
                skipped++;
            }
        }
        return new Parsed(rows, skipped, false);
    }

    /**
     * The text {@link #parse} reads back; "waistMm" / "hipMm" / "scale" / "rawOhm" / "miss" / "missOhm" only in rows
     * that have them.
     */
    static String format(List<Weighing> rows) throws JSONException {
        JSONArray a = new JSONArray();
        for (Weighing w : rows) {
            JSONObject o = new JSONObject().put("time", w.time).put("centiKg", w.centiKg).put("ohm", w.ohm);
            if (w.hasWaist()) o.put("waistMm", w.waistMm);
            if (w.hasHip()) o.put("hipMm", w.hipMm);
            if (w.hasScale()) o.put("scale", w.scale);
            if (w.hasRawOhm()) o.put("rawOhm", w.rawOhm);
            if (w.hasMiss()) o.put("miss", w.miss);
            if (w.missOhm > 0) o.put("missOhm", w.missOhm);
            a.put(o);
        }
        return a.toString();
    }

    /**
     * Whether {@code next} is only a repeat of {@code last}: the very same weight within a few minutes. A real second
     * weigh-in practically never hits the same 10 g again.
     */
    static boolean isRepeat(Weighing last, Weighing next) {
        return last != null && next != null && last.centiKg == next.centiKg
                && Math.abs(next.time - last.time) <= SAME_WEIGH_IN_MS;
    }

    /**
     * The newest weigh-in {@code last} completed by {@code next}, or null: a repeat that brings the resistance the
     * newest one was missing (also when an old row holds the scale's 65535 instead of 0). It keeps the scale of the
     * newest one, or takes that of {@code next} where the newest one has none; the resistance comes with its raw value.
     * A repeat without a resistance completes it only with the reason there is none (Weighing.miss), when that is new:
     * the end of a weigh-in whose weight was saved at once (ScaleSession.takeWeight).
     */
    static Weighing completion(Weighing last, Weighing next) {
        if (!isRepeat(last, next) || last.hasResistance()) return null;
        if (next.hasResistance()) {
            return new Weighing(last.time, last.centiKg, next.ohm, last.waistMm, last.hipMm,
                    last.hasScale() ? last.scale : next.scale, next.rawOhm);
        }
        if (!next.hasMiss() || next.miss.equals(last.miss) && next.missOhm == last.missOhm) return null;
        Weighing w = last.withMiss(next.miss, next.missOhm);
        return last.hasScale() || !next.hasScale() ? w : w.withScale(next.scale);
    }

    /**
     * Whose a result is, by weight (Doc, 20.11.2026: two people use the scale, "automatisch nach Gewicht"): it belongs
     * to the person whose newest weigh-in is within NEAR_CENTI_KG (5 kg); within both, to the nearer one (a tie: Doc).
     * Near neither, DocFit asks (ASK) - but the very first weigh-in of all is Doc's without a question.
     */
    static final int NEAR_CENTI_KG = 500;
    static final int DOC = 0, OTHER = 1, ASK = -1;

    /** @param doc the newest weigh-in of Doc's list, null = none; {@code other} the same of the second person's */
    static int whose(Weighing doc, Weighing other, Weighing next) {
        return whose(new Weighing[]{doc, other}, new boolean[]{true, true}, next);
    }

    /**
     * The same for any number of people, of whom only those switched on count (Doc, 20.11.2026: people can be switched
     * off in the settings, their data stays): the nearest within 5 kg (a tie: the earlier one in the list); near none,
     * ASK - also when only one is on and the weight is far from hers. Without any weigh-in of those on, the first one on
     * gets it without a question. -1 is never returned for nobody on (then 0).
     *
     * @param newest the newest weigh-in of each person, null = none
     */
    static int whose(Weighing[] newest, boolean[] on, Weighing next) {
        int first = -1, best = -1;
        long bestGap = Long.MAX_VALUE;
        boolean any = false;
        for (int i = 0; i < newest.length; i++) {
            if (!on[i]) continue;
            if (first < 0) first = i;
            if (newest[i] == null) continue;
            any = true;
            long gap = Math.abs((long) next.centiKg - newest[i].centiKg);
            if (gap <= NEAR_CENTI_KG && gap < bestGap) {
                best = i;
                bestGap = gap;
            }
        }
        if (first < 0) return DOC;
        if (!any) return first;
        return best >= 0 ? best : ASK;
    }

    /** How many people are on; the first one on (0 if none). */
    static int countOn(boolean[] on) {
        int n = 0;
        for (boolean b : on) if (b) n++;
        return n;
    }

    static int firstOn(boolean[] on) {
        for (int i = 0; i < on.length; i++) if (on[i]) return i;
        return 0;
    }

    /** Where a weigh-in moved in from the other list goes in a list kept newest first. */
    static int indexFor(List<Weighing> newestFirst, long time) {
        int i = 0;
        while (i < newestFirst.size() && newestFirst.get(i).time > time) i++;
        return i;
    }

    /** Puts a weigh-in from the other person's list in its place by time; returns that place. */
    int insertByTime(Weighing w) {
        int i = indexFor(list, w.time);
        insert(i, w);
        return i;
    }

    /** What {@link #add} did with a result. */
    enum Added { NEW, COMPLETED, REPEAT }

    /**
     * Adds a result from the scale unless it repeats the newest weigh-in. A repeat that brings the resistance the
     * newest one was missing completes it instead of making a second row.
     */
    Added add(Weighing w) {
        Weighing last = list.isEmpty() ? null : list.get(0);
        if (isRepeat(last, w)) {
            Weighing completed = completion(last, w);
            if (completed != null) {
                list.set(0, completed);
                save();
                return Added.COMPLETED;
            }
            return Added.REPEAT;
        }
        insert(0, w);
        return Added.NEW;
    }

    int size() {
        return list.size();
    }

    Weighing get(int i) {
        return list.get(i);
    }

    /** All weigh-ins as stored (newest first), read-only - e.g. the weight for the kcal of the steps. */
    List<Weighing> all() {
        return java.util.Collections.unmodifiableList(list);
    }

    void insert(int i, Weighing w) {
        list.add(Math.max(0, Math.min(i, list.size())), w);
        save();
    }

    Weighing remove(int i) {
        Weighing w = list.remove(i);
        save();
        return w;
    }

    /**
     * Gives the weigh-in made at {@code time} other girths (mm, 0 = none) and returns its row, -1 if it is gone. Found
     * by its moment, not its row: a new weigh-in may have arrived while they were being typed in.
     */
    int setGirths(long time, int waistMm, int hipMm) {
        int i = indexOf(time);
        if (i < 0) return -1;
        list.set(i, list.get(i).withGirths(waistMm, hipMm));
        save();
        return i;
    }

    int indexOf(long time) {
        for (int i = 0; i < list.size(); i++) if (list.get(i).time == time) return i;
        return -1;
    }

    /**
     * The hip of the newest weigh-in that has one, in mm, 0 if none has - the hip changes little, so the waist and hip
     * dialog offers the last one again (Doc, 23.11.2026: "defaultmäßig beim Hüftumfang ... einsetzen"). One person's
     * list only, so each person gets her own last hip; the value comes from the phone's list, never from the code.
     */
    static int lastHipMm(List<Weighing> newestFirst) {
        for (Weighing w : newestFirst) if (w.hasHip()) return w.hipMm;
        return 0;
    }

    /** What the hip field of weigh-in {@code w} starts with: its own hip, else the last one entered, else none (0). */
    static int hipForField(Weighing w, List<Weighing> newestFirst) {
        return w.hasHip() ? w.hipMm : lastHipMm(newestFirst);
    }

    /** {@link #hipForField(Weighing, List)} for this list. */
    int hipForField(Weighing w) {
        return hipForField(w, list);
    }

    /**
     * Which row the scale card shows (Doc, 23.11.2026: "wenn es nur klickt, würde ich gerne oben die Werte sehen, die
     * zu dem Eintrag gehören"): the weigh-in picked by its moment ({@code picked}, found by time, not by row - a new
     * weigh-in or a sync may move it), the newest (0) when none is picked or the picked one is gone.
     */
    static int shownIndex(List<Weighing> newestFirst, long picked) {
        if (picked == 0) return 0;
        for (int i = 0; i < newestFirst.size(); i++) if (newestFirst.get(i).time == picked) return i;
        return 0;
    }

    /**
     * What a tap on row {@code tapped} picks: that weigh-in's moment; a tap on the newest, on the one already picked
     * or on a row that is not there brings the card back to the newest (0).
     */
    static long pickAfterTap(List<Weighing> newestFirst, long picked, int tapped) {
        if (tapped <= 0 || tapped >= newestFirst.size()) return 0;
        long t = newestFirst.get(tapped).time;
        return t == picked ? 0 : t;
    }

    /** {@link #shownIndex(List, long)} for this list. */
    int shownIndex(long picked) {
        return shownIndex(list, picked);
    }

    /** {@link #pickAfterTap(List, long, int)} for this list. */
    long pickAfterTap(long picked, int tapped) {
        return pickAfterTap(list, picked, tapped);
    }

    /**
     * Applies a scale's factor anew to every weigh-in from it (Doc set or changed it in the settings): each one's
     * resistance is computed again from what the scale measured (Scales.applyFactor). Returns how many rows changed;
     * saved only then, so an unchanged factor sends nothing.
     */
    int applyFactor(String address, double factor) {
        String a = Scales.address(address);
        if (a.isEmpty()) return 0;
        int changed = 0;
        for (int i = 0; i < list.size(); i++) {
            Weighing w = list.get(i);
            if (!a.equals(w.scale)) continue;
            Weighing c = Scales.applyFactor(w, factor);
            if (c.ohm == w.ohm && c.rawOhm == w.rawOhm) continue;
            list.set(i, c);
            changed++;
        }
        if (changed > 0) save();
        return changed;
    }

    /** The newest weigh-in with a measured resistance, or null - for "Messmethode" in the settings. */
    Weighing newestMeasured() {
        for (Weighing w : list) if (w.hasResistance()) return w;
        return null;
    }

    private void save() {
        try {
            prefs.edit().putString(key, format(list)).apply();
        } catch (JSONException e) {
            // cannot happen with plain numbers; the stored list then stays as it was
        }
    }
}
