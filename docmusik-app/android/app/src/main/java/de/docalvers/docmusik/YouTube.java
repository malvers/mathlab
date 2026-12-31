package de.docalvers.docmusik;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.SocketTimeoutException;
import java.net.URI;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.Normalizer;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Finding the exact YouTube video for "Artist Title", for the player inside the app (see {@link Player}).
 *
 * The search is the official YouTube Data API v3 (search.list, 100 of the free 10,000 units a day), with the key Doc
 * pastes once into the settings - never in the code, sent as the X-goog-api-key header (so it is in no URL and no
 * error text), and with X-Android-Package / X-Android-Cert, so a key restricted to this app in the Google Cloud
 * console works as well. Only embeddable, syndicated videos available in Germany are asked for; the hits are ranked
 * the way the Mac list server ranks yt-dlp's (~/Documents/musik/skripte/liste-server.py): song title in the video
 * title, the artist's own or "- Topic" channel, no live/lyrics/cover/... unless the song itself says so.
 * Nothing is ever downloaded; youtube.com pages are never read. Plain java.net + org.json, so the JVM tests run the
 * very code the app runs.
 */
final class YouTube {
    static final String SEARCH = "https://www.googleapis.com/youtube/v3/search";
    static final int CONNECT_MS = 10000, TIMEOUT_MS = 15000;
    /** hits asked for per search: one search, the best one plays, the rest wait as "nächster Treffer" */
    static final int MAX_RESULTS = 8;
    static final Pattern ID = Pattern.compile("[A-Za-z0-9_-]{11}");

    /** A failure with a German sentence and a technical detail; {@code stop} = every further lookup fails too. */
    static final class Fail extends Exception {
        final String detail;
        final boolean stop;

        Fail(String message, String detail, boolean stop) {
            super(message);
            this.detail = detail == null ? "" : detail;
            this.stop = stop;
        }
    }

    /** One search hit. */
    static final class Hit {
        final String id, title, channel;
        final boolean live;

        Hit(String id, String title, String channel, boolean live) {
            this.id = id;
            this.title = title == null ? "" : title;
            this.channel = channel == null ? "" : channel;
            this.live = live;
        }

        /** "Video title · Channel", what the ⋯ menu shows */
        String info() {
            return channel.isEmpty() ? title : title.isEmpty() ? channel : title + " · " + channel;
        }
    }

    private YouTube() {
    }

    // ---------- request ----------

    /** The search URL for "Artist Title" - without the key, which goes into a header. */
    static String searchUrl(String query) {
        return SEARCH + "?part=snippet&type=video&videoEmbeddable=true&videoSyndicated=true&regionCode=DE"
                + "&maxResults=" + MAX_RESULTS
                + "&fields=" + enc("items(id/videoId,snippet(title,channelTitle,liveBroadcastContent))")
                + "&q=" + enc(query);
    }

    /** One search that another thread can cut off. */
    static final class Request {
        private volatile HttpURLConnection conn;
        private volatile boolean cancelled;

        void cancel() {
            cancelled = true;
            HttpURLConnection c = conn;
            if (c != null) c.disconnect();
        }

        /**
         * The ranked hits for one song (empty = YouTube has nothing embeddable). Blocking - never on the main thread.
         * {@code pkg} / {@code cert} (SHA-1 of the signing certificate, hex) identify the app to a restricted key.
         */
        List<Hit> search(String artist, String title, String key, String pkg, String cert) throws Fail {
            String q = Song.playQuery(artist, title);
            if (q.isEmpty()) return new ArrayList<>();
            int status;
            String text;
            try {
                HttpURLConnection c = (HttpURLConnection) new URL(searchUrl(q)).openConnection();
                conn = c;
                if (cancelled) throw new IOException("cancelled");
                c.setConnectTimeout(CONNECT_MS);
                c.setReadTimeout(TIMEOUT_MS);
                c.setUseCaches(false);
                c.setRequestProperty("X-goog-api-key", key);
                if (pkg != null && !pkg.isEmpty()) c.setRequestProperty("X-Android-Package", pkg);
                if (cert != null && !cert.isEmpty()) c.setRequestProperty("X-Android-Cert", cert);
                c.setRequestProperty("User-Agent", "DocMusik/1.0 (Android)");
                status = c.getResponseCode();
                InputStream in = status >= 400 ? c.getErrorStream() : c.getInputStream();
                text = in == null ? "" : readAll(in);
            } catch (SocketTimeoutException e) {
                throw new Fail(cancelled ? "Abgebrochen." : "YouTube antwortet nicht.", "", false);
            } catch (IOException e) {
                if (cancelled) throw new Fail("Abgebrochen.", "", false);
                throw new Fail("Keine Verbindung zu YouTube. Ist das Internet an?",
                        Audd.redact(e.toString(), key), false);
            } finally {
                HttpURLConnection c = conn;
                if (c != null) c.disconnect();
                conn = null;
            }
            JSONObject body;
            try {
                body = new JSONObject(text);
            } catch (JSONException e) {
                throw new Fail("YouTube antwortet unverständlich (HTTP " + status + ").", "", false);
            }
            if (status >= 400 || body.has("error")) throw error(status, body, key);
            return rank(artist, title, parse(body));
        }
    }

    // ---------- a whole list for the YouTube app ----------

    /** a temporary playlist takes at most this many videos */
    static final int PLAYLIST_MAX = 50;

    /**
     * The link that YouTube turns into a temporary playlist of these videos (in this order, doubles and broken ids
     * dropped, at most {@link #PLAYLIST_MAX}); null when none is left. Not officially documented by YouTube.
     */
    static String playlistUrl(List<String> ids) {
        java.util.LinkedHashSet<String> ok = new java.util.LinkedHashSet<>();
        for (String id : ids) {
            if (ok.size() < PLAYLIST_MAX && id != null && ID.matcher(id).matches()) ok.add(id);
        }
        return ok.isEmpty() ? null : "https://www.youtube.com/watch_videos?video_ids=" + String.join(",", ok);
    }

    // ---------- answer ----------

    /** The hits of a search.list answer, in YouTube's order; entries without a proper video id are dropped. */
    static List<Hit> parse(JSONObject body) {
        List<Hit> out = new ArrayList<>();
        JSONArray items = body == null ? null : body.optJSONArray("items");
        if (items == null) return out;
        for (int i = 0; i < items.length(); i++) {
            JSONObject it = items.optJSONObject(i);
            if (it == null) continue;
            JSONObject id = it.optJSONObject("id");
            String vid = id == null ? "" : Song.str(id, "videoId");
            if (!ID.matcher(vid).matches()) continue;
            JSONObject sn = it.optJSONObject("snippet");
            String live = sn == null ? "" : Song.str(sn, "liveBroadcastContent");
            out.add(new Hit(vid, sn == null ? "" : unescape(Song.str(sn, "title")),
                    sn == null ? "" : unescape(Song.str(sn, "channelTitle")), !live.isEmpty() && !live.equals("none")));
        }
        return out;
    }

    /** An error answer -> a German sentence; the key never appears in it. */
    static Fail error(int status, JSONObject body, String key) {
        JSONObject err = body == null ? null : body.optJSONObject("error");
        String reason = "", message = err == null ? "" : Song.str(err, "message");
        JSONArray errs = err == null ? null : err.optJSONArray("errors");
        if (errs != null && errs.optJSONObject(0) != null) reason = Song.str(errs.optJSONObject(0), "reason");
        JSONArray details = err == null ? null : err.optJSONArray("details");
        if (details != null) {
            for (int i = 0; i < details.length() && reason.isEmpty(); i++) {
                JSONObject d = details.optJSONObject(i);
                if (d != null) reason = Song.str(d, "reason");
            }
        }
        String all = (reason + " " + message).toLowerCase(Locale.ROOT);
        String d = Audd.redact(("HTTP " + status + (reason.isEmpty() ? "" : " " + reason)
                + (message.isEmpty() ? "" : ": " + message)), key);
        if (d.length() > 200) d = d.substring(0, 197) + "…";
        if (all.contains("quota")) {
            return new Fail("YouTube-Tageskontingent aufgebraucht (100 Suchen am Tag) – morgen geht es weiter. "
                    + "Schon gefundene Videos spielen weiter.", d, true);
        }
        if (all.contains("keyinvalid") || all.contains("api_key_invalid") || all.contains("api key not valid")) {
            return new Fail("Der YouTube-Schlüssel ist ungültig – in den Einstellungen neu einfügen.", d, true);
        }
        if (all.contains("accessnotconfigured") || all.contains("service_disabled") || all.contains("has not been used")) {
            return new Fail("Für diesen Schlüssel ist die „YouTube Data API v3“ nicht aktiviert "
                    + "(Google Cloud Console → APIs → aktivieren).", d, true);
        }
        if (all.contains("blocked") || all.contains("api_key_android_app_blocked")
                || all.contains("api_key_service_blocked") || all.contains("referer")) {
            return new Fail("Der YouTube-Schlüssel ist für diese App gesperrt – Einschränkung in der "
                    + "Google Cloud Console prüfen.", d, true);
        }
        if (status == 429 || status >= 500) {
            return new Fail("YouTube ist gerade überlastet – gleich noch einmal.", d, false);
        }
        return new Fail("YouTube-Suche ging nicht (HTTP " + status + ").", d, false);
    }

    // ---------- ranking (as liste-server.py's rank) ----------

    /** words in a video title that mean "not the record itself" - unless the song title has them too */
    static final String[] NOT_THE_SONG = {"live", "lyrics", "lyric", "letra", "cover", "karaoke", "reaction", "8d",
            "slowed", "sped up", "nightcore", "instrumental", "remix", "reprise", "tutorial", "1 hour", "loop",
            "trailer", "teaser", "interview", "recap", "full album"};

    /** Best first; YouTube's own order breaks ties. */
    static List<Hit> rank(String artist, String title, List<Hit> hits) {
        String t = looseTitle(title);
        String a = looseArtist(artist).replace(" ", "");
        String own = " " + words(title) + " ";
        List<Integer> order = new ArrayList<>();
        int[] score = new int[hits.size()];
        for (int i = 0; i < hits.size(); i++) {
            Hit h = hits.get(i);
            String vt = " " + words(h.title) + " ", ch = words(h.channel);
            boolean topic = ch.endsWith(" topic");
            String base = (topic ? ch.substring(0, ch.length() - 6) : ch).replace(" ", "");
            int s = 0;
            boolean titleOk = t.isEmpty() || vt.contains(" " + t + " ");
            s += titleOk ? 4 : -2;
            if (!a.isEmpty() && !base.isEmpty() && (base.contains(a) || (base.length() >= 3 && a.contains(base)))) {
                s += titleOk ? (topic ? 4 : 3) : 1;   // the artist's channel, but another song: hardly
            }
            for (String w : NOT_THE_SONG) {
                if (vt.contains(" " + w + " ") && !own.contains(" " + w + " ")) {
                    s -= 3;
                    break;
                }
            }
            if (h.live) s -= 6;   // a running (or announced) live stream is never the record
            score[i] = s;
            order.add(i);
        }
        Collections.sort(order, (x, y) -> score[x] != score[y] ? score[y] - score[x] : x - y);
        List<Hit> out = new ArrayList<>();
        for (int i : order) out.add(hits.get(i));
        return out;
    }

    // explicit Unicode classes instead of \w / UNICODE_CHARACTER_CLASS, which Android's regex does not take
    private static final Pattern NON_WORD = Pattern.compile("[^\\p{L}\\p{M}\\p{N}_]+");
    private static final Pattern SPACES = Pattern.compile("[\\s\\p{Z}]+");

    /** build.py's norm: entities decoded, NFKC, case folded, typographic dash/apostrophe plain, spaces collapsed */
    static String norm(String s) {
        String x = Normalizer.normalize(unescape(s == null ? "" : s), Normalizer.Form.NFKC).toLowerCase(Locale.ROOT);
        x = x.replace('’', '\'').replace('–', '-');
        return SPACES.matcher(x).replaceAll(" ").trim();
    }

    static String words(String s) {
        return NON_WORD.matcher(norm(s)).replaceAll(" ").trim();
    }

    /** "Song (Live) [feat. X] - Radio Edit" -> "song" */
    static String looseTitle(String s) {
        String t = norm(s);
        t = t.replaceAll("\\s*[(\\[][^)\\]]*[)\\]]", "");
        t = t.replaceAll("\\s+(feat\\.?|ft\\.?|featuring)\\s.*$", "");
        t = t.replaceAll("\\s+-\\s+.*$", "");
        return NON_WORD.matcher(t).replaceAll(" ").trim();
    }

    /** "Rea Garvey & Imran" -> "rea garvey" */
    static String looseArtist(String s) {
        String a = norm(s);
        a = a.split("\\s*(?:&|,| feat\\.?| ft\\.?| featuring| x | und | and | with )\\s*", 2)[0];
        return NON_WORD.matcher(a).replaceAll(" ").trim();
    }

    // ---------- small helpers ----------

    private static final Pattern ENTITY = Pattern.compile("&(#[0-9]+|#[xX][0-9a-fA-F]+|amp|lt|gt|quot|apos|#39);");

    /** The HTML entities YouTube puts into snippet titles (&amp; &quot; &#39; ...) decoded. */
    static String unescape(String s) {
        if (s == null || s.indexOf('&') < 0) return s == null ? "" : s;
        Matcher m = ENTITY.matcher(s);
        StringBuilder b = new StringBuilder();
        int last = 0;
        while (m.find()) {
            b.append(s, last, m.start());
            String e = m.group(1);
            String r;
            switch (e) {
                case "amp": r = "&"; break;
                case "lt": r = "<"; break;
                case "gt": r = ">"; break;
                case "quot": r = "\""; break;
                case "apos": case "#39": r = "'"; break;
                default:
                    try {
                        int cp = e.startsWith("#x") || e.startsWith("#X") ? Integer.parseInt(e.substring(2), 16)
                                : Integer.parseInt(e.substring(1));
                        r = Character.isValidCodePoint(cp) ? new String(Character.toChars(cp)) : m.group();
                    } catch (NumberFormatException x) {
                        r = m.group();
                    }
            }
            b.append(r);
            last = m.end();
        }
        return b.append(s.substring(last)).toString();
    }

    /**
     * The video id of a pasted link (watch, youtu.be, shorts, embed, live, music.youtube.com, youtube-nocookie) or of
     * a bare 11-character id; null when there is none.
     */
    static String videoId(String raw) {
        String s = raw == null ? "" : raw.trim();
        if (ID.matcher(s).matches()) return s;
        if (s.isEmpty()) return null;
        URI u;
        try {
            u = new URI(s.contains("://") ? s : "https://" + s);
        } catch (Exception e) {
            return null;
        }
        String host = u.getHost() == null ? "" : u.getHost().toLowerCase(Locale.ROOT);
        String path = u.getRawPath() == null ? "" : u.getRawPath();
        String cand = "";
        if (host.equals("youtu.be") || host.equals("www.youtu.be")) {
            String p = path.replaceAll("^/+", "");
            cand = p.contains("/") ? p.substring(0, p.indexOf('/')) : p;
        } else if (host.matches("(?:[a-z0-9-]+\\.)*youtube(?:-nocookie)?\\.com")) {
            String q = u.getRawQuery() == null ? "" : u.getRawQuery();
            for (String kv : q.split("&")) if (kv.startsWith("v=")) cand = kv.substring(2);
            if (cand.isEmpty()) {
                Matcher m = Pattern.compile("^/(?:embed|shorts|live|v)/([^/?#]+)").matcher(path);
                if (m.find()) cand = m.group(1);
            }
        }
        return ID.matcher(cand).matches() ? cand : null;
    }

    static String watchUrl(String id) {
        return "https://www.youtube.com/watch?v=" + id;
    }

    // ---------- "Im Hintergrund hören": hand the song over to YouTube's own app ----------

    static final String PKG_MUSIC = "com.google.android.apps.youtube.music", PKG_YOUTUBE = "com.google.android.youtube";

    /**
     * Where "Im Hintergrund hören" sends the song, best first: {package, url} - YouTube Music, then the YouTube app,
     * then whatever opens the link (package null). With the video the app plays ({@code id}) exactly that video,
     * without one YouTube's own search for "Artist Title".
     *
     * Why hand over instead of playing on: YouTube API Services Developer Policies III.I.9 - API clients must not
     * "create, include, or promote features that play content, including audio or video components, from a
     * background player", i.e. "a player that is not displayed in the page, tab, or screen that the user is viewing"
     * (https://developers.google.com/youtube/terms/developer-policies). So the embedded player pauses when DocMusic
     * leaves the screen (MainActivity.onStop); YouTube's own apps may play on in the background (with Premium).
     */
    static List<String[]> handover(String id, String artist, String title) {
        boolean video = id != null && ID.matcher(id).matches();
        String q = enc(Song.playQuery(artist, title));
        String music = video ? "https://music.youtube.com/watch?v=" + id : "https://music.youtube.com/search?q=" + q;
        String yt = video ? watchUrl(id) : "https://www.youtube.com/results?search_query=" + q;
        List<String[]> out = new ArrayList<>();
        out.add(new String[]{PKG_MUSIC, music});
        out.add(new String[]{PKG_YOUTUBE, yt});
        out.add(new String[]{null, yt});
        return out;
    }

    private static String enc(String s) {
        try {
            return URLEncoder.encode(s, StandardCharsets.UTF_8.name()).replace("+", "%20");
        } catch (java.io.UnsupportedEncodingException e) {
            throw new IllegalStateException(e);   // UTF-8 always exists
        }
    }

    private static String readAll(InputStream in) throws IOException {
        try (InputStream i = in) {
            ByteArrayOutputStream b = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            for (int n; (n = i.read(buf)) > 0; ) b.write(buf, 0, n);
            return b.toString(StandardCharsets.UTF_8.name());
        }
    }
}
