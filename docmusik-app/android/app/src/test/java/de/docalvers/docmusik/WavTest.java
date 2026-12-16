package de.docalvers.docmusik;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assume.assumeTrue;

import org.junit.Test;

import java.nio.ByteBuffer;
import java.nio.ByteOrder;

/** The WAV that goes to AudD: header fields, byte order, and that a real WAV reader (ffprobe) accepts it. */
public class WavTest {

    @Test
    public void headerFields() {
        short[] pcm = {0, 1, -1, 32767, -32768, 0x1234};
        byte[] w = Wav.encode(pcm, pcm.length, 44100);
        ByteBuffer b = ByteBuffer.wrap(w).order(ByteOrder.LITTLE_ENDIAN);
        assertEquals(44 + 12, w.length);
        assertEquals("RIFF", new String(w, 0, 4));
        assertEquals(36 + 12, b.getInt(4));
        assertEquals("WAVE", new String(w, 8, 4));
        assertEquals("fmt ", new String(w, 12, 4));
        assertEquals(16, b.getInt(16));
        assertEquals(1, b.getShort(20));          // PCM
        assertEquals(1, b.getShort(22));          // mono
        assertEquals(44100, b.getInt(24));
        assertEquals(88200, b.getInt(28));
        assertEquals(2, b.getShort(32));
        assertEquals(16, b.getShort(34));
        assertEquals("data", new String(w, 36, 4));
        assertEquals(12, b.getInt(40));
        for (int i = 0; i < pcm.length; i++) assertEquals(pcm[i], b.getShort(44 + 2 * i));
        assertEquals(0x34, w[44 + 10] & 0xFF);    // little endian: low byte first
        assertEquals(0x12, w[44 + 11] & 0xFF);
    }

    @Test
    public void onlyCountSamples() {
        short[] pcm = new short[100];
        byte[] w = Wav.encode(pcm, 40, 48000);
        assertEquals(44 + 80, w.length);
        assertEquals(48000, ByteBuffer.wrap(w).order(ByteOrder.LITTLE_ENDIAN).getInt(24));
    }

    @Test
    public void ffprobeReadsItBack() throws Exception {
        // android.jar hides javax.sound from these tests, so an outside reader judges the file: ffprobe, if installed
        String ffprobe = null;
        for (String c : new String[]{"/opt/homebrew/bin/ffprobe", "/usr/local/bin/ffprobe", "/usr/bin/ffprobe"}) {
            if (new java.io.File(c).canExecute()) ffprobe = c;
        }
        assumeTrue("no ffprobe on this machine", ffprobe != null);
        int rate = 44100;
        short[] pcm = new short[rate * 12];   // 12 s of a 440 Hz tone, as long as a default recording
        for (int i = 0; i < pcm.length; i++) pcm[i] = (short) Math.round(8000 * Math.sin(2 * Math.PI * 440 * i / rate));
        java.io.File f = java.io.File.createTempFile("docmusik-test", ".wav");
        try {
            java.nio.file.Files.write(f.toPath(), Wav.encode(pcm, pcm.length, rate));
            Process p = new ProcessBuilder(ffprobe, "-v", "error", "-show_entries",
                    "stream=codec_name,sample_rate,channels,duration_ts", "-of", "default=nw=1", f.getPath())
                    .redirectErrorStream(true).start();
            String out = new String(p.getInputStream().readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
            assertEquals(0, p.waitFor());
            assertTrue(out, out.contains("codec_name=pcm_s16le"));
            assertTrue(out, out.contains("sample_rate=44100"));
            assertTrue(out, out.contains("channels=1"));
            assertTrue(out, out.contains("duration_ts=" + pcm.length));
        } finally {
            f.delete();
        }
    }

    @Test
    public void levels() {
        assertEquals(Double.NEGATIVE_INFINITY, Wav.db(0), 0);
        assertEquals(0, Wav.db(32768), 1e-9);
        assertEquals(-6.02, Wav.db(16384), 0.01);
        short[] pcm = {100, -3000, 2999};
        assertEquals(3000, Wav.peak(pcm, 3));
        assertEquals(100, Wav.peak(pcm, 1));
        // full-scale square wave: RMS 0 dB
        short[] sq = {32767, -32767, 32767, -32767};
        assertEquals(0, Wav.rmsDb(sq, 0, 4), 0.01);
        assertTrue(Wav.db(10) < Wav.SILENCE_DB);   // ~ -70.3 dB: counts as silent
    }

    @Test
    public void gain() {
        assertEquals(1, Wav.gainFor(0), 0);
        assertEquals(1, Wav.gainFor(32767), 0);              // already loud: never turned down
        assertEquals(20, Wav.gainFor(100), 0);               // capped at +26 dB
        assertEquals(0.89 * 32768 / 3000, Wav.gainFor(3000), 1e-9);
        short[] loud = Wav.amplify(new short[]{3000, -3000, 0}, 3, Wav.gainFor(3000));
        assertEquals(29164, loud[0], 1);                      // about -1 dBFS
        assertEquals(-29164, loud[1], 1);
        short[] clip = Wav.amplify(new short[]{20000, -20000}, 2, 3);
        assertEquals(32767, clip[0]);
        assertEquals(-32768, clip[1]);
    }
}
