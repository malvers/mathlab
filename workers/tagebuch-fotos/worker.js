// Tagebuch photo store: the private copies of the photos and videos Doc picks from Google Photos for a
// day page of the online diary (HTML/tagebuch/). Google's baseUrls expire after 60 minutes, so the book
// keeps its own copy here (Doc, 03.12.2026: "R2"; videos: "Kann ich da auch Videos einfügen, bitte?").
//
// The R2 bucket is private (no r2.dev URL, no custom domain); this Worker is its only door.
// Every request carries the diary's Supabase access token; the Worker asks Supabase who it belongs to
// and lets only the uids in ALLOWED_UIDS in. The uid always comes from the validated token, never from
// the client. Keys:
//   <uid>/<YYYY-MM-DD>/<id>.<ext>             the item (webp, jpg, png, mp4, mov, webm)
//   <uid>/<YYYY-MM-DD>/<id>.poster.<ext>      its poster frame (webp, jpg, png)
//
//   GET    /tage?von=YYYY-MM-DD&bis=YYYY-MM-DD   {"YYYY-MM-DD": count, ...}   (items, not posters)
//   GET    /fotos/YYYY-MM-DD                     [{"id","kind","type","size","uploaded"[,"poster"]}]
//   GET    /fotos/YYYY-MM-DD/<id>                the bytes (Range supported)
//   PUT    /fotos/YYYY-MM-DD/<id>                image <= 5 MB or video <= 95 MB -> 201
//   DELETE /fotos/YYYY-MM-DD/<id>                item and poster -> 204
//   GET    /fotos/YYYY-MM-DD/<id>/poster         the poster bytes
//   PUT    /fotos/YYYY-MM-DD/<id>/poster         image <= 5 MB -> 201
//   GET    /fotos/YYYY-MM-DD/<id>/link           {"url","exp"}: a signed link for <video src>, 1 hour
//   GET    /s/YYYY-MM-DD/<id>?exp=&sig=          the bytes for a signed link, no Authorization (Range supported)
//   POST   /holen  {"tag","id","baseUrl","googleToken"[,"kind"]}   copy a Google Photos picker item -> 201
//
// Vars (wrangler.toml): SUPABASE_URL, SUPABASE_KEY (the public publishable key), ALLOWED_UIDS.
// Secret (wrangler secret put): LINK_KEY, the HMAC key of the signed links.
// The Google token sent to /holen is used for one fetch and never logged or stored.

const ALLOWED_ORIGINS = new Set([
  'http://localhost:8765',
  'https://docalvers.de',
  'https://www.docalvers.de',
  'https://doc-tagebuch.pages.dev',
]);
const CORS_METHODS = 'GET, PUT, DELETE, POST, OPTIONS';
const CORS_HEADERS = 'Authorization, Content-Type, Range';
const CORS_EXPOSE = 'Content-Range, Accept-Ranges, Content-Length, ETag';

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^[a-z0-9]{8,40}$/;
const EXT = {
  'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png',
  'video/mp4': 'mp4', 'video/quicktime': 'mov', 'video/webm': 'webm',
};
const TYPE_OF_EXT = Object.fromEntries(Object.entries(EXT).map(([t, e]) => [e, t]));
const IMAGE_TYPES = new Set(['image/webp', 'image/jpeg', 'image/png']);
const ITEM_NAME = /^([a-z0-9]{8,40})\.(webp|jpg|png|mp4|mov|webm)$/;
const POSTER_NAME = /^([a-z0-9]{8,40})\.poster\.(webp|jpg|png)$/;

const MAX_BYTES = 5 * 1024 * 1024;            // images and posters
const MAX_VIDEO_PUT = 95 * 1024 * 1024;       // stays under the Workers request body limit
const MAX_VIDEO_HOLEN = 300 * 1024 * 1024;    // streamed from Google, never held in memory
const PART_SIZE = 10 * 1024 * 1024;           // multipart parts when the length is unknown (all equal but the last)
const HEAD_BYTES = 64;                        // enough to tell the type from the first bytes
const MAX_JSON = 16 * 1024;                   // the /holen request body
const MAX_SPAN_DAYS = 400;                    // /tage
const MAX_LIST_PAGES = 50;                    // /tage: at most 50 000 objects per call
const GOOGLE_PHOTO = '=w1600-h1600';
const GOOGLE_VIDEO = '=dv';
const MAX_REDIRECTS = 3;
const LINK_TTL = 3600;                        // signed links live one hour
const LINK_SKEW = 300;                        // a link's exp may be at most this far beyond LINK_TTL

// ftyp brands that are not videos (HEIF/AVIF stills, audio-only MPEG-4, JPEG 2000, Canon raw)
const NOT_VIDEO_BRANDS = new Set([
  'heic', 'heix', 'heim', 'heis', 'hevc', 'hevx', 'hevm', 'hevs', 'mif1', 'mif2', 'msf1',
  'avif', 'avis', 'M4A ', 'M4B ', 'M4P ', 'jp2 ', 'jpx ', 'jpm ', 'crx ',
]);

const TOKEN_TTL_MS = 60 * 1000;               // a validated token is trusted for at most 60 s per isolate
const TOKEN_CACHE_MAX = 64;
const tokenCache = new Map();                 // sha256(token) -> { uid, until }
let linkKeyPromise = null;                    // the imported LINK_KEY, once per isolate

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// ---------- responses ----------

function corsHeaders(origin) {
  if (!origin || !ALLOWED_ORIGINS.has(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': CORS_METHODS,
    'Access-Control-Allow-Headers': CORS_HEADERS,
    'Access-Control-Expose-Headers': CORS_EXPOSE,
    'Access-Control-Max-Age': '86400',
  };
}

function withCors(response, origin) {
  const r = new Response(response.body, response);
  for (const [k, v] of Object.entries(corsHeaders(origin))) r.headers.set(k, v);
  r.headers.append('Vary', 'Origin');
  return r;
}

function json(status, obj) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function empty(status) {
  return new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });
}

// ---------- validation ----------

function dayNumber(s) {
  // days since 1970-01-01 for a real calendar date YYYY-MM-DD, otherwise NaN
  if (typeof s !== 'string' || !DATE.test(s)) return NaN;
  const [y, m, d] = s.split('-').map(Number);
  const t = Date.UTC(y, m - 1, d);
  const back = new Date(t);
  if (back.getUTCFullYear() !== y || back.getUTCMonth() !== m - 1 || back.getUTCDate() !== d) return NaN;
  return t / 86400000;
}

function checkDate(s) {
  if (Number.isNaN(dayNumber(s))) throw new HttpError(400, 'invalid date, expected YYYY-MM-DD');
  return s;
}

function checkId(s) {
  if (typeof s !== 'string' || !ID.test(s)) throw new HttpError(400, 'invalid id, expected [a-z0-9]{8,40}');
  return s;
}

function ascii(b, from, to) {
  return String.fromCharCode(...b.subarray(from, to));
}

function sniffImage(b) {
  // the real image type from the first bytes, or null
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 &&
      b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a) return 'image/png';
  if (b.length >= 12 && ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

function sniffVideo(b) {
  // the real video type from the first bytes ("ftyp" box or WebM EBML header), or null
  if (b.length >= 12 && ascii(b, 4, 8) === 'ftyp') {
    const brand = ascii(b, 8, 12);
    if (NOT_VIDEO_BRANDS.has(brand)) return null;
    return brand === 'qt  ' ? 'video/quicktime' : 'video/mp4';
  }
  if (b.length >= 8 && b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3 &&
      ascii(b, 0, b.length).includes('webm')) return 'video/webm';   // DocType "webm", not "matroska"
  return null;
}

function kindOf(type) {
  return type.startsWith('video/') ? 'video' : 'photo';
}

function mediaType(header) {
  return (header || '').split(';')[0].trim().toLowerCase();
}

function contentLength(headers) {
  // the body length if it is certain, otherwise null
  const enc = (headers.get('Content-Encoding') || 'identity').trim().toLowerCase();
  const cl = headers.get('Content-Length');
  if (enc !== 'identity' || cl === null || !/^\d{1,15}$/.test(cl.trim())) return null;
  return Number(cl);
}

function googleUrl(baseUrl, suffix) {
  // only https://*.googleusercontent.com/<path>, nothing else (no SSRF, the token goes only to Google)
  if (typeof baseUrl !== 'string' || baseUrl.length > 4096) throw new HttpError(400, 'invalid baseUrl');
  let u;
  try { u = new URL(baseUrl); } catch { throw new HttpError(400, 'invalid baseUrl'); }
  if (!isGoogleHost(u) || u.search || u.hash || baseUrl.includes('#') || baseUrl.includes('?')) {
    throw new HttpError(400, 'baseUrl must be https://*.googleusercontent.com/...');
  }
  return new URL(baseUrl + suffix);
}

function isGoogleHost(u) {
  return u.protocol === 'https:' && u.hostname.endsWith('.googleusercontent.com') &&
         !u.username && !u.password && (u.port === '' || u.port === '443');
}

function parseRange(header, size) {
  // null: send everything; false: unsatisfiable (416); {start, end}: one byte range
  if (!header) return null;
  const m = /^bytes=(\d{0,15})-(\d{0,15})$/.exec(header.trim());
  if (!m || (m[1] === '' && m[2] === '')) return null;     // several or odd ranges: the whole file is fine
  if (m[1] === '') {
    const n = Number(m[2]);
    if (n === 0) return false;
    return { start: Math.max(0, size - n), end: size - 1 };
  }
  const start = Number(m[1]);
  if (m[2] !== '' && Number(m[2]) < start) return null;
  if (start >= size) return false;
  return { start, end: m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1) };
}

// ---------- bodies ----------

async function readLimited(stream, length, max) {
  // reads a body stream into one Uint8Array; 413 as soon as it passes max (the rest is left to the caller)
  if (Number(length) > max) throw new HttpError(413, 'too large, max ' + max + ' bytes');
  if (!stream) return new Uint8Array(0);
  const reader = stream.getReader();
  const chunks = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > max) {
      reader.releaseLock();
      throw new HttpError(413, 'too large, max ' + max + ' bytes');
    }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let at = 0;
  for (const c of chunks) { out.set(c, at); at += c.byteLength; }
  return out;
}

async function discard(stream, limit) {
  // reads and drops the rest of a client's upload, so that the client cleanly gets the error answer
  // instead of a broken connection; past limit it gives up and cancels
  let reader;
  try { reader = stream.getReader(); } catch { return; }
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return;
      total += value.byteLength;
      if (total > limit) {
        await reader.cancel();
        return;
      }
    }
  } catch {
    // the client went away
  }
}

async function readHead(stream, n) {
  // the first n bytes of a stream (fewer if it is shorter); the stream is cancelled afterwards
  const reader = stream.getReader();
  const chunks = [];
  let got = 0;
  while (got < n) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    got += value.byteLength;
  }
  await reader.cancel().catch(() => {});
  const head = new Uint8Array(Math.min(got, n));
  let at = 0;
  for (const c of chunks) {
    if (at >= head.length) break;
    const part = c.subarray(0, head.length - at);
    head.set(part, at);
    at += part.byteLength;
  }
  return head;
}

async function putFixed(env, key, type, stream, length, broken) {
  // streams a body of known length straight into R2 (no buffering, no JS per chunk)
  const fixed = new FixedLengthStream(length);
  try {
    await Promise.all([
      env.BUCKET.put(key, fixed.readable, { httpMetadata: { contentType: type } }),
      stream.pipeTo(fixed.writable),
    ]);
  } catch {
    throw new HttpError(broken, 'transfer interrupted');
  }
  return length;
}

async function putMultipart(env, key, type, stream, max, broken) {
  // streams a body of unknown length into R2 in equal parts of PART_SIZE; 413 and nothing stored past max
  const upload = await env.BUCKET.createMultipartUpload(key, { httpMetadata: { contentType: type } });
  const reader = stream.getReader();
  const parts = [];
  const buf = new Uint8Array(PART_SIZE);
  let fill = 0;
  let total = 0;
  try {
    for (;;) {
      let chunk;
      try {
        chunk = await reader.read();
      } catch {
        throw new HttpError(broken, 'transfer interrupted');
      }
      if (chunk.done) break;
      const value = chunk.value;
      total += value.byteLength;
      if (total > max) throw new HttpError(413, 'too large, max ' + max + ' bytes');
      let off = 0;
      while (off < value.byteLength) {
        const n = Math.min(PART_SIZE - fill, value.byteLength - off);
        buf.set(value.subarray(off, off + n), fill);
        fill += n;
        off += n;
        if (fill === PART_SIZE) {
          parts.push(await upload.uploadPart(parts.length + 1, buf));
          fill = 0;
        }
      }
    }
    if (!total) throw new HttpError(400, 'empty body');
    if (fill) parts.push(await upload.uploadPart(parts.length + 1, buf.subarray(0, fill)));
    await upload.complete(parts);
    return total;
  } catch (e) {
    await reader.cancel().catch(() => {});
    await upload.abort().catch(() => {});
    throw e;
  }
}

// ---------- auth ----------

async function sha256(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function jwtExpiryMs(token) {
  // the token's own exp (unverified, used only to shorten the cache); Infinity if unreadable
  try {
    const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const exp = JSON.parse(atob(part + '='.repeat((4 - (part.length % 4)) % 4))).exp;
    return typeof exp === 'number' ? exp * 1000 : Infinity;
  } catch {
    return Infinity;
  }
}

function isLocalRequest(url) {
  return url.hostname === 'localhost' || url.hostname === '127.0.0.1';
}

async function uidOf(request, env, url) {
  const h = request.headers.get('Authorization') || '';
  const m = /^Bearer ([A-Za-z0-9._~+/=-]{1,4096})$/.exec(h);
  if (!m) throw new HttpError(401, 'missing or malformed bearer token');
  const token = m[1];

  // Test-only: "Bearer mock-<uid>" under `wrangler dev --var MOCK_AUTH:1` on localhost.
  // MOCK_AUTH is not in wrangler.toml, and a deployed Worker never sees a localhost URL.
  if (env.MOCK_AUTH === '1' && isLocalRequest(url) && token.startsWith('mock-')) {
    return token.slice(5);
  }

  const now = Date.now();
  const key = await sha256(token);
  const hit = tokenCache.get(key);
  if (hit && hit.until > now) return hit.uid;
  tokenCache.delete(key);

  let r;
  try {
    r = await fetch(env.SUPABASE_URL + '/auth/v1/user', {
      headers: { Authorization: 'Bearer ' + token, apikey: env.SUPABASE_KEY },
    });
  } catch {
    throw new HttpError(502, 'auth service unreachable');
  }
  if (r.status >= 500) throw new HttpError(502, 'auth service error');
  if (!r.ok) throw new HttpError(401, 'invalid token');
  let user;
  try { user = await r.json(); } catch { throw new HttpError(502, 'auth service error'); }
  if (!user || typeof user.id !== 'string' || !user.id) throw new HttpError(401, 'invalid token');

  const until = Math.min(now + TOKEN_TTL_MS, jwtExpiryMs(token));
  if (until > now) {
    if (tokenCache.size >= TOKEN_CACHE_MAX) tokenCache.delete(tokenCache.keys().next().value);
    tokenCache.set(key, { uid: user.id, until });
  }
  return user.id;
}

function allowedUids(env) {
  return String(env.ALLOWED_UIDS || '').split(',').map((s) => s.trim()).filter(Boolean);
}

function checkAllowed(uid, env) {
  if (!allowedUids(env).includes(uid)) throw new HttpError(403, 'not allowed');
  return uid;
}

// ---------- signed links ----------

function linkKey(env) {
  if (!env.LINK_KEY) throw new HttpError(500, 'link key not configured');
  if (!linkKeyPromise) {
    linkKeyPromise = crypto.subtle.importKey('raw', new TextEncoder().encode(env.LINK_KEY),
      { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
  }
  return linkKeyPromise;
}

function linkMessage(uid, tag, id, exp) {
  return new TextEncoder().encode(`${uid}/${tag}/${id}/${exp}`);
}

async function makeLink(env, uid, url, tag, id) {
  // the uid is not in the URL: it is bound into the signature, and /s finds it among ALLOWED_UIDS
  const { items } = await entriesOf(env, uid, tag, id);
  if (!items.length) throw new HttpError(404, 'not found');
  const exp = Math.floor(Date.now() / 1000) + LINK_TTL;
  const mac = await crypto.subtle.sign('HMAC', await linkKey(env), linkMessage(uid, tag, id, exp));
  const sig = [...new Uint8Array(mac)].map((x) => x.toString(16).padStart(2, '0')).join('');
  return json(200, { url: `${url.origin}/s/${tag}/${id}?exp=${exp}&sig=${sig}`, exp });
}

async function linkOwner(env, tag, id, exp, sigHex) {
  // the allowed uid whose signature this is, or null (crypto.subtle.verify compares in constant time)
  const key = await linkKey(env);
  const sig = new Uint8Array(sigHex.match(/../g).map((h) => parseInt(h, 16)));
  let owner = null;
  for (const uid of allowedUids(env)) {
    const ok = await crypto.subtle.verify('HMAC', key, sig, linkMessage(uid, tag, id, exp));
    if (ok && !owner) owner = uid;
  }
  return owner;
}

async function signedGet(request, env, url, tag, id) {
  const exp = url.searchParams.get('exp') || '';
  const sig = url.searchParams.get('sig') || '';
  if (!/^\d{1,12}$/.test(exp) || !/^[0-9a-f]{64}$/.test(sig)) throw new HttpError(403, 'invalid link');
  const now = Math.floor(Date.now() / 1000);
  if (Number(exp) < now) throw new HttpError(403, 'link expired');
  if (Number(exp) > now + LINK_TTL + LINK_SKEW) throw new HttpError(403, 'invalid link');
  const uid = await linkOwner(env, tag, id, exp, sig);
  if (!uid) throw new HttpError(403, 'invalid link');
  const { items } = await entriesOf(env, uid, tag, id);
  if (!items.length) throw new HttpError(404, 'not found');
  return serve(request, env, items[0], 'private, max-age=3600');
}

// ---------- storage ----------

function entryOf(o, ext) {
  return {
    key: o.key,
    type: (o.httpMetadata && o.httpMetadata.contentType) || TYPE_OF_EXT[ext] || 'application/octet-stream',
    size: o.size,
    etag: o.httpEtag,
    uploaded: o.uploaded,
  };
}

async function entriesOf(env, uid, tag, id) {
  // the stored item and poster objects of one id (normally at most one each)
  const dir = `${uid}/${tag}/`;
  const listed = await env.BUCKET.list({ prefix: `${dir}${id}.`, include: ['httpMetadata'] });
  const items = [];
  const posters = [];
  for (const o of listed.objects) {
    const name = o.key.slice(dir.length);
    let m;
    if ((m = ITEM_NAME.exec(name))) items.push(entryOf(o, m[2]));
    else if ((m = POSTER_NAME.exec(name))) posters.push(entryOf(o, m[2]));
  }
  return { items, posters };
}

async function ingest(env, uid, tag, id, stream, length, opt) {
  // Stores one upload as the item or the poster of <id>. The type comes from the first bytes, never
  // from the declared type. opt.accept: 'any' | 'photo' | 'video'; opt.slot: 'item' | 'poster';
  // opt.videoMax; opt.source: 'client' (a PUT body) | 'google' (the /holen response).
  const fromClient = opt.source === 'client';
  const broken = fromClient ? 400 : 502;
  const imageOnly = opt.accept === 'photo';
  const max = imageOnly ? MAX_BYTES : opt.videoMax;
  if (length !== null && length > max) {
    // a client's body is left unread (the runtime deals with it); Google's is let go
    if (stream && !fromClient) stream.cancel().catch(() => {});
    throw new HttpError(413, 'too large, max ' + max + ' bytes');
  }
  if (!stream || length === 0) throw new HttpError(400, 'empty body');

  const [peek, body] = stream.tee();
  let stored = false;
  try {
    const head = await readHead(peek, HEAD_BYTES);
    if (!head.length) throw new HttpError(400, 'empty body');
    const type = sniffImage(head) || (imageOnly ? null : sniffVideo(head));
    if (!type) {
      throw new HttpError(415, imageOnly ? 'not a webp, jpeg or png image'
        : 'not a webp, jpeg or png image or an mp4, quicktime or webm video');
    }
    if (opt.accept === 'video' && kindOf(type) !== 'video') throw new HttpError(415, 'not an mp4, quicktime or webm video');

    const key = `${uid}/${tag}/${id}.${opt.slot === 'poster' ? 'poster.' : ''}${EXT[type]}`;
    let size;
    if (kindOf(type) === 'photo') {
      const bytes = await readLimited(body, length, MAX_BYTES);
      await env.BUCKET.put(key, bytes, { httpMetadata: { contentType: type } });
      size = bytes.byteLength;
    } else if (length !== null) {
      size = await putFixed(env, key, type, body, length, broken);
    } else {
      size = await putMultipart(env, key, type, body, max, broken);
    }
    stored = true;

    // a new upload of the same id with another type replaces the old one (item and poster separately)
    const now = await entriesOf(env, uid, tag, id);
    const old = (opt.slot === 'poster' ? now.posters : now.items).map((e) => e.key).filter((k) => k !== key);
    if (old.length) await env.BUCKET.delete(old);
    return json(201, { id, kind: kindOf(type), type, size });
  } finally {
    if (!stored) {
      if (fromClient) await discard(body, MAX_VIDEO_PUT);
      else body.cancel().catch(() => {});
    }
  }
}

async function countDays(env, uid, von, bis) {
  const from = dayNumber(von);
  const to = dayNumber(bis);
  if (to < from) throw new HttpError(400, 'bis is before von');
  if (to - from > MAX_SPAN_DAYS) throw new HttpError(400, 'span too long, max ' + MAX_SPAN_DAYS + ' days');

  const prefix = uid + '/';
  const counts = {};
  // keys sort by date, so start right before von and stop after bis
  let cursor;
  const startAfter = prefix + von;   // "<uid>/<von>" sorts before every "<uid>/<von>/..."
  for (let page = 0; page < MAX_LIST_PAGES; page++) {
    const listed = await env.BUCKET.list({ prefix, cursor, startAfter: cursor ? undefined : startAfter, limit: 1000 });
    for (const o of listed.objects) {
      const rest = o.key.slice(prefix.length);
      const tag = rest.slice(0, 10);
      if (tag > bis) return counts;
      if (tag >= von && DATE.test(tag) && rest[10] === '/' && ITEM_NAME.test(rest.slice(11))) {
        counts[tag] = (counts[tag] || 0) + 1;
      }
    }
    if (!listed.truncated) return counts;
    cursor = listed.cursor;
  }
  return counts;
}

async function listDay(env, uid, tag) {
  const prefix = `${uid}/${tag}/`;
  const items = new Map();
  const posters = new Set();
  let cursor;
  do {
    const listed = await env.BUCKET.list({ prefix, cursor, include: ['httpMetadata'] });
    for (const o of listed.objects) {
      const name = o.key.slice(prefix.length);
      let m;
      if ((m = ITEM_NAME.exec(name))) {
        const e = entryOf(o, m[2]);
        items.set(m[1], { id: m[1], kind: kindOf(e.type), type: e.type, size: e.size, uploaded: e.uploaded.toISOString() });
      } else if ((m = POSTER_NAME.exec(name))) {
        posters.add(m[1]);
      }
    }
    cursor = listed.truncated ? listed.cursor : undefined;
  } while (cursor);
  const out = [...items.values()].map((e) => (posters.has(e.id) ? { ...e, poster: true } : e));
  out.sort((a, b) => (a.uploaded < b.uploaded ? -1 : a.uploaded > b.uploaded ? 1 : 0));
  return out;
}

async function serve(request, env, e, cacheControl) {
  // one stored object, whole or one byte range
  const headers = new Headers({
    'Content-Type': e.type,
    'Cache-Control': cacheControl,
    'Accept-Ranges': 'bytes',
    'ETag': e.etag,
    'X-Content-Type-Options': 'nosniff',
  });
  const range = parseRange(request.headers.get('Range'), e.size);
  if (range === false) {
    headers.set('Content-Range', `bytes */${e.size}`);
    return new Response(null, { status: 416, headers });
  }
  const status = range ? 206 : 200;
  const offset = range ? range.start : 0;
  const length = range ? range.end - range.start + 1 : e.size;
  if (range) headers.set('Content-Range', `bytes ${range.start}-${range.end}/${e.size}`);
  headers.set('Content-Length', String(length));
  if (request.method === 'HEAD') return new Response(null, { status, headers });
  const obj = await env.BUCKET.get(e.key, range ? { range: { offset, length } } : undefined);
  if (!obj) throw new HttpError(404, 'not found');
  return new Response(obj.body, { status, headers });
}

async function fetchGoogle(url, googleToken) {
  // follows at most MAX_REDIRECTS redirects, and only to other https://*.googleusercontent.com URLs
  let target = url;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    let r;
    try {
      r = await fetch(target.toString(), {
        headers: { Authorization: 'Bearer ' + googleToken },
        redirect: 'manual',
      });
    } catch {
      throw new HttpError(502, 'google fetch failed');
    }
    if (r.status >= 300 && r.status < 400) {
      const loc = r.headers.get('Location');
      let next;
      try { next = new URL(loc, target); } catch { next = null; }
      if (!next || !isGoogleHost(next)) throw new HttpError(502, 'google redirected elsewhere');
      target = next;
      continue;
    }
    if (!r.ok) throw new HttpError(502, 'google answered ' + r.status);
    return r;
  }
  throw new HttpError(502, 'too many redirects');
}

// ---------- routing ----------

function route(method, path) {
  // returns { name, tag?, id? } or throws 404/405
  const allow = (...methods) => {
    if (!methods.includes(method)) throw new HttpError(405, 'method not allowed');
  };
  let m;
  if (path === '/tage') {
    allow('GET');
    return { name: 'tage' };
  }
  if (path === '/holen') {
    allow('POST');
    return { name: 'holen' };
  }
  if ((m = /^\/fotos\/([^/]+)$/.exec(path))) {
    allow('GET');
    return { name: 'day', tag: checkDate(m[1]) };
  }
  if ((m = /^\/fotos\/([^/]+)\/([^/]+)$/.exec(path))) {
    allow('GET', 'PUT', 'DELETE');
    return { name: 'item', tag: checkDate(m[1]), id: checkId(m[2]) };
  }
  if ((m = /^\/fotos\/([^/]+)\/([^/]+)\/poster$/.exec(path))) {
    allow('GET', 'PUT');
    return { name: 'poster', tag: checkDate(m[1]), id: checkId(m[2]) };
  }
  if ((m = /^\/fotos\/([^/]+)\/([^/]+)\/link$/.exec(path))) {
    allow('GET');
    return { name: 'link', tag: checkDate(m[1]), id: checkId(m[2]) };
  }
  if ((m = /^\/s\/([^/]+)\/([^/]+)$/.exec(path))) {
    allow('GET', 'HEAD');
    return { name: 'signed', tag: checkDate(m[1]), id: checkId(m[2]) };
  }
  throw new HttpError(404, 'not found');
}

async function readHolen(request) {
  // the /holen request body, checked completely before anyone is asked about the token
  if (mediaType(request.headers.get('Content-Type')) !== 'application/json') {
    throw new HttpError(415, 'expected application/json');
  }
  const raw = await readLimited(request.body, request.headers.get('Content-Length'), MAX_JSON);
  let b;
  try { b = JSON.parse(new TextDecoder().decode(raw)); } catch { throw new HttpError(400, 'invalid JSON'); }
  if (!b || typeof b !== 'object') throw new HttpError(400, 'invalid JSON');
  const tag = checkDate(b.tag);
  const id = checkId(b.id);
  const kind = b.kind === undefined || b.kind === null ? 'photo' : b.kind;
  if (kind !== 'photo' && kind !== 'video') throw new HttpError(400, 'invalid kind, expected "photo" or "video"');
  const src = googleUrl(b.baseUrl, kind === 'video' ? GOOGLE_VIDEO : GOOGLE_PHOTO);
  if (typeof b.googleToken !== 'string' || !/^[\x21-\x7e]{1,4096}$/.test(b.googleToken)) {
    throw new HttpError(400, 'invalid googleToken');
  }
  return { tag, id, kind, src, googleToken: b.googleToken };
}

async function handle(request, env, url) {
  const r = route(request.method, url.pathname);

  // a signed link carries its own proof, no Authorization header
  if (r.name === 'signed') return signedGet(request, env, url, r.tag, r.id);

  // validate the request itself before asking Supabase (cheap, no side effects)
  let von, bis, holen;
  if (r.name === 'tage') {
    von = checkDate(url.searchParams.get('von'));
    bis = checkDate(url.searchParams.get('bis'));
  }
  if (r.name === 'holen') holen = await readHolen(request);

  const uid = checkAllowed(await uidOf(request, env, url), env);

  switch (r.name) {
    case 'tage':
      return json(200, await countDays(env, uid, von, bis));
    case 'day':
      return json(200, await listDay(env, uid, r.tag));
    case 'link':
      return makeLink(env, uid, url, r.tag, r.id);
    case 'holen': {
      const g = await fetchGoogle(holen.src, holen.googleToken);
      return ingest(env, uid, holen.tag, holen.id, g.body, contentLength(g.headers),
        { slot: 'item', accept: holen.kind, videoMax: MAX_VIDEO_HOLEN, source: 'google' });
    }
    case 'poster': {
      if (request.method === 'GET') {
        const { posters } = await entriesOf(env, uid, r.tag, r.id);
        if (!posters.length) throw new HttpError(404, 'not found');
        return serve(request, env, posters[0], 'private, max-age=86400');
      }
      if (!IMAGE_TYPES.has(mediaType(request.headers.get('Content-Type')))) {
        throw new HttpError(415, 'only image/webp, image/jpeg or image/png');
      }
      return ingest(env, uid, r.tag, r.id, request.body, contentLength(request.headers),
        { slot: 'poster', accept: 'photo', videoMax: 0, source: 'client' });
    }
    case 'item': {
      if (request.method === 'GET') {
        const { items } = await entriesOf(env, uid, r.tag, r.id);
        if (!items.length) throw new HttpError(404, 'not found');
        return serve(request, env, items[0], 'private, max-age=86400');
      }
      if (request.method === 'DELETE') {
        // the item and its poster
        const listed = await env.BUCKET.list({ prefix: `${uid}/${r.tag}/${r.id}.` });
        const keys = listed.objects.map((o) => o.key);
        if (keys.length) await env.BUCKET.delete(keys);
        return empty(204);
      }
      // PUT: the declared type must be one of the six; what is stored is the type the bytes really are
      if (!EXT[mediaType(request.headers.get('Content-Type'))]) {
        throw new HttpError(415, 'only image/webp, image/jpeg, image/png, video/mp4, video/quicktime or video/webm');
      }
      return ingest(env, uid, r.tag, r.id, request.body, contentLength(request.headers),
        { slot: 'item', accept: 'any', videoMax: MAX_VIDEO_PUT, source: 'client' });
    }
  }
  throw new HttpError(404, 'not found');
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');

    // a browser request from any other site is refused outright
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return json(403, { error: 'origin not allowed' });
    }
    if (request.method === 'OPTIONS') {
      return withCors(empty(204), origin);
    }

    let response;
    try {
      response = await handle(request, env, url);
    } catch (e) {
      if (e instanceof HttpError) {
        response = json(e.status, { error: e.message });
      } else {
        console.error('tagebuch-fotos: internal error', e && e.name);
        response = json(500, { error: 'internal error' });
      }
    }
    return withCors(response, origin);
  },
};
