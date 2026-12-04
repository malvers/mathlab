// Local test of the Worker (see README "Test locally"). Uses the local R2 simulation only, never the real
// bucket. Start the Worker with MOCK_AUTH=1 and a throwaway LINK_KEY, and give this script the same key:
//   LINK_KEY=<the throwaway key> node test.mjs [base-url]
// Not covered here (Node's fetch cannot set Host): a mock token sent with a non-localhost Host header must get 401.
// The last /holen cases fetch from Google with a fake token.
import { createHmac, createHash } from 'node:crypto';

const BASE = process.argv[2] || 'http://127.0.0.1:8799';
const LINK_KEY = process.env.LINK_KEY || '';
const DOC_UID = '2889073e-cbb8-4ca1-ad48-5234abe40585';
const DOC = 'Bearer mock-' + DOC_UID;
const OTHER = 'Bearer mock-00000000-0000-0000-0000-000000000000';
const MB = 1024 * 1024;
let pass = 0, fail = 0;

function ok(name, cond, extra = '') {
  if (cond) { pass++; console.log('PASS', name); } else { fail++; console.log('FAIL', name, extra); }
}
async function req(method, path, { auth, headers = {}, body, origin, duplex } = {}) {
  const h = { ...headers };
  if (auth) h.Authorization = auth;
  if (origin) h.Origin = origin;
  const r = await fetch(path.startsWith('http') ? path : BASE + path, { method, headers: h, body, duplex });
  const buf = new Uint8Array(await r.arrayBuffer());
  let json = null;
  try { json = JSON.parse(new TextDecoder().decode(buf)); } catch {}
  return { status: r.status, headers: r.headers, buf, json };
}
const pad = (head, n = 64) => { const b = new Uint8Array(n); b.set(head); for (let i = head.length; i < n; i++) b[i] = (i * 7) & 255; return b; };
const str = (s) => [...s].map((c) => c.charCodeAt(0));
const WEBP = pad([...str('RIFF'), 1, 0, 0, 0, ...str('WEBP')]);
const JPEG = pad([0xff, 0xd8, 0xff, 0xe0]);
const PNG = pad([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const ftyp = (brand) => [0, 0, 0, 0x18, ...str('ftyp'), ...str(brand), 0, 0, 2, 0, ...str('isom'), ...str('mp42')];
const MP4 = pad(ftyp('isom'), 4096);
const MOV = pad(ftyp('qt  '), 4096);
const HEIC = pad(ftyp('heic'), 4096);
const ebml = (doctype) => [0x1a, 0x45, 0xdf, 0xa3, 0x9f, 0x42, 0x86, 0x81, 0x01, 0x42, 0xf7, 0x81, 0x01, 0x42, 0xf2, 0x81, 0x04,
  0x42, 0xf3, 0x81, 0x08, 0x42, 0x82, 0x80 | doctype.length, ...str(doctype)];
const WEBM = pad(ebml('webm'), 4096);
const MKV = pad(ebml('matroska'), 4096);
const eq = (a, b) => a.length === b.length && Buffer.compare(Buffer.from(a), Buffer.from(b)) === 0;
const sha = (b) => createHash('sha256').update(b).digest('hex');
const bigVideo = (n) => { const b = pad(ftyp('mp42'), n); for (let i = 64; i < n; i += 4096) b[i] = (i >> 12) & 255; return b; };
function chunked(bytes, size = 256 * 1024) {
  // a body without Content-Length (Transfer-Encoding: chunked)
  let at = 0;
  return new ReadableStream({
    pull(c) {
      if (at >= bytes.length) { c.close(); return; }
      c.enqueue(bytes.subarray(at, at + size));
      at += size;
    },
  });
}
function generated(total, head, size = 1024 * 1024) {
  // a chunked body of `total` bytes that starts with `head`, generated on the fly
  let at = 0;
  return new ReadableStream({
    pull(c) {
      if (at >= total) { c.close(); return; }
      const n = Math.min(size, total - at);
      const b = new Uint8Array(n);
      if (at === 0) b.set(head);
      c.enqueue(b);
      at += n;
    },
  });
}
const sign = (uid, tag, id, exp) => createHmac('sha256', LINK_KEY).update(`${uid}/${tag}/${id}/${exp}`).digest('hex');

let r;
// ================= v1: auth =================
r = await req('GET', '/tage?von=2026-12-01&bis=2026-12-31');
ok('no token -> 401', r.status === 401 && r.json && r.json.error, r.status);
r = await req('GET', '/tage?von=2026-12-01&bis=2026-12-31', { auth: 'Bearer not a token' });
ok('malformed token -> 401', r.status === 401, r.status);
r = await req('GET', '/tage?von=2026-12-01&bis=2026-12-31', { auth: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ4In0.invalidsig' });
ok('JWT-shaped bogus token (asks Supabase) -> 401', r.status === 401, r.status + ' ' + JSON.stringify(r.json));
r = await req('GET', '/tage?von=2026-12-01&bis=2026-12-31', { auth: OTHER });
ok('valid but not allowed uid -> 403', r.status === 403, r.status);

r = await req('GET', '/tage?von=2026-12-01&bis=2026-12-31', { auth: DOC });
ok('tage empty -> {}', r.status === 200 && JSON.stringify(r.json) === '{}', r.status + ' ' + JSON.stringify(r.json));

// ================= v1: PUT images =================
r = await req('PUT', '/fotos/2026-12-03/abcdefgh1', { auth: DOC, headers: { 'Content-Type': 'image/webp' }, body: WEBP });
ok('PUT webp -> 201', r.status === 201 && r.json.id === 'abcdefgh1' && r.json.type === 'image/webp' && r.json.size === 64 && r.json.kind === 'photo', r.status + ' ' + JSON.stringify(r.json));
r = await req('PUT', '/fotos/2026-12-03/abcdefgh2', { auth: DOC, headers: { 'Content-Type': 'image/jpeg' }, body: JPEG });
ok('PUT jpeg -> 201', r.status === 201 && r.json.type === 'image/jpeg', r.status);
r = await req('PUT', '/fotos/2026-12-24/xmas0001', { auth: DOC, headers: { 'Content-Type': 'image/png' }, body: PNG });
ok('PUT png other day -> 201', r.status === 201 && r.json.type === 'image/png', r.status);
r = await req('PUT', '/fotos/2027-01-05/later001', { auth: DOC, headers: { 'Content-Type': 'image/png' }, body: PNG });
ok('PUT png outside range -> 201', r.status === 201, r.status);
r = await req('PUT', '/fotos/2026-12-03/abcdefgh3', { auth: DOC, headers: { 'Content-Type': 'text/plain' }, body: 'hello' });
ok('PUT text/plain -> 415', r.status === 415, r.status);
r = await req('PUT', '/fotos/2026-12-03/abcdefgh3', { auth: DOC, headers: { 'Content-Type': 'image/png' }, body: pad([1, 2, 3]) });
ok('PUT png header with non-image bytes -> 415', r.status === 415, r.status);
r = await req('PUT', '/fotos/2026-12-03/abcdefgh3', { auth: DOC, headers: { 'Content-Type': 'image/jpeg' }, body: pad([0xff, 0xd8, 0xff], 5 * MB + 1) });
ok('PUT image 5 MB + 1 byte -> 413', r.status === 413, r.status);
r = await req('PUT', '/fotos/2026-12-03/abcdefgh3', { auth: DOC, headers: { 'Content-Type': 'image/jpeg' }, body: pad([0xff, 0xd8, 0xff], 5 * MB) });
ok('PUT image exactly 5 MB -> 201', r.status === 201, r.status);
r = await req('DELETE', '/fotos/2026-12-03/abcdefgh3', { auth: DOC });
r = await req('PUT', '/fotos/2026-12-03/abcdefgh3', { auth: DOC, headers: { 'Content-Type': 'image/jpeg' }, body: new Uint8Array(0) });
ok('PUT empty -> 400', r.status === 400, r.status);
r = await req('PUT', '/fotos/2026-12-03/abcdefgh3', { auth: OTHER, headers: { 'Content-Type': 'image/jpeg' }, body: JPEG });
ok('PUT by not allowed uid -> 403', r.status === 403, r.status);
r = await req('PUT', '/fotos/2026-12-03/chunkimg1', { auth: DOC, headers: { 'Content-Type': 'image/jpeg' }, body: chunked(pad([0xff, 0xd8, 0xff], 300000), 65536), duplex: 'half' });
ok('PUT image without Content-Length -> 201', r.status === 201 && r.json.size === 300000, r.status + ' ' + JSON.stringify(r.json));
await req('DELETE', '/fotos/2026-12-03/chunkimg1', { auth: DOC });
r = await req('PUT', '/fotos/2026-12-03/chunkimg2', { auth: DOC, headers: { 'Content-Type': 'image/jpeg' }, body: chunked(pad([0xff, 0xd8, 0xff], 5 * MB + 1), 65536), duplex: 'half' });
ok('PUT image 5 MB + 1 without Content-Length -> 413', r.status === 413, r.status);

// ================= v1: validation =================
r = await req('GET', '/fotos/2026-02-30', { auth: DOC });
ok('impossible date -> 400', r.status === 400, r.status);
r = await req('GET', '/fotos/03.12.2026', { auth: DOC });
ok('wrong date format -> 400', r.status === 400, r.status);
r = await req('GET', '/fotos/2026-12-03/ABCDEFGH1', { auth: DOC });
ok('uppercase id -> 400', r.status === 400, r.status);
r = await req('GET', '/fotos/2026-12-03/short', { auth: DOC });
ok('too short id -> 400', r.status === 400, r.status);
r = await req('GET', '/fotos/2026-12-03/' + 'a'.repeat(41), { auth: DOC });
ok('too long id -> 400', r.status === 400, r.status);
r = await req('GET', '/fotos/..%2F..%2Fx/abcdefgh1', { auth: DOC });
ok('path trick -> 400/404', r.status === 400 || r.status === 404, r.status);
r = await req('POST', '/tage?von=2026-12-01&bis=2026-12-31', { auth: DOC });
ok('POST /tage -> 405', r.status === 405, r.status);
r = await req('DELETE', '/fotos/2026-12-03/abcdefgh1/poster', { auth: DOC });
ok('DELETE poster -> 405', r.status === 405, r.status);
r = await req('GET', '/nix', { auth: DOC });
ok('unknown path -> 404', r.status === 404, r.status);

// ================= v1: list + read =================
r = await req('GET', '/fotos/2026-12-03', { auth: DOC });
ok('list day -> 2 photo entries', r.status === 200 && r.json.length === 2 && r.json.every((x) => x.id && x.kind === 'photo' && x.type && x.size === 64 && !x.poster && !Number.isNaN(Date.parse(x.uploaded))), JSON.stringify(r.json));
r = await req('GET', '/fotos/2026-12-03/abcdefgh1', { auth: DOC });
ok('GET photo -> bytes + type + cache', r.status === 200 && eq(r.buf, WEBP) && r.headers.get('content-type') === 'image/webp' && r.headers.get('cache-control') === 'private, max-age=86400', r.status + ' ' + r.headers.get('content-type') + ' ' + r.headers.get('cache-control'));
r = await req('GET', '/fotos/2026-12-03/abcdefgh1', { auth: OTHER });
ok('GET photo by not allowed uid -> 403', r.status === 403, r.status);
r = await req('GET', '/fotos/2026-12-03/nothere01', { auth: DOC });
ok('GET missing photo -> 404', r.status === 404, r.status);

// ================= v1: tage =================
r = await req('GET', '/tage?von=2026-12-01&bis=2026-12-31', { auth: DOC });
ok('tage December -> {03: 2, 24: 1}', r.status === 200 && JSON.stringify(r.json) === '{"2026-12-03":2,"2026-12-24":1}', JSON.stringify(r.json));
r = await req('GET', '/tage?von=2026-12-03&bis=2026-12-03', { auth: DOC });
ok('tage single day', JSON.stringify(r.json) === '{"2026-12-03":2}', JSON.stringify(r.json));
r = await req('GET', '/tage?von=2026-12-04&bis=2027-01-31', { auth: DOC });
ok('tage across year', JSON.stringify(r.json) === '{"2026-12-24":1,"2027-01-05":1}', JSON.stringify(r.json));
r = await req('GET', '/tage?von=2026-01-01&bis=2027-02-05', { auth: DOC });
ok('tage span 400 days -> 200', r.status === 200, r.status);
r = await req('GET', '/tage?von=2026-01-01&bis=2027-02-06', { auth: DOC });
ok('tage span 401 days -> 400', r.status === 400, r.status);
r = await req('GET', '/tage?von=2026-12-31&bis=2026-12-01', { auth: DOC });
ok('tage bis before von -> 400', r.status === 400, r.status);
r = await req('GET', '/tage?von=2026-12-01', { auth: DOC });
ok('tage without bis -> 400', r.status === 400, r.status);

// ================= v1: replace + delete =================
r = await req('PUT', '/fotos/2026-12-03/abcdefgh1', { auth: DOC, headers: { 'Content-Type': 'image/png' }, body: PNG });
ok('re-PUT same id as png -> 201 png', r.status === 201 && r.json.type === 'image/png', r.status);
r = await req('GET', '/fotos/2026-12-03', { auth: DOC });
ok('still 2 entries after re-PUT', r.json.length === 2 && r.json.find((x) => x.id === 'abcdefgh1').type === 'image/png', JSON.stringify(r.json));
r = await req('GET', '/fotos/2026-12-03/abcdefgh1', { auth: DOC });
ok('GET re-PUT photo -> png bytes', eq(r.buf, PNG) && r.headers.get('content-type') === 'image/png');
r = await req('DELETE', '/fotos/2026-12-03/abcdefgh2', { auth: DOC });
ok('DELETE -> 204', r.status === 204, r.status);
r = await req('GET', '/fotos/2026-12-03/abcdefgh2', { auth: DOC });
ok('GET deleted -> 404', r.status === 404, r.status);
r = await req('DELETE', '/fotos/2026-12-03/abcdefgh2', { auth: DOC });
ok('DELETE again -> 204', r.status === 204, r.status);
r = await req('GET', '/tage?von=2026-12-01&bis=2026-12-31', { auth: DOC });
ok('tage after delete', JSON.stringify(r.json) === '{"2026-12-03":1,"2026-12-24":1}', JSON.stringify(r.json));

// ================= v2: videos =================
const putv = (id, type, body, extra = {}) => req('PUT', '/fotos/2026-12-05/' + id, { auth: DOC, headers: { 'Content-Type': type }, body, ...extra });
r = await putv('video0001', 'video/mp4', MP4);
ok('PUT mp4 -> 201 video/mp4', r.status === 201 && r.json.kind === 'video' && r.json.type === 'video/mp4' && r.json.size === 4096, r.status + ' ' + JSON.stringify(r.json));
r = await putv('video0002', 'video/quicktime', MOV);
ok('PUT mov (ftyp qt) -> 201 video/quicktime', r.status === 201 && r.json.type === 'video/quicktime', r.status + ' ' + JSON.stringify(r.json));
r = await putv('video0003', 'video/webm', WEBM);
ok('PUT webm (EBML webm) -> 201 video/webm', r.status === 201 && r.json.type === 'video/webm', r.status + ' ' + JSON.stringify(r.json));
r = await putv('video0004', 'image/jpeg', MP4);
ok('PUT mp4 bytes declared image/jpeg -> stored as video/mp4', r.status === 201 && r.json.type === 'video/mp4' && r.json.kind === 'video', r.status + ' ' + JSON.stringify(r.json));
r = await putv('video0005', 'video/webm', MKV);
ok('PUT matroska (not webm) -> 415', r.status === 415, r.status);
r = await putv('video0005', 'video/mp4', HEIC);
ok('PUT HEIC (ftyp heic) -> 415', r.status === 415, r.status);
r = await putv('video0005', 'video/mp4', pad([1, 2, 3], 4096));
ok('PUT random bytes as video/mp4 -> 415', r.status === 415, r.status);
r = await putv('video0005', 'video/x-msvideo', MP4);
ok('PUT declared video/x-msvideo -> 415', r.status === 415, r.status);
r = await req('GET', '/fotos/2026-12-05/video0002', { auth: DOC });
ok('GET mov -> bytes + video/quicktime', r.status === 200 && eq(r.buf, MOV) && r.headers.get('content-type') === 'video/quicktime', r.status);

const v20 = bigVideo(20 * MB + 12345);
r = await putv('bigvideo1', 'video/mp4', v20);
ok('PUT 20 MB video with Content-Length (streamed) -> 201', r.status === 201 && r.json.size === v20.length, r.status + ' ' + JSON.stringify(r.json));
r = await req('GET', '/fotos/2026-12-05/bigvideo1', { auth: DOC });
ok('GET 20 MB video -> identical bytes', r.status === 200 && sha(r.buf) === sha(v20), r.status + ' ' + r.buf.length);
const v12 = bigVideo(12 * MB + 777);
r = await putv('bigvideo2', 'video/mp4', chunked(v12), { duplex: 'half' });
ok('PUT 12 MB video without Content-Length (multipart) -> 201', r.status === 201 && r.json.size === v12.length, r.status + ' ' + JSON.stringify(r.json));
r = await req('GET', '/fotos/2026-12-05/bigvideo2', { auth: DOC });
ok('GET multipart video -> identical bytes', r.status === 200 && sha(r.buf) === sha(v12), r.status + ' ' + r.buf.length);
r = await putv('bigvideo3', 'video/mp4', generated(95 * MB + 1, ftyp('mp42')), { duplex: 'half' });
ok('PUT video 95 MB + 1 without Content-Length -> 413', r.status === 413, r.status);
r = await req('GET', '/fotos/2026-12-05/bigvideo3', { auth: DOC });
ok('... and nothing stored', r.status === 404, r.status);
r = await putv('bigvideo3', 'video/mp4', bigVideo(95 * MB + 1));
ok('PUT video 95 MB + 1 with Content-Length -> 413', r.status === 413, r.status);
r = await putv('bigvideo4', 'video/mp4', bigVideo(95 * MB));
ok('PUT video exactly 95 MB -> 201', r.status === 201 && r.json.size === 95 * MB, r.status + ' ' + JSON.stringify(r.json));
await req('DELETE', '/fotos/2026-12-05/bigvideo4', { auth: DOC });

// ================= v2: posters =================
r = await req('PUT', '/fotos/2026-12-05/video0001/poster', { auth: DOC, headers: { 'Content-Type': 'image/webp' }, body: WEBP });
ok('PUT poster -> 201', r.status === 201 && r.json.type === 'image/webp' && r.json.kind === 'photo', r.status + ' ' + JSON.stringify(r.json));
r = await req('PUT', '/fotos/2026-12-05/video0002/poster', { auth: DOC, headers: { 'Content-Type': 'video/mp4' }, body: MP4 });
ok('PUT poster declared video -> 415', r.status === 415, r.status);
r = await req('PUT', '/fotos/2026-12-05/video0002/poster', { auth: DOC, headers: { 'Content-Type': 'image/jpeg' }, body: MP4 });
ok('PUT poster with video bytes -> 415', r.status === 415, r.status);
r = await req('PUT', '/fotos/2026-12-05/video0002/poster', { auth: DOC, headers: { 'Content-Type': 'image/jpeg' }, body: pad([0xff, 0xd8, 0xff], 5 * MB + 1) });
ok('PUT poster 5 MB + 1 -> 413', r.status === 413, r.status);
r = await req('GET', '/fotos/2026-12-05/video0001/poster', { auth: DOC });
ok('GET poster -> bytes + type + cache', r.status === 200 && eq(r.buf, WEBP) && r.headers.get('content-type') === 'image/webp' && r.headers.get('cache-control') === 'private, max-age=86400', r.status);
r = await req('GET', '/fotos/2026-12-05/video0002/poster', { auth: DOC });
ok('GET missing poster -> 404', r.status === 404, r.status);
r = await req('GET', '/fotos/2026-12-05', { auth: DOC });
const day5 = r.json || [];
ok('list: posters are not items; video0001 has poster:true', r.status === 200 && day5.length === 6 &&
   day5.find((x) => x.id === 'video0001').poster === true && day5.filter((x) => x.poster).length === 1 &&
   day5.filter((x) => x.kind === 'video').length === 6, JSON.stringify(day5));
r = await req('GET', '/tage?von=2026-12-05&bis=2026-12-05', { auth: DOC });
ok('tage counts videos, not posters', JSON.stringify(r.json) === '{"2026-12-05":6}', JSON.stringify(r.json));
r = await req('PUT', '/fotos/2026-12-05/video0001/poster', { auth: DOC, headers: { 'Content-Type': 'image/png' }, body: PNG });
ok('re-PUT poster as png -> 201', r.status === 201 && r.json.type === 'image/png', r.status);
r = await req('GET', '/fotos/2026-12-05/video0001/poster', { auth: DOC });
ok('GET poster -> the new png', eq(r.buf, PNG) && r.headers.get('content-type') === 'image/png');
r = await putv('video0001', 'video/webm', WEBM);
ok('re-PUT video as webm keeps the poster', r.status === 201 && r.json.type === 'video/webm', r.status);
r = await req('GET', '/fotos/2026-12-05/video0001/poster', { auth: DOC });
ok('... poster still there', r.status === 200 && eq(r.buf, PNG), r.status);
r = await req('GET', '/fotos/2026-12-05', { auth: DOC });
ok('... and still one item for video0001', r.json.filter((x) => x.id === 'video0001').length === 1 && r.json.length === 6, JSON.stringify(r.json));

// ================= v2: signed links + Range =================
r = await req('GET', '/fotos/2026-12-05/bigvideo1/link');
ok('link without token -> 401', r.status === 401, r.status);
r = await req('GET', '/fotos/2026-12-05/nothere01/link', { auth: DOC });
ok('link for missing item -> 404', r.status === 404, r.status);
r = await req('GET', '/fotos/2026-12-05/bigvideo1/link', { auth: DOC });
const link = r.json && r.json.url;
const now = Math.floor(Date.now() / 1000);
ok('link -> {url, exp} valid ~1 h', r.status === 200 && /\/s\/2026-12-05\/bigvideo1\?exp=\d+&sig=[0-9a-f]{64}$/.test(link) && Math.abs(r.json.exp - now - 3600) < 10, JSON.stringify(r.json));
ok('link does not contain the uid', link && !link.includes(DOC_UID) && !link.includes('2889073e'));
ok('link signature = HMAC-SHA256(uid/tag/id/exp) with LINK_KEY', LINK_KEY && link && link.endsWith('sig=' + sign(DOC_UID, '2026-12-05', 'bigvideo1', r.json.exp)));
r = await req('GET', link);
ok('GET link (no Authorization) -> 200 whole video', r.status === 200 && sha(r.buf) === sha(v20) &&
   r.headers.get('content-type') === 'video/mp4' && r.headers.get('cache-control') === 'private, max-age=3600' &&
   r.headers.get('accept-ranges') === 'bytes', r.status + ' ' + r.headers.get('cache-control'));
r = await req('GET', link, { headers: { Range: 'bytes=0-99' } });
ok('Range bytes=0-99 -> 206', r.status === 206 && r.buf.length === 100 && eq(r.buf, v20.subarray(0, 100)) &&
   r.headers.get('content-range') === `bytes 0-99/${v20.length}` && r.headers.get('content-length') === '100', r.status + ' ' + r.headers.get('content-range'));
r = await req('GET', link, { headers: { Range: `bytes=${10 * MB}-` } });
ok('Range bytes=10M- -> 206 to the end', r.status === 206 && eq(r.buf, v20.subarray(10 * MB)) &&
   r.headers.get('content-range') === `bytes ${10 * MB}-${v20.length - 1}/${v20.length}`, r.status + ' ' + r.headers.get('content-range'));
r = await req('GET', link, { headers: { Range: 'bytes=-500' } });
ok('Range bytes=-500 -> last 500', r.status === 206 && eq(r.buf, v20.subarray(v20.length - 500)), r.status);
r = await req('GET', link, { headers: { Range: `bytes=${v20.length - 10}-${v20.length + 1000}` } });
ok('Range past the end -> clipped', r.status === 206 && r.buf.length === 10, r.status + ' ' + r.buf.length);
r = await req('GET', link, { headers: { Range: `bytes=${v20.length}-` } });
ok('Range beyond size -> 416', r.status === 416 && r.headers.get('content-range') === `bytes */${v20.length}`, r.status + ' ' + r.headers.get('content-range'));
r = await req('HEAD', link);
ok('HEAD link -> 200 with length, no body', r.status === 200 && r.headers.get('content-length') === String(v20.length) && r.buf.length === 0, r.status);
r = await req('GET', '/fotos/2026-12-05/bigvideo1', { auth: DOC, headers: { Range: 'bytes=100-199' } });
ok('Range also on the authorized GET', r.status === 206 && eq(r.buf, v20.subarray(100, 200)), r.status);
const lu = new URL(link);
const exp = lu.searchParams.get('exp');
const sig = lu.searchParams.get('sig');
const flip = sig.slice(0, -1) + (sig.endsWith('0') ? '1' : '0');
r = await req('GET', `/s/2026-12-05/bigvideo1?exp=${exp}&sig=${flip}`);
ok('bad sig -> 403 invalid link', r.status === 403 && r.json.error === 'invalid link', r.status + ' ' + JSON.stringify(r.json));
r = await req('GET', `/s/2026-12-05/bigvideo1?exp=${exp}`);
ok('missing sig -> 403', r.status === 403, r.status);
r = await req('GET', `/s/2026-12-05/bigvideo1?exp=${Number(exp) + 1}&sig=${sig}`);
ok('changed exp -> 403', r.status === 403, r.status);
r = await req('GET', `/s/2026-12-05/bigvideo2?exp=${exp}&sig=${sig}`);
ok('sig of another id -> 403', r.status === 403, r.status);
r = await req('GET', `/s/2026-12-06/bigvideo1?exp=${exp}&sig=${sig}`);
ok('sig of another day -> 403', r.status === 403, r.status);
const past = now - 10;
r = await req('GET', `/s/2026-12-05/bigvideo1?exp=${past}&sig=${sign(DOC_UID, '2026-12-05', 'bigvideo1', past)}`);
ok('valid sig, expired -> 403 link expired', r.status === 403 && r.json.error === 'link expired', r.status + ' ' + JSON.stringify(r.json));
const far = now + 86400;
r = await req('GET', `/s/2026-12-05/bigvideo1?exp=${far}&sig=${sign(DOC_UID, '2026-12-05', 'bigvideo1', far)}`);
ok('valid sig, exp a day ahead -> 403', r.status === 403, r.status);
const foreign = now + 600;
r = await req('GET', `/s/2026-12-05/bigvideo1?exp=${foreign}&sig=${sign('00000000-0000-0000-0000-000000000000', '2026-12-05', 'bigvideo1', foreign)}`);
ok('valid sig for a uid not allowed -> 403', r.status === 403, r.status);
r = await req('GET', link, { origin: 'https://example.com' });
ok('link from foreign origin -> 403', r.status === 403 && !r.headers.get('access-control-allow-origin'), r.status);
r = await req('GET', link, { origin: 'https://docalvers.de', headers: { Range: 'bytes=0-9' } });
ok('link from allowed origin -> 206 + ACAO + exposed Content-Range', r.status === 206 && r.headers.get('access-control-allow-origin') === 'https://docalvers.de' &&
   /Content-Range/.test(r.headers.get('access-control-expose-headers') || ''), r.status);
r = await req('PUT', link);
ok('PUT on /s -> 405', r.status === 405, r.status);

// DELETE removes the poster too
r = await req('DELETE', '/fotos/2026-12-05/video0001', { auth: DOC });
ok('DELETE video -> 204', r.status === 204, r.status);
r = await req('GET', '/fotos/2026-12-05/video0001/poster', { auth: DOC });
ok('... poster gone too', r.status === 404, r.status);
r = await req('DELETE', '/fotos/2026-12-05/bigvideo1', { auth: DOC });
r = await req('GET', link);
ok('link to a deleted video -> 404', r.status === 404, r.status);

// ================= CORS =================
for (const o of ['http://localhost:8765', 'https://docalvers.de', 'https://www.docalvers.de', 'https://doc-tagebuch.pages.dev']) {
  r = await req('OPTIONS', '/fotos/2026-12-03/abcdefgh1', { origin: o, headers: { 'Access-Control-Request-Method': 'PUT', 'Access-Control-Request-Headers': 'authorization, content-type' } });
  ok('preflight ' + o + ' -> 204 + ACAO', r.status === 204 && r.headers.get('access-control-allow-origin') === o &&
     /PUT/.test(r.headers.get('access-control-allow-methods')) && /Authorization/.test(r.headers.get('access-control-allow-headers')), r.status);
}
r = await req('OPTIONS', '/s/2026-12-05/bigvideo1', { origin: 'http://localhost:8765', headers: { 'Access-Control-Request-Method': 'GET', 'Access-Control-Request-Headers': 'range' } });
ok('preflight /s with Range -> 204, Range allowed', r.status === 204 && /Range/.test(r.headers.get('access-control-allow-headers')), r.status);
r = await req('OPTIONS', '/fotos/2026-12-03/abcdefgh1', { origin: 'https://example.com', headers: { 'Access-Control-Request-Method': 'PUT' } });
ok('preflight example.com -> 403, no ACAO', r.status === 403 && !r.headers.get('access-control-allow-origin'), r.status);
r = await req('GET', '/fotos/2026-12-03', { auth: DOC, origin: 'https://docalvers.de' });
ok('GET with allowed origin carries ACAO', r.status === 200 && r.headers.get('access-control-allow-origin') === 'https://docalvers.de');
r = await req('GET', '/fotos/2026-12-03', { auth: DOC, origin: 'https://example.com' });
ok('GET with foreign origin -> 403', r.status === 403 && !r.headers.get('access-control-allow-origin'), r.status);
r = await req('GET', '/fotos/2026-12-03', { origin: 'http://localhost:8765' });
ok('401 also carries ACAO (page can read the error)', r.status === 401 && r.headers.get('access-control-allow-origin') === 'http://localhost:8765');

// ================= /holen =================
const holen = (b, auth = DOC) => req('POST', '/holen', { auth, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
const good = { tag: '2026-12-03', id: 'gphoto0001', googleToken: 'fake-google-token' };
for (const [name, url] of [
  ['non-Google host', 'https://example.com/x'],
  ['http Google host', 'http://lh3.googleusercontent.com/abc'],
  ['look-alike host', 'https://evilgoogleusercontent.com/abc'],
  ['suffix trick host', 'https://lh3.googleusercontent.com.evil.com/abc'],
  ['bare domain', 'https://googleusercontent.com/abc'],
  ['userinfo', 'https://x@lh3.googleusercontent.com/abc'],
  ['odd port', 'https://lh3.googleusercontent.com:8443/abc'],
  ['query', 'https://lh3.googleusercontent.com/abc?x=1'],
  ['fragment', 'https://lh3.googleusercontent.com/abc#x'],
  ['not a URL', 'lh3.googleusercontent.com/abc'],
]) {
  r = await holen({ ...good, baseUrl: url });
  ok('/holen ' + name + ' -> 400', r.status === 400, r.status + ' ' + JSON.stringify(r.json));
  r = await holen({ ...good, kind: 'video', baseUrl: url });
  ok('/holen video ' + name + ' -> 400', r.status === 400, r.status + ' ' + JSON.stringify(r.json));
}
r = await holen({ ...good, baseUrl: 'https://example.com/x' }, null);
ok('/holen non-Google host without token -> 400 (validated before auth)', r.status === 400, r.status);
r = await holen({ ...good, baseUrl: 'https://lh3.googleusercontent.com/abc' }, null);
ok('/holen good request without token -> 401', r.status === 401, r.status);
r = await holen({ ...good, kind: 'audio', baseUrl: 'https://lh3.googleusercontent.com/abc' });
ok('/holen kind "audio" -> 400', r.status === 400, r.status);
r = await holen({ ...good, id: 'BAD', baseUrl: 'https://lh3.googleusercontent.com/abc' });
ok('/holen bad id -> 400', r.status === 400, r.status);
r = await holen({ ...good, tag: '2026-13-01', baseUrl: 'https://lh3.googleusercontent.com/abc' });
ok('/holen bad date -> 400', r.status === 400, r.status);
r = await holen({ tag: '2026-12-03', id: 'gphoto0001', baseUrl: 'https://lh3.googleusercontent.com/abc' });
ok('/holen without googleToken -> 400', r.status === 400, r.status);
r = await req('POST', '/holen', { auth: DOC, headers: { 'Content-Type': 'application/json' }, body: '{nope' });
ok('/holen invalid JSON -> 400', r.status === 400, r.status);
r = await req('POST', '/holen', { auth: DOC, headers: { 'Content-Type': 'text/plain' }, body: '{}' });
ok('/holen not JSON content type -> 415', r.status === 415, r.status);
r = await holen({ ...good, baseUrl: 'https://lh3.googleusercontent.com/thisdoesnotexist' + Date.now() });
ok('/holen real Google host, fake token -> 502 (Google refused), nothing stored', r.status === 502, r.status + ' ' + JSON.stringify(r.json));
r = await holen({ ...good, kind: 'video', baseUrl: 'https://lh3.googleusercontent.com/thisdoesnotexist' + Date.now() });
ok('/holen video, real Google host, fake token -> 502', r.status === 502, r.status + ' ' + JSON.stringify(r.json));
r = await req('GET', '/fotos/2026-12-03/gphoto0001', { auth: DOC });
ok('/holen failure stored nothing', r.status === 404, r.status);

// ================= clean the local test data =================
for (const [t, i] of [['2026-12-03', 'abcdefgh1'], ['2026-12-24', 'xmas0001'], ['2027-01-05', 'later001'],
  ['2026-12-05', 'video0002'], ['2026-12-05', 'video0003'], ['2026-12-05', 'video0004'], ['2026-12-05', 'bigvideo2']]) {
  await req('DELETE', `/fotos/${t}/${i}`, { auth: DOC });
}
r = await req('GET', '/tage?von=2026-01-01&bis=2027-02-05', { auth: DOC });
ok('local store empty again', JSON.stringify(r.json) === '{}', JSON.stringify(r.json));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
