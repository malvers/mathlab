package de.docalvers.docshell;

import android.Manifest;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.webkit.WebView;

import org.json.JSONObject;

import java.util.ArrayList;

/**
 * The pages' dictation (js/solita-listen.js, Web Speech API) on Android's own speech recogniser: a WebView's
 * webkitSpeechRecognition exists on some phones and stays silent on others, this works wherever the phone has a
 * recogniser (Google's on nearly every Android phone). assets/docshell.js puts a SpeechRecognition in front of the page
 * that calls start/stop/abort here; the recogniser's answers go back as window.__docshellSR.emit(type, text, final).
 * Everything runs on the main thread.
 */
final class Speech implements RecognitionListener {
    private final MainActivity act;
    private final WebView web;
    private SpeechRecognizer rec;
    private boolean listening;       // a startListening() is running and will still answer
    private boolean stopRequested;   // the page said stop: whatever comes next ends the turn quietly
    private String pendingLang;      // a start waiting for the microphone permission

    Speech(MainActivity act, WebView web) {
        this.act = act;
        this.web = web;
    }

    static boolean available(Context c) {
        return SpeechRecognizer.isRecognitionAvailable(c);
    }

    void start(String lang) {
        if (act.checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            pendingLang = lang;
            act.requestPermissions(new String[] { Manifest.permission.RECORD_AUDIO }, MainActivity.REQ_MIC_SPEECH);
            return;
        }
        begin(lang);
    }

    /** the answer to the permission dialog start() opened */
    void onPermission(boolean granted) {
        String lang = pendingLang;
        pendingLang = null;
        if (lang == null) return;
        if (granted) begin(lang);
        else emit("error", "not-allowed", false);
    }

    private void begin(String lang) {
        if (rec == null) {
            rec = SpeechRecognizer.createSpeechRecognizer(act);
            rec.setRecognitionListener(this);
        }
        if (listening) rec.cancel();
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, act.getPackageName());
        listening = true;
        stopRequested = false;
        rec.startListening(i);
    }

    void stop() {
        if (!listening) {
            emit("end", "", false);
            return;
        }
        stopRequested = true;
        rec.stopListening();   // the recogniser still delivers what it heard, then onResults / onError end the turn
    }

    void abort() {
        if (!listening) return;
        listening = false;
        rec.cancel();
        emit("end", "", false);
    }

    /** the app leaves the screen: the microphone must not keep running behind it (no "end", or the page restarts it) */
    void cancelQuietly() {
        pendingLang = null;
        if (!listening) return;
        listening = false;
        rec.cancel();
        emit("error", "aborted", false);
    }

    void destroy() {
        listening = false;
        if (rec != null) {
            rec.destroy();
            rec = null;
        }
    }

    private void emit(String type, String text, boolean isFinal) {
        web.evaluateJavascript("window.__docshellSR && window.__docshellSR.emit(" + JSONObject.quote(type) + ","
                + JSONObject.quote(text) + "," + isFinal + ")", null);
    }

    private static String best(Bundle b) {
        ArrayList<String> r = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        return r == null || r.isEmpty() || r.get(0) == null ? "" : r.get(0);
    }

    @Override
    public void onReadyForSpeech(Bundle params) {
        if (listening) emit("start", "", false);
    }

    @Override
    public void onPartialResults(Bundle partial) {
        String t = best(partial);
        if (listening && !t.isEmpty()) emit("result", t, false);
    }

    @Override
    public void onResults(Bundle results) {
        if (!listening) return;
        listening = false;
        String t = best(results);
        if (!t.isEmpty()) emit("result", t, true);
        emit("end", "", false);
    }

    @Override
    public void onError(int error) {
        if (!listening) return;   // after cancel(): already answered
        listening = false;
        if (error == SpeechRecognizer.ERROR_RECOGNIZER_BUSY) destroy();   // the next start gets a fresh recogniser
        boolean quiet = error == SpeechRecognizer.ERROR_NO_MATCH || error == SpeechRecognizer.ERROR_SPEECH_TIMEOUT
                || error == SpeechRecognizer.ERROR_RECOGNIZER_BUSY;
        if (stopRequested) {
            emit("end", "", false);
        } else if (quiet) {
            emit("error", "no-speech", false);
            emit("end", "", false);   // solita-listen.js listens on until its own silence timer ends the turn
        } else {
            emit("error", errorName(error), false);
        }
    }

    private static String errorName(int error) {
        switch (error) {
            case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS: return "not-allowed";
            case SpeechRecognizer.ERROR_AUDIO: return "audio-capture";
            case SpeechRecognizer.ERROR_NETWORK:
            case SpeechRecognizer.ERROR_NETWORK_TIMEOUT:
            case SpeechRecognizer.ERROR_SERVER: return "network";
            case SpeechRecognizer.ERROR_LANGUAGE_NOT_SUPPORTED:
            case SpeechRecognizer.ERROR_LANGUAGE_UNAVAILABLE: return "language-not-supported";
            default: return "aborted";
        }
    }

    @Override public void onBeginningOfSpeech() { }
    @Override public void onRmsChanged(float rmsdB) { }
    @Override public void onBufferReceived(byte[] buffer) { }
    @Override public void onEndOfSpeech() { }
    @Override public void onEvent(int eventType, Bundle params) { }
}
