package de.docalvers.docmusik;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * One hit: what the screen shows and what the history keeps. The stored shape is the web page's
 * ({t, title, artist, album, release, label, timecode, links: [[name, url], ...]}).
 */
final class Song {
    final long t;
    final String title, artist, album, release, label, timecode;
    /** [name, url] pairs, the YouTube search always first */
    final List<String[]> links;

    Song(long t, String title, String artist, String album, String release, String label, String timecode,
         List<String[]> links) {
        this.t = t;
        this.title = title;
        this.artist = artist;
        this.album = album;
        this.release = release;
        this.label = label;
        this.timecode = timecode;
        this.links = links;
    }

    /** From one AudD result object (with return=apple_music,spotify,deezer). */
    static Song fromAudd(JSONObject r, long now) {
        String title = str(r, "title"), artist = str(r, "artist");
        List<String[]> links = new ArrayList<>();
        // YouTube: the stored link is the search (the web page's shape, and the ⋯ menu's last resort); a tap in the
        // app plays the song in the app's own player instead (MainActivity.playFrom) - nothing is ever downloaded
        links.add(new String[]{YOUTUBE, youtubeSearch(artist, title)});
        JSONObject sp = r.optJSONObject("spotify");
        JSONObject spUrls = sp == null ? null : sp.optJSONObject("external_urls");
        addSafe(links, "Spotify", spUrls == null ? "" : str(spUrls, "spotify"));
        JSONObject am = r.optJSONObject("apple_music");
        addSafe(links, "Apple Music", am == null ? "" : str(am, "url"));
        JSONObject dz = r.optJSONObject("deezer");
        addSafe(links, "Deezer", dz == null ? "" : str(dz, "link"));
        addSafe(links, "lis.tn", str(r, "song_link"));
        return new Song(now, title, artist, str(r, "album"), str(r, "release_date"), str(r, "label"),
                str(r, "timecode"), links);
    }

    JSONObject toJson() throws JSONException {
        JSONObject o = new JSONObject();
        o.put("t", t);
        o.put("title", title);
        o.put("artist", artist);
        o.put("album", album);
        o.put("release", release);
        o.put("label", label);
        o.put("timecode", timecode);
        JSONArray ls = new JSONArray();
        for (String[] l : links) ls.put(new JSONArray().put(l[0]).put(l[1]));
        o.put("links", ls);
        return o;
    }

    static Song fromJson(JSONObject o) {
        List<String[]> links = new ArrayList<>();
        JSONArray ls = o.optJSONArray("links");
        if (ls != null) {
            for (int i = 0; i < ls.length(); i++) {
                JSONArray l = ls.optJSONArray(i);
                if (l != null && l.length() >= 2 && safeUrl(l.optString(1))) {
                    links.add(new String[]{l.optString(0), l.optString(1)});
                }
            }
        }
        return new Song(o.optLong("t"), str(o, "title"), str(o, "artist"), str(o, "album"), str(o, "release"),
                str(o, "label"), str(o, "timecode"), links);
    }

    // ---------- history: a JSON array, newest first ----------

    static final int HISTORY_MAX = 1000;

    static List<Song> parseHistory(String json) {
        List<Song> out = new ArrayList<>();
        if (json == null || json.isEmpty()) return out;
        try {
            JSONArray a = new JSONArray(json);
            for (int i = 0; i < a.length(); i++) {
                JSONObject o = a.optJSONObject(i);
                if (o != null) out.add(fromJson(o));
            }
        } catch (JSONException e) {
            // a broken store starts over rather than crashing the app
        }
        return out;
    }

    /** The history with {@code s} put in front, cut to {@link #HISTORY_MAX}, as JSON. */
    static String prepend(String json, Song s) throws JSONException {
        List<Song> h = parseHistory(json);
        h.add(0, s);
        JSONArray a = new JSONArray();
        for (int i = 0; i < h.size() && i < HISTORY_MAX; i++) a.put(h.get(i).toJson());
        return a.toString();
    }

    // ---------- formatting (same as the web page) ----------

    /** The name of the YouTube link, in the history as on the web page. */
    static final String YOUTUBE = "YouTube";

    /** "Artist Title" - what YouTube is asked for, by the search link and by the app's video search alike. */
    static String playQuery(String artist, String title) {
        return ((artist == null ? "" : artist.trim()) + " " + (title == null ? "" : title.trim())).trim();
    }

    /** True for the YouTube link of an entry - played in the app on a tap instead of opening the search. */
    static boolean isYoutube(String[] link) {
        return link != null && link.length >= 2 && YOUTUBE.equals(link[0]);
    }

    static String youtubeSearch(String artist, String title) {
        String q = playQuery(artist, title);
        // encodeURIComponent style: spaces as %20, which the YouTube app reads as well
        // (the Charset overload of URLEncoder.encode needs Android 13, hence the name)
        try {
            return "https://www.youtube.com/results?search_query="
                    + URLEncoder.encode(q, StandardCharsets.UTF_8.name()).replace("+", "%20");
        } catch (java.io.UnsupportedEncodingException e) {
            throw new IllegalStateException(e);   // UTF-8 always exists
        }
    }

    private static final Pattern ISO_DATE = Pattern.compile("^(\\d{4})-(\\d{2})-(\\d{2})$");

    /** 2003-08-25 -> 25.08.2003; anything else unchanged. */
    static String fmtRelease(String s) {
        if (s == null || s.isEmpty()) return "";
        Matcher m = ISO_DATE.matcher(s);
        return m.matches() ? m.group(3) + "." + m.group(2) + "." + m.group(1) : s;
    }

    /** "Mi 16.12.2026 · 11:40" in the phone's time zone. */
    static String fmtStamp(long ms) {
        Calendar c = Calendar.getInstance();
        c.setTimeInMillis(ms);
        String wd = new String[]{"So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"}[c.get(Calendar.DAY_OF_WEEK) - 1];
        return String.format(Locale.GERMANY, "%s %02d.%02d.%d · %02d:%02d", wd, c.get(Calendar.DAY_OF_MONTH),
                c.get(Calendar.MONTH) + 1, c.get(Calendar.YEAR), c.get(Calendar.HOUR_OF_DAY), c.get(Calendar.MINUTE));
    }

    static boolean safeUrl(String u) {
        return u != null && u.regionMatches(true, 0, "https://", 0, 8);
    }

    /**
     * A string field, "" when missing or JSON null. (Android's org.json turns null into "null" in optString,
     * the reference implementation does not - this helper behaves the same on both.)
     */
    static String str(JSONObject o, String key) {
        if (o == null || o.isNull(key)) return "";
        return String.valueOf(o.opt(key));
    }

    private static void addSafe(List<String[]> links, String name, String url) {
        if (safeUrl(url)) links.add(new String[]{name, url});
    }
}
