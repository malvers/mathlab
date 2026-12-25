package de.docalvers.docmusik;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.text.Normalizer;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * "Meine Liste": Doc's own list of songs (Shazam + Apple Music + DocMusic hits, ~/Documents/musik/docmusik-liste.json
 * on the Mac), the same list the Mac page http://localhost:8770/ shows. Private: it never goes into git or onto the
 * internet. The phone keeps its own copy in the app's private files (no backup, survives app updates) and gets it from
 * the Mac's liste-server.py in the same WLAN ({@link Client}: GET /liste.json). A ✕ in the app hides the song at once
 * and waits in {@link Pending} until the Mac has it (POST /api/remove, "Rückgängig" = /api/restore) - the same effect
 * as the ✕ on the Mac page. Every song DocMusic recognises comes into the list as well ({@link Hits}: at once on the
 * phone, POST /api/erkannt to the Mac).
 *
 * The search is the Mac page's forgiving search (Doc is dyslexic), ported 1:1 from build.py's LIST_JS: case and
 * accents do not count, similar sounds are equal (d/t, b/p, g/k, v/w/f, c/k/z, ph/f, ie/i, y/i, double letters), and
 * small typos are fine; exact hits come first, the similar ones after them ("Ähnlich geschrieben").
 *
 * Plain Java + org.json, so the JVM tests run the very code the app runs.
 */
final class Liste {
    static final String DEFAULT_MAC = "http://192.168.43.136:8770";
    static final int MAC_PORT = 8770;
    private static final String[] MONTHS = {"Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August",
            "September", "Oktober", "November", "Dezember"};

    private Liste() {
    }

    // ---------- one song of the list ----------

    static final class Item {
        /** the Mac's song key (build.song_key: normalized title, tab, artist) - what ✕ / undo send back */
        final String key, title, artist, note, firstSeen, lastSeen;
        final int count;
        final List<String> sources;
        /** the video liste-server.py found or Doc pasted on the Mac (empty = none yet) */
        final String ytId, ytTitle, ytChannel;
        final boolean ytManual;
        final List<YouTube.Hit> ytAlts;
        final Set<String> ytBad;
        // the only state the app changes (main thread)
        boolean removed;
        String removedAt;

        Item(String key, String title, String artist, String note, String firstSeen, String lastSeen, int count,
             List<String> sources, boolean removed, String removedAt, String ytId, String ytTitle, String ytChannel,
             boolean ytManual, List<YouTube.Hit> ytAlts, Set<String> ytBad) {
            this.title = title == null ? "" : title;
            this.artist = artist == null ? "" : artist;
            this.key = key == null || key.isEmpty() ? macKey(this.title, this.artist) : key;
            this.note = note == null ? "" : note;
            this.firstSeen = firstSeen == null ? "" : firstSeen;
            this.lastSeen = lastSeen == null ? "" : lastSeen;
            this.count = count;
            this.sources = sources == null ? new ArrayList<>() : sources;
            this.removed = removed;
            this.removedAt = removedAt == null ? "" : removedAt;
            this.ytId = ytId != null && YouTube.ID.matcher(ytId).matches() ? ytId : "";
            this.ytTitle = ytTitle == null ? "" : ytTitle;
            this.ytChannel = ytChannel == null ? "" : ytChannel;
            this.ytManual = ytManual;
            this.ytAlts = ytAlts == null ? new ArrayList<>() : ytAlts;
            this.ytBad = ytBad == null ? new LinkedHashSet<>() : ytBad;
        }

        static Item fromJson(JSONObject o) {
            List<String> src = new ArrayList<>();
            JSONArray a = o.optJSONArray("source");
            for (int i = 0; a != null && i < a.length(); i++) src.add(a.optString(i));
            List<YouTube.Hit> alts = new ArrayList<>();
            JSONArray al = o.optJSONArray("youtube_alts");
            for (int i = 0; al != null && i < al.length(); i++) {
                JSONObject h = al.optJSONObject(i);
                String id = h == null ? "" : Song.str(h, "id");
                if (YouTube.ID.matcher(id).matches()) {
                    alts.add(new YouTube.Hit(id, Song.str(h, "title"), Song.str(h, "channel"), false));
                }
            }
            Set<String> bad = new LinkedHashSet<>();
            JSONArray b = o.optJSONArray("youtube_bad");
            for (int i = 0; b != null && i < b.length(); i++) bad.add(b.optString(i));
            return new Item(Song.str(o, "key"), Song.str(o, "title"), Song.str(o, "artist"), Song.str(o, "note"),
                    Song.str(o, "first_seen"), Song.str(o, "last_seen"), o.optInt("count", 1), src,
                    o.optBoolean("removed"), Song.str(o, "removed_at"), Song.str(o, "youtube_id"),
                    Song.str(o, "youtube_title"), Song.str(o, "youtube_channel"), o.optBoolean("youtube_manual"),
                    alts, bad);
        }

        JSONObject toJson() throws JSONException {
            JSONObject o = new JSONObject();
            o.put("key", key);
            o.put("title", title);
            o.put("artist", artist);
            o.put("note", note);
            o.put("first_seen", firstSeen);
            o.put("last_seen", lastSeen);
            o.put("count", count);
            o.put("source", new JSONArray(sources));
            if (removed) {
                o.put("removed", true);
                o.put("removed_at", removedAt);
            }
            o.put("youtube_id", ytId);
            if (!ytTitle.isEmpty()) o.put("youtube_title", ytTitle);
            if (!ytChannel.isEmpty()) o.put("youtube_channel", ytChannel);
            if (ytManual) o.put("youtube_manual", true);
            if (!ytAlts.isEmpty()) {
                JSONArray al = new JSONArray();
                for (YouTube.Hit h : ytAlts) {
                    al.put(new JSONObject().put("id", h.id).put("title", h.title).put("channel", h.channel));
                }
                o.put("youtube_alts", al);
            }
            if (!ytBad.isEmpty()) o.put("youtube_bad", new JSONArray(new ArrayList<>(ytBad)));
            return o;
        }

        /** The song as the player and its queue know it (the YouTube link is the search, as in the history). */
        Song song() {
            List<String[]> links = new ArrayList<>();
            links.add(new String[]{Song.YOUTUBE, Song.youtubeSearch(artist, title)});
            return new Song(millis(lastSeen), title, artist, "", "", "", "", links);
        }

        /** "Dezember 2026" - the Mac page's month headings (by last_seen), "ohne Datum" without one */
        String month() {
            Calendar c = parse(lastSeen);
            return c == null ? "ohne Datum" : MONTHS[c.get(Calendar.MONTH)] + " " + c.get(Calendar.YEAR);
        }

        /** "Mi 16.12.2026 · 18:25 · 3× erkannt · Shazam · Apple" - the row's small line */
        String when() {
            StringBuilder b = new StringBuilder();
            long ms = millis(lastSeen);
            if (ms > 0) b.append(Song.fmtStamp(ms));
            if (count > 1) b.append(b.length() > 0 ? " · " : "").append(count).append("× erkannt");
            for (String s : sources) b.append(b.length() > 0 ? " · " : "").append(sourceLabel(s));
            return b.toString();
        }
    }

    /** the chips under each song on the Mac page (build.py SOURCE_LABEL) */
    static String sourceLabel(String s) {
        switch (s) {
            case "shazam": return "Shazam";
            case "docmusik": return "DocMusic";
            case "apple": return "Apple";
            default: return s;
        }
    }

    // ---------- the whole list ----------

    static final class Data {
        final List<Item> songs;
        /** when the Mac's list file last changed (ISO, the server's "stand"), and when the phone fetched it (ms) */
        final String stand;
        final long fetched;

        Data(List<Item> songs, String stand, long fetched) {
            this.songs = songs;
            this.stand = stand == null ? "" : stand;
            this.fetched = fetched;
        }

        int visible() {
            int n = 0;
            for (Item s : songs) if (!s.removed) n++;
            return n;
        }

        /** the hidden songs, last hidden first ("Ausgeblendet (N)") */
        List<Item> hidden() {
            List<Item> out = new ArrayList<>();
            for (Item s : songs) if (s.removed) out.add(s);
            out.sort((a, b) -> b.removedAt.compareTo(a.removedAt));
            return out;
        }

        Item byKey(String key) {
            for (Item s : songs) if (s.key.equals(key)) return s;
            return null;
        }

        /** the app's own copy: the server's shape plus when it was fetched */
        String toJson() throws JSONException {
            JSONArray a = new JSONArray();
            for (Item s : songs) a.put(s.toJson());
            return new JSONObject().put("app", "docmusik-liste").put("stand", stand).put("geholt", fetched)
                    .put("songs", a).toString();
        }
    }

    /**
     * The server's answer ({"ok", "app", "stand", "songs": [...]}), the app's own copy (the same plus "geholt"), or a
     * bare array (docmusik-liste.json itself). Order kept: the Mac's list is newest first.
     */
    static Data parse(String json, long fetchedIfMissing) throws JSONException {
        String s = json == null ? "" : json.trim();
        JSONArray a;
        String stand = "";
        long fetched = fetchedIfMissing;
        if (s.startsWith("[")) {
            a = new JSONArray(s);
        } else {
            JSONObject o = new JSONObject(s);
            if (o.has("app") && !"docmusik-liste".equals(Song.str(o, "app"))) {
                throw new JSONException("not the DocMusik list");
            }
            a = o.optJSONArray("songs");
            if (a == null) throw new JSONException("no songs");
            stand = Song.str(o, "stand");
            if (o.has("geholt")) fetched = o.optLong("geholt", fetchedIfMissing);
        }
        List<Item> out = new ArrayList<>();
        Set<String> seen = new LinkedHashSet<>();
        for (int i = 0; i < a.length(); i++) {
            JSONObject o = a.optJSONObject(i);
            if (o == null) continue;
            Item it = Item.fromJson(o);
            if (it.title.isEmpty() && it.artist.isEmpty()) continue;
            if (seen.add(it.key)) out.add(it);
        }
        return new Data(out, stand, fetched);
    }

    /** The Mac's song key for a song without one (build.song_key; the server always sends its own). */
    static String macKey(String title, String artist) {
        return YouTube.norm(title) + "\t" + YouTube.norm(artist);
    }

    // ---------- ✕ and "Rückgängig": what the Mac still has to hear ----------

    /**
     * The ✕ / undo changes the Mac has not confirmed yet, one per song: only the last wish counts (✕ then "Rückgängig"
     * = restore), which the Mac takes in any order and as often as it comes (remove and restore are idempotent there).
     * Thread-safe: the main thread adds, the network thread sends and drops what the Mac confirmed.
     */
    static final class Pending {
        static final class Op {
            final String key;
            final boolean remove;
            final String at;

            Op(String key, boolean remove, String at) {
                this.key = key;
                this.remove = remove;
                this.at = at == null ? "" : at;
            }
        }

        private final LinkedHashMap<String, Op> ops = new LinkedHashMap<>();

        synchronized void want(String key, boolean remove, String at) {
            ops.remove(key);   // the newest wish goes to the end
            ops.put(key, new Op(key, remove, at));
        }

        /** The Mac confirmed {@code op}: dropped - unless a newer wish for that song came in meanwhile. */
        synchronized void done(Op op) {
            Op cur = ops.get(op.key);
            if (cur != null && cur.remove == op.remove) ops.remove(op.key);
        }

        synchronized List<Op> all() {
            return new ArrayList<>(ops.values());
        }

        synchronized int size() {
            return ops.size();
        }

        synchronized String toJson() {
            JSONArray a = new JSONArray();
            try {
                for (Op o : ops.values()) a.put(new JSONObject().put("key", o.key).put("remove", o.remove).put("at", o.at));
            } catch (JSONException e) {
                // strings and booleans only
            }
            return a.toString();
        }

        static Pending parse(String json) {
            Pending p = new Pending();
            if (json == null || json.isEmpty()) return p;
            try {
                JSONArray a = new JSONArray(json);
                for (int i = 0; i < a.length(); i++) {
                    JSONObject o = a.optJSONObject(i);
                    String key = o == null ? "" : Song.str(o, "key");
                    if (!key.isEmpty()) p.want(key, o.optBoolean("remove"), Song.str(o, "at"));
                }
            } catch (JSONException e) {
                // a broken queue starts empty rather than crashing the app
            }
            return p;
        }
    }

    /** A list fresh from the Mac with the changes it has not heard yet on top (a ✕ waiting stays hidden). */
    static void overlay(Data d, Pending p) {
        for (Pending.Op op : p.all()) {
            Item it = d.byKey(op.key);
            if (it == null) continue;
            it.removed = op.remove;
            it.removedAt = op.remove ? (it.removedAt.isEmpty() ? op.at : it.removedAt) : "";
        }
    }

    // ---------- recognised songs: every DocMusic hit goes into the list ----------

    /**
     * The hits the Mac has not taken yet (POST /api/erkannt), one per recognition, keyed by its time. Doc,
     * 25.12.2026: "die Titel, die ich erkannt habe, die sollen natürlich auch in meiner Liste auftauchen". The Mac
     * logs every hit it took and ignores one it already has, so a hit may go out again after a lost answer, and the
     * whole history can be sent once after the update. Thread-safe like {@link Pending}.
     */
    static final class Hits {
        static final class Hit {
            final long t;
            final String title, artist, album;

            Hit(long t, String title, String artist, String album) {
                this.t = t;
                this.title = title == null ? "" : title.trim();
                this.artist = artist == null ? "" : artist.trim();
                this.album = album == null ? "" : album.trim();
            }

            JSONObject toJson() throws JSONException {
                return new JSONObject().put("t", t).put("title", title).put("artist", artist).put("album", album);
            }
        }

        private final LinkedHashMap<Long, Hit> hits = new LinkedHashMap<>();

        /** One recognition; a song without title or artist is nothing the list could show. */
        synchronized void want(Song s) {
            Hit h = new Hit(s.t, s.title, s.artist, s.album);
            if (h.t > 0 && !h.title.isEmpty() && !h.artist.isEmpty()) hits.put(h.t, h);
        }

        /** The Mac took these (by their times). */
        synchronized void done(Iterable<Long> taken) {
            for (Long t : taken) hits.remove(t);
        }

        synchronized List<Hit> all() {
            return new ArrayList<>(hits.values());
        }

        synchronized int size() {
            return hits.size();
        }

        synchronized String toJson() {
            JSONArray a = new JSONArray();
            try {
                for (Hit h : hits.values()) a.put(h.toJson());
            } catch (JSONException e) {
                // strings and numbers only
            }
            return a.toString();
        }

        static Hits parse(String json) {
            Hits h = new Hits();
            if (json == null || json.isEmpty()) return h;
            try {
                JSONArray a = new JSONArray(json);
                for (int i = 0; i < a.length(); i++) {
                    JSONObject o = a.optJSONObject(i);
                    if (o == null) continue;
                    h.want(new Song(o.optLong("t"), Song.str(o, "title"), Song.str(o, "artist"), Song.str(o, "album"),
                            "", "", "", new ArrayList<>()));
                }
            } catch (JSONException e) {
                // a broken queue starts empty rather than crashing the app (the Mac has the history's hits anyway)
            }
            return h;
        }
    }

    /** "erkannt Fr 25.12.2026" - the note the Mac gives a song DocMusic found first (erkannt.py note_for) */
    static String hitNote(long ms) {
        Calendar c = Calendar.getInstance();
        c.setTimeInMillis(ms);
        String wd = new String[]{"So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"}[c.get(Calendar.DAY_OF_WEEK) - 1];
        return String.format(Locale.GERMANY, "erkannt %s %02d.%02d.%d", wd, c.get(Calendar.DAY_OF_MONTH),
                c.get(Calendar.MONTH) + 1, c.get(Calendar.YEAR));
    }

    /**
     * The hits the Mac has not taken yet, in the list at once (also without the Mac): a song the list does not have
     * comes in by its time - newest on top - as the Mac will add it (DocMusic chip, "erkannt …"). A song the list
     * already has (same key, or loosely the same title and first artist, as erkannt.py) stays as it is; the Mac
     * counts it. Returns how many came in.
     */
    static int addHits(Data d, Hits h) {
        int n = 0;
        for (Hits.Hit x : h.all()) {
            String key = macKey(x.title, x.artist);
            if (d.byKey(key) != null || byLoose(d.songs, x.title, x.artist) != null) continue;
            String when = localIso(x.t).substring(0, 16);
            List<String> src = new ArrayList<>();
            src.add("docmusik");
            Item it = new Item(key, x.title, x.artist, hitNote(x.t), when, when, 1, src, false, "", "", "", "", false,
                    null, null);
            int at = 0;
            while (at < d.songs.size() && d.songs.get(at).lastSeen.compareTo(when) > 0) at++;
            d.songs.add(at, it);
            n++;
        }
        return n;
    }

    private static Item byLoose(List<Item> songs, String title, String artist) {
        String t = YouTube.looseTitle(title), a = YouTube.looseArtist(artist);
        for (Item s : songs) {
            if (YouTube.looseTitle(s.title).equals(t) && YouTube.looseArtist(s.artist).equals(a)) return s;
        }
        return null;
    }

    /** at most this many hits per POST /api/erkannt (the whole history once after the update: up to 1000) */
    static final int HITS_PER_POST = 50;

    /** Sends every waiting hit, 50 at a time; the first failure stops the round (the rest waits). */
    static int flushHits(Client c, Hits h) throws IOException, MacFail {
        List<Hits.Hit> all = h.all();
        int n = 0;
        for (int i = 0; i < all.size(); i += HITS_PER_POST) {
            List<Long> taken = c.sendHits(all.subList(i, Math.min(all.size(), i + HITS_PER_POST)));
            h.done(taken);
            n += taken.size();
        }
        return n;
    }

    // ---------- the videos the Mac already knows ----------

    /**
     * The Mac's videos go into the app's own video memory, so these songs play without a YouTube search. A video the
     * app already plays (found, pasted or chosen with "nächster Treffer") is kept, and an id the app found broken is
     * not taken again. Returns how many were added.
     */
    static int seed(VideoCache videos, List<Item> songs, long now) {
        int n = 0;
        for (Item s : songs) {
            if (s.ytId.isEmpty()) continue;
            VideoCache.Entry old = videos.get(s.artist, s.title);
            if (old != null && (old.playable() || old.bad.contains(s.ytId))) continue;
            String info = s.ytChannel.isEmpty() ? s.ytTitle : s.ytTitle.isEmpty() ? s.ytChannel
                    : s.ytTitle + " · " + s.ytChannel;
            Set<String> bad = new LinkedHashSet<>(s.ytBad);
            if (old != null) bad.addAll(old.bad);
            List<YouTube.Hit> alts = new ArrayList<>();
            for (YouTube.Hit h : s.ytAlts) if (!bad.contains(h.id) && !h.id.equals(s.ytId)) alts.add(h);
            videos.put(s.artist, s.title, new VideoCache.Entry(s.ytId, info, alts, bad, s.ytManual, now));
            n++;
        }
        return n;
    }

    // ---------- the forgiving search (build.py LIST_JS) ----------

    /** What the list shows for a search: exact hits first, then the similar ones from {@code nearFrom} on. */
    static final class Shown {
        final List<Item> songs;
        /** index of the first similar hit, -1 = no "Ähnlich geschrieben" block */
        final int nearFrom;
        /** songs not hidden, for "12 von 455 Songs" */
        final int total;

        Shown(List<Item> songs, int nearFrom, int total) {
            this.songs = songs;
            this.nearFrom = nearFrom;
            this.total = total;
        }

        /** "455 Songs" or, while searching, "12 von 455 Songs" */
        String count(boolean searching) {
            return searching ? songs.size() + " von " + total + " Songs" : total + " Songs";
        }
    }

    private static final Pattern NON_WORD = Pattern.compile("[^\\p{L}\\p{N}]+");
    private static final Pattern MARKS = Pattern.compile("[\\u0300-\\u036f]");
    private static final Pattern DOUBLE = Pattern.compile("(.)\\1+");

    /** lower case, ß -> ss, accents off */
    static String basic(String s) {
        String x = (s == null ? "" : s).toLowerCase(Locale.GERMAN).replace("ß", "ss");
        return MARKS.matcher(Normalizer.normalize(x, Normalizer.Form.NFD)).replaceAll("");
    }

    static List<String> wordsOf(String s) {
        List<String> out = new ArrayList<>();
        for (String w : NON_WORD.split(s)) if (!w.isEmpty()) out.add(w);
        return out;
    }

    /** similar sounds equal: ph/f, ie/i, y/i, d/t, b/p, g/k, v/w/f, c/k/z, doubled letters single */
    static String fold(String w) {
        String x = w.replace("ph", "f").replace("ie", "i").replace("y", "i");
        StringBuilder b = new StringBuilder(x.length());
        for (int i = 0; i < x.length(); i++) {
            char c = x.charAt(i);
            switch (c) {
                case 'd': c = 't'; break;
                case 'b': c = 'p'; break;
                case 'g': case 'c': case 'z': c = 'k'; break;
                case 'v': case 'w': c = 'f'; break;
                default: break;
            }
            b.append(c);
        }
        return DOUBLE.matcher(b).replaceAll("$1");
    }

    /** Damerau-Levenshtein (optimal string alignment); gives up above {@code max} */
    static int dl(String a, String b, int max) {
        if (Math.abs(a.length() - b.length()) > max) return max + 1;
        int[] pp = null, p = new int[b.length() + 1];
        for (int j = 0; j <= b.length(); j++) p[j] = j;
        for (int i = 1; i <= a.length(); i++) {
            int[] c = new int[b.length() + 1];
            c[0] = i;
            int best = i;
            for (int j = 1; j <= b.length(); j++) {
                int v = Math.min(Math.min(p[j] + 1, c[j - 1] + 1), p[j - 1] + (a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1));
                if (pp != null && j > 1 && a.charAt(i - 1) == b.charAt(j - 2) && a.charAt(i - 2) == b.charAt(j - 1)) {
                    v = Math.min(v, pp[j - 2] + 1);
                }
                c[j] = v;
                if (v < best) best = v;
            }
            if (best > max) return max + 1;
            pp = p;
            p = c;
        }
        return p[b.length()];
    }

    /** one song prepared for searching: plain text, folded words, folded words joined */
    private static final class Hay {
        final String raw, fj;
        final List<String> fw = new ArrayList<>();

        Hay(Item s) {
            raw = basic(s.title + " " + s.artist);
            StringBuilder j = new StringBuilder();
            for (String w : wordsOf(raw)) {
                String f = fold(w);
                fw.add(f);
                j.append(' ').append(f);
            }
            fj = j.toString();
        }
    }

    /** one search word: as typed, folded, and the typos allowed (0 up to 3 letters, 1 for 4-7, 2 for longer) */
    private static final class Term {
        final String raw, f;
        final int k;

        Term(String raw) {
            this.raw = raw;
            StringBuilder b = new StringBuilder();
            for (String w : wordsOf(raw)) b.append(b.length() > 0 ? " " : "").append(fold(w));
            f = b.toString();
            k = f.length() >= 8 ? 2 : f.length() >= 4 ? 1 : 0;
        }
    }

    private static List<Term> terms(String query) {
        List<Term> out = new ArrayList<>();
        for (String w : basic(query).trim().split("\\s+")) if (!w.isEmpty()) out.add(new Term(w));
        return out;
    }

    /** 0 = exact (as typed), 1 = sounds alike / small typo, -1 = no match */
    private static int tier(Hay h, Term t) {
        if (h.raw.contains(t.raw)) return 0;
        if (t.f.isEmpty()) return -1;
        if (t.f.length() >= 4 ? h.fj.contains(t.f) : h.fj.contains(" " + t.f)) return 1;   // short: word start only
        if (t.k > 0 && !t.f.contains(" ")) {
            for (String w : h.fw) if (w.length() >= 3 && dl(t.f, w, t.k) <= t.k) return 1;
        }
        return -1;
    }

    /**
     * The songs to show for {@code query}: hidden songs never; every search word must match; exact hits first (in the
     * list's order), then the similar ones - but only as their own block when there are both kinds.
     */
    static Shown filter(List<Item> all, String query) {
        List<Term> ts = terms(query);
        List<Item> exact = new ArrayList<>(), near = new ArrayList<>();
        int total = 0;
        for (Item s : all) {
            if (s.removed) continue;
            total++;
            int t = 0;
            if (!ts.isEmpty()) {
                Hay h = new Hay(s);
                for (Term term : ts) {
                    int x = tier(h, term);
                    if (x < 0) {
                        t = -1;
                        break;
                    }
                    t = Math.max(t, x);
                }
            }
            if (t == 0) exact.add(s);
            else if (t == 1) near.add(s);
        }
        // one kind only: in the list's order (both are built in it), no extra block
        if (near.isEmpty()) return new Shown(exact, -1, total);
        if (exact.isEmpty()) return new Shown(near, -1, total);
        List<Item> out = new ArrayList<>(exact);
        out.addAll(near);
        return new Shown(out, exact.size(), total);
    }

    // ---------- the Mac's address ----------

    private static final Pattern ADDR = Pattern.compile("^(?:http://)?(\\d{1,3})\\.(\\d{1,3})\\.(\\d{1,3})\\.(\\d{1,3})(?::(\\d{1,5}))?/?$");

    /**
     * "192.168.43.136" or "http://192.168.43.136:8770/" -> "http://192.168.43.136:8770"; null unless it is a private
     * IPv4 address (home WLAN, hotspot, Tailscale 100.64/10) - the list never travels to the internet, and the Mac
     * server only answers a bare IP address anyway.
     */
    static String normalizeMac(String raw) {
        Matcher m = ADDR.matcher(raw == null ? "" : raw.trim().toLowerCase(Locale.ROOT));
        if (!m.matches()) return null;
        int[] o = new int[4];
        for (int i = 0; i < 4; i++) {
            o[i] = Integer.parseInt(m.group(i + 1));
            if (o[i] > 255) return null;
        }
        boolean priv = o[0] == 10 || (o[0] == 172 && o[1] >= 16 && o[1] <= 31) || (o[0] == 192 && o[1] == 168)
                || (o[0] == 100 && o[1] >= 64 && o[1] <= 127);
        if (!priv) return null;
        int port = m.group(5) == null ? MAC_PORT : Integer.parseInt(m.group(5));
        if (port < 1 || port > 65535) return null;
        return "http://" + o[0] + "." + o[1] + "." + o[2] + "." + o[3] + ":" + port;
    }

    // ---------- talking to the Mac (liste-server.py) ----------

    /** The Mac said something other than yes; {@code gone} = the Mac does not know the song (any more). */
    static final class MacFail extends Exception {
        final boolean gone;

        MacFail(String message, boolean gone) {
            super(message);
            this.gone = gone;
        }
    }

    /**
     * GET /liste.json, POST /api/remove|restore {"key"} and POST /api/erkannt {"hits"} on the Mac, plain HTTP inside
     * the WLAN (no Origin header: the server lets other devices do exactly these four things). Blocking - never on
     * the main thread.
     */
    static final class Client {
        static final int CONNECT_MS = 4000, TIMEOUT_MS = 15000;
        final String base;

        Client(String base) {
            this.base = base;
        }

        String fetchList() throws IOException, MacFail {
            HttpURLConnection c = open("/liste.json");
            try {
                int st = c.getResponseCode();
                String body = read(st >= 400 ? c.getErrorStream() : c.getInputStream());
                if (st != 200) throw new MacFail("Der Mac antwortet mit Fehler " + st + ".", false);
                return body;
            } finally {
                c.disconnect();
            }
        }

        /** One ✕ (remove = true) or undo; returns normally when the Mac has it (or does not know the song). */
        void send(Pending.Op op) throws IOException, MacFail {
            String body;
            try {
                body = new JSONObject().put("key", op.key).toString();
            } catch (JSONException e) {
                throw new MacFail("intern", false);
            }
            int st = post(op.remove ? "/api/remove" : "/api/restore", body).status;
            if (st == 404) throw new MacFail("Den Song kennt der Mac nicht (mehr).", true);
            if (st != 200) throw new MacFail("Der Mac antwortet mit Fehler " + st + ".", false);
        }

        /**
         * Recognised songs for the list (POST /api/erkannt {"hits": [...]}); returns the times the Mac took. A Mac
         * whose liste-server.py is older than 25.12.2026 does not know the address (403/404): the hits wait.
         */
        List<Long> sendHits(List<Hits.Hit> batch) throws IOException, MacFail {
            String body;
            try {
                JSONArray a = new JSONArray();
                for (Hits.Hit h : batch) a.put(h.toJson());
                body = new JSONObject().put("hits", a).toString();
            } catch (JSONException e) {
                throw new MacFail("intern", false);
            }
            Answer got = post("/api/erkannt", body);
            int st = got.status;
            if (st == 403 || st == 404) {
                throw new MacFail("Der Mac nimmt erkannte Songs noch nicht an – dort liste-server.py neu starten.", false);
            }
            if (st != 200) throw new MacFail("Der Mac antwortet mit Fehler " + st + ".", false);
            List<Long> taken = new ArrayList<>();
            try {
                JSONArray a = new JSONObject(got.body).getJSONArray("taken");
                for (int i = 0; i < a.length(); i++) taken.add(a.getLong(i));
            } catch (JSONException e) {
                throw new MacFail("Die Antwort vom Mac passt nicht (erkannte Songs).", false);
            }
            return taken;
        }

        /** what the Mac answered to a POST */
        private static final class Answer {
            final int status;
            final String body;

            Answer(int status, String body) {
                this.status = status;
                this.body = body;
            }
        }

        /** POST a JSON body (no Origin header: the server lets other devices in only without one). */
        private Answer post(String path, String json) throws IOException {
            HttpURLConnection c = open(path);
            try {
                byte[] body = json.getBytes(StandardCharsets.UTF_8);
                c.setRequestMethod("POST");
                c.setDoOutput(true);
                c.setRequestProperty("Content-Type", "application/json; charset=utf-8");
                c.setFixedLengthStreamingMode(body.length);
                try (OutputStream out = c.getOutputStream()) {
                    out.write(body);
                }
                int st = c.getResponseCode();
                String answer = read(st >= 400 ? c.getErrorStream() : c.getInputStream());
                return new Answer(st, answer);
            } finally {
                c.disconnect();
            }
        }

        private HttpURLConnection open(String path) throws IOException {
            HttpURLConnection c = (HttpURLConnection) new URL(base + path).openConnection();
            c.setConnectTimeout(CONNECT_MS);
            c.setReadTimeout(TIMEOUT_MS);
            c.setUseCaches(false);
            c.setInstanceFollowRedirects(false);
            c.setRequestProperty("User-Agent", "DocMusic/1.0 (Android)");
            c.setRequestProperty("Accept", "application/json");
            return c;
        }

        private static String read(InputStream in) throws IOException {
            if (in == null) return "";
            try (InputStream i = in) {
                ByteArrayOutputStream b = new ByteArrayOutputStream();
                byte[] buf = new byte[16384];
                for (int n; (n = i.read(buf)) > 0; ) b.write(buf, 0, n);
                return b.toString(StandardCharsets.UTF_8.name());
            }
        }
    }

    /**
     * Sends every waiting change, one after another (an undo never overtakes its ✕). A song the Mac does not know is
     * dropped too; the first failure stops the round (the rest waits). Returns how many the Mac took. A change to a
     * recognised song the Mac has not taken yet ({@code waiting}) waits with it: the Mac would not know the song and
     * the ✕ would be lost - so {@link #flushHits} goes first.
     */
    static int flush(Client c, Pending p, Hits waiting) throws IOException, MacFail {
        Set<String> unknown = new LinkedHashSet<>();
        for (Hits.Hit h : waiting.all()) unknown.add(macKey(h.title, h.artist));
        int n = 0;
        for (Pending.Op op : p.all()) {
            if (unknown.contains(op.key)) continue;
            try {
                c.send(op);
                n++;
            } catch (MacFail f) {
                if (!f.gone) throw f;
            }
            p.done(op);
        }
        return n;
    }

    // ---------- small helpers ----------

    private static final Pattern ISO = Pattern.compile("^(\\d{4})-(\\d{2})-(\\d{2})(?:T(\\d{2}):(\\d{2})(?::(\\d{2}))?)?");

    /** "2026-12-16T18:25" in the phone's time zone (the Mac's local time, as on the Mac page); null if none */
    static Calendar parse(String iso) {
        Matcher m = ISO.matcher(iso == null ? "" : iso);
        if (!m.find()) return null;
        Calendar c = Calendar.getInstance();
        c.clear();
        c.set(Integer.parseInt(m.group(1)), Integer.parseInt(m.group(2)) - 1, Integer.parseInt(m.group(3)),
                m.group(4) == null ? 0 : Integer.parseInt(m.group(4)), m.group(5) == null ? 0 : Integer.parseInt(m.group(5)),
                m.group(6) == null ? 0 : Integer.parseInt(m.group(6)));
        return c;
    }

    static long millis(String iso) {
        Calendar c = parse(iso);
        return c == null ? 0 : c.getTimeInMillis();
    }

    /** now as the Mac writes it ("2026-12-19T17:40:12"), for a ✕ the Mac has not confirmed yet */
    static String localIso(long ms) {
        Calendar c = Calendar.getInstance();
        c.setTimeInMillis(ms);
        return String.format(Locale.ROOT, "%04d-%02d-%02dT%02d:%02d:%02d", c.get(Calendar.YEAR),
                c.get(Calendar.MONTH) + 1, c.get(Calendar.DAY_OF_MONTH), c.get(Calendar.HOUR_OF_DAY),
                c.get(Calendar.MINUTE), c.get(Calendar.SECOND));
    }

    /** the list's songs by the app's video key, for "is this song hidden?" while a queue plays */
    static Map<String, Item> byVideoKey(List<Item> songs) {
        Map<String, Item> m = new LinkedHashMap<>();
        for (Item s : songs) m.put(VideoCache.key(s.artist, s.title), s);
        return m;
    }
}
