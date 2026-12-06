// "Meine Nachschreiber" (svp/nachschreiber.html) - Doc, 02.12.2026: "wann welche Nachschreibetermine sind, bis zu den
// Winterferien. Und wer wann wo nachschreiben muss. Alle Kurse ... Grün die nachgeschrieben haben. Rot die noch nicht
// nachgeschrieben haben. Deutlich sichtbar."
//
// This file holds no data. Everything comes from the local server (serve.py /__nachschreiber/, built per call by
// tools/nachschreiber_seite.py from the private case list on Doc's Mac). The server answers only its own pages and
// Doc's devices in his tailnet; anywhere else (docalvers.de) the page asks nothing and just says where it works.
// Names are only ever put into the page with textContent.
(function () {
    'use strict';

    const HOST = location.hostname;
    const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(HOST) || /\.ts\.net$/i.test(HOST);
    const API = '/__nachschreiber/';
    const POLL_MS = 5000;   // how often the page asks whether the case list changed (a tiny request)

    const WD = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
    const WD2 = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    const MON = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
    const SYM = { rot: '✗', gruen: '✓', klaeren: '?', entfaellt: '–' };

    const $ = id => document.getElementById(id);
    const pad = n => String(n).padStart(2, '0');

    /* ---------- dates: always with the weekday written out (Doc, 01.12.2026) ---------- */

    function day(iso) { const p = String(iso).slice(0, 10).split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
    function full(iso) {
        const d = day(iso);
        return WD[d.getDay()] + ', ' + pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear();
    }
    function short(iso) { const d = day(iso); return WD2[d.getDay()] + ' ' + pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.'; }
    function stamp(s) {
        if (!s) return '?';
        const m = String(s).match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/);
        return m ? full(m[1]) + (m[2] ? ', ' + m[2] + ' Uhr' : '') : String(s);
    }
    function addDays(iso, n) {
        const d = day(iso);
        d.setDate(d.getDate() + n);
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }

    function el(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
    }

    /* ---------- state: view and course survive a reload of the page (per browser only) ---------- */

    const state = { view: 'termin', kurs: '', leer: true, data: null, ampel: null, stamp: null, open: new Set(), busy: false };
    try {
        state.view = localStorage.getItem('nr-view') === 'kurs' ? 'kurs' : 'termin';
        state.kurs = localStorage.getItem('nr-kurs') || '';
        state.leer = localStorage.getItem('nr-leer') !== '0';
    } catch (e) { /* private window: defaults */ }
    const q = new URLSearchParams(location.search);
    if (q.get('ansicht') === 'kurs' || q.get('ansicht') === 'termin') state.view = q.get('ansicht');
    if (q.has('kurs')) state.kurs = q.get('kurs') || '';
    function remember() {
        try {
            localStorage.setItem('nr-view', state.view);
            localStorage.setItem('nr-kurs', state.kurs);
            localStorage.setItem('nr-leer', state.leer ? '1' : '0');
        } catch (e) { /* nothing to keep then */ }
    }

    /* ---------- messages instead of the list ---------- */

    function lockIcon() {
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');
        svg.classList.add('nr-lock');
        const p = document.createElementNS(ns, 'path');
        p.setAttribute('d', 'M7 10V7a5 5 0 0 1 10 0v3h1.5A1.5 1.5 0 0 1 20 11.5v9A1.5 1.5 0 0 1 18.5 22h-13A1.5 1.5 0 0 1 4 20.5v-9A1.5 1.5 0 0 1 5.5 10H7zm2 0h6V7a3 3 0 0 0-6 0v3z');
        svg.appendChild(p);
        return svg;
    }
    function message(title, text, lock) {
        const list = $('nr-list');
        list.innerHTML = '';
        const box = el('div', 'nr-msg' + (lock ? ' nr-msg-lock' : ''));
        if (lock) box.appendChild(lockIcon());
        box.appendChild(el('h2', null, title));
        if (text) box.appendChild(el('p', null, text));
        list.appendChild(box);
        ['nr-toolbar', 'nr-chips', 'nr-stand', 'nr-score', 'nr-fehlt', 'nr-banner', 'nr-ampel'].forEach(id => { $(id).hidden = true; });
    }
    function onlyHere() {
        message('Nur auf Docs Mac / im Tailnet',
            'Diese Liste nennt Schülerinnen und Schüler mit Namen. Sie kommt deshalb nur von Docs Mac (localhost:8765) ' +
            'oder über sein Tailnet – nie aus dem Internet. Hier gibt es nichts zu laden.', true);
    }

    /* ---------- server ---------- */

    async function getJson(name) {
        const r = await fetch(API + name, { headers: { 'X-Nachschreiber': '1' }, cache: 'no-store' });
        const ct = r.headers.get('content-type') || '';
        if (r.status === 403) throw { kind: 'forbidden' };
        if (r.status === 404 || (r.ok && !/json/.test(ct))) throw { kind: 'noendpoint' };
        if (!r.ok) throw { kind: 'http', status: r.status };
        return r.json();
    }

    async function load() {
        if (state.busy) return;
        state.busy = true;
        try {
            const [d, s] = await Promise.all([getJson('daten.json'), getJson('stand.json')]);
            state.stamp = s.stamp;
            if (!d.ok) {
                message(d.fehlt ? 'Fall-Liste nicht gefunden' : 'Fall-Liste nicht lesbar',
                    (d.error || '') + ' – erwartet unter ~/Documents/nachschreiben/faelle.json.');
                return;
            }
            const first = !state.data;
            state.data = d;
            render();
            if (!first) flash();
            loadAmpel();
        } catch (e) {
            if (e && e.kind === 'forbidden') onlyHere();
            else if (e && e.kind === 'noendpoint') {
                message('Der lokale Server kennt diese Liste noch nicht',
                    'serve.py läuft noch in der alten Fassung – nach einem Neustart des Servers erscheint die Liste hier.');
            } else if (!state.data) {
                message('Liste nicht geladen', 'Der lokale Server antwortet nicht (' + ((e && (e.status || e.message)) || 'Fehler') + ').');
            }
        } finally {
            state.busy = false;
        }
    }

    async function loadAmpel() {
        state.ampel = { pending: true };
        standLine();
        try { state.ampel = await getJson('ampel.json'); } catch (e) { state.ampel = { ok: false, error: 'nicht erreichbar' }; }
        standLine();
        ampelBox();
    }

    /* the case list changed (an agent ran `setze`, Marie edited it): fetch again, keep view, course and open notes */
    async function poll() {
        if (document.visibilityState !== 'visible' || state.busy || !state.data) return;
        try {
            const s = await getJson('stand.json');
            if (s.stamp && s.stamp !== state.stamp) load();
        } catch (e) { /* server restarting: next round */ }
    }

    function flash() {
        const s = $('nr-stand');
        s.classList.remove('nr-flash');
        void s.offsetWidth;
        s.classList.add('nr-flash');
    }

    /* ---------- helpers on the data ---------- */

    function courseOf(r) {
        const ks = state.data.kurse || [];
        return ks.find(c => (c.match || []).indexOf(r.klasse) >= 0) || null;
    }
    function visible(r) {
        if (!state.kurs) return true;
        const c = courseOf(r);
        return !!c && c.key === state.kurs;
    }
    function selectedCourse() {
        return state.kurs ? (state.data.kurse || []).find(c => c.key === state.kurs) || null : null;
    }
    function kind(r) { return r.status === 'neutral' ? (r.status_label === 'entfällt' ? 'entfaellt' : 'klaeren') : r.status; }
    function termin(key) { return (state.data.termine || []).find(t => t.key === key) || null; }
    function timeText(t) { return t.zeit ? t.zeit + (t.ende ? '–' + t.ende : '') + ' Uhr' : ''; }
    function placeText(t) { return t.ort ? t.ort + (t.standort && t.ort.indexOf(t.standort) < 0 ? ' (' + t.standort + ')' : '') : ''; }
    function aufsichtText(t) {
        if (t.aufsicht) return 'Aufsicht: ' + t.aufsicht;
        if (t.vorbei) return '';
        return t.schule === 'FO' ? 'Aufsicht: laut Schulliste' : 'Aufsicht: noch offen';
    }
    /* the next official dates of the school a case without one could take - inside its deadline if possible */
    function possible(r) {
        const d = state.data;
        const all = (d.termine || []).filter(t => t.offiziell && t.schule === r.schule && !t.vorbei && !t.frei);
        const inTime = all.filter(t => !r.frist || t.datum <= r.frist);
        return { list: (inTime.length ? inTime : all).slice(0, 3), late: !inTime.length && all.length > 0 };
    }

    /* ---------- render ---------- */

    function render() {
        const d = state.data;
        const sub = $('nr-sub');
        sub.textContent = 'Wer wann wo nachschreibt · alle Kurse · bis zu den Winterferien' +
            (d.ferien ? ' (ab ' + full(d.ferien.von) + ')' : '');
        toolbar();
        chips();
        standLine();
        score();
        fehlt();
        banner();
        if (state.view === 'kurs') byCourse(); else byDate();
        ampelBox();
        foot();
    }

    function toolbar() {
        $('nr-toolbar').hidden = false;
        document.querySelectorAll('.nr-seg-btn').forEach(function (b) {
            const on = b.dataset.view === state.view;
            b.classList.toggle('on', on);
            b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        const leer = $('nr-leer');
        leer.checked = state.leer;
        leer.parentNode.hidden = state.view !== 'termin';
    }

    function chips() {
        const box = $('nr-chips');
        box.innerHTML = '';
        box.hidden = false;
        const rows = state.data.faelle || [];
        function chip(key, label, n, school) {
            const b = el('button', 'nr-chip' + (state.kurs === key ? ' on' : ''));
            b.type = 'button';
            if (school) b.dataset.schule = school;
            b.appendChild(el('span', null, label));
            if (n) b.appendChild(el('span', 'nr-chip-n', SYM.rot + ' ' + n));
            b.addEventListener('click', function () {
                state.kurs = state.kurs === key ? '' : key;
                remember();
                render();
            });
            box.appendChild(b);
        }
        chip('', 'Alle Kurse', rows.filter(r => r.status === 'rot').length);
        (state.data.kurse || []).forEach(function (c) {
            chip(c.key, c.label, rows.filter(r => r.status === 'rot' && courseOf(r) === c).length, c.schule);
        });
        if (state.kurs && !selectedCourse()) { state.kurs = ''; remember(); }
    }

    function standLine() {
        const d = state.data;
        if (!d) return;
        const box = $('nr-stand');
        box.innerHTML = '';
        box.hidden = false;
        box.appendChild(el('span', 'nr-stand-t', 'Stand der Fall-Liste: ' + stamp(d.stand || d.datei_geaendert)));
        box.appendChild(el('span', 'nr-stand-live', 'aktualisiert sich von selbst'));
        const a = state.ampel;
        const pill = el('button', 'nr-ampel-pill');
        pill.type = 'button';
        if (!a || a.pending) { pill.textContent = 'Prüfung läuft …'; pill.classList.add('a-wait'); }
        else if (!a.ok) { pill.textContent = 'Prüfung: nicht geprüft'; pill.classList.add('a-wait'); pill.title = a.error || ''; }
        else {
            const cls = { 'ROT': 'a-rot', 'GELB': 'a-gelb', 'GRÜN': 'a-gruen' }[a.ampel] || 'a-wait';
            pill.classList.add(cls);
            pill.textContent = 'Prüfung: ' + a.ampel + ' · ' + (a.red || []).length + ' rot · ' + (a.doc || []).length +
                ' für dich · ' + (a.yellow || []).length + ' gelb';
            pill.addEventListener('click', function () {
                const det = $('nr-ampel');
                det.open = true;
                det.scrollIntoView({ block: 'start', behavior: 'smooth' });
            });
        }
        box.appendChild(pill);
    }

    function score() {
        const rows = (state.data.faelle || []).filter(visible);
        const n = { rot: 0, gruen: 0, klaeren: 0, entfaellt: 0 };
        rows.forEach(r => { n[kind(r)]++; });
        const ohne = rows.filter(r => r.status === 'rot' && !r.termin).length;
        const box = $('nr-score');
        box.innerHTML = '';
        box.hidden = false;
        function tile(k, num, label, sub) {
            const t = el('div', 'nr-tile t-' + k);
            t.appendChild(el('span', 'nr-tile-sym', SYM[k]));
            t.appendChild(el('span', 'nr-tile-n', String(num)));
            const txt = el('span', 'nr-tile-l', label);
            if (sub) txt.appendChild(el('small', null, sub));
            t.appendChild(txt);
            box.appendChild(t);
        }
        tile('rot', n.rot, 'noch nicht nachgeschrieben', ohne ? 'davon ' + ohne + ' ohne Termin' : '');
        tile('gruen', n.gruen, 'nachgeschrieben');
        tile('klaeren', n.klaeren + n.entfaellt, 'klären / entfällt',
            n.klaeren + n.entfaellt ? n.klaeren + ' klären · ' + n.entfaellt + ' entfällt' : '');
    }

    /* the five-second answer: who is still missing, by date */
    function fehlt() {
        const box = $('nr-fehlt');
        box.innerHTML = '';
        const red = (state.data.faelle || []).filter(r => visible(r) && r.status === 'rot');
        box.hidden = !red.length;
        if (!red.length) return;
        box.appendChild(el('h2', null, 'Fehlt noch'));
        const groups = new Map();
        // latest date on top (Doc, 03.12.2026: "latest dates on top"); pupils without a date stay last
        red.slice().sort((a, b) => (b.termin || '').localeCompare(a.termin || '') || a.name.localeCompare(b.name, 'de'))
            .forEach(function (r) {
                const k = r.termin || '';
                if (!groups.has(k)) groups.set(k, []);
                groups.get(k).push(r);
            });
        groups.forEach(function (list, k) {
            const line = el('div', 'nr-fehlt-line');
            const t = k ? termin(list[0].termin_key) : null;
            line.appendChild(el('span', 'nr-fehlt-when' + (k ? '' : ' none'),
                k ? short(k) + (t && t.schule ? ' · ' + t.schule : '') : 'ohne Termin'));
            const names = el('span', 'nr-fehlt-names');
            list.forEach(function (r) {
                const c = el('button', 'nr-fchip');
                c.type = 'button';
                c.appendChild(el('span', 'nr-fchip-sym', SYM.rot));
                c.appendChild(el('span', null, r.name));
                c.appendChild(el('span', 'nr-fchip-kl', r.klasse));
                c.addEventListener('click', () => jump(r.id));
                names.appendChild(c);
            });
            line.appendChild(names);
            box.appendChild(line);
        });
    }

    function banner() {
        const rows = (state.data.faelle || []).filter(visible);
        const moved = rows.filter(r => r.termin_quelle === 'notiz' && r.status !== 'gruen');
        const box = $('nr-banner');
        box.innerHTML = '';
        box.hidden = !moved.length;
        if (!moved.length) return;
        box.appendChild(el('strong', null, 'ⓘ Fall-Liste nicht nachgezogen: '));
        box.appendChild(document.createTextNode(
            (moved.length === 1 ? 'Bei einem Fall' : 'Bei ' + moved.length + ' Fällen') +
            ' steht der neue Termin (oder „kein Platz“) nur in der Notiz. Die Seite folgt der Notiz und markiert es mit ⓘ. ' +
            'Bitte die Fall-Liste nachziehen.'));
    }

    function jump(id) {
        const row = document.getElementById('nr-row-' + id);
        if (!row) return;
        row.scrollIntoView({ block: 'center', behavior: 'smooth' });
        row.classList.remove('nr-flash-row');
        void row.offsetWidth;
        row.classList.add('nr-flash-row');
    }

    /* ---------- one row per pupil ---------- */

    function flag(cls, text) { return el('span', 'nr-flag ' + cls, text); }

    function row(r, withDate) {
        const k = kind(r);
        const li = el('li', 'nr-row s-' + k);
        li.id = 'nr-row-' + r.id;
        const badge = el('div', 'nr-badge');
        badge.appendChild(el('span', 'nr-sym', SYM[k]));
        badge.appendChild(el('span', 'nr-lab', r.status_label));
        li.appendChild(badge);

        const body = el('div', 'nr-body');
        const l1 = el('div', 'nr-line1');
        l1.appendChild(el('span', 'nr-name', r.name));
        l1.appendChild(el('span', 'nr-kl', r.klasse + (r.kurs ? ' · ' + r.kurs : '')));
        if (r.reserve) l1.appendChild(el('span', 'nr-tag nr-tag-soft', 'Reservebogen'));
        body.appendChild(l1);

        const l2 = el('div', 'nr-line2');
        const bits = [];
        if (r.leistung) bits.push(r.leistung + (r.original ? ' vom ' + full(r.original) : ''));
        if (r.status === 'gruen' && r.geschrieben_am) bits.push('geschrieben am ' + full(r.geschrieben_am));
        else if (r.frist) bits.push('Frist: ' + full(r.frist));
        l2.textContent = bits.join(' · ');
        body.appendChild(l2);

        if (withDate) {
            const l3 = el('div', 'nr-line3');
            const t = r.termin_key ? termin(r.termin_key) : null;
            if (t) l3.textContent = 'Termin: ' + [full(t.datum), t.vorbei ? '' : timeText(t), t.vorbei ? '' : placeText(t), aufsichtText(t)]
                .filter(Boolean).join(' · ');
            else { l3.textContent = 'noch kein Termin'; l3.classList.add('none'); }
            body.appendChild(l3);
        }

        const flags = el('div', 'nr-flags');
        const open = r.status !== 'gruen' && r.status_label !== 'entfällt';
        if (open && r.vorbei && r.status === 'rot') flags.appendChild(flag('f-rot', '⚠ Termin war ' + full(r.termin) + ' – nicht geschrieben?'));
        if (open && r.nach_frist) flags.appendChild(flag('f-rot', '⚠ Termin nach der Frist (' + full(r.frist) + ')'));
        if (open && r.frist_vorbei) flags.appendChild(flag('f-rot', '⚠ Frist verstrichen'));
        if (r.kein_platz) flags.appendChild(flag('f-rot', '⚠ kein Platz auf der Schulliste' + (r.termin_alt ? ' – Fall-Liste: ' + full(r.termin_alt) : '')));
        else if (r.termin_quelle === 'notiz') flags.appendChild(flag('f-info', 'ⓘ Termin laut Notiz' + (r.termin_alt ? ' – Fall-Liste noch: ' + full(r.termin_alt) : ' – Fall-Liste ohne Termin')));
        else if (r.termin_quelle === 'geschrieben' && r.termin_alt) flags.appendChild(flag('f-info', 'ⓘ schon geschrieben – Fall-Liste hatte ' + full(r.termin_alt)));
        else if (open && r.termin && !r.termin_fest) flags.appendChild(flag('f-info', 'ⓘ Termin noch nicht bestätigt'));
        if (open && r.entscheidung_status === 'offen') flags.appendChild(flag('f-doc', '⚑ Du entscheidest: ' + r.entscheidung));
        if (open && r.entscheidung_status === 'bedingt') {
            flags.appendChild(flag('f-doc', '⏳ ' + (r.warte_bis ? 'bedingt bis ' + full(r.warte_bis) + ': ' : 'bedingt: ') +
                r.entscheidung.replace(/^Doc \d\d\.\d\d\.:\s*/, '')));
        }
        if (k === 'klaeren' && r.status_detail) flags.appendChild(flag('f-neutral', '? ' + r.status_detail));
        if (flags.children.length) body.appendChild(flags);

        // the notes behind it, on demand: the step's note, the proof, the deadline remark
        const notes = [];
        if (r.termin_notiz) notes.push(['Notiz zum Termin', r.termin_notiz]);
        if (r.status === 'gruen' && r.status_detail) notes.push(['Beleg', r.status_detail]);
        if (r.frist_hinweis) notes.push(['Frist', r.frist_hinweis]);
        if (notes.length) {
            const more = el('div', 'nr-more');
            notes.forEach(function (n) {
                const p = el('p');
                p.appendChild(el('b', null, n[0] + ': '));
                p.appendChild(document.createTextNode(n[1]));
                more.appendChild(p);
            });
            more.hidden = !state.open.has(r.id);
            const btn = el('button', 'nr-more-btn', more.hidden ? 'Notiz ▸' : 'Notiz ▾');
            btn.type = 'button';
            btn.setAttribute('aria-expanded', more.hidden ? 'false' : 'true');
            btn.addEventListener('click', function () {
                more.hidden = !more.hidden;
                if (more.hidden) state.open.delete(r.id); else state.open.add(r.id);
                btn.textContent = more.hidden ? 'Notiz ▸' : 'Notiz ▾';
                btn.setAttribute('aria-expanded', more.hidden ? 'false' : 'true');
            });
            l1.appendChild(btn);
            body.appendChild(more);
        }
        li.appendChild(body);
        return li;
    }

    const RANK = { rot: 0, klaeren: 1, entfaellt: 2, gruen: 3 };
    function sortRows(list) {
        return list.slice().sort((a, b) => RANK[kind(a)] - RANK[kind(b)] || a.klasse.localeCompare(b.klasse) || a.name.localeCompare(b.name, 'de'));
    }

    function counts(list) {
        const box = el('div', 'nr-count');
        const n = { rot: 0, gruen: 0, klaeren: 0, entfaellt: 0 };
        list.forEach(r => { n[kind(r)]++; });
        if (n.rot) box.appendChild(el('span', 'c-rot', SYM.rot + ' ' + n.rot));
        if (n.klaeren + n.entfaellt) box.appendChild(el('span', 'c-neutral', '? ' + (n.klaeren + n.entfaellt)));
        if (n.gruen) box.appendChild(el('span', 'c-gruen', SYM.gruen + ' ' + n.gruen));
        return box;
    }

    function calendar(iso) {
        const d = day(iso);
        const c = el('div', 'nr-cal');
        c.appendChild(el('span', 'nr-cal-wd', WD2[d.getDay()]));
        c.appendChild(el('span', 'nr-cal-d', String(d.getDate())));
        c.appendChild(el('span', 'nr-cal-m', MON[d.getMonth()]));
        return c;
    }

    function terminCard(t, list) {
        const d = state.data;
        const sec = el('section', 'nr-card nr-termin' + (t.vorbei ? ' vorbei' : '') + (t.heute ? ' heute' : ''));
        sec.dataset.schule = t.schule;
        const head = el('div', 'nr-card-head');
        head.appendChild(calendar(t.datum));
        const txt = el('div', 'nr-head-txt');
        const h = el('h2', null, full(t.datum));
        h.appendChild(el('span', 'nr-tag nr-school', t.schule));
        if (t.heute) h.appendChild(el('span', 'nr-tag nr-tag-now', 'heute'));
        else if (t.datum === addDays(d.heute, 1)) h.appendChild(el('span', 'nr-tag nr-tag-now', 'morgen'));
        if (t.vorbei) h.appendChild(el('span', 'nr-tag nr-tag-soft', 'vorbei'));
        if (t.meins) h.appendChild(el('span', 'nr-tag nr-tag-me', 'deine Aufsicht'));
        if (!t.offiziell) h.appendChild(el('span', 'nr-tag nr-tag-warn', 'nicht in der SVP-Liste'));
        if (t.frei) h.appendChild(el('span', 'nr-tag nr-tag-warn', t.frei));
        txt.appendChild(h);
        const meta = t.vorbei ? [aufsichtText(t)] : [timeText(t), placeText(t), aufsichtText(t)];
        txt.appendChild(el('div', 'nr-meta', meta.filter(Boolean).join(' · ')));
        head.appendChild(txt);
        head.appendChild(counts(list));
        sec.appendChild(head);
        const ul = el('ul', 'nr-rows');
        sortRows(list).forEach(r => ul.appendChild(row(r, false)));
        sec.appendChild(ul);
        return sec;
    }

    function emptyLine(t) {
        const line = el('div', 'nr-empty' + (t.meins ? ' meins' : ''));
        line.dataset.schule = t.schule;
        line.appendChild(el('span', 'nr-empty-d', short(t.datum)));
        line.appendChild(el('span', 'nr-tag nr-school', t.schule));
        line.appendChild(el('span', 'nr-empty-m', [timeText(t), placeText(t), aufsichtText(t)].filter(Boolean).join(' · ')));
        if (t.meins) line.appendChild(el('span', 'nr-tag nr-tag-me', 'deine Aufsicht'));
        if (t.frei) line.appendChild(el('span', 'nr-tag nr-tag-warn', t.frei));
        line.appendChild(el('span', 'nr-empty-none', 'keine von dir'));
        return line;
    }

    function band(text, cls) { return el('div', 'nr-band' + (cls ? ' ' + cls : ''), text); }

    function noDateCard(list) {
        const sec = el('section', 'nr-card nr-none');
        const head = el('div', 'nr-card-head');
        const ic = el('div', 'nr-cal nr-cal-none');
        ic.appendChild(el('span', 'nr-cal-d', '?'));
        head.appendChild(ic);
        const txt = el('div', 'nr-head-txt');
        txt.appendChild(el('h2', null, 'Noch kein Termin'));
        txt.appendChild(el('div', 'nr-meta', 'Termin wählen und eintragen – die Termine laut Liste stehen am Fall'));
        head.appendChild(txt);
        head.appendChild(counts(list));
        sec.appendChild(head);
        const ul = el('ul', 'nr-rows');
        sortRows(list).forEach(function (r) {
            const li = row(r, false);
            if (r.status !== 'gruen' && r.status_label !== 'entfällt') {
                const p = possible(r);
                const body = li.querySelector('.nr-body');
                const line = el('div', 'nr-line3',
                    p.list.length ? (p.late ? 'kein ' + r.schule + '-Termin mehr vor der Frist – nächste laut Liste: ' : 'Termine laut Liste bis zur Frist: ') +
                        p.list.map(t => short(t.datum) + ' ' + t.zeit).join(' · ')
                        : 'kein ' + (r.schule || '') + '-Termin bis zu den Winterferien');
                if (p.late || !p.list.length) line.classList.add('none');
                body.insertBefore(line, body.querySelector('.nr-flags') || body.querySelector('.nr-more'));
            }
            ul.appendChild(li);
        });
        sec.appendChild(ul);
        return sec;
    }

    function osCard(courses) {
        const d = state.data;
        const sec = el('section', 'nr-card nr-os');
        const head = el('div', 'nr-card-head');
        const ic = el('div', 'nr-cal nr-cal-os');
        ic.appendChild(el('span', 'nr-cal-wd', 'Fr'));
        ic.appendChild(el('span', 'nr-cal-d', d.os.zeit.replace(':', '')));
        head.appendChild(ic);
        const txt = el('div', 'nr-head-txt');
        const h = el('h2', null, 'Oberschule');
        h.appendChild(el('span', 'nr-tag nr-school', 'OS'));
        txt.appendChild(h);
        txt.appendChild(el('div', 'nr-meta', courses.map(c => c.label).join(', ') + ' · keine Nachschreibliste der Schule – freitags ' +
            d.os.zeit + ' Uhr, wenn die Klasse laut Untis da ist (Regel in Mission Control)'));
        head.appendChild(txt);
        sec.appendChild(head);
        const fr = el('div', 'nr-os-days');
        if ((d.os.freitage || []).length) {
            fr.appendChild(el('span', 'nr-os-l', 'Freitage bis zu den Winterferien:'));
            d.os.freitage.forEach(f => fr.appendChild(el('span', 'nr-os-d', short(f.datum) + (f.klassen.length < courses.length ? ' (' + f.klassen.join(', ') + ')' : ''))));
        } else fr.appendChild(el('span', 'nr-os-l', 'Kein Freitag mit Unterricht bis zu den Winterferien laut Untis.'));
        sec.appendChild(fr);
        return sec;
    }

    function byDate() {
        const d = state.data, list = $('nr-list');
        list.innerHTML = '';
        const rows = (d.faelle || []).filter(visible);
        const course = selectedCourse();
        const by = {};
        rows.forEach(r => { if (r.termin_key) (by[r.termin_key] = by[r.termin_key] || []).push(r); });

        const none = rows.filter(r => !r.termin_key);
        if (none.length) list.appendChild(noDateCard(none));

        // latest date on top (Doc, 03.12.2026: "latest dates on top"): the coming dates first, from the winter holidays
        // down to today, then the past ones, newest first. The server keeps its list ascending (possible() needs that).
        const termine = d.termine || [];
        list.appendChild(el('h3', 'nr-sect', 'Termine bis zu den Winterferien'));
        if (d.ferien) list.appendChild(band(d.ferien.name + ' ab ' + full(d.ferien.von), 'ferien end'));
        const ferien = (d.ferien_liste || []).filter(f => !d.ferien || f.von !== d.ferien.von);
        const banded = new Set();
        const items = [];   // built in ascending order (holiday bands before the first date after them), shown reversed
        let shown = 0;
        termine.filter(t => !t.vorbei).forEach(function (t) {
            ferien.filter(f => !banded.has(f.von) && f.von <= t.datum).forEach(function (f) {
                banded.add(f.von);
                items.push(band(f.name + ' · ' + full(f.von) + ' – ' + full(f.bis), 'ferien'));
            });
            if (by[t.key]) { items.push(terminCard(t, by[t.key])); shown++; return; }
            if (!state.leer) return;
            if (course && course.schule && course.schule !== t.schule) return;
            items.push(emptyLine(t));
            shown++;
        });
        items.reverse().forEach(n => list.appendChild(n));
        if (!shown) list.appendChild(el('div', 'nr-msg nr-msg-small', 'Keine kommenden Termine mit Nachschreibern' + (course ? ' in ' + course.label : '') + '.'));
        const past = termine.filter(t => t.vorbei && by[t.key]).reverse();
        if (past.length) {
            list.appendChild(el('h3', 'nr-sect', 'Zurückliegend'));
            past.forEach(t => list.appendChild(terminCard(t, by[t.key])));
        }

        const os = (d.kurse || []).filter(c => c.schule === 'OS' && (!course || course === c));
        if (os.length && !rows.some(r => r.schule === 'OS')) list.appendChild(osCard(os));
    }

    function byCourse() {
        const d = state.data, list = $('nr-list');
        list.innerHTML = '';
        const course = selectedCourse();
        const courses = (d.kurse || []).filter(c => !course || c === course);
        const rows = d.faelle || [];
        let lastSchool = null;
        courses.forEach(function (c) {
            if (c.schule !== lastSchool) {
                list.appendChild(el('h3', 'nr-sect', { BGY: 'Berufliches Gymnasium', FO: 'Fachoberschule', OS: 'Oberschule' }[c.schule] || 'Weitere'));
                lastSchool = c.schule;
            }
            const mine = rows.filter(r => courseOf(r) === c);
            const sec = el('section', 'nr-card nr-kurs' + (mine.length ? '' : ' leer'));
            sec.dataset.schule = c.schule;
            const head = el('div', 'nr-card-head');
            const txt = el('div', 'nr-head-txt');
            const h = el('h2', null, c.label);
            if (c.schule) h.appendChild(el('span', 'nr-tag nr-school', c.schule));
            if (c.nicht_im_plan) h.appendChild(el('span', 'nr-tag nr-tag-soft', 'nicht im Stundenplan'));
            txt.appendChild(h);
            const meta = [(c.faecher || []).join(', '), (c.raeume || []).join(', ')];
            if (c.schule === 'OS') meta.push('Nachschreiben freitags ' + d.os.zeit + ' Uhr, wenn die Klasse da ist');
            txt.appendChild(el('div', 'nr-meta', meta.filter(Boolean).join(' · ')));
            head.appendChild(txt);
            if (mine.length) head.appendChild(counts(mine));
            else head.appendChild(el('div', 'nr-count', '')).appendChild(el('span', 'c-ok', SYM.gruen + ' niemand offen'));
            sec.appendChild(head);
            if (mine.length) {
                const ul = el('ul', 'nr-rows');
                // red first as before; inside each status the latest date on top, no date last (Doc, 03.12.2026)
                mine.slice().sort((a, b) => RANK[kind(a)] - RANK[kind(b)] || (b.termin || '').localeCompare(a.termin || '') ||
                    a.name.localeCompare(b.name, 'de')).forEach(r => ul.appendChild(row(r, true)));
                sec.appendChild(ul);
            }
            list.appendChild(sec);
        });
    }

    function ampelBox() {
        const a = state.ampel, det = $('nr-ampel');
        const body = det.querySelector('.nr-ampel-body');
        if (!a || a.pending || !state.data) { det.hidden = true; return; }
        det.hidden = false;
        body.innerHTML = '';
        if (!a.ok) { body.appendChild(el('p', null, 'Das Prüfskript lief nicht: ' + (a.error || '?'))); return; }
        det.querySelector('summary').textContent = 'Prüfskript: ' + a.ampel + ' – geprüft ' + stamp(a.geprueft);
        [['doc', 'Braucht deine Entscheidung', 'f-doc'], ['red', 'Rot', 'f-rot'], ['yellow', 'Gelb', 'f-gelb'],
            ['today', 'Heute', ''], ['tomorrow', 'Morgen', ''], ['wait', 'Wartet', '']].forEach(function (s) {
            const list = a[s[0]] || [];
            if (!list.length) return;
            body.appendChild(el('h4', s[2], s[1] + ' (' + list.length + ')'));
            const ul = el('ul');
            list.forEach(t => ul.appendChild(el('li', null, t)));
            body.appendChild(ul);
        });
        body.appendChild(el('p', 'nr-ampel-src', 'node tools/nachschreiben-check.mjs --namen – Fälle ändern nur über „setze“.'));
    }

    function foot() {
        const d = state.data, f = $('nr-foot');
        const fa = d.fo_aufsicht || {};
        f.textContent = 'Quellen: private Fall-Liste auf Docs Mac (nur gelesen) · Termine BGY und FO aus den SVP-Listen ' +
            '(Mehr › MRA › Nachschreiben) · FO-Aufsicht laut Schulliste' + (fa.abgelesen ? ' (abgelesen ' + full(fa.abgelesen) + ')' : '') +
            ' · Ferien SMK Sachsen. Nur auf Docs Mac und in seinem Tailnet – auf docalvers.de stehen hier keine Namen.';
    }

    /* ---------- controls ---------- */

    document.querySelectorAll('.nr-seg-btn').forEach(function (b) {
        b.addEventListener('click', function () {
            state.view = b.dataset.view;
            remember();
            if (state.data) render();
        });
    });
    $('nr-leer').addEventListener('change', function () {
        state.leer = this.checked;
        remember();
        if (state.data) render();
    });

    if (!LOCAL) { onlyHere(); return; }
    load();
    setInterval(poll, POLL_MS);
    document.addEventListener('visibilitychange', poll);
})();
