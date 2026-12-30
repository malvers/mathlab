// Firebase Cloud Messaging (HTTP v1) for the DocDo bell - Web Crypto and fetch only, no library, so it runs in Supabase's
// Edge Runtime (Deno) and in node for the tests alike.
//
// accessToken()  a Google OAuth token for the FCM scope, from the service account (secret FCM_SERVICE_ACCOUNT, the JSON
//                Firebase hands out under Project settings -> Service accounts): a JWT signed RS256 with its private key,
//                traded at oauth2.googleapis.com; kept until 5 minutes before it runs out
// seal()         the notification for one phone, AES-256-GCM with that phone's own key (made on the phone, kept in the
//                database behind row-level security): Google only carries ciphertext. Output = 12-byte nonce + ciphertext
//                with the 16-byte tag at its end, both base64 - what javax.crypto "AES/GCM/NoPadding" opens (Seal.java)
// sendOne()      one data message to one registration token, high priority (wakes a dozing phone)

export interface ServiceAccount {
  project_id: string;
  client_email: string;
  private_key: string;
}

const SCOPE = 'https://www.googleapis.com/auth/firebase.messaging';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';

const enc = new TextEncoder();

export function b64(bytes: Uint8Array): string {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
export function unb64(s: string): Uint8Array {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
const b64url = (bytes: Uint8Array) => b64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

/* the secret as Firebase gives it; a private key pasted with literal "\n" works as well */
export function parseServiceAccount(raw: string | undefined): ServiceAccount | null {
  if (!raw) return null;
  try {
    const sa = JSON.parse(raw);
    if (typeof sa.project_id !== 'string' || typeof sa.client_email !== 'string' || typeof sa.private_key !== 'string') return null;
    return { project_id: sa.project_id, client_email: sa.client_email, private_key: sa.private_key.replace(/\\n/g, '\n') };
  } catch {
    return null;
  }
}

async function signingKey(pem: string): Promise<CryptoKey> {
  const body = pem.replace(/-----(BEGIN|END) PRIVATE KEY-----/g, '').replace(/\s+/g, '');
  return crypto.subtle.importKey('pkcs8', unb64(body), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
}

/* the signed assertion Google trades for an access token (RFC 7523) */
export async function assertion(sa: ServiceAccount, now = Math.floor(Date.now() / 1000)): Promise<string> {
  const head = b64url(enc.encode(JSON.stringify({ alg: 'RS256', typ: 'JWT' })));
  const claims = b64url(enc.encode(JSON.stringify({ iss: sa.client_email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 })));
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', await signingKey(sa.private_key), enc.encode(head + '.' + claims));
  return head + '.' + claims + '.' + b64url(new Uint8Array(sig));
}

let cached: { token: string; until: number; who: string } | null = null;

export async function accessToken(sa: ServiceAccount, fetchFn: typeof fetch = fetch): Promise<string> {
  const now = Date.now();
  if (cached && cached.who === sa.client_email && cached.until > now) return cached.token;
  const res = await fetchFn(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=' + encodeURIComponent('urn:ietf:params:oauth:grant-type:jwt-bearer') +
      '&assertion=' + encodeURIComponent(await assertion(sa)),
  });
  const d = await res.json().catch(() => ({}));
  if (!res.ok || typeof d.access_token !== 'string') {
    throw new Error('Google-Anmeldung fehlgeschlagen (' + (d.error_description || d.error || 'HTTP ' + res.status) + ')');
  }
  const life = Number(d.expires_in) > 0 ? Number(d.expires_in) : 3600;
  cached = { token: d.access_token, until: now + Math.max(60, life - 300) * 1000, who: sa.client_email };
  return d.access_token;
}
export function forgetAccessToken() {
  cached = null;
}

/* the text for one phone: { n: nonce, c: ciphertext + tag }, both base64 */
export async function seal(keyB64: string, text: string): Promise<{ n: string; c: string }> {
  const raw = unb64(keyB64);
  if (raw.length !== 32) throw new Error('key: 32 bytes expected');
  const key = await crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt']);
  const n = crypto.getRandomValues(new Uint8Array(12));
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: n, tagLength: 128 }, key, enc.encode(text)));
  return { n: b64(n), c: b64(c) };
}

export type SendResult = 'sent' | 'gone' | 'failed';

/* One data message (no "notification" block: the app shows it itself after decrypting). 'gone' = the token is dead
   (app removed, data cleared, a new token since) - the caller forgets the phone */
export async function sendOne(sa: ServiceAccount, token: string, data: Record<string, string>, collapse: string,
                              fetchFn: typeof fetch = fetch): Promise<{ result: SendResult; status: number; detail?: string }> {
  const access = await accessToken(sa, fetchFn);
  const res = await fetchFn(`https://fcm.googleapis.com/v1/projects/${encodeURIComponent(sa.project_id)}/messages:send`, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + access, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: {
        token,
        data,
        // HIGH: delivered at once, also to a phone in Doze; 12 hours: a phone that is off gets it when it is back
        android: { priority: 'HIGH', ttl: '43200s', collapse_key: collapse },
      },
    }),
  });
  if (res.ok) return { result: 'sent', status: res.status };
  const d = await res.json().catch(() => ({}));
  const code = ((d.error && d.error.details) || []).map((x: { errorCode?: string }) => x.errorCode).filter(Boolean)[0] || '';
  const detail = code || (d.error && d.error.status) || '';
  if (res.status === 401) forgetAccessToken();   // the next ring signs in afresh
  // UNREGISTERED (404) and a token Google does not know at all (400 INVALID_ARGUMENT about the token) = this phone is gone
  if (res.status === 404 || code === 'UNREGISTERED' ||
      (res.status === 400 && /registration token/i.test((d.error && d.error.message) || ''))) {
    return { result: 'gone', status: res.status, detail };
  }
  return { result: 'failed', status: res.status, detail };
}
