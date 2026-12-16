package de.docalvers.docmusik;

/**
 * 16-bit mono PCM -> a plain RIFF/WAVE file, plus the level maths the screen shows. No Android classes here, so the
 * JVM tests (src/test) check exactly the bytes that go to AudD.
 */
final class Wav {
    static final int HEADER = 44;
    /** loudest sample below this = nothing reached the microphone (same value as the web page and the Mac tool) */
    static final double SILENCE_DB = -70;
    /** the sent file is lifted so its loudest sample sits at about -1 dBFS, but never by more than 26 dB (x20) */
    static final double TARGET = 0.89, MAX_GAIN = 20;

    private Wav() {
    }

    /** The first {@code count} samples as a WAV file: 44-byte header, then little-endian 16-bit samples. */
    static byte[] encode(short[] pcm, int count, int rate) {
        int data = count * 2;
        byte[] out = new byte[HEADER + data];
        ascii(out, 0, "RIFF");
        le32(out, 4, 36 + data);
        ascii(out, 8, "WAVE");
        ascii(out, 12, "fmt ");
        le32(out, 16, 16);            // size of the fmt chunk
        le16(out, 20, 1);             // PCM
        le16(out, 22, 1);             // mono
        le32(out, 24, rate);
        le32(out, 28, rate * 2);      // bytes per second
        le16(out, 32, 2);             // bytes per frame
        le16(out, 34, 16);            // bits per sample
        ascii(out, 36, "data");
        le32(out, 40, data);
        for (int i = 0, o = HEADER; i < count; i++, o += 2) {
            out[o] = (byte) pcm[i];
            out[o + 1] = (byte) (pcm[i] >> 8);
        }
        return out;
    }

    /** Largest absolute sample value (0..32768). */
    static int peak(short[] pcm, int count) {
        int p = 0;
        for (int i = 0; i < count; i++) {
            int a = Math.abs(pcm[i]);
            if (a > p) p = a;
        }
        return p;
    }

    /** A peak as dBFS: 32768 = 0 dB, nothing = -Infinity. */
    static double db(int peak) {
        return peak <= 0 ? Double.NEGATIVE_INFINITY : 20 * Math.log10(peak / 32768.0);
    }

    /** RMS level of a stretch of samples in dBFS (the level meter). */
    static double rmsDb(short[] pcm, int from, int count) {
        if (count <= 0) return Double.NEGATIVE_INFINITY;
        double sum = 0;
        for (int i = from; i < from + count; i++) {
            double s = pcm[i] / 32768.0;
            sum += s * s;
        }
        return 10 * Math.log10(sum / count + 1e-12);
    }

    /** The factor that lifts {@code peak} to about -1 dBFS, at most {@link #MAX_GAIN}; never below 1. */
    static double gainFor(int peak) {
        if (peak <= 0) return 1;
        return Math.max(1, Math.min(TARGET * 32768.0 / peak, MAX_GAIN));
    }

    /** A copy of the first {@code count} samples times {@code gain}, clipped to the 16-bit range. */
    static short[] amplify(short[] pcm, int count, double gain) {
        short[] out = new short[count];
        for (int i = 0; i < count; i++) {
            long v = Math.round(pcm[i] * gain);
            out[i] = (short) Math.max(Short.MIN_VALUE, Math.min(Short.MAX_VALUE, v));
        }
        return out;
    }

    private static void ascii(byte[] b, int at, String s) {
        for (int i = 0; i < s.length(); i++) b[at + i] = (byte) s.charAt(i);
    }

    private static void le16(byte[] b, int at, int v) {
        b[at] = (byte) v;
        b[at + 1] = (byte) (v >> 8);
    }

    private static void le32(byte[] b, int at, int v) {
        b[at] = (byte) v;
        b[at + 1] = (byte) (v >> 8);
        b[at + 2] = (byte) (v >> 16);
        b[at + 3] = (byte) (v >> 24);
    }
}
