// The class lists for the talk sign-up, encrypted (Doc, 03.12.2026: "nur die vollen Namen ... von uns eine
// Auswahlbox"). The talk page lets a pupil pick his full name from the list of his Lerngruppe instead of typing one;
// this tool builds those lists on Doc's Mac and uploads them - as ciphertext only, see HTML/svp/svp-namensliste.js.
//
//   node tools/vortrag-namensliste.js                          which groups have a list, which do not (no names)
//   node tools/vortrag-namensliste.js --gruppe FOS25-1 --hochladen    build, encrypt and upload one group's list
//   node tools/vortrag-namensliste.js --alle --hochladen       every group that has its class lists here
//   node tools/vortrag-namensliste.js --gruppe FOS25-1 --link  print the class link again (--lokal: localhost:8765)
//   ... --neuer-schluessel --hochladen                          new key (a link that went astray): old links stop
//   ... --voll                                                  also print the names that go into the list
//
// Where the names come from: klassenlisten/<klasse>.csv (gitignored, never in the repo), a group of two classes from
// both lists - the same groups and lists as tools/vortrag-abgleich.js. Pupils marked "Gruppe: - Vorname Nachname" in
// klassenlisten/vortrag-schreibweisen.txt (not in the course, left) are left out; that matters for BGY24/BGY25,
// whose lists are whole classes and not the Info course.
//
// What it writes:
//   klassenlisten/vortrag-namensliste.json   per group the class KEY (32 random bytes) and the SALT for the slot ids.
//                                            On this Mac only (klassenlisten/ is gitignored), file mode 0600.
//   svp_plan_edits, page /svp/vortraege/<plan>/<klasse>/namensliste:
//       { v: 1, kid, blob, key_enc, ts }    blob = AES-GCM-256(key, the names), key_enc = the key sealed for Doc's
//                                            public key (svp_vortrag_key), so his unlocked browser needs no link.
// Uploading goes through the Supabase Management API with Doc's CLI login (~/.supabase/access-token, outside every
// repo) - like tools/webuntis.js. No key, no token, no name in this file.
//
// A slot stores "#" + idFor(salt, pupil): 10 letters of an HMAC over class, surname and first name. The same pupil
// keeps the same id when the list is uploaded again; without the salt nobody can tell from an id who it is.

const fs = require('fs');
const path = require('path');
const os = require('os');
const nodeCrypto = require('crypto');
const A = require('./vortrag-abgleich.js');

const { subtle } = globalThis.crypto;
const REPO = path.join(__dirname, '..');
const STATE_FILE = path.join(A.LISTS, 'vortrag-namensliste.json');
const SITE = 'https://docalvers.de';
const LOCAL = 'http://localhost:8765';
const TOKEN_RE = /^#[a-z2-7]{10}$/;

// ---------- encoding ----------

const b64u = buf => Buffer.from(buf).toString('base64url');
const unb64u = s => new Uint8Array(Buffer.from(String(s || ''), 'base64url'));
const b64 = buf => Buffer.from(buf).toString('base64');

// RFC 4648 base32, lower case - letters and 2-7 only, nothing a pupil could mistake for a name
function base32(buf) {
    const abc = 'abcdefghijklmnopqrstuvwxyz234567';
    let bits = 0, val = 0, out = '';
    for (const b of Buffer.from(buf)) {
        val = (val << 8) | b;
        bits += 8;
        while (bits >= 5) { out += abc[(val >>> (bits - 5)) & 31]; bits -= 5; }
    }
    if (bits > 0) out += abc[(val << (5 - bits)) & 31];
    return out;
}

// ---------- names ----------

// the id of a pupil in one group: HMAC-SHA256(salt, "KLASSE|Nachname|Vorname"), 10 base32 letters (50 bits)
function idFor(salt, pupil) {
    const text = [pupil.klasse, pupil.nach, pupil.vor].map(x => String(x || '').normalize('NFC').trim()).join('|');
    return base32(nodeCrypto.createHmac('sha256', Buffer.from(unb64u(salt))).update(text, 'utf8').digest()).slice(0, 10);
}

// The list of one group: [{ id, n }] - "Vorname Nachname" as in Untis; two pupils with the same full name (a group
// of two classes) get their class behind it. Pupils with a "- Name" line are left out.
function rosterFor(pupils, rules, key, salt) {
    const skipped = A.skippedPupils(pupils, rules, key);
    const keep = pupils.filter(p => !skipped.has(p));
    const full = p => `${p.vor} ${p.nach}`.replace(/\s+/g, ' ').trim();
    const count = new Map();
    keep.forEach(p => count.set(full(p).toLowerCase(), (count.get(full(p).toLowerCase()) || 0) + 1));
    const names = keep.map(p => ({ id: idFor(salt, p), n: count.get(full(p).toLowerCase()) > 1 ? `${full(p)} (${p.klasse})` : full(p), p }));
    const ids = new Set(names.map(x => x.id));
    if (ids.size !== names.length) throw new Error('zwei Schüler mit derselben Id - Liste prüfen');
    names.sort((x, y) => x.n.localeCompare(y.n, 'de'));
    return { names, skipped: skipped.size };
}

// ---------- crypto (the same formats svp-namensliste.js and svp-crypto.js read) ----------

const aad = (plan, klasse) => new TextEncoder().encode('svp-namensliste|' + plan + '/' + klasse);

async function kidOf(raw) {
    return Buffer.from(await subtle.digest('SHA-256', raw)).toString('hex').slice(0, 16);
}

async function encryptRoster(raw, plan, klasse, data) {
    const k = await subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt']);
    const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
    const ct = await subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad(plan, klasse) }, k,
        new TextEncoder().encode(JSON.stringify(data)));
    return 'r1.' + b64u(iv) + '.' + b64u(ct);
}

// ECIES exactly like svp-crypto.js sealTo(): ephemeral P-256, ECDH, AES-GCM-256; "v1.<ephPub>.<iv>.<ct>" (base64)
async function sealFor(pubJwk, text) {
    const pub = await subtle.importKey('jwk', pubJwk, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const eph = await subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveKey']);
    const aes = await subtle.deriveKey({ name: 'ECDH', public: pub }, eph.privateKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
    const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
    const ct = await subtle.encrypt({ name: 'AES-GCM', iv }, aes, new TextEncoder().encode(text));
    return 'v1.' + b64(await subtle.exportKey('raw', eph.publicKey)) + '.' + b64(iv) + '.' + b64(ct);
}

// ---------- Supabase ----------

function dbConf() {
    const src = fs.readFileSync(path.join(REPO, 'HTML', 'svp', 'svp-auth.js'), 'utf8');
    const url = src.match(/DB_URL\s*=\s*'([^']+)'/)[1];
    const key = src.match(/DB_KEY\s*=\s*'([^']+)'/)[1];      // publishable key, public by design
    const ref = (url.match(/^https:\/\/([a-z0-9]+)\.supabase\.co/) || [])[1];
    return { url, key, ref };
}

async function anonGet(q) {
    const { url, key } = dbConf();
    const res = await fetch(`${url}/rest/v1/${q}`, { headers: { apikey: key, Authorization: 'Bearer ' + key } });
    if (!res.ok) throw new Error(`${q.split('?')[0]}: HTTP ${res.status}`);
    return res.json();
}

// Doc's public key - the one every page seals the marks and requests with
async function docPublicKey() {
    const rows = await anonGet('svp_vortrag_key?id=eq.doc&select=pub');
    if (!rows.length || !rows[0].pub) throw new Error('kein öffentlicher Schlüssel in svp_vortrag_key');
    return rows[0].pub;
}

// the uploaded list rows: page -> edits
async function uploadedRows() {
    const rows = await anonGet('svp_plan_edits?page=like.' + encodeURIComponent('/svp/vortraege/*/namensliste') + '&select=page,edits,ts');
    return new Map(rows.map(r => [r.page, r]));
}

async function supaQuery(sql) {
    const tokFile = path.join(os.homedir(), '.supabase', 'access-token');
    if (!fs.existsSync(tokFile)) throw new Error(`${tokFile} fehlt - einmal "supabase login" (Docs Konto)`);
    const { ref } = dbConf();
    const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
        method: 'POST',
        headers: {
            Authorization: 'Bearer ' + fs.readFileSync(tokFile, 'utf8').trim(),
            'Content-Type': 'application/json',
            // Cloudflare in front of api.supabase.com answers a bare client with 403 "error code: 1010"
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
        },
        body: JSON.stringify({ query: sql }),
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`Supabase ${res.status}: ${text.slice(0, 300)}`);
    return JSON.parse(text || '[]');
}

// One row in svp_plan_edits, owned by the account that owns the group's other talk rows (Doc's).
async function upload(plan, klasse, edits) {
    const q = s => "'" + String(s).replace(/'/g, "''") + "'";
    const pg = `/svp/vortraege/${plan}/${klasse}/namensliste`;
    const json = JSON.stringify(edits);
    const tag = '$n' + nodeCrypto.randomBytes(6).toString('hex') + '$';
    if (json.includes(tag)) throw new Error('dollar-quote tag collision');
    const owner = `coalesce((select user_id from public.svp_plan_edits where page = ${q(`/svp/vortraege/${plan}/${klasse}`)}),
        (select user_id from public.svp_plan_edits where page like '/svp/vortraege/%' group by user_id order by count(*) desc limit 1))`;
    const back = await supaQuery(`insert into public.svp_plan_edits (page, user_id, edits, ts)
        values (${q(pg)}, ${owner}, ${tag}${json}${tag}::jsonb, now())
        on conflict (page) do update set edits = excluded.edits, ts = now() returning page, ts`);
    if (!back.length) throw new Error('nichts geschrieben');
    return back[0];
}

// ---------- keys on this Mac ----------

function loadState(file = STATE_FILE) {
    try {
        const st = JSON.parse(fs.readFileSync(file, 'utf8'));
        if (st && typeof st.gruppen === 'object') return st;
    } catch (e) { /* none yet */ }
    return { v: 1, gruppen: {} };
}

function saveState(st, file = STATE_FILE) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(st, null, 1) + '\n', { mode: 0o600 });
    fs.chmodSync(file, 0o600);
}

const randomB64u = n => b64u(nodeCrypto.randomBytes(n));

// ---------- groups ----------

// The groups of the talk pages (findGroups of the check) with their page URL; or ONE group given by hand
// (--plan --klasse --liste --seite), which is how the invented test group is uploaded.
function groupsFrom(args) {
    const val = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
    if (val('--plan') || val('--liste')) {
        const plan = val('--plan'), klasse = val('--klasse'), liste = val('--liste'), seite = val('--seite');
        if (!plan || !klasse || !liste || !seite) throw new Error('--plan, --klasse, --liste und --seite gehören zusammen');
        const files = liste.split(',').map(f => ({ file: path.resolve(f), klasse: path.basename(f, '.csv').toUpperCase() }));
        return [{ plan, klasse, label: val('--label') || klasse, files, page: seite.replace(/^\//, ''), query: '', manual: true }];
    }
    const V = A.loadPlans();
    const all = A.findGroups(V);
    const only = val('--gruppe');
    if (only) {
        const key = A.groupKey(only);
        const hit = all.filter(g => A.groupKey(g.classes.join('_')) === key || g.classes.some(c => A.groupKey(c) === key)
            || `${g.plan}/${g.klasse}` === only);
        if (!hit.length) throw new Error(`keine Vortragsliste für ${only}`);
        return hit.map(withFiles);
    }
    return all.map(withFiles);
}

function withFiles(g) {
    return { ...g, files: g.classes.map(c => ({ file: path.join(A.LISTS, c.toLowerCase() + '.csv'), klasse: c })) };
}

// the pupils exactly as the check reads them (same parser, same class name), so both compute the same ids
function pupilsOf(g) {
    return g.files.flatMap(f => A.parseClassList(fs.readFileSync(f.file, 'utf8'), f.klasse));
}

// the label in front of a line: "Info BGY26-1 + BGY26-2" where two plans share the classes
function title(g, groups) {
    const twin = groups.filter(x => x.label === g.label).length > 1;
    const fach = g.def ? ({ Informatik: 'Info', Mathematik: 'Mathe' }[g.def.fach || 'Informatik'] || g.def.fach) : '';
    return (twin && fach ? fach + ' ' : '') + g.label;
}

function linkOf(g, key, base) {
    return `${base}/${g.page}${g.query || ''}#k=${key}`;
}

// ---------- main ----------

async function main() {
    const args = process.argv.slice(2);
    const has = k => args.includes(k);
    const val = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
    const stateFile = val('--state') ? path.resolve(val('--state')) : STATE_FILE;
    const base = has('--lokal') ? LOCAL : SITE;
    const doUpload = has('--hochladen');
    const groups = groupsFrom(args);
    if (doUpload && groups.length > 1 && !has('--alle') && !groups[0].manual && !val('--gruppe')) {
        throw new Error('Hochladen nur mit --gruppe X oder ausdrücklich --alle');
    }
    if (has('--neuer-schluessel') && !doUpload) throw new Error('--neuer-schluessel nur zusammen mit --hochladen');

    let rules = [];
    if (fs.existsSync(A.ALIAS_FILE)) rules = A.parseAliases(fs.readFileSync(A.ALIAS_FILE, 'utf8'));
    const st = loadState(stateFile);
    let online = null;
    try { online = await uploadedRows(); } catch (e) { console.log(`(Supabase nicht lesbar: ${e.message})`); }
    let docPub = null;

    for (const g of groups) {
        const id = `${g.plan}/${g.klasse}`;
        const head = `${title(g, groups)} (${id})`;
        const missing = g.files.filter(f => !fs.existsSync(f.file));
        if (missing.length) { console.log(`${head}: Klassenliste fehlt (${missing.map(f => path.basename(f.file)).join(', ')})`); continue; }
        const pupils = pupilsOf(g);
        const key = A.groupKey((g.classes || [g.klasse]).join('_'));
        let s = st.gruppen[id];
        if (doUpload && (!s || has('--neuer-schluessel'))) {
            s = { key: randomB64u(32), salt: (s && s.salt) || randomB64u(16), seit: new Date().toISOString().slice(0, 10) };
        }
        const salt = (s && s.salt) || randomB64u(16);
        const { names, skipped } = rosterFor(pupils, rules, key, salt);
        const row = online && online.get(`/svp/vortraege/${id}/namensliste`);
        const kidHere = s ? await kidOf(unb64u(s.key)) : null;
        const state = !row ? 'nicht hochgeladen' : !s ? 'hochgeladen, aber kein Schlüssel auf diesem Mac'
            : row.edits && row.edits.kid === kidHere ? `hochgeladen ${String(row.ts).slice(0, 10)}` : 'hochgeladen mit ANDEREM Schlüssel';
        console.log(`${head}: ${names.length} Namen` + (skipped ? ` (${skipped} ohne Vortrag laut Schreibweisen-Liste)` : '') + ` · ${state}`);
        if (has('--voll')) names.forEach(x => console.log(`    ${x.n}  #${x.id}`));

        if (doUpload) {
            if (!names.length) { console.log('    leer - nichts hochgeladen'); continue; }
            if (!docPub) docPub = await docPublicKey();
            const raw = unb64u(s.key);
            const blob = await encryptRoster(raw, g.plan, g.klasse, { v: 1, plan: g.plan, klasse: g.klasse, names: names.map(x => ({ id: x.id, n: x.n })) });
            const edits = { v: 1, kid: await kidOf(raw), blob, key_enc: await sealFor(docPub, s.key), ts: new Date().toISOString() };
            // the key goes to this Mac first: an upload without the key kept here would be a list nobody can open
            st.gruppen[id] = s;
            saveState(st, stateFile);
            const back = await upload(g.plan, g.klasse, edits);
            console.log(`    hochgeladen (${String(back.ts).slice(0, 19)}) · Klassen-Link: ${linkOf(g, s.key, base)}`);
        } else if (has('--link')) {
            console.log(s ? `    Klassen-Link: ${linkOf(g, s.key, base)}` : '    noch kein Schlüssel - erst --hochladen');
        }
    }
    if (!doUpload && !has('--link')) console.log('\nHochladen: --gruppe <Gruppe> --hochladen · Link noch einmal: --gruppe <Gruppe> --link');
}

if (require.main === module) {
    main().catch(e => { console.error(`Fehler: ${e.message}`); process.exitCode = 1; });
}

module.exports = { TOKEN_RE, base32, idFor, rosterFor, encryptRoster, sealFor, kidOf, loadState, saveState, STATE_FILE, b64u, unb64u };
