// Does every pupil have a talk slot - and only one? (Doc, 03.12.2026: nine FO pupils without a slot and eight
// signed up twice, found six weeks before the grade stop - "Da muessen wir in Zukunft deutlichst peinlicher
// darauf achten".) Compares, Lerngruppe by Lerngruppe, the names on the SVP talk pages (svp_vortrag_namen, read
// with the publishable key exactly as the talk page reads them) with the Untis class lists in klassenlisten/.
// Read-only: nothing is ever written, neither to Supabase nor anywhere else.
//
//   node tools/vortrag-abgleich.js [--gruppe FOS25-1] [--voll] [--line]
//
// Per group it reports
//   ohne Platz        pupils of the class list with no visible slot,
//   doppelt           pupils on two or more slots, with place and date ("P8 14.12. + P13 11.01."),
//   unbekannt im SVP  entries that fit nobody in the class list,
//   pruefen           entries it will not decide alone: a near spelling ("Conrad" ~ "Konrad"), a nickname
//                     ("Fred" ~ "Frederik"), two pupils that fit, a name on a card in the Fundus.
// A group of two classes (FOG25-2 + FOW25-2) is checked against both lists together.
//
// Spellings that differ between the SVP and Untis live in klassenlisten/vortrag-schreibweisen.txt - on this Mac
// only (klassenlisten/ is gitignored), never in the repo, because it holds names. One rule per line:
//   FOS25-1: Tessi = Theresa          SVP spelling = name as in the class list (first name, or first + last)
//   *: Conrad = Konrad                "*" = every group; a class name also covers a coupled group
//   BGY24: - Vorname Nachname         this pupil needs no slot (not in the course, left, ...)
// Lines starting with # are comments.
//
// Output shows "Vorname N." (the full surname only where two would look alike); --voll prints full names.
// --line prints one line for the 18:00 app "WebUntis holen" ("VORTRÄGE: ...", tools/webuntis-holen-app) and
// exits 1 when something is open. A failure says so in that line - silence would read as "all fine".

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const REPO = path.join(__dirname, '..');
const SVP = path.join(REPO, 'HTML', 'svp');
const LISTS = path.join(REPO, 'klassenlisten');
const ALIAS_FILE = path.join(LISTS, 'vortrag-schreibweisen.txt');

// ---------- names ----------

// lower case, umlauts as ae/oe/ue, accents and punctuation gone; hyphens and spaces split a name into tokens
function norm(s) {
    return String(s || '').normalize('NFC').toLowerCase()
        .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/\(.*?\)/g, ' ')
        .replace(/[^a-z0-9.\s-]/g, ' ')
        .replace(/\s+/g, ' ').trim();
}

// tokens of a name; "M." or a lone letter is an initial
function tokens(s) {
    return norm(s).split(/[\s-]+/).map(t => t.replace(/\.+$/, '')).filter(t => t && !/^\.+$/.test(t))
        .map(t => t.replace(/\./g, ''));
}

// the same with hyphenated parts kept together - "Anne-Marie" is also "annemarie"
function tokensJoined(s) {
    return norm(s).split(/\s+/).map(t => t.replace(/[.-]/g, '')).filter(Boolean);
}

// Koelner Phonetik (Postel 1969), so that "Conrad" and "Konrad" sound alike
function cologne(word) {
    const w = String(word || '').toLowerCase().replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u')
        .replace(/[^a-z]/g, '');
    const out = [];
    for (let i = 0; i < w.length; i++) {
        const c = w[i], prev = w[i - 1] || '', next = w[i + 1] || '';
        let code = '';
        if ('aeijouy'.includes(c)) code = '0';
        else if (c === 'h') code = '';
        else if (c === 'b') code = '1';
        else if (c === 'p') code = next === 'h' ? '3' : '1';
        else if (c === 'd' || c === 't') code = 'csz'.includes(next) && next ? '8' : '2';
        else if ('fvw'.includes(c)) code = '3';
        else if ('gkq'.includes(c)) code = '4';
        else if (c === 'c') {
            if (i === 0) code = 'ahkloqrux'.includes(next) && next ? '4' : '8';
            else code = 'ahkoqux'.includes(next) && next && !'sz'.includes(prev) ? '4' : '8';
        } else if (c === 'x') code = 'ckq'.includes(prev) && prev ? '8' : '48';
        else if (c === 'l') code = '5';
        else if (c === 'm' || c === 'n') code = '6';
        else if (c === 'r') code = '7';
        else if (c === 's' || c === 'z') code = '8';
        out.push(code);
    }
    let s = '';
    for (const code of out.join('').split('')) if (s[s.length - 1] !== code) s += code;
    return s.length ? s[0] + s.slice(1).replace(/0/g, '') : '';
}

function lev(a, b) {
    const d = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
        let prev = d[0];
        d[0] = i;
        for (let j = 1; j <= b.length; j++) {
            const tmp = d[j];
            d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
            prev = tmp;
        }
    }
    return d[b.length];
}

// how well one SVP word fits one token of a pupil: 2 = the same, 1 = near (nickname, typo, sound), 0 = no
function fit(w, t) {
    if (w === t) return 2;
    if (w.length >= 3 && t.startsWith(w)) return 1;            // "Fred" - "Frederik"
    if (t.length >= 3 && w.startsWith(t)) return 1;
    if (w.length >= 4 && t.length >= 4 && lev(w, t) <= (Math.min(w.length, t.length) >= 7 ? 2 : 1)) return 1;
    if (w.length >= 3 && t.length >= 3 && cologne(w) === cologne(t)) return 1;
    return 0;
}

// Can this entry (its tokens) be this pupil? Every word needs a token of its own, every initial the first letter
// of one. Returns 2 (sure), 1 (near) or 0. Initials only ("A. M.") never count - too thin to tell anybody apart.
function fitPupil(entry, pupil) {
    const words = entry.filter(t => t.length > 1);
    const inits = entry.filter(t => t.length === 1);
    if (!words.length) return 0;
    // each pool entry names the tokens it stands for; a compound ("annemarie") covers all its parts, so a part
    // used by one word is not used again through the compound (and the other way round)
    const pool = pupil.tok.map((t, i) => ({ t, last: i >= pupil.nVor, parts: [i] }))
        .concat((pupil.compounds || []).map(c => ({ t: c.t, last: c.last, parts: c.parts, compound: true })));
    const used = new Set();
    const free = p => p.parts.every(i => !used.has(i));
    let level = 2;
    for (const w of words) {
        let best = null, bestFit = 0;
        for (const p of pool) {
            if (!free(p)) continue;
            const f = fit(w, p.t);
            if (f > bestFit) { bestFit = f; best = p; }
        }
        if (!bestFit) return 0;
        best.parts.forEach(i => used.add(i));
        level = Math.min(level, bestFit);
    }
    for (const c of inits) {
        // a surname letter first ("Theresa K."), else any free single token
        const hit = pool.filter(p => !p.compound && free(p) && p.t[0] === c).sort((x, y) => y.last - x.last)[0];
        if (!hit) return 0;
        hit.parts.forEach(i => used.add(i));
    }
    return level;
}

// ---------- class lists and spellings ----------

// klassenlisten/<klasse>.csv: "Klasse;Nachname;Vorname", UTF-8 with BOM
function parseClassList(text, klasse) {
    const rows = String(text).replace(/^\uFEFF/, '').split(/\r?\n/).map(l => l.split(';').map(x => x.trim().replace(/^"|"$/g, '')));
    const head = rows.shift() || [];
    const iN = head.findIndex(h => /^nachname$/i.test(h)), iV = head.findIndex(h => /^vorname$/i.test(h));
    const iK = head.findIndex(h => /^klasse$/i.test(h));
    return rows.filter(r => r.length > Math.max(iN, iV) && (r[iN] || r[iV])).map(r => makePupil(r[iV], r[iN], (iK >= 0 && r[iK]) || klasse));
}

function makePupil(vor, nach, klasse) {
    const tv = tokens(vor), tn = tokens(nach);
    // "Kuno-Emil" also as one word, for an entry typed "KunoEmil" - or "Anne-Marie" typed for "Annemarie"
    const compounds = [[tv, false, 0], [tn, true, tv.length]].filter(([t]) => t.length > 1)
        .map(([t, last, from]) => ({ t: t.join(''), last, parts: t.map((_, i) => from + i) }));
    return { vor: String(vor || '').trim(), nach: String(nach || '').trim(), klasse, tok: tv.concat(tn), nVor: tv.length, compounds };
}

const groupKey = s => String(s).split(/[\s/+_,]+/).map(x => x.trim().toUpperCase()).filter(Boolean).sort().join('_');

// klassenlisten/vortrag-schreibweisen.txt, see the head of this file
function parseAliases(text) {
    const out = [];
    String(text || '').split(/\r?\n/).forEach((raw, n) => {
        const line = raw.replace(/\s+#.*$/, '').trim();
        if (!line || line.startsWith('#')) return;
        const m = /^([^:]+):\s*(.+)$/.exec(line);
        if (!m) { out.push({ bad: `Zeile ${n + 1}: kein „Gruppe:“` }); return; }
        const scope = m[1].trim() === '*' ? '*' : groupKey(m[1]);
        const rest = m[2].trim();
        if (rest.startsWith('-')) { out.push({ scope, skip: tokens(rest.slice(1)) }); return; }
        const eq = rest.split('=');
        if (eq.length !== 2 || !eq[0].trim() || !eq[1].trim()) { out.push({ bad: `Zeile ${n + 1}: „SVP = Klassenliste“ erwartet` }); return; }
        out.push({ scope, from: tokens(eq[0]), to: tokens(eq[1]) });
    });
    return out;
}

// does a rule's scope cover this group? "*", the group itself, or one/all of its classes
function inScope(scope, key) {
    if (scope === '*') return true;
    const have = key.split('_');
    return scope.split('_').every(k => have.includes(k));
}

// the entry with the group's spellings applied: the whole entry first, else word by word
function applyAliases(tok, rules) {
    const joined = tok.join(' ');
    const whole = rules.find(r => r.from && r.from.join(' ') === joined);
    if (whole) return { tok: whole.to.slice(), alias: true };
    let alias = false;
    const out = [];
    for (const t of tok) {
        const r = rules.find(x => x.from && x.from.length === 1 && x.from[0] === t);
        if (r) { out.push(...r.to); alias = true; } else out.push(t);
    }
    return { tok: out, alias };
}

// ---------- the comparison ----------

// One field may hold two names ("Theresa und Konrad"): each part counts on its own.
function splitField(name) {
    return String(name || '').split(/\s*(?:&|\+|\/|\bund\b|;)\s*/i).map(s => s.trim()).filter(Boolean);
}

/**
 * entries: [{ name, place, date, hidden }]  place = 1-based place on the page (null: no card), hidden = the card is
 *          in the Fundus or does not exist; date = 'YYYY-MM-DD' or ''
 * pupils:  [{ vor, nach, klasse, tok, nVor }] (makePupil / parseClassList)
 * rules:   parseAliases() output (filtered to the group or not - inScope is applied here)
 * key:     the group key, e.g. "FOG25-2_FOW25-2"
 */
// the pupils a "Gruppe: - Name" line takes out of this group (one sure hit per line, else none)
function skippedPupils(pupils, rules, key) {
    const skipped = new Set();
    for (const r of (rules || []).filter(r => !r.bad && r.skip && inScope(r.scope, key))) {
        const hits = pupils.filter(p => fitPupil(r.skip, p) === 2);
        if (hits.length === 1) skipped.add(hits[0]);
    }
    return skipped;
}

function matchGroup(entries, pupils, rules, key) {
    const mine = (rules || []).filter(r => !r.bad && inScope(r.scope, key));
    const skipped = skippedPupils(pupils, rules, key);
    const slots = new Map(pupils.map(p => [p, []]));
    const unbekannt = [], pruefen = [], open = [];
    for (const e of entries) {
        // picked from the class list on the page (svp-namensliste.js): the pupil is known, no guessing
        if (e.pupil && slots.has(e.pupil)) { slots.get(e.pupil).push({ ...e, sure: true }); continue; }
        for (const part of splitField(e.name)) {
            // the name as typed, split at hyphens and kept together - the better fit counts
            const a = applyAliases(tokens(part), mine);
            const variants = a.alias ? [a.tok] : [a.tok, tokensJoined(part)];
            const scored = pupils.map(p => ({ p, f: Math.max(...variants.map(v => fitPupil(v, p))) })).filter(x => x.f > 0);
            const sure = scored.filter(x => x.f === 2);
            const near = scored.filter(x => x.f === 1);
            const at = { ...e, name: part };
            if (sure.length === 1) {
                slots.get(sure[0].p).push({ ...at, sure: true, alias: a.alias });
            } else if (sure.length > 1) {
                open.push({ at, who: sure.map(x => x.p) });
            } else if (near.length === 1) {
                slots.get(near[0].p).push({ ...at, sure: false });
                pruefen.push({ entry: at, why: 'ähnlich', who: [near[0].p] });
            } else if (near.length > 1) {
                open.push({ at, who: near.map(x => x.p) });
            } else {
                unbekannt.push(at);
            }
        }
    }
    // Two pupils fit (a bare first name that two pupils share). Always reported as "pruefen", never decided
    // silently - but counted where it most likely belongs:
    //  1. team: the entry's card-mates stand together with ONE of the candidates on another card - the same team
    //     signed up twice;
    //  2. else the only candidate without any slot.
    const mates = idx => new Set([...slots].filter(([, l]) => l.some(s => s.sure && s.idx === idx)).map(([p]) => p));
    for (const { at, who } of open) {
        const here = mates(at.idx);
        const team = here.size ? who.filter(p => slots.get(p).some(s => s.idx !== at.idx
            && [...mates(s.idx)].some(m => m !== p && here.has(m)))) : [];
        const free = who.filter(p => !slots.get(p).length);
        const likely = team.length === 1 ? team[0] : free.length === 1 ? free[0] : null;
        if (likely) slots.get(likely).push({ ...at, sure: false });
        pruefen.push({ entry: at, why: 'mehrdeutig', who, likely, team: team.length === 1 });
    }
    const ohne = [], doppelt = [];
    for (const [p, list] of slots) {
        const seen = list.filter(s => !s.hidden);
        if (list.some(s => s.hidden)) {
            for (const s of list.filter(x => x.hidden)) pruefen.push({ entry: s, why: 'ausgeblendet', who: [p] });
        }
        if (!seen.length && !skipped.has(p)) ohne.push(p);
        if (list.length > 1) doppelt.push({ p, at: list.slice().sort((x, y) => (x.place || 1e9) - (y.place || 1e9)) });
    }
    return { ohne, doppelt, unbekannt, pruefen, skipped: [...skipped], pupils: pupils.length };
}

// ---------- reading the SVP ----------

// the PLANS of vortraege.js in its data mode - built-in topics and dates, one source with the page
function loadPlans() {
    const win = { console };
    win.window = win;
    win.document = { currentScript: { dataset: { mode: 'data' } } };
    vm.createContext(win);
    vm.runInContext(fs.readFileSync(path.join(SVP, 'informatik', 'vortraege.js'), 'utf8'), win, { filename: 'vortraege.js' });
    if (!win.SVP_VORTRAEGE) throw new Error('vortraege.js lieferte keine PLANS');
    return win.SVP_VORTRAEGE;
}

const slug = s => String(s).replace(/[^A-Za-z0-9-]+/g, '_');

// Every Lerngruppe a talk page shows: the pages' own script tags decide (data-plan, data-klasse, data-groups),
// the groups of a plan with Lerngruppen come from svp-map.json - the way vortraege.js finds them.
function findGroups(V) {
    const map = JSON.parse(fs.readFileSync(path.join(SVP, 'svp-map.json'), 'utf8'));
    const out = new Map();
    const pages = [];
    const walk = dir => {
        for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
            const p = path.join(dir, f.name);
            if (f.isDirectory()) walk(p);
            else if (/-vortraege\.html$/.test(f.name)) pages.push(p);
        }
    };
    walk(SVP);
    const tags = pages.sort().map(file => {
        const tag = (fs.readFileSync(file, 'utf8').match(/<script[^>]*vortraege\.js[^>]*>/) || [])[0] || '';
        const attr = n => (tag.match(new RegExp(`data-${n}="([^"]*)"`)) || [])[1];
        return { file, tag, attr, plan: attr('plan') || 'informatik9' };
    }).filter(t => t.tag);
    // a plan with Lerngruppen (data-groups) shows them on ONE page; an older letter page of the same plan
    // (fos12b-vortraege.html, data-klasse="b") is linked from nowhere and would only count the group twice
    const grouped = new Set(tags.filter(t => t.attr('groups')).map(t => t.plan));
    for (const { file, attr, plan } of tags) {
        const def = V.PLANS[plan];
        if (!def || (grouped.has(plan) && !attr('groups'))) continue;
        const add = (klasse, label) => {
            const id = plan + '/' + klasse;
            // page + query: where the group's list is shown (tools/vortrag-namensliste.js builds the class link from it)
            const page = path.relative(path.join(REPO, 'HTML'), file).split(path.sep).join('/');
            const query = attr('groups') ? '?g=' + encodeURIComponent(klasse) : '';
            if (!out.has(id)) out.set(id, { plan, klasse, label, classes: label.split(/\s*[+,]\s*/).filter(Boolean), def, page, query });
        };
        if (attr('groups')) {
            const planPage = '/' + path.relative(path.join(REPO, 'HTML'), path.join(path.dirname(file), attr('groups').replace(/\.untis\.json$/, '.html')));
            const entry = (map.pages || []).find(p => planPage.endsWith(p.page));
            for (const g of (entry && entry.groups) || []) add(slug(g), g.replace(/,/g, ' + '));
        } else {
            const k = attr('klasse') || 'a';
            const known = (def.klassen || []).find(x => x[0] === k);
            if (known) add(k, known[1]);
        }
    }
    return [...out.values()];
}

async function readSvp(groups, V, all) {
    const authSrc = fs.readFileSync(path.join(SVP, 'svp-auth.js'), 'utf8');
    const DB_URL = authSrc.match(/DB_URL\s*=\s*'([^']+)'/)[1];
    const DB_KEY = authSrc.match(/DB_KEY\s*=\s*'([^']+)'/)[1];   // publishable key, public by design
    const get = async q => {
        const res = await fetch(`${DB_URL}/rest/v1/${q}`, { headers: { apikey: DB_KEY, Authorization: 'Bearer ' + DB_KEY } });
        if (!res.ok) throw new Error(`${q.split('?')[0]}: HTTP ${res.status}`);
        return res.json();
    };
    const names = await get('svp_vortrag_namen?taken=is.true&select=plan,klasse,idx,slot,name&limit=5000');
    const edits = await get('svp_plan_edits?page=like.' + encodeURIComponent('/svp/vortraege/*') + '&select=page,edits');
    const ed = p => { const r = edits.find(x => x.page === p); return (r && r.edits) || null; };

    for (const g of groups) {
        const base = '/svp/vortraege/' + g.plan;
        const meta = ed(base + '/' + g.klasse) || {};
        const own = ed(base + '/' + g.klasse + '/themen'), shared = ed(base);
        const src = (own && Array.isArray(own.list) && own.list.length) ? own.list : (shared && shared.list);
        const seen = new Set();
        let cat = (Array.isArray(src) ? src : []).filter(e => {
            const id = +(e && e.id);
            if (!Number.isFinite(id) || id < 0 || seen.has(id)) return false;
            seen.add(id);
            return true;
        }).map(e => ({ id: +e.id, title: e.title || '' }));
        if (!cat.length) cat = (g.def.topics || []).map((t, i) => ({ id: i, title: t.title }));
        const fundus = new Set((Array.isArray(meta.fundus) ? meta.fundus : []).map(Number));
        const order = Array.isArray(meta.order) ? meta.order.map(Number) : null;
        const list = V.arrange(cat, order).filter(e => !fundus.has(e.id));
        const dates = meta.dates && typeof meta.dates === 'object' ? meta.dates : {};
        const builtIn = V.datesFor(g.def, g.klasse);
        const dateOf = pos => Object.prototype.hasOwnProperty.call(dates, pos) ? (dates[pos] || '') : (builtIn[pos] || '');
        g.entries = names.filter(r => r.plan === g.plan && r.klasse === g.klasse && String(r.name || '').trim())
            .sort((a, b) => a.idx - b.idx || a.slot - b.slot)
            .map(r => {
                const pos = list.findIndex(e => e.id === r.idx);
                return {
                    name: String(r.name).trim(), idx: r.idx,
                    place: pos >= 0 ? pos + 1 : null, date: pos >= 0 ? dateOf(pos) : '',
                    hidden: pos < 0, where: pos >= 0 ? '' : (cat.some(e => e.id === r.idx) ? 'Fundus' : 'keine Karte'),
                };
            });
        g.places = list.length;
    }
    // names under a plan/klasse no page shows (an old letter key, a page that moved)
    const live = new Set((all || groups).map(g => g.plan + '/' + g.klasse));
    const orphans = {};
    for (const r of names) {
        const k = r.plan + '/' + r.klasse;
        if (!live.has(k) && String(r.name || '').trim()) orphans[k] = (orphans[k] || 0) + 1;
    }
    return { orphans };
}

// A slot filled from the class list on the page holds "#" + an id, not a name (svp-namensliste.js). The salt in
// klassenlisten/vortrag-namensliste.json (this Mac only) turns the id back into the pupil; an id that fits nobody
// (the list changed, or no salt here) stays as it is and is reported as unknown.
function resolveIds(g, pupils) {
    if (!g.entries.some(e => /^#[a-z2-7]{10}$/.test(e.name))) return;
    const NL = require('./vortrag-namensliste.js');
    const s = NL.loadState().gruppen[g.plan + '/' + g.klasse];
    const byId = new Map(s && s.salt ? pupils.map(p => [NL.idFor(s.salt, p), p]) : []);
    for (const e of g.entries) {
        if (!/^#[a-z2-7]{10}$/.test(e.name)) continue;
        const p = byId.get(e.name.slice(1));
        if (p) { e.pupil = p; e.name = `${p.vor} ${p.nach}`; }
        else e.name = `${e.name} (Namensliste, ${s ? 'nicht in der Klassenliste' : 'kein Schlüssel auf diesem Mac'})`;
    }
}

// ---------- output ----------

function nameFmt(pupils, full) {
    const short = p => `${p.vor} ${p.nach ? p.nach[0] + '.' : ''}`.trim();
    const count = new Map();
    pupils.forEach(p => count.set(short(p), (count.get(short(p)) || 0) + 1));
    return p => (full || count.get(short(p)) > 1) ? `${p.vor} ${p.nach}`.trim() : short(p);
}

const dm = iso => { const m = /^\d{4}-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? `${m[2]}.${m[1]}.` : ''; };
const placeOf = e => e.place ? `P${e.place}${e.date ? ' ' + dm(e.date) : ''}` : (e.where || 'keine Karte');

// the findings of one group as text parts, shared by the detail view and the app line
function describe(res, nm) {
    return {
        ohne: res.ohne.map(nm),
        doppelt: res.doppelt.map(d => `${nm(d.p)} (${d.at.map(s => placeOf(s) + (s.sure ? '' : '?')).join(' + ')})`),
        unbekannt: res.unbekannt.map(e => `„${e.name}“ (${placeOf(e)})`),
        pruefen: res.pruefen.map(x => {
            const who = x.who.map(nm).join(' oder ');
            if (x.why === 'ausgeblendet') return `${who}: „${x.entry.name}“ steht auf einer ausgeblendeten Karte (${placeOf(x.entry)})`;
            const why = !x.likely ? '' : x.team ? ` – wohl ${nm(x.likely)}: dasselbe Team steht noch einmal auf einem anderen Platz`
                : ` – wohl ${nm(x.likely)}, sonst ohne Platz`;
            return `„${x.entry.name}“ (${placeOf(x.entry)}) ≈ ${who}?${why}`;
        }),
    };
}

function groupTitle(g, groups) {
    // two plans for the same classes (Info 11 and Mathe 11 of BGY26): the subject in front
    const twin = groups.filter(x => x.label === g.label).length > 1;
    const fach = { Informatik: 'Info', Mathematik: 'Mathe' }[g.def.fach || 'Informatik'] || g.def.fach;
    return twin ? `${fach} ${g.label}` : g.label;
}

async function check(args) {
    const line = args.includes('--line');
    const full = args.includes('--voll');
    const gi = args.indexOf('--gruppe');
    const only = gi >= 0 ? groupKey(args[gi + 1] || '') : '';

    const V = loadPlans();
    const all = findGroups(V);
    const groups = only ? all.filter(g => groupKey(g.classes.join('_')) === only || g.classes.some(c => groupKey(c) === only)) : all;
    if (only && !groups.length) throw new Error(`keine Vortragsliste für ${args[gi + 1]}`);
    const { orphans } = await readSvp(groups, V, all);

    let rules = [];
    if (fs.existsSync(ALIAS_FILE)) rules = parseAliases(fs.readFileSync(ALIAS_FILE, 'utf8'));
    const badRules = rules.filter(r => r.bad).map(r => r.bad);

    const results = [];
    for (const g of groups) {
        const missing = g.classes.filter(c => !fs.existsSync(path.join(LISTS, c.toLowerCase() + '.csv')));
        if (!g.entries.length && missing.length) { results.push({ g, skip: 'noch keine Einträge, keine Klassenliste' }); continue; }
        if (missing.length) { results.push({ g, skip: `Klassenliste fehlt: ${missing.map(c => c.toLowerCase() + '.csv').join(', ')}`, open: true }); continue; }
        const pupils = g.classes.flatMap(c => parseClassList(fs.readFileSync(path.join(LISTS, c.toLowerCase() + '.csv'), 'utf8'), c));
        resolveIds(g, pupils);
        const res = matchGroup(g.entries, pupils, rules, groupKey(g.classes.join('_')));
        const nm = nameFmt(pupils, full);
        const d = describe(res, nm);
        // a gap = somebody without a slot, twice, or an entry that fits nobody; "pruefen" alone is a question
        const gap = d.ohne.length + d.doppelt.length + d.unbekannt.length > 0;
        results.push({ g, res, d, nm, gap, open: gap || d.pruefen.length > 0 });
    }
    const counted = results.filter(r => !r.skip || r.open);
    const openOnes = results.filter(r => r.open);
    const gaps = results.filter(r => r.gap || (r.skip && r.open));
    const sum = k => results.reduce((n, r) => n + (r.d ? r.d[k].length : 0), 0);

    if (line) {
        const parts = openOnes.map(r => {
            if (r.skip) return `${groupTitle(r.g, groups)}: ${r.skip}`;
            const bits = [];
            if (r.d.ohne.length) bits.push(`${r.d.ohne.length} ohne Platz (${r.d.ohne.join(', ')})`);
            if (r.d.doppelt.length) bits.push(`${r.d.doppelt.length} doppelt (${r.res.doppelt.map(x => r.nm(x.p)).join(', ')})`);
            if (r.d.unbekannt.length) bits.push(`${r.d.unbekannt.length} unbekannt`);
            if (r.d.pruefen.length) bits.push(`${r.d.pruefen.length} prüfen`);
            return `${groupTitle(r.g, groups)}: ${bits.join(', ')}`;
        });
        if (badRules.length) parts.push(`Schreibweisen-Liste: ${badRules.length} unlesbare Zeile(n)`);
        const totals = [sum('ohne') && `${sum('ohne')} ohne Platz`, sum('doppelt') && `${sum('doppelt')} doppelt`].filter(Boolean).join(', ');
        const head = gaps.length
            ? `VORTRÄGE: ${gaps.length} von ${counted.length} Gruppen mit Lücken` + (totals ? ` (${totals})` : '')
            : openOnes.length ? `VORTRÄGE: keine Lücke, ${sum('pruefen')} ${sum('pruefen') === 1 ? 'Eintrag' : 'Einträge'} prüfen`
                : `VORTRÄGE: alle ${counted.length} Gruppen vollständig`;
        console.log([head, ...parts].join(' · '));
        if (openOnes.length || badRules.length) process.exitCode = 1;
        return;
    }

    const stamp = new Date().toLocaleString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    console.log(`Vortrags-Abgleich · ${stamp} · SVP live (Supabase) · Klassenlisten ${path.relative(REPO, LISTS)}/`
        + ` · Schreibweisen: ${fs.existsSync(ALIAS_FILE) ? rules.filter(r => !r.bad).length + ' Regeln' : 'keine Datei'}`);
    for (const r of results) {
        const t = groupTitle(r.g, groups);
        if (r.skip) { console.log(`\n${t}: nicht geprüft – ${r.skip}`); continue; }
        const taken = new Set(r.g.entries.filter(e => e.place).map(e => e.place)).size;
        console.log(`\n${t} · ${r.res.pupils} SuS laut Klassenliste · ${r.g.entries.length} Einträge auf ${taken} von ${r.g.places} Plätzen`
            + (r.res.skipped.length ? ` · ${r.res.skipped.length} ohne Vortrag (Liste)` : ''));
        if (!r.open) { console.log('  vollständig: jede/r genau ein Platz'); continue; }
        if (r.d.ohne.length) console.log(`  ohne Platz (${r.d.ohne.length}): ${r.d.ohne.join(', ')}`);
        if (r.d.doppelt.length) console.log(`  doppelt (${r.d.doppelt.length}): ${r.d.doppelt.join('; ')}`);
        if (r.d.unbekannt.length) console.log(`  unbekannt im SVP (${r.d.unbekannt.length}): ${r.d.unbekannt.join(', ')}`);
        if (r.d.pruefen.length) console.log(`  prüfen (${r.d.pruefen.length}): ${r.d.pruefen.join('; ')}`);
    }
    const orph = Object.entries(orphans);
    if (orph.length) console.log(`\nVerwaist (keine Seite zeigt sie): ${orph.map(([k, n]) => `${k} ${n} ${n === 1 ? 'Name' : 'Namen'}`).join(', ')}`);
    if (badRules.length) console.log(`\nSchreibweisen-Liste ${path.relative(REPO, ALIAS_FILE)}: ${badRules.join('; ')}`);
    console.log(gaps.length ? `\n${gaps.length} von ${counted.length} Gruppen mit Lücken (${sum('ohne')} ohne Platz, ${sum('doppelt')} doppelt, ${sum('unbekannt')} unbekannt, ${sum('pruefen')} prüfen).`
        : openOnes.length ? `\nKeine Lücke, ${sum('pruefen')} prüfen.` : `\nAlle Gruppen vollständig.`);
    if (openOnes.length) process.exitCode = 1;
}

async function main() {
    const args = process.argv.slice(2);
    try {
        await check(args);
    } catch (e) {
        console.log(args.includes('--line') ? `VORTRÄGE: Abgleich FEHLGESCHLAGEN (${e.message})` : `Fehler: ${e.message}`);
        process.exitCode = 3;
    }
}

if (require.main === module) main();

module.exports = { norm, tokens, cologne, fitPupil, makePupil, parseClassList, parseAliases, matchGroup, groupKey, describe, nameFmt,
    skippedPupils, inScope, loadPlans, findGroups, resolveIds, LISTS, ALIAS_FILE };
