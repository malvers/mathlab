package de.docalvers.docmusik;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import org.json.JSONObject;
import org.junit.Test;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;

/** The history store (newest first, capped, survives junk) and the formatting helpers. */
public class SongTest {

    private static Song song(long t, String title) {
        List<String[]> l = new ArrayList<>();
        l.add(new String[]{"YouTube", Song.youtubeSearch("X", title)});
        return new Song(t, title, "X", "", "", "", "", l);
    }

    @Test
    public void historyNewestFirst() throws Exception {
        String h = "";
        h = Song.prepend(h, song(1, "eins"));
        h = Song.prepend(h, song(2, "zwei"));
        List<Song> back = Song.parseHistory(h);
        assertEquals(2, back.size());
        assertEquals("zwei", back.get(0).title);
        assertEquals("eins", back.get(1).title);
        assertEquals("YouTube", back.get(0).links.get(0)[0]);
    }

    @Test
    public void historyCapped() throws Exception {
        String h = "";
        for (int i = 0; i < Song.HISTORY_MAX + 5; i++) h = Song.prepend(h, song(i, "s" + i));
        List<Song> back = Song.parseHistory(h);
        assertEquals(Song.HISTORY_MAX, back.size());
        assertEquals("s" + (Song.HISTORY_MAX + 4), back.get(0).title);
    }

    @Test
    public void readsTheWebPagesShapeAndSurvivesJunk() {
        String web = "[{\"t\":1765881600000,\"title\":\"T\",\"artist\":\"A\",\"album\":\"\",\"release\":\"2001-02-03\","
                + "\"label\":\"\",\"timecode\":\"\",\"links\":[[\"YouTube\",\"https://www.youtube.com/results?search_query=A%20T\"],"
                + "[\"evil\",\"javascript:alert(1)\"]]}, 7, null]";
        List<Song> h = Song.parseHistory(web);
        assertEquals(1, h.size());
        assertEquals(1, h.get(0).links.size());   // only https links come back
        assertEquals(0, Song.parseHistory("{kaputt").size());
        assertEquals(0, Song.parseHistory(null).size());
    }

    @Test
    public void formats() throws Exception {
        assertEquals("25.08.2003", Song.fmtRelease("2003-08-25"));
        assertEquals("2003", Song.fmtRelease("2003"));
        assertEquals("", Song.fmtRelease(null));
        Calendar c = Calendar.getInstance();
        c.set(2026, Calendar.DECEMBER, 16, 9, 5);
        assertEquals("Mi 16.12.2026 · 09:05", Song.fmtStamp(c.getTimeInMillis()));
        assertTrue(Song.safeUrl("HTTPS://x"));
        assertTrue(!Song.safeUrl("http://x"));
        assertEquals("", Song.str(new JSONObject("{\"a\":null}"), "a"));
        assertEquals("", Song.str(new JSONObject("{}"), "a"));
    }
}
