// The class list behind the talk sign-up (Doc, 03.12.2026: "nur die vollen Namen ... Wir richten uns direkt nach den
// Namen aus den Klassen ... nicht mehr selber eintippen, von uns eine Auswahlbox"). The pupils pick their full name
// from the names of their own Lerngruppe instead of typing one.
//
// Why encrypted: the talk pages are public (docalvers.de, the repo is public), and full names of whole classes must
// never stand in the open - not in the repo, not in a public file, not readable in the database. So:
//
//   * the LIST of a Lerngruppe lies in svp_plan_edits (page /svp/vortraege/<plan>/<klasse>/namensliste, anon may
//     read it, only Doc's account may write it) as AES-GCM-256 ciphertext only. tools/vortrag-namensliste.js builds
//     it on Doc's Mac from klassenlisten/<klasse>.csv (gitignored) and uploads it with Doc's Supabase login.
//   * the KEY is 32 random bytes per Lerngruppe. The class gets it in the link Doc posts in Teams, after "#k=" -
//     the part of a URL after # never leaves the browser (no server, no log sees it). The page keeps it in this
//     browser's localStorage and takes it out of the address bar at once. Without the key: no list, ever.
//   * Doc's own browser needs no link: the list row also carries the key sealed for Doc's public key (key_enc,
//     svp-crypto.js) - logged in and unlocked, his page opens it.
//   * a slot does NOT store the name. It stores "#" + a 10-letter id (HMAC of the name with a secret salt that
//     stays on Doc's Mac), so svp_vortrag_namen holds no full names either - the page turns the id back into the
//     name with the decrypted list. Without the key a visitor sees "vergeben".
//
// Exposes window.svpNamensliste. Needs svp-auth.js (DB_URL/DB_KEY); svp-crypto.js only for Doc's way.
(function () {
    if (window.svpNamensliste) return;
    const subtle = (window.crypto && crypto.subtle) || null;
    const enc = new TextEncoder();
    const dec = new TextDecoder();
    const STORE = 'svp-namensliste:';              /* localStorage: the class key, per plan/Lerngruppe */
    const TOKEN_RE = /^#[a-z2-7]{10}$/;

    const b64u = (buf) => btoa(String.fromCharCode.apply(null, new Uint8Array(buf)))
        .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const unb64u = (s) => {
        let t = String(s || '').replace(/-/g, '+').replace(/_/g, '/');
        while (t.length % 4) t += '=';
        return Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
    };
    const hex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');

    const page = (plan, klasse) => '/svp/vortraege/' + plan + '/' + klasse + '/namensliste';
    /* the additional data of every list: a blob only opens for the group it was made for */
    const aad = (plan, klasse) => enc.encode('svp-namensliste|' + plan + '/' + klasse);
    const isRef = (t) => TOKEN_RE.test(String(t || ''));

    /* ---------- the key of this browser ---------- */

    function storedKey(plan, klasse) {
        try { return localStorage.getItem(STORE + plan + '/' + klasse) || null; } catch (e) { return null; }
    }
    function keep(plan, klasse, key) {
        try { localStorage.setItem(STORE + plan + '/' + klasse, key); } catch (e) { }
    }

    /* "#k=<key>" from the class link: kept for this Lerngruppe, then gone from the address bar (and so from a
       screenshot, the beamer or a link copied on). True when a key was taken. */
    function takeHash(plan, klasse) {
        const m = /(?:^#|&)k=([A-Za-z0-9_-]{43})(?:&|$)/.exec(location.hash || '');
        if (!m) return false;
        keep(plan, klasse, m[1]);
        try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) { }
        return true;
    }

    /* the class link for a Lerngruppe: the page with the key after # */
    function link(pageUrl, key) {
        return String(pageUrl).replace(/#.*$/, '') + '#k=' + key;
    }

    async function kidOf(raw) {
        return hex(await subtle.digest('SHA-256', raw)).slice(0, 16);
    }

    /* "r1.<iv>.<ciphertext>" -> plain text */
    async function decrypt(raw, blob, extra) {
        const p = String(blob || '').split('.');
        if (p.length !== 3 || p[0] !== 'r1') throw new Error('unbekanntes Format');
        const k = await subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['decrypt']);
        const pt = await subtle.decrypt({ name: 'AES-GCM', iv: unb64u(p[1]), additionalData: extra }, k, unb64u(p[2]));
        return dec.decode(pt);
    }

    /* Anything else of a Lerngruppe sealed with the same class key (Doc, 09.12.2026: the published results of the
       talks, vortraege.js publishResults - "die Schülerinnen und Schüler sollen die Bewertungen sehen können"). `label`
       is the additional data, so a blob made for one purpose and group never opens as another. key: base64url. */
    async function sealWithKey(key, text, label) {
        const raw = unb64u(key);
        if (raw.length !== 32) throw new Error('kein Schlüssel');
        const k = await subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt']);
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ct = await subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: enc.encode(label) }, k, enc.encode(text));
        return { kid: await kidOf(raw), blob: 'r1.' + b64u(iv) + '.' + b64u(ct) };
    }
    async function openWithKey(key, blob, label) {
        const raw = unb64u(key);
        if (raw.length !== 32) throw new Error('kein Schlüssel');
        return decrypt(raw, blob, enc.encode(label));
    }

    /* ---------- the list ---------- */

    /* the list row of a Lerngruppe as anybody reads it: { blob, kid, key_enc, ... } or null */
    async function fetchRow(plan, klasse) {
        const a = window.svpAuth;
        if (!a) return null;
        const res = await fetch(a.DB_URL + '/rest/v1/svp_plan_edits?page=eq.' + encodeURIComponent(page(plan, klasse)) +
            '&select=edits', { headers: { apikey: a.DB_KEY, Authorization: 'Bearer ' + a.DB_KEY } });
        if (!res.ok) throw new Error('Namensliste nicht lesbar (HTTP ' + res.status + ')');
        const rows = await res.json();
        return rows.length ? rows[0].edits || null : null;
    }

    /* Open the list of a Lerngruppe with whatever key this browser has.
       state: 'none'   no list uploaded for this group (the page stays as it was: free text)
              'locked' a list exists, but this browser has no key (no class link opened, Doc not unlocked)
              'stale'  the key of this browser no longer fits (Doc made a new one) - the new link is needed
              'open'   names: [{ id, n }] sorted, byId: Map id -> entry, via: 'link' | 'doc' */
    let cache = null;
    async function open(edits, plan, klasse) {
        if (!edits || !edits.blob) return { state: 'none' };
        if (!subtle) return { state: 'locked', why: 'Dieser Browser kann nicht entschlüsseln' };
        const stored = storedKey(plan, klasse);
        const doc = !!(edits.key_enc && window.svpCrypto && svpCrypto.hasPrivate && svpCrypto.hasPrivate());
        const sig = [plan, klasse, edits.blob, stored || '', doc ? edits.key_enc : ''].join('|');
        if (cache && cache.sig === sig) return cache.res;
        const cands = [];
        if (stored) cands.push({ key: stored, via: 'link' });
        if (doc) {
            try { cands.push({ key: String(await svpCrypto.open(edits.key_enc)), via: 'doc' }); } catch (e) { }
        }
        let stale = false;
        let res = null;
        for (const c of cands) {
            try {
                const raw = unb64u(c.key);
                if (raw.length !== 32) throw new Error('kein Schlüssel');
                if (edits.kid && await kidOf(raw) !== edits.kid) throw new Error('anderer Schlüssel');
                const data = JSON.parse(await decrypt(raw, edits.blob, aad(plan, klasse)));
                const names = (Array.isArray(data.names) ? data.names : [])
                    .filter((e) => e && /^[a-z2-7]{10}$/.test(e.id) && typeof e.n === 'string' && e.n.trim())
                    .map((e) => ({ id: e.id, n: e.n.trim() }));
                names.sort((x, y) => x.n.localeCompare(y.n, 'de'));
                res = { state: 'open', names: names, byId: new Map(names.map((e) => [e.id, e])), via: c.via, key: c.key };
                break;
            } catch (e) { if (c.via === 'link') stale = true; }
        }
        if (!res) res = { state: stale ? 'stale' : 'locked' };
        cache = { sig: sig, res: res };
        return res;
    }

    async function load(plan, klasse) {
        return open(await fetchRow(plan, klasse), plan, klasse);
    }

    /* ---------- search: whole words from their start, case and accents ignored ---------- */

    function norm(s) {
        return String(s || '').normalize('NFC').toLowerCase()
            .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
            .normalize('NFD').replace(/[̀-ͯ]/g, '')
            .replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim();
    }
    /* Every word typed has to be the start of a word of the name ("an" finds Anna and Andreas, not Jan). A query that
       fits nobody gives an empty list - and then no box opens at all (Doc: "an und das gibt's nie, dann wird
       ueberhaupt gar nie die Auswahlbox aufgemacht"). */
    function match(names, query) {
        const q = norm(query).split(/[\s-]+/).filter(Boolean);
        if (!q.length) return names.slice();
        return names.filter((e) => {
            const w = norm(e.n).split(/[\s-]+/);
            return q.every((t) => w.some((x) => x.startsWith(t)));
        });
    }

    /* ---------- the selection box under a name field ----------
       combo(input, opts) turns a text field into a search over the list: typing filters, only a click or Enter on a
       name saves - free text never goes anywhere, leaving the field puts back what was there.
       opts: names    [{ id, n }]
             current  id on this slot or null
             shown    the text the field shows when nobody types
             info(id) null = free, otherwise why that name is greyed out ("Platz 3")
             onPick(id), onClear() (optional: offers "Eintrag entfernen"), onNoMatch(query) (optional) */
    let openBox = null;
    function combo(input, opts) {
        const wrap = input.parentNode;
        input.setAttribute('role', 'combobox');
        input.setAttribute('aria-autocomplete', 'list');
        input.setAttribute('aria-expanded', 'false');
        input.classList.add('svp-nl-input');
        const boxId = input.id + '-nl';
        let box = null;
        let items = [];             /* [{ el, pick }] of the enabled entries, in screen order */
        let active = -1;

        function close() {
            if (box) box.remove();
            box = null;
            items = [];
            active = -1;
            input.setAttribute('aria-expanded', 'false');
            input.removeAttribute('aria-activedescendant');
            if (openBox && openBox.input === input) openBox = null;
        }
        function mark(n) {
            items.forEach((it, k) => it.el.classList.toggle('on', k === n));
            active = n;
            const it = items[n];
            if (it) {
                input.setAttribute('aria-activedescendant', it.el.id);
                it.el.scrollIntoView({ block: 'nearest' });
            }
        }
        function show() {
            const q = input.value === opts.shown ? '' : input.value;
            const hits = match(opts.names, q);
            input.classList.toggle('svp-nl-nomatch', !!q.trim() && !hits.length);
            if (!hits.length) {
                close();
                if (q.trim() && opts.onNoMatch) opts.onNoMatch(q.trim());
                return;
            }
            if (openBox && openBox.input !== input) openBox.close();
            if (!box) {
                box = document.createElement('div');
                box.className = 'svp-nl-box';
                box.id = boxId;
                box.setAttribute('role', 'listbox');
                /* a press inside the box must not take the focus away from the field: blur would close it first */
                box.addEventListener('mousedown', (e) => e.preventDefault());
                wrap.appendChild(box);
                input.setAttribute('aria-controls', boxId);
                input.setAttribute('aria-expanded', 'true');
                openBox = { input: input, close: close };
            }
            box.textContent = '';
            items = [];
            let n = 0;
            const add = (cls, html, pick, off) => {
                const el = document.createElement('div');
                el.className = 'svp-nl-opt' + cls;
                el.id = boxId + '-' + (n++);
                el.setAttribute('role', 'option');
                el.innerHTML = html;
                if (off) el.setAttribute('aria-disabled', 'true');
                else {
                    const it = { el: el, pick: pick };
                    el.addEventListener('click', () => { pick(); });
                    el.addEventListener('mousemove', () => mark(items.indexOf(it)));
                    items.push(it);
                }
                box.appendChild(el);
            };
            if (opts.onClear && !q) {
                add(' svp-nl-clear', '&#10005; Eintrag entfernen', () => { close(); input.blur(); opts.onClear(); }, false);
            }
            hits.forEach((e) => {
                const why = e.id === opts.current ? null : opts.info(e.id);
                const here = e.id === opts.current;
                add((here ? ' cur' : '') + (why ? ' off' : ''),
                    '<span class="svp-nl-n">' + esc(e.n) + '</span>' +
                    (why ? '<span class="svp-nl-why">' + esc(why) + '</span>' : here ? '<span class="svp-nl-why">hier</span>' : ''),
                    () => { close(); input.value = e.n; input.blur(); if (!here) opts.onPick(e.id); },
                    !!why);
            });
            /* with a query, the first free name is ready for Enter */
            mark(q && items.length ? 0 : -1);
        }

        input.addEventListener('focus', () => {
            /* the name on show is selected, so the first letter typed starts a search instead of editing it */
            try { input.select(); } catch (e) { }
            show();
            /* phones: the keyboard covers the lower half - bring the field up so the box has room under it */
            if (window.matchMedia && matchMedia('(max-width: 560px)').matches) {
                setTimeout(() => { if (document.activeElement === input) input.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 250);
            }
        });
        input.addEventListener('input', show);
        input.addEventListener('blur', () => {
            close();
            input.classList.remove('svp-nl-nomatch');
            input.value = opts.shown;
        });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (!box) { show(); return; }
                if (!items.length) return;
                const d = e.key === 'ArrowDown' ? 1 : -1;
                mark(active < 0 ? (d > 0 ? 0 : items.length - 1) : (active + d + items.length) % items.length);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (active >= 0 && items[active]) items[active].pick();
            } else if (e.key === 'Escape') {
                if (box) { e.preventDefault(); e.stopPropagation(); }
                input.blur();
            }
        });
        return { close: close };
    }

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    window.svpNamensliste = {
        TOKEN_RE: TOKEN_RE,
        isRef: isRef,
        page: page,
        takeHash: takeHash,
        storedKey: storedKey,
        link: link,
        fetchRow: fetchRow,
        sealWithKey: sealWithKey,
        openWithKey: openWithKey,
        open: open,
        load: load,
        norm: norm,
        match: match,
        combo: combo
    };
})();
