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
 */
final class Scales {
    /** the preference with the table; not a key Sync listens to ("weighings…", "profile…") */
    static final String KEY = "scaleNames";
    /** what the name question offers to tap (Doc, 17.12.2026); anything else can be typed */
    static final String[] SUGGESTIONS = {"Dresden", "Altea"};
    /** a name is a short word under the weigh-in, not a sentence */
    static final int MAX_NAME = 20;
    private static final Pattern ADDRESS = Pattern.compile("[0-9A-F]{2}(:[0-9A-F]{2}){5}");

    private final SharedPreferences prefs;
    private Map<String, String> names;

    Scales(Context context) {
        prefs = context.getSharedPreferences("docfit", Context.MODE_PRIVATE);
        names = parse(prefs.getString(KEY, null));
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

    /** The last characters of an address, to tell two unnamed scales apart: "…:E5:F6". */
    static String shortAddress(String address) {
        String a = address(address);
        return a.isEmpty() ? "" : "…" + a.substring(a.length() - 6);
    }
}
