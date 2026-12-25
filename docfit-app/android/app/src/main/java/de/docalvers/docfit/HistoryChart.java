package de.docalvers.docfit;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.util.TypedValue;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewConfiguration;

import java.lang.ref.WeakReference;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * The course of a value in its detail sheet (Doc, 20.11.2026: "natürlich der Verlauf ... so wie beim Fasten"): the
 * zones of its scale as faint bands behind (φ green, λ orange, Υ red, as in the tiles), solid goal lines with their
 * labels (the waist), the points joined by a line over time (not across days without a measurement, History.joined),
 * the newest one ringed, below as many dates as fit without
 * touching (History.ticks - Doc, 02.12.2026: "ein paar mehr Daten unten") and a few values at the left; from two
 * points on a row under it with lowest, highest, mean and change of the stretch. Drawn on a Canvas in Orbitron and the
 * scheme's colours - no library, no WebView. History works out the data.
 * <p>
 * It answers the finger (Doc, 02.12.2026: "mach die Grafiken hover, interaktiv"), as the web's charts answer the
 * mouse: a tap or a wipe sideways snaps to the nearest measurement in time - a thin vertical line, the point lifted
 * (both series), a small readout with the day, the value and the change from the measurement before, always inside the
 * chart; {@link OnPick} tells the card, whose big number shows the picked value meanwhile. A second tap on the same
 * point, a tap on another chart or the page scrolling lets go; wiping up or down still scrolls the page.
 */
final class HistoryChart extends View {
    /** The picked point's value as the readout writes it ("79,4 kg"); null when the chart lets go. */
    interface OnPick {
        void picked(String value);
    }

    /** The colour of a point by its value - the fitness course: red to green as on the score bar (ScoreBar). */
    interface Tint {
        int color(double value);
    }

    private final Paint zone = new Paint(Paint.ANTI_ALIAS_FLAG), line = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint dot = new Paint(Paint.ANTI_ALIAS_FLAG), ring = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint grid = new Paint(Paint.ANTI_ALIAS_FLAG), label = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint goal = new Paint(Paint.ANTI_ALIAS_FLAG), goalText = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Path path = new Path();
    // a second series in its own colour, e.g. the diastolic under the systolic (Verlauf tab, Doc 26.11.2026)
    private final Paint line2 = new Paint(Paint.ANTI_ALIAS_FLAG), dot2 = new Paint(Paint.ANTI_ALIAS_FLAG);
    // the readout: crosshair, lifted points, the box with its three lines; the row of the stretch under the chart
    private final Paint cross = new Paint(Paint.ANTI_ALIAS_FLAG), lift = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint liftRim = new Paint(Paint.ANTI_ALIAS_FLAG), tipBox = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint tipRim = new Paint(Paint.ANTI_ALIAS_FLAG), tipSmall = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint tipBig = new Paint(Paint.ANTI_ALIAS_FLAG), statLabel = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint statValue = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final RectF box = new RectF();
    private List<History.Point> second;
    private String secondWord;   // null: the second series is the other half of a pair ("128/82"), else its name
    private final int good, border, high;
    private List<History.Point> points;
    private Ranges.Scale scale;
    private List<History.Goal> goals;
    private int decimals;
    private History.Format format;
    private String unit = "";
    private OnPick onPick;
    // a fixed y axis with its marked values (the fitness scale 1..10) instead of one fitted to the points; null: fitted
    private double[] axis, marks;
    private Tint tint;
    private final Paint tintLine = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final ZoneId tz = ZoneId.systemDefault();

    // the picked point (-1: none) and, from the last drawing, where the points stand - for the finger
    private int picked = -1;
    private float[] xs = new float[0];
    private float plotTop, plotBottom;
    private float downX, downY;
    private boolean dragging;
    private int pickedAtDown = -1;
    private final int slop;
    /** the chart that shows a readout, so another one that is touched lets it go */
    private static WeakReference<HistoryChart> current = new WeakReference<>(null);

    HistoryChart(Context context, Typeface face, int lineColor, int textColor, int mutedColor, int cardColor,
                 int good, int border, int high) {
        super(context);
        this.good = good;
        this.border = border;
        this.high = high;
        slop = ViewConfiguration.get(context).getScaledTouchSlop();
        float d = getResources().getDisplayMetrics().density;
        line.setStyle(Paint.Style.STROKE);
        line.setStrokeWidth(2 * d);
        line.setStrokeJoin(Paint.Join.ROUND);
        line.setColor(lineColor);
        dot.setColor(lineColor);
        ring.setStyle(Paint.Style.STROKE);
        ring.setStrokeWidth(2 * d);
        ring.setColor(textColor);
        grid.setColor((mutedColor & 0x00FFFFFF) | 0x33000000);
        grid.setStrokeWidth(Math.max(1, d));
        label.setColor(mutedColor);
        label.setTypeface(face);
        label.setTextSize(sp(10));
        // the goal lines solid, never dashed (Doc, 25.11.2026: "Ich mag dashed generell nicht so sehr"): thinner than the
        // data lines (1 dp against 2) and in the muted ink, yet far stronger than the faint grid (20 % of it)
        goal.setStyle(Paint.Style.STROKE);
        goal.setStrokeWidth(Math.max(1, d));
        goal.setColor((mutedColor & 0x00FFFFFF) | 0xCC000000);
        goalText.setColor(textColor);
        goalText.setTypeface(face);
        goalText.setTextSize(sp(10));
        goalText.setTextAlign(Paint.Align.RIGHT);
        // the goal labels stand on a strip of the card colour, so they read over line and zones
        zone.setColor(cardColor);

        cross.setColor((textColor & 0x00FFFFFF) | 0x73000000);
        cross.setStrokeWidth(Math.max(1, d));
        liftRim.setStyle(Paint.Style.STROKE);
        liftRim.setStrokeWidth(2 * d);
        liftRim.setColor(cardColor);
        tipBox.setColor(cardColor);
        tipRim.setStyle(Paint.Style.STROKE);
        tipRim.setStrokeWidth(Math.max(1, d));
        tipRim.setColor((mutedColor & 0x00FFFFFF) | 0x66000000);
        tipSmall.setColor(mutedColor);
        tipSmall.setTextSize(sp(11.5f));
        tipBig.setColor(textColor);
        tipBig.setTypeface(face);
        tipBig.setTextSize(sp(14));
        statLabel.setColor(mutedColor);
        statLabel.setTypeface(face);
        statLabel.setTextSize(sp(9.5f));
        statLabel.setLetterSpacing(0.06f);
        statLabel.setTextAlign(Paint.Align.CENTER);
        statValue.setColor(textColor);
        statValue.setTypeface(face);
        statValue.setTextSize(sp(13));
        statValue.setTextAlign(Paint.Align.CENTER);
    }

    private float sp(float v) {
        return TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_SP, v, getResources().getDisplayMetrics());
    }

    /** A second series, drawn like the first in {@code color} and taken into both axes; null for none. */
    void setSecond(List<History.Point> points, int color) {
        setSecond(points, color, null);
    }

    /**
     * ... and its name for the readout ({@code word}, e.g. "Ø 7 Tage": a line of its own); null - the two series are
     * one reading, written as a pair ("128/82"). A named one is an average (the steps' 7-day moving average): a
     * stronger, smooth line over the first series, without dots.
     */
    void setSecond(List<History.Point> points, int color, String word) {
        second = points == null || points.isEmpty() ? null : points;
        secondWord = word;
        float d = getResources().getDisplayMetrics().density;
        line2.setStyle(Paint.Style.STROKE);
        line2.setStrokeWidth((word == null ? 2 : 3) * d);
        line2.setStrokeJoin(Paint.Join.ROUND);
        line2.setStrokeCap(Paint.Cap.ROUND);
        line2.setColor(color);
        dot2.setColor(color);
        requestLayout();
        invalidate();
    }

    void setData(List<History.Point> points, Ranges.Scale scale, List<History.Goal> goals, int decimals) {
        this.points = points;
        this.scale = scale;
        this.goals = goals;
        this.decimals = decimals;
        picked = -1;
        StringBuilder s = new StringBuilder("Verlauf:");
        for (History.Point p : points) s.append(' ').append(number(p.value));
        setContentDescription(s);
        requestLayout();
        invalidate();
    }

    /**
     * How the readout and the row under the chart write a value ({@code f}; null: with the axis' decimals) and its unit
     * ("kg", "mmHg"; "" for none).
     */
    void setFormat(History.Format f, String unit) {
        this.format = f;
        this.unit = unit == null ? "" : unit;
        invalidate();
    }

    /**
     * A fixed y axis from {@code lo} to {@code hi} with grid lines and values at {@code marks} (the fitness scale: 1 to
     * 10, whatever the points) instead of one fitted to the points.
     */
    void setAxis(double lo, double hi, double... marks) {
        axis = new double[]{lo, hi};
        this.marks = marks;
        invalidate();
    }

    /**
     * Points coloured by their value, and each piece of line between two blending from the one colour to the other
     * (the fitness course: red to green as on the bar); null: all in the line colour.
     */
    void setTint(Tint t) {
        tint = t;
        tintLine.set(line);
        invalidate();
    }

    /** Who hears of the picked point (the card's big number). */
    void setOnPick(OnPick l) {
        onPick = l;
    }

    /** The surface of the readout's box - the page's, so it stands out from the card. */
    void setTipColor(int color) {
        tipBox.setColor(color);
        invalidate();
    }

    /** The height of the row under the chart (lowest, highest, mean, change), 0 below two points. */
    int statsHeight() {
        if (points == null || points.size() < 2) return 0;
        float d = getResources().getDisplayMetrics().density;
        return Math.round(10 * d + statLabel.getTextSize() + 4 * d + statValue.getTextSize() + 4 * d);
    }

    /** "80,0", "8.000" - German decimal comma and grouping (the steps reach five digits). */
    private String number(double v) {
        return String.format(Locale.GERMANY, "%,." + decimals + "f", v);
    }

    /** A value as the readout and the row write it, without its unit. */
    private String of(double v) {
        return format != null ? format.of(v) : number(v);
    }

    private String withUnit(String s) {
        return unit.isEmpty() ? s : s + " " + unit;
    }

    private int zoneColor(Ranges.Zone z) {
        return z == Ranges.Zone.GOOD ? good : z == Ranges.Zone.BORDER ? border : high;
    }

    @Override
    protected void onDraw(Canvas c) {
        if (points == null || points.isEmpty()) return;
        float d = getResources().getDisplayMetrics().density;
        List<History.Point> all = points;
        if (second != null) {
            all = new ArrayList<>(points);
            all.addAll(second);
        }
        double[] yr = axis != null ? axis : History.yRange(all, goals, History.minSpan(decimals));
        double lo = yr[0], hi = yr[1];
        // room for the values at the left, the dates below and the row of the stretch under them
        float left = Math.max(label.measureText(number(hi)), label.measureText(number(lo)));
        if (marks != null) for (double m : marks) left = Math.max(left, label.measureText(number(m)));   // "10"
        left += 6 * d;
        float chartH = getHeight() - statsHeight();
        float right = getWidth() - 4 * d, top = 4 * d, bottom = chartH - label.getTextSize() - 8 * d;
        float w = right - left, h = bottom - top;
        if (w <= 0 || h <= 0) return;
        plotTop = top;
        plotBottom = bottom;

        // the zones, faint, only where they fall into the axis
        if (scale != null) {
            int keep = zone.getColor();
            for (Ranges.Band b : scale.bands) {
                double a = Math.max(b.from, lo), z = Math.min(b.to, hi);
                if (z <= a) continue;
                zone.setColor((zoneColor(b.zone) & 0x00FFFFFF) | 0x2E000000);
                c.drawRect(left, y(z, lo, hi, top, h), right, y(a, lo, hi, top, h), zone);
            }
            zone.setColor(keep);
        }
        // three values on the axis - or the fixed axis' own marks
        int n = marks != null ? marks.length : 3;
        for (int i = 0; i < n; i++) {
            double v = marks != null ? marks[i] : lo + (hi - lo) * (0.1 + 0.4 * i);
            float y = y(v, lo, hi, top, h);
            c.drawLine(left, y, right, y, grid);
            label.setTextAlign(Paint.Align.RIGHT);
            c.drawText(number(v), left - 4 * d, y + label.getTextSize() / 3, label);
        }
        // the goal lines with their labels at the right
        for (History.Goal g : goals) {
            float y = y(g.value, lo, hi, top, h);
            c.drawLine(left, y, right, y, goal);
            float tw = goalText.measureText(g.label);
            c.drawRect(right - tw - 4 * d, y - goalText.getTextSize() - 3 * d, right, y - 2 * d, zone);
            c.drawText(g.label, right - 2 * d, y - 4 * d, goalText);
        }
        // the points over time (both series on one time axis); a single moment stands in the middle
        long t0 = Long.MAX_VALUE, t1 = Long.MIN_VALUE;
        for (History.Point p : all) {
            t0 = Math.min(t0, p.time);
            t1 = Math.max(t1, p.time);
        }
        // the dots: 3.5 dp, smaller where the points stand closer than about three dots (a point every day, as the
        // steps have, over three months or more) - else they would merge into a band
        int most = Math.max(points.size(), second == null ? 0 : second.size());
        float r = 3.5f * d;
        if (most > 1) r = Math.max(1.5f * d, Math.min(r, 0.35f * w / (most - 1)));
        if (second != null && secondWord == null) series(c, second, line2, dot2, t0, t1, lo, hi, left, top, w, h, r, true);
        float[] last = tint != null ? tinted(c, points, t0, t1, lo, hi, left, top, w, h, r)
                : series(c, points, line, dot, t0, t1, lo, hi, left, top, w, h, r, true);
        if (second != null && secondWord != null) series(c, second, line2, dot2, t0, t1, lo, hi, left, top, w, h, r, false);
        c.drawCircle(last[0], last[1], r + 2 * d, ring);   // the newest
        xs = new float[points.size()];
        for (int i = 0; i < xs.length; i++) xs[i] = x(points.get(i).time, t0, t1, left, w, r);

        // the dates below: as many as fit, each centred under its moment and kept inside the chart
        float base = chartH - 2 * d;
        label.setTextAlign(Paint.Align.CENTER);
        double perDay = t1 == t0 ? 0 : (w - 2 * r) / ((t1 - t0) / (double) Trends.DAY_MS);
        long from = t1 == t0 ? t0 : t0 - (long) (r / perDay * Trends.DAY_MS);
        float monthW = 0;
        for (String m : History.MONTHS) monthW = Math.max(monthW, label.measureText(m + " 2027"));
        for (History.Tick tk : History.ticks(from, t1, perDay, label.measureText("00.00."), monthW, 10 * d, tz)) {
            float half = label.measureText(tk.text) / 2;
            float cx = Math.max(half + d, Math.min(getWidth() - half - d, x(tk.time, t0, t1, left, w, r)));
            c.drawText(tk.text, cx, base, label);
        }

        drawStats(c, chartH, d);
        if (picked >= 0 && picked < points.size()) drawReadout(c, t0, t1, lo, hi, left, top, w, h, r, d);
    }

    /** The row under the chart: lowest, highest, mean and change of the stretch, both series of a pair side by side. */
    private void drawStats(Canvas c, float chartH, float d) {
        if (statsHeight() == 0) return;
        History.Summary a = History.summary(points);
        History.Summary b = second != null && secondWord == null ? History.summary(second) : null;
        String[][] cells = {
                {"MIN", of(a.min) + (b == null ? "" : "/" + of(b.min))},
                {"MAX", of(a.max) + (b == null ? "" : "/" + of(b.max))},
                {"Ø", of(a.mean) + (b == null ? "" : "/" + of(b.mean))},
                {"ÄNDERUNG", signed(a.change) + (b == null ? "" : "/" + signed(b.change))}};
        float cw = getWidth() / 4f, labelBase = chartH + 10 * d + statLabel.getTextSize();
        float valueBase = labelBase + 4 * d + statValue.getTextSize();
        float size = statValue.getTextSize();
        for (int i = 0; i < cells.length; i++) {
            float cx = cw * (i + 0.5f);
            c.drawText(cells[i][0], cx, labelBase, statLabel);
            float tw = statValue.measureText(cells[i][1]);
            if (tw > cw - 4 * d) statValue.setTextSize(size * (cw - 4 * d) / tw);   // never into the next cell
            c.drawText(cells[i][1], cx, valueBase, statValue);
            statValue.setTextSize(size);
        }
    }

    private String signed(double delta) {
        return History.signed(delta, this::of);
    }

    /** The point of the second series at the moment {@code t} (a pair is one reading), null where it has none. */
    private History.Point secondAt(long t) {
        if (second == null) return null;
        for (History.Point q : second) if (q.time == t) return q;
        return null;
    }

    /**
     * The readout of point {@code i}: the day (with the scale's name, if the point has one), the value, [the second
     * series' line,] the change from the one before.
     */
    private List<String> readout(int i) {
        List<String> out = new ArrayList<>();
        History.Point p = points.get(i), prev = i > 0 ? points.get(i - 1) : null;
        History.Point next = i + 1 < points.size() ? points.get(i + 1) : null;
        History.Point q = secondAt(p.time), pq = prev == null ? null : secondAt(prev.time);
        boolean crowded = (prev != null && History.sameDay(prev.time, p.time, tz))
                || (next != null && History.sameDay(next.time, p.time, tz));
        boolean pair = q != null && secondWord == null;
        out.add(History.tipHead(p, System.currentTimeMillis(), crowded, tz));   // "Do 17.12. · Altea"
        out.add(value(i));
        if (q != null && !pair) out.add(secondWord + " " + withUnit(of(q.value)));
        if (prev != null) {
            String ch = signed(p.value - prev.value) + (pair && pq != null ? "/" + signed(q.value - pq.value) : "");
            out.add(withUnit(ch) + " seit " + (History.sameDay(prev.time, p.time, tz)
                    ? Times.clock(prev.time) : History.dayText(prev.time, tz)));
        }
        return out;
    }

    /** The value of point {@code i} as the readout and the card's big number write it ("79,4 kg", "128/82 mmHg"). */
    private String value(int i) {
        History.Point p = points.get(i), q = secondAt(p.time);
        if (p.label != null) return p.label;
        return withUnit(of(p.value) + (q != null && secondWord == null ? "/" + of(q.value) : ""));
    }

    private void drawReadout(Canvas c, long t0, long t1, double lo, double hi, float left, float top, float w, float h,
                             float r, float d) {
        History.Point p = points.get(picked), q = secondAt(p.time);
        float px = x(p.time, t0, t1, left, w, r), py = y(p.value, lo, hi, top, h);
        c.drawLine(px, plotTop, px, plotBottom, cross);
        float lr = r + 2 * d;
        if (q != null) {
            float qy = y(q.value, lo, hi, top, h);
            lift.setColor(dot2.getColor());
            c.drawCircle(px, qy, lr, lift);
            c.drawCircle(px, qy, lr, liftRim);
            py = Math.min(py, qy);
        }
        lift.setColor(tint != null ? tint.color(p.value) : dot.getColor());
        float my = y(p.value, lo, hi, top, h);
        c.drawCircle(px, my, lr, lift);
        c.drawCircle(px, my, lr, liftRim);

        // the box: beside the point, above it when there is room (out from under the finger), always inside the chart
        List<String> lines = readout(picked);
        float pad = 8 * d, gapLine = 2 * d, tw = 0, th = 2 * pad;
        for (int i = 0; i < lines.size(); i++) {
            Paint pt = i == 1 ? tipBig : tipSmall;
            tw = Math.max(tw, pt.measureText(lines.get(i)));
            th += pt.getTextSize() + (i > 0 ? gapLine : 0);
        }
        tw += 2 * pad;
        float bx, by;
        if (py - th - 14 * d >= 0) {
            bx = px - tw / 2;
            by = py - th - 14 * d;
        } else {
            float gap = 24 * d;
            bx = px + gap + tw <= getWidth() ? px + gap : px - gap - tw;
            by = py - th / 2;
        }
        bx = Math.max(0, Math.min(getWidth() - tw, bx));
        by = Math.max(0, Math.min(getHeight() - statsHeight() - th, by));   // over the chart, not its row
        box.set(bx, by, bx + tw, by + th);
        c.drawRoundRect(box, 10 * d, 10 * d, tipBox);
        c.drawRoundRect(box, 10 * d, 10 * d, tipRim);
        float yy = by + pad;
        for (int i = 0; i < lines.size(); i++) {
            Paint pt = i == 1 ? tipBig : tipSmall;
            yy += pt.getTextSize() + (i > 0 ? gapLine : 0);
            // the text's baseline a little above the line's bottom, so descenders stay inside
            c.drawText(lines.get(i), bx + pad, yy - pt.getTextSize() * 0.18f, pt);
        }
    }

    /** The point nearest in time to {@code x} (px). */
    private int nearest(float x) {
        int best = 0;
        for (int i = 1; i < xs.length; i++) if (Math.abs(xs[i] - x) < Math.abs(xs[best] - x)) best = i;
        return best;
    }

    private void pick(int i) {
        HistoryChart other = current.get();
        if (other != null && other != this) other.letGo();
        current = new WeakReference<>(this);
        if (i == picked) return;
        picked = i;
        if (onPick != null) onPick.picked(value(i));
        invalidate();
    }

    /** Lets go of the picked point (the card shows its newest value again). */
    void letGo() {
        if (picked < 0) return;
        picked = -1;
        if (onPick != null) onPick.picked(null);
        invalidate();
    }

    /** Lets go of whatever chart shows a readout - the page scrolled. */
    static void letGoAll() {
        HistoryChart c = current.get();
        if (c != null) c.letGo();
    }

    @Override
    public boolean onTouchEvent(MotionEvent e) {
        if (points == null || points.isEmpty() || xs.length != points.size()) return super.onTouchEvent(e);
        switch (e.getActionMasked()) {
            case MotionEvent.ACTION_DOWN:
                downX = e.getX();
                downY = e.getY();
                dragging = false;
                pickedAtDown = picked;
                pick(nearest(e.getX()));
                return true;
            case MotionEvent.ACTION_MOVE: {
                float dx = Math.abs(e.getX() - downX), dy = Math.abs(e.getY() - downY);
                if (!dragging && dx > slop && dx > dy) {
                    dragging = true;   // sideways: the chart reads, the page does not scroll meanwhile
                    if (getParent() != null) getParent().requestDisallowInterceptTouchEvent(true);
                }
                if (dragging) pick(nearest(e.getX()));
                return true;
            }
            case MotionEvent.ACTION_UP:
                // a second tap on the picked point lets go; otherwise the readout stays until then
                if (!dragging && pickedAtDown >= 0 && pickedAtDown == picked) letGo();
                else performClick();
                return true;
            case MotionEvent.ACTION_CANCEL:
                letGo();   // the page took over (wiping up or down)
                return true;
            default:
                return super.onTouchEvent(e);
        }
    }

    @Override
    public boolean performClick() {
        return super.performClick();
    }

    private static float x(long t, long t0, long t1, float left, float w, float r) {
        return t1 == t0 ? left + w / 2 : left + r + (w - 2 * r) * (t - t0) / (float) (t1 - t0);
    }

    /**
     * One series: the line - broken where a day has no measurement -, then its points ({@code dots} false: an
     * average - the line a smooth curve through its points (History.tangents) and only the points that no line
     * touches); returns where its newest point stands.
     */
    private float[] series(Canvas c, List<History.Point> pts, Paint ln, Paint dt, long t0, long t1, double lo, double hi,
                           float left, float top, float w, float h, float r, boolean dots) {
        path.reset();
        int n = pts.size();
        double[] px = new double[n], py = new double[n];
        for (int i = 0; i < n; i++) {
            px[i] = x(pts.get(i).time, t0, t1, left, w, r);
            py[i] = y(pts.get(i).value, lo, hi, top, h);
        }
        // each run of joined points on its own: a straight line from point to point, or the smooth curve
        for (int a = 0, b; a < n; a = b) {
            for (b = a + 1; b < n && joinedToPrev(pts, b); ) b++;
            path.moveTo((float) px[a], (float) py[a]);
            double[] m = dots ? null : History.tangents(java.util.Arrays.copyOfRange(px, a, b),
                    java.util.Arrays.copyOfRange(py, a, b));
            for (int i = a + 1; i < b; i++) {
                if (m == null) {
                    path.lineTo((float) px[i], (float) py[i]);
                    continue;
                }
                double k = (px[i] - px[i - 1]) / 3;
                path.cubicTo((float) (px[i - 1] + k), (float) (py[i - 1] + m[i - 1 - a] * k),
                        (float) (px[i] - k), (float) (py[i] - m[i - a] * k), (float) px[i], (float) py[i]);
            }
        }
        float lx = n == 0 ? 0 : (float) px[n - 1], ly = n == 0 ? 0 : (float) py[n - 1];
        c.drawPath(path, ln);
        for (int i = 0; i < pts.size(); i++) {
            if (!dots && (joinedToPrev(pts, i) || joinedToPrev(pts, i + 1))) continue;
            History.Point p = pts.get(i);
            c.drawCircle(x(p.time, t0, t1, left, w, r), y(p.value, lo, hi, top, h), r, dt);
        }
        return new float[]{lx, ly};
    }

    /** Whether a line leads from the point before to point {@code i}. */
    private boolean joinedToPrev(List<History.Point> pts, int i) {
        return i > 0 && i < pts.size() && History.joined(pts.get(i - 1).time, pts.get(i).time, tz);
    }

    /**
     * The series in the colours of its values: each piece of line blends from the colour of its start to that of its
     * end, each point in its own; returns where the newest point stands.
     */
    private float[] tinted(Canvas c, List<History.Point> pts, long t0, long t1, double lo, double hi, float left,
                           float top, float w, float h, float r) {
        float lx = 0, ly = 0;
        int lc = 0;
        for (int i = 0; i < pts.size(); i++) {
            History.Point p = pts.get(i);
            float x = x(p.time, t0, t1, left, w, r), y = y(p.value, lo, hi, top, h);
            int col = tint.color(p.value);
            if (joinedToPrev(pts, i)) {
                tintLine.setShader(lc == col ? null : new LinearGradient(lx, ly, x, y, lc, col, Shader.TileMode.CLAMP));
                tintLine.setColor(col);
                c.drawLine(lx, ly, x, y, tintLine);
            }
            lx = x;
            ly = y;
            lc = col;
        }
        tintLine.setShader(null);
        for (History.Point p : pts) {
            dot.setColor(tint.color(p.value));
            c.drawCircle(x(p.time, t0, t1, left, w, r), y(p.value, lo, hi, top, h), r, dot);
        }
        return new float[]{lx, ly};
    }

    private static float y(double v, double lo, double hi, float top, float h) {
        return top + (float) ((hi - v) / (hi - lo)) * h;
    }
}
