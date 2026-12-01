package de.docalvers.docfit;

import android.animation.ValueAnimator;
import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.os.SystemClock;
import android.view.View;

import java.util.Random;

/**
 * Draws the small fireworks (Fireworks) - one view over all pages of DocFit, gone while nothing plays, so it costs
 * nothing then. Never clickable: a tap falls through to whatever lies under it. Each spark is a short round stroke from
 * where it was a frame ago to where it is (fast at first, a streak; slowed down, a dot), fading out. It plays once,
 * about 2.5 s, and is gone again - never a loop; with Android's "Animationen entfernen" it does not play at all.
 */
final class FireworksView extends View {
    /** gone after this at the latest, whatever happens to the frames */
    private static final long MAX_MS = 3000;

    private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final float px;
    private Fireworks show;
    private long start;

    FireworksView(Context context) {
        super(context);
        px = context.getResources().getDisplayMetrics().density;
        paint.setStyle(Paint.Style.STROKE);
        paint.setStrokeCap(Paint.Cap.ROUND);
        paint.setStrokeWidth(2 * px);
        setClickable(false);
        setFocusable(false);
        setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_NO);
        setVisibility(GONE);
    }

    /** Plays once, the bursts inside the box {@code left, top, right, bottom} (px, this view's coordinates). */
    void play(float left, float top, float right, float bottom, int[] colors) {
        if (!ValueAnimator.areAnimatorsEnabled()) return;   // the phone asks for no animations
        show = new Fireworks(new Random(), left, top, right, bottom, px, colors);
        start = SystemClock.uptimeMillis();
        setVisibility(VISIBLE);
        postInvalidateOnAnimation();
    }

    /** Gone at once (another tab, DocFit in the background). */
    void stop() {
        show = null;
        setVisibility(GONE);
    }

    boolean playing() {
        return show != null;
    }

    @Override
    protected void onDraw(Canvas c) {
        Fireworks f = show;
        if (f == null) return;
        long t = SystemClock.uptimeMillis() - start;
        f.advanceTo(t);
        for (Fireworks.Spark s : f.sparks()) {
            paint.setColor(s.color);
            paint.setAlpha(Math.round(255 * s.alpha()));
            c.drawLine((float) s.lastX, (float) s.lastY, (float) s.x, (float) s.y, paint);
        }
        if (f.done() || t > MAX_MS) {
            post(() -> {
                if (show == f) stop();   // not a newer show started meanwhile
            });
        } else {
            postInvalidateOnAnimation();
        }
    }
}
