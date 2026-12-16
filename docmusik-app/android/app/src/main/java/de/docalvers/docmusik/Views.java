package de.docalvers.docmusik;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.text.TextPaint;
import android.util.TypedValue;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;

/** The three drawn pieces of the screen: the big dial, the level meter and a row of links that wraps. */
final class Views {
    private Views() {
    }

    static float dp(Context c, float v) {
        return v * c.getResources().getDisplayMetrics().density;
    }

    static float sp(Context c, float v) {
        return TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_SP, v, c.getResources().getDisplayMetrics());
    }

    /**
     * The round "Erkennen" button: full orange with navy letters when idle; while listening a card with a progress
     * ring, the seconds left and "Sekunden" under them; while asking AudD a pulsing "Frage AudD …".
     * Size like the web page: min(64 % of the width, 250 dp).
     */
    static final class Dial extends View {
        private final Paint fill = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint track = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint prog = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final TextPaint big = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        private final TextPaint small = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        private final RectF box = new RectF();
        private final int orange, onOrange, card, line, text, muted;
        private String phase = "idle", label = "Erkennen", sub = "";
        private float progress;
        private long pulseStart;

        Dial(Context c, Typeface display, int orange, int onOrange, int card, int line, int text, int muted) {
            super(c);
            this.orange = orange;
            this.onOrange = onOrange;
            this.card = card;
            this.line = line;
            this.text = text;
            this.muted = muted;
            track.setStyle(Paint.Style.STROKE);
            prog.setStyle(Paint.Style.STROKE);
            prog.setStrokeCap(Paint.Cap.ROUND);
            big.setTypeface(display);          // Orbitron Bold, made heavier like the web's weight 900
            big.setTextAlign(Paint.Align.CENTER);
            big.setFakeBoldText(true);
            small.setTextAlign(Paint.Align.CENTER);
            setClickable(true);
            setFocusable(true);
            setContentDescription("Erkennen");
        }

        void set(String phase, String label, String sub, float progress) {
            if (!phase.equals(this.phase) && phase.equals("ask")) pulseStart = System.currentTimeMillis();
            this.phase = phase;
            this.label = label;
            this.sub = sub == null ? "" : sub;
            this.progress = Math.max(0, Math.min(1, progress));
            setContentDescription(phase.equals("idle") ? "Erkennen" : "Abbrechen");
            invalidate();
        }

        @Override
        protected void onMeasure(int wSpec, int hSpec) {
            int avail = MeasureSpec.getSize(wSpec);
            int s = (int) Math.min(avail * 0.64f, dp(getContext(), 250));
            setMeasuredDimension(s, s);
        }

        @Override
        public boolean onTouchEvent(MotionEvent e) {
            // the web's :active scale(.97)
            if (e.getAction() == MotionEvent.ACTION_DOWN) animate().scaleX(0.97f).scaleY(0.97f).setDuration(90).start();
            if (e.getAction() == MotionEvent.ACTION_UP || e.getAction() == MotionEvent.ACTION_CANCEL) {
                animate().scaleX(1f).scaleY(1f).setDuration(120).start();
            }
            return super.onTouchEvent(e);
        }

        @Override
        protected void onDraw(Canvas cv) {
            float w = getWidth(), cx = w / 2f, cy = getHeight() / 2f, r = w / 2f;
            boolean busy = !phase.equals("idle");
            fill.setColor(busy ? card : orange);
            cv.drawCircle(cx, cy, r, fill);
            if (busy) {
                float sw = w * 0.05f;
                track.setStrokeWidth(sw);
                prog.setStrokeWidth(sw);
                track.setColor(line);
                prog.setColor(orange);
                float in = w * 0.04f + sw / 2f;
                box.set(in, in, w - in, w - in);
                cv.drawArc(box, 0, 360, false, track);
                if (progress > 0) cv.drawArc(box, -90, 360 * progress, false, prog);
            }
            if (phase.equals("rec")) {
                big.setColor(text);
                big.setTextSize(Math.min(sp(getContext(), 80), w * 0.3f));
                small.setColor(muted);
                small.setTextSize(sp(getContext(), 17));
                float gap = dp(getContext(), 8);
                float hb = -big.ascent() * 0.82f, hs = small.getTextSize();
                float top = cy - (hb + gap + hs) / 2f;
                cv.drawText(label, cx, top + hb, big);
                if (!sub.isEmpty()) cv.drawText(sub, cx, top + hb + gap + hs * 0.85f, small);
            } else {
                big.setColor(busy ? text : onOrange);
                big.setTextSize(Math.min(sp(getContext(), busy ? 24 : 27), w * (busy ? 0.095f : 0.11f)));
                if (phase.equals("ask")) {
                    // pulse like the web's @keyframes pulse (opacity 1 -> .45 -> 1 in 1.2 s)
                    double t = ((System.currentTimeMillis() - pulseStart) % 1200) / 1200.0;
                    big.setAlpha((int) (255 * (1 - 0.55 * (0.5 - 0.5 * Math.cos(2 * Math.PI * t)))));
                    postInvalidateOnAnimation();
                }
                float fit = w * 0.78f, tw = big.measureText(label);
                if (tw > fit) big.setTextSize(big.getTextSize() * fit / tw);
                cv.drawText(label, cx, cy - (big.ascent() + big.descent()) / 2f, big);
                big.setAlpha(255);
            }
        }
    }

    /** The level bar under the dial: green to orange, -60 dB = empty, 0 dB = full. */
    static final class Meter extends View {
        private final Paint bg = new Paint(Paint.ANTI_ALIAS_FLAG), fg = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF r = new RectF();
        private final int from, to;
        private float level;

        Meter(Context c, int sunken, int from, int to) {
            super(c);
            bg.setColor(sunken);
            this.from = from;
            this.to = to;
        }

        @Override
        protected void onMeasure(int wSpec, int hSpec) {
            int avail = MeasureSpec.getSize(wSpec);
            setMeasuredDimension((int) Math.min(avail * 0.64f, dp(getContext(), 250)), (int) dp(getContext(), 10));
        }

        void set(double db) {
            level = (float) Math.max(0, Math.min(1, (db + 60) / 60));
            invalidate();
        }

        @Override
        protected void onSizeChanged(int w, int h, int ow, int oh) {
            fg.setShader(new LinearGradient(0, 0, w, 0, from, to, Shader.TileMode.CLAMP));
        }

        @Override
        protected void onDraw(Canvas cv) {
            float h = getHeight(), rad = h / 2f;
            r.set(0, 0, getWidth(), h);
            cv.drawRoundRect(r, rad, rad, bg);
            if (level > 0) {
                cv.save();
                cv.clipRect(0, 0, getWidth() * level, h);
                cv.drawRoundRect(r, rad, rad, fg);
                cv.restore();
            }
        }
    }

    /** Children left to right, wrapping into the next line when the width runs out (the web's flex-wrap). */
    static final class Flow extends ViewGroup {
        private final int hGap, vGap;

        Flow(Context c, int hGap, int vGap) {
            super(c);
            this.hGap = hGap;
            this.vGap = vGap;
        }

        @Override
        protected void onMeasure(int wSpec, int hSpec) {
            int max = MeasureSpec.getSize(wSpec) - getPaddingLeft() - getPaddingRight();
            int x = 0, y = 0, rowH = 0, widest = 0;
            for (int i = 0; i < getChildCount(); i++) {
                View ch = getChildAt(i);
                if (ch.getVisibility() == GONE) continue;
                ch.measure(MeasureSpec.makeMeasureSpec(max, MeasureSpec.AT_MOST), MeasureSpec.makeMeasureSpec(0, MeasureSpec.UNSPECIFIED));
                int cw = ch.getMeasuredWidth(), chh = ch.getMeasuredHeight();
                if (x > 0 && x + cw > max) {
                    y += rowH + vGap;
                    x = 0;
                    rowH = 0;
                }
                x += cw + hGap;
                rowH = Math.max(rowH, chh);
                widest = Math.max(widest, x - hGap);
            }
            int h = y + rowH + getPaddingTop() + getPaddingBottom();
            int w = MeasureSpec.getMode(wSpec) == MeasureSpec.EXACTLY ? MeasureSpec.getSize(wSpec)
                    : widest + getPaddingLeft() + getPaddingRight();
            setMeasuredDimension(w, h);
        }

        @Override
        protected void onLayout(boolean changed, int l, int t, int r, int b) {
            int max = r - l - getPaddingLeft() - getPaddingRight();
            int x = 0, y = 0, rowH = 0;
            for (int i = 0; i < getChildCount(); i++) {
                View ch = getChildAt(i);
                if (ch.getVisibility() == GONE) continue;
                int cw = ch.getMeasuredWidth(), chh = ch.getMeasuredHeight();
                if (x > 0 && x + cw > max) {
                    y += rowH + vGap;
                    x = 0;
                    rowH = 0;
                }
                int left = getPaddingLeft() + x, top = getPaddingTop() + y;
                ch.layout(left, top, left + cw, top + chh);
                x += cw + hGap;
                rowH = Math.max(rowH, chh);
            }
        }
    }
}
