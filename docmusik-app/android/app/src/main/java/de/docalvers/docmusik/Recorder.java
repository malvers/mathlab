package de.docalvers.docmusik;

import android.content.Context;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioRecord;
import android.media.AudioRecordingConfiguration;
import android.media.MediaRecorder;
import android.media.audiofx.AcousticEchoCanceler;
import android.media.audiofx.AudioEffect;
import android.media.audiofx.AutomaticGainControl;
import android.media.audiofx.NoiseSuppressor;
import android.os.Build;
import android.os.SystemClock;

import java.util.ArrayList;
import java.util.List;

/**
 * The microphone, raw: AudioRecord, 16-bit mono PCM at 44.1 kHz (48 kHz if the phone refuses 44.1), from the
 * UNPROCESSED source when the phone offers it (flat response, no gain control, no noise or echo filter - built for
 * exactly this), otherwise MIC. Any AGC / noise suppressor / echo canceller Android attached to the session is
 * switched off as well. The web page got Chrome's opus-compressed, filtered signal; this is why the app exists
 * (Doc, 16.12.2026: "die Qualität war zugegebenermaßen zu schlecht").
 */
final class Recorder {
    static final int[] RATES = {44100, 48000};

    /** Called on the recording thread about every 50 ms. */
    interface Listener {
        void level(double rmsDb, int done, int total);
    }

    /** What one recording delivered. */
    static final class Take {
        short[] pcm;
        int count;
        int rate;
        String source;          // "UNPROCESSED" or "MIC"
        long wallMs;            // stopwatch from start to the last sample read
        int peak;               // loudest sample, before any gain
        List<String> filtersOn = new ArrayList<>();   // effects that refused to switch off (German names)
    }

    private final AudioManager am;
    private volatile boolean cancelled;

    Recorder(Context c) {
        am = c.getSystemService(AudioManager.class);
    }

    void cancel() {
        cancelled = true;
    }

    boolean cancelled() {
        return cancelled;
    }

    /** True when the phone says its UNPROCESSED source really is unprocessed. */
    boolean unprocessedSupported() {
        return am != null && "true".equalsIgnoreCase(am.getProperty(AudioManager.PROPERTY_SUPPORT_AUDIO_SOURCE_UNPROCESSED));
    }

    /** Records {@code seconds} of sound. Blocking - call on a background thread. Null when cancelled. */
    Take record(int seconds, Listener listener) throws Audd.Fail {
        List<int[]> tries = new ArrayList<>();   // {source, rate}
        if (unprocessedSupported()) for (int r : RATES) tries.add(new int[]{MediaRecorder.AudioSource.UNPROCESSED, r});
        for (int r : RATES) tries.add(new int[]{MediaRecorder.AudioSource.MIC, r});

        AudioRecord rec = null;
        int source = 0;
        String why = "";
        for (int[] t : tries) {
            int min = AudioRecord.getMinBufferSize(t[1], AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
            if (min <= 0) continue;
            // a full second of slack: a short hiccup of the app never loses sound
            int bytes = Math.max(min * 4, t[1] * 2);
            try {
                AudioRecord r = new AudioRecord(t[0], t[1], AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, bytes);
                if (r.getState() == AudioRecord.STATE_INITIALIZED) {
                    rec = r;
                    source = t[0];
                    break;
                }
                r.release();
            } catch (IllegalArgumentException | SecurityException e) {
                why = e.toString();
            }
        }
        if (rec == null) throw new Audd.Fail("Kein Mikrofon bzw. keine Aufnahme möglich.", why);

        Take take = new Take();
        take.rate = rec.getSampleRate();
        take.source = source == MediaRecorder.AudioSource.UNPROCESSED ? "UNPROCESSED" : "MIC";
        List<AudioEffect> effects = switchOffEffects(rec.getAudioSessionId(), take.filtersOn);
        int total = take.rate * seconds;
        short[] pcm = new short[total];
        int done = 0;
        int peak = 0;
        try {
            try {
                rec.startRecording();
            } catch (IllegalStateException e) {
                throw new Audd.Fail("Das Mikrofon ist belegt (läuft gerade eine andere App mit Mikrofon?).", e.toString());
            }
            if (rec.getRecordingState() != AudioRecord.RECORDSTATE_RECORDING) {
                throw new Audd.Fail("Das Mikrofon ist belegt (läuft gerade eine andere App mit Mikrofon?).");
            }
            long t0 = SystemClock.elapsedRealtime();
            int chunk = take.rate / 20;   // 50 ms
            boolean checkedSilenced = false;
            while (done < total && !cancelled) {
                int n = rec.read(pcm, done, Math.min(chunk, total - done));
                if (n < 0) throw new Audd.Fail("Die Aufnahme ist abgebrochen.", "AudioRecord.read " + n);
                if (n == 0) continue;
                for (int i = done; i < done + n; i++) {
                    int a = Math.abs(pcm[i]);
                    if (a > peak) peak = a;
                }
                double db = Wav.rmsDb(pcm, done, n);
                done += n;
                if (listener != null) listener.level(db, done, total);
                // Android 10+ hands an app silence when another app holds the microphone - say so instead
                if (!checkedSilenced && done > take.rate / 2 && Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    checkedSilenced = true;
                    AudioRecordingConfiguration cfg = rec.getActiveRecordingConfiguration();
                    if (cfg != null && cfg.isClientSilenced()) {
                        throw new Audd.Fail("Das Mikrofon ist belegt (läuft gerade eine andere App mit Mikrofon?).",
                                "Android liefert DocMusik nur Stille");
                    }
                }
            }
            take.wallMs = SystemClock.elapsedRealtime() - t0;
        } finally {
            try {
                rec.stop();
            } catch (IllegalStateException ignored) {
                // was never started
            }
            rec.release();
            for (AudioEffect e : effects) e.release();
        }
        if (cancelled) return null;
        take.pcm = pcm;
        take.count = done;
        take.peak = peak;
        return take;
    }

    /** Switches off gain control, noise suppression and echo cancelling on the session; keeps them until release. */
    private static List<AudioEffect> switchOffEffects(int session, List<String> stillOn) {
        List<AudioEffect> kept = new ArrayList<>();
        try {
            if (AutomaticGainControl.isAvailable()) off(AutomaticGainControl.create(session), "Pegelautomatik", kept, stillOn);
        } catch (RuntimeException ignored) {
            // an effect that cannot even be created is not running either
        }
        try {
            if (NoiseSuppressor.isAvailable()) off(NoiseSuppressor.create(session), "Rauschfilter", kept, stillOn);
        } catch (RuntimeException ignored) {
        }
        try {
            if (AcousticEchoCanceler.isAvailable()) off(AcousticEchoCanceler.create(session), "Echo", kept, stillOn);
        } catch (RuntimeException ignored) {
        }
        return kept;
    }

    private static void off(AudioEffect e, String name, List<AudioEffect> kept, List<String> stillOn) {
        if (e == null) return;
        kept.add(e);
        if (e.getEnabled()) e.setEnabled(false);
        if (e.getEnabled()) stillOn.add(name);
    }
}
