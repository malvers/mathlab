package de.docalvers.docmusik;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.SocketTimeoutException;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.UUID;

/**
 * The AudD side: the multipart request, and turning its JSON into a {@link Song}, "nothing found" or a German error.
 * Same constants and messages as the web page (HTML/docmusik/index.html) and ~/bin/docmusik-erkennen.
 * Plain java.net + org.json, so the JVM tests run the very code the app runs.
 *
 * The token comes in from the caller (app-private storage) and goes only into the request body. AudD echoes the
 * request parameters - token included - in some answers, so a raw answer is never logged or shown, and every text
 * taken from an answer passes through {@link #redact}.
 */
final class Audd {
    static final String URL = "https://api.audd.io/";
    static final String RETURN = "apple_music,spotify,deezer";
    static final String MARKET = "de";
    static final int MAX_UPLOAD = 10 * 1024 * 1024;   // standard endpoint limit (error #400 above it)
    static final int CONNECT_MS = 15000, TIMEOUT_MS = 60000;

    /** A failure with a German sentence for Doc and a technical detail for the small line under it. */
    static final class Fail extends Exception {
        final String detail;

        Fail(String message, String detail) {
            super(message);
            this.detail = detail == null ? "" : detail;
        }

        Fail(String message) {
            this(message, "");
        }
    }

    private Audd() {
    }

    // ---------- request ----------

    /** One request that another thread can cut off (a tap on the dial). */
    static final class Request {
        private volatile HttpURLConnection conn;
        private volatile boolean cancelled;

        void cancel() {
            cancelled = true;
            HttpURLConnection c = conn;
            if (c != null) c.disconnect();
        }

        boolean cancelled() {
            return cancelled;
        }

        /** Sends the WAV and returns AudD's answer as parsed JSON. Blocking - never on the main thread. */
        JSONObject send(byte[] wav, String fileName, String token) throws Fail {
            if (wav.length > MAX_UPLOAD) {
                throw new Fail(String.format(java.util.Locale.GERMANY,
                        "Aufnahme zu groß für AudD (%.1f MB, max. 10 MB).", wav.length / 1048576.0));
            }
            String boundary = "docmusik-" + UUID.randomUUID();
            byte[] body = multipart(boundary, token, wav, fileName);
            int status;
            String text;
            try {
                HttpURLConnection c = (HttpURLConnection) new URL(URL).openConnection();
                conn = c;
                if (cancelled) throw new IOException("cancelled");
                c.setConnectTimeout(CONNECT_MS);
                c.setReadTimeout(TIMEOUT_MS);
                c.setUseCaches(false);
                c.setDoOutput(true);
                c.setRequestMethod("POST");
                c.setRequestProperty("Content-Type", "multipart/form-data; boundary=" + boundary);
                c.setRequestProperty("User-Agent", "DocMusik/1.0 (Android)");
                c.setFixedLengthStreamingMode(body.length);
                try (OutputStream out = c.getOutputStream()) {
                    out.write(body);
                }
                status = c.getResponseCode();
                InputStream in = status >= 400 ? c.getErrorStream() : c.getInputStream();
                text = in == null ? "" : readAll(in);
            } catch (SocketTimeoutException e) {
                if (cancelled) throw new Fail("Abgebrochen, Aufnahme verworfen.");
                throw new Fail("AudD antwortet nicht (60 s). Später noch einmal versuchen.", e.toString());
            } catch (IOException e) {
                if (cancelled) throw new Fail("Abgebrochen, Aufnahme verworfen.");
                throw new Fail("Keine Verbindung zu AudD. Ist das Internet an?", redact(e.toString(), token));
            } finally {
                HttpURLConnection c = conn;
                if (c != null) c.disconnect();
                conn = null;
            }
            if (status == 429) throw new Fail("AudD: zu viele Anfragen (HTTP 429), kurz warten.");
            try {
                return new JSONObject(text);
            } catch (JSONException e) {
                String head = text.length() > 200 ? text.substring(0, 200) : text;
                throw new Fail("AudD antwortet unverständlich (HTTP " + status + ").", redact(head, token));
            }
        }
    }

    /** The multipart/form-data body: api_token, return, market, file (audio/wav). */
    static byte[] multipart(String boundary, String token, byte[] wav, String fileName) {
        ByteArrayOutputStream b = new ByteArrayOutputStream(wav.length + 1024);
        field(b, boundary, "api_token", token);
        field(b, boundary, "return", RETURN);
        field(b, boundary, "market", MARKET);
        write(b, "--" + boundary + "\r\n"
                + "Content-Disposition: form-data; name=\"file\"; filename=\"" + fileName + "\"\r\n"
                + "Content-Type: audio/wav\r\n\r\n");
        b.write(wav, 0, wav.length);
        write(b, "\r\n--" + boundary + "--\r\n");
        return b.toByteArray();
    }

    private static void field(ByteArrayOutputStream b, String boundary, String name, String value) {
        write(b, "--" + boundary + "\r\n"
                + "Content-Disposition: form-data; name=\"" + name + "\"\r\n\r\n"
                + value + "\r\n");
    }

    private static void write(ByteArrayOutputStream b, String s) {
        byte[] x = s.getBytes(StandardCharsets.UTF_8);
        b.write(x, 0, x.length);
    }

    private static String readAll(InputStream in) throws IOException {
        try (InputStream i = in) {
            ByteArrayOutputStream b = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            for (int n; (n = i.read(buf)) > 0; ) b.write(buf, 0, n);
            return b.toString(StandardCharsets.UTF_8.name());
        }
    }

    // ---------- answer ----------

    /** The first hit, or null when AudD found nothing; AudD's own errors become a {@link Fail}. */
    static Song interpret(JSONObject body, String token, long now) throws Fail {
        if (body == null) throw new Fail("AudD-Antwort ist leer.");
        String status = Song.str(body, "status");
        if (status.equals("error")) {
            JSONObject err = body.optJSONObject("error");
            int code = err == null ? 0 : err.optInt("error_code", 0);
            String msg = err == null ? Song.str(body, "error") : Song.str(err, "error_message");
            throw error(code, redact(msg, token));
        }
        if (!status.equals("success")) throw new Fail("AudD: unerwarteter Status „" + status + "“.");
        Object r = body.opt("result");
        if (r instanceof JSONArray) r = ((JSONArray) r).optJSONObject(0);
        if (!(r instanceof JSONObject)) return null;   // missing, null, [] - nothing recognised
        return Song.fromAudd((JSONObject) r, now);
    }

    /** AudD error codes -> the same German sentences as the web page. */
    static Fail error(int code, String message) {
        String d = message == null || message.isEmpty() ? "AudD #" + code : "AudD #" + code + ": " + message;
        switch (code) {
            case 900: return new Fail("AudD: Token ungültig. Bitte in den Einstellungen neu einfügen.", d);
            case 901: return new Fail("AudD: kein Token angekommen bzw. Limit ohne Token erreicht.", d);
            case 903: return new Fail("AudD: Token ist gesperrt/deaktiviert. Im Dashboard nachsehen.", d);
            case 902: return new Fail("AudD: Kontingent aufgebraucht. Im Dashboard (dashboard.audd.io) Guthaben bzw. Abo prüfen.", d);
            case 904: case 905: return new Fail("AudD: diese Funktion ist mit dem Tarif nicht freigeschaltet.", d);
            case 300: return new Fail("AudD: Aufnahme zu kurz oder zu leise für einen Fingerabdruck.", d);
            case 400: return new Fail("AudD: Datei zu groß (über 10 MB).", d);
            case 500: return new Fail("AudD: ungültige Audiodatei.", d);
            case 700: case 701: case 702: return new Fail("AudD: keine Datei angekommen.", d);
            case 611: return new Fail("AudD: zu viele Anfragen, kurz warten.", d);
            case 19: case 31337: return new Fail("AudD: Anfrage blockiert.", d);
            default: return new Fail("AudD-Fehler #" + code + ".", d);
        }
    }

    /** Any text from outside with the token blanked out, should it be in there. */
    static String redact(String text, String token) {
        if (text == null) return "";
        if (token == null || token.isEmpty()) return text;
        return text.replace(token, "•••");
    }
}
