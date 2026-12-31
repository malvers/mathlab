package de.docalvers.docmusik;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.json.JSONObject;
import org.junit.Test;

import java.util.ArrayList;
import java.util.List;

/** The search URL, the answer parser, the ranking, the error texts and the pasted-link parser - fixtures only. */
public class YouTubeTest {
    private static final String KEY = "TEST-KEY-not-a-real-key-0000000000000"; // placeholder, deliberately not key-shaped

    /** shaped like a real search.list answer with fields=items(id/videoId,snippet(title,channelTitle,liveBroadcastContent)) */
    private static final String RIVERS = "{\"items\":["
            + "{\"id\":{\"videoId\":\"aaaaaaaaaa1\"},\"snippet\":{\"title\":\"Rea Garvey &amp; Imran - Rivers (Live at Rock am Ring)\","
            + "\"channelTitle\":\"Rock am Ring\",\"liveBroadcastContent\":\"none\"}},"
            + "{\"id\":{\"videoId\":\"aaaaaaaaaa2\"},\"snippet\":{\"title\":\"Rivers (Lyrics)\",\"channelTitle\":\"Lyric Land\","
            + "\"liveBroadcastContent\":\"none\"}},"
            + "{\"id\":{\"kind\":\"youtube#channel\"},\"snippet\":{\"title\":\"no video\"}},"
            + "{\"id\":{\"videoId\":\"9850qGeRCf4\"},\"snippet\":{\"title\":\"Rea Garvey, Imran - Rivers (Official Video)\","
            + "\"channelTitle\":\"Rea Garvey\",\"liveBroadcastContent\":\"none\"}},"
            + "{\"id\":{\"videoId\":\"aaaaaaaaaa4\"},\"snippet\":{\"title\":\"Rivers\",\"channelTitle\":\"Rea Garvey - Topic\","
            + "\"liveBroadcastContent\":\"none\"}},"
            + "{\"id\":{\"videoId\":\"aaaaaaaaaa5\"},\"snippet\":{\"title\":\"Rivers 24/7 radio\",\"channelTitle\":\"Rea Garvey\","
            + "\"liveBroadcastContent\":\"live\"}},"
            + "{\"id\":{\"videoId\":\"short\"},\"snippet\":{\"title\":\"broken id\"}}"
            + "]}";

    @Test
    public void searchUrlHasTheFiltersAndNeverTheKey() {
        String u = YouTube.searchUrl("Rea Garvey & Imran Rivers");
        assertTrue(u.startsWith("https://www.googleapis.com/youtube/v3/search?part=snippet&type=video"));
        assertTrue(u.contains("&videoEmbeddable=true&videoSyndicated=true&regionCode=DE"));
        assertTrue(u.contains("&maxResults=8"));
        assertTrue(u.endsWith("&q=Rea%20Garvey%20%26%20Imran%20Rivers"));
        assertFalse(u.contains("key="));
    }

    @Test
    public void parsesHitsDecodesEntitiesAndDropsNonVideos() throws Exception {
        List<YouTube.Hit> h = YouTube.parse(new JSONObject(RIVERS));
        assertEquals(5, h.size());
        assertEquals("aaaaaaaaaa1", h.get(0).id);
        assertEquals("Rea Garvey & Imran - Rivers (Live at Rock am Ring)", h.get(0).title);
        assertFalse(h.get(0).live);
        assertTrue(h.get(4).live);
        assertEquals("Rivers · Rea Garvey - Topic", h.get(3).info());
        assertEquals(0, YouTube.parse(new JSONObject("{}")).size());
        assertEquals(0, YouTube.parse(null).size());
    }

    @Test
    public void ranksTheRecordFirstLiveLyricsAndStreamsLast() throws Exception {
        List<YouTube.Hit> r = YouTube.rank("Rea Garvey & Imran", "Rivers", YouTube.parse(new JSONObject(RIVERS)));
        // the artist's own channel and the "- Topic" channel win, the official video by YouTube's order of equals
        assertEquals("aaaaaaaaaa4", r.get(0).id);   // Topic: +4 title +4 channel
        assertEquals("9850qGeRCf4", r.get(1).id);   // own channel: +4 +3
        List<String> rest = new ArrayList<>();
        for (int i = 2; i < r.size(); i++) rest.add(r.get(i).id);
        assertEquals(List.of("aaaaaaaaaa1", "aaaaaaaaaa2", "aaaaaaaaaa5"), rest);   // live/lyrics: YouTube order

        // "live" in the song's own title is no penalty
        List<YouTube.Hit> live = new ArrayList<>();
        live.add(new YouTube.Hit("bbbbbbbbbb1", "Other song", "Someone", false));
        live.add(new YouTube.Hit("bbbbbbbbbb2", "Live and Let Die (Live)", "Paul McCartney", false));
        assertEquals("bbbbbbbbbb2", YouTube.rank("Paul McCartney", "Live and Let Die", live).get(0).id);
    }

    @Test
    public void looseTitleAndArtistAsOnTheMac() {
        assertEquals("rivers", YouTube.looseTitle("Rivers (Radio Edit) [feat. X]"));
        assertEquals("rivers", YouTube.looseTitle("Rivers - Remastered 2011"));
        assertEquals("rivers", YouTube.looseTitle("Rivers feat. Imran"));
        assertEquals("rea garvey", YouTube.looseArtist("Rea Garvey & Imran"));
        assertEquals("björk", YouTube.looseArtist("Björk"));
        assertEquals("don t stop me now", YouTube.words("Don’t Stop Me Now"));
        assertEquals("a b", YouTube.norm("  A   b "));
    }

    @Test
    public void errorsInGermanWithoutTheKey() throws Exception {
        YouTube.Fail quota = YouTube.error(403, new JSONObject("{\"error\":{\"code\":403,\"message\":\"The request "
                + "cannot be completed because you have exceeded your quota.\",\"errors\":[{\"reason\":\"quotaExceeded\"}]}}"), KEY);
        assertTrue(quota.getMessage().startsWith("YouTube-Tageskontingent aufgebraucht"));
        assertTrue(quota.stop);

        YouTube.Fail bad = YouTube.error(400, new JSONObject("{\"error\":{\"code\":400,\"message\":\"API key not valid. "
                + "Please pass a valid API key. key=" + KEY + "\",\"errors\":[{\"reason\":\"badRequest\"}],"
                + "\"details\":[{\"reason\":\"API_KEY_INVALID\"}]}}"), KEY);
        assertTrue(bad.getMessage().contains("Schlüssel ist ungültig"));
        assertFalse(bad.detail.contains(KEY));
        assertFalse(bad.getMessage().contains(KEY));

        YouTube.Fail off = YouTube.error(403, new JSONObject("{\"error\":{\"code\":403,\"message\":\"YouTube Data API v3 "
                + "has not been used in project 1 before or it is disabled.\",\"errors\":[{\"reason\":\"accessNotConfigured\"}]}}"), KEY);
        assertTrue(off.getMessage().contains("nicht aktiviert"));

        YouTube.Fail blocked = YouTube.error(403, new JSONObject("{\"error\":{\"code\":403,\"message\":\"Requests from "
                + "this Android client application <empty> are blocked.\",\"details\":[{\"reason\":\"API_KEY_ANDROID_APP_BLOCKED\"}]}}"), KEY);
        assertTrue(blocked.getMessage().contains("gesperrt"));

        YouTube.Fail busy = YouTube.error(503, new JSONObject("{}"), KEY);
        assertFalse(busy.stop);
        assertTrue(busy.getMessage().contains("überlastet"));
    }

    @Test
    public void videoIdFromPastedLinks() {
        assertEquals("9850qGeRCf4", YouTube.videoId("9850qGeRCf4"));
        assertEquals("9850qGeRCf4", YouTube.videoId(" https://www.youtube.com/watch?v=9850qGeRCf4&t=42s "));
        assertEquals("9850qGeRCf4", YouTube.videoId("https://m.youtube.com/watch?feature=share&v=9850qGeRCf4"));
        assertEquals("9850qGeRCf4", YouTube.videoId("https://youtu.be/9850qGeRCf4?si=abc"));
        assertEquals("9850qGeRCf4", YouTube.videoId("youtu.be/9850qGeRCf4"));
        assertEquals("9850qGeRCf4", YouTube.videoId("https://www.youtube.com/shorts/9850qGeRCf4"));
        assertEquals("9850qGeRCf4", YouTube.videoId("https://www.youtube-nocookie.com/embed/9850qGeRCf4?rel=0"));
        assertEquals("9850qGeRCf4", YouTube.videoId("https://music.youtube.com/watch?v=9850qGeRCf4&list=RD"));
        assertNull(YouTube.videoId("https://evil.example/watch?v=9850qGeRCf4"));
        assertNull(YouTube.videoId("https://www.youtube.com/results?search_query=rivers"));
        assertNull(YouTube.videoId("nonsense"));
        assertNull(YouTube.videoId(""));
        assertNull(YouTube.videoId(null));
        assertNull(YouTube.videoId("9850qGeRCf4'); alert(1); ('"));
    }

    @Test
    public void unescapesTheEntitiesYouTubeSends() {
        assertEquals("Tom & Jerry's \"Song\" <3 é ☃", YouTube.unescape("Tom &amp; Jerry&#39;s &quot;Song&quot; &lt;3 &#233; &#x2603;"));
        assertEquals("a &bogus; b", YouTube.unescape("a &bogus; b"));
        assertEquals("", YouTube.unescape(null));
    }

    // ---------- "Im Hintergrund hören" ----------

    @Test
    public void handoverGoesToYouTubeMusicFirst() {
        List<String[]> t = YouTube.handover("AbCdEfGhIjK", "Rea Garvey", "Rivers");
        assertEquals(3, t.size());
        assertEquals(YouTube.PKG_MUSIC, t.get(0)[0]);
        assertEquals("https://music.youtube.com/watch?v=AbCdEfGhIjK", t.get(0)[1]);
        assertEquals(YouTube.PKG_YOUTUBE, t.get(1)[0]);
        assertEquals("https://www.youtube.com/watch?v=AbCdEfGhIjK", t.get(1)[1]);
        assertNull(t.get(2)[0]);                       // last: whatever opens the link
        assertEquals("https://www.youtube.com/watch?v=AbCdEfGhIjK", t.get(2)[1]);
    }

    @Test
    public void handoverWithoutVideoSearchesOnYouTube() {
        List<String[]> t = YouTube.handover(null, "Nordlicht Kollektiv", "Durch die Nacht & mehr");
        assertEquals("https://music.youtube.com/search?q=Nordlicht%20Kollektiv%20Durch%20die%20Nacht%20%26%20mehr",
                t.get(0)[1]);
        assertEquals("https://www.youtube.com/results?search_query=Nordlicht%20Kollektiv%20Durch%20die%20Nacht%20%26%20mehr",
                t.get(1)[1]);
        // a broken id is no video: the search again, never a made-up watch link
        assertTrue(YouTube.handover("x'); alert(1", "A", "B").get(0)[1].startsWith("https://music.youtube.com/search?q="));
        for (String[] x : t) assertTrue(Song.safeUrl(x[1]));
    }

    @Test
    public void aListBecomesOneTemporaryPlaylist() {
        assertEquals("https://www.youtube.com/watch_videos?video_ids=AbCdEfGhIjK,aaaaa-aa_aa",
                YouTube.playlistUrl(java.util.Arrays.asList("AbCdEfGhIjK", "no", null, "aaaaa-aa_aa", "AbCdEfGhIjK")));
        assertEquals(null, YouTube.playlistUrl(new java.util.ArrayList<>()));
        java.util.List<String> many = new java.util.ArrayList<>();
        for (int i = 0; i < 60; i++) many.add(String.format(java.util.Locale.ROOT, "video%06d", i));
        String url = YouTube.playlistUrl(many);
        assertEquals(50, url.split(",").length);
        assertEquals(true, url.endsWith("video000049"));
    }
}
