package de.docalvers.docmusik;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Bitmap;
import android.os.Handler;
import android.os.Looper;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

/**
 * The YouTube player inside the app: a plain Android WebView with YouTube's IFrame Player API (assets/player.html),
 * the same one-player-for-everything as the Mac list page - loadVideoById per song, state and errors back to the app.
 *
 * No library: this is what android-youtube-player (PierfrancescoSoffritti, MIT) does inside, too - the page is loaded
 * with loadDataWithBaseURL("https://" + app id), which YouTube requires as Referer for embeds in apps (without it:
 * error 152/153), and the same value goes in as the player's origin.
 * Terms: the player stays visible (at least 200 x 200 dp, nothing over it), plays only while the app is in front
 * (MainActivity pauses it in onStop - Developer Policies III.I.9, no background player, see YouTube.handover; the
 * background is YouTube Music's job), YouTube's own controls and logo stay, nothing is downloaded or split off.
 */
final class Player {
    /** what the page reports; numbers as in the IFrame API (state: -1 unstarted, 0 ended, 1 playing, 2 paused, 3 buffering, 5 cued) */
    interface Listener {
        void onPlayerReady();

        void onPlayerState(int state);

        void onPlayerError(int code);

        void onPlayerApiFailed();
    }

    final WebView web;
    private final Listener listener;
    private final Handler main = new Handler(Looper.getMainLooper());
    private boolean ready, dead, crashed;
    private String pending;
    private boolean pendingPlay;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    Player(Activity a, Listener l) {
        listener = l;
        web = new WebView(a);
        web.setBackgroundColor(0xFF000000);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);                    // the IFrame player keeps its settings there
        s.setMediaPlaybackRequiresUserGesture(false);    // the tap on "YouTube" is a native one, the page must start
        s.setSupportMultipleWindows(false);              // YouTube logo / title: one navigation, caught below
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        // numbers only; the object is visible to the YouTube frame too, which is harmless for these four
        web.addJavascriptInterface(new Bridge(), "DocMusik");
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public Bitmap getDefaultVideoPoster() {
                // black instead of Android's grey play icon before the first frame
                return Bitmap.createBitmap(1, 1, Bitmap.Config.RGB_565);
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (!r.isForMainFrame()) return false;
                // a tap on YouTube's logo or title in the player: that page opens outside (YouTube app/browser),
                // the player page itself stays
                try {
                    a.startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl()));
                } catch (ActivityNotFoundException ignored) {
                    // nothing to open it with
                }
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                // the page's renderer crashed or was killed: this player is gone, the next song makes a new one
                dead = true;
                crashed = true;
                main.post(() -> listener.onPlayerApiFailed());
                return true;
            }
        });
        String origin = "https://" + a.getPackageName();
        String html = page(a).replace("__ORIGIN__", origin);
        web.loadDataWithBaseURL(origin + "/", html, "text/html", "utf-8", null);
    }

    /**
     * This video into the player (11 characters, checked here as well) - at once, or as soon as the player is ready.
     * {@code play} false = only cued (thumbnail, waits for ▶): used while the app is not on the screen.
     */
    void load(String id, boolean play) {
        if (id == null || !YouTube.ID.matcher(id).matches()) return;
        if (ready) {
            js((play ? "load('" : "cue('") + id + "')");
        } else {
            pending = id;
            pendingPlay = play;
        }
    }

    void pause() {
        pendingPlay = false;   // a video still waiting for the player is then only cued
        if (ready) js("pause()");
    }

    void play() {
        if (ready) js("play()");
    }

    void stop() {
        pending = null;
        if (ready) js("stop()");
    }

    void onPause() {
        if (!dead) web.onPause();
    }

    void onResume() {
        if (!dead) web.onResume();
    }

    void destroy() {
        dead = true;
        if (!crashed) {   // after a renderer crash the WebView may only be destroyed
            web.stopLoading();
            web.loadUrl("about:blank");
            web.removeJavascriptInterface("DocMusik");
        }
        web.destroy();
    }

    private void js(String call) {
        if (!dead) web.evaluateJavascript(call, null);
    }

    /** JavaScript calls come in on WebView's own thread: everything goes to the main thread. */
    private final class Bridge {
        @JavascriptInterface
        public void ready(int unused) {
            main.post(() -> {
                if (dead) return;
                ready = true;
                String p = pending;
                pending = null;
                if (p != null) js((pendingPlay ? "load('" : "cue('") + p + "')");
                listener.onPlayerReady();
            });
        }

        @JavascriptInterface
        public void state(int s) {
            main.post(() -> {
                if (!dead) listener.onPlayerState(s);
            });
        }

        @JavascriptInterface
        public void error(int code) {
            main.post(() -> {
                if (!dead) listener.onPlayerError(code);
            });
        }

        @JavascriptInterface
        public void apiFailed(int unused) {
            main.post(() -> {
                if (!dead) listener.onPlayerApiFailed();
            });
        }
    }

    private static String page(Activity a) {
        try (InputStream in = a.getAssets().open("player.html")) {
            ByteArrayOutputStream b = new ByteArrayOutputStream();
            byte[] buf = new byte[4096];
            for (int n; (n = in.read(buf)) > 0; ) b.write(buf, 0, n);
            return b.toString(StandardCharsets.UTF_8.name());
        } catch (IOException e) {
            throw new IllegalStateException("assets/player.html missing", e);
        }
    }
}
