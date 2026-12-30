package de.docalvers.docshell;

import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.SecureRandom;
import java.util.Base64;

import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;

/**
 * The bell's notification text travels through Google encrypted with a key that only this phone and the database know
 * (supabase/functions/todo-bell/fcm.ts seal(): AES-256-GCM, 12-byte nonce, the 16-byte tag at the end of the
 * ciphertext, both base64). Plain Java on purpose - the tests open what the function seals on the Mac.
 */
final class Seal {
    private Seal() {
    }

    /** a fresh AES-256 key, base64 - made once per phone when the bell is switched on */
    static String newKey() {
        byte[] k = new byte[32];
        new SecureRandom().nextBytes(k);
        return Base64.getEncoder().encodeToString(k);
    }

    /** the text sealed with key (base64) as nonce n and ciphertext c (base64); throws if it was not sealed with that key */
    static String open(String key, String n, String c) throws GeneralSecurityException {
        if (key == null || n == null || c == null) throw new GeneralSecurityException("missing part");
        byte[] k = Base64.getDecoder().decode(key), iv = Base64.getDecoder().decode(n), ct = Base64.getDecoder().decode(c);
        if (k.length != 32 || iv.length != 12) throw new GeneralSecurityException("bad key or nonce");
        Cipher aes = Cipher.getInstance("AES/GCM/NoPadding");
        aes.init(Cipher.DECRYPT_MODE, new SecretKeySpec(k, "AES"), new GCMParameterSpec(128, iv));
        return new String(aes.doFinal(ct), StandardCharsets.UTF_8);
    }
}
