// Stoffverteilungsplan renderer, part "talks": the "Vortrag: Nr · Titel" line of a week.
// Loaded by svp-plan.js, run by svp-plan-run.js - how the parts talk to each other: see svp-plan.js.
window.svpPlanParts.push(function (P) {
    // functions the other parts call
    Object.assign(P, {
        paintTalk, loadTalks, placeTalks
    });

    /* Doc, 18.09.2026: "Vortrag: ..." - the head of a week's sub-row names the
       talk given that week, "Vortrag: 1 · Big Data im Alltag", per Lerngruppe when
       9a and 9b differ. Built-in dates and topics come from
       svp/informatik/vortraege.js in its data mode (one source for both pages);
       Doc's topic list, order, fundus and dates from svp_plan_edits, read the way
       the talk page reads them. A talk belongs to the week with its ISO calendar
       week - the KW column. Only on plans with a Vortraege page. */
    function paintTalk(ref) {
        const head = ref.subHeadL;
        if (!head) return;
        const old = head.querySelector('.sub-talk');
        if (old) old.remove();
        const box = document.createElement('span');
        box.className = 'sub-talk';
        /* Doc, 02.10.2026: the ticker for a week with more than one talk (built for FOS 12, 18.09.2026) is gone - "das
           ist zu aufgeregt. Bitte rausnehmen". The line stands still; what does not fit ends in "…", the title holds
           all of it.
           Doc, 09.12.2026 ("zu den Vorträgen (jeder) ein kleines Icon machen mit der Bewertungsmatrix dahinter"):
           every talk is a segment of its own - the grading-sheet icon, then its text. The TEXT of each segment ends
           in "…" (svp-material.css .talk-seg), never the line as a whole, so the icon of a third talk is not cut
           off behind the first one's long title. */
        const all = [];
        ref.talk.forEach(function (part) {
            const b = document.createElement('b');
            b.textContent = part[0];
            box.appendChild(b);
            all.push(part[0]);
            part[1].forEach(function (e, n) {
                const seg = document.createElement('span');
                seg.className = 'talk-seg';
                (e.same || [e]).forEach(function (v) { seg.appendChild(matrixBtn(v, !!e.same)); });
                const txt = document.createElement('span');
                txt.className = 'talk-txt';
                txt.textContent = label(e);
                seg.appendChild(txt);
                box.appendChild(seg);
                all.push((n ? '· ' : '') + txt.textContent);
            });
        });
        box.title = all.join(' ');
        head.classList.add('has-talk');
        head.appendChild(box);
    }

    /* The grading sheet of one talk (bewertungsmatrix.html), the way the Vortraege page opens it (vortraege.js
       openMatrix): ?v=<plan>-<Lerngruppe>-<topic id + 1>-<role>, topic and names through localStorage and never
       in the URL (pupils' names do not belong in a server log). Which sheet: Doc, logged in, gets his Coach sheet -
       only he can save it; everybody else the Team sheet, the one the audience fills in (on the Vortraege page
       both stand open to everybody). Decided at the click, the session may come in after the line is painted. */
    function matrixRole() {
        const a = window.svpAuth;
        return a && a.hasSession && a.hasSession() ? ['coach', 'Coach'] : ['publikum', 'Team'];
    }
    function matrixBtn(e, withGroup) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'talk-bm';
        const what = 'Bewertungsmatrix · Vortrag ' + (e.pos + 1) + (withGroup && e.group ? ' · ' + e.group : '');
        const name = function () { return what + ' (' + matrixRole()[1] + ')'; };
        const named = function () { b.title = name(); b.setAttribute('aria-label', b.title); };
        named();
        /* a small table: head row and three columns - the grading matrix */
        b.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">' +
            '<rect x="1.5" y="2" width="13" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
            '<path d="M1.5 5.8h13M1.5 9.9h13M6 2v12M10.2 2v12" stroke="currentColor" stroke-width="1.2"/>' +
            '<rect x="1.5" y="2" width="13" height="3.8" rx="1.5" fill="currentColor" opacity=".35"/></svg>';
        b.addEventListener('mouseenter', named);
        b.addEventListener('focus', named);
        b.addEventListener('click', function (ev) {
            ev.stopPropagation();
            openMatrix(e);
        });
        return b;
    }
    function openMatrix(e) {
        const r = matrixRole();
        const v = e.plan + '-' + e.klasse + '-' + (e.id + 1) + '-' + r[0];
        try {
            localStorage.setItem('svp-bm-handoff', JSON.stringify({
                v: v,
                topic: e.title || '',
                names: namesOf(e).join(', '),
                label: 'Vortrag ' + (e.pos + 1) + ' · ' + (e.group || e.klasse) + ' · ' + r[1],
                plan: e.plan, klasse: e.klasse, idx: e.id,
                ts: Date.now()
            }));
        } catch (err) { /* private mode: the sheet opens with the talk, only topic and names stay empty */ }
        const me = document.querySelector('script[src*="svp-plan.js"]');
        const url = new URL('bewertungsmatrix.html', me ? me.src : location.href).href + '?v=' + encodeURIComponent(v);
        /* own tab, so the plan stays open next to the sheet; a blocked popup goes there in this tab */
        const win = window.open(url, '_blank');
        if (!win) location.href = url;
    }
    /* Which row shows which talk. Doc, 26.10.2026 (?g=FOG25-1: the talks of 26.10. stood in the row of 09.11.): in
       the group view of a termin plan a row is the group's appointment, not its plan week - the date column shows
       that day (svp-plan-untis.js, r.terminYmd), and the talk line follows it. Two talks a day, one per double
       lesson (Doc, 15.09.2026): the first half of the day's talks goes to the row of the 1st DS, the rest to the
       2nd. Until the appointments are there (they load later, and only for Doc) the plan week decides, as it
       does everywhere else. Run again once the dates are painted. */
    let talkData = null;
    /* Doc, 12.11.2026 (inf12, Stunde 17-18: "schreib da auch die Kids hin"): behind each talk the names of its
       speakers, the way they signed up on the Vortraege page - for everybody, logged in or not (Doc, 16.11.2026:
       "die sollen die Kinder auch sehen"; table svp_vortrag_namen, plain column `name`). A talk nobody signed up
       for shows no name. "klasse|id" -> ["Name", ...] in slot order. */
    let talkNames = {};
    function namesOf(e) {
        const seen = [];
        e.ks.forEach(function (k) {
            (talkNames[k + '|' + e.id] || []).forEach(function (n) { if (seen.indexOf(n) < 0) seen.push(n); });
        });
        return seen;
    }
    function label(e) {
        const n = namesOf(e);
        return e.text + (n.length ? ' (' + n.join(', ') + ')' : '');
    }
    function clearTalk(ref) {
        delete ref.talk;
        const head = ref.subHeadL;
        if (!head) return;
        const old = head.querySelector('.sub-talk');
        if (old) old.remove();
        head.classList.remove('has-talk');
    }
    function placeTalks() {
        if (!talkData) return;
        const byDate = !!P.GROUP && P.rendered.some(function (r) { return r.terminYmd; });
        P.rendered.forEach(function (ref) {
            let talk = null;
            if (byDate) {
                const list = ref.terminYmd && talkData.byDay[ref.terminYmd];
                if (list && list.length) {
                    const cut = Math.ceil(list.length / 2);
                    const mine = svpTermine.slot(P.planRows, ref.i).half ? list.slice(cut) : list.slice(0, cut);
                    if (mine.length) talk = [['Vortrag', mine]];
                }
            } else {
                const g = ref.kw != null && talkData.byKw[+ref.kw];
                if (g) {
                    const labels = Object.keys(g);
                    const texts = labels.map(function (l) { return g[l].map(label).join(' · '); });
                    /* the same talk in every Lerngruppe: one line without the group. Every one of them must have it -
                       a week with a talk in 9a alone read as both groups' talk (Doc, 02.10.2026, after 9b moved to
                       KW 46: "Big Data und Empfehlungsalgorithmen sind noch da oben"). Each group still grades on
                       its own sheet: such a talk carries one matrix icon per group (`same`, see paintTalk). */
                    const one = labels.length === talkData.nKlassen && texts.every(function (t) { return t === texts[0]; });
                    talk = one
                        ? [['Vortrag', labels.length < 2 ? g[labels[0]] : g[labels[0]].map(function (e, j) {
                            return Object.assign({}, e, {
                                same: labels.map(function (l) { return g[l][j]; }).filter(Boolean)
                            });
                        })]]
                        : labels.map(function (l, n) { return [(n ? '' : 'Vortrag ') + l, g[l]]; });
                }
            }
            if (!talk) { if (ref.talk) clearTalk(ref); return; }
            if (!ref.ensureSubRow) return;
            ref.talk = talk;
            ref.ensureSubRow();
            paintTalk(ref);
        });
    }
    function loadTalks() {
        /* the talk data lives next to the informatics plans and covers only them -
           other plans do not load it (the group view ?g= has no Vortraege button
           to go by, so the folder decides) */
        if (!/\/svp\/informatik\//.test(location.pathname) || !window.svpAuth) return;
        const me = document.querySelector('script[src*="svp-plan.js"]');
        if (!me) return;
        const s = document.createElement('script');
        s.dataset.mode = 'data';
        s.src = new URL('informatik/vortraege.js', me.src).href;
        s.onload = function () { showTalks().catch(function (e) { console.warn('svp talks:', e); }); };
        document.head.appendChild(s);
    }
    async function showTalks() {
        const V = window.SVP_VORTRAEGE;
        if (!V) return;
        const file = location.pathname.replace(/^.*\//, '');
        const key = Object.keys(V.PLANS).find(function (k) { return V.PLANS[k].page === file; });
        if (!key) return;
        const def = V.PLANS[key];
        /* per-group dates (FOS 12): the groups are the keys of that object, and a
           group's order is filed under its key; ?g= shows only that group */
        const perGroup = def.dates && !Array.isArray(def.dates);
        const alle = perGroup
            ? Object.keys(def.dates).map(function (g) { return [g, g.replace(/_/g, ' + ')]; })
            : (def.klassen || [['a', '']]);
        /* ?g= shows one Lerngruppe: its talks alone - by the group key (FOS 12) or by the class name (informatik9:
           "9b"; Doc, 02.10.2026: "Warum steht jetzt bei der 9b die Vorträge der 9a auch drin?"). A plan whose one list
           serves all its classes (inf11) matches no name and keeps it. */
        const passend = P.GROUP ? alle.filter(function (k) { return P.groupKey(perGroup ? k[0] : k[1]) === P.GROUP_KEY; }) : alle;
        const klassen = passend.length || perGroup ? passend : alle;
        const base = '/svp/vortraege/' + key;
        const metaPages = klassen.map(function (k) { return base + '/' + k[0]; }).concat(
            klassen.filter(function (k) { return k[1]; }).map(function (k) { return base + '/' + String(k[1]).replace(/[^A-Za-z0-9-]+/g, '_'); }));
        /* since 23.09.2026 every Lerngruppe has a topic list of its own (META_PAGE +
           '/themen', see vortraege.js); the plan-wide row is only the template a
           group without one still shows */
        const pages = [base].concat(metaPages, metaPages.map(function (p) { return p + '/themen'; }));
        const res = await fetch(svpAuth.DB_URL + '/rest/v1/svp_plan_edits?page=in.' +
            encodeURIComponent('(' + pages.map(function (p) { return '"' + p + '"'; }).join(',') + ')') +
            '&select=page,edits', { headers: { apikey: svpAuth.DB_KEY, Authorization: 'Bearer ' + svpAuth.DB_KEY } });
        const rows = res.ok ? await res.json() : [];
        const row = function (p) { return rows.find(function (x) { return x.page === p; }); };
        const edits = function (p) { const r = row(p); return (r && r.edits) || {}; };
        /* a plan with Lerngruppen (inf12: ?g=BGY25) files its order under the group
           name, slugged like vortraege.js does - the letter otherwise */
        const slug = function (t) { return String(t).replace(/[^A-Za-z0-9-]+/g, '_'); };
        const metaPage = function (k) {
            const byGroup = base + '/' + slug(k[1]);
            return !row(base + '/' + k[0]) && k[1] && row(byGroup) ? byGroup : base + '/' + k[0];
        };
        /* the topics of one Lerngruppe: its own list, else the plan-wide template,
           else the built-in ones */
        const catOf = function (k) {
            const own = edits(metaPage(k) + '/themen').list;
            const src = Array.isArray(own) && own.length ? own : edits(base).list;
            const seen = new Set();
            const cat = [];
            (Array.isArray(src) ? src : []).forEach(function (e) {
                const id = +(e && e.id);
                if (!Number.isFinite(id) || id < 0 || seen.has(id)) return;
                seen.add(id);
                cat.push({ id: id, title: typeof e.title === 'string' ? e.title : '' });
            });
            return cat.length ? cat : (def.topics || []).map(function (t, i) { return { id: i, title: t.title }; });
        };
        /* kw -> Lerngruppe label -> ["1 · Titel", ...] */
        const byKw = {};
        /* the same by day, "20261026" -> ["1 · Titel", ...] in place order (see placeTalks) */
        const byDay = {};
        /* dieselben Vortraege noch einmal flach, mit Datum: daraus macht
           svp-plan-news.js die naechsten Termine fuer das Neuigkeiten-Band
           (Doc, 20.09.2026: "welche Vortraege wann sind") */
        const termine = [];
        /* Gruppe -> die Themen-Ids, die sie zu vergeben hat (siehe markTalksDone) */
        const themen = {};
        /* Gruppe -> unter welchem Schluessel ihre Namen in svp_vortrag_namen
           stehen: der Buchstabe, oder bei Plaenen mit Lerngruppen der Gruppenname
           aus ?g= (inf12: "BGY25") - so, wie vortraege.js ihn speichert */
        const dbKlasse = {};
        klassen.forEach(function (k) {
            const m = edits(metaPage(k));
            const fundus = new Set((Array.isArray(m.fundus) ? m.fundus : []).map(Number));
            const order = Array.isArray(m.order) ? m.order.map(Number) : null;
            const list = V.arrange(catOf(k), order).filter(function (e) { return !fundus.has(e.id); });
            themen[k[0]] = list.map(function (e) { return e.id; });
            dbKlasse[k[0]] = [k[0]].concat(k[1] ? [slug(k[1])] : []);
            const own = V.datesFor(def, k[0]);
            const md = m.dates && typeof m.dates === 'object' ? m.dates : {};
            /* the Lerngruppe as the Vortraege page keys it (vortraege.js KLASSE: "a", "BGY25", "FOS25-2") - the
               group its order is filed under; the grading sheets carry the same string (see openMatrix) */
            const kl = metaPage(k).slice(base.length + 1);
            list.forEach(function (e, pos) {
                const iso = Object.prototype.hasOwnProperty.call(md, pos) ? md[pos] : own[pos];
                if (!iso) return;
                const w = P.isoWeek(new Date(iso + 'T12:00:00'));   /* the one markCurrentWeek uses */
                const g = (byKw[w] = byKw[w] || {});
                /* the talk, and where its speakers' names stand (klasse keys and topic id, see loadTalkNames) */
                const entry = { text: (pos + 1) + ' · ' + e.title, ks: dbKlasse[k[0]], id: e.id,
                    /* what the grading sheet needs (openMatrix) */
                    plan: key, klasse: kl, pos: pos, title: e.title, group: k[1] || kl };
                (g[k[1]] = g[k[1]] || []).push(entry);
                const day = String(iso).replace(/-/g, '');
                (byDay[day] = byDay[day] || []).push(entry);
                termine.push({ iso: iso, label: k[1] || '', text: (pos + 1) + ' · ' + e.title });
            });
        });
        talkData = { byKw: byKw, byDay: byDay, nKlassen: klassen.length };
        placeTalks();
        loadTalkNames(key).catch(function (e) { console.warn('svp talk names:', e); });
        if (P.newsTalks) P.newsTalks(termine);
        markTalksDone(key, themen, dbKlasse).catch(function (e) { console.warn('svp talks done:', e); });
    }

    /* The speakers' names (see talkNames): the plain column, read anonymously - one query for the whole plan;
       placeTalks then paints them in. An entry from before 16.11.2026 may still exist only sealed (its plain text
       is published by Doc's unlocked talk page, vortraege.js backfillNames), and before the migration
       20261116_vortrag_namen_klartext.sql there is no plain column at all: for those, as before, Doc's session
       with his key unlocked opens the sealed copy (openSealed). */
    async function loadTalkNames(plan) {
        const a = window.svpAuth;
        if (!a) return;
        const bySlot = {};                        /* "klasse|idx|slot" -> { r, n } */
        let rows = null;
        try {
            const res = await fetch(a.DB_URL + '/rest/v1/svp_vortrag_namen?plan=eq.' + encodeURIComponent(plan) +
                '&taken=is.true&select=klasse,idx,slot,name',
                { headers: { apikey: a.DB_KEY, Authorization: 'Bearer ' + a.DB_KEY } });
            if (res.ok) rows = await res.json();
        } catch (e) { rows = null; }
        (rows || []).forEach(function (r) {
            const n = String(r.name || '').trim();
            if (n) bySlot[r.klasse + '|' + r.idx + '|' + r.slot] = { r: r, n: n };
        });
        try { await resolveRefs(plan, bySlot); } catch (e) { console.warn('svp talk names (Namensliste):', e); }
        /* "klasse|id" -> names in slot order, then paint */
        const show = function () {
            const all = Object.keys(bySlot).map(function (k) { return bySlot[k]; });
            all.sort(function (x, y) { return x.r.idx - y.r.idx || x.r.slot - y.r.slot; });
            const out = {};
            all.forEach(function (x) { (out[x.r.klasse + '|' + x.r.idx] = out[x.r.klasse + '|' + x.r.idx] || []).push(x.n); });
            talkNames = out;
            placeTalks();
        };
        show();
        const missing = !rows || rows.some(function (r) { return !String(r.name || '').trim(); });
        if (missing && await openSealed(plan, bySlot)) show();
    }
    /* A name picked from the class list is stored as "#id", not as text (svp-namensliste.js, Doc 03.12.2026). The
       name shows only where this browser can open that Lerngruppe's list - the class link was opened here, or Doc
       is unlocked; anywhere else the entry is left out rather than shown as a code. Changes bySlot in place. */
    async function resolveRefs(plan, bySlot) {
        const keys = Object.keys(bySlot).filter(function (k) { return /^#[a-z2-7]{10}$/.test(bySlot[k].n); });
        if (!keys.length) return;
        const me = document.querySelector('script[src*="svp-plan.js"]');
        const need = function (file) {
            return new Promise(function (ok) {
                if (!me) { ok(); return; }
                const s = document.createElement('script');
                s.src = new URL(file, me.src).href;
                s.onload = ok;
                s.onerror = ok;
                document.head.appendChild(s);
            });
        };
        if (!window.svpNamensliste) await need('svp-namensliste.js');
        /* Doc, logged in: his unlocked key opens every list - svp-crypto.js is not on the plan pages by itself */
        const a = window.svpAuth;
        if (a && a.hasSession && a.hasSession() && !window.svpCrypto) await need('svp-crypto.js');
        if (window.svpCrypto && window.svpCrypto.ready) { try { await window.svpCrypto.ready; } catch (e) { } }
        const NL = window.svpNamensliste;
        const lists = {};
        for (const k of keys) {
            const kl = bySlot[k].r.klasse;
            if (!(kl in lists)) {
                try { lists[kl] = NL ? await NL.load(plan, kl) : null; } catch (e) { lists[kl] = null; }
            }
            const L = lists[kl];
            const e = L && L.state === 'open' && L.byId.get(bySlot[k].n.slice(1));
            if (e) bySlot[k].n = e.n; else delete bySlot[k];
        }
    }

    /* Doc's way for a taken slot without a plain name: only with his session and his key unlocked - the
       ciphertext column is not even readable without a session. svp-crypto.js comes from next to svp-plan.js
       when the page does not have it yet. Adds what it opens to bySlot; true when it added anything. */
    async function openSealed(plan, bySlot) {
        const a = window.svpAuth;
        if (!a || !a.hasSession || !a.hasSession() || !a.api) return false;
        if (!window.svpCrypto) {
            const me = document.querySelector('script[src*="svp-plan.js"]');
            if (!me) return false;
            await new Promise(function (ok, no) {
                const s = document.createElement('script');
                s.src = new URL('svp-crypto.js', me.src).href;
                s.onload = ok;
                s.onerror = no;
                document.head.appendChild(s);
            });
        }
        const C = window.svpCrypto;
        if (!C || !C.available) return false;
        try { await C.ready; } catch (e) { return false; }
        if (!C.hasPrivate()) return false;
        const res = await a.api('svp_vortrag_namen?plan=eq.' + encodeURIComponent(plan) +
            '&taken=is.true&name_enc=not.is.null&select=klasse,idx,slot,name_enc');
        if (!res.ok) return false;
        let added = false;
        for (const r of await res.json()) {
            const k = r.klasse + '|' + r.idx + '|' + r.slot;
            if (bySlot[k]) continue;              /* its plain name is there already */
            let n = '';
            try { n = String(await C.open(r.name_enc) || '').trim(); } catch (e) { n = ''; }
            if (!n) continue;
            bySlot[k] = { r: r, n: n };
            added = true;
        }
        return added;
    }

    /* Der Vortraege-Knopf wird gruen, sobald jedes Thema dieser Lerngruppe
       vergeben ist (Doc, 20.09.2026: "wenn alle Vortraege vergeben sind mach
       den so gruen wie die Vortraege"). Vergeben heisst: an dem Thema steht
       MINDESTENS ein Name - "die duerfen auch alleine", zwei Plaetze sind die
       Regel, keine Bedingung.
       Gelesen wird nur das Flag taken; die Namen selbst holt loadTalkNames
       (svp/informatik/vortraege.js, Tabelle svp_vortrag_namen). */
    /* Wohin ein Knopf fuehrt - data-href auf den Seiten mit Gruppen-Menue, sonst
       das blanke onclick. Daran wird der Vortraege-Knopf erkannt: frueher hing
       die Suche an data-groups, und das Attribut markiert den GRUPPEN-Umschalter.
       inf11 und informatik9 haben nur eine Liste je Seite und deshalb kein
       data-groups - dort wurde der Knopf nie gruen, obwohl alles vergeben war
       (Doc, 22.09.2026: "Vortraege nicht gruen? Alle sind vergeben"). */
    function talkBtnZiel(b) {
        return b.getAttribute('data-href') || b.getAttribute('onclick') || '';
    }
    function talkButtons() {
        return [].slice.call(document.querySelectorAll('button')).filter(function (b) {
            return /-vortraege\.html/.test(talkBtnZiel(b));
        });
    }

    async function markTalksDone(plan, themen, dbKlasse) {
        const btns = talkButtons();
        const keys = Object.keys(themen);
        if (!btns.length || !keys.length || !window.svpAuth) return;
        /* eine Abfrage fuer den ganzen Plan, danach je Lerngruppe getrennt -
           informatik9 hat zwei Knoepfe (9a und 9b) mit je eigener Liste.
           Eine Zeile ist ein belegter Platz, also ein Name. */
        const res = await fetch(svpAuth.DB_URL + '/rest/v1/svp_vortrag_namen' +
            '?plan=eq.' + encodeURIComponent(plan) +
            '&taken=is.true&select=klasse,idx',
            { headers: { apikey: svpAuth.DB_KEY, Authorization: 'Bearer ' + svpAuth.DB_KEY } });
        if (!res.ok) return;
        const rows = await res.json();
        /* die belegten Plaetze einer Gruppe, nur an Themen, die gerade auf ihrer
           Liste stehen - ein Name an einem Thema im Fundus zaehlt nicht */
        const belegtVon = function (k) {
            const unter = dbKlasse[k] || [k];
            const liste = new Set(themen[k] || []);
            return rows.filter(function (r) { return unter.indexOf(r.klasse) >= 0 && liste.has(r.idx); });
        };
        btns.forEach(function (btn) {
            /* "informatik9b-vortraege.html" -> "informatik9b" endet auf den
               Schluessel "b". Mit ?g= zaehlt die gewaehlte Gruppe, sonst die
               einzige - und nur wenn nichts passt, die erste. */
            const seite = (talkBtnZiel(btn).match(/([A-Za-z0-9_+-]+)-vortraege\.html/) || [])[1] || '';
            const treffer = keys.find(function (k) { return seite.endsWith(k); });
            /* Laesst sich der Knopf keiner einzelnen Gruppe zuordnen (fos12 ohne
               ?g=), dann zaehlen ALLE - gruen heisst dort: bei jeder Gruppe ist
               alles vergeben. Frueher entschied stumm die erste Gruppe.
               Mit ?g= die Gruppe, zu der dieser Schluessel gehoert - bei inf12
               heisst sie in der URL "BGY25", in den Themen "a". */
            const zu = P.GROUP
                ? keys.filter(function (k) {
                    return (dbKlasse[k] || [k]).some(function (x) { return P.groupKey(x) === P.GROUP_KEY; });
                })
                : (treffer ? [treffer] : keys);
            const ids = zu.reduce(function (a, k) { return a.concat(themen[k] || []); }, []);
            if (!ids.length) return;
            let namen = 0;
            const offen = zu.reduce(function (n, k) {
                const belegt = belegtVon(k);
                namen += belegt.length;
                const vergeben = new Set(belegt.map(function (r) { return r.idx; }));
                return n + (themen[k] || []).filter(function (id) { return !vergeben.has(id); }).length;
            }, 0);
            btn.classList.toggle('vortraege-voll', !offen);
            /* Hinter "Vortraege" steht, wie viele Namen eingetragen sind
               (Doc, 28.09.2026: "wieviele vergeben sind (Name count)"). */
            let zahl = btn.querySelector('.vortraege-zahl');
            if (!zahl) {
                zahl = document.createElement('span');
                zahl.className = 'vortraege-zahl';
                btn.appendChild(zahl);
            }
            zahl.textContent = namen;
            /* Der Titel sagt, warum der Knopf gruen ist - oder wie viel noch fehlt. */
            btn.title = btn.title.replace(/\s—\s(\d+\sNamen?\b.*|alle vergeben|noch\s\d+.*)$/, '') +
                ' — ' + namen + (namen === 1 ? ' Name, ' : ' Namen, ') +
                (offen ? 'noch ' + offen + (offen === 1 ? ' Thema' : ' Themen') + ' ohne Namen'
                       : 'alle vergeben');
        });
    }
});
