/* DocDo's data for other pages (Doc, 24.12.2026: "Wäre natürlich total cool, wenn man diese To-Dos gleich ins Tagebuch
   übernehmen würde"). Doc's own list only - table todo (supabase/migrations/20261102_todo.sql and after), read and written
   with his login through svp-auth.js (window.svpAuth: its publishable key and his session; nothing of either lives here).
   The same PostgREST requests and the same rules as DocDo itself (HTML/todo/index.html):
   - sub-items (parent_id), at most three levels; an item shows under its parent only while that one is open, or both are
     checked (shownUnder / parentOf there),
   - checking an item sends its open sub-items one level up, right after it; reopening a checked sub-item of a checked item
     puts it under the next open item above, or on top of its priority (toggle there),
   - a Wiedervorlage (wv_date) is due from its day on, until then it waits.
   Never the guest's list (todo_guest), never a surprise (private = true): pages that show these rows may be seen by others.
   window.docdoData = { LEVELS, PRIOS, load, save, tree, toggleChanges, byPos, dayOf, due, waiting } */
(function () {
    'use strict';
    const LEVELS = 3;
    const PRIOS = [1, 2, 3];
    // the newest columns first: a 400 = their SQL has not run yet, ask again without them (as DocDo does)
    const COLS = ['id,text,done,done_at,created_at,prio,pos,wv_date,private,parent_id', 'id,text,done,done_at,created_at,prio,pos,wv_date'];

    const ms = s => (s ? Date.parse(s) : 0);   // server and client write the timestamps differently (+00:00 / Z)
    const pad = n => String(n).padStart(2, '0');
    /* a timestamp as its day in local time, 'YYYY-MM-DD' ('' without one) */
    const dayOf = s => { const t = ms(s); if (!t) return ''; const d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
    /* an open WV item from its day on (day = 'YYYY-MM-DD'), and one still waiting */
    const due = (x, day) => !x.done && !!x.wv_date && x.wv_date <= day;
    const waiting = (x, day) => !x.done && !!x.wv_date && x.wv_date > day;
    const byPos = (a, b) => a.pos - b.pos || ms(b.created_at) - ms(a.created_at) || b.id - a.id;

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

    /* what ticking (or unticking) x changes - DocDo's toggle: [[item, new values], ...], x first */
    function toggleChanges(items, x) {
        const { parentOf, kidsOf } = tree(items);
        const changes = [[x, { done: !x.done, done_at: x.done ? null : new Date().toISOString() }]];
        const p = parentOf(x);
        if (x.done && p && p.done) {
            let home = parentOf(p);
            while (home && home.done) home = parentOf(home);
            const first = home && kidsOf(home).filter(k => !k.done).sort(byPos)[0];
            if (home) Object.assign(changes[0][1], { parent_id: home.id, pos: first ? first.pos - 1 : 0 });
            else {
                // on top of its priority, below the WV items there (DocDo's topPos)
                const group = items.filter(y => !y.done && y.prio === x.prio && !y.wv_date && y !== x && !parentOf(y));
                Object.assign(changes[0][1], { parent_id: null, pos: group.length ? Math.min(...group.map(y => y.pos)) - 1 : 0 });
            }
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

    window.docdoData = { LEVELS, PRIOS, load, save, tree, toggleChanges, byPos, dayOf, due, waiting };
})();
