/* buch-os5.js — widgets of the book Mathematik · Oberschule 5 (js/buch.js; SVG helpers Buch.geo from js/buch-geometrie.js,
 * which must be loaded first). Every name ends in os5. The book also uses widgets of the Gymnasium 5 book (js/buch-gy5.js)
 * and the cube building of the Oberschule 6 book (js/buch-os6.js) instead of copying them.
 *   titelbildos5    the cover: a cube in the oblique view with its net, a circle in thirds, a mirrored butterfly,
 *                   Babylonian wedges for 2026 and a number line
 *   zahlenstrahlos5 natural numbers on the number line: steps of 1, 10, 100 … 100 000; explore (drag the point) or read a
 *                   marked number and type it (data-mode="lesen", data-s, data-a)
 *   schriftlichos5  written addition, subtraction (Ergänzen or Entbündeln), multiplication and division by one digit, step by
 *                   step, also with decimals; estimate and check at the end (data-op="+|−|·|:", data-a, data-b, data-way, data-hero)
 *   vorrangos5      order of operations step by step for preset or typed terms: brackets, then · and :, then from the left (data-terms)
 *   zehnerpotenzos5 powers of ten (count the zeros) and a power of ten split off a number, with the calculator display (data-mode, data-n, data-v)
 *   quadratos5      square numbers as tiles and square roots: does a number of tiles make a square? (data-mode, data-n, data-v, data-hero)
 *   probierenos5    equations and inequalities with natural numbers solved by trying, the inverse operation at the end (data-p)
 *   teilbarkeitos5  divisibility by 2, 3, 4, 5, 6, 9 and 10 with the reason (last digits, digit sum), all divisors, prime or not (data-v)
 *   bruchteilos5    z/n of a quantity: the whole in n groups of tokens, z of them lit (data-z, data-n, data-g, data-kind, data-hero)
 *   halbesos5       two fractions as strips with the mark for one half, compared by reasoning: same denominator, same numerator,
 *                   one half, one whole, the missing piece (data-a, data-b)
 *   rundenos5       rounding decimals on a zoomed number line between the two possible results (data-v, data-p="e|z|h", data-hero)
 *   wuerfelnetzos5  tap six squares: a cube is rolled over them, a net when every square gets its own face; die numbers and
 *                   colours for opposite faces, how many of the 11 nets were found (data-start, data-hero)
 *   bandos5         band ornaments from circles and rectangles: a motif translated, reflected at upright axes or at a level axis
 *                   (data-motif, data-op, data-hero)
 *   zahlzeichenos5  counting before digits: notches on a tally stick with the tally sheet in fives, Babylonian wedges in base 60
 *                   (data-mode="kerbholz|babylon", data-n, data-v, data-hero)
 * Colours of drawn parts go into style="" (never fill=""), so js/farbschema.js can translate them — except on the cover,
 * which is dark in every scheme and keeps its colours through presentation attributes, like the other covers.
 * Looks: the general classes of js/buch.css (b-ctrls, b-two, b-svgbox, g-svg, b-out) and the section "Oberschule 5".
 */
(function () {
    'use strict';
    const B = window.Buch;
    const { fmt, math, seg, div, range } = B;
    const { f1, line, handle, dragSVG } = B.geo;
    const W = B.widget;
    const LAM = '#F5C242', CY = '#7fd8ee', PHI = '#A0C85A', RED = '#e2665a', VIO = '#b8a4f2', TXT = '#e8edf5', DIM = '#8fa3bd';
    let uid = 0;

    /* ---------- small helpers ---------- */
    // digits in groups of three with a narrow no-break space: 4 738 216 (as in js/buch-gy5.js)
    const grp = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
    const svg = (w, h, label, body) => '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" style="max-width:100%;height:auto" role="img" aria-label="' + label + '">' + body + '</svg>';
    const T = (x, y, s, cls, anchor, st) => '<text class="' + (cls || 'g-lab') + '" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (anchor || 'middle') + '"' + (st ? ' style="' + st + '"' : '') + '>' + s + '</text>';
    const rect = (x, y, w, h, st) => '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" style="' + st + '"/>';
    const rgba = (c, a) => { const n = parseInt(c.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; };
    const area = (c, a, w) => 'fill:' + rgba(c, a) + ';stroke:' + c + ';stroke-width:' + (w || 1.6) + ';stroke-linejoin:round';
    const isHero = box => box.dataset.hero != null;
    // the decimal separator: a point in the English editions, a comma everywhere else
    const DP = B.en || B.dot ? '.' : ',';   // decimal point also where Buch.dot is set (Chinese editions)
    // the signs of British (× ÷) and French and Portuguese (×) schools where an edition shows a sign the dictionary cannot reach (input values, a lone sign)
    // English and Dari (Afghan books write × and ÷) get × and ÷ for · and :
    const SIGN = t => (B.en || B.lang === 'prs' || B.lang === 'ar') ? String(t).replace(/·/g, '×').replace(/:/g, '÷') : (B.lang === 'fr' || B.lang === 'pt') ? String(t).replace(/·/g, '×') : t;
    // hero mode (chapter opener): only the picture, centred
    function heroOnly(box, pic, hide, maxW) {
        if (!isHero(box)) return false;
        hide.forEach(e => { if (e) e.style.display = 'none'; });
        if (pic.parentNode && pic.parentNode.classList.contains('b-two')) pic.parentNode.style.display = 'block';
        pic.style.maxWidth = (maxW || 320) + 'px'; pic.style.margin = '0 auto';
        return true;
    }
    // a row of buttons; onClick(key, button)
    function buttons(parent, list, onClick) {
        const box = div(parent, 'b-ctrls');
        box.innerHTML = list.map(([k, l, cls]) => '<button type="button" class="b-btn' + (cls ? ' ' + cls : '') + '" data-a="' + k + '">' + l + '</button>').join('');
        box.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) onClick(b.dataset.a, b); });
        return box;
    }
    // a text field with a label and a check button; onCheck(value) returns true/false or null (nothing to judge)
    function askRow(parent, label, ph, onCheck) {
        const row = div(parent, 'b-ctrls');
        const id = 'os5-in-' + (++uid);
        row.innerHTML = '<label class="b-ctrl" for="' + id + '">' + label + '</label><input class="b-in os5-in" id="' + id + '" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="' + (ph || '') + '">' +
            '<button type="button" class="b-btn">Prüfen</button><span class="b-fb" aria-live="polite"></span>';
        const inp = row.querySelector('input'), fb = row.querySelector('.b-fb');
        const go = () => {
            const ok = onCheck(inp.value);
            if (ok == null) { fb.className = 'b-fb'; fb.innerHTML = ''; return; }
            inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok);
            fb.className = 'b-fb ' + (ok ? 'ok' : 'bad');
            fb.innerHTML = (ok ? B.icon.ok + ' richtig' : B.icon.bad + ' noch nicht');
        };
        row.querySelector('button').addEventListener('click', go);
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
        return { row, inp, reset() { inp.value = ''; inp.classList.remove('ok', 'bad'); fb.className = 'b-fb'; fb.innerHTML = ''; } };
    }
    // a whole number as typed: "4 730", "4.730", "4730" → 4730 (NaN otherwise)
    const whole = s => { const t = String(s).replace(/[\s .]/g, ''); return /^\d+$/.test(t) ? parseInt(t, 10) : NaN; };

    /* ---------- the cover ---------- */
    W('titelbildos5', function (box) {
        const Wd = 600, Ht = 850;
        let grid = '';
        for (let x = 0; x <= Wd; x += 50) grid += '<line x1="' + x + '" y1="300" x2="' + x + '" y2="' + Ht + '" />';
        for (let y = 300; y <= Ht; y += 50) grid += '<line x1="0" y1="' + y + '" x2="' + Wd + '" y2="' + y + '" />';
        // presentation attributes, not style="": js/farbschema.js leaves them alone, the cover stays dark in every scheme
        const A = css => css.split(';').filter(Boolean).map(kv => { const k = kv.indexOf(':'); return ' ' + kv.slice(0, k).trim() + '="' + kv.slice(k + 1).trim() + '"'; }).join('');
        const pth = (d, css) => '<path d="' + d + '"' + A(css) + '/>';
        const P2 = list => 'M' + list.map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L');
        const closed = list => P2(list) + ' Z';
        const glow = (d, c, w, dash) => pth(d, 'stroke:' + c + ';stroke-width:12;stroke-opacity:0.12;fill:none;stroke-linejoin:round;stroke-linecap:round') +
            pth(d, 'stroke:' + c + ';stroke-width:' + (w || 3) + ';fill:none;stroke-linejoin:round;stroke-linecap:round' + (dash ? ';stroke-dasharray:' + dash : ''));
        let art = '';
        // a cube in the oblique view: depth at 45°, shortened by half; hidden edges dashed
        const e = 130, k = 0.5 * e * Math.SQRT1_2, O = [64, 606];
        const P = (x, y, z) => [O[0] + x * e + y * k, O[1] - z * e - y * k];
        art += pth(closed([P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(0, 0, 1)]), 'fill:' + CY + ';fill-opacity:0.10;stroke:none');
        art += pth(closed([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)]), 'fill:' + CY + ';fill-opacity:0.16;stroke:none');
        art += pth(closed([P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), P(1, 0, 1)]), 'fill:' + CY + ';fill-opacity:0.06;stroke:none');
        [[P(0, 1, 0), P(1, 1, 0)], [P(0, 1, 0), P(0, 1, 1)], [P(0, 0, 0), P(0, 1, 0)]].forEach(([p, q]) => { art += pth(P2([p, q]), 'stroke:' + CY + ';stroke-opacity:0.55;stroke-width:2;stroke-dasharray:8 7;fill:none'); });
        art += glow(closed([P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(0, 0, 1)]), CY, 2.6);
        art += glow(P2([P(0, 0, 1), P(0, 1, 1), P(1, 1, 1), P(1, 1, 0), P(1, 0, 0)]), CY, 2.6) + glow(P2([P(1, 0, 1), P(1, 1, 1)]), CY, 2.6);
        // its net: the cross of six squares
        const u = 28, N0 = [300, 362];
        [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]].forEach(([c, r]) => {
            const x = N0[0] + c * u, y = N0[1] + r * u;
            art += '<rect x="' + x + '" y="' + y + '" width="' + u + '" height="' + u + '"' + A('fill:' + VIO + ';fill-opacity:0.16;stroke:' + VIO + ';stroke-width:2') + '/>';
        });
        // a circle in thirds, two of them lit
        const M = [472, 424], r = 70;
        for (let i = 0; i < 3; i++) {
            const a0 = -Math.PI / 2 + i * 2 * Math.PI / 3, a1 = a0 + 2 * Math.PI / 3;
            const p0 = [M[0] + r * Math.cos(a0), M[1] + r * Math.sin(a0)], p1 = [M[0] + r * Math.cos(a1), M[1] + r * Math.sin(a1)];
            if (i < 2) art += pth('M' + M[0] + ' ' + M[1] + ' L' + f1(p0[0]) + ' ' + f1(p0[1]) + ' A' + r + ' ' + r + ' 0 0 1 ' + f1(p1[0]) + ' ' + f1(p1[1]) + ' Z', 'fill:' + LAM + ';fill-opacity:' + (0.2 + 0.08 * i) + ';stroke:none');
            art += pth(P2([M, p0]), 'stroke:' + LAM + ';stroke-opacity:0.6;stroke-width:1.6;fill:none');
        }
        art += glow('M' + (M[0] - r) + ' ' + M[1] + ' a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0 a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0 Z', LAM, 3);
        // a butterfly and its mirror image at a dashed axis
        const ax = 470, wing = [[ax - 3, 540], [ax - 40, 508], [ax - 82, 520], [ax - 88, 555], [ax - 60, 585], [ax - 14, 594], [ax - 50, 610], [ax - 66, 648], [ax - 40, 670], [ax - 6, 648]];
        art += glow('M' + ax + ' 494 L' + ax + ' 690', PHI, 2, '9 9');
        art += pth(closed(wing), 'fill:' + PHI + ';fill-opacity:0.14;stroke:none') + glow(closed(wing), PHI, 2.6);
        const img = wing.map(p => [2 * ax - p[0], p[1]]);
        art += pth(closed(img), 'fill:' + PHI + ';fill-opacity:0.14;stroke:none') + glow(closed(img), PHI, 2.6);
        // Babylonian wedges for 2026 = 33 · 60 + 46
        const keil = (x, y) => pth('M' + (x - 6) + ' ' + y + ' L' + (x + 6) + ' ' + y + ' L' + x + ' ' + (y + 9) + ' Z', 'fill:' + LAM + ';stroke:' + LAM + ';stroke-width:1') +
            pth('M' + x + ' ' + (y + 5) + ' L' + x + ' ' + (y + 24), 'stroke:' + LAM + ';stroke-width:2.4;stroke-linecap:round;fill:none');
        const haken = (x, y) => pth('M' + (x + 14) + ' ' + (y - 9) + ' L' + x + ' ' + y + ' L' + (x + 14) + ' ' + (y + 9), 'stroke:' + LAM + ';stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;fill:none') +
            pth('M' + (x - 1) + ' ' + y + ' L' + (x + 7) + ' ' + (y - 5) + ' L' + (x + 7) + ' ' + (y + 5) + ' Z', 'fill:' + LAM + ';stroke:none');
        const digit = (v, x, y) => {
            let s = '', xx = x;
            for (let i = 0; i < Math.floor(v / 10); i++) { s += haken(xx, y + 12); xx += 17; }
            const ones = v % 10, rows = ones > 3 ? 2 : 1, per = Math.ceil(ones / rows);
            for (let i = 0; i < ones; i++) s += keil(xx + 5 + (i % per) * 11, y + (rows > 1 ? Math.floor(i / per) * 14 - 6 : 0));
            return s;
        };
        art += digit(33, 66, 650) + digit(46, 166, 650);
        // a number line along the bottom
        const NL = 736;
        art += glow('M30 ' + NL + ' L570 ' + NL, '#ffffff', 2.2);
        for (let i = 0; i <= 10; i++) art += pth('M' + (50 + 50 * i) + ' ' + (NL - (i % 5 ? 8 : 14)) + ' L' + (50 + 50 * i) + ' ' + (NL + (i % 5 ? 8 : 14)), 'stroke:#ffffff;stroke-opacity:0.7;stroke-width:2');
        [[400, NL], M].forEach(p => { art += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="6" fill="#fff"/><circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="13" fill="#fff" fill-opacity="0.12"/>'; });
        const id = 'to5' + (++uid);
        box.innerHTML = '<svg viewBox="0 0 ' + Wd + ' ' + Ht + '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Titelbild: ein Würfel im Schrägbild und sein Netz, ein Kreis mit zwei farbigen Dritteln, ein gespiegelter Schmetterling, babylonische Keilschrift-Zahlen und ein Zahlenstrahl">' +
            '<defs><linearGradient id="' + id + '-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.42" stop-color="#fff" stop-opacity="1"/>' +
            '<stop offset="0.88" stop-color="#fff" stop-opacity="1"/><stop offset="0.97" stop-color="#fff" stop-opacity="0.15"/></linearGradient>' +
            '<mask id="' + id + '-mask"><rect width="' + Wd + '" height="' + Ht + '" fill="url(#' + id + '-fade)"/></mask></defs>' +
            '<g mask="url(#' + id + '-mask)"><g stroke="#7fd8ee" stroke-opacity="0.07" stroke-width="1">' + grid + '</g>' + art + '</g></svg>';
    });

    /* ---------- natural numbers on the number line ---------- */
    const STEPS = [[1, '1'], [10, '10'], [100, '100'], [1000, '1 000'], [10000, '10 000'], [100000, '100 000']];
    W('zahlenstrahlos5', function (box) {
        const S = { s: +(box.dataset.s || 100), a: +(box.dataset.a || 4000), k: 6, mode: box.dataset.mode || 'erkunden', q: null };
        const ctr = div(box, 'b-ctrls');
        seg(ctr, [['erkunden', 'Erkunden'], ['lesen', 'Ablesen']], S.mode, v => { S.mode = v; if (v === 'lesen') neu(); render(); }, 'Modus');
        const c2 = div(box, 'b-ctrls');
        const stepSeg = seg(c2, STEPS.map(([v, l]) => [v, 'Schritt ' + l]), S.s, v => { S.s = +v; S.a = Math.floor(S.a / (10 * S.s)) * 10 * S.s; render(); }, 'Einteilung');
        const pic = div(box, 'b-svgbox g-svg');
        const ask = askRow(box, 'Welche Zahl ist markiert?', 'Zahl', v => { const n = whole(v); if (isNaN(n)) return null; S.q.done = n === S.a + S.k * S.s; render(); return S.q.done; });
        const acts = buttons(box, [['neu', 'Neue Aufgabe', 'b-go']], () => { neu(); render(); });
        const out = div(box, 'b-out');
        const help = div(box, 'b-help', '');
        heroOnly(box, pic, [ctr, c2, ask.row, acts, out, help], 420);
        const X0 = 40, X1 = 520, Y = 70, dx = (X1 - X0) / 10;
        dragSVG(pic, (i, x) => { if (S.mode !== 'erkunden') return; S.k = clamp(Math.round((x - X0) / dx), 0, 10); render(); });
        function neu() {
            S.s = STEPS[rnd(1, 4)][0];
            S.a = rnd(1, 40) * 10 * S.s;
            S.k = [1, 2, 3, 4, 6, 7, 8, 9][rnd(0, 7)];
            S.q = { done: false };
            stepSeg.set(S.s); ask.reset();
        }
        function render() {
            const lesen = S.mode === 'lesen';
            if (!isHero(box)) {
                c2.style.display = lesen ? 'none' : '';
                ask.row.style.display = acts.style.display = lesen ? '' : 'none';
            }
            const v = S.a + S.k * S.s;
            let s = line([X0 - 22, Y], [X1 + 26, Y], 'stroke:' + TXT + ';stroke-width:2');
            s += '<path d="M' + (X1 + 26) + ' ' + (Y - 6) + ' L' + (X1 + 36) + ' ' + Y + ' L' + (X1 + 26) + ' ' + (Y + 6) + ' Z" style="fill:' + TXT + '"/>';
            for (let i = 0; i <= 10; i++) {
                const x = X0 + i * dx, big = i % 5 === 0;
                s += line([x, Y - (big ? 13 : 8)], [x, Y + (big ? 13 : 8)], 'stroke:' + TXT + ';stroke-width:' + (big ? 2 : 1.3));
                if (i === 0 || i === 10 || (i === 5 && !lesen)) s += T(x, Y + 36, grp(S.a + i * S.s), 'g-val');
            }
            const x = X0 + S.k * dx;
            if (lesen) s += '<path d="M' + f1(x) + ' ' + (Y - 16) + ' L' + f1(x - 8) + ' ' + (Y - 30) + ' L' + f1(x + 8) + ' ' + (Y - 30) + ' Z" style="fill:' + LAM + '"/>' +
                (S.q && S.q.done ? T(x, Y - 38, grp(v), 'g-pt', 'middle', 'fill:' + PHI) : T(x, Y - 38, '?', 'g-pt', 'middle', 'fill:' + LAM));
            else s += T(x, Y - 26, grp(v), 'g-pt', 'middle', 'fill:' + LAM) + handle([x, Y], 0, LAM);
            pic.innerHTML = svg(570, 120, 'Zahlenstrahl von ' + grp(S.a) + ' bis ' + grp(S.a + 10 * S.s), s);
            help.textContent = lesen ? 'Zähle die Striche ab der linken Zahl. Wie groß ist ein Schritt von Strich zu Strich?' : 'Zieh den Punkt über den Zahlenstrahl. Je weiter rechts, desto größer die Zahl.';
            if (lesen) {
                out.innerHTML = S.q && S.q.done
                    ? '<p class="g-ok">Richtig: ' + grp(S.a) + ' + ' + S.k + ' · ' + grp(S.s) + ' = ' + grp(v) + '</p><p class="g5-dim">Von ' + grp(S.a) + ' bis ' + grp(S.a + 10 * S.s) + ' sind es 10 Schritte, einer ist ' + grp(S.s) + ' groß.</p>'
                    : '<p>Links steht ' + grp(S.a) + ', rechts ' + grp(S.a + 10 * S.s) + '. Dazwischen liegen 10 gleich große Schritte.</p>';
                return;
            }
            out.innerHTML = '<p class="g5-big">' + grp(v) + '</p>' +
                '<p>Ein Schritt von Strich zu Strich ist <b>' + grp(S.s) + '</b>. Der Punkt liegt ' + S.k + (+S.k === 1 ? ' Schritt' : ' Schritte') + ' rechts von ' + grp(S.a) + '.</p>' +
                (S.s === 1 ? '<p class="g5-dim">Vorgänger ' + (v ? grp(v - 1) : '–') + ', Nachfolger ' + grp(v + 1) + '.</p>' :
                    '<p class="g5-dim">Die Zahl liegt zwischen ' + grp(v - S.s) + ' und ' + grp(v + S.s) + '.</p>');
        }
        if (S.mode === 'lesen') neu();
        render();
    });

    /* ---------- written arithmetic, step by step: + − · : ---------- */
    const PLACE = { '-3': 'Tausendstel', '-2': 'Hundertstel', '-1': 'Zehntel', '0': 'Einer', '1': 'Zehner', '2': 'Hunderter', '3': 'Tausender',
        '4': 'Zehntausender', '5': 'Hunderttausender', '6': 'Millionen', '7': 'Zehnmillionen', '8': 'Hundertmillionen', '9': 'Milliarden' };
    // a number as typed ("1 234,5") → { i: '1234', f: '5' }; null if it is none
    function dnum(t) {
        const m = String(t).replace(/[\s ]/g, '').replace('.', ',').match(/^(\d+)(?:,(\d*))?$/);
        return m ? { i: m[1].replace(/^0+(?=\d)/, ''), f: m[2] || '' } : null;
    }
    const dshow = x => grp(x.i) + (x.f ? DP + x.f : '');
    const scaled = (x, d) => parseInt(x.i + x.f.padEnd(d, '0'), 10);              // the value in units of 10^-d
    function unscale(n, d) {                                                        // 14700, 3 → "14,7"
        if (!d) return grp(n);
        const s = String(n).padStart(d + 1, '0'), f = s.slice(-d).replace(/0+$/, '');
        return grp(s.slice(0, -d)) + (f ? DP + f : '');
    }
    // for an estimate: two leading digits for numbers from 100 on (4 738 → 4 700), tens below, decimals to whole numbers
    const rough = v => v < 10 || v % 1 ? Math.round(v) : Math.round(v / Math.pow(10, Math.max(1, String(Math.floor(v)).length - 2))) * Math.pow(10, Math.max(1, String(Math.floor(v)).length - 2));
    // one significant digit (352 → 400, 23 → 20, 0,02 → 0,02) for the estimate of a product
    const lead = v => v < 1 ? +v.toPrecision(1) : v < 10 ? Math.round(v) : Math.round(v / Math.pow(10, String(Math.floor(v)).length - 1)) * Math.pow(10, String(Math.floor(v)).length - 1);
    const val = x => parseFloat(x.i + '.' + (x.f || '0'));
    const est = x => Number.isInteger(x) ? grp(x) : String(+x.toFixed(6)).replace('.', DP);   // an estimate below 1 keeps its decimals

    // the sheet of a written calculation: rows of cells; a cell keeps its texts with the step they appear in,
    // plus the steps from which it is struck through (x), carries a comma (ck) or a line above (line)
    function Sheet(C) { this.C = C; this.rows = []; }
    Sheet.prototype.row = function (cls) { const r = { cls: cls || '', c: {} }; this.rows.push(r); return r; };
    const cell = (r, k) => r.c[k] || (r.c[k] = { v: [], cls: '' });
    function put(r, k, t, s, cls) { const c = cell(r, k); c.v.push([s || 0, String(t)]); if (cls) c.cls = cls; return c; }
    function lineAt(r, from, to, s) { for (let k = from; k <= to; k++) cell(r, k).line = s || 0; }
    function sheetHtml(sh, step, right) {
        let h = '<table class="os5-calc">';
        sh.rows.forEach((r, ri) => {
            h += '<tr' + (r.cls ? ' class="' + r.cls + '"' : '') + '>';
            for (let k = 0; k < sh.C; k++) {
                const c = r.c[k], cls = [];
                let t = '';
                if (c) {
                    const vis = c.v.filter(v => v[0] <= step);
                    if (vis.length) { t = vis[vis.length - 1][1]; if (step > 0 && vis[vis.length - 1][0] === step) cls.push('os5-new'); }
                    if (c.cls) cls.push(c.cls);
                    if (c.line != null && c.line <= step) cls.push('os5-l');
                    if (c.x != null && c.x <= step) cls.push('os5-x');
                    if (c.ck != null && c.ck <= step && t) cls.push('os5-ck');
                }
                h += '<td' + (cls.length ? ' class="' + cls.join(' ') + '"' : '') + '>' + t + '</td>';
            }
            if (right != null) h += ri === 0 ? '<td class="os5-r">' + right + '</td>' : '<td></td>';
            h += '</tr>';
        });
        return h + '</table>';
    }
    // the digit of x at place p (p < 0: after the comma); null where x has no digit
    const digAt = (x, p) => p >= 0 ? (p < x.i.length ? +x.i[x.i.length - 1 - p] : null) : (-p <= x.f.length ? +x.f[-p - 1] : null);
    // the two numbers of an addition or subtraction, written place under place (col(p) for place p)
    function twoRows(sh, a, b, d, col, rA, rB) {
        [[rA, a], [rB, b]].forEach(([r, x]) => {
            for (let p = -d; p < x.i.length; p++) {
                const v = digAt(x, p), c = put(r, col(p), v == null ? 0 : v, 0, v == null ? 'os5-dim' : '');
                if (p === 0 && d) c.ck = 0;
            }
        });
    }
    function buildAdd(a, b) {
        const d = Math.max(a.f.length, b.f.length), top = Math.max(a.i.length, b.i.length);
        const C = 2 + top + d, col = p => 1 + top - p;                       // col(top) = 1 for the last carry
        const sh = new Sheet(C), rA = sh.row(), rB = sh.row(), rC = sh.row('os5-carry'), rR = sh.row();
        twoRows(sh, a, b, d, col, rA, rB);
        put(rB, 0, '+', 0); lineAt(rR, 0, C - 1, 0);
        const text = ['Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer' + (d ? ', Komma unter Komma. Fehlende Stellen hinter dem Komma füllst du mit Nullen auf' : '') + '. Gerechnet wird von rechts nach links.'];
        let carry = 0, s = 0;
        for (let p = -d; p < top; p++) {
            const x = digAt(a, p) || 0, y = digAt(b, p) || 0, sum = x + y + carry;
            s++;
            const c = put(rR, col(p), sum % 10, s); if (p === 0 && d) c.ck = s;
            if (sum >= 10) put(rC, col(p + 1), Math.floor(sum / 10), s);
            text.push('<b>' + PLACE[p] + ':</b> ' + x + ' + ' + y + (carry ? ' + ' + carry + ' (Übertrag)' : '') + ' = ' + sum + '. Schreibe ' + (sum % 10) +
                (sum >= 10 ? ' und übertrage ' + Math.floor(sum / 10) + ' in die nächste Spalte.' : '.'));
            carry = Math.floor(sum / 10);
        }
        if (carry) { s++; put(rR, col(top), carry, s); text.push('Der letzte Übertrag ' + carry + ' kommt vorn ins Ergebnis.'); }
        const R = scaled(a, d) + scaled(b, d), ea = rough(val(a)), eb = rough(val(b));
        return { sh, n: s, text, res: dshow(a) + ' + ' + dshow(b) + ' = ' + unscale(R, d),
            note: 'Überschlag: ' + grp(ea) + ' + ' + grp(eb) + ' = ' + grp(ea + eb) + '. Probe: ' + unscale(R, d) + ' − ' + dshow(b) + ' = ' + dshow(a) + '.' };
    }
    function buildSub(a, b, way) {
        const d = Math.max(a.f.length, b.f.length), va = scaled(a, d), vb = scaled(b, d);
        if (vb > va) return { err: 'Die zweite Zahl ist größer als die erste. In den natürlichen Zahlen geht diese Subtraktion nicht.' };
        const top = Math.max(a.i.length, b.i.length), C = 1 + top + d, col = p => top - p;
        const ent = way === 'ent', sh = new Sheet(C);
        const rE = ent ? sh.row('os5-carry') : null, rA = sh.row(), rB = sh.row(), rC = ent ? null : sh.row('os5-carry'), rR = sh.row();
        twoRows(sh, a, b, d, col, rA, rB);
        put(rB, 0, '−', 0); lineAt(rR, 0, C - 1, 0);
        const R = va - vb, hp = Math.max(0, String(R).length - 1 - d);                 // the highest place of the result
        const text = ['Schreibe die Zahlen stellengerecht untereinander' + (d ? ', Komma unter Komma' : '') + '. Gerechnet wird von rechts nach links' +
            (ent ? ', beim Entbündeln tauschst du 1 der nächsten Stelle gegen 10.' : ', beim Ergänzen fragst du: Wie viel fehlt von der unteren bis zur oberen Zahl?')];
        let s = 0, carry = 0;
        const tv = {};
        for (let p = -d; p < top; p++) tv[p] = digAt(a, p) || 0;
        for (let p = -d; p < top; p++) {
            const y = digAt(b, p) || 0;
            let r, t = '<b>' + PLACE[p] + ':</b> ';
            s++;
            if (!ent) {
                const x = tv[p], bb = y + carry;
                if (carry) t += y + ' + 1 (Übertrag) = ' + bb + '. ';
                if (bb <= x) { r = x - bb; t += 'Von ' + bb + ' bis ' + x + ' sind ' + r + '.'; carry = 0; }
                else { r = x + 10 - bb; t += 'Von ' + bb + ' bis ' + (x + 10) + ' sind ' + r + '. Übertrag 1 in die nächste Spalte.'; put(rC, col(p + 1), 1, s); carry = 1; }
            } else {
                if (tv[p] < y) {
                    let q = p + 1; while (tv[q] === 0) q++;
                    const mark = k => { put(rE, col(k), tv[k], s); const c = cell(rA, col(k)); if (c.x == null) c.x = s; };
                    const chain = [];
                    tv[q]--; mark(q);
                    for (let k = q - 1; k > p; k--) { tv[k] = 9; mark(k); }
                    for (let k = q; k > p; k--) chain.push('1 ' + PLACE[k].replace(/Millionen$/, 'Million') + ' → 10 ' + PLACE[k - 1]);
                    t += tv[p] + ' ist kleiner als ' + y + '. Entbündle: ' + chain.join(', dann ') + '. ';
                    tv[p] += 10; mark(p);
                }
                r = tv[p] - y; t += tv[p] + ' − ' + y + ' = ' + r + '.';
            }
            if (p <= hp) { const c = put(rR, col(p), r, s); if (p === 0 && d) c.ck = s; }
            else t += ' Eine Null ganz vorn schreibt man nicht.';
            text.push(t);
        }
        const ea = rough(val(a)), eb = rough(val(b));
        return { sh, n: s, text, res: dshow(a) + ' − ' + dshow(b) + ' = ' + unscale(R, d),
            note: 'Überschlag: ' + grp(ea) + ' − ' + grp(eb) + ' = ' + grp(Math.max(0, ea - eb)) + '. Probe: ' + unscale(R, d) + ' + ' + dshow(b) + ' = ' + dshow(a) + '.' };
    }
    function buildMul(a, b) {
        if (b.f) return { err: 'Der zweite Faktor muss hier eine natürliche Zahl sein. Tausche die Faktoren, wenn nötig.' };
        const da = a.f.length, A = a.i + a.f, Bd = b.i, na = A.length, nb = Bd.length;
        if (na > 7 || nb > 3) return { err: 'Bitte höchstens sieben Ziffern im ersten und drei im zweiten Faktor.' };
        const C = na + nb + 2, R = na + nb + 1, sh = new Sheet(C), rT = sh.row();
        [...A].forEach((ch, k) => { const c = put(rT, 1 + k, ch, 0); if (da && k === na - da - 1) c.ck = 0; });
        put(rT, na + 1, '·', 0);
        [...Bd].forEach((ch, k) => put(rT, na + 2 + k, ch, 0));
        const Av = parseInt(A, 10), Bv = parseInt(Bd, 10), total = Av * Bv;
        const text = ['Schreibe die Aufgabe nebeneinander. Du nimmst den ersten Faktor nacheinander mit jeder Ziffer des zweiten Faktors mal' +
            (da ? ', zuerst ohne auf das Komma zu achten.' : '.')];
        let s = 0, rRes;
        if (nb === 1) {
            const y = Bv; rRes = sh.row(); lineAt(rRes, 1, R, 0);
            let carry = 0;
            for (let k = na - 1; k >= 0; k--) {
                const x = +A[k], pr = x * y + carry, end = R - (na - 1 - k);
                s++;
                if (k > 0) {
                    put(rRes, end, pr % 10, s);
                    text.push(y + ' · ' + x + (carry ? ' + ' + carry + ' (gemerkt)' : '') + ' = ' + pr + '. Schreibe ' + pr % 10 + (pr >= 10 ? ', merke ' + Math.floor(pr / 10) : '') + '.');
                    carry = Math.floor(pr / 10);
                } else {
                    String(pr).split('').reverse().forEach((ch, j) => put(rRes, end - j, ch, s));
                    text.push(y + ' · ' + x + (carry ? ' + ' + carry + ' (gemerkt)' : '') + ' = ' + pr + '. Das ist die letzte Ziffer: Schreibe ' + pr + ' ganz hin.');
                }
            }
        } else {
            const parts = [];
            [...Bd].forEach((ch, j) => {
                const y = +ch, P = Av * y, end = na + 2 + j, r = sh.row();
                if (!j) lineAt(r, 1, R, 0);
                s++;
                String(P).split('').reverse().forEach((c2, i) => put(r, end - i, c2, s));
                parts.push(grp(P));
                text.push(grp(Av) + ' · ' + y + ' = ' + grp(P) + '. Die letzte Ziffer steht genau unter der ' + y + ' des zweiten Faktors.');
            });
            rRes = sh.row(); s++;
            lineAt(rRes, 1, R, s);
            String(total).split('').reverse().forEach((ch, i) => put(rRes, R - i, ch, s));
            text.push('Addiere die Teilprodukte stellengerecht, so wie sie stehen. Das ergibt ' + grp(total) + '.');
        }
        if (da) {
            s++;
            const str = String(total);
            for (let i = str.length; i <= da; i++) put(rRes, R - i, 0, s);                   // 0,02 · 3: leading zeros for the comma
            cell(rRes, R - da).ck = s;
            text.push('Der erste Faktor hat ' + da + (da > 1 ? ' Stellen' : ' Stelle') + ' nach dem Komma, also auch das Ergebnis: ' + unscale(total, da) + '.');
        }
        const ea = lead(val(a)), eb = lead(Bv);
        return { sh, n: s, text, res: dshow(a) + ' · ' + grp(Bd) + ' = ' + unscale(total, da),
            note: 'Überschlag: ' + est(ea) + ' · ' + grp(eb) + ' = ' + est(ea * eb) + '.' };
    }
    function buildDiv(a, b) {
        if (b.f || +b.i < 1 || +b.i > 9) return { err: 'Hier teilst du durch eine einstellige Zahl von 1 bis 9.' };
        if (a.i.length + a.f.length > 8) return { err: 'Bitte höchstens acht Ziffern.' };
        const y = +b.i, ia = a.i.length, dec = a.f.length > 0;
        let D = (a.i + a.f).split('').map(Number), ext = 0;
        if (dec) { let r = 0; D.forEach(x => { r = (r * 10 + x) % y; }); while (r && a.f.length + ext < 4) { ext++; r = (r * 10) % y; } }
        D = D.concat(Array(ext).fill(0));
        const n = D.length, places = a.f.length + ext, sh = new Sheet(n + 1), r0 = sh.row();
        D.forEach((x, k) => { const c = put(r0, 1 + k, x, 0, k >= n - ext ? 'os5-dim' : ''); if (dec && k === ia - 1) c.ck = 0; });
        const q = [], text = ['Teile von links nach rechts. Frage bei jeder Stelle: Wie oft passt die ' + y + ' hinein?' + (ext ? ' Hinten hängst du Nullen an, das ändert den Wert nicht.' : '')];
        let cur = 0, s = 0, started = false, last = null;
        for (let i = 0; i < n; i++) {
            cur = cur * 10 + D[i];
            if (!started && cur < y && i < ia - 1) continue;
            s++;
            let t = '';
            if (last) { put(last, 1 + i, D[i], s); t = 'Hole die ' + D[i] + ' herunter: ' + cur + '. '; }
            else if (i > 0) t = 'In die ' + D[0] + ' passt die ' + y + ' nicht, nimm die ersten ' + (i + 1) + ' Ziffern: ' + cur + '. ';
            started = true;
            const qd = Math.floor(cur / y), pr = qd * y, rem = cur - pr, ps = String(pr), cs = String(cur);
            q.push([s, String(qd)]);
            if (i === ia - 1 && i < n - 1) q.push([s, DP]);
            const rp = sh.row();
            ps.split('').reverse().forEach((ch, j) => put(rp, 1 + i - j, ch, s));
            put(rp, i - ps.length + 1, '−', s);
            const rr = sh.row();
            String(rem).split('').reverse().forEach((ch, j) => put(rr, 1 + i - j, ch, s));
            lineAt(rr, 2 + i - cs.length, 1 + i, s);
            t += cur + ' : ' + y + ' = ' + qd + ', denn ' + qd + ' · ' + y + ' = ' + pr + '. ' + (rem ? 'Es bleibt ' + rem + '.' : 'Es bleibt nichts übrig.');
            if (i === ia - 1 && i < n - 1) t += ' Hier kommt das Komma: Setze es auch im Ergebnis.';
            text.push(t);
            last = rr; cur = rem;
        }
        const Av = parseInt(D.join(''), 10), Q = Math.floor(Av / y), rest = Av - Q * y;
        if (!dec && rest) q.push([s, ' Rest ' + rest]);
        const res = dec ? dshow(a) + ' : ' + y + (rest ? ' ≈ ' : ' = ') + unscale(Q, places) : grp(a.i) + ' : ' + y + ' = ' + grp(Q) + (rest ? ' Rest ' + rest : '');
        const note = dec ? (rest ? 'Die Division geht nicht auf. Nach ' + places + ' Stellen hinter dem Komma wird abgebrochen.' : 'Probe: ' + unscale(Q, places) + ' · ' + y + ' = ' + dshow(a) + '.')
            : 'Probe: ' + grp(Q) + ' · ' + y + (rest ? ' + ' + rest : '') + ' = ' + grp(a.i) + '.';
        return { sh, n: s, text, res, note, right: st => ': ' + y + ' = ' + q.filter(t => t[0] <= st).map(t => t[1]).join('') };
    }
    W('schriftlichos5', function (box) {
        const S = { op: box.dataset.op || '+', a: box.dataset.a || '4738', b: box.dataset.b || '1296', way: box.dataset.way || 'erg', step: 0, P: null };
        const hero = isHero(box);
        const ctr = div(box, 'b-ctrls');
        seg(ctr, [['+', 'Addieren'], ['−', 'Subtrahieren'], ['·', 'Multiplizieren'], [':', 'Dividieren']], S.op, v => { S.op = v; build(); }, 'Rechenart');
        const wayBox = div(box, 'b-ctrls');
        seg(wayBox, [['erg', 'Ergänzen'], ['ent', 'Entbündeln']], S.way, v => { S.way = v; build(); }, 'Verfahren');
        const inp = div(box, 'b-ctrls');
        inp.innerHTML = '<span class="b-ctrl"><input class="b-in os5-in" data-k="a" type="text" inputmode="decimal" autocomplete="off" aria-label="erste Zahl"> <b class="os5-op"></b> ' +
            '<input class="b-in os5-in" data-k="b" type="text" inputmode="decimal" autocomplete="off" aria-label="zweite Zahl"></span>';
        const ia = inp.querySelector('[data-k="a"]'), ib = inp.querySelector('[data-k="b"]'), opEl = inp.querySelector('.os5-op');
        ia.value = S.a.replace(',', DP); ib.value = S.b.replace(',', DP);
        [ia, ib].forEach(el => el.addEventListener('input', () => { S[el.dataset.k] = el.value; build(); }));
        const acts = buttons(box, [['next', 'Nächster Schritt', 'b-go'], ['all', 'Alles zeigen'], ['reset', 'Von vorn']], k => {
            if (!S.P || S.P.err) return;
            S.step = k === 'next' ? Math.min(S.step + 1, S.P.n) : k === 'all' ? S.P.n : 0;
            render();
        });
        const pic = div(box, 'os5-sheet'), out = div(box, 'b-out');
        if (hero) [ctr, wayBox, inp, acts, out].forEach(e => { e.style.display = 'none'; });
        function build() {
            const a = dnum(S.a), b = dnum(S.b);
            opEl.textContent = SIGN(S.op);
            if (!hero) wayBox.style.display = S.op === '−' ? '' : 'none';
            if (!a || !b) S.P = { err: 'Bitte zwei Zahlen eingeben, zum Beispiel 4738 und 1296.' };
            else if (a.f.length > 3 || b.f.length > 3) S.P = { err: 'Bitte höchstens drei Stellen nach dem Komma.' };
            else if (a.i.length > 9 || b.i.length > 9) S.P = { err: 'Bitte Zahlen mit höchstens neun Stellen vor dem Komma.' };
            else S.P = S.op === '+' ? buildAdd(a, b) : S.op === '−' ? buildSub(a, b, S.way) : S.op === '·' ? buildMul(a, b) : buildDiv(a, b);
            S.step = (hero || B.printing()) && !S.P.err ? S.P.n : 0;
            render();
        }
        function render() {
            const P = S.P;
            if (P.err) { pic.innerHTML = ''; out.innerHTML = '<p class="g-warn">' + P.err + '</p>'; return; }
            pic.innerHTML = sheetHtml(P.sh, S.step, P.right ? P.right(S.step) : null);
            const done = S.step >= P.n;
            out.innerHTML = '<p>' + P.text[S.step] + '</p>' + (done ? '<hr class="g5-hr"><p class="g5-big">' + P.res + '</p><p class="g5-dim">' + P.note + '</p>'
                : '<p class="g5-dim">Schritt ' + S.step + ' von ' + P.n + '</p>');
        }
        build();
    });

    /* ---------- order of operations, step by step ---------- */
    const HL = s => '\\underline{\\textcolor{#e39b2d}{' + s + '}}';
    function tokens(str) {
        const s = String(str).replace(/[×*xX]/g, '·').replace(/[÷/]/g, ':').replace(/[−–]/g, '-').replace(/[\s ]+/g, '');
        const out = [], re = /(\d+)|([+\-·:()])/y;
        let i = 0;
        while (i < s.length) {
            re.lastIndex = i;
            const m = re.exec(s);
            if (!m) return null;
            out.push(m[1] ? { n: +m[1] } : { o: m[2] });
            i = re.lastIndex;
        }
        return out;
    }
    // expr = term {(+|−) term}; term = factor {(·|:) factor}; factor = number | (expr)
    function valid(T) {
        let i = 0;
        const factor = () => {
            if (T[i] && T[i].n != null) { i++; return true; }
            if (T[i] && T[i].o === '(') { i++; if (!expr() || !T[i] || T[i].o !== ')') return false; i++; return true; }
            return false;
        };
        const term = () => { if (!factor()) return false; while (T[i] && (T[i].o === '·' || T[i].o === ':')) { i++; if (!factor()) return false; } return true; };
        const expr = () => { if (!term()) return false; while (T[i] && (T[i].o === '+' || T[i].o === '-')) { i++; if (!term()) return false; } return true; };
        return T.length > 0 && expr() && i === T.length;
    }
    const tt = t => t.n != null ? String(t.n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') : t.o === '·' ? '\\cdot' : t.o;
    function texOf(T, hl) {
        const p = T.map(tt);
        return hl ? [p.slice(0, hl[0]).join(' '), HL(p.slice(hl[0], hl[1] + 1).join(' ')), p.slice(hl[1] + 1).join(' ')].join(' ') : p.join(' ');
    }
    // all steps of a term: the innermost (leftmost) bracket first, inside it · and : before + and −, else from the left
    function vorrangSteps(T) {
        const lines = [];
        let err = '';
        while (T.length > 1) {
            const close = T.findIndex(t => t.o === ')');
            let lo = 0, hi = T.length - 1, inBr = false;
            if (close >= 0) { let open = close; while (T[open].o !== '(') open--; lo = open + 1; hi = close - 1; inBr = true; }
            const ops = []; for (let j = lo; j <= hi; j++) if (T[j].o) ops.push(j);
            const pts = ops.filter(j => T[j].o === '·' || T[j].o === ':'), str = ops.filter(j => T[j].o === '+' || T[j].o === '-');
            const k = pts.length ? pts[0] : str[0];
            const rule = (inBr ? 'Klammer zuerst' : '') + (pts.length && str.length ? (inBr ? ', darin ' : '') + 'Punkt vor Strich' : '') +
                ((pts.length ? pts.length : str.length) > 1 ? (inBr || (pts.length && str.length) ? ', ' : '') + 'von links nach rechts' : '');
            lines.push({ T, hl: [k - 1, k + 1], rule: rule || 'die letzte Rechnung' });
            const x = T[k - 1].n, y = T[k + 1].n, o = T[k].o;
            let v;
            if (o === '+') v = x + y;
            else if (o === '-') { if (y > x) { err = grp(x) + ' − ' + grp(y) + ' geht in den natürlichen Zahlen nicht.'; break; } v = x - y; }
            else if (o === '·') v = x * y;
            else { if (!y) { err = 'Durch 0 kann man nicht teilen.'; break; } if (x % y) { err = grp(x) + ' : ' + grp(y) + ' geht nicht ohne Rest auf. Wähle andere Zahlen.'; break; } v = x / y; }
            T = T.slice(0, k - 1).concat([{ n: v }], T.slice(k + 2));
            for (let j = 0; j + 2 < T.length; j++) if (T[j].o === '(' && T[j + 1].n != null && T[j + 2].o === ')') { T.splice(j + 2, 1); T.splice(j, 1); j = -1; }
        }
        if (!err) lines.push({ T, hl: null, rule: 'Ergebnis' });
        return { lines, err };
    }
    W('vorrangos5', function (box) {
        const PRE = (box.dataset.terms || '36 − 4 · 5|(36 − 4) · 5|48 : (2 + 6) − 3|100 − 20 − 30|7 · 8 + 7 · 2').split('|');
        const S = { t: PRE[0], step: 0, P: null };
        const ctr = div(box, 'b-ctrls');
        ctr.innerHTML = PRE.map((p, i) => '<button type="button" class="b-btn" data-p="' + i + '">' + p + '</button>').join('');
        const row = div(box, 'b-ctrls'), id = 'os5-term-' + (++uid);
        row.innerHTML = '<label class="b-ctrl" for="' + id + '">Eigener Term</label><input class="b-in os5-term" id="' + id + '" type="text" autocomplete="off" spellcheck="false">';
        const inp = row.querySelector('input');
        inp.value = SIGN(S.t);
        ctr.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; S.t = PRE[+b.dataset.p]; inp.value = SIGN(S.t); build(); });
        inp.addEventListener('input', () => { S.t = inp.value; build(); });
        buttons(box, [['next', 'Nächster Schritt', 'b-go'], ['all', 'Alle Schritte'], ['reset', 'Von vorn']], k => {
            if (!S.P) return;
            const n = S.P.lines.length - 1;
            S.step = k === 'next' ? Math.min(S.step + 1, n) : k === 'all' ? n : 0;
            render();
        });
        const out = div(box, 'b-out os5-steps');
        div(box, 'b-help', 'Erlaubt sind natürliche Zahlen, + − · : und Klammern. Für · darfst du auch * tippen, für : auch /.');
        function build() {
            const T = tokens(S.t);
            S.P = T && valid(T) ? vorrangSteps(T) : null;
            S.step = S.P && B.printing() ? S.P.lines.length - 1 : 0;
            render();
        }
        function render() {
            if (!S.P) { out.innerHTML = '<p class="g-warn">Das ist kein vollständiger Term. Prüfe Zahlen, Rechenzeichen und Klammern.</p>'; return; }
            const L = S.P.lines, n = L.length - 1;
            let h = '';
            for (let i = 0; i <= Math.min(S.step, n); i++) {
                const l = L[i];
                h += '<p class="os5-st' + (i === S.step ? ' on' : '') + '"><span>$' + (i ? '= ' : '') + texOf(l.T, l.hl) + '$</span>' +
                    '<span class="os5-rule">' + l.rule + '</span></p>';
            }
            if (S.step >= n && S.P.err) h += '<p class="g-warn">' + S.P.err + '</p>';
            else if (S.step < n) h += '<p class="g5-dim">Unterstrichen ist, was als Nächstes gerechnet wird.</p>';
            out.innerHTML = h;
            math(out);
        }
        build();
    });
    /* ---------- powers of ten: count the zeros, split a power of ten off ---------- */
    const TEN = ['eins', 'zehn', 'hundert', 'tausend', 'zehntausend', 'hunderttausend', 'eine Million', 'zehn Millionen', 'hundert Millionen',
        'eine Milliarde', 'zehn Milliarden', 'hundert Milliarden', 'eine Billion'];
    const tg = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');               // a whole number for TeX: 4\,700\,000
    W('zehnerpotenzos5', function (box) {
        const S = { mode: box.dataset.mode || 'potenz', n: +(box.dataset.n || 6), v: box.dataset.v || '4700000', k: null };
        seg(div(box, 'b-ctrls'), [['potenz', 'Zehnerpotenzen'], ['abtrennen', 'Nullen abtrennen']], S.mode, v => { S.mode = v; render(); }, 'Ansicht');
        const pBox = div(box, '');
        range(pBox, { label: 'Hochzahl', min: 1, max: 12, step: 1, value: S.n, fmt: v => v, onInput: v => { S.n = v; render(); } });
        const aBox = div(box, 'b-ctrls'), id = 'os5-zp-' + (++uid);
        aBox.innerHTML = '<label class="b-ctrl" for="' + id + '">Zahl</label><input class="b-in os5-in os5-wide" id="' + id + '" type="text" inputmode="numeric" autocomplete="off">';
        const vin = aBox.querySelector('input');
        vin.value = grp(S.v);
        const kBox = div(box, '');
        const rk = range(kBox, { label: 'Nullen abtrennen', min: 0, max: 5, step: 1, value: 0, fmt: v => v, onInput: v => { S.k = v; render(); } });
        vin.addEventListener('input', () => { S.v = vin.value; S.k = null; render(); });
        const out = div(box, 'b-out');
        function render() {
            const pot = S.mode === 'potenz';
            pBox.style.display = pot ? '' : 'none';
            aBox.style.display = kBox.style.display = pot ? 'none' : '';
            if (pot) {
                const n = S.n, digits = ('1' + '0'.repeat(n)).split('');
                const html = digits.map((d, i) => '<span class="' + (i ? 'os5-z' : '') + ((digits.length - i) % 3 === 0 && i ? ' os5-g' : '') + '">' + d + '</span>').join('');
                out.innerHTML = '<p class="os5-zeros">' + html + '</p>' +
                    '<p>$10^{' + n + '} = ' + (n <= 6 ? Array(n).fill('10').join(' \\cdot ') : '10 \\cdot 10 \\cdot \\ldots \\cdot 10') + ' = ' + tg('1' + '0'.repeat(n)) + '$</p>' +
                    '<p>Die Hochzahl ' + n + ' sagt: ' + n + (n === 1 ? ' Faktor' : ' Faktoren') + ' 10, also ' + (n === 1 ? 'eine Null' : n + ' Nullen') + '. Das ist <b>' + TEN[n] + '</b>.</p>';
            } else {
                const t = whole(S.v);
                if (isNaN(t) || !t || String(t).length > 15) { out.innerHTML = '<p class="g-warn">Bitte eine natürliche Zahl mit höchstens 15 Stellen eingeben, zum Beispiel 4 700 000.</p>'; return; }
                const z = String(t).match(/0*$/)[0].length;
                rk.input.max = Math.max(z, 1); rk.input.disabled = !z;
                if (S.k == null || S.k > z) S.k = z;
                rk.set(S.k);
                const k = S.k, m = t / Math.pow(10, k), s = String(t);
                const forms = [];
                for (let j = 1; j <= Math.min(z, 6); j++) forms.push(tg(t / Math.pow(10, j)) + ' \\cdot 10^{' + j + '}');
                // the display of a calculator: an SVG with presentation attributes, so it stays light green with dark digits in every scheme
                const m8 = s.slice(1).replace(/0+$/, '').slice(0, 8);
                const trText = s.length <= 10 ? s : s[0] + (m8 ? '.' + m8 : '') + '×10<tspan dy="-8" font-size="13">' + (s.length - 1) + '</tspan>';
                const tr = '<svg viewBox="0 0 250 40" width="250" style="max-width:100%;height:auto;vertical-align:middle" role="img" aria-label="Anzeige des Taschenrechners">' +
                    '<rect x="1" y="1" width="248" height="38" rx="6" fill="#c8d6be" stroke="#55654f" stroke-width="2"/>' +
                    '<text x="236" y="27" text-anchor="end" font-family="SF Mono, Menlo, Consolas, monospace" font-size="20" fill="#1d2a1d">' + trText + '</text></svg>';
                const mant = s[0] + (s.slice(1).replace(/0+$/, '') ? ',' + s.slice(1).replace(/0+$/, '').slice(0, 8) : '');
                out.innerHTML = '<p class="g5-big">$' + tg(t) + (k ? ' = ' + tg(m) + ' \\cdot 10^{' + k + '}' : '') + '$</p>' +
                    (!z ? '<p>Die Zahl hat keine Endnull. Hier kann man keine Zehnerpotenz abtrennen.</p>' :
                        '<p>' + (k === z ? 'Vor dem Malpunkt steht keine Endnull mehr: Das ist die kürzeste Schreibweise.' : 'Du kannst noch ' + (z - k) + (z - k > 1 ? ' Nullen' : ' Null') + ' mehr abtrennen.') + '</p>' +
                        '<p class="g5-dim">Alle Schreibweisen: $' + tg(t) + ' = ' + forms.join(' = ') + '$</p>') +
                    '<hr class="g5-hr"><p>So zeigt ein Taschenrechner mit 10 Stellen die Zahl:</p><p>' + tr + '</p>' +
                    (s.length <= 10 ? '<p class="g5-dim">Die Zahl passt in die Anzeige.</p>' :
                        '<p class="g5-dim">Die Zahl ist zu lang. Der Rechner zeigt $' + mant.replace(',', '{,}') + ' \\cdot 10^{' + (s.length - 1) + '}$: Rücke das Komma um ' + (s.length - 1) + ' Stellen nach rechts, dann hast du die Zahl.</p>');
            }
            math(out);
        }
        render();
    });

    /* ---------- square numbers and square roots ---------- */
    W('quadratos5', function (box) {
        const S = { mode: box.dataset.mode || 'quadrat', n: +(box.dataset.n || 12), v: box.dataset.v || '150' };
        const ctr = div(box, 'b-ctrls');
        seg(ctr, [['quadrat', 'Quadrieren'], ['wurzel', 'Wurzel ziehen']], S.mode, v => { S.mode = v; render(); }, 'Richtung');
        const qBox = div(box, '');
        range(qBox, { label: 'Seitenlänge n', min: 1, max: 20, step: 1, value: S.n, fmt: v => v, onInput: v => { S.n = v; render(); } });
        const wBox = div(box, 'b-ctrls'), id = 'os5-q-' + (++uid);
        wBox.innerHTML = '<label class="b-ctrl" for="' + id + '">Anzahl Plättchen</label><input class="b-in os5-in" id="' + id + '" type="text" inputmode="numeric" autocomplete="off">';
        const win = wBox.querySelector('input');
        win.value = S.v;
        win.addEventListener('input', () => { S.v = win.value; render(); });
        const two = div(box, 'b-two'), pic = div(two, 'b-svgbox g-svg'), out = div(two, 'b-out');
        const tab = div(box, 'os5-sq');
        heroOnly(box, pic, [ctr, qBox, wBox, out, tab], 280);
        // n × n tiles, plus `extra` tiles in the next column and row (what is missing to the next square)
        function tiles(n, extra) {
            const u = Math.min(22, 236 / (n + (extra ? 1 : 0))), g = u > 9 ? 1.4 : 0.6;
            let s = '';
            for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) s += rect(10 + c * u, 10 + r * u, u - g, u - g, area(LAM, 0.3, 0.8));
            for (let i = 0; i < extra; i++) {
                const [c, r] = i < n ? [n, i] : [i - n, n];
                s += rect(10 + c * u, 10 + r * u, u - g, u - g, area(CY, 0.3, 0.8));
            }
            const w = 20 + (n + (extra ? 1 : 0)) * u;
            return svg(Math.ceil(w), Math.ceil(w), n + ' mal ' + n + ' Plättchen' + (extra ? ' und ' + extra + ' weitere' : ''), s);
        }
        function render() {
            const q = S.mode === 'quadrat';
            if (!isHero(box)) { qBox.style.display = q ? '' : 'none'; wBox.style.display = q ? 'none' : ''; }
            let cur = S.n;
            if (q) {
                const n = S.n, v = n * n;
                pic.innerHTML = tiles(n, 0);
                out.innerHTML = '<p class="g5-big">$' + n + '^2 = ' + n + ' \\cdot ' + n + ' = ' + tg(v) + '$</p><p>' + (n === 1 ? '1 Reihe mit 1 Plättchen ergibt ein Quadrat aus 1 Plättchen.' : n + ' Reihen mit je ' + n + ' Plättchen ergeben ein Quadrat aus ' + v + ' Plättchen.') + '</p>' +
                    '<p>Umgekehrt: $\\sqrt{' + tg(v) + '} = ' + n + '$, denn $' + n + ' \\cdot ' + n + ' = ' + tg(v) + '$.</p>';
            } else {
                const v = whole(S.v);
                if (isNaN(v) || v < 1 || v > 440) { pic.innerHTML = ''; out.innerHTML = '<p class="g-warn">Bitte eine Zahl von 1 bis 440 eingeben.</p>'; tab.innerHTML = ''; return; }
                const n = Math.floor(Math.sqrt(v + 0.5)), extra = v - n * n;
                cur = n;
                pic.innerHTML = tiles(n, extra);
                out.innerHTML = extra === 0
                    ? '<p class="g5-big">$\\sqrt{' + tg(v) + '} = ' + n + '$</p><p>' + v + ' ist eine Quadratzahl: Die Plättchen bilden ein Quadrat mit der Seite ' + n + '.</p>'
                    : '<p class="g5-big">' + v + ' ist keine Quadratzahl.</p><p>$' + n + '^2 = ' + tg(n * n) + '$ ist zu klein, $' + (n + 1) + '^2 = ' + tg((n + 1) * (n + 1)) + '$ ist zu groß. ' +
                        'Es bleiben ' + extra + ' Plättchen übrig, zum nächsten Quadrat fehlen ' + ((n + 1) * (n + 1) - v) + '.</p><p class="g5-dim">$\\sqrt{' + tg(v) + '}$ liegt zwischen ' + n + ' und ' + (n + 1) + '.</p>';
            }
            let t = '';
            for (let k = 1; k <= 20; k++) t += '<span class="' + (k === cur ? 'on' : '') + '">' + k + '² = ' + k * k + '</span>';
            tab.innerHTML = t;
            math(out);
        }
        render();
    });

    /* ---------- solving by trying: equations and inequalities with natural numbers ---------- */
    const PROB5 = [
        { l: '540 + y = 684', t: '540 + y = 684', v: 'y', lo: 100, hi: 200, f: y => 540 + y, rel: '=', r: 684, inv: 'y = 684 - 540 = 144', sh: y => '540 + ' + y },
        { l: '780 − x = 516', t: '780 - x = 516', v: 'x', lo: 200, hi: 300, f: x => 780 - x, rel: '=', r: 516, inv: 'x = 780 - 516 = 264', sh: x => '780 - ' + x },
        { l: '7 · x = 84', t: '7 \\cdot x = 84', v: 'x', lo: 0, hi: 20, f: x => 7 * x, rel: '=', r: 84, inv: 'x = 84 : 7 = 12', sh: x => '7 \\cdot ' + x },
        { l: 'x : 6 = 9', t: 'x : 6 = 9', v: 'x', lo: 30, hi: 70, f: x => x / 6, rel: '=', r: 9, inv: 'x = 9 \\cdot 6 = 54', sh: x => x + ' : 6' },
        { l: '10<sup>x</sup> = 1 000', t: '10^x = 1\\,000', v: 'x', lo: 0, hi: 6, f: x => Math.pow(10, x), rel: '=', r: 1000, inv: '10^3 = 10 \\cdot 10 \\cdot 10 = 1\\,000', sh: x => '10^{' + x + '}' },
        { l: 'y + 10 < 25', t: 'y + 10 < 25', v: 'y', lo: 0, hi: 25, f: y => y + 10, rel: '<', r: 25, sh: y => y + ' + 10' },
        { l: '3 · x > 20', t: '3 \\cdot x > 20', v: 'x', lo: 0, hi: 15, f: x => 3 * x, rel: '>', r: 20, sh: x => '3 \\cdot ' + x, more: true }
    ];
    W('probierenos5', function (box) {
        const S = { p: +(box.dataset.p || 0), x: 0, tried: new Set() };
        const P = () => PROB5[S.p];
        seg(div(box, 'b-ctrls'), PROB5.map((p, i) => [String(i), p.l]), String(S.p), v => { S.p = +v; reset(); }, 'Aufgabe');
        const sl = div(box, '');
        const rx = range(sl, { label: 'Einsetzen', min: 0, max: 10, step: 1, value: 0, fmt: v => P().v + ' = ' + v, onInput: v => { S.x = v; S.tried.add(v); render(); } });
        buttons(box, [['all', 'Alle Zahlen prüfen'], ['reset', 'Von vorn']], a => { if (a === 'all') { for (let k = P().lo; k <= P().hi; k++) S.tried.add(k); render(); } else reset(); });
        const pic = div(box, 'b-svgbox g-svg'), out = div(box, 'b-out');
        const holds = (p, x) => { const d = p.f(x) - p.r; return p.rel === '=' ? Math.abs(d) < 1e-9 : p.rel === '<' ? d < 0 : d > 0; };
        function reset() {
            const p = P();
            rx.input.min = p.lo; rx.input.max = p.hi;
            S.x = p.lo + Math.round((p.hi - p.lo) / 3);
            rx.set(S.x);
            S.tried = new Set([S.x]);
            if (B.printing()) for (let k = p.lo; k <= p.hi; k++) S.tried.add(k);
            render();
        }
        function render() {
            const p = P(), x = S.x, lv = p.f(x), ok = holds(p, x);
            const X0 = 24, X1 = 536, Y = 40, n = p.hi - p.lo, X = k => X0 + (k - p.lo) / n * (X1 - X0);
            const every = n <= 30 ? 1 : 10, lab = n <= 30 ? (n <= 10 ? 1 : 5) : 20;
            let s = line([X0 - 10, Y], [X1 + 10, Y], 'stroke:' + TXT + ';stroke-width:1.6');
            for (let k = p.lo; k <= p.hi; k++) {
                if ((k - p.lo) % every && k % every) continue;
                const big = k % lab === 0;
                s += line([X(k), Y - (big ? 8 : 5)], [X(k), Y + (big ? 8 : 5)], 'stroke:' + DIM + ';stroke-width:1.2');
                if (big) s += T(X(k), Y + 28, k, 'g-small');
            }
            S.tried.forEach(k => { s += '<circle cx="' + f1(X(k)) + '" cy="' + Y + '" r="' + (k === x ? 7 : 4.5) + '" style="fill:' + (holds(p, k) ? PHI : RED) + ';stroke:#0a1426;stroke-width:1.4"/>'; });
            pic.innerHTML = svg(560, 80, 'Zahlenstrahl mit den eingesetzten Zahlen', s);
            const inc = p.f(p.hi) > p.f(p.lo);
            const lt = Number.isInteger(lv) ? tg(lv) : '\\approx ' + B.texNum(lv, 2);
            let h = '<p class="g5-big">$' + p.t + '$</p><p>Einsetzen: $' + p.sh(x) + (Number.isInteger(lv) ? ' = ' : ' ') + lt + '$ ';
            if (p.rel === '=') {
                h += ok ? '<span class="g-ok">stimmt!</span></p><p>Lösung: $' + p.v + ' = ' + x + '$. Mit der Umkehraufgabe geht es direkt: $' + p.inv + '$.</p>'
                    : (lv < p.r ? 'ist zu klein' : 'ist zu groß') + '.</p><p class="g5-dim">Nimm eine ' + ((lv < p.r) === inc ? 'größere' : 'kleinere') + ' Zahl.</p>';
            } else {
                h += (ok ? '<span class="g-ok">erfüllt die Ungleichung.</span>' : '<span class="g-warn">erfüllt sie nicht.</span>') + '</p>';
                const sol = [...S.tried].filter(k => holds(p, k)).sort((a, b) => a - b);
                const all = S.tried.size === n + 1;
                if (all) {
                    const L = []; for (let k = p.lo; k <= p.hi; k++) if (holds(p, k)) L.push(k);
                    h += '<p>Alle Lösungen: ' + (p.more ? L.slice(0, 4).join(', ') + ', … und jede größere Zahl.' : L[0] + ', ' + L[1] + ', …, ' + L[L.length - 1] + ' (' + L.length + ' Zahlen).') + '</p>';
                } else h += '<p class="g5-dim">' + (sol.length ? 'Bisher gefundene Lösungen: ' + sol.join(', ') + '.' : 'Noch keine Lösung gefunden.') + ' Eine Ungleichung hat oft viele Lösungen.</p>';
            }
            out.innerHTML = h;
            math(out);
        }
        reset();
    });

    /* ---------- divisibility rules ---------- */
    W('teilbarkeitos5', function (box) {
        const S = { v: box.dataset.v || '2316' };
        const row = div(box, 'b-ctrls'), id = 'os5-t-' + (++uid);
        row.innerHTML = '<label class="b-ctrl" for="' + id + '">Zahl</label><input class="b-in os5-in" id="' + id + '" type="text" inputmode="numeric" autocomplete="off">' +
            '<button type="button" class="b-btn">Zufallszahl</button>';
        const inp = row.querySelector('input');
        inp.value = grp(S.v);
        inp.addEventListener('input', () => { S.v = inp.value; render(); });
        row.querySelector('button').addEventListener('click', () => { S.v = String(rnd(100, 9999)); inp.value = grp(S.v); render(); });
        const out = div(box, 'b-out os5-rules');
        function render() {
            const n = whole(S.v);
            if (isNaN(n) || n < 1 || n > 999999999) { out.innerHTML = '<p class="g-warn">Bitte eine natürliche Zahl von 1 bis 999 999 999 eingeben.</p>'; return; }
            const s = String(n), dig = s.split('').map(Number), last = dig[dig.length - 1], two = n % 100, qs = dig.reduce((a, b) => a + b, 0);
            const ok = { 2: last % 2 === 0, 3: qs % 3 === 0, 4: two % 4 === 0, 5: last % 5 === 0, 9: qs % 9 === 0, 10: last === 0 };
            ok[6] = ok[2] && ok[3];
            const qsT = (dig.length > 1 ? dig.join(' + ') + ' = ' : '') + qs;
            const why = {
                2: 'Die letzte Ziffer ' + last + ' ist ' + (ok[2] ? 'gerade.' : 'ungerade.'),
                3: 'Quersumme ' + qsT + (ok[3] ? ' ist durch 3 teilbar.' : ' ist nicht durch 3 teilbar.'),
                4: 'Die letzten zwei Ziffern bilden ' + (s.length > 1 ? s.slice(-2) : s) + (ok[4] ? ', das ist durch 4 teilbar.' : ', das ist nicht durch 4 teilbar.'),
                5: 'Die letzte Ziffer ist ' + last + (ok[5] ? '.' : ', nicht 0 oder 5.'),
                6: ok[6] ? 'Durch 2 und durch 3 teilbar.' : ok[2] ? 'Durch 2, aber nicht durch 3 teilbar.' : ok[3] ? 'Durch 3, aber nicht durch 2 teilbar.' : 'Weder durch 2 noch durch 3 teilbar.',
                9: 'Quersumme ' + qs + (ok[9] ? ' ist durch 9 teilbar.' : ' ist nicht durch 9 teilbar.'),
                10: 'Die letzte Ziffer ist ' + last + (ok[10] ? '.' : ', nicht 0.')
            };
            let h = '<p class="g5-big">' + grp(n) + '</p>';
            [2, 3, 4, 5, 6, 9, 10].forEach(d => {
                h += '<p class="os5-rr ' + (ok[d] ? 'ok' : 'no') + '">' + (ok[d] ? B.icon.ok : B.icon.bad) + '<span><b>durch ' + d + (ok[d] ? '' : ' nicht') + ':</b> ' + why[d] +
                    (ok[d] ? ' <span class="g5-dim">' + grp(n) + ' : ' + d + ' = ' + grp(n / d) + '</span>' : '') + '</span></p>';
            });
            if (n <= 100000) {
                const T2 = []; for (let k = 1; k * k <= n; k++) if (n % k === 0) { T2.push(k); if (k * k !== n) T2.push(n / k); }
                T2.sort((a, b) => a - b);
                h += '<hr class="g5-hr"><p><b>Alle Teiler</b> (' + T2.length + '): ' + T2.map(grp).join(', ') + '</p>' +
                    (n === 1 ? '<p class="g5-dim">Die 1 hat nur einen Teiler. Sie ist keine Primzahl.</p>' : T2.length === 2 ? '<p class="g-ok">' + grp(n) + ' ist eine Primzahl: genau zwei Teiler.</p>' : '<p class="g5-dim">' + grp(n) + ' ist keine Primzahl.</p>');
            }
            out.innerHTML = h;
        }
        render();
    });
    /* ---------- a fraction of a quantity: z/n of G things ---------- */
    // a stepper "label [−] value [+]" inside parent; returns its output element
    function stepper(parent, label, key, aria) {
        const c = div(parent, 'b-ctrl');
        c.innerHTML = label + ' <span class="b-stepper"><button type="button" data-k="' + key + '" data-d="-1" aria-label="' + (aria || label) + ' kleiner">−</button><output></output>' +
            '<button type="button" data-k="' + key + '" data-d="1" aria-label="' + (aria || label) + ' größer">+</button></span>';
        return c.querySelector('output');
    }
    // a little person (or a dot) in a cell of size c around (x, y)
    function token(x, y, c, col, person) {
        const st = 'fill:' + col + ';stroke:none';
        if (!person) return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(c * 0.3) + '" style="' + st + '"/>';
        return '<circle cx="' + f1(x) + '" cy="' + f1(y - 0.17 * c) + '" r="' + f1(0.16 * c) + '" style="' + st + '"/>' +
            '<path d="M' + f1(x - 0.3 * c) + ' ' + f1(y + 0.38 * c) + ' Q' + f1(x - 0.3 * c) + ' ' + f1(y + 0.03 * c) + ' ' + f1(x) + ' ' + f1(y + 0.03 * c) +
            ' Q' + f1(x + 0.3 * c) + ' ' + f1(y + 0.03 * c) + ' ' + f1(x + 0.3 * c) + ' ' + f1(y + 0.38 * c) + ' Z" style="' + st + '"/>';
    }
    W('bruchteilos5', function (box) {
        const S = { z: +(box.dataset.z || 2), n: +(box.dataset.n || 3), g: +(box.dataset.g || 24), person: (box.dataset.kind || 'personen') === 'personen' };
        const st = div(box, 'b-ctrls');
        const oz = stepper(st, 'Zähler', 'z'), on = stepper(st, 'Nenner', 'n'), og = stepper(st, 'Ganzes', 'g');
        st.addEventListener('click', e => {
            const b = e.target.closest('[data-k]'); if (!b) return;
            const d = +b.dataset.d, k = b.dataset.k;
            if (k === 'z') S.z = clamp(S.z + d, 0, S.n);
            else if (k === 'n') { S.n = clamp(S.n + d, 2, 12); S.z = Math.min(S.z, S.n); S.g = clamp(Math.round(S.g / S.n) * S.n, S.n, Math.floor(60 / S.n) * S.n); }
            else S.g = clamp(S.g + d * S.n, S.n, Math.floor(60 / S.n) * S.n);
            render();
        });
        const two = div(box, 'b-two'), pic = div(two, 'b-svgbox g-svg'), out = div(two, 'b-out');
        const help = div(box, 'b-help', 'Das Ganze lässt sich nur in gleich große Gruppen teilen, wenn es ein Vielfaches des Nenners ist. Darum springt es in Schritten.');
        heroOnly(box, pic, [st, out, help], 360);
        function render() {
            const { z, n, g } = S, k = g / n, r = z * k;
            oz.textContent = z; on.textContent = n; og.textContent = g;
            const gc = Math.ceil(Math.sqrt(k)), gr = Math.ceil(k / gc), c = 22, pad = 7, gw = gc * c + 2 * pad, gh = gr * c + 2 * pad;
            const per = Math.max(1, Math.min(n, Math.floor(536 / (gw + 10))));
            const rows = Math.ceil(n / per), Wd = per * (gw + 10) + 4, Ht = rows * (gh + 10) + 4;
            let s = '';
            for (let i = 0; i < n; i++) {
                const gx = 4 + (i % per) * (gw + 10), gy = 4 + Math.floor(i / per) * (gh + 10), on2 = i < z;
                s += '<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" rx="8" style="fill:' + (on2 ? rgba(LAM, 0.1) : 'none') + ';stroke:' + (on2 ? LAM : DIM) + ';stroke-width:1.4' + (on2 ? '' : ';stroke-dasharray:4 4') + '"/>';
                for (let j = 0; j < k; j++) s += token(gx + pad + (j % gc + 0.5) * c, gy + pad + (Math.floor(j / gc) + 0.5) * c, c, on2 ? LAM : DIM, S.person);
            }
            pic.innerHTML = svg(Wd, Ht, z + ' von ' + n + ' Gruppen zu je ' + k + (z === 1 ? ' ist' : ' sind') + ' gefärbt', s);
            out.innerHTML = '<p class="g5-big">$\\tfrac{' + z + '}{' + n + '}$ von ' + g + '</p>' +
                '<p>1. Teile das Ganze in ' + n + ' gleich große Gruppen: $' + g + ' : ' + n + ' = ' + k + '$.</p>' +
                '<p>2. Nimm ' + z + (z === 1 ? ' Gruppe' : ' Gruppen') + ': $' + z + ' \\cdot ' + k + ' = ' + r + '$.</p>' +
                '<p class="g5-big">$\\tfrac{' + z + '}{' + n + '}$ von ' + g + ' sind ' + r + '.</p>' +
                (z === n ? '<p class="g5-dim">Alle Gruppen: Das ist das Ganze.</p>' : 2 * z === n ? '<p class="g5-dim">Genau die Hälfte.</p>' : '');
            math(out);
        }
        render();
    });

    /* ---------- comparing two fractions by reasoning: same denominator, same numerator, one half, the missing piece ---------- */
    const NTH = ['', 'Ganze', 'Halbe', 'Drittel', 'Viertel', 'Fünftel', 'Sechstel', 'Siebtel', 'Achtel', 'Neuntel', 'Zehntel', 'Elftel', 'Zwölftel'];
    const NTH1 = ['', 'Ganzes', 'Halbes', 'Drittel', 'Viertel', 'Fünftel', 'Sechstel', 'Siebtel', 'Achtel', 'Neuntel', 'Zehntel', 'Elftel', 'Zwölftel'];
    W('halbesos5', function (box) {
        const pf = (t, d) => { const m = String(t || d).match(/^(\d+)\/(\d+)$/); return m ? [+m[1], +m[2]] : d.split('/').map(Number); };
        const S = { a: pf(box.dataset.a, '2/5'), b: pf(box.dataset.b, '3/4') };
        const rA = div(box, 'b-ctrls'), rB = div(box, 'b-ctrls');
        rA.insertAdjacentHTML('afterbegin', '<span class="b-ctrl os5-lab" style="color:' + LAM + '">A</span>');
        rB.insertAdjacentHTML('afterbegin', '<span class="b-ctrl os5-lab" style="color:' + CY + '">B</span>');
        const o = [stepper(rA, 'Zähler', 'az', 'Zähler A'), stepper(rA, 'Nenner', 'an', 'Nenner A'), stepper(rB, 'Zähler', 'bz', 'Zähler B'), stepper(rB, 'Nenner', 'bn', 'Nenner B')];
        [rA, rB].forEach(r => r.addEventListener('click', e => {
            const b = e.target.closest('[data-k]'); if (!b) return;
            const F = S[b.dataset.k[0]], d = +b.dataset.d;
            if (b.dataset.k[1] === 'z') F[0] = clamp(F[0] + d, 0, 2 * F[1]);
            else { F[1] = clamp(F[1] + d, 1, 12); F[0] = Math.min(F[0], 2 * F[1]); }
            render();
        }));
        const pic = div(box, 'b-svgbox g-svg'), out = div(box, 'b-out');
        heroOnly(box, pic, [rA, rB, out], 420);
        const fr = F => '\\tfrac{' + F[0] + '}{' + F[1] + '}';
        const half = F => Math.sign(2 * F[0] - F[1]), whole1 = F => Math.sign(F[0] - F[1]);
        const hw = F => half(F) < 0 ? 'weniger als ein Halbes' : half(F) > 0 ? 'mehr als ein Halbes' : 'genau ein Halbes';
        function reason(A, Bf) {
            const c = A[0] * Bf[1] - Bf[0] * A[1], rel = c < 0 ? '<' : c > 0 ? '>' : '=';
            const res = '$' + fr(A) + ' ' + rel + ' ' + fr(Bf) + '$';
            if (!c) return [res, 'Die gefärbten Längen sind genau gleich: zwei Namen für dieselbe Zahl.'];
            if (A[1] === Bf[1]) return [res, '<b>Gleicher Nenner:</b> Beide Male sind es ' + NTH[A[1]] + ', also gleich große Stücke. Es kommt nur darauf an, wie viele: ' + A[0] + ' ' + rel + ' ' + Bf[0] + '.'];
            if (A[0] === Bf[0]) return [res, '<b>Gleicher Zähler:</b> Beide Male sind es ' + A[0] + (A[0] === 1 ? ' Stück' : ' Stücke') + '. ' + NTH[Math.min(A[1], Bf[1])] + ' sind größer als ' + NTH[Math.max(A[1], Bf[1])] +
                ': Je größer der Nenner, desto kleiner die Stücke.'];
            if (whole1(A) !== whole1(Bf)) return [res, '<b>Vergleich mit 1:</b> $' + fr(A) + '$ ist ' + (whole1(A) < 0 ? 'weniger als' : whole1(A) > 0 ? 'mehr als' : 'genau') + ' ein Ganzes, $' + fr(Bf) + '$ ist ' + (whole1(Bf) < 0 ? 'weniger als' : whole1(Bf) > 0 ? 'mehr als' : 'genau') + ' ein Ganzes.'];
            if (half(A) !== half(Bf) && whole1(A) < 0) return [res, '<b>Vergleich mit einem Halben:</b> $' + fr(A) + '$ ist ' + hw(A) + ', denn ' + A[0] + ' ist ' + (half(A) < 0 ? 'weniger als' : half(A) > 0 ? 'mehr als' : 'genau') + ' die Hälfte von ' + A[1] +
                '. $' + fr(Bf) + '$ ist ' + hw(Bf) + '.'];
            const ma = A[1] - A[0], mb = Bf[1] - Bf[0];
            if (ma === mb && ma > 0) return [res, '<b>Was fehlt zum Ganzen?</b> Bei A ' + (ma === 1 ? 'fehlt ' : 'fehlen ') + ma + ' ' + NTH[A[1]] + ', bei B ' + mb + ' ' + NTH[Bf[1]] + '. ' + NTH[Math.max(A[1], Bf[1])] + ' sind kleiner, also fehlt bei ' + (A[1] > Bf[1] ? 'A' : 'B') + ' weniger.'];
            return [res, 'Hier hilft das Bild: Der längere gefärbte Streifen gehört zum größeren Bruch. Genau nachrechnen kannst du das in Klasse 6, wenn du Brüche erweiterst.'];
        }
        function bar(F, y, col, U, X0, wholes) {
            const [z, n] = F, w = U / n;
            let s = '';
            for (let i = 0; i < n * wholes; i++) s += rect(X0 + i * w, y, w, 34, 'fill:' + (i < z ? rgba(col, 0.42) : 'rgba(0,0,0,0.15)') + ';stroke:' + (i < z ? col : DIM) + ';stroke-width:1');
            return s;
        }
        function render() {
            const A = S.a, Bf = S.b;
            o[0].textContent = A[0]; o[1].textContent = A[1]; o[2].textContent = Bf[0]; o[3].textContent = Bf[1];
            const wholes = A[0] > A[1] || Bf[0] > Bf[1] ? 2 : 1, X0 = 36, U = 480 / wholes;
            let s = bar(A, 34, LAM, U, X0, wholes) + bar(Bf, 98, CY, U, X0, wholes);
            s += T(18, 57, 'A', 'g-pt', 'middle', 'fill:' + LAM) + T(18, 121, 'B', 'g-pt', 'middle', 'fill:' + CY);
            for (let h = 1; h <= 2 * wholes; h++) {
                const x = X0 + h * U / 2, full = h % 2 === 0;
                s += line([x, 22], [x, 142], 'stroke:' + (full ? TXT : PHI) + ';stroke-width:' + (full ? 2 : 1.6) + (full ? '' : ';stroke-dasharray:5 4'));
                s += T(x, 16, full ? String(h / 2) : (h === 1 ? '½' : (h - 1) / 2 + '½'), 'g-small', 'middle', full ? '' : 'fill:' + PHI);
            }
            s += line([X0, 22], [X0, 142], 'stroke:' + TXT + ';stroke-width:2') + T(X0, 16, '0', 'g-small');
            pic.innerHTML = svg(540, 150, 'Zwei Bruchstreifen untereinander, mit der Marke für ein Halbes', s);
            const [res, why] = reason(A, Bf);
            out.innerHTML = '<p class="g5-big"><span class="g-lam">A</span> ' + res.replace(/\$(.*)\$/, (m, x) => '$' + x + '$') + ' <span class="g-cy">B</span></p><p>' + why + '</p>';
            math(out);
        }
        render();
    });
    /* ---------- rounding decimals on a zoomed number line ---------- */
    // a value in thousandths written with comma and d decimals: 3476, 2 → "3,48"
    const thou = (t, d) => { const s = (t / 1000).toFixed(d), [i, f] = s.split('.'); return grp(i) + (f ? DP + f : ''); };
    const decOf = t => t % 10 ? 3 : t % 100 ? 2 : t % 1000 ? 1 : 0;
    W('rundenos5', function (box) {
        const PL = { e: [1000, 'Ganze', 0, 'Zehntel'], z: [100, 'Zehntel', 1, 'Hundertstel'], h: [10, 'Hundertstel', 2, 'Tausendstel'] };
        // data-v keeps its German comma in every edition (B.parseAnswer would read an English "3,476" as 3476)
        const S = { t: Math.round(parseFloat(String(box.dataset.v || '3,476').replace(',', '.')) * 1000), p: box.dataset.p || 'z' };
        const ctr = div(box, 'b-ctrls');
        seg(ctr, [['e', 'auf Ganze'], ['z', 'auf Zehntel'], ['h', 'auf Hundertstel']], S.p, v => { S.p = v; render(); }, 'Runden');
        const row = div(box, 'b-ctrls'), id = 'os5-r-' + (++uid);
        row.innerHTML = '<label class="b-ctrl" for="' + id + '">Zahl</label><input class="b-in os5-in" id="' + id + '" type="text" inputmode="decimal" autocomplete="off"><button type="button" class="b-btn">Neue Zahl</button>';
        const inp = row.querySelector('input');
        inp.value = thou(S.t, decOf(S.t));
        inp.addEventListener('input', () => { const v = B.parseAnswer(inp.value); if (!isNaN(v) && v >= 0 && v < 1000) { S.t = Math.round(v * 1000); render(); } });
        row.querySelector('button').addEventListener('click', () => { S.t = rnd(0, 20000); inp.value = thou(S.t, decOf(S.t)); render(); });
        const pic = div(box, 'b-svgbox g-svg'), out = div(box, 'b-out');
        const help = div(box, 'b-help', 'Der Zahlenstrahl zeigt nur den Ausschnitt zwischen den beiden möglichen Ergebnissen, wie unter einer Lupe. Zieh den Punkt.');
        heroOnly(box, pic, [ctr, row, out, help], 420);
        const X0 = 40, X1 = 520, Y = 92;
        dragSVG(pic, (i, x) => {
            const [p] = PL[S.p], lo = Math.floor(S.t / p) * p, sub = p / 10;
            S.t = lo + clamp(Math.round((x - X0) / (X1 - X0) * 10), 0, 9) * sub;
            inp.value = thou(S.t, decOf(S.t)); render();
        });
        function render() {
            const [p, name, d, next] = PL[S.p], lo = Math.floor(S.t / p) * p, hi = lo + p, up = S.t - lo >= p / 2, r = up ? hi : lo;
            const xOf = t => X0 + (t - lo) / p * (X1 - X0);
            let s = line([X0 - 20, Y], [X1 + 20, Y], 'stroke:' + TXT + ';stroke-width:2');
            for (let i = 0; i <= 10; i++) {
                const x = X0 + i * (X1 - X0) / 10, big = i === 0 || i === 10, mid = i === 5;
                s += line([x, Y - (big ? 14 : mid ? 11 : 7)], [x, Y + (big ? 14 : mid ? 11 : 7)], 'stroke:' + (mid ? LAM : TXT) + ';stroke-width:' + (big ? 2 : 1.3) + (mid ? ';stroke-dasharray:3 3' : ''));
                if (!big && !mid) s += T(x, Y + 26, thou(lo + i * p / 10, d + 1), 'g-small', 'middle', 'font-size:12px');
            }
            s += T(X0, Y - 26, thou(lo, d), 'g-val', 'middle', up ? '' : 'fill:' + PHI + ';font-weight:700');
            s += T(X1, Y - 26, thou(hi, d), 'g-val', 'middle', up ? 'fill:' + PHI + ';font-weight:700' : '');
            s += T((X0 + X1) / 2, Y + 44, 'Mitte ' + thou(lo + p / 2, d + 1), 'g-small', 'middle', 'fill:' + LAM);
            const x = clamp(xOf(S.t), X0, X1);
            s += '<path d="M' + f1(x) + ' ' + (Y - 4) + ' L' + f1(up ? X1 : X0) + ' ' + (Y - 4) + '" style="stroke:' + PHI + ';stroke-width:4;opacity:0.55"/>';
            s += line([x, Y + 8], [x, Y + 62], 'stroke:' + LAM + ';stroke-width:1;stroke-dasharray:2 3') + T(Math.min(Math.max(x, 70), 490), Y + 78, thou(S.t, decOf(S.t)), 'g-pt');
            s += handle([x, Y], 0, LAM);
            pic.innerHTML = svg(560, 180, 'Zahlenstrahl zwischen ' + thou(lo, d) + ' und ' + thou(hi, d), s);
            const digit = Math.floor(S.t / (p / 10)) % 10;
            out.innerHTML = '<p class="g5-big">' + thou(S.t, decOf(S.t)) + ' ≈ ' + thou(r, d) + '</p>' +
                '<p>Gerundet auf ' + name + '. Entscheidend ist die Ziffer der ' + next + ': <b>' + digit + '</b>. ' +
                (digit >= 5 ? 'Bei 5, 6, 7, 8 oder 9 wird <b>aufgerundet</b>.' : 'Bei 0, 1, 2, 3 oder 4 wird <b>abgerundet</b>.') + '</p>' +
                (d && r % (p * 10) === 0 ? '<p class="g5-dim">Die Null am Ende bleibt stehen: Sie zeigt, dass auf ' + name + ' gerundet wurde.</p>' : '');
        }
        render();
    });
    /* ---------- cube nets: tap six squares, the cube is rolled over them ---------- */
    // Rolling a cube from square to square: the face lying on the paper is tracked with a rotation matrix.
    // A shape of six squares is a net exactly when every square gets a different face.
    const mm = (A, Bm) => A.map((r, i) => Bm[0].map((_, j) => r.reduce((s, _, k) => s + A[i][k] * Bm[k][j], 0)));
    const ROLL = {                      // world rotations for a roll to the east, west, north (up on the page) and south
        e: [[0, 0, 1], [0, 1, 0], [-1, 0, 0]], w: [[0, 0, -1], [0, 1, 0], [1, 0, 0]],
        n: [[1, 0, 0], [0, 0, 1], [0, -1, 0]], s: [[1, 0, 0], [0, 0, -1], [0, 1, 0]]
    };
    // the face on the paper as a cube-local normal → its number on a die (opposite faces add up to 7)
    const PIPS = { '0,0,-1': 1, '0,0,1': 6, '1,0,0': 3, '-1,0,0': 4, '0,1,0': 2, '0,-1,0': 5 };
    function rollNet(cells) {           // cells: ['c,r', …] → { face: {cell: number}, clash: [cells], connected }
        const set = new Set(cells), face = {}, seen = new Map(), clash = new Set();
        if (!cells.length) return { face, clash: [], connected: false };
        const st = [[cells[0], [[1, 0, 0], [0, 1, 0], [0, 0, 1]]]], visited = new Set([cells[0]]);
        while (st.length) {
            const [c, R] = st.shift();
            const n = [0, 1, 2].map(i => -R[2][i]);                    // R^T · (0, 0, −1)
            const pip = PIPS[n.map(v => v + 0).join(',')];
            face[c] = pip;
            if (seen.has(pip)) { clash.add(c); clash.add(seen.get(pip)); } else seen.set(pip, c);
            const [x, y] = c.split(',').map(Number);
            [['e', 1, 0], ['w', -1, 0], ['n', 0, -1], ['s', 0, 1]].forEach(([d, dx, dy]) => {
                const k = (x + dx) + ',' + (y + dy);
                if (set.has(k) && !visited.has(k)) { visited.add(k); st.push([k, mm(ROLL[d], R)]); }
            });
        }
        return { face, clash: [...clash], connected: visited.size === cells.length };
    }
    // the same shape turned or flipped counts once: the smallest of its eight images, moved to the corner
    function shapeKey(cells) {
        const P = cells.map(c => c.split(',').map(Number)), keys = [];
        for (let k = 0; k < 8; k++) {
            const Q = P.map(([x, y]) => { let a = k & 1 ? [y, x] : [x, y]; if (k & 2) a = [-a[0], a[1]]; if (k & 4) a = [a[0], -a[1]]; return a; });
            const mx = Math.min(...Q.map(q => q[0])), my = Math.min(...Q.map(q => q[1]));
            keys.push(Q.map(q => (q[0] - mx) + ',' + (q[1] - my)).sort().join(' '));
        }
        return keys.sort()[0];
    }
    W('wuerfelnetzos5', function (box) {
        const N = 5, U = 52;
        const START = { kreuz: ['1,1', '0,2', '1,2', '2,2', '3,2', '1,3'], treppe: ['0,1', '1,1', '1,2', '2,2', '2,3', '3,3'], quadrat: ['1,1', '2,1', '1,2', '2,2', '3,2', '1,3'] };
        const S = { on: new Set(START[box.dataset.start] || START.kreuz), found: new Set() };
        const acts = buttons(box, [['rnd', 'Zufälliges Netz', 'b-go'], ['clear', 'Alles löschen']], a => {
            if (a === 'clear') S.on = new Set();
            else {
                const old = shapeKey([...S.on]);
                for (let t = 0; t < 500; t++) {                          // grow a random shape of six squares until it folds
                    const c0 = [rnd(1, 3), rnd(1, 3)], cells = [c0.join(',')];
                    while (cells.length < 6) {
                        const [x, y] = cells[rnd(0, cells.length - 1)].split(',').map(Number), d = [[1, 0], [-1, 0], [0, 1], [0, -1]][rnd(0, 3)];
                        const nx = x + d[0], ny = y + d[1], k = nx + ',' + ny;
                        if (nx >= 0 && ny >= 0 && nx < N && ny < N && !cells.includes(k)) cells.push(k);
                    }
                    const r = rollNet(cells);
                    if (r.connected && !r.clash.length && shapeKey(cells) !== old) { S.on = new Set(cells); break; }
                }
            }
            render();
        });
        const two = div(box, 'b-two'), pic = div(two, 'b-svgbox g-svg'), out = div(two, 'b-out');
        const help = div(box, 'b-help', 'Tippe Quadrate an, um sie hinzuzufügen oder wegzunehmen. Sechs zusammenhängende Quadrate werden sofort geprüft.');
        heroOnly(box, pic, [acts, out, help], 300);
        pic.addEventListener('click', e => {
            if (isHero(box)) return;
            const c = e.target.closest('[data-c]'); if (!c) return;
            const k = c.dataset.c;
            if (S.on.has(k)) S.on.delete(k); else S.on.add(k);
            render();
        });
        const COL = { 1: LAM, 6: LAM, 2: CY, 5: CY, 3: PHI, 4: PHI };
        function render() {
            const cells = [...S.on], n = cells.length;
            const r = n === 6 ? rollNet(cells) : null, ok = r && r.connected && !r.clash.length;
            if (ok) S.found.add(shapeKey(cells));
            let s = '';
            for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
                const k = x + ',' + y, on = S.on.has(k), X = 6 + x * U, Y = 6 + y * U;
                const col = !on ? null : r && r.clash.includes(k) ? RED : ok ? COL[r.face[k]] : LAM;
                s += '<rect data-c="' + k + '" x="' + X + '" y="' + Y + '" width="' + (U - 4) + '" height="' + (U - 4) + '" rx="5" style="' +
                    (on ? area(col, ok ? 0.3 : 0.22, 2) : 'fill:rgba(127,216,238,0.03);stroke:' + DIM + ';stroke-width:1;stroke-dasharray:4 4') + ';cursor:pointer"/>';
                if (on && ok) s += T(X + (U - 4) / 2, Y + (U - 4) / 2 + 8, r.face[k], 'g-pt', 'middle', 'font-size:22px;pointer-events:none');
            }
            pic.innerHTML = svg(N * U + 8, N * U + 8, 'Gitter mit ' + n + ' ausgewählten Quadraten', s);
            let h;
            if (n < 6) h = '<p>Wähle 6 Quadrate aus' + (n ? ', es fehlen noch ' + (6 - n) : '') + '.</p><p class="g5-dim">Ein Würfel hat 6 Flächen, also besteht jedes Würfelnetz aus 6 Quadraten.</p>';
            else if (n > 6) h = '<p class="g-warn">Das sind ' + n + ' Quadrate. Ein Würfel hat nur 6 Flächen.</p>';
            else if (!r.connected) h = '<p class="g-warn">Die Quadrate hängen nicht alle zusammen.</p><p class="g5-dim">Jedes Quadrat muss mit einer ganzen Kante an ein anderes stoßen.</p>';
            else if (r.clash.length) h = '<p class="g-warn"><b>Kein Würfelnetz.</b></p><p>Beim Falten würden die rot markierten Quadrate aufeinanderliegen, und eine Fläche des Würfels bliebe offen.</p>';
            else h = '<p class="g-ok"><b>Ein Würfelnetz!</b></p><p>Die Zahlen zeigen, wie ein Spielwürfel beschriftet wäre: Gegenüberliegende Flächen haben dieselbe Farbe und ergeben zusammen 7.</p>';
            h += '<p class="g5-dim">Gefunden: ' + S.found.size + ' von 11 verschiedenen Würfelnetzen.</p>';
            out.innerHTML = h;
        }
        render();
    });
    /* ---------- band ornaments from circles and rectangles: translate or reflect a motif along a strip ---------- */
    // motifs in a cell of 80 × 80, deliberately without a mirror axis, so that a reflection shows
    const MOTIF = {
        fahne: { l: 'Fahne', d: [['r', 12, 10, 8, 62, LAM], ['r', 20, 10, 40, 24, CY], ['c', 50, 58, 12, PHI]] },
        schluessel: { l: 'Schlüssel', d: [['c', 24, 40, 15, LAM], ['r', 38, 36, 34, 8, CY], ['r', 58, 44, 6, 14, CY], ['r', 66, 44, 6, 10, CY]] },
        blume: { l: 'Blume', d: [['r', 36, 38, 6, 36, PHI], ['c', 39, 24, 13, LAM], ['c', 56, 56, 8, PHI], ['r', 14, 70, 56, 4, CY]] }
    };
    W('bandos5', function (box) {
        const S = { m: box.dataset.motif || 'fahne', op: box.dataset.op || 'schieb' };
        const ctr = div(box, 'b-ctrls');
        seg(ctr, Object.keys(MOTIF).map(k => [k, MOTIF[k].l]), S.m, v => { S.m = v; render(); }, 'Motiv');
        const c2 = div(box, 'b-ctrls');
        seg(c2, [['schieb', 'Verschieben'], ['spiegel', 'Spiegeln, senkrechte Achsen'], ['waag', 'Spiegeln, waagerechte Achse']], S.op, v => { S.op = v; render(); }, 'Bewegung');
        const pic = div(box, 'b-svgbox g-svg os5-band'), out = div(box, 'b-out');
        heroOnly(box, pic, [ctr, c2, out], 460);
        const C = 80, n = 6, X0 = 10, Y0 = 14;
        // one copy of the motif in cell k (row 0 or 1), flipped left–right (fx) or up–down (fy)
        function copy(k, row, fx, fy, faint) {
            const ox = X0 + k * C, oy = Y0 + row * C;
            const X = x => ox + (fx ? C - x : x), Y = y => oy + (fy ? C - y : y);
            return MOTIF[S.m].d.map(([t, a, b, c, d, col]) => t === 'c'                // circle: x, y, r, colour; rectangle: x, y, w, h, colour
                ? '<circle cx="' + f1(X(a)) + '" cy="' + f1(Y(b)) + '" r="' + c + '" style="' + area(d, faint ? 0.12 : 0.3, 1.6) + '"/>'
                : rect(fx ? X(a + c) : X(a), fy ? Y(b + d) : Y(b), c, d, area(col, faint ? 0.12 : 0.3, 1.6))).join('');
        }
        function render() {
            const two = S.op === 'waag', H = Y0 + (two ? 2 : 1) * C + 26;
            let s = '';
            for (let k = 0; k < n; k++) {
                s += rect(X0 + k * C, Y0, C, C, 'fill:none;stroke:' + DIM + ';stroke-width:0.6;stroke-dasharray:3 4');
                if (two) s += rect(X0 + k * C, Y0 + C, C, C, 'fill:none;stroke:' + DIM + ';stroke-width:0.6;stroke-dasharray:3 4');
                const flip = S.op === 'spiegel' && k % 2 === 1;
                s += copy(k, 0, flip, false, false);
                if (two) s += copy(k, 1, false, true, false);
            }
            if (S.op === 'spiegel') for (let k = 1; k < n; k++) s += line([X0 + k * C, Y0 - 8], [X0 + k * C, Y0 + C + 8], 'stroke:' + PHI + ';stroke-width:2;stroke-dasharray:7 5');
            if (two) s += line([X0 - 6, Y0 + C], [X0 + n * C + 6, Y0 + C], 'stroke:' + PHI + ';stroke-width:2;stroke-dasharray:7 5');
            if (S.op === 'schieb') {
                const y = Y0 + C + 14;
                s += line([X0 + 10, y], [X0 + C + 6, y], 'stroke:' + RED + ';stroke-width:2.2') + '<path d="M' + (X0 + C + 10) + ' ' + y + ' l-9 -5 l0 10 z" style="fill:' + RED + '"/>';
                s += T(X0 + C / 2 + 8, y + 14, 'Verschiebungspfeil', 'g-small', 'middle', 'fill:' + RED + ';font-size:11px');
            }
            pic.innerHTML = svg(X0 * 2 + n * C, H + (S.op === 'schieb' ? 8 : 0), 'Bandornament aus dem Motiv ' + MOTIF[S.m].l, s);
            out.innerHTML = {
                schieb: '<p><b>Verschiebung:</b> Jedes Motiv entsteht aus dem vorigen durch dieselbe Verschiebung nach rechts, um eine Kästchenbreite. Alle Motive zeigen in dieselbe Richtung.</p>',
                spiegel: '<p><b>Spiegelung an senkrechten Achsen:</b> Jedes Motiv ist das Spiegelbild seines Nachbarn. Die grünen Linien sind die Spiegelachsen. Jedes zweite Motiv ist umgeklappt.</p>',
                waag: '<p><b>Spiegelung an einer waagerechten Achse:</b> Die untere Reihe ist das Spiegelbild der oberen. Oben und unten ist vertauscht, links und rechts nicht.</p>'
            }[S.op] + '<p class="g5-dim">Alle Motive sind deckungsgleich: gleiche Form, gleiche Größe.</p>';
        }
        render();
    });
    /* ---------- counting before digits: notches on a tally stick, Babylonian wedges ---------- */
    // a vertical wedge (1) and a corner wedge (10) in the style="" colours of the book pages
    const wedge = (x, y, c) => '<path d="M' + f1(x - 6) + ' ' + f1(y) + ' L' + f1(x + 6) + ' ' + f1(y) + ' L' + f1(x) + ' ' + f1(y + 9) + ' Z" style="fill:' + c + ';stroke:none"/>' +
        '<path d="M' + f1(x) + ' ' + f1(y + 5) + ' L' + f1(x) + ' ' + f1(y + 26) + '" style="stroke:' + c + ';stroke-width:2.6;stroke-linecap:round;fill:none"/>';
    const corner = (x, y, c) => '<path d="M' + f1(x + 15) + ' ' + f1(y - 10) + ' L' + f1(x) + ' ' + f1(y) + ' L' + f1(x + 15) + ' ' + f1(y + 10) + '" style="stroke:' + c + ';stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;fill:none"/>' +
        '<path d="M' + f1(x - 1) + ' ' + f1(y) + ' L' + f1(x + 8) + ' ' + f1(y - 5) + ' L' + f1(x + 8) + ' ' + f1(y + 5) + ' Z" style="fill:' + c + ';stroke:none"/>';
    W('zahlzeichenos5', function (box) {
        const S = { mode: box.dataset.mode || 'babylon', v: +(box.dataset.v || 2026), n: +(box.dataset.n || 17) };
        const hero = isHero(box);
        const ctr = div(box, 'b-ctrls');
        seg(ctr, [['kerbholz', 'Kerbholz und Strichliste'], ['babylon', 'Babylonische Keilschrift']], S.mode, v => { S.mode = v; render(); }, 'Zahlzeichen');
        const kBox = buttons(box, [['p1', '+ 1'], ['p5', '+ 5'], ['m1', '− 1'], ['zero', 'Auf 0']], a => {
            S.n = clamp(S.n + (a === 'p1' ? 1 : a === 'p5' ? 5 : a === 'm1' ? -1 : -S.n), 0, 60); render();
        });
        const bBox = div(box, '');
        const rv = range(bBox, { label: 'Zahl', min: 1, max: 7200, step: 1, value: S.v, fmt: v => grp(v), onInput: v => { S.v = v; render(); } });
        const st = div(bBox, 'b-ctrls');
        st.innerHTML = '<span class="b-stepper"><button type="button" data-d="-1" aria-label="eins weniger">−</button><button type="button" data-d="1" aria-label="eins mehr">+</button></span>' +
            '<button type="button" class="b-btn" data-d="60">+ 60</button><button type="button" class="b-btn" data-d="-60">− 60</button>';
        st.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; S.v = clamp(S.v + +b.dataset.d, 1, 7200); rv.set(S.v); render(); });
        const pic = div(box, 'b-svgbox g-svg'), out = div(box, 'b-out');
        heroOnly(box, pic, [ctr, kBox, bBox, out], 380);
        function render() {
            const kerb = S.mode === 'kerbholz';
            if (!hero) { kBox.style.display = kerb ? '' : 'none'; bBox.style.display = kerb ? 'none' : ''; }
            let s = '', Wd = 560, Ht;
            if (kerb) {
                const n = S.n, L = 500;
                // the stick: a long rounded bar with a notch for every item, every fifth one longer
                s += '<rect x="20" y="20" width="' + (L + 20) + '" height="44" rx="20" style="fill:rgba(198,140,72,0.28);stroke:#c68c48;stroke-width:2"/>';
                for (let i = 0; i < n; i++) {
                    const x = 40 + i * (L - 20) / 59, long = (i + 1) % 5 === 0;
                    s += line([x, long ? 22 : 30], [x, long ? 62 : 54], 'stroke:' + (long ? LAM : TXT) + ';stroke-width:' + (long ? 2.6 : 1.8) + ';stroke-linecap:round');
                }
                // the tally sheet: bundles of five, four upright and one across
                const per = 10, bw = 34;
                for (let b = 0; b * 5 < n; b++) {
                    const k = Math.min(5, n - b * 5), x0 = 24 + (b % per) * (bw + 18), y0 = 92 + Math.floor(b / per) * 54;
                    for (let i = 0; i < Math.min(k, 4); i++) s += line([x0 + i * 9, y0], [x0 + i * 9, y0 + 36], 'stroke:' + TXT + ';stroke-width:2.2;stroke-linecap:round');
                    if (k === 5) s += line([x0 - 5, y0 + 30], [x0 + 32, y0 + 6], 'stroke:' + LAM + ';stroke-width:2.4;stroke-linecap:round');
                }
                Ht = 92 + Math.max(1, Math.ceil(Math.ceil(n / 5) / per)) * 54;
                pic.innerHTML = svg(Wd, Ht, 'Kerbholz und Strichliste mit ' + n + ' Strichen', s);
                const b5 = Math.floor(n / 5), r = n % 5;
                out.innerHTML = '<p class="g5-big">' + n + '</p><p>' + (b5 ? b5 + (b5 === 1 ? ' Fünferbündel' : ' Fünferbündel') + (r ? ' und ' + r + (r === 1 ? ' einzelner Strich' : ' einzelne Striche') : '') : r + (r === 1 ? ' einzelner Strich' : ' einzelne Striche')) +
                    (b5 ? ': $' + b5 + ' \\cdot 5' + (r ? ' + ' + r : '') + ' = ' + n + '$' : '') + '</p>' +
                    '<p class="g5-dim">Auf dem Kerbholz ist jede fünfte Kerbe länger. So muss man nicht jede einzelne Kerbe zählen, sondern nur die Bündel.</p>';
                math(out);
            } else {
                const v = S.v, D = [Math.floor(v / 3600), Math.floor(v / 60) % 60, v % 60];
                let first = D.findIndex(d => d > 0); if (first < 0) first = 2;
                const used = D.slice(first), PV = [3600, 60, 1].slice(first);
                let x = 24;
                used.forEach((d, i) => {
                    const tens = Math.floor(d / 10), ones = d % 10, x0 = x;
                    if (!d) { s += rect(x, 24, 40, 52, 'fill:none;stroke:' + DIM + ';stroke-width:1.2;stroke-dasharray:4 4'); x += 40; }
                    for (let t = 0; t < tens; t++) {
                        const two = tens > 3, row = two ? Math.floor(t / 3) : 0, col = two ? t % 3 : t;
                        s += corner(x + col * 18, two ? (row ? 64 : 36) : 50, LAM);
                    }
                    if (tens) x += Math.min(tens, 3) * 18 + (ones ? 4 : 0);
                    const rows = ones > 6 ? 3 : ones > 3 ? 2 : 1, perRow = Math.ceil(ones / rows), y1 = [37, 24, 16][rows - 1], dy = rows === 3 ? 22 : 26;
                    for (let o = 0; o < ones; o++) s += wedge(x + 8 + (o % perRow) * 14, y1 + Math.floor(o / perRow) * dy, LAM);
                    if (ones) x += 4 + perRow * 14;
                    s += T((x0 + x) / 2, 106, '· ' + grp(PV[i]), 'g-small');
                    s += T((x0 + x) / 2, 126, d, 'g-val');
                    x += 30;
                });
                Wd = Math.max(220, x); Ht = 136;
                pic.innerHTML = svg(Wd, Ht, 'Die Zahl ' + v + ' in babylonischer Keilschrift', s);
                pic.firstChild.setAttribute('width', Math.round(Wd * 1.5));                   // the wedges are small: draw them half as large again
                out.innerHTML = '<p class="g5-big">' + grp(v) + '</p><p>$' + used.map((d, i) => d + (PV[i] > 1 ? ' \\cdot ' + tg(PV[i]) : '')).join(' + ') + ' = ' + tg(v) + '$</p>' +
                    '<p class="g5-dim">Ein senkrechter Keil zählt 1, ein Winkelhaken 10. Jede Stelle nach links ist 60-mal so viel wert.' +
                    (used.includes(0) ? ' Eine leere Stelle hatte lange kein eigenes Zeichen: Man sah nur eine Lücke.' : '') + '</p>';
                math(out);
            }
        }
        render();
    });
})();
