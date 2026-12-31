/* DocDo's data for other pages (Doc, 24.12.2026: "Wäre natürlich total cool, wenn man diese To-Dos gleich ins Tagebuch
   übernehmen würde" - and the same evening: the diary is to be the only place where he makes to-dos). Doc's own list only -
   table todo (supabase/migrations/20261102_todo.sql and after), read and written with his login through svp-auth.js
   (window.svpAuth: its publishable key and his session; nothing of either lives here).
   The same PostgREST requests and the same rules as DocDo itself (HTML/todo/index.html):
   - sub-items (parent_id), at most three levels; an item shows under its parent only while that one is open, or both are
     checked (shownUnder / parentOf there); a sub-item has its parent's priority (the database holds to that),
   - checking an item sends its open sub-items one level up, right after it; reopening a checked sub-item of a checked item
     puts it under the next open item above, or on top of its priority (toggle there),
   - a new item goes on top of its priority (topPos), a Wiedervorlage is Prio 1 with a pos far above the rest (wvPos) and due
     from its day on; another priority makes a WV item or a sub-item a plain item of that priority (reprio, setWv there),
   - deleting is DocDo's DELETE (no soft delete there): the item goes with its checked sub-items, its open ones stay as plain
     items (the database's foreign key does the same).
   Never the guest's list (todo_guest), never a surprise (private = true): pages that show these rows may be seen by others.
   window.docdoData = { LEVELS, PRIOS, load, save, insert, remove, tree, toggleChanges, reprio, setWv, freshItem, freshWv,
                        freshKid, goneWith, level, byPos, topPos, wvPos, dayOf, due, waiting } */
(function () {
    'use strict';
    const LEVELS = 3;
    const PRIOS = [1, 2, 3];
    // the newest columns first: a 400 = their SQL has not run yet, ask again without them (as DocDo does)
    const COLS = ['id,text,done,done_at,created_at,prio,pos,wv_date,private,parent_id', 'id,text,done,done_at,created_at,prio,pos,wv_date'];
    const WV_BASE = -1e12;   // the pos of other items: small numbers or about -1.8e9 (-epoch seconds)

    const ms = s => (s ? Date.parse(s) : 0);   // server and client write the timestamps differently (+00:00 / Z)
    const pad = n => String(n).padStart(2, '0');
    /* a timestamp as its day in local time, 'YYYY-MM-DD' ('' without one) */
    const dayOf = s => { const t = ms(s); if (!t) return ''; const d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
    /* an open WV item from its day on (day = 'YYYY-MM-DD'), and one still waiting */
    const due = (x, day) => !x.done && !!x.wv_date && x.wv_date <= day;
    const waiting = (x, day) => !x.done && !!x.wv_date && x.wv_date > day;
    const byPos = (a, b) => a.pos - b.pos || ms(b.created_at) - ms(a.created_at) || b.id - a.id;
    const wvPos = s => { const [y, m, d] = s.split('-').map(Number); return WV_BASE + Date.UTC(y, m - 1, d) / 864e5; };

    /* a row as DocDo keeps it: priority 2 and its age as order when it has none, no WV, no parent */
    function norm(x) {
        if (!PRIOS.includes(x.prio)) x.prio = 2;
        if (typeof x.pos !== 'number') x.pos = -ms(x.created_at) / 1000;
        if (!x.wv_date) x.wv_date = null;
        x.parent_id = typeof x.parent_id === 'number' ? x.parent_id : null;
        x.private = x.private === true;
        return x;
    }

    /* PostgREST call that returns the touched rows, or throws (DocDo's send) */
    async function send(auth, path, method, body) {
        const opts = { method: method || 'GET', headers: { Prefer: 'return=representation' } };
        if (body !== undefined) opts.body = JSON.stringify(body);
        const res = await auth.api(path, opts);
        if (!res.ok) throw new Error(res.status === 401 || res.status === 403 ? 'Kein Zugriff mit diesem Konto' : 'HTTP ' + res.status);
        return res.json();
    }

    /* every open item, and every one checked or added since `from` (a Date) - the surprises left out */
    async function load(auth, from) {
        const since = '"' + from.toISOString() + '"';
        const where = '&or=' + encodeURIComponent('(done.is.false,done_at.gte.' + since + ',created_at.gte.' + since + ')') + '&order=id.asc&limit=5000';
        for (let k = 0; ; k++) {
            try {
                const rows = await send(auth, 'todo?select=' + COLS[k] + where);
                return rows.map(norm).filter(x => !x.private);
            } catch (e) {
                if (e.message !== 'HTTP 400' || k + 1 >= COLS.length) throw e;
            }
        }
    }

    /* the changes of one write, each [item, its new values], to the database - every one must come back, else it throws */
    async function save(auth, changes) {
        const rows = (await Promise.all(changes.map(([y, n]) => send(auth, 'todo?id=eq.' + y.id, 'PATCH', n)))).flat();
        if (rows.length < changes.length) throw new Error('nichts gespeichert');
        return rows;
    }
    /* a new row (freshItem / freshWv / freshKid): the stored one back, or it throws */
    async function insert(auth, fresh) {
        const rows = await send(auth, 'todo', 'POST', [fresh]);
        if (!rows.length) throw new Error('nichts gespeichert');
        return norm(rows[0]);
    }
    /* rows by id (goneWith says which) */
    async function remove(auth, ids) {
        const rows = await send(auth, 'todo?id=in.(' + ids.join(',') + ')', 'DELETE');
        if (!rows.length) throw new Error('nichts gelöscht');
        return rows;
    }

    /* who stands under whom in `items` (one list): DocDo's shownUnder / parentOf / kidsOf */
    function tree(items) {
        const byId = new Map(items.map(x => [x.id, x]));
        function shownUnder(x) {
            if (x.parent_id === null) return null;
            const p = byId.get(x.parent_id);
            return p && p !== x && (!p.done || x.done) ? p : null;
        }
        function parentOf(x) {
            const p = shownUnder(x);
            let up = p, n = 1;
            while (up && n <= LEVELS) { if (up === x) return null; up = shownUnder(up); n++; }
            return n > LEVELS ? null : p;
        }
        const kidsOf = p => items.filter(y => y.parent_id === p.id && parentOf(y) === p);
        return { parentOf, kidsOf };
    }
    /* x's level as the database counts it (1 = a plain item), through checked items too (DocDo's dbLevel) */
    function level(items, x) {
        const byId = new Map(items.map(y => [y.id, y]));
        let n = 1;
        for (let y = x; y && y.parent_id !== null && n <= LEVELS; n++) y = byId.get(y.parent_id);
        return n;
    }
    /* on top of priority `prio`, below the WV items there (DocDo's topPos) */
    function topPos(items, prio, except) {
        const { parentOf } = tree(items);
        const group = items.filter(y => !y.done && y.prio === prio && !y.wv_date && y !== except && !parentOf(y));
        return group.length ? Math.min(...group.map(y => y.pos)) - 1 : 0;
    }

    /* new rows as DocDo makes them: a plain one on top of its priority, a WV one, a sub-item at the end of its item's list */
    const freshItem = (items, text, prio) => { prio = PRIOS.includes(prio) ? prio : 2; return { text, prio, pos: topPos(items, prio) }; };
    const freshWv = (text, day) => ({ text, prio: 1, pos: wvPos(day), wv_date: day });
    function freshKid(items, p, text) {
        const sibs = items.filter(y => y.parent_id === p.id);
        return { text, prio: p.prio, parent_id: p.id, pos: sibs.length ? Math.max(...sibs.map(y => y.pos)) + 1 : 0 };
    }

    /* what ticking (or unticking) x changes - DocDo's toggle: [[item, new values], ...], x first */
    function toggleChanges(items, x) {
        const { parentOf, kidsOf } = tree(items);
        const changes = [[x, { done: !x.done, done_at: x.done ? null : new Date().toISOString() }]];
        const p = parentOf(x);
        if (x.done && p && p.done) {
            let home = parentOf(p);
            while (home && home.done) home = parentOf(home);
            const first = home && kidsOf(home).filter(k => !k.done).sort(byPos)[0];
            Object.assign(changes[0][1], home ? { parent_id: home.id, pos: first ? first.pos - 1 : 0 } : { parent_id: null, pos: topPos(items, x.prio, x) });
        }
        const up = parentOf(x);
        if (!x.done) {
            const open = kidsOf(x).filter(k => !k.done).sort(byPos);
            if (open.length) {
                const sibs = up ? kidsOf(up).filter(y => !y.done) : items.filter(y => !y.done && y.prio === x.prio && !parentOf(y));
                const after = sibs.filter(y => y !== x && y.pos > x.pos).map(y => y.pos);
                const gap = (after.length ? Math.min(...after) : x.pos + open.length + 1) - x.pos;
                open.forEach((k, i) => changes.push([k, { parent_id: up ? up.id : null, pos: x.pos + gap * (i + 1) / (open.length + 1) }]));
            }
        }
        return changes;
    }
    /* x into priority `prio`, on top of it: a WV item or a sub-item becomes a plain item of it (DocDo's reprio); null = no change */
    function reprio(items, x, prio) {
        if (x.prio === prio && !x.wv_date && x.parent_id === null) return null;
        const next = { prio, pos: topPos(items, prio, x) };
        if (x.wv_date) next.wv_date = null;
        if (x.parent_id !== null) next.parent_id = null;
        return next;
    }
    /* x comes back on `day`: Prio 1 with the WV pos, open again; a sub-item becomes a plain item for that (DocDo's setWv) */
    function setWv(x, day) {
        const next = { prio: 1, pos: wvPos(day), wv_date: day, done: false, done_at: null };
        if (x.parent_id !== null) next.parent_id = null;
        return next;
    }
    /* deleting x: it goes with its checked sub-items (any level), its open ones stay as plain items (DocDo's goneWith) */
    function goneWith(items, x) {
        const gone = [x], freed = [];
        for (let i = 0; i < gone.length; i++)
            for (const k of items) if (k.parent_id === gone[i].id && !gone.includes(k) && !freed.includes(k)) (k.done ? gone : freed).push(k);
        return { gone, freed };
    }

    window.docdoData = { LEVELS, PRIOS, load, save, insert, remove, tree, toggleChanges, reprio, setWv, freshItem, freshWv, freshKid,
        goneWith, level, byPos, topPos, wvPos, dayOf, due, waiting };
})();
