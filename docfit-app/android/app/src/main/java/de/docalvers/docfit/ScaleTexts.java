package de.docalvers.docfit;

import java.util.Locale;

/**
 * The German lines of the "Waage" tab that depend on the weigh-ins: the state line after a result and the note under
 * the tiles. Pure Java, so the choice is unit-tested (ScaleTest); MainActivity only puts the text on screen.
 *
 * A weigh-in with a weight but no usable resistance (the scale sent 0xFFFF or nothing - no skin contact) must say so
 * plainly instead of four silent "–" (real test on Doc's scale, 19.11.2026).
 */
final class ScaleTexts {
    static final String SAVED = "Fertig – gespeichert ✓";
    static final String SAVED_WEIGHT_ONLY = "Gewicht gespeichert – Körperfett nicht gemessen";
    static final String COMPLETED = "Fertig – Körperfett ergänzt ✓";
    static final String REPEAT = "Fertig – war schon gespeichert";
    /** the weight is saved at once, the scale still measures the resistance (Doc, 29.12.2026) */
    static final String SAVED_MEASURING = "Gewicht gespeichert – misst Körperfett …";
    /** a result near neither person's newest weigh-in (Weighings.whose = ASK): the state line meanwhile, and after "Keiner" */
    static final String ASKING = "Wessen Messung? – bitte antworten";
    static final String DISCARDED = "Nicht gespeichert";

    static final String NOTE_EMPTY = "Barfuß draufstellen – dann misst sie auch den Körperfettanteil.";
    static final String NOTE_PROFILE = "Profil fehlt – unter „Profil“ Größe, Geburtsjahr und Geschlecht eintragen.";
    static final String NOTE_NO_FAT = "Kein Körperfett gemessen – barfuß auf alle vier Metallflächen stellen und "
            + "stehen bleiben, bis „Fertig“ kommt.";
    /** under the tiles while the newest weigh-in's resistance is still being measured */
    static final String NOTE_MEASURING = "Misst Körperfett – barfuß stehen bleiben, bis „Fertig“ kommt.";

    private ScaleTexts() {
    }

    /**
     * The label in the weight's pill: the moment of the weigh-in, in capitals like the labels of the other pills
     * ("DO 19.11.2026 · 07:12 UHR"); empty before the first weigh-in. Doc, 19.11.2026: "Gewicht braucht man da nicht
     * schreiben ... in die Pille rein, das Datum und die Uhrzeit".
     */
    static String when(Weighings.Weighing w) {
        if (w == null) return "";
        return (Times.day(w.time) + " · " + Times.clock(w.time) + " Uhr").toUpperCase(Locale.GERMAN);
    }

    /**
     * {@link #when} with the name of the scale behind it ("DO 17.12.2026 · 07:12 UHR · ALTEA"); without a name (an
     * older weigh-in, an unnamed scale) exactly {@link #when}.
     */
    static String when(Weighings.Weighing w, String scaleName) {
        String s = when(w);
        String n = scaleName == null ? "" : scaleName.trim();
        return s.isEmpty() || n.isEmpty() ? s : s + " · " + n.toUpperCase(Locale.GERMAN);
    }

    /** The question for a scale DocFit has not seen before (Doc, 17.12.2026), and for naming one anew. */
    static final String NAME_TITLE = "Welche Waage ist das?", RENAME_TITLE = "Waage benennen";
    static final String NAME_TEXT = "Diese Waage misst zum ersten Mal für DocFit. Wie soll sie heißen? Der Name steht "
            + "dann klein bei jeder Messung von ihr.";
    static final String RENAME_TEXT = "Der Name steht klein bei jeder Messung von dieser Waage. Leer lassen: keiner – "
            + "dann fragt DocFit bei ihrer nächsten Messung wieder.";
    /** "WAAGEN" in the settings without any scale known by its address yet */
    static final String SCALES_NONE = "Noch keine Messung mit Waagen-Kennung. Ab der nächsten Messung merkt sich "
            + "DocFit, von welcher Waage sie kommt.";

    /** A scale in the settings: its name, or for one without "Ohne Namen …:E5:F6" (so two can be told apart). */
    static String scaleTitle(String name, String address) {
        return name == null || name.isEmpty() ? "Ohne Namen " + Scales.shortAddress(address) : name;
    }

    /** The line under it: "12 Messungen · zuletzt Do 17.12.2026" ({@code newest} null = none of them is left). */
    static String scaleLine(int count, Weighings.Weighing newest) {
        String n = count == 1 ? "1 Messung" : count + " Messungen";
        return newest == null ? n : n + " · zuletzt " + Times.day(newest.time);
    }

    /** The scale's factor in the settings row: "Faktor 0,80" (Scales, Doc 24.12.2026); 1,00 for the reference. */
    static String factorChip(double factor) {
        return "Faktor " + Scales.formatFactor(factor);
    }

    /** The one line under "WAAGEN" that says what the factor is for. */
    static final String FACTOR_HINT = "Faktor: gleicht diese Waage an die Referenzwaage an (Widerstand × Faktor; "
            + "Referenz = 1,00).";
    static final String FACTOR_LABEL = "FAKTOR";

    /** The dialog's title: "Faktor · <name>" or "Faktor · Ohne Namen …:E5:F6". */
    static String factorTitle(String name, String address) {
        return "Faktor · " + scaleTitle(name, address);
    }

    /**
     * The dialog's text: what the factor does, how to get it, and that it applies to every weigh-in of this scale,
     * the earlier ones too ({@code meanOhm} 0 = none measured on it yet, else the mean of its measured resistances).
     */
    static String factorText(int meanOhm) {
        String mean = meanOhm > 0 ? "Diese Waage misst im Schnitt " + meanOhm + " Ω.\n\n" : "";
        return "Gleicht diese Waage an die Referenzwaage an: DocFit rechnet mit Widerstand × Faktor. Die "
                + "Referenzwaage behält 1,00. Faktor = Widerstand der Referenz ÷ Widerstand dieser Waage, kurz "
                + "nacheinander gemessen (z. B. 400 Ω ÷ 500 Ω = 0,80).\n\n" + mean
                + "Gilt für alle Messungen dieser Waage, auch die bisherigen. Der gemessene Wert bleibt gespeichert – "
                + "1,00 stellt alles wieder her.";
    }

    static final String FACTOR_ERROR = "0,50 bis 1,50, z. B. 0,80";

    /** The note after a new factor: how many weigh-ins were computed again. */
    static String factorDone(double factor, int changed) {
        String f = "Faktor " + Scales.formatFactor(factor);
        if (changed == 0) return f + " gespeichert";
        return f + " – " + (changed == 1 ? "1 Messung" : changed + " Messungen") + " neu berechnet";
    }

    /** The mean of the resistances this scale measured itself (before any factor), 0 = none. */
    static int meanMeasuredOhm(java.util.List<java.util.List<Weighings.Weighing>> lists, String address) {
        String a = Scales.address(address);
        long sum = 0;
        int n = 0;
        if (a.isEmpty()) return 0;
        for (java.util.List<Weighings.Weighing> l : lists) {
            for (Weighings.Weighing w : l) {
                if (!a.equals(w.scale) || !BodyComposition.isMeasured(w.measuredOhm())) continue;
                sum += w.measuredOhm();
                n++;
            }
        }
        return n == 0 ? 0 : (int) Math.round((double) sum / n);
    }

    /** A weigh-in that has a weight but nothing fat, water and muscle could be computed from. */
    static boolean weightOnly(Weighings.Weighing w) {
        return w != null && w.centiKg > 0 && !w.hasResistance();
    }

    /** The question when the weight is near neither person: "Doc oder …?" */
    static String askTitle(String first, String second) {
        return first + " oder " + second + "?";
    }

    /**
     * The text under it: the weight just measured and what the answers do. The newest weights of the two are left out
     * on purpose - each sees only their own.
     */
    static String ask(Weighings.Weighing w) {
        return Times.kg(w.kg()) + " – mehr als 5 kg von beiden letzten Messungen entfernt. Wem gehört sie?\n\n"
                + "„Keiner“ verwirft sie, dann wird nichts gespeichert.";
    }

    /** Only one person on and the weight far from hers: "Ist das Doc?" with Ja / Nein. */
    static String askOne(String name) {
        return "Ist das " + name + "?";
    }

    static String askOneText(Weighings.Weighing w) {
        return Times.kg(w.kg()) + " – mehr als 5 kg anders als die letzte Messung.\n\n"
                + "Ja: speichern. Nein: verwerfen, es wird nichts gespeichert.";
    }

    /** The state line after a result, with the person it went to: "Doc: Fertig – gespeichert ✓". */
    static String doneFor(String name, Weighings.Added added, Weighings.Weighing result) {
        return name + ": " + done(added, result);
    }

    /** The same for a weigh-in in two steps: the weight saved at once, then its end (see the four-argument done). */
    static String doneFor(String name, Weighings.Added added, Weighings.Weighing result, boolean last,
                          boolean followUp) {
        return name + ": " + done(added, result, last, followUp);
    }

    /** Long press on a weigh-in in the list: move it to the other person. */
    static String moveQuestion(Weighings.Weighing w, String to) {
        return Times.kg(w.kg()) + " vom " + Times.day(w.time) + ", " + Times.clock(w.time) + " Uhr – zu " + to
                + " verschieben?";
    }

    /** The state line once a result from the scale has been added to the list. */
    static String done(Weighings.Added added, Weighings.Weighing result) {
        return done(added, result, true, false);
    }

    /**
     * The state line for a weigh-in that comes in two steps (ScaleLink, Doc 29.12.2026): {@code last} false = the weight
     * alone, saved at once while the scale still measures ("Gewicht gespeichert – misst Körperfett …" when it made a new
     * row); {@code followUp} = the end of the weigh-in whose weight this connection saved moments ago - it says what the
     * whole weigh-in gave ("Fertig – gespeichert ✓" or "… Körperfett nicht gemessen"), not "ergänzt". Otherwise as
     * {@link #done(Weighings.Added, Weighings.Weighing)}: a reconnect that brings a missing resistance says "ergänzt",
     * one that brings nothing new "war schon gespeichert".
     */
    static String done(Weighings.Added added, Weighings.Weighing result, boolean last, boolean followUp) {
        if (!last) return added == Weighings.Added.NEW ? SAVED_MEASURING : REPEAT;
        if (followUp) return weightOnly(result) ? SAVED_WEIGHT_ONLY : SAVED;
        switch (added) {
            case NEW:
                return weightOnly(result) ? SAVED_WEIGHT_ONLY : SAVED;
            case COMPLETED:
                return weightOnly(result) ? REPEAT : COMPLETED;
            default:
                return REPEAT;
        }
    }

    /**
     * Whether the note under the tiles is the "no fat measured" warning (MainActivity draws it in λ orange). A missing
     * profile keeps priority: without it there would be no fat even with a resistance.
     */
    static boolean fatMissing(Weighings.Weighing last, Profile profile) {
        return profile.complete() && weightOnly(last);
    }

    /** The short form of {@link #when} for the compact bar: "DO 19.11."; empty before the first weigh-in. */
    static String whenShort(Weighings.Weighing w) {
        if (w == null) return "";
        String day = Times.day(w.time);   // "Do 19.11.2026"
        return day.substring(0, day.length() - 4).toUpperCase(Locale.GERMAN);
    }

    /**
     * The note under the tiles for the newest weigh-in ({@code last} null = no weigh-ins yet); "" when all is well - the
     * method and the resistance are under "Messmethode" in the settings (Doc, 20.11.2026: "Nimm den Text ‚Geschätzt aus
     * … Ω Widerstand' raus und tu ihn unter Einstellungen irgendwohin, damit wir da nicht den Platz verschwenden").
     */
    static String note(Weighings.Weighing last, Profile profile) {
        return note(last, profile, false);
    }

    /**
     * The same; {@code measuring}: the scale is still measuring the resistance of {@code last} (its weight is saved at
     * once) - then a weight without one is no warning yet, only "stehen bleiben".
     */
    static String note(Weighings.Weighing last, Profile profile, boolean measuring) {
        if (last == null) return NOTE_EMPTY;
        if (!profile.complete()) return NOTE_PROFILE;
        if (measuring && weightOnly(last)) return NOTE_MEASURING;
        if (fatMissing(last, profile)) return NOTE_NO_FAT;
        if (Double.isNaN(BodyComposition.of(last, profile).fatPercent)) {
            return "Widerstand " + last.ohm + " Ω unplausibel – barfuß, Füße auf die Elektroden?";
        }
        return "";
    }

    /**
     * "Messmethode" in the settings: the newest measured resistance ({@code measured} null = none yet) and where every
     * value on the scale tab comes from.
     */
    static String method(Weighings.Weighing measured) {
        String last = measured == null ? "Noch keine Messung mit Widerstand."
                : "Letzter Widerstand: " + measured.ohm + " Ω" + (measured.hasRawOhm()
                ? " – gemessen " + measured.rawOhm + " Ω, mit dem Faktor der Waage angeglichen" : "")
                + " (" + Times.day(measured.time) + ", " + Times.clock(measured.time) + " Uhr).";
        return last + "\n\n"
                + "Die Waage misst Gewicht und den Widerstand zwischen den Füßen. Daraus geschätzt: Körperfett nach "
                + "Jebb 2000 (eine Formel für Fuß-zu-Fuß-Waagen), Wasser als 73 % der fettfreien Masse, Muskel nach "
                + "Janssen 2000 (eine Schätzung), Fitness nach Gallagher 2000 und ACE. Zur Kontrolle rechnet DocFit "
                + "das Körperfett auch aus BMI, Alter und Geschlecht (Gallagher 2000): liegen beide mehr als 8 Punkte "
                + "auseinander oder unter dem lebenswichtigen Fett, steht „unplausibel – bitte wiederholen“ da.\n\n"
                + "Die Balken in den Kacheln: Körperfett nach Gallagher 2000 für Geschlecht und Alter, Wasser "
                + "die übliche Spanne (kein ärztlicher Grenzwert), Muskel je Größe² nach Janssen 2004, BMI nach WHO, "
                + "Bauch nach WHO 2008 (erhöht ab 94 cm, deutlich ab 102 cm bei Männern; 80 / 88 cm bei Frauen).\n\n"
                + "Bauch/Größe (WHtR) nach Ashwell 2016: unter 0,5 gut, 0,5 bis 0,6 erhöht, ab 0,6 hoch. "
                + "Bauch/Hüfte (WHR) nach WHO 2008: erhöht ab 0,90 (Männer) bzw. 0,85 (Frauen). "
                + "Bauch in der Mitte zwischen unterster Rippe und Beckenkamm messen, Hüfte an der breitesten Stelle, "
                + "im Stehen, nach dem Ausatmen.\n\n"
                + "Schätzwerte, kein Labor. Es zählt der Verlauf – immer gleich messen (morgens, barfuß, nicht direkt "
                + "nach dem Training).";
    }
}
