package de.docalvers.docmusik;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import org.json.JSONObject;
import org.junit.Test;

import java.nio.charset.StandardCharsets;
import java.util.List;

/** Reading AudD's answers (shapes from docs.audd.io) and building the request body. No network. */
public class AuddTest {
    // a made-up token for the tests - never a real one
    private static final String T = "test-token-0000";

    private static final String HIT = "{\"status\":\"success\",\"result\":{"
            + "\"artist\":\"Imagine Dragons\",\"title\":\"Warriors\",\"album\":\"Warriors\","
            + "\"release_date\":\"2014-09-18\",\"label\":\"Universal Music\",\"timecode\":\"00:40\","
            + "\"song_link\":\"https://lis.tn/Warriors\","
            + "\"apple_music\":{\"url\":\"https://music.apple.com/us/album/warriors/1440831203?i=1440831624\"},"
            + "\"spotify\":{\"external_urls\":{\"spotify\":\"https://open.spotify.com/track/1lgN0A2Vki2FTON5PYq42m\"}},"
            + "\"deezer\":{\"link\":\"https://www.deezer.com/track/85963521\"}}}";

    @Test
    public void hit() throws Exception {
        Song s = Audd.interpret(new JSONObject(HIT), T, 1765881600000L);
        assertEquals("Warriors", s.title);
        assertEquals("Imagine Dragons", s.artist);
        assertEquals("Warriors", s.album);
        assertEquals("2014-09-18", s.release);
        assertEquals("18.09.2014", Song.fmtRelease(s.release));
        assertEquals("Universal Music", s.label);
        assertEquals("00:40", s.timecode);
        assertEquals(1765881600000L, s.t);
        List<String[]> l = s.links;
        assertEquals(5, l.size());
        // YouTube search first, then Spotify, Apple Music, Deezer, lis.tn - as on the web page
        assertEquals("YouTube", l.get(0)[0]);
        assertEquals("https://www.youtube.com/results?search_query=Imagine%20Dragons%20Warriors", l.get(0)[1]);
        assertEquals("Spotify", l.get(1)[0]);
        assertEquals("Apple Music", l.get(2)[0]);
        assertEquals("Deezer", l.get(3)[0]);
        assertEquals("lis.tn", l.get(4)[0]);
        assertEquals("https://lis.tn/Warriors", l.get(4)[1]);
    }

    @Test
    public void arrayResultAndMissingParts() throws Exception {
        String body = "{\"status\":\"success\",\"result\":[{\"artist\":\"A & B\",\"title\":\"Ä/ö?\","
                + "\"album\":null,\"song_link\":\"http://insecure.example\",\"spotify\":null}]}";
        Song s = Audd.interpret(new JSONObject(body), T, 0);
        assertEquals("A & B", s.artist);
        assertEquals("", s.album);                      // JSON null is empty, not "null"
        assertEquals(1, s.links.size());                // http:// link dropped, only the YouTube search
        assertEquals("https://www.youtube.com/results?search_query=A%20%26%20B%20%C3%84%2F%C3%B6%3F", s.links.get(0)[1]);
    }

    @Test
    public void nothingFound() throws Exception {
        assertNull(Audd.interpret(new JSONObject("{\"status\":\"success\",\"result\":null}"), T, 0));
        assertNull(Audd.interpret(new JSONObject("{\"status\":\"success\",\"result\":[]}"), T, 0));
        assertNull(Audd.interpret(new JSONObject("{\"status\":\"success\"}"), T, 0));
    }

    @Test
    public void errorsInGerman() {
        expect(900, "AudD: Token ungültig. Bitte in den Einstellungen neu einfügen.");
        expect(901, "AudD: kein Token angekommen bzw. Limit ohne Token erreicht.");
        expect(902, "AudD: Kontingent aufgebraucht. Im Dashboard (dashboard.audd.io) Guthaben bzw. Abo prüfen.");
        expect(903, "AudD: Token ist gesperrt/deaktiviert. Im Dashboard nachsehen.");
        expect(300, "AudD: Aufnahme zu kurz oder zu leise für einen Fingerabdruck.");
        expect(500, "AudD: ungültige Audiodatei.");
        expect(611, "AudD: zu viele Anfragen, kurz warten.");
        expect(42, "AudD-Fehler #42.");
    }

    private static void expect(int code, String message) {
        String body = "{\"status\":\"error\",\"error\":{\"error_code\":" + code + ",\"error_message\":\"x\"}}";
        try {
            Audd.interpret(new JSONObject(body), T, 0);
            fail("no Fail for " + code);
        } catch (Audd.Fail f) {
            assertEquals(message, f.getMessage());
            assertEquals("AudD #" + code + ": x", f.detail);
        } catch (Exception e) {
            fail(e.toString());
        }
    }

    @Test
    public void tokenNeverInAnError() throws Exception {
        // AudD echoes request_params (token included) in error answers
        String body = "{\"status\":\"error\",\"error\":{\"error_code\":900,\"error_message\":\"bad token " + T + "\"},"
                + "\"request_params\":{\"api_token\":\"" + T + "\"}}";
        try {
            Audd.interpret(new JSONObject(body), T, 0);
            fail();
        } catch (Audd.Fail f) {
            assertFalse(f.getMessage().contains(T));
            assertFalse(f.detail.contains(T));
            assertEquals("AudD #900: bad token •••", f.detail);
        }
    }

    @Test
    public void unexpectedStatus() throws Exception {
        try {
            Audd.interpret(new JSONObject("{\"status\":\"maybe\"}"), T, 0);
            fail();
        } catch (Audd.Fail f) {
            assertEquals("AudD: unerwarteter Status „maybe“.", f.getMessage());
        }
    }

    @Test
    public void multipartBody() {
        byte[] wav = Wav.encode(new short[]{1, 2, 3}, 3, 44100);
        byte[] body = Audd.multipart("BND", T, wav, "aufnahme.wav");
        String s = new String(body, StandardCharsets.ISO_8859_1);
        String expectedHead = "--BND\r\nContent-Disposition: form-data; name=\"api_token\"\r\n\r\n" + T + "\r\n"
                + "--BND\r\nContent-Disposition: form-data; name=\"return\"\r\n\r\napple_music,spotify,deezer\r\n"
                + "--BND\r\nContent-Disposition: form-data; name=\"market\"\r\n\r\nde\r\n"
                + "--BND\r\nContent-Disposition: form-data; name=\"file\"; filename=\"aufnahme.wav\"\r\n"
                + "Content-Type: audio/wav\r\n\r\n";
        assertTrue(s.startsWith(expectedHead));
        assertTrue(s.endsWith("\r\n--BND--\r\n"));
        // the WAV sits in there byte for byte
        int at = expectedHead.length();
        for (int i = 0; i < wav.length; i++) assertEquals(wav[i], body[at + i]);
        assertEquals(expectedHead.length() + wav.length + "\r\n--BND--\r\n".length(), body.length);
    }

    @Test
    public void tooBigNeverSent() {
        try {
            new Audd.Request().send(new byte[Audd.MAX_UPLOAD + 1], "a.wav", T);
            fail();
        } catch (Audd.Fail f) {
            assertEquals("Aufnahme zu groß für AudD (10,0 MB, max. 10 MB).", f.getMessage());
        }
    }
}
