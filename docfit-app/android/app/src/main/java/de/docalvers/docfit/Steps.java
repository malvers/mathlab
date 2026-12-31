package de.docalvers.docfit;

import android.content.Context;
import android.content.pm.PackageManager;
import android.health.connect.AggregateRecordsRequest;
import android.health.connect.AggregateRecordsResponse;
import android.health.connect.HealthConnectException;
import android.health.connect.HealthConnectManager;
import android.health.connect.ReadRecordsRequestUsingFilters;
import android.health.connect.ReadRecordsResponse;
import android.health.connect.TimeInstantRangeFilter;
import android.health.connect.datatypes.StepsRecord;
import android.os.Build;
import android.os.OutcomeReceiver;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.Executor;
import java.util.function.Consumer;

/**
 * The steps of the day from Health Connect (Doc, 30.11.2026: a step tile in DocFit), and since the same day the sums
 * of the days before for the "Schritte" tab (readDays, kept in StepDays). Read only while DocFit is open (start and
 * resume, and once a minute while the step tile or the "Schritte" tab is on screen - LiveSteps adds the phone's step
 * sensor in between), never in the background. Only the sums per calendar day leave the phone: StepDays keeps them and
 * Sync sends them to Doc's private storage (docfit_steps, since 04.12.2026), where the web shows them.
 *
 * Health Connect is part of Android from 14 on (API 34) with a Java API of its own (android.health.connect), so DocFit
 * reads it directly: the Jetpack library (androidx.health.connect:connect-client 1.1.0) wraps the same calls in Kotlin
 * coroutines and needs compileSdk 36 with AGP 8.9 - neither fits this plain Java app. Below Android 14 the tile says so.
 *
 * The day's value is Health Connect's own sum (StepsRecord.STEPS_COUNT_TOTAL, which takes one source per stretch of
 * time instead of adding phone and watch twice) from local midnight to now; the means per day come from the stored
 * days of the list ({@link #allMean}, {@link #weekMean}), not from a sum of the week divided by seven.
 */
final class Steps {
    static final String PERMISSION = "android.permission.health.READ_STEPS";
    /** the goal under the number until it can be set (8 000 a day, Doc's tile order 30.11.2026) */
    static final int GOAL = 8000;
    /**
     * from here on small fireworks, once a day (Doc, 01.12.2026: "Bei 10.000 soll es dann noch kleine Mini-Feuerwerke
     * geben") - StepFireworks says when, Fireworks how
     */
    static final int FIREWORKS = 10_000;
    static final int WEEK_DAYS = 7;
    /** the newest records asked for to see up to when Health Connect has the steps */
    private static final int NEWEST = 10;

    interface Callback {
        /**
         * Today's steps from midnight to {@code at} (0 where Health Connect has nothing) and the end of Health
         * Connect's newest step record of today ({@code until}: midnight when there is none - up to there its sum is
         * complete). The mean per day is {@link #weekMean}, from the stored days.
         */
        void onSteps(long today, Instant at, Instant until);

        void onStepsFailed(String why);
    }

    private Steps() {
    }

    /** Whether this Android has Health Connect built in (14 and later). */
    static boolean supported() {
        return Build.VERSION.SDK_INT >= 34;
    }

    static boolean allowed(Context c) {
        return supported() && c.checkSelfPermission(PERMISSION) == PackageManager.PERMISSION_GRANTED;
    }

    /** Local midnight of the day {@code now} falls in. */
    static Instant midnight(Instant now, ZoneId zone) {
        return ZonedDateTime.ofInstant(now, zone).toLocalDate().atStartOfDay(zone).toInstant();
    }

    /** Local midnight {@code days} days before the midnight of {@code now} (a day of a clock change has 23 or 25 h). */
    static Instant daysBefore(Instant now, ZoneId zone, int days) {
        return ZonedDateTime.ofInstant(now, zone).toLocalDate().minusDays(days).atStartOfDay(zone).toInstant();
    }

    /**
     * The stretch of one calendar day: from its local midnight to the next one ({@code [0]} start, {@code [1]} end) -
     * 23 hours on the day summer time begins, 25 on the day it ends. A day of the list of the "Schritte" tab.
     */
    static Instant[] day(LocalDate date, ZoneId zone) {
        return new Instant[]{date.atStartOfDay(zone).toInstant(), date.plusDays(1).atStartOfDay(zone).toInstant()};
    }

    /** The mean per day, rounded. */
    static long mean(long total, int days) {
        return days <= 0 ? 0 : Math.round(total / (double) days);
    }

    /**
     * The steps per day of the {@link #WEEK_DAYS} days up to and with {@code day}, from the stored days (StepDays, the
     * numbers of the list of the "Schritte" tab) - the moving average "⌀ 7 Tage" in Verlauf (Doc, 02.12.2026: "der Tagesdurchschnitt wohl falsch berechnet"). Only days with steps count: a day
     * without a value (not stored, or 0 - before the phone counted, or not given by Health Connect) is left out
     * instead of counting as 0, so it does not pull the mean down. {@code day} itself is in it, today too, as it stands
     * so far - the mean of the days the list shows (Doc, 02.12.2026, on a mean of only the days before: "das stimmt
     * doch nie"). Example (made up): 2.000 today, 4.000, 6.000 and 8.000 on three days before, nothing on the other
     * three: 5.000, not 20.000 / 7 = 2.857. -1 when none of the seven days has steps.
     */
    static long weekMean(Map<LocalDate, Long> stored, LocalDate day) {
        long total = 0;
        int n = 0;
        for (int i = 0; i < WEEK_DAYS; i++) {
            Long s = stored.get(day.minusDays(i));
            if (s == null || s <= 0) continue;
            total += s;
            n++;
        }
        return n == 0 ? -1 : mean(total, n);
    }

    /**
     * The steps per day of all stored days, today with them as it stands so far - "⌀ 7.420 · 41 Tage" on the
     * "Schritte" tab (Doc, 25.12.2026: "den Tagesdurchschnitt über alle", "in der Anzeige von Schritte heute ... den
     * Gesamtdurchschnitt"). Days without steps are left out as in {@link #weekMean}; -1 without any.
     */
    static long allMean(Map<LocalDate, Long> stored) {
        long total = 0;
        int n = 0;
        for (Long s : stored.values()) {
            if (s == null || s <= 0) continue;
            total += s;
            n++;
        }
        return n == 0 ? -1 : mean(total, n);
    }

    /**
     * How many days {@link #allMean} is taken from: the stored days with steps, today with them once it has some
     * (Doc, 25.12.2026: "wie viele Tage das sind"); a day without steps (not stored, or 0) does not count.
     */
    static int allDays(Map<LocalDate, Long> stored) {
        int n = 0;
        for (Long s : stored.values()) if (s != null && s > 0) n++;
        return n;
    }

    /**
     * "1 Tag", "41 Tage" - how many days a mean is over; on the "Schritte" tab after the mean: "⌀ 7.420 · 41 Tage"
     * (Doc, 25.12.2026: "nur ein Durchschnittszeichen ... und dann die Zahl dahinter", "wie viele Tage das sind").
     */
    static String daysText(int days) {
        return number(days) + (days == 1 ? " Tag" : " Tage");
    }

    /** Whether {@code n} steps reach the day's goal (8.000 counts) - the one place for "Ziel erreicht". */
    static boolean reached(long n) {
        return n >= GOAL;
    }

    /** How much of the goal {@code n} steps are, in whole percent, cut (7.990 is 99 %, not yet 100 %). */
    static int ofGoal(long n) {
        return n <= 0 ? 0 : (int) Math.min(100, n * 100 / GOAL);
    }

    /**
     * The walking step length per height (Doc, 30.11.2026: "auch die Strecke mitgerechnet" - from his height in the
     * profile): the pedometers' usual rule of thumb, step length = 0.415 x
     * height for men, 0.413 x height for women (the default of step counters and fitness trackers - Fitbit takes it
     * from height and sex too). No primary study gives these two numbers; they fit what gait studies measure at the
     * preferred walking speed (step length about 0.41-0.45 of the height, e.g. Samson et al. 2001, Aging Clin Exp Res
     * 13:16-21, doi 10.1007/BF03351489). Without a sex in the profile the mean of both.
     */
    static final double STEP_PER_HEIGHT_MEN = 0.415, STEP_PER_HEIGHT_WOMEN = 0.413;

    /**
     * The step length in metres from the profile (height and sex, entered under the gear › Profil, only on the
     * phone); 0 without a height - then DocFit shows no distance rather than guessing one.
     */
    static double stepLength(Profile p) {
        if (p == null || !p.hasHeight()) return 0;
        double f = p.sex == Profile.MALE ? STEP_PER_HEIGHT_MEN : p.sex == Profile.FEMALE ? STEP_PER_HEIGHT_WOMEN
                : (STEP_PER_HEIGHT_MEN + STEP_PER_HEIGHT_WOMEN) / 2;
        return p.heightCm * f / 100.0;
    }

    /** The distance of {@code steps} steps of {@code stepM} metres, in km. */
    static double km(long steps, double stepM) {
        return steps <= 0 || stepM <= 0 ? 0 : steps * stepM / 1000.0;
    }

    /** "≈ 5,3 km" - one decimal, German comma; "" without a step length (no height in the profile). */
    static String kmText(long steps, double stepM) {
        return stepM <= 0 ? "" : String.format(Locale.GERMANY, "≈ %.1f km", km(steps, stepM));
    }

    /**
     * The calories of the steps (Doc, 01.12.2026: "Kannst du noch die Kalorien mit ausrechnen?") - NET kcal, only what
     * the walking burns on top of resting, from the horizontal term of ACSM's walking equation (ACSM's Guidelines for
     * Exercise Testing and Prescription, metabolic equations: VO2 = 0.1 x speed + 1.8 x speed x grade + 3.5, in
     * mL O2/kg/min with the speed in m/min). Its first term, 0.1 mL O2 per kg and metre, is the cost of the distance
     * itself; with ACSM's 5 kcal per litre of O2 that is 0.1 x 1000 / 1000 x 5 = 0.5 kcal per kg and km - the familiar
     * "net about 0.5 kcal/kg/km" of walking on the level. Checked against measurement: ACSM's equation predicted the
     * cost of walking 1600 m within about 4 % (Hall et al. 2004, Med Sci Sports Exerc 36:2128-2134, doi
     * 10.1249/01.mss.0000147584.87788.0e).
     *
     * Net, not gross: the resting term (+3.5 = 1 MET) runs per minute and needs the walking time, which a day's sum of
     * steps does not have - and it is burned anyway, walking or not. So these kcal are NOT comparable with the day
     * totals of Google Fit or Health Connect, which include the basal metabolic rate. Limits of the estimate: the
     * equation holds for 50-100 m/min (3-6 km/h, everyday walking); hills and stairs (the grade term) and brisk walking
     * above that cost more, so it rather underestimates.
     */
    static final double O2_ML_PER_KG_M = 0.1, KCAL_PER_L_O2 = 5.0;
    static final double KCAL_PER_KG_KM = O2_ML_PER_KG_M * KCAL_PER_L_O2;   // = 0.5

    /** The net kcal of {@code steps} steps of {@code stepM} metres for a body of {@code kg}; 0 when one is missing. */
    static double kcal(long steps, double stepM, double kg) {
        return kg <= 0 ? 0 : KCAL_PER_KG_KM * kg * km(steps, stepM);
    }

    /**
     * "≈ 261 kcal", whole kcal with German grouping ("≈ 1.307 kcal"); "" without a step length (no height in the
     * profile) or without a weight (no weigh-in yet) - DocFit shows no kcal rather than guessing a body.
     */
    static String kcalText(long steps, double stepM, double kg) {
        return stepM <= 0 || kg <= 0 ? "" : "≈ " + number(Math.round(kcal(steps, stepM, kg))) + " kcal";
    }

    /** The label where there is room: "≈ 261 kcal (Gehen)" - the walking's own kcal, not the day's total. */
    static String kcalLabelled(long steps, double stepM, double kg) {
        String k = kcalText(steps, stepM, kg);
        return k.isEmpty() ? "" : k + " (Gehen)";
    }

    /**
     * What is missing for the kcal, said instead of a made-up number: the weight first (no weigh-in yet), then the
     * height (the step length); "" when both are there.
     */
    static String kcalHint(double stepM, double kg) {
        if (kg <= 0) return "kcal (Gehen): Gewicht fehlt – einmal auf die Waage";
        if (stepM <= 0) return "kcal (Gehen): Größe fehlt – Zahnrad › Profil";
        return "";
    }

    /**
     * The weight for the kcal of {@code day}: the newest weigh-in made before that day ended (today: simply the newest
     * one), so an old day keeps the weight of its time; for a day before the first weigh-in the first one. 0 without
     * any weigh-in. The list's order does not matter. The weights come from the phone's list, never from the code.
     */
    static double weightOn(List<Weighings.Weighing> weighings, LocalDate day, ZoneId zone) {
        if (weighings == null || day == null) return 0;
        long end = day.plusDays(1).atStartOfDay(zone).toInstant().toEpochMilli();
        Weighings.Weighing before = null, first = null;
        for (Weighings.Weighing w : weighings) {
            if (w == null || w.centiKg <= 0) continue;
            if (w.time < end && (before == null || w.time > before.time)) before = w;
            if (first == null || w.time < first.time) first = w;
        }
        Weighings.Weighing pick = before != null ? before : first;
        return pick == null ? 0 : pick.kg();
    }

    /** "7.432", "12.345" - German grouping, as everywhere in DocFit. */
    static String number(long n) {
        return String.format(Locale.GERMANY, "%,d", n);
    }

    /**
     * Reads today, answers on {@code main} (the UI thread). Call only with the permission granted and on Android 14
     * or later.
     */
    static void read(Context c, Executor main, Callback cb) {
        if (!supported()) {
            cb.onStepsFailed("Schritte erst ab Android 14");
            return;
        }
        HealthConnectManager hc = c.getSystemService(HealthConnectManager.class);
        if (hc == null) {
            cb.onStepsFailed("Health Connect fehlt");
            return;
        }
        Instant now = Instant.now();
        ZoneId zone = ZoneId.systemDefault();
        Instant today = midnight(now, zone);
        // the sum first, then up to when the records reach: a record written in between makes the tile lag a moment,
        // the other way round its steps would count twice (in the sum and again by the step sensor)
        sum(hc, main, today, now, (dayTotal, dayError) -> {
            if (dayError != null) {
                cb.onStepsFailed(dayError);
                return;
            }
            until(hc, main, today, now, until -> cb.onSteps(dayTotal, now, until));
        });
    }

    /** The answer of {@link #readDays}: the days Health Connect answered for, each with its sum. */
    interface DaysCallback {
        void onDays(Map<LocalDate, Long> steps);
    }

    /**
     * Health Connect's sum for each of {@code days} (finished calendar days, StepDays.toRead), from local midnight to
     * local midnight ({@link #day}); answers once on {@code main} when all are in. A day whose read fails is left out
     * (e.g. older than Health Connect lets DocFit read) - StepDays keeps what it has for it. Call only with the
     * permission granted and on Android 14 or later.
     */
    static void readDays(Context c, Executor main, List<LocalDate> days, ZoneId zone, DaysCallback cb) {
        Map<LocalDate, Long> out = new HashMap<>();
        HealthConnectManager hc = supported() ? c.getSystemService(HealthConnectManager.class) : null;
        if (hc == null || days.isEmpty()) {
            main.execute(() -> cb.onDays(out));
            return;
        }
        int[] left = {days.size()};
        for (LocalDate d : days) {
            Instant[] span = day(d, zone);
            sum(hc, main, span[0], span[1], (total, error) -> {
                if (error == null) out.put(d, total);
                if (--left[0] == 0) cb.onDays(out);
            });
        }
    }

    /**
     * Up to when Health Connect has steps of today: the latest end among its newest records (by start), at most
     * {@code to}; {@code from} when there is none. Should the read fail, {@code to} - the sum then counts as complete,
     * the tile lags rather than counting a step twice.
     */
    private static void until(HealthConnectManager hc, Executor main, Instant from, Instant to, Consumer<Instant> then) {
        ReadRecordsRequestUsingFilters<StepsRecord> request = new ReadRecordsRequestUsingFilters.Builder<>(StepsRecord.class)
                .setTimeRangeFilter(new TimeInstantRangeFilter.Builder().setStartTime(from).setEndTime(to).build())
                .setAscending(false)
                .setPageSize(NEWEST)
                .build();
        try {
            hc.readRecords(request, main, new OutcomeReceiver<ReadRecordsResponse<StepsRecord>, HealthConnectException>() {
                @Override
                public void onResult(ReadRecordsResponse<StepsRecord> r) {
                    Instant end = from;
                    for (StepsRecord s : r.getRecords()) if (s.getEndTime().isAfter(end)) end = s.getEndTime();
                    then.accept(end.isAfter(to) ? to : end);
                }

                @Override
                public void onError(HealthConnectException e) {
                    then.accept(to);
                }
            });
        } catch (RuntimeException e) {   // e.g. the permission was taken back meanwhile
            then.accept(to);
        }
    }

    private interface Sum {
        void done(long total, String error);
    }

    private static void sum(HealthConnectManager hc, Executor main, Instant from, Instant to, Sum then) {
        AggregateRecordsRequest<Long> request = new AggregateRecordsRequest.Builder<Long>(
                new TimeInstantRangeFilter.Builder().setStartTime(from).setEndTime(to).build())
                .addAggregationType(StepsRecord.STEPS_COUNT_TOTAL)
                .build();
        try {
            hc.aggregate(request, main, new OutcomeReceiver<AggregateRecordsResponse<Long>, HealthConnectException>() {
                @Override
                public void onResult(AggregateRecordsResponse<Long> r) {
                    Long n = r.get(StepsRecord.STEPS_COUNT_TOTAL);
                    then.done(n == null ? 0 : n, null);
                }

                @Override
                public void onError(HealthConnectException e) {
                    then.done(0, "Health Connect: " + e.getMessage());
                }
            });
        } catch (RuntimeException e) {   // e.g. the permission was taken back meanwhile
            then.done(0, "Health Connect: " + e.getMessage());
        }
    }
}
