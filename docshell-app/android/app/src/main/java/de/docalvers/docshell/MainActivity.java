package de.docalvers.docshell;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.ConnectivityManager;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.Handler;
import android.os.Looper;
import android.os.ParcelFileDescriptor;
import android.print.PageRange;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.view.View;
import android.view.ViewTreeObserver;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * DocShell - one of Doc's web apps (DocCal, DocDo, DocTagebuch; the flavour sets BuildConfig.START_URL) as a real
 * Android app: a full-screen WebView on the live page instead of a Chrome shortcut with Chrome's badge on the icon
 * (Doc, 29.11.2026: "Ich will eine richtige App.", then "die 3 Apps ... als original native Apps").
 *
 * The page stays the one on Cloudflare Pages, so every deploy reaches the app on its next start. The login (Supabase
 * session) and the guest link's token sit in the WebView's localStorage, which survives restarts and updates (same
 * key, see ../build.sh). Links to other addresses open in the browser. assets/docshell.js adds what a bare WebView
 * lacks: status bar in the page's colour, share sheet, printing, dictation and a back key that closes dialogs first;
 * this class adds file upload, the microphone, full-screen video and (DocTagebuch) hidden system bars.
 * DocDo also has the bell (Bell, BellService in src/docdo; a silent Bell for the other two in src/nobell): a tap on its
 * notification opens the page at that item (EXTRA_BELL -> ?bell=d123).
 */
public class MainActivity extends Activity {
    static final int REQ_FILE = 1;
    static final int REQ_MIC_WEB = 2;
    static final int REQ_MIC_SPEECH = 3;
    static final int REQ_BELL = 4;
    /** the item a bell notification points at: 'd123' (Doc's list), 'o45' (the guest's own) or 'list' */
    static final String EXTRA_BELL = "de.docalvers.docshell.BELL";
    private static final long SPLASH_MAX_MS = 2500;

    private FrameLayout root;
    private WebView web;
    private Uri home;
    private SharedPreferences prefs;
    private Speech speech;
    private String glue;                          // assets/docshell.js
    private ValueCallback<Uri[]> fileCallback;     // a file chooser waiting for its answer
    private PermissionRequest pendingMic;          // a page's microphone request waiting for Android's permission
    private View fullView;                         // a video (or the page) in full screen, over the WebView
    private WebChromeClient.CustomViewCallback fullCallback;
    private boolean ready;                         // the first page is there: the splash screen may go

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        home = Uri.parse(BuildConfig.START_URL);
        prefs = getSharedPreferences("docshell", MODE_PRIVATE);
        glue = asset("docshell.js");

        root = new FrameLayout(this);
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.page_bg));
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);
        holdSplash();
        systemBars();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);    // localStorage: the login, the guest token, drafts, the colour scheme
        // music boxes and YouTube may start from a script once the page was tapped (a WebView would want the tap itself)
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setUserAgentString(s.getUserAgentString() + " DocShell/" + BuildConfig.VERSION_NAME);
        CookieManager.getInstance().setAcceptCookie(true);
        // chrome://inspect on the Mac (USB debugging on the phone) - the standard way to look into the page
        WebView.setWebContentsDebuggingEnabled(true);

        speech = new Speech(this, web);
        web.addJavascriptInterface(new Bridge(), "DocShell");
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());
        web.loadUrl(target(getIntent()));
    }

    /** the address to open: a bell's item, a link to the app's own address (the guest link from Doc's QR code), else the
     *  start page */
    private String target(Intent intent) {
        String bell = bellUrl(intent);
        if (bell != null) return bell;
        Uri u = intent == null ? null : intent.getData();
        if (u != null && Intent.ACTION_VIEW.equals(intent.getAction()) && ours(u)) {
            remember(u);
            return u.toString();
        }
        return startUrl();
    }

    /** A link that opened the app becomes its start page: a personal book (DocTagebuch ?fuer=...) keeps its name, which
     *  only travels in the link. Without its #fragment - a guest token there moves into the page's own storage at once
     *  and is never kept here. A plain link to the address sets the plain start page again. */
    private void remember(Uri u) {
        prefs.edit().putString("start", u.buildUpon().fragment(null).build().toString()).apply();
    }

    static boolean bellItem(String s) {
        return s != null && s.matches("^(list|[do][1-9][0-9]{0,17})$");
    }

    /** A tap on a bell notification: the start page with ?bell=<item> (the page scrolls there and lights it up). Not
     *  remembered as the start page; reopening the app from the recent apps (the same intent once more) opens it plainly. */
    private String bellUrl(Intent intent) {
        if (intent == null || (intent.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return null;
        String item = intent.getStringExtra(EXTRA_BELL);
        if (!bellItem(item)) return null;
        return Uri.parse(startUrl()).buildUpon().appendQueryParameter("bell", item).build().toString();
    }

    /** the page's answer to bellEnable (window.__docshellBell), on the main thread */
    void bellResult(String json) {
        runOnUiThread(() -> web.evaluateJavascript(
                "window.__docshellBell && window.__docshellBell(" + JSONObject.quote(json) + ")", null));
    }

    private String startUrl() {
        String s = prefs.getString("start", null);
        return s != null && ours(Uri.parse(s)) ? s : home.toString();
    }

    /** DocTagebuch (FULLSCREEN): no status and navigation bar, a swipe from the edge shows them for a moment */
    private void systemBars() {
        boolean hide = BuildConfig.FULLSCREEN || fullView != null;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsetsController ic = getWindow().getInsetsController();
            if (ic == null) return;
            if (hide) {
                ic.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                ic.hide(WindowInsets.Type.systemBars());
            } else {
                ic.show(WindowInsets.Type.systemBars());
            }
        } else {
            View d = getWindow().getDecorView();
            int full = View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION;
            d.setSystemUiVisibility(hide ? d.getSystemUiVisibility() | full : d.getSystemUiVisibility() & ~full);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) systemBars();
    }

    private boolean ours(Uri u) {
        return u != null && "https".equals(u.getScheme()) && home.getHost().equalsIgnoreCase(u.getHost());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        String bell = bellUrl(intent);
        if (bell != null) {
            useCache();
            web.loadUrl(bell);
            return;
        }
        if (intent.getData() != null && Intent.ACTION_VIEW.equals(intent.getAction()) && ours(intent.getData())) {
            remember(intent.getData());
            useCache();
            web.loadUrl(intent.getData().toString());
        }
    }

    /** online: always the live page (Cloudflare revalidates it); offline: the last copy, so the app still opens */
    private void useCache() {
        boolean online = false;
        ConnectivityManager cm = getSystemService(ConnectivityManager.class);
        if (cm != null) {
            NetworkCapabilities nc = cm.getNetworkCapabilities(cm.getActiveNetwork());
            online = nc != null && nc.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
        }
        web.getSettings().setCacheMode(online ? WebSettings.LOAD_DEFAULT : WebSettings.LOAD_CACHE_ELSE_NETWORK);
    }

    /** Android 12+ keeps its splash screen (the launcher icon on navy) until the page is there, at most 2.5 s */
    private void holdSplash() {
        final View content = findViewById(android.R.id.content);
        content.getViewTreeObserver().addOnPreDrawListener(new ViewTreeObserver.OnPreDrawListener() {
            @Override
            public boolean onPreDraw() {
                if (!ready) return false;
                content.getViewTreeObserver().removeOnPreDrawListener(this);
                return true;
            }
        });
        new Handler(Looper.getMainLooper()).postDelayed(() -> ready = true, SPLASH_MAX_MS);
    }

    @Override
    protected void onResume() {
        super.onResume();
        useCache();
        web.onResume();   // the page gets visibilitychange "visible" and reloads its entries
    }

    @Override
    protected void onPause() {
        speech.cancelQuietly();
        web.onPause();
        CookieManager.getInstance().flush();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        speech.destroy();
        web.destroy();
        super.onDestroy();
    }

    /** back: first a full-screen video, then what Escape closes in the page, then the page's history, then the app goes
     *  to the background */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (fullView != null) {
            fullCallback.onCustomViewHidden();   // the WebView answers with onHideCustomView
            return;
        }
        web.evaluateJavascript("window.__docshellBack ? window.__docshellBack() : false", closed -> {
            if ("true".equals(closed)) return;
            if (web.canGoBack()) web.goBack();
            else moveTaskToBack(true);   // like Android 12+: the app stays warm, the next start is instant
        });
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        if (request == REQ_FILE) {
            if (fileCallback != null) fileCallback.onReceiveValue(result == RESULT_OK ? chosen(data) : null);
            fileCallback = null;
            return;
        }
        super.onActivityResult(request, result, data);
    }

    private static Uri[] chosen(Intent data) {
        if (data == null) return null;
        ClipData clip = data.getClipData();
        if (clip != null && clip.getItemCount() > 0) {
            Uri[] all = new Uri[clip.getItemCount()];
            for (int i = 0; i < all.length; i++) all[i] = clip.getItemAt(i).getUri();
            return all;
        }
        return data.getData() == null ? null : new Uri[] { data.getData() };
    }

    @Override
    public void onRequestPermissionsResult(int request, String[] permissions, int[] results) {
        boolean granted = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED;
        if (request == REQ_MIC_WEB && pendingMic != null) {
            if (granted) pendingMic.grant(new String[] { PermissionRequest.RESOURCE_AUDIO_CAPTURE });
            else pendingMic.deny();
            pendingMic = null;
        } else if (request == REQ_MIC_SPEECH) {
            speech.onPermission(granted);
        } else if (request == REQ_BELL) {
            Bell.onPermission(this, granted);
        }
    }

    /** status and navigation bar in the page's colour, with dark or light symbols to match */
    private void barColor(int c) {
        getWindow().setStatusBarColor(c);
        getWindow().setNavigationBarColor(c);
        boolean light = Color.luminance(c) > 0.5f;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsetsController ic = getWindow().getInsetsController();
            int both = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                    | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            if (ic != null) ic.setSystemBarsAppearance(light ? both : 0, both);
        } else {
            View d = getWindow().getDecorView();
            int both = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            d.setSystemUiVisibility(light ? d.getSystemUiVisibility() | both : d.getSystemUiVisibility() & ~both);
        }
    }

    /** "#08142a", "#fff" or "rgb(8, 20, 42)" (the pages write getComputedStyle's colour) - null when unreadable */
    static Integer parseColor(String s) {
        if (s == null) return null;
        s = s.trim();
        Matcher m = Pattern.compile("^rgba?\\(\\s*(\\d+)[\\s,]+(\\d+)[\\s,]+(\\d+)").matcher(s);
        if (m.find()) {
            return Color.rgb(Math.min(255, Integer.parseInt(m.group(1))), Math.min(255, Integer.parseInt(m.group(2))),
                    Math.min(255, Integer.parseInt(m.group(3))));
        }
        if (s.matches("^#[0-9a-fA-F]{3}$")) {
            s = "#" + s.charAt(1) + s.charAt(1) + s.charAt(2) + s.charAt(2) + s.charAt(3) + s.charAt(3);
        }
        try {
            return Color.parseColor(s);
        } catch (IllegalArgumentException e) {
            return null;
        }
    }

    private String asset(String name) {
        try (InputStream in = getAssets().open(name)) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            for (int n; (n = in.read(buf)) > 0; ) out.write(buf, 0, n);
            return out.toString(StandardCharsets.UTF_8.name());
        } catch (IOException e) {
            return "";
        }
    }

    /** a link that leaves the app (another address, mail, phone ...) goes to the app Android has for it */
    private void openOutside(Uri u) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE));
        } catch (ActivityNotFoundException ignored) {
            // nothing on the phone opens it: the tap simply does nothing
        }
    }

    private void showOffline(WebView view) {
        String html = "<!doctype html><meta name=viewport content='width=device-width,initial-scale=1'>"
                + "<body style='margin:0;height:100vh;display:flex;flex-direction:column;align-items:center;"
                + "justify-content:center;gap:20px;background:#08142a;color:#f5c242;font:18px sans-serif'>"
                + "<div>Keine Verbindung.</div>"
                + "<a href='" + startUrl() + "' style='padding:12px 28px;border-radius:24px;background:#f5c242;color:#08142a;"
                + "text-decoration:none'>Neu laden</a></body>";
        view.loadDataWithBaseURL(null, html, "text/html", "utf-8", null);
    }

    private final class Client extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri u = request.getUrl();
            if (!request.isForMainFrame()) return false;   // frames inside the page (YouTube) stay where they are
            if (ours(u)) {
                useCache();
                return false;
            }
            openOutside(u);
            return true;
        }

        @Override
        public void onPageCommitVisible(WebView view, String url) {
            ready = true;
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            ready = true;
            if (ours(Uri.parse(url))) view.evaluateJavascript(glue, null);
        }

        @Override
        public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
            if (request.isForMainFrame()) showOffline(view);
        }
    }

    private final class Chrome extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
            if (fileCallback != null) fileCallback.onReceiveValue(null);
            fileCallback = callback;
            // any file: the pages' accept lists mix endings and types (".ics,.zip,text/calendar"), which Android's
            // pickers do not understand - the page checks the file itself
            Intent pick = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
            if (params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) pick.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
            try {
                startActivityForResult(pick, REQ_FILE);
                return true;
            } catch (ActivityNotFoundException e) {
                fileCallback = null;
                return false;
            }
        }

        /** the microphone for the app's own page (getUserMedia); nothing else, and nothing for other addresses */
        @Override
        public void onPermissionRequest(PermissionRequest request) {
            boolean mic = Arrays.asList(request.getResources()).contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE);
            if (!mic || !ours(request.getOrigin())) {
                request.deny();
                return;
            }
            if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                request.grant(new String[] { PermissionRequest.RESOURCE_AUDIO_CAPTURE });
            } else {
                if (pendingMic != null) pendingMic.deny();
                pendingMic = request;
                requestPermissions(new String[] { Manifest.permission.RECORD_AUDIO }, REQ_MIC_WEB);
            }
        }

        @Override
        public void onPermissionRequestCanceled(PermissionRequest request) {
            if (pendingMic == request) pendingMic = null;
        }

        /** full screen (a YouTube video's button, the page's own requestFullscreen): the view goes over the WebView */
        @Override
        public void onShowCustomView(View view, CustomViewCallback callback) {
            if (fullView != null) {
                callback.onCustomViewHidden();
                return;
            }
            fullView = view;
            fullCallback = callback;
            view.setBackgroundColor(Color.BLACK);
            root.addView(view, new FrameLayout.LayoutParams(-1, -1));
            systemBars();
        }

        @Override
        public void onHideCustomView() {
            if (fullView == null) return;
            root.removeView(fullView);
            fullView = null;
            fullCallback = null;
            systemBars();
        }
    }

    /** window.DocShell for assets/docshell.js - called on a WebView thread, so everything hops to the main thread */
    private final class Bridge {
        @JavascriptInterface
        public void themeColor(String color) {
            Integer c = parseColor(color);
            if (c != null) runOnUiThread(() -> barColor(c));
        }

        @JavascriptInterface
        public void share(String title, String text, String url) {
            String body = text.isEmpty() || text.equals(url) ? url : (url.isEmpty() ? text : text + "\n" + url);
            Intent send = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, body);
            if (!title.isEmpty()) send.putExtra(Intent.EXTRA_SUBJECT, title);
            runOnUiThread(() -> startActivity(Intent.createChooser(send, null)));
        }

        @JavascriptInterface
        public void print(String title) {
            runOnUiThread(() -> printPage(title.isEmpty() ? getString(R.string.app_name) : title));
        }

        @JavascriptInterface
        public boolean speechAvailable() {
            return Speech.available(MainActivity.this);
        }

        @JavascriptInterface
        public void speechStart(String lang) {
            runOnUiThread(() -> speech.start(lang));
        }

        @JavascriptInterface
        public void speechStop() {
            runOnUiThread(() -> speech.stop());
        }

        @JavascriptInterface
        public void speechAbort() {
            runOnUiThread(() -> speech.abort());
        }

        /* DocDo's bell (Bell): its state as JSON, switch on (the answer comes as window.__docshellBell(json)), off, and
           Android's notification settings of the app */
        @JavascriptInterface
        public String bellState() {
            return Bell.state(MainActivity.this, null);
        }

        @JavascriptInterface
        public void bellEnable() {
            runOnUiThread(() -> Bell.enable(MainActivity.this));
        }

        @JavascriptInterface
        public void bellDisable() {
            runOnUiThread(() -> Bell.disable(MainActivity.this));
        }

        @JavascriptInterface
        public void bellSettings() {
            runOnUiThread(() -> Bell.openSettings(MainActivity.this));
        }
    }

    /** Android's print dialog for the page as it is now (its print CSS applies); afterprint once the dialog is done */
    private void printPage(String job) {
        PrintManager pm = getSystemService(PrintManager.class);
        if (pm == null) return;
        final PrintDocumentAdapter inner = web.createPrintDocumentAdapter(job);
        pm.print(job, new PrintDocumentAdapter() {
            @Override
            public void onStart() {
                inner.onStart();
            }

            @Override
            public void onLayout(PrintAttributes oldAttr, PrintAttributes newAttr, CancellationSignal cancel,
                                 LayoutResultCallback callback, Bundle extras) {
                inner.onLayout(oldAttr, newAttr, cancel, callback, extras);
            }

            @Override
            public void onWrite(PageRange[] pages, ParcelFileDescriptor dest, CancellationSignal cancel,
                                WriteResultCallback callback) {
                inner.onWrite(pages, dest, cancel, callback);
            }

            @Override
            public void onFinish() {
                inner.onFinish();
                web.evaluateJavascript("window.__docshellAfterPrint && window.__docshellAfterPrint()", null);
            }
        }, null);
    }
}
