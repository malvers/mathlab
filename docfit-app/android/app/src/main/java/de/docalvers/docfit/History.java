package de.docalvers.docfit;

import java.time.Instant;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;
import java.util.Locale;

/**
 * The course of one value over all weigh-ins, for the detail sheets (Doc, 20.11.2026: "Wenn wir mehrere Messungen
 * haben, will ich natürlich den Verlauf sehen, so wie beim Fasten"): the points oldest first, the value's scale (the
 * zones behind the chart, from Ranges), the goal lines for the waist, and the stretch of the y axis. Weigh-ins without
 * the value (no resistance, no waist typed in) are left out. Pure Java, tested in HistoryTest; HistoryChart draws it.
 */
final class History {
    /**
     * One point: the moment of the weigh-in and the value as shown; {@code label} - when not null - is how the readout
     * names it instead of the bare value (a counted set: "12 × 5 kg" for its 12 repetitions); {@code where} - when not
     * null - the name of the scale it came from, which the readout puts behind the day (Doc, 17.12.2026: Dresden and
     * Altea).
     */
    static final class Point {
        final long time;
        final double value;
        final String label, where;

        Point(long time, double value) {
            this(time, value, null);
        }

        Point(long time, double value, String label) {
            this(time, value, label, null);
        }

        Point(long time, double value, String label, String where) {
            this.time = time;
            this.value = value;
            this.label = label;
            this.where = where == null || where.isEmpty() ? null : where;
        }
    }

    /** The name of the scale a weigh-in came from, "" (or null) for none - MainActivity asks Scales. */
    interface ScaleName {
        String of(Weighings.Weighing w);
    }

    /** How a chart writes one value of a series, without its unit ("80,0", "1:34", "8.000"). */
    interface Format {
        String of(double v);
    }

    /** A date under the time axis: the moment it stands at and what it says ("30.11.", "Dez", "2027"). */
    static final class Tick {
        final long time;
        final String text;

        Tick(long time, String text) {
            this.time = time;
            this.text = text;
        }
    }

    /** The line under a chart: lowest, highest, mean and the change from the first to the last point shown. */
    static final class Summary {
        final double min, max, mean, change;

        Summary(double min, double max, double mean, double change) {
            this.min = min;
            this.max = max;
            this.mean = mean;
            this.change = change;
        }
    }

    static final String[] MONTHS = {"Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"};
    private static final String[] WEEKDAYS = {"Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"};
    private static final int[] DAY_STEPS = {1, 2, 3, 4, 5, 7, 14};
    private static final int[] MONTH_STEPS = {1, 2, 3, 6, 12, 24, 60};

    /** A horizontal goal line with its label ("< 94 WHO grün"). */
    static final class Goal {
        final double value;
        final String label;

        Goal(double value, String label) {
            this.value = value;
            this.label = label;
        }
    }

    private History() {
    }

    private static int age(Weighings.Weighing w, Profile p) {
        Calendar c = Calendar.getInstance();
        c.setTimeInMillis(w.time);
        return p.ageIn(c.get(Calendar.YEAR));
    }

    /** The value of one weigh-in as its tile shows it; NaN where it has none. */
    static double value(Weighings.Weighing w, TileInfo.Key k, Profile p) {
        BodyComposition bc = BodyComposition.of(w, p);
        switch (k) {
            case WEIGHT:
                return w.kg();
            case FAT:
                return bc.fatPercent;
            case WATER:
                return bc.waterPercent;
            case MUSCLE:
                return bc.muscleKg;
            case BMI:
                return bc.bmi;
            case WAIST:
                return w.hasWaist() ? w.waistMm / 10.0 : Double.NaN;
            case HIP:
                return w.hasHip() ? w.hipMm / 10.0 : Double.NaN;
            case WHTR: {
                int h = Girths.waistToHeight(w.waistMm, p.heightCm);
                return h > 0 ? h / 100.0 : Double.NaN;
            }
            default: {
                int h = Girths.waistToHip(w.waistMm, w.hipMm);
                return h > 0 ? h / 100.0 : Double.NaN;
            }
        }
    }

    /** The scale of one weigh-in's value (its zones and reading), null where the value has none (HIP) or lacks data. */
    static Ranges.Scale scale(Weighings.Weighing w, TileInfo.Key k, Profile p) {
        double v = value(w, k, p);
        switch (k) {
            case WEIGHT:
                return Ranges.weight(v, p.heightCm);
            case FAT:
                return Ranges.fat(v, p.sex, age(w, p));
            case WATER:
                return Ranges.water(v, p.sex);
            case MUSCLE:
                return Ranges.muscle(v, p.heightCm, p.sex);
            case BMI:
                return Double.isNaN(v) ? null : Ranges.bmi(v);
            case WAIST:
                return Ranges.waist(w.waistMm, p.sex);
            case WHTR:
                return p.hasHeight() ? Ranges.waistToHeight(Girths.waistToHeight(w.waistMm, p.heightCm)) : null;
            case WHR:
                return Ranges.waistToHip(Girths.waistToHip(w.waistMm, w.hipMm), p.sex);
            default:
                return null;   // HIP: no threshold of its own
        }
    }

    /** All weigh-ins that have the value, oldest first ({@code newestFirst} as Weighings keeps them). */
    static List<Point> series(List<Weighings.Weighing> newestFirst, TileInfo.Key k, Profile p) {
        return series(newestFirst, k, p, null);
    }

    /** ... each point named by the scale it came from ({@code scale}; null = no names). */
    static List<Point> series(List<Weighings.Weighing> newestFirst, TileInfo.Key k, Profile p, ScaleName scale) {
        List<Point> out = new ArrayList<>();
        for (int i = newestFirst.size() - 1; i >= 0; i--) {
            Weighings.Weighing w = newestFirst.get(i);
            double v = value(w, k, p);
            if (!Double.isNaN(v)) out.add(new Point(w.time, v, null, scale == null ? null : scale.of(w)));
        }
        return out;
    }

    /**
     * The fitness score (1-10) of every weigh-in that has one, oldest first (Doc, 09.12.2026: "eine Grafik mit dem
     * Fitness-Level, wie der sich entwickelt"): computed for each past weigh-in with exactly the function of the
     * FITNESS card and the weigh-in rows (FitnessScore.of, with the age in the year of that weigh-in), so course, card
     * and list never disagree; the readout names each point like the card ("8 fit"). Weigh-ins without a score (no
     * body fat measured, an implausible one, an incomplete profile) are left out.
     */
    static List<Point> fitness(List<Weighings.Weighing> newestFirst, Profile p) {
        return fitness(newestFirst, p, null);
    }

    /** ... each point named by the scale it came from ({@code scale}; null = no names). */
    static List<Point> fitness(List<Weighings.Weighing> newestFirst, Profile p, ScaleName scale) {
        List<Point> out = new ArrayList<>();
        for (int i = newestFirst.size() - 1; i >= 0; i--) {
            Weighings.Weighing w = newestFirst.get(i);
            int score = FitnessScore.of(w, p).score;
            if (score > 0) {
                out.add(new Point(w.time, score, FitnessScore.label(score), scale == null ? null : scale.of(w)));
            }
        }
        return out;
    }

    /** The first line of a point's readout: its day ({@link #tipDay}), and the scale's name behind it where known. */
    static String tipHead(Point p, long now, boolean clock, ZoneId zone) {
        String day = tipDay(p.time, now, clock, zone);
        return p.where == null ? day : day + " · " + p.where;
    }

    /**
     * The goal lines of the waist chart, from the profile: WHO red (men 102 / women 88 cm), WHO green (94 / 80 cm) and
     * where Bauch/Größe reaches 0.5 (half the height). None for the other values or without the sex.
     */
    static List<Goal> goals(TileInfo.Key k, Profile p) {
        List<Goal> out = new ArrayList<>();
        if (k != TileInfo.Key.WAIST || (p.sex != Profile.MALE && p.sex != Profile.FEMALE)) return out;
        boolean male = p.sex == Profile.MALE;
        double red = male ? Ranges.WAIST_MEN_HIGH : Ranges.WAIST_WOMEN_HIGH;
        double green = male ? Ranges.WAIST_MEN : Ranges.WAIST_WOMEN;
        out.add(new Goal(red, "> " + whole(red) + " WHO rot"));
        out.add(new Goal(green, "< " + whole(green) + " WHO grün"));
        if (p.hasHeight()) {
            double half = p.heightCm * Girths.WHTR_INCREASED / 100.0;
            out.add(new Goal(half, "< " + whole(half) + " Bauch/Größe 0,5"));
        }
        return out;
    }

    /**
     * The stretch of the y axis: the points and the goal lines, at least {@code minSpan} high, with a little room
     * above and below - the zones are drawn only where they fall into it.
     */
    static double[] yRange(List<Point> points, List<Goal> goals, double minSpan) {
        double lo = Double.MAX_VALUE, hi = -Double.MAX_VALUE;
        for (Point pt : points) {
            lo = Math.min(lo, pt.value);
            hi = Math.max(hi, pt.value);
        }
        for (Goal g : goals) {
            lo = Math.min(lo, g.value);
            hi = Math.max(hi, g.value);
        }
        if (lo > hi) return new double[]{0, 1};
        double span = Math.max(hi - lo, minSpan), mid = (lo + hi) / 2;
        lo = Math.min(lo, mid - span / 2);
        hi = Math.max(hi, mid + span / 2);
        double pad = (hi - lo) * 0.12;
        return new double[]{lo - pad, hi + pad};
    }

    /** Decimals of a value on the axis and in the sheet: ratios two, everything else one. */
    static int decimals(TileInfo.Key k) {
        return k == TileInfo.Key.WHTR || k == TileInfo.Key.WHR ? 2 : 1;
    }

    /** The unit after a value ("kg", "%", "cm", "" for BMI and the ratios). */
    static String unit(TileInfo.Key k) {
        switch (k) {
            case WEIGHT:
            case MUSCLE:
                return "kg";
            case FAT:
            case WATER:
                return "%";
            case WAIST:
            case HIP:
                return "cm";
            default:
                return "";
        }
    }

    /** The smallest y stretch for a value: a ratio 0.05, one decimal 2 units, whole numbers 4. */
    static double minSpan(int decimals) {
        return decimals >= 2 ? 0.05 : decimals == 1 ? 2 : 4;
    }

    private static String whole(double v) {
        return String.valueOf(Math.round(v));
    }

    /**
     * The dates under the time axis (Doc, 02.12.2026: "ein paar mehr Daten unten"), as many as fit without touching:
     * {@code from} .. {@code to} the moments at the left and right end, drawn {@code pxPerDay} apart a day;
     * {@code dayLabel} the width of "00.00.", {@code monthLabel} that of the widest month with its year ("Mär 2027"),
     * {@code gap} the least room between two labels. Up to a few weeks a day's date ("30.11.") every 1, 2, 3, 4, 5, 7
     * or 14 days - the smallest step that fits -, counted back from {@code to} at its time of day, so the newest point
     * always has its date right under it; longer stretches the months on their first, every 1, 2, 3 or 6 months, the
     * first one and every January with the year ("Nov 2025", "Jan 2026", "Mär", "Mai"), from 12 months on the years
     * alone. A single moment ({@code to <= from}): its date alone. Oldest first.
     */
    static List<Tick> ticks(long from, long to, double pxPerDay, double dayLabel, double monthLabel, double gap,
                            ZoneId zone) {
        List<Tick> out = new ArrayList<>();
        if (to <= from) {
            out.add(new Tick(to, dayText(to, zone)));
            return out;
        }
        for (int step : DAY_STEPS) {
            if (step * pxPerDay < dayLabel + gap) continue;
            ZonedDateTime anchor = Instant.ofEpochMilli(to).atZone(zone);
            for (int k = 0; ; k++) {
                long t = anchor.minusDays((long) k * step).toInstant().toEpochMilli();
                if (t < from) break;
                out.add(0, new Tick(t, dayText(t, zone)));
            }
            return out;
        }
        int m = MONTH_STEPS[MONTH_STEPS.length - 1];
        for (int s : MONTH_STEPS) {
            if (s * 28 * pxPerDay >= monthLabel + gap) {
                m = s;
                break;
            }
        }
        ZonedDateTime first = Instant.ofEpochMilli(from).atZone(zone).toLocalDate().withDayOfMonth(1).atStartOfDay(zone);
        if (first.toInstant().toEpochMilli() < from) first = first.plusMonths(1);
        for (ZonedDateTime d = first; d.toInstant().toEpochMilli() <= to; d = d.plusMonths(1)) {
            int index = d.getYear() * 12 + d.getMonthValue() - 1;
            if (index % m != 0) continue;
            String month = MONTHS[d.getMonthValue() - 1], year = String.valueOf(d.getYear());
            out.add(new Tick(d.toInstant().toEpochMilli(),
                    m >= 12 ? year : d.getMonthValue() == 1 || out.isEmpty() ? month + " " + year : month));
        }
        return out;
    }

    /** "30.11." */
    static String dayText(long t, ZoneId zone) {
        ZonedDateTime d = Instant.ofEpochMilli(t).atZone(zone);
        return String.format(Locale.ROOT, "%02d.%02d.", d.getDayOfMonth(), d.getMonthValue());
    }

    /**
     * The day of a point in the readout: "Mo 30.11.", with the year when it is not the year of {@code now}
     * ("Mo 30.11.2025"), with the time when {@code clock} - another point the same day - ("Mo 30.11. · 07:12").
     */
    static String tipDay(long t, long now, boolean clock, ZoneId zone) {
        ZonedDateTime d = Instant.ofEpochMilli(t).atZone(zone);
        String s = WEEKDAYS[d.getDayOfWeek().getValue() - 1] + " " + dayText(t, zone);
        if (d.getYear() != Instant.ofEpochMilli(now).atZone(zone).getYear()) s += d.getYear();
        if (clock) s += String.format(Locale.ROOT, " · %02d:%02d", d.getHour(), d.getMinute());
        return s;
    }

    /** Whether the moments {@code a} and {@code b} fall on the same day. */
    static boolean sameDay(long a, long b, ZoneId zone) {
        return Instant.ofEpochMilli(a).atZone(zone).toLocalDate().equals(Instant.ofEpochMilli(b).atZone(zone).toLocalDate());
    }

    /**
     * Whether a chart joins two neighbouring points: on the same day or on two days in a row. With a day without a
     * measurement between them there is no line, the days stay empty (Doc, 25.12.2026: "keinen Verbindungsstrich").
     */
    static boolean joined(long a, long b, ZoneId zone) {
        return Math.abs(java.time.temporal.ChronoUnit.DAYS.between(Instant.ofEpochMilli(a).atZone(zone).toLocalDate(),
                Instant.ofEpochMilli(b).atZone(zone).toLocalDate())) <= 1;
    }

    /**
     * The slopes of a smooth line through the points ({@code x} rising) - the moving average drawn as a curve instead
     * of a zigzag: the monotone cubic of Steffen (1990, Astron. Astrophys. 239:443-450; the same as d3's
     * curveMonotoneX). It never swings above or below its points: a slope of 0 at a highest or lowest point and where
     * the line is flat, inside at most twice the gentler of the two neighbouring stretches; at both ends the slope of
     * the stretch there. Each piece from point i to i + 1 is then the cubic Bézier with the control points a third of
     * the way along each slope. Scaling an axis does not change the curve, so it works on drawn coordinates as well.
     */
    static double[] tangents(double[] x, double[] y) {
        int n = x.length;
        double[] m = new double[n];
        if (n < 2) return m;
        double[] s = new double[n - 1];   // the slope of each stretch
        for (int i = 0; i < n - 1; i++) {
            double h = x[i + 1] - x[i];
            s[i] = h == 0 ? 0 : (y[i + 1] - y[i]) / h;
        }
        m[0] = s[0];
        m[n - 1] = s[n - 2];
        for (int i = 1; i < n - 1; i++) {
            double h0 = x[i] - x[i - 1], h1 = x[i + 1] - x[i];
            double p = h0 + h1 == 0 ? 0 : (s[i - 1] * h1 + s[i] * h0) / (h0 + h1);
            m[i] = (Math.signum(s[i - 1]) + Math.signum(s[i]))
                    * Math.min(Math.min(Math.abs(s[i - 1]), Math.abs(s[i])), 0.5 * Math.abs(p));
        }
        return m;
    }

    /** Lowest, highest, mean and change (last minus first) of the points; null without any. */
    static Summary summary(List<Point> oldestFirst) {
        if (oldestFirst == null || oldestFirst.isEmpty()) return null;
        double lo = Double.MAX_VALUE, hi = -Double.MAX_VALUE, sum = 0;
        for (Point p : oldestFirst) {
            lo = Math.min(lo, p.value);
            hi = Math.max(hi, p.value);
            sum += p.value;
        }
        return new Summary(lo, hi, sum / oldestFirst.size(),
                oldestFirst.get(oldestFirst.size() - 1).value - oldestFirst.get(0).value);
    }

    /**
     * A change with its sign, the amount written by {@code f}: "+0,3", "−0,3" (a real minus sign), "±0,0" where it
     * rounds to nothing.
     */
    static String signed(double delta, Format f) {
        String amount = f.of(Math.abs(delta));
        if (amount.equals(f.of(0))) return "±" + amount;
        return (delta > 0 ? "+" : "\u2212") + amount;
    }
}
