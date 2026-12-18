package de.docalvers.docmusik;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** One lookup per song: what is kept, what comes back, the next hit, pasted links, "nothing found" for a day. */
public class VideoCacheTest {

    private static final class MapStore implements VideoCache.Store {
        final Map<String, String> m = new HashMap<>();

        @Override
        public String get(String key) {
            return m.get(key);
        }

        @Override
        public void put(String key, String value) {
            m.put(key, value);
        }

        @Override
        public void remove(String key) {
            m.remove(key);
        }
    }

    private static List<YouTube.Hit> hits(String... ids) {
        List<YouTube.Hit> h = new ArrayList<>();
        for (String id : ids) h.add(new YouTube.Hit(id, "T " + id, "C", false));
        return h;
    }

    @Test
    public void keyIsTheMacListsSongKey() {
        assertEquals("rivers\trea garvey & imran", VideoCache.key(" Rea  Garvey &amp; Imran", "RIVERS "));
        assertEquals(VideoCache.key("Rea Garvey & Imran", "Rivers"), VideoCache.key("rea garvey & imran", "rivers"));
    }

    @Test
    public void bestHitPlaysTheRestWaitAndItAllComesBack() {
        MapStore st = new MapStore();
        VideoCache c = new VideoCache(st);
        assertNull(c.get("Rea Garvey", "Rivers"));
        VideoCache.Entry e = VideoCache.fromHits(hits("9850qGeRCf4", "aaaaaaaaaa1", "aaaaaaaaaa2", "aaaaaaaaaa3",
                "aaaaaaaaaa4", "aaaaaaaaaa5"), null, 1000);
        assertEquals("9850qGeRCf4", e.id);
        assertEquals("T 9850qGeRCf4 · C", e.info);
        assertEquals(VideoCache.ALTS_MAX, e.alts.size());
        c.put("Rea Garvey", "Rivers", e);
        assertEquals(1, st.m.size());

        // the same song recognised again (other spelling of case/space) finds it without a search
        VideoCache.Entry back = c.get("rea garvey", " rivers");
        assertNotNull(back);
        assertTrue(back.playable());
        assertEquals("9850qGeRCf4", back.id);
        assertEquals("aaaaaaaaaa1", back.alts.get(0).id);
        assertEquals(1000, back.t);
        assertFalse(back.manual);

        c.forget("Rea Garvey", "Rivers");
        assertNull(c.get("Rea Garvey", "Rivers"));
    }

    @Test
    public void nextHitAfterAWrongOrBlockedVideoAndBadOnesStayOut() {
        VideoCache.Entry e = VideoCache.fromHits(hits("aaaaaaaaaa1", "aaaaaaaaaa2", "aaaaaaaaaa3"), null, 0);
        VideoCache.Entry n = VideoCache.next(e, 5);
        assertEquals("aaaaaaaaaa2", n.id);
        assertTrue(n.bad.contains("aaaaaaaaaa1"));
        n = VideoCache.next(n, 6);
        assertEquals("aaaaaaaaaa3", n.id);
        n = VideoCache.next(n, 7);
        assertFalse(n.playable());
        assertEquals(3, n.bad.size());
        // a new search leaves the known bad ones out
        VideoCache.Entry again = VideoCache.fromHits(hits("aaaaaaaaaa2", "aaaaaaaaaa9"), n.bad, 8);
        assertEquals("aaaaaaaaaa9", again.id);
        assertTrue(again.bad.contains("aaaaaaaaaa2"));
        assertEquals(0, again.alts.size());
    }

    @Test
    public void nothingFoundIsBelievedForADay() {
        VideoCache.Entry none = VideoCache.fromHits(new ArrayList<>(), null, 1000);
        assertFalse(none.playable());
        assertTrue(none.freshNone(1000 + VideoCache.NONE_MS - 1));
        assertFalse(none.freshNone(1000 + VideoCache.NONE_MS));
        Set<String> bad = new LinkedHashSet<>();
        bad.add("aaaaaaaaaa1");
        assertFalse(VideoCache.fromHits(hits("aaaaaaaaaa1"), bad, 0).playable());
    }

    @Test
    public void pastedLinkIsKeptAndMarked() {
        VideoCache c = new VideoCache(new MapStore());
        c.put("A", "T", VideoCache.manual("9850qGeRCf4", 3));
        VideoCache.Entry e = c.get("A", "T");
        assertTrue(e.manual);
        assertEquals("9850qGeRCf4", e.id);
        assertTrue(e.alts.isEmpty());
    }

    @Test
    public void brokenOrForeignEntriesAreSearchedAgain() {
        MapStore st = new MapStore();
        VideoCache c = new VideoCache(st);
        st.put(VideoCache.key("A", "T"), "{kaputt");
        assertNull(c.get("A", "T"));
        // an id that is not 11 safe characters never reaches the player
        st.put(VideoCache.key("A", "T"), "{\"id\":\"x');alert(1);//\",\"alts\":[{\"id\":\"bad id\"},{\"id\":\"aaaaaaaaaa1\"}],\"t\":1}");
        VideoCache.Entry e = c.get("A", "T");
        assertFalse(e.playable());
        assertEquals(1, e.alts.size());
        assertEquals("aaaaaaaaaa1", VideoCache.next(e, 2).id);
    }
}
