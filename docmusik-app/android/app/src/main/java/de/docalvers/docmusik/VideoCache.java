package de.docalvers.docmusik;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

/**
 * The YouTube video found for each song, so every song is looked up only once (a search costs 100 of the 10,000
 * free units a day). Keyed like the Mac list (build.py song_key: normalized title + tab + artist), so a song that
 * is recognised twice shares one entry. Each entry keeps the playing video, up to four other hits for
 * "nächster Treffer" / a video that refuses to play, the ids that failed, and whether Doc pasted the link himself
 * (a pasted video is never replaced by a search). "Nothing found" is remembered for a day.
 *
 * The storage is a plain key/value {@link Store} - the app's private SharedPreferences "docmusik-yt" on the phone,
 * a map in the tests.
 */
final class VideoCache {
    /** how long "YouTube has nothing for this song" is believed before one new search */
    static final long NONE_MS = 24L * 3600 * 1000;
    static final int ALTS_MAX = 4;

    interface Store {
        String get(String key);

        void put(String key, String value);

        void remove(String key);
    }

    /** What is known about one song's video. id "" = nothing playable known. */
    static final class Entry {
        final String id, info;
        final List<YouTube.Hit> alts;
        final Set<String> bad;
        final boolean manual;
        final long t;

        Entry(String id, String info, List<YouTube.Hit> alts, Set<String> bad, boolean manual, long t) {
            this.id = id == null ? "" : id;
            this.info = info == null ? "" : info;
            this.alts = alts == null ? new ArrayList<>() : alts;
            this.bad = bad == null ? new LinkedHashSet<>() : bad;
            this.manual = manual;
            this.t = t;
        }

        boolean playable() {
            return !id.isEmpty();
        }

        /** "nothing found" that is still fresh: no new search yet */
        boolean freshNone(long now) {
            return id.isEmpty() && now - t < NONE_MS;
        }

        JSONObject toJson() throws JSONException {
            JSONObject o = new JSONObject();
            o.put("id", id);
            o.put("info", info);
            JSONArray a = new JSONArray();
            for (YouTube.Hit h : alts) a.put(new JSONObject().put("id", h.id).put("title", h.title).put("channel", h.channel));
            o.put("alts", a);
            o.put("bad", new JSONArray(new ArrayList<>(bad)));
            if (manual) o.put("manual", true);
            o.put("t", t);
            return o;
        }

        static Entry fromJson(JSONObject o) {
            List<YouTube.Hit> alts = new ArrayList<>();
            JSONArray a = o.optJSONArray("alts");
            for (int i = 0; a != null && i < a.length(); i++) {
                JSONObject h = a.optJSONObject(i);
                String id = h == null ? "" : Song.str(h, "id");
                if (YouTube.ID.matcher(id).matches()) {
                    alts.add(new YouTube.Hit(id, Song.str(h, "title"), Song.str(h, "channel"), false));
                }
            }
            Set<String> bad = new LinkedHashSet<>();
            JSONArray b = o.optJSONArray("bad");
            for (int i = 0; b != null && i < b.length(); i++) bad.add(b.optString(i));
            String id = Song.str(o, "id");
            if (!YouTube.ID.matcher(id).matches()) id = "";
            return new Entry(id, Song.str(o, "info"), alts, bad, o.optBoolean("manual"), o.optLong("t"));
        }
    }

    private final Store store;

    VideoCache(Store store) {
        this.store = store;
    }

    /** The Mac list's song key: normalized title, a tab, normalized artist. */
    static String key(String artist, String title) {
        return YouTube.norm(title) + "\t" + YouTube.norm(artist);
    }

    Entry get(String artist, String title) {
        String raw = store.get(key(artist, title));
        if (raw == null || raw.isEmpty()) return null;
        try {
            return Entry.fromJson(new JSONObject(raw));
        } catch (JSONException e) {
            return null;   // a broken entry is simply searched again
        }
    }

    void put(String artist, String title, Entry e) {
        try {
            store.put(key(artist, title), e.toJson().toString());
        } catch (JSONException x) {
            // cannot happen with strings and numbers; the song is then just searched again next time
        }
    }

    void forget(String artist, String title) {
        store.remove(key(artist, title));
    }

    /** A fresh search result: the best hit not known to be bad plays, up to four others wait. */
    static Entry fromHits(List<YouTube.Hit> ranked, Set<String> bad, long now) {
        Set<String> b = bad == null ? new LinkedHashSet<>() : new LinkedHashSet<>(bad);
        YouTube.Hit first = null;
        List<YouTube.Hit> alts = new ArrayList<>();
        for (YouTube.Hit h : ranked) {
            if (b.contains(h.id)) continue;
            if (first == null) first = h;
            else if (alts.size() < ALTS_MAX && !h.id.equals(first.id)) alts.add(h);
        }
        return first == null ? new Entry("", "", alts, b, false, now)
                : new Entry(first.id, first.info(), alts, b, false, now);
    }

    /** Doc pasted a link: this video, kept until he pastes another one. */
    static Entry manual(String id, long now) {
        return new Entry(id, "", new ArrayList<>(), new LinkedHashSet<>(), true, now);
    }

    /**
     * The current video is wrong or refuses to play: it goes to the bad ones and the next stored hit takes its place.
     * The result has id "" when no hit is left - then a new, wider search may help.
     */
    static Entry next(Entry e, long now) {
        Set<String> bad = new LinkedHashSet<>(e.bad);
        if (!e.id.isEmpty()) bad.add(e.id);
        List<YouTube.Hit> alts = new ArrayList<>();
        for (YouTube.Hit h : e.alts) if (!bad.contains(h.id)) alts.add(h);
        if (alts.isEmpty()) return new Entry("", "", alts, bad, false, now);
        YouTube.Hit n = alts.remove(0);
        return new Entry(n.id, n.info(), alts, bad, false, now);
    }
}
