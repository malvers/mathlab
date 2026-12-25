package de.docalvers.docmusik;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import org.json.JSONObject;
import org.junit.Test;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Random;
import java.util.Set;

/**
 * "Meine Liste": the Mac server's answer, the forgiving search, "Zufall" over what is shown, the ✕ / undo queue, the
 * Mac's videos in the app's memory, the Mac address, and the app's client against a tiny local stand-in of
 * liste-server.py. A made-up list - Doc's own list never goes into the repo.
 */
public class ListeTest {

    /** what GET /liste.json answers (shape of liste-server.py), with five made-up songs, newest first */
    private static final String ANSWER = "{\"ok\":true,\"app\":\"docmusik-liste\",\"stand\":\"2026-12-19T17:30:00\","
            + "\"visible\":4,\"songs\":["
            + "{\"key\":\"copper sky\\ttalvina\",\"title\":\"Copper Sky\",\"artist\":\"Talvina\",\"first_seen\":\"2026-11-18T17:47\","
            + "\"last_seen\":\"2026-12-16T18:19\",\"count\":3,\"source\":[\"shazam\",\"docmusik\"],\"note\":\"\","
            + "\"youtube_id\":\"AbCdEfGhIjK\",\"youtube_title\":\"Copper Sky\",\"youtube_channel\":\"Talvina - Topic\","
            + "\"youtube_alts\":[{\"id\":\"aaaaaaaaaaa\",\"title\":\"Copper Sky (Live)\",\"channel\":\"x\"},{\"id\":\"no\"}],"
            + "\"youtube_bad\":[\"bbbbbbbbbbb\"]},"
            + "{\"key\":\"lumo\\trenée arlo\",\"title\":\"Lumo\",\"artist\":\"Renée Arlo\",\"first_seen\":\"2026-12-01T10:00\","
            + "\"last_seen\":\"2026-12-01T10:00\",\"count\":1,\"source\":[\"apple\"],\"note\":\"aus Apple Music\",\"youtube_id\":\"\"},"
            + "{\"key\":\"grey rays\\tbyteweaver\",\"title\":\"Grey Rays\",\"artist\":\"byteweaver\","
            + "\"first_seen\":\"2026-11-02T08:00\",\"last_seen\":\"2026-11-02T08:00\",\"count\":1,\"source\":[\"shazam\"],"
            + "\"note\":\"\",\"removed\":true,\"removed_at\":\"2026-12-16T19:05:45\",\"youtube_id\":\"\"},"
            + "{\"key\":\"straße\\tdie bärte\",\"title\":\"Straße\",\"artist\":\"Die Bärte\",\"first_seen\":\"2025-03-01T12:00\","
            + "\"last_seen\":\"2025-03-01T12:00\",\"count\":1,\"source\":[\"shazam\"],\"note\":\"\",\"youtube_id\":\"\"},"
            + "{\"key\":\"under glass\\tlinden parks\",\"title\":\"Under Glass\",\"artist\":\"Linden Parks\","
            + "\"first_seen\":\"2025-02-01T12:00\",\"last_seen\":\"2025-02-01T12:00\",\"count\":1,\"source\":[\"apple\"],"
            + "\"note\":\"\",\"youtube_id\":\"\"}]}";

    private static Liste.Data data() throws Exception {
        return Liste.parse(ANSWER, 1234L);
    }

    private static List<String> titles(List<Liste.Item> items) {
        List<String> out = new ArrayList<>();
        for (Liste.Item s : items) out.add(s.title);
        return out;
    }

    /** the request line and headers, up to the empty line */
    private static String readHead(InputStream in) throws IOException {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        int m = 0;
        for (int c; (c = in.read()) >= 0; ) {
            b.write(c);
            m = (c == '\r' || c == '\n') ? m + 1 : 0;
            if (m == 4) break;
        }
        return b.toString(StandardCharsets.UTF_8.name());
    }

    // ---------- parsing ----------

    @Test
    public void parsesTheServerAnswerInItsOrder() throws Exception {
        Liste.Data d = data();
        assertEquals(5, d.songs.size());
        assertEquals("2026-12-19T17:30:00", d.stand);
        assertEquals(1234L, d.fetched);   // the server says nothing about it: the phone's time of fetching
        assertEquals(4, d.visible());
        Liste.Item c = d.songs.get(0);
        assertEquals("copper sky\ttalvina", c.key);
        assertEquals("Copper Sky", c.title);
        assertEquals("Talvina", c.artist);
        assertEquals(3, c.count);
        assertEquals("AbCdEfGhIjK", c.ytId);
        assertEquals(1, c.ytAlts.size());           // the alternative without a proper id is dropped
        assertTrue(c.ytBad.contains("bbbbbbbbbbb"));
        assertTrue(d.songs.get(2).removed);
        assertEquals("2026-12-16T19:05:45", d.songs.get(2).removedAt);
        assertEquals("Dezember 2026", c.month());
        assertTrue(c.when(), c.when().endsWith("· 3× erkannt · Shazam · DocMusic"));
        assertTrue(c.when(), c.when().startsWith("Mi 16.12.2026 · 18:19"));
        assertEquals(1, d.hidden().size());
    }

    @Test
    public void theAppsOwnCopyRoundTrips() throws Exception {
        Liste.Data d = data();
        Liste.Data back = Liste.parse(d.toJson(), 0);
        assertEquals(1234L, back.fetched);          // "geholt" is kept in the copy
        assertEquals(d.stand, back.stand);
        assertEquals(titles(d.songs), titles(back.songs));
        assertEquals("AbCdEfGhIjK", back.songs.get(0).ytId);
        assertEquals("aaaaaaaaaaa", back.songs.get(0).ytAlts.get(0).id);
        assertTrue(back.songs.get(2).removed);
        assertEquals(d.visible(), back.visible());
    }

    @Test
    public void aBareListFileAndBrokenAnswers() throws Exception {
        Liste.Data d = Liste.parse("[{\"title\":\"A\",\"artist\":\"B\"},{\"title\":\"A\",\"artist\":\"B\"},{}]", 5);
        assertEquals(1, d.songs.size());            // doubles and empty entries dropped
        assertEquals("a\tb", d.songs.get(0).key);   // no key from the server: the Mac's own normalization
        for (String bad : new String[]{"", "<html>", "{\"ok\":true}", "{\"app\":\"other\",\"songs\":[]}"}) {
            try {
                Liste.parse(bad, 0);
                fail("should not parse: " + bad);
            } catch (org.json.JSONException expected) {
                // fine
            }
        }
    }

    // ---------- the forgiving search ----------

    @Test
    public void emptySearchShowsEverythingButTheHidden() throws Exception {
        Liste.Shown s = Liste.filter(data().songs, "  ");
        assertEquals(List.of("Copper Sky", "Lumo", "Straße", "Under Glass"), titles(s.songs));
        assertEquals(-1, s.nearFrom);
        assertEquals("4 Songs", s.count(false));
    }

    @Test
    public void caseAccentsAndSharpSDoNotCount() throws Exception {
        List<Liste.Item> all = data().songs;
        assertEquals(List.of("Lumo"), titles(Liste.filter(all, "RENEE").songs));
        assertEquals(List.of("Straße"), titles(Liste.filter(all, "strasse").songs));
        assertEquals(List.of("Straße"), titles(Liste.filter(all, "bärte").songs));
        assertEquals(List.of("Straße"), titles(Liste.filter(all, "baerte").songs));         // one letter more: similar
        assertEquals(List.of("Copper Sky"), titles(Liste.filter(all, "talvina copper").songs));   // every word must match
        assertTrue(Liste.filter(all, "talvina lumo").songs.isEmpty());
        assertTrue(Liste.filter(all, "byteweaver").songs.isEmpty());                          // hidden: never shown
        assertEquals("0 von 4 Songs", Liste.filter(all, "byteweaver").count(true));
    }

    @Test
    public void typosAndSimilarSoundsFindTheSong() throws Exception {
        List<Liste.Item> all = data().songs;
        assertEquals(List.of("Copper Sky"), titles(Liste.filter(all, "Tavlina").songs));     // swapped letters
        assertEquals(List.of("Under Glass"), titles(Liste.filter(all, "linden parc").songs)); // c ~ k
        assertEquals(List.of("Under Glass"), titles(Liste.filter(all, "Lindenn").songs));    // doubled letter
        assertEquals(List.of("Copper Sky"), titles(Liste.filter(all, "kopper").songs));      // c ~ k, pp ~ p
        assertTrue(Liste.filter(all, "xyzzy").songs.isEmpty());
        assertEquals(1, Liste.dl("talvina", "tavlina", 1));
        assertEquals("filip", Liste.fold("phillip"));
    }

    @Test
    public void exactHitsComeFirstThenTheSimilarOnes() throws Exception {
        List<Liste.Item> all = new ArrayList<>(data().songs);
        // "Lummo" (newer) only sounds like the search "lumo"; "Lumo" is the exact hit
        all.add(0, new Liste.Item("lummo\tx", "Lummo", "X", "", "", "2026-12-18T10:00", 1, null, false, "",
                "", "", "", false, null, null));
        Liste.Shown s = Liste.filter(all, "lumo");
        assertEquals(List.of("Lumo", "Lummo"), titles(s.songs));
        assertEquals(1, s.nearFrom);
        assertEquals("2 von 5 Songs", s.count(true));
    }

    // ---------- playing what is shown ----------

    @Test
    public void zufallPlaysEveryShownSongOnceAndListOrderFromARow() throws Exception {
        Liste.Shown s = Liste.filter(data().songs, "");
        List<Song> songs = new ArrayList<>();
        for (Liste.Item it : s.songs) songs.add(it.song());
        Queue z = Queue.shuffled(songs, new Random(7), true);
        assertTrue(z.shuffled);
        assertTrue(z.fromList);
        assertEquals("Zufall 1 / 4", z.label());
        Set<String> seen = new HashSet<>();
        for (Song x = z.current(); x != null; x = z.advance()) assertTrue(seen.add(x.title));
        assertEquals(Set.of("Copper Sky", "Lumo", "Straße", "Under Glass"), seen);   // never the hidden one
        assertEquals("Alle Lieder gespielt.", z.endText());
        // the same seed gives the same order (and a different seed another one, for these four)
        List<String> a = new ArrayList<>(), b = new ArrayList<>();
        Queue z1 = Queue.shuffled(songs, new Random(7), true), z2 = Queue.shuffled(songs, new Random(7), true);
        for (Song x = z1.current(); x != null; x = z1.advance()) a.add(x.title);
        for (Song x = z2.current(); x != null; x = z2.advance()) b.add(x.title);
        assertEquals(a, b);

        Queue q = Queue.inOrder(songs, 1, true);
        assertEquals("Meine Liste 1 / 3", q.label());
        assertEquals("Lumo", q.current().title);
        assertEquals("Straße", q.advance().title);
        assertEquals("Ende der Liste.", q.endText());
        assertEquals("Ende des Verlaufs.", Queue.inOrder(songs, 0).endText());
        // the player's song: the YouTube link is the search, the time the list's last_seen
        Song c = s.songs.get(0).song();
        assertTrue(Song.isYoutube(c.links.get(0)));
        assertEquals(Liste.millis("2026-12-16T18:19"), c.t);
    }

    // ---------- ✕ and "Rückgängig" ----------

    @Test
    public void onlyTheLastWishPerSongWaits() {
        Liste.Pending p = new Liste.Pending();
        p.want("a", true, "t1");
        p.want("b", true, "t2");
        p.want("a", false, "");        // "Rückgängig" of a
        assertEquals(2, p.size());
        List<Liste.Pending.Op> ops = p.all();
        assertEquals("b", ops.get(0).key);
        assertEquals("a", ops.get(1).key);
        assertFalse(ops.get(1).remove);
        // the Mac confirmed the old ✕ of b, but meanwhile b was undone: the undo still waits
        Liste.Pending.Op oldB = ops.get(0);
        p.want("b", false, "");
        p.done(oldB);
        assertEquals(2, p.size());
        p.done(p.all().get(1));
        assertEquals(1, p.size());
        // survives the app being closed
        Liste.Pending back = Liste.Pending.parse(p.toJson());
        assertEquals(1, back.size());
        assertEquals("a", back.all().get(0).key);
        assertFalse(back.all().get(0).remove);
        assertEquals(0, Liste.Pending.parse("kaputt").size());
    }

    @Test
    public void aFreshListKeepsTheWaitingChanges() throws Exception {
        Liste.Data d = data();
        Liste.Pending p = new Liste.Pending();
        p.want("lumo\trenée arlo", true, "2026-12-19T18:00:00");   // ✕ the Mac has not heard yet
        p.want("grey rays\tbyteweaver", false, "");              // undo it has not heard yet
        p.want("unknown\tsong", true, "x");
        Liste.overlay(d, p);
        assertTrue(d.byKey("lumo\trenée arlo").removed);
        assertEquals("2026-12-19T18:00:00", d.byKey("lumo\trenée arlo").removedAt);
        assertFalse(d.byKey("grey rays\tbyteweaver").removed);
        assertEquals(List.of("Copper Sky", "Grey Rays", "Straße", "Under Glass"), titles(Liste.filter(d.songs, "").songs));
    }

    // ---------- the Mac's videos ----------

    @Test
    public void theMacsVideosGoIntoTheAppsMemory() throws Exception {
        Map<String, String> m = new HashMap<>();
        VideoCache v = new VideoCache(new VideoCache.Store() {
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
        });
        Liste.Data d = data();
        assertEquals(1, Liste.seed(v, d.songs, 100));
        VideoCache.Entry e = v.get("Talvina", "Copper Sky");
        assertNotNull(e);
        assertEquals("AbCdEfGhIjK", e.id);
        assertEquals("Copper Sky · Talvina - Topic", e.info);
        assertEquals("aaaaaaaaaaa", e.alts.get(0).id);
        assertTrue(e.bad.contains("bbbbbbbbbbb"));
        assertNull(v.get("Renée Arlo", "Lumo"));            // nothing known: the app searches it once
        // a video Doc pasted in the app stays; an id the app found broken is not taken again
        v.put("Talvina", "Copper Sky", VideoCache.manual("ccccccccccc", 200));
        assertEquals(0, Liste.seed(v, d.songs, 300));
        assertEquals("ccccccccccc", v.get("Talvina", "Copper Sky").id);
        v.put("Talvina", "Copper Sky", VideoCache.next(new VideoCache.Entry("AbCdEfGhIjK", "", null, null, false, 0), 400));
        assertEquals(0, Liste.seed(v, d.songs, 500));
        assertFalse(v.get("Talvina", "Copper Sky").playable());
    }

    // ---------- the Mac's address ----------

    @Test
    public void onlyPrivateAddressesForTheMac() {
        assertEquals("http://192.168.43.136:8770", Liste.normalizeMac("192.168.43.136"));
        assertEquals("http://192.168.43.136:8770", Liste.normalizeMac(" http://192.168.43.136:8770/ "));
        assertEquals("http://10.0.0.5:8771", Liste.normalizeMac("10.0.0.5:8771"));
        assertEquals("http://172.20.1.2:8770", Liste.normalizeMac("172.20.1.2"));
        assertEquals("http://100.101.1.2:8770", Liste.normalizeMac("100.101.1.2"));   // Tailscale
        assertNull(Liste.normalizeMac("8.8.8.8"));
        assertNull(Liste.normalizeMac("172.32.0.1"));
        assertNull(Liste.normalizeMac("https://192.168.1.2"));
        assertNull(Liste.normalizeMac("mac.local"));
        assertNull(Liste.normalizeMac("192.168.1.300"));
        assertNull(Liste.normalizeMac("192.168.1.2:99999"));
        assertNull(Liste.normalizeMac(""));
        assertEquals("http://192.168.43.136:8770", Liste.DEFAULT_MAC);
    }

    // ---------- the client against a stand-in of liste-server.py ----------

    @Test
    public void fetchesTheListAndSendsTheQueueInOrder() throws Exception {
        List<String> calls = new ArrayList<>();
        // a tiny HTTP/1.1 server on a free port (the JVM tests see android.jar, not the JDK's HttpServer)
        ServerSocket srv = new ServerSocket(0, 10, InetAddress.getByName("127.0.0.1"));
        Thread t = new Thread(() -> {
            while (!srv.isClosed()) {
                try (Socket so = srv.accept()) {
                    InputStream in = so.getInputStream();
                    String head = readHead(in);
                    String[] lines = head.split("\r\n");
                    String[] req = lines[0].split(" ");
                    Map<String, String> h = new HashMap<>();
                    for (int i = 1; i < lines.length; i++) {
                        int c = lines[i].indexOf(':');
                        if (c > 0) h.put(lines[i].substring(0, c).trim().toLowerCase(Locale.ROOT), lines[i].substring(c + 1).trim());
                    }
                    int len = h.containsKey("content-length") ? Integer.parseInt(h.get("content-length")) : 0;
                    byte[] body = new byte[len];
                    for (int n = 0; n < len; ) n += in.read(body, n, len - n);
                    // the server lets other devices in only without an Origin header and with a JSON body
                    int st = 200;
                    String out = "{\"ok\":true}";
                    String ctype = h.get("content-type");
                    if (h.containsKey("origin")) st = 403;
                    else if (req[0].equals("GET") && req[1].equals("/liste.json")) out = ANSWER;
                    else if (req[0].equals("POST") && ctype != null && ctype.startsWith("application/json")) {
                        String key;
                        try {
                            key = new JSONObject(new String(body, StandardCharsets.UTF_8)).getString("key");
                        } catch (org.json.JSONException e) {
                            key = "?";
                        }
                        synchronized (calls) {
                            calls.add(req[1] + " " + key);
                        }
                        if (key.equals("gone")) st = 404;
                        if (key.equals("boom")) st = 500;
                    } else st = 404;
                    byte[] b = out.getBytes(StandardCharsets.UTF_8);
                    OutputStream o = so.getOutputStream();
                    o.write(("HTTP/1.1 " + st + " X\r\nContent-Type: application/json\r\nContent-Length: " + b.length
                            + "\r\nConnection: close\r\n\r\n").getBytes(StandardCharsets.US_ASCII));
                    o.write(b);
                    o.flush();
                } catch (IOException e) {
                    // closed
                }
            }
        });
        t.setDaemon(true);
        t.start();
        try {
            Liste.Client c = new Liste.Client("http://127.0.0.1:" + srv.getLocalPort());
            assertEquals(5, Liste.parse(c.fetchList(), 0).songs.size());

            Liste.Pending p = new Liste.Pending();
            p.want("lumo\trenée arlo", true, "t");
            p.want("gone", true, "t");             // the Mac does not know it (any more): dropped, not retried
            p.want("lumo\trenée arlo", false, "");   // undo goes after the ✕ was replaced: only the undo is sent
            p.want("copper sky\ttalvina", true, "t");
            assertEquals(2, Liste.flush(c, p));
            assertEquals(List.of("/api/remove gone", "/api/restore lumo\trenée arlo",
                    "/api/remove copper sky\ttalvina"), calls);
            assertEquals(0, p.size());

            calls.clear();
            p.want("boom", true, "t");
            p.want("later", true, "t");
            try {
                Liste.flush(c, p);
                fail("a server error stops the round");
            } catch (Liste.MacFail expected) {
                assertFalse(expected.gone);
            }
            assertEquals(List.of("/api/remove boom"), calls);
            assertEquals(2, p.size());             // both wait for the next try
        } finally {
            srv.close();
        }
        // nobody there: an IOException, the queue stays
        Liste.Pending p = new Liste.Pending();
        p.want("x", true, "t");
        try {
            Liste.flush(new Liste.Client("http://127.0.0.1:9"), p);
            fail("nobody listens on port 9");
        } catch (IOException expected) {
            assertEquals(1, p.size());
        }
    }

    // ---------- the songs recognised on this phone ----------

    private static Song heard(String title, String artist, String iso) {
        return new Song(Liste.millis(iso), title, artist, "", "", "", "", new ArrayList<>());
    }

    @Test
    public void recognisedSongsAppearInTheList() throws Exception {
        Liste.Data d = data();
        List<Song> h = List.of(heard("New One", "Somebody", "2026-12-24T20:15:30"),
                heard("lumo", "RENÉE ARLO", "2026-12-20T09:00:10"),        // known: moves up, no double
                heard("Copper Sky", "Talvina", "2026-12-16T18:19:40"),     // the Mac counted this one already
                heard("Grey Rays", "byteweaver", "2026-12-15T10:00:00"));  // hidden: stays hidden
        assertTrue(Liste.addHistory(d, h));
        assertEquals(List.of("New One", "Lumo", "Copper Sky", "Grey Rays", "Straße", "Under Glass"), titles(d.songs));
        assertTrue(d.songs.get(0).local);
        assertEquals(List.of("docmusik"), d.songs.get(0).sources);
        assertEquals(2, d.songs.get(1).count);
        assertFalse(d.songs.get(1).local);
        assertEquals(3, d.songs.get(2).count);
        assertTrue(d.songs.get(3).removed);
        assertFalse(Liste.addHistory(d, h));                               // again: nothing changes
        Liste.Data back = Liste.parse(d.toJson(), 0);
        assertTrue(back.songs.get(0).local);
        assertFalse(Liste.addHistory(back, h));
    }

    @Test
    public void recognisedSongsWorkWithoutAnyListFromTheMac() throws Exception {
        Liste.Data d = new Liste.Data(new ArrayList<>(), "", 0);
        assertTrue(Liste.addHistory(d, List.of(heard("A", "B", "2026-12-24T20:15"), heard("A", "B", "2026-12-23T20:15"))));
        assertEquals(1, d.songs.size());
        assertEquals(2, d.songs.get(0).count);
        assertEquals("2026-12-23T20:15", d.songs.get(0).firstSeen);
        assertEquals("2026-12-24T20:15", d.songs.get(0).lastSeen);
    }

    @Test
    public void aFreshListKeepsThePhonesOwnSongs() throws Exception {
        Liste.Data old = data();
        Liste.addHistory(old, List.of(heard("New One", "Somebody", "2026-12-24T20:15")));
        old.songs.get(0).removed = true;
        old.songs.get(0).removedAt = "2026-12-24T21:00:00";
        Liste.Pending p = new Liste.Pending();
        Liste.Data fresh = data();
        Liste.keepLocal(fresh, old, p);
        assertEquals("New One", fresh.songs.get(0).title);
        assertTrue(fresh.songs.get(0).removed);
        assertEquals(0, p.size());                  // the Mac does not know it: nothing to tell
        // the Mac has it by now: one entry, the phone's ✕ stays and goes to the Mac
        Liste.Data mac = Liste.parse("[{\"title\":\"New One\",\"artist\":\"Somebody\"}]", 1);
        Liste.keepLocal(mac, old, p);
        assertEquals(1, mac.songs.size());
        assertTrue(mac.songs.get(0).removed);
        assertFalse(mac.songs.get(0).local);
        assertEquals(1, p.size());
    }
}
