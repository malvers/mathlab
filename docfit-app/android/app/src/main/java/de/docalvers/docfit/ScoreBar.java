package de.docalvers.docfit;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Shader;
import android.view.View;

/**
 * The fitness score (FitnessScore) as ten segments from Υ red (1) over λ orange to φ green (10): the segments up to the
 * score are lit, the rest stay dim, so the bar reads at a glance and its colour says how good it is. A mean (the
 * average over all weigh-ins, Doc 09.12.2026) lights its last segment in part: 7,4 = seven segments and 40 % of the
 * eighth.
 */
final class ScoreBar extends View {
    private final int[] colors;
    private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final RectF seg = new RectF();
    private double level;   // 0..10, 0 = nothing lit; a mean lights its last segment in part

    ScoreBar(Context context, int low, int mid, int high) {
        super(context);
        colors = new int[]{low, mid, high};
    }

    void setScore(int s) {
        setLevel(s);
    }

    /** A score or a mean of scores (7.4), 0..10. */
    void setLevel(double v) {
        v = Double.isNaN(v) ? 0 : Math.max(0, Math.min(10, v));
        if (v == level) return;
        level = v;
        setContentDescription(v == 0 ? "" : FitnessScore.number(v) + " von 10");
        invalidate();
    }

    /** The colour of a score on the bar (1 = low, 10 = high), for the number and the word next to it. */
    static int colorFor(int score, int low, int mid, int high) {
        return colorFor((double) score, low, mid, high);
    }

    /** ... of a mean (7.4) or any value on the scale 1..10, between the colours of its neighbours. */
    static int colorFor(double score, int low, int mid, int high) {
        float t = (float) Math.max(0, Math.min(9, score - 1)) / 9f;
        return t < 0.5f ? mix(low, mid, t * 2) : mix(mid, high, (t - 0.5f) * 2);
    }

    private static int mix(int a, int b, float t) {
        int r = 0xFF000000;
        for (int shift = 0; shift < 24; shift += 8) {
            int ca = (a >> shift) & 0xFF, cb = (b >> shift) & 0xFF;
            r |= Math.round(ca + (cb - ca) * t) << shift;
        }
        return r;
    }

    @Override
    protected void onSizeChanged(int w, int h, int oldw, int oldh) {
        paint.setShader(new LinearGradient(0, 0, w, 0, colors, null, Shader.TileMode.CLAMP));
    }

    @Override
    protected void onDraw(Canvas canvas) {
        float w = getWidth(), h = getHeight();
        float gap = h * 0.35f, cell = (w - 9 * gap) / 10, radius = h / 2;
        for (int i = 0; i < 10; i++) {
            float x = i * (cell + gap);
            seg.set(x, 0, x + cell, h);
            double lit = Math.max(0, Math.min(1, level - i));   // 1 = lit, 0 = dim, between: lit in part
            paint.setAlpha(lit >= 1 ? 255 : 46);
            canvas.drawRoundRect(seg, radius, radius, paint);
            if (lit > 0 && lit < 1) {
                canvas.save();
                canvas.clipRect(x, 0, x + (float) (cell * lit), h);
                paint.setAlpha(255);
                canvas.drawRoundRect(seg, radius, radius, paint);
                canvas.restore();
            }
        }
    }
}
