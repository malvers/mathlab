package de.docalvers.docmusik;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.fail;
import static org.junit.Assume.assumeTrue;

import org.json.JSONObject;
import org.junit.Test;

import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

/**
 * The one test that really talks to AudD - skipped unless asked for (see app/build.gradle), because every call
 * costs one of the account's requests. It runs the app's own code: raw PCM -> Wav.encode -> Audd.Request -> interpret.
 * The token is read from ~/.config/audd/token into memory only and never printed; only title and artist are.
 */
public class LiveAuddTest {

    @Test
    public void recognisesAClip() throws Exception {
        String pcmPath = System.getProperty("docmusik.livePcm", "");
        assumeTrue("live AudD test not asked for", !pcmPath.isEmpty());
        byte[] raw = Files.readAllBytes(Paths.get(pcmPath));
        short[] pcm = new short[raw.length / 2];
        ByteBuffer.wrap(raw).order(ByteOrder.LITTLE_ENDIAN).asShortBuffer().get(pcm);
        int peak = Wav.peak(pcm, pcm.length);
        short[] out = Wav.amplify(pcm, pcm.length, Wav.gainFor(peak));
        byte[] wav = Wav.encode(out, out.length, 44100);

        boolean bad = !System.getProperty("docmusik.liveBadToken", "").isEmpty();
        String token = bad ? "docmusik-invalid-token-check" : token();
        JSONObject body = new Audd.Request().send(wav, "aufnahme.wav", token);
        if (bad) {
            try {
                Audd.interpret(body, token, System.currentTimeMillis());
                fail("an invalid token was accepted");
            } catch (Audd.Fail f) {
                System.out.println("LIVE (invalid token): " + f.getMessage() + " | " + f.detail);
                assertEquals("AudD: Token ungültig. Bitte in den Einstellungen neu einfügen.", f.getMessage());
            }
            return;
        }
        Song s;
        try {
            s = Audd.interpret(body, token, System.currentTimeMillis());
        } catch (Audd.Fail f) {
            throw new AssertionError("AudD said: " + f.getMessage() + " | " + f.detail);
        }
        assertNotNull("AudD found nothing in the clip", s);
        System.out.println("LIVE: " + s.title + " – " + s.artist + " · " + s.album + " · " + Song.fmtRelease(s.release)
                + " · " + s.links.size() + " links, " + (wav.length / 1024) + " KB WAV sent");
        for (String[] l : s.links) System.out.println("  " + l[0] + ": " + l[1]);
    }

    private static String token() throws Exception {
        Path p = Paths.get(System.getProperty("user.home"), ".config", "audd", "token");
        assumeTrue("no ~/.config/audd/token", Files.exists(p));
        return new String(Files.readAllBytes(p), java.nio.charset.StandardCharsets.UTF_8).trim();
    }
}
