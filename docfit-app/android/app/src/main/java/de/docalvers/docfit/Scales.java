package de.docalvers.docfit;

import android.content.Context;
import android.content.SharedPreferences;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Pattern;

/**
 * Which scale a weigh-in came from (Doc, 17.12.2026: a second Vitafit in Altea besides the one in Dresden - "Ja,
 * bitte einbauen lassen"). Every Bluetooth scale has its own fixed address; Weighings keeps it with each new weigh-in,
 * and this small table gives each address the name Doc chose ("Dresden", "Altea" or anything typed). The first
 * weigh-in from an address DocFit has not seen asks once for its name; a known address asks nothing.
 *
 * Stored in the app's preferences under {@link #KEY} as a JSON object {address: name}; nothing of it leaves the phone
 * (not synced, never in the code) and no location is used. A text that cannot be read counts as an empty table - the
 * weigh-ins keep their addresses, so naming the scale again brings every label back. The static part is pure Java,
 * tested in ScalesTest.
 *
 * Each scale can also carry a factor for its resistance (Doc, 24.12.2026: a second Vitafit measures reproducibly but
 * ~20 % higher than the one in Dresden, and "die Dresdner Waage haben wir gegen das 4-Pol-System im Fitnessstudio
 * gecheckt und das stimmt jetzt sehr genau"). The reference scale keeps 1.00; another one gets the ratio of the two
 * (reference ohms / its ohms, measured shortly one after the other), so its weigh-ins give values as from the
 * reference. The
 * factors live in the preferences under {@link #KEY_FACTORS} ({address: factor}, only those other than 1.00) - set by
 * hand in the settings, never in the code; a new scale starts with 1.00 and asks nothing. A weigh-in keeps what the
 * scale measured (Weighing.rawOhm), so a changed factor is applied anew to every weigh-in from that scale.
 */
final class Scales {
    /** the preference with the table; not a key Sync listens to ("weighings…", "profile…") */
    static final String KEY = "scaleNames";
    /** what the name question offers to tap (Doc, 17.12.2026); anything else can be typed */
    static final String[] SUGGESTIONS = {"Dresden", "Altea"};
    /** a name is a short word under the weigh-in, not a sentence */
    static final int MAX_NAME = 20;
    private static final Pattern ADDRESS = Pattern.compile("[0-9A-F]{2}(:[0-9A-F]{2}){5}");
    /** the preference with the factors {address: factor}; not a key Sync listens to */
    static final String KEY_FACTORS = "scaleFactors";
    /** the factor of the reference scale and of every scale without one */
    static final double NO_FACTOR = 1.0;
    /** a factor is a correction of a few tens of percent, not a different quantity */
    static final double MIN_FACTOR = 0.5, MAX_FACTOR = 1.5;

    private final SharedPreferences prefs;
    private Map<String, String> names;
    private Map<String, Double> factors;

    Scales(Context context) {
        prefs = context.getSharedPreferences("docfit", Context.MODE_PRIVATE);
        names = parse(prefs.getString(KEY, null));
        factors = parseFactors(prefs.getString(KEY_FACTORS, null));
    }

    /** The factor of the scale with this address; 1.00 for the reference scale, an unknown one and "". */
    double factor(String address) {
        return factorOf(factors, address);
    }

    /** Gives the scale a factor (rounded to 3 decimals); 1.00 takes it away. False if it is out of range. */
    boolean setFactor(String address, double factor) {
        double f = cleanFactor(factor);
        if (Double.isNaN(f) || address(address).isEmpty()) return false;
        factors = withFactor(factors, address, f);
        prefs.edit().putString(KEY_FACTORS, formatFactors(factors)).apply();
        return true;
    }

    /** A result from the scale with its scale's factor applied (the raw resistance kept in it). */
    Weighings.Weighing corrected(Weighings.Weighing w) {
        return w == null ? null : applyFactor(w, factor(w.scale));
    }

    /** The name of the scale with this address, "" when it has none (or the address is unknown / ""). */
    String name(String address) {
        return nameOf(names, address);
    }

    /** Whether a weigh-in from this address should ask for the scale's name. */
    boolean needsName(String address) {
        return needsName(names, address);
    }

    /** Gives the scale a name; an empty name takes it away again (the next weigh-in from it asks anew). */
    void setName(String address, String name) {
        names = withName(names, address, name);
        prefs.edit().putString(KEY, format(names)).apply();
    }

    /** The table as it is, read-only. */
    Map<String, String> all() {
        return Collections.unmodifiableMap(names);
    }

    // ---- pure Java ----------------------------------------------------------------------------------------------

    /** A Bluetooth address as stored: "A1:B2:C3:D4:E5:F6" in capitals; "" when {@code raw} is none. */
    static String address(String raw) {
        if (raw == null) return "";
        String a = raw.trim().toUpperCase(Locale.ROOT);
        return ADDRESS.matcher(a).matches() ? a : "";
    }

    /** A name as stored: trimmed, single spaces, at most {@link #MAX_NAME} characters; "" = none. */
    static String cleanName(String raw) {
        if (raw == null) return "";
        String n = raw.trim().replaceAll("\\s+", " ");
        return n.length() > MAX_NAME ? n.substring(0, MAX_NAME).trim() : n;
    }

    /** The stored table; null, "", a broken text or entries that are no address with a name are left out. */
    static Map<String, String> parse(String json) {
        Map<String, String> out = new LinkedHashMap<>();
        if (json == null || json.trim().isEmpty()) return out;
        JSONObject o;
        try {
            o = new JSONObject(json);
        } catch (JSONException e) {
            return out;
        }
        Iterator<String> keys = o.keys();
        List<String> sorted = new ArrayList<>();
        while (keys.hasNext()) sorted.add(keys.next());
        Collections.sort(sorted);   // org.json keeps no order: the same table always reads the same
        for (String k : sorted) {
            Object v = o.opt(k);
            String a = address(k), n = v instanceof String ? cleanName((String) v) : "";
            if (!a.isEmpty() && !n.isEmpty()) out.put(a, n);
        }
        return out;
    }

    /** The text {@link #parse} reads back. */
    static String format(Map<String, String> names) {
        JSONObject o = new JSONObject();
        for (Map.Entry<String, String> e : names.entrySet()) {
            try {
                o.put(e.getKey(), e.getValue());
            } catch (JSONException ex) {
                // a String key with a String value cannot fail
            }
        }
        return o.toString();
    }

    /** The name of {@code address} in the table, "" when none. */
    static String nameOf(Map<String, String> names, String address) {
        String n = names.get(address(address));
        return n == null ? "" : n;
    }

    /** Whether a weigh-in from {@code address} asks for a name: a real address that has none yet. */
    static boolean needsName(Map<String, String> names, String address) {
        String a = address(address);
        return !a.isEmpty() && !names.containsKey(a);
    }

    /** A copy of the table with {@code address} named {@code name} (cleaned); an empty name removes it. */
    static Map<String, String> withName(Map<String, String> names, String address, String name) {
        Map<String, String> out = new LinkedHashMap<>(names);
        String a = address(address), n = cleanName(name);
        if (a.isEmpty()) return out;
        if (n.isEmpty()) out.remove(a);
        else out.put(a, n);
        return out;
    }

    /**
     * Every scale there is something to say about, for the settings: the named ones (in the table's order, by address),
     * then the addresses that weigh-ins carry but that have no name yet, newest first. Rows without an address count
     * for none.
     */
    static List<String> known(Map<String, String> names, List<List<Weighings.Weighing>> lists) {
        List<String> out = new ArrayList<>(names.keySet());
        List<Weighings.Weighing> all = new ArrayList<>();
        for (List<Weighings.Weighing> l : lists) all.addAll(l);
        Collections.sort(all, (x, y) -> Long.compare(y.time, x.time));
        for (Weighings.Weighing w : all) if (w.hasScale() && !out.contains(w.scale)) out.add(w.scale);
        return out;
    }

    /** How many of the weigh-ins came from {@code address}. */
    static int count(List<List<Weighings.Weighing>> lists, String address) {
        String a = address(address);
        int n = 0;
        if (a.isEmpty()) return 0;
        for (List<Weighings.Weighing> l : lists) for (Weighings.Weighing w : l) if (a.equals(w.scale)) n++;
        return n;
    }

    /** The newest weigh-in from {@code address}, or null. */
    static Weighings.Weighing newest(List<List<Weighings.Weighing>> lists, String address) {
        String a = address(address);
        Weighings.Weighing best = null;
        if (a.isEmpty()) return null;
        for (List<Weighings.Weighing> l : lists) {
            for (Weighings.Weighing w : l) if (a.equals(w.scale) && (best == null || w.time > best.time)) best = w;
        }
        return best;
    }

    /**
     * The suggestions not yet given to another scale than {@code address} - "Dresden" taken, only "Altea" is offered
     * (the scale's own name stays on offer when it is named again).
     */
    static List<String> freeSuggestions(Map<String, String> names, String address) {
        String a = address(address);
        List<String> out = new ArrayList<>();
        for (String s : SUGGESTIONS) {
            boolean taken = false;
            for (Map.Entry<String, String> e : names.entrySet()) {
                if (!e.getKey().equals(a) && e.getValue().equalsIgnoreCase(s)) taken = true;
            }
            if (!taken) out.add(s);
        }
        return out;
    }

    // ---- the factors (pure Java) ---------------------------------------------------------------------------------

    /** A factor as kept: rounded to 3 decimals; NaN when it is no number or outside MIN_FACTOR..MAX_FACTOR. */
    static double cleanFactor(double f) {
        if (Double.isNaN(f) || Double.isInfinite(f)) return Double.NaN;
        double r = Math.round(f * 1000) / 1000.0;
        return r >= MIN_FACTOR && r <= MAX_FACTOR ? r : Double.NaN;
    }

    /** What Doc typed: "0,80", "0.8", " 1 " - NaN when it is no factor in range. */
    static double parseFactor(String text) {
        if (text == null) return Double.NaN;
        String t = text.trim().replace(',', '.');
        if (!t.matches("\\d{1,2}(\\.\\d*)?|\\.\\d+")) return Double.NaN;
        try {
            return cleanFactor(Double.parseDouble(t));
        } catch (NumberFormatException e) {
            return Double.NaN;
        }
    }

    /** A factor the German way, at least two decimals: "0,80", "1,00", "0,818". */
    static String formatFactor(double f) {
        String s = String.format(Locale.ROOT, "%.3f", f);
        if (s.endsWith("0")) s = s.substring(0, s.length() - 1);
        return s.replace('.', ',');
    }

    /** The stored factors; null, "", a broken text, no address or a factor out of range are left out (= 1.00). */
    static Map<String, Double> parseFactors(String json) {
        Map<String, Double> out = new LinkedHashMap<>();
        if (json == null || json.trim().isEmpty()) return out;
        JSONObject o;
        try {
            o = new JSONObject(json);
        } catch (JSONException e) {
            return out;
        }
        List<String> sorted = new ArrayList<>();
        for (Iterator<String> it = o.keys(); it.hasNext(); ) sorted.add(it.next());
        Collections.sort(sorted);
        for (String k : sorted) {
            Object v = o.opt(k);
            String a = address(k);
            double f = v instanceof Number ? cleanFactor(((Number) v).doubleValue()) : Double.NaN;
            if (!a.isEmpty() && !Double.isNaN(f) && f != NO_FACTOR) out.put(a, f);
        }
        return out;
    }

    /** The text {@link #parseFactors} reads back. */
    static String formatFactors(Map<String, Double> factors) {
        JSONObject o = new JSONObject();
        for (Map.Entry<String, Double> e : factors.entrySet()) {
            try {
                o.put(e.getKey(), (double) e.getValue());
            } catch (JSONException ex) {
                // a finite double cannot fail
            }
        }
        return o.toString();
    }

    /** The factor of {@code address} in the table; 1.00 when it has none. */
    static double factorOf(Map<String, Double> factors, String address) {
        Double f = factors.get(address(address));
        return f == null ? NO_FACTOR : f;
    }

    /** A copy of the table with {@code address} given {@code factor}; 1.00 (or one out of range) removes it. */
    static Map<String, Double> withFactor(Map<String, Double> factors, String address, double factor) {
        Map<String, Double> out = new LinkedHashMap<>(factors);
        String a = address(address);
        double f = cleanFactor(factor);
        if (a.isEmpty()) return out;
        if (Double.isNaN(f) || f == NO_FACTOR) out.remove(a);
        else out.put(a, f);
        return out;
    }

    /**
     * The resistance to compute from: the measured one times the factor, to the whole ohm. A resistance that is no
     * measurement (0, the scale's 65535) stays as it is - there is nothing to correct.
     */
    static int correctedOhm(int measuredOhm, double factor) {
        if (!BodyComposition.isMeasured(measuredOhm) || Double.isNaN(factor) || factor == NO_FACTOR) return measuredOhm;
        return (int) Math.round(measuredOhm * factor);
    }

    /**
     * The weigh-in with {@code factor} applied - always from what the scale measured, so applying it twice, or a new
     * factor over an old one, gives the same as applying it once: ohm = measured x factor, rawOhm = measured. With 1.00
     * it is the weigh-in as measured (rawOhm 0). A weigh-in without a measured resistance is returned as it is.
     */
    static Weighings.Weighing applyFactor(Weighings.Weighing w, double factor) {
        int measured = w.measuredOhm();
        if (!BodyComposition.isMeasured(measured)) return w;
        double f = cleanFactor(factor);
        if (Double.isNaN(f) || f == NO_FACTOR) return w.withOhm(measured, 0);
        return w.withOhm(correctedOhm(measured, f), measured);
    }

    /** The last characters of an address, to tell two unnamed scales apart: "…:E5:F6". */
    static String shortAddress(String address) {
        String a = address(address);
        return a.isEmpty() ? "" : "…" + a.substring(a.length() - 6);
    }
}
