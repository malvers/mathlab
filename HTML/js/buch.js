/* buch.js — behaviour of the interactive textbook pages (HTML/buch/…), shared by every chapter.
 *
 * A chapter page is plain HTML; this file turns its markup into the book:
 *   section.b-sec[id][data-toc]          → entry in the chapter list (left) and the pill strip (narrow screens)
 *   .b-tasks > .b-task[data-lvl]         → numbered task with level mark, "Tipp" / "Lösung" buttons for .b-hint / .b-sol
 *   .b-tasks[data-abc="3"]               → the same tasks as parts of task 3: numbered 3a, 3b, ...
 *   .b-check > .b-q[data-ans] / [data-mc]→ self-check: answer field (fraction, decimal comma or percent) or choice
 *   a.b-lab[data-lab]                    → lab card with the lab's own icon from js/labs-icons.js (without: the book icon)
 *   [data-widget="name"]                 → interactive widget registered with Buch.widget(name, init)
 * Maths: $…$ and $$…$$ via KaTeX auto-render (loaded by the page, fires 'katex-ready').
 * Solved self-checks are remembered per browser (localStorage, wrapped - the page works without it).
 * Debug window (js/debug-window.js) only with ?debug in the address.
 * English editions (buch/<book>-en/, <html lang="en">): t(de, en) picks the words of this file, numbers get a decimal
 * point; the widget modules are translated by js/buch-en.js, which those pages load before this file.
 * Spanish editions (buch/<book>-es/, <html lang="es">, package ES0, 12.10.2026): t(de, en, es) picks the third word,
 * numbers keep the decimal comma; the widget modules are translated by js/buch-es.js. Buch.en stays true only for English.
 * Italian editions (buch/<book>-it/, <html lang="it">, package IT0, 18.10.2026): t(de, en, es, it) picks the fourth word
 * (a missing Italian falls back to German), numbers keep the decimal comma, the widget modules are translated by js/buch-it.js.
 * French editions (buch/<book>-fr/, <html lang="fr">, package FR0, 22.10.2026): t(de, en, es, it, fr) picks the fifth word
 * (a missing French falls back to German), numbers keep the decimal comma, the widget modules are translated by js/buch-fr.js.
 * Swahili editions (buch/<book>-sw/, <html lang="sw">, package SW0, 03.11.2026, Kenya): t(de, en, es, it, fr, sw) picks the
 * sixth word (a missing Swahili falls back to German); numbers get a decimal point as in Kenyan schools (Buch.dot, true for
 * English and Swahili), the widget modules are translated by js/buch-sw.js. Buch.en stays true only for English.
 * Portuguese (Portugal), Dutch and Turkish editions (buch/<book>-pt/, -nl/, -tr/, <html lang="pt" | "nl" | "tr">, package
 * arch3, 08.11.2026): t(de, en, es, it, fr, sw, pt, nl, tr) picks the seventh, eighth or ninth word (a missing one falls
 * back to German); all three keep the decimal comma (Buch.dot stays false), the widget modules are translated by
 * js/buch-pt.js, js/buch-nl.js, js/buch-tr.js. Turkish capitals go through toLocaleUpperCase('tr-TR') (i → İ).
 * Ukrainian editions (buch/<book>-uk/, <html lang="uk">, package UK0, 20.12.2026): t(de, en, es, it, fr, sw, pt, nl, tr, uk)
 * picks the tenth word (a missing one falls back to German); the decimal comma stays (Buch.dot false), tg/ctg/arctg in the
 * formulas through KaTeX macros (MATH_OPTS), the widget modules are translated by js/buch-uk.js (tools/buch-uk/README.md).
 * Dari editions (Afghan Persian, ISO 639-3 prs; buch/<book>-prs/, <html lang="fa-AF" dir="rtl">, package PRS0, 25.12.2026):
 * t(de, en, es, it, fr, sw, pt, nl, tr, uk, prs) picks the eleventh word (a missing one falls back to German); the decimal
 * comma stays (Buch.dot false), × for every \cdot through a KaTeX macro, the digits are written 0-9 and shown as Persian
 * digits by the font (js/buch-prs.css), the page runs right to left while formulas and widgets stay left to right; the
 * widget modules are translated by js/buch-prs.js (tools/buch-prs/README.md).
 * Arabic editions (Modern Standard Arabic, buch/<book>-ar/, <html lang="ar" dir="rtl">, package AR0, 31.12.2026):
 * t(de, en, es, it, fr, sw, pt, nl, tr, uk, prs, ar) picks the twelfth word (a missing one falls back to German); the decimal
 * comma stays (Buch.dot false), × for a \cdot next to a digit (KaTeX preProcess - the dot of "3 · 4" would read like the
 * Arabic zero ٠), the digits are written 0-9 and shown as Arabic-Indic digits ٠–٩ by the font (js/buch-ar.css), task parts
 * of a training book count 3أ، 3ب …, the page runs right to left while formulas and widgets stay left to right; the widget
 * modules are translated by js/buch-ar.js (tools/buch-ar/README.md).
 * Chinese editions (buch/<book>-zh/, <html lang="zh-CN">, package ZH0, 20.12.2026, Mainland China, simplified
 * characters; public since 01.01.2027): t(de, en, es, it, fr, sw, pt, nl, tr, uk, prs, ar, zh) picks the thirteenth word (a missing one falls
 * back to German); numbers get a decimal point as Chinese schools write it (Buch.dot), a short formula and the full-width
 * sign after it are glued together (glue), the widget modules are translated by js/buch-zh.js (tools/buch-zh/README.md).
 */
(function () {
    'use strict';

    // the language of the page: German books as before, English editions (Doc, 10.10.2026: "übersetz unser 1. Buch ins EN")
    // and Spanish editions (Doc, 12.10.2026: "übersetze bitte drei Bücher ins Spanische"): Buch.lang = 'de' | 'en' | 'es'
    // and Italian editions (Doc, 18.10.2026: "Bitte in Italienisch"): Buch.lang = 'de' | 'en' | 'es' | 'it'
    // and French editions (Doc, 22.10.2026: "mach die Übersetzung der Bücher in Französisch"): Buch.lang = … | 'fr'
    // and Swahili editions for Kenya (Doc, 03.11.2026: "übersetz mal bitte BGY11 in Suaheli (Kenia)"): Buch.lang = … | 'sw'
    // and Portuguese (Portugal), Dutch and Turkish editions (package arch3, 08.11.2026): Buch.lang = … | 'pt' | 'nl' | 'tr'
    // and Ukrainian editions (package UK0, 20.12.2026: "starte mit Ukrainisch … es geht ja um die Kinder"): Buch.lang = … | 'uk'
    // and Dari editions for the girls of Afghanistan (package PRS0, 25.12.2026: "als Symbol würde ich das auf jeden Fall machen"):
    // Buch.lang = … | 'prs' - the page says lang="fa-AF" (Dari has no two-letter code of its own; prs is the ISO 639-3 code)
    // and Arabic editions (package AR0, 31.12.2026: "Ja, starte bitte die Übersetzung ins Arabische"): Buch.lang = … | 'ar'
    // and Chinese editions (package ZH0, 20.12.2026, Mainland China, <html lang="zh-CN">): Buch.lang = … | 'zh'
    const LANG = /^en/i.test(document.documentElement.lang || '') ? 'en' : /^es/i.test(document.documentElement.lang || '') ? 'es' : /^it/i.test(document.documentElement.lang || '') ? 'it' :
        /^fr/i.test(document.documentElement.lang || '') ? 'fr' : /^sw/i.test(document.documentElement.lang || '') ? 'sw' :
        /^pt/i.test(document.documentElement.lang || '') ? 'pt' : /^nl/i.test(document.documentElement.lang || '') ? 'nl' : /^tr/i.test(document.documentElement.lang || '') ? 'tr' :
        /^uk/i.test(document.documentElement.lang || '') ? 'uk' : /^(fa-AF|prs)\b/i.test(document.documentElement.lang || '') ? 'prs' :
        /^ar\b/i.test(document.documentElement.lang || '') ? 'ar' : /^zh/i.test(document.documentElement.lang || '') ? 'zh' : 'de';
    const EN = LANG === 'en', ES = LANG === 'es', IT = LANG === 'it', FR = LANG === 'fr', SW = LANG === 'sw', PT = LANG === 'pt', NL = LANG === 'nl', TR = LANG === 'tr', UK = LANG === 'uk', PRS = LANG === 'prs', AR = LANG === 'ar', ZH = LANG === 'zh';
    // the decimal point: English, Swahili as Kenyan schools write it (0.5 · 10,000 · 30%), and Chinese (0.5 · 10 000 · 30%)
    const DOT = EN || SW || ZH;
    // a word without its Spanish (Italian, French, Swahili, Portuguese, Dutch, Turkish) falls back to German, never to English
    const t = (de, en, es, it, fr, sw, pt, nl, tr, uk, prs, ar, zh) => EN ? en : ES && es !== undefined ? es : IT && it !== undefined ? it : FR && fr !== undefined ? fr : SW && sw !== undefined ? sw :
        PT && pt !== undefined ? pt : NL && nl !== undefined ? nl : TR && tr !== undefined ? tr : UK && uk !== undefined ? uk : PRS && prs !== undefined ? prs :
        AR && ar !== undefined ? ar : ZH && zh !== undefined ? zh : de;
    // right to left (Dari, Arabic): "back" points to the right, "next" to the left - arrows are not mirrored by the browser
    const RTL = document.documentElement.dir === 'rtl';
    const BACK = RTL ? '→' : '←', NEXT = RTL ? '←' : '→';
    // capitals: Turkish has a dotted capital İ for i and a dotless I for ı ("Bölüm" → "BÖLÜM", "içindekiler" → "İÇİNDEKİLER")
    const upper = s => TR ? String(s).toLocaleUpperCase('tr-TR') : String(s).toUpperCase();

    // The debug window only on request: ?debug in the address (Doc, 09.10.2026: "im Moment brauchen wir es ja nicht").
    // Loaded from beside this file; its own autostart (DOMContentLoaded) may already be past, so start it here.
    const ME = document.currentScript && document.currentScript.src;
    if (ME && new URLSearchParams(location.search).has('debug')) {
        const sc = document.createElement('script');
        sc.src = ME.replace(/buch\.js(\?.*)?$/, 'debug-window.js');
        sc.onload = () => { try { DebugWindow.init(); dbg('debug window on'); } catch (_) { } };
        document.head.appendChild(sc);
    }

    function dbg(msg) {
        try { if (typeof DebugWindow !== 'undefined' && DebugWindow.log) DebugWindow.log('[buch] ' + msg); } catch (_) { }
    }

    // ---------- numbers ----------
    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; }

    // exact fractions for probabilities read off a tree (integers only)
    class Frac {
        constructor(n, d = 1) {
            if (d < 0) { n = -n; d = -d; }
            const g = gcd(n, d);
            this.n = n / g; this.d = d / g;
        }
        mul(o) { return new Frac(this.n * o.n, this.d * o.d); }
        add(o) { return new Frac(this.n * o.d + o.n * this.d, this.d * o.d); }
        sub(o) { return new Frac(this.n * o.d - o.n * this.d, this.d * o.d); }
        get value() { return this.n / this.d; }
        tex() { return this.d === 1 ? String(this.n) : '\\tfrac{' + this.n + '}{' + this.d + '}'; }
        texBig() { return this.d === 1 ? String(this.n) : '\\dfrac{' + this.n + '}{' + this.d + '}'; }
    }

    // German number: comma, up to `digits` decimals, trailing zeros dropped (English editions: decimal point; Spanish: comma)
    function fmt(x, digits = 4) {
        if (!isFinite(x)) return '–';
        let s = Number(x).toFixed(digits);
        if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
        if (s === '-0') s = '0';                                          // a rounding rest like -2e-16 (sin 360°)
        return DOT ? s : s.replace('.', ',');
    }
    // the same inside TeX: the comma must not add space ({,})
    function texNum(x, digits = 4) { return fmt(x, digits).replace(',', '{,}'); }
    // terms in TeX: signed number "+ 2{,}5" / "- 2{,}5" (empty for 0; first = no plus in front)
    function sg(v, d = 2, first = false) {
        if (Math.abs(v) < 1e-12) return '';
        const s = texNum(Math.abs(v), d);
        if (first) return (v < 0 ? '-' : '') + s;
        return v < 0 ? ' - ' + s : ' + ' + s;
    }
    // coefficient in front of a variable: 1 → "", −1 → "-", else the number
    function co(v, d = 2) { return Math.abs(v - 1) < 1e-9 ? '' : Math.abs(v + 1) < 1e-9 ? '-' : texNum(v, d); }
    // signed term with a variable: "+ x", "- 2{,}5x", empty for 0
    function sgx(v, x, d = 2) { if (Math.abs(v) < 1e-12) return ''; const a = Math.abs(v); return (v < 0 ? ' - ' : ' + ') + (Math.abs(a - 1) < 1e-9 ? '' : texNum(a, d)) + x; }
    // a term in JS notation ("x^2", "2^x", "sin(x)") as a function of x
    function compile(expr) {
        const e = String(expr).replace(/\^/g, '**');
        // eslint-disable-next-line no-new-func
        return new Function('x', 'with (Math) { return (' + e + '); }');
    }
    function pct(x, digits = 1) { return fmt(x * 100, digits) + (DOT ? '%' : ' %'); }

    // what a student types: "1/36", "0,25", "25 %", "≈ 0.49", "1 / 3"
    function parseAnswer(raw) {
        if (raw == null) return NaN;
        let s = String(raw).trim().replace(/[≈~\s]/g, '').replace(/−/g, '-');
        // a Dari (Persian or Arabic) keyboard types its own digits ۰–۹ / ٠–٩, the decimal mark ٫, the thousands mark ٬ and ٪
        s = s.replace(/[\u06F0-\u06F9]/g, d => d.charCodeAt(0) - 0x06F0).replace(/[\u0660-\u0669]/g, d => d.charCodeAt(0) - 0x0660)
            .replace(/\u066B/g, ',').replace(/[\u066C\u200E\u200F]/g, '').replace(/\u066A/g, '%');
        if (!s) return NaN;
        // what pupils write around the number: "x = 5", "+24", "€40", "60°", "40 €", "12 cm²", "80 km/h" - the number
        // counts, not its unit (second check of 12.10.2026, note X1: correct answers with a unit were marked wrong)
        s = s.replace(/^[a-zA-Z][a-zA-Z0-9_]*=/, '').replace(/^\+/, '').replace(/^€/, '');
        let percent = false;
        if (s.endsWith('%')) { percent = true; s = s.slice(0, -1); }
        else if (s.startsWith('%')) { percent = true; s = s.slice(1); }   // Turkish writes the sign first: "%30" (Arf, 08.11.2026)
        const unit = s.match(/^(.*\d)([a-zA-ZäöüÄÖÜß°€²³µ\/.\u0621-\u064A\u067E-\u06D5\u200C]{1,16})$/);   // also a Dari unit (۵ متر)
        if (unit && !/^e-?\d/i.test(unit[2])) s = unit[1];
        if (DOT && /^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');  // English (and Kenyan) "1,500" is fifteen hundred
        s = s.replace(/,/g, '.');
        let v;
        const m = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
        if (m) v = parseFloat(m[1]) / parseFloat(m[2]);
        else if (/^-?\d*\.?\d+(e-?\d+)?$/i.test(s)) v = parseFloat(s);
        else return NaN;
        return percent ? v / 100 : v;
    }
    function matches(raw, expected, tol) {
        if (matchOne(raw, expected, tol)) return true;
        // the comma languages write thousands with a dot ("1.000", "4.026.599" - German, Dutch, Turkish pages): that
        // reading counts too, but only as a second try, so "1.5" for 1,5 still works. Not for a leading 0 ("0.125")
        const t = String(raw == null ? '' : raw).trim();
        return !DOT && /(?:^|[^\d.,])[1-9]\d{0,2}(?:\.\d{3})+(?![\d.])/.test(t) &&
            matchOne(t.replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1'), expected, tol);
    }
    function matchOne(raw, expected, tol) {
        const v = parseAnswer(raw), e = parseAnswer(expected);
        if (isNaN(v) || isNaN(e)) return false;
        if (tol == null) tol = (Number.isInteger(e) && !String(expected).includes('/')) ? 0 : 0.005;
        const near = (a, b) => Math.abs(a - b) <= tol + 1e-12;
        if (near(v, e)) return true;
        // "25" and "25 %" both mean 25 percent when only one side carries the % sign
        const rp = /%\s*$/.test(String(raw).trim()), ep = /%\s*$/.test(String(expected).trim());
        return rp !== ep && (rp ? near(v * 100, e) : near(v, e * 100));
    }

    // ---------- storage (never required) ----------
    const KEY = 'buch:' + location.pathname.replace(/^.*\/buch\//, '');
    function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (_) { return {}; } }
    function save(state) { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) { } }
    const state = load();

    // ---------- icons (plain geometry, SVG) ----------
    const ICON = {
        ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
        bad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
        ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
        // a page of the lab that belongs to the book (practice sheets, applications, a sister book): an open book with a tick
        // (Doc, 24.10.2026, on "Mehr üben online": "ein Icon entwickeln, was auf einen Link im Buch deutet")
        buch: '<svg class="b-ic-buch" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10.5 5 8.5 4.5 3 4.5v13c5.5 0 7.5.5 9 2 1.5-1.5 3.5-2 9-2v-13c-5.5 0-7.5.5-9 2z"/><path d="M12 6.5v13"/><path d="M14.8 11.6l1.9 1.9 3.3-3.6"/></svg>'
    };

    // ---------- maths ----------
    const MATH_OPTS = {
        delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
        ],
        throwOnError: false
    };
    // Ukrainian editions (package UK0): the trigonometric functions as Ukrainian schools write them - tg, ctg, arctg - so a
    // German \tan in a chapter or a widget shows "tg" without anyone changing the TeX (tools/buch-uk/notatsiya.md)
    // Dari editions (package PRS0): Afghan school books multiply with × (and divide with ÷, written in the chapters)
    if (PRS) MATH_OPTS.macros = { '\\cdot': '\\times' };
    // Arabic editions (package AR0): × for a product next to a digit (3 \cdot 4, 2 \cdot x) - a "·" between Arabic-Indic
    // digits reads like their zero ٠; a scalar product of two vectors (\vec a \cdot \vec b) keeps its dot
    // (not after a superscript or subscript group: A^{-1} \cdot A keeps its dot)
    if (AR) MATH_OPTS.preProcess = tex => tex.replace(/(?<![\^_]\{[^{}]*)(\d|\d\})(\s*)\\cdot(?![A-Za-z])(\s*)/g, '$1$2\\times$3')
        .replace(/\\cdot(?![A-Za-z])(\s*)(?=\{?\d)/g, '\\times$1')
        // and the Arabic percent sign ٪ (U+066A) for \%, as the chapter text writes it (KaTeX_Main draws it with Vazirmatn)
        .replace(/\\%/g, '\\char"066A ');
    if (UK) MATH_OPTS.macros = { '\\tan': '\\operatorname{tg}', '\\cot': '\\operatorname{ctg}', '\\arctan': '\\operatorname{arctg}',
        '\\arccot': '\\operatorname{arcctg}' };
    function math(el) {
        if (!el) return;
        if (typeof window.renderMathInElement === 'function') {
            try { window.renderMathInElement(el, MATH_OPTS); } catch (e) { dbg('katex ' + e.message); }
            if (ZH) glue(el);
        }
    }
    // Chinese editions (package ZH0): a formula is an atomic box for the line breaker, so a ，。： right after it may start
    // the next line, which Chinese typography never does (避头尾); a short formula and the full-width signs after it go
    // into one unbreakable span (.b-glue in js/buch.css). Long formulas stay breakable.
    function glue(root) {
        root.querySelectorAll('.katex').forEach(k => {
            if (k.closest('.katex-display, .b-glue')) return;
            const p = k.parentElement;
            const box = p && !p.className && p.childElementCount === 1 && p.tagName === 'SPAN' ? p : k;
            const n = box.nextSibling, tex = k.querySelector('annotation');
            if (!n || n.nodeType !== 3 || (tex && tex.textContent.length > 40)) return;
            const m = /^\u2060?[，。：；？！）、”]+/.exec(n.data);
            if (!m) return;
            const w = document.createElement('span');
            w.className = 'b-glue';
            box.before(w); w.appendChild(box); w.appendChild(document.createTextNode(m[0]));
            n.data = n.data.slice(m[0].length);
        });
    }
    window.addEventListener('katex-ready', () => math(document.querySelector('.b-main')));

    // ---------- tasks ----------
    // the letters of task parts in Arabic books (أ ب ج د هـ و ز ح ط ي), tools/buch-ar/notation.md
    const ABJAD = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح', 'ط', 'ي'];
    function buildTasks(root) {
        root.querySelectorAll('.b-tasks').forEach(list => {
            let no = parseInt(list.dataset.start || '1', 10);
            // a task with parts (training book, data-abc="3"): the parts count 3a, 3b, ... - also in the print appendix
            const abc = list.dataset.abc;
            list.querySelectorAll(':scope > .b-task').forEach(task => {
                const q = task.querySelector(':scope > .b-task-q');
                const hint = task.querySelector(':scope > .b-hint');
                const sol = task.querySelector(':scope > .b-sol');
                const head = document.createElement('div');
                head.className = 'b-task-head';
                const num = document.createElement('div');
                // Arabic editions: the parts in the abjad order of Arabic school books, 3أ، 3ب، 3ج …
                num.className = 'b-task-no'; num.textContent = abc ? abc + (AR ? ABJAD[no++ - 1] || '' : String.fromCharCode(96 + no++)) : no++;
                head.appendChild(num);
                const lvl = document.createElement('span');
                lvl.className = 'b-lvl'; lvl.dataset.lvl = task.dataset.lvl || '1';
                lvl.title = (EN ? ['', 'Basic', 'Intermediate', 'Advanced'] : ES ? ['', 'Básico', 'Intermedio', 'Avanzado'] : IT ? ['', 'Base', 'Intermedio', 'Avanzato'] :
                    FR ? ['', 'Base', 'Intermédiaire', 'Avancé'] : SW ? ['', 'Msingi', 'Kati', 'Juu'] :
                    PT ? ['', 'Básico', 'Intermédio', 'Avançado'] : NL ? ['', 'Basis', 'Gemiddeld', 'Gevorderd'] : TR ? ['', 'Temel', 'Orta', 'İleri'] : UK ? ['', 'Базовий', 'Середній', 'Високий'] : AR ? ['', 'أساسي', 'متوسط', 'متقدّم'] : ZH ? ['', '基础', '中等', '拓展'] : ['', 'Grundlage', 'Mittel', 'Anspruchsvoll'])[+lvl.dataset.lvl] || '';
                lvl.setAttribute('aria-label', t('Niveau: ', 'Level: ', 'Nivel: ', 'Livello: ', 'Niveau : ', 'Kiwango: ', 'Nível: ', 'Niveau: ', 'Seviye: ', 'Рівень: ', 'سطح: ', 'المستوى: ', '难度：') + lvl.title);
                head.appendChild(lvl);
                task.insertBefore(head, q);
                if (q) head.appendChild(q);
                if (!hint && !sol) return;
                const acts = document.createElement('div');
                acts.className = 'b-acts';
                task.insertBefore(acts, hint || sol);
                [[hint, t('Tipp', 'Hint', 'Pista', 'Suggerimento', 'Indice', 'Dokezo', 'Dica', 'Tip', 'İpucu', 'Підказка', 'رهنمایی', 'تلميح', '提示'), 'b-hintbtn'], [sol, t('Lösung', 'Solution', 'Solución', 'Soluzione', 'Solution', 'Suluhisho', 'Solução', 'Oplossing', 'Çözüm', 'Розв’язання', 'حل', 'الحل', '解答'), '']].forEach(([box, label, cls]) => {
                    if (!box) return;
                    box.classList.add('b-reveal');
                    const b = document.createElement('button');
                    b.type = 'button'; b.className = 'b-btn ' + cls; b.textContent = label;
                    b.addEventListener('click', () => {
                        const open = box.classList.toggle('open');
                        b.classList.toggle('open', open);
                    });
                    acts.appendChild(b);
                });
                // the reveals go after the buttons, hint before solution
                if (hint) task.appendChild(hint);
                if (sol) task.appendChild(sol);
            });
        });
    }

    // ---------- reveals outside a task (worked examples): own buttons, no number ----------
    function buildLoose(root) {
        root.querySelectorAll('.b-hint:not(.b-reveal), .b-sol:not(.b-reveal)').forEach(box => {
            if (box.closest('.b-task, .b-q')) return;
            box.classList.add('b-reveal', 'b-loose');
            // hint and solution side by side share one button row
            let prev = box.previousElementSibling;
            while (prev && prev.classList.contains('b-loose')) prev = prev.previousElementSibling;
            let acts = prev && prev.classList.contains('b-acts') ? prev : null;
            if (!acts) {
                acts = document.createElement('div');
                acts.className = 'b-acts b-acts-loose';
                box.parentNode.insertBefore(acts, box);
            }
            const isHint = box.classList.contains('b-hint');
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'b-btn' + (isHint ? ' b-hintbtn' : '');
            b.textContent = isHint ? t('Tipp', 'Hint', 'Pista', 'Suggerimento', 'Indice', 'Dokezo', 'Dica', 'Tip', 'İpucu', 'Підказка', 'رهنمایی', 'تلميح', '提示') : t('Lösung zeigen', 'Show solution', 'Ver solución', 'Mostra la soluzione', 'Voir la solution', 'Onyesha suluhisho', 'Ver solução', 'Oplossing tonen', 'Çözümü göster', 'Показати розв’язання', 'نمایش حل', 'عرض الحل', '查看解答');
            b.addEventListener('click', () => b.classList.toggle('open', box.classList.toggle('open')));
            acts.appendChild(b);
        });
    }

    // ---------- self-checks ----------
    function buildChecks(root) {
        root.querySelectorAll('.b-check').forEach((box, bi) => {
            const id = box.dataset.check || ('c' + bi);
            const qs = Array.from(box.querySelectorAll('.b-q'));
            const title = box.querySelector('.b-box-title');
            let score = null;
            if (title && qs.length) {
                score = document.createElement('span');
                score.className = 'b-check-score';
                title.appendChild(score);
            }
            function updateScore() {
                if (!score) return;
                const done = qs.filter((_, i) => state[id + ':' + i]).length;
                score.textContent = done + ' / ' + qs.length;
                score.classList.toggle('full', done === qs.length);
            }
            qs.forEach((q, i) => {
                const sk = id + ':' + i;
                const sol = q.querySelector(':scope > .b-sol');
                if (sol) sol.classList.add('b-reveal');
                let tries = 0;
                function showSol() { if (sol) sol.classList.add('open'); }
                function solved(val) {
                    state[sk] = val == null ? 1 : val; save(state); updateScore(); showSol();
                }
                if (q.dataset.mc != null) {
                    const btns = Array.from(q.querySelectorAll('.b-mc > button'));
                    const right = parseInt(q.dataset.mc, 10);
                    btns.forEach((b, bi2) => {
                        b.type = 'button';
                        b.addEventListener('click', () => {
                            if (bi2 === right) {
                                btns.forEach(x => x.classList.remove('bad'));
                                b.classList.add('ok'); solved(1);
                            } else {
                                b.classList.add('bad'); tries++;
                                if (tries >= 2) { btns[right].classList.add('ok'); showSol(); }
                            }
                        });
                    });
                    if (state[sk]) { btns[right] && btns[right].classList.add('ok'); showSol(); }
                    return;
                }
                if (q.dataset.ans == null) return;
                if (PRINT) {                                                       // paper: a line to write on
                    const line = document.createElement('div');
                    line.className = 'b-answer'; line.textContent = (q.dataset.label || t('Ergebnis', 'Answer', 'Resultado', 'Risultato', 'Résultat', 'Jibu', 'Resultado', 'Antwoord', 'Sonuç', 'Відповідь', 'جواب', 'النتيجة', '答案')) + ':';
                    q.insertBefore(line, sol || null);
                    return;
                }
                const row = document.createElement('div');
                row.className = 'b-ask';
                const inId = 'b-in-' + id + '-' + i;
                row.innerHTML =
                    '<label for="' + inId + '">' + (q.dataset.label || t('Ergebnis', 'Answer', 'Resultado', 'Risultato', 'Résultat', 'Jibu', 'Resultado', 'Antwoord', 'Sonuç', 'Відповідь', 'جواب', 'النتيجة', '答案')) + '</label>' +
                    '<input class="b-in" id="' + inId + '" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="' + (q.dataset.ph || t('z. B. 3/10', 'e.g. 3/10', 'p. ej. 3/10', 'per es. 3/10', 'p. ex. 3/10', 'k.m. 3/10', 'p. ex. 3/10', 'bijv. 3/10', 'örn. 3/10', 'напр. 3/10', 'مثلاً 3/10', 'مثلًا 3/10', '例如 3/10')) + '">' +
                    '<button type="button" class="b-btn">' + t('Prüfen', 'Check', 'Comprobar', 'Verifica', 'Vérifier', 'Kagua', 'Verificar', 'Controleren', 'Kontrol et', 'Перевірити', 'بررسی', 'تحقّق', '检查') + '</button>' +
                    '<span class="b-fb" aria-live="polite"></span>';
                q.insertBefore(row, sol || null);
                const input = row.querySelector('input'), btn = row.querySelector('button'), fb = row.querySelector('.b-fb');
                function check() {
                    if (!input.value.trim()) return;
                    const ok = matches(input.value, q.dataset.ans, q.dataset.tol != null ? parseFloat(q.dataset.tol) : null);
                    input.classList.toggle('ok', ok); input.classList.toggle('bad', !ok);
                    fb.className = 'b-fb ' + (ok ? 'ok' : 'bad');
                    if (ok) { fb.innerHTML = ICON.ok + t(' richtig', ' correct', ' correcto', ' corretto', ' correct', ' sahihi', ' certo', ' goed', ' doğru', ' правильно', ' درست است', ' صحيح', ' 正确'); solved(input.value); dbg('check ' + sk + ' ok'); return; }
                    tries++;
                    fb.innerHTML = ICON.bad + (tries >= 2 && sol ? t(' noch nicht – schau dir die Lösung an', ' not yet – have a look at the solution', ' todavía no – mira la solución', ' non ancora – guarda la soluzione', ' pas encore – regarde la solution', ' bado – angalia suluhisho', ' ainda não – vê a solução', ' nog niet – bekijk de oplossing', ' henüz değil – çözüme bak', ' ще ні — подивися розв’язання', ' هنوز نه – حل را ببینید', ' ليس بعد – انظر إلى الحل', ' 还不对——看看解答吧') : t(' noch nicht – versuch es noch einmal', ' not yet – try again', ' todavía no – inténtalo otra vez', ' non ancora – riprova', ' pas encore – réessaie', ' bado – jaribu tena', ' ainda não – tenta outra vez', ' nog niet – probeer het nog eens', ' henüz değil – bir daha dene', ' ще ні — спробуй ще раз', ' هنوز نه – یک بار دیگر کوشش کنید', ' ليس بعد – حاول مرة أخرى', ' 还不对——再试一次'));
                    if (tries >= 2) showSol();
                }
                btn.addEventListener('click', check);
                input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
                if (state[sk]) {
                    input.value = typeof state[sk] === 'string' ? state[sk] : '';
                    input.classList.add('ok'); fb.className = 'b-fb ok'; fb.innerHTML = ICON.ok + t(' richtig', ' correct', ' correcto', ' corretto', ' correct', ' sahihi', ' certo', ' goed', ' doğru', ' правильно', ' درست است', ' صحيح', ' 正确'); showSol();
                }
            });
            updateScore();
        });
    }

    // ---------- lab cards ----------
    function buildLabs(root) {
        root.querySelectorAll('a.b-lab').forEach(a => {
            a.target = '_blank'; a.rel = 'noopener';
            const slot = a.querySelector('.b-lab-icon');
            if (slot && !slot.innerHTML.trim()) {
                const icons = (typeof LAB_ICONS !== 'undefined') ? LAB_ICONS : null;
                slot.innerHTML = (icons && icons[a.dataset.lab]) || ICON.buch;
            }
        });
    }

    // ---------- photos (js/buch-fotos.js): one list for every book and every language ----------
    // Doc, 24.10.2026: "Bilder aus der Lebensrealität … das wünsche ich mir wirklich sehr"; 25.10.: the translations
    // get them too, so the photos are placed by this code, not written into each chapter file.
    const BOOK = ((location.pathname.match(/\/buch\/([^/]+)\//) || [])[1] || '').replace(/-(en|es|it|fr|sw|pt|nl|tr|uk|prs|ar|zh)$/, '');
    // the photos live in Cloudflare R2 (bucket "media", folder buch/fotos/), not in git: free delivery, 10 GB
    // (Doc, 25.10.2026: "warum nicht R2?" - "ja! Toll!"); upload: node tools/media_publish.mjs <file> buch/fotos/<name>.jpg
    // The pictures of the print pages for the overview sit beside them (buch/seiten/, js/buch-druck.js).
    const MEDIA = 'https://pub-5e3b331002a14e5a8532e12ebae95bf9.r2.dev/buch/';
    const FOTO_DIR = MEDIA + 'fotos/';
    const fotosReady = new Promise(done => {
        if (window.BUCH_FOTOS || !ME) { done(); return; }
        const sc = document.createElement('script');
        sc.src = ME.replace(/buch\.js(\?.*)?$/, 'buch-fotos.js');
        sc.onload = sc.onerror = () => done();
        document.head.appendChild(sc);
    });
    // one photo of the list: its address, alt text (also a caption) and credit line in the book's language (also js/buch-druck.js)
    function fotoInfo(name) {
        const F = window.BUCH_FOTOS, f = F && F.fotos[name];
        if (!f) return null;
        const lic = f.license === 'public domain' ? t('gemeinfrei', 'public domain', 'dominio público', 'pubblico dominio', 'domaine public', 'milki ya umma', 'domínio público', 'publiek domein', 'kamu malı', 'суспільне надбання', 'مالکیت عمومی', 'ملكية عامة', '公有领域') : f.license;
        // "Bild", not "Foto": photos, paintings and engravings alike; an unknown artist is left out
        return { src: FOTO_DIR + name + '.jpg', alt: (f.alt && (f.alt[LANG] || f.alt.de)) || '',
            credit: t('Bild: ', 'Image: ', 'Imagen: ', 'Immagine: ', 'Image : ', 'Picha: ', 'Imagem: ', 'Afbeelding: ', 'Görsel: ', 'Зображення: ', 'تصویر: ', 'الصورة: ', '图片：') + (f.artist ? f.artist + ' · ' : '') + lic +
                ' · <a href="' + f.page + '" target="_blank" rel="noopener">Wikimedia Commons</a>' };
    }
    function fotos(root, file, print) {
        const F = window.BUCH_FOTOS, list = F && F.books[BOOK] && F.books[BOOK][file];
        if (!list) return;
        list.forEach(p => {
            const f = fotoInfo(p.foto), at = root.querySelector(p.at);
            if (!f || !at || at.dataset.foto === p.foto) return;
            at.dataset.foto = p.foto;
            const fig = document.createElement('figure');
            fig.className = 'b-foto ' + (p.wide ? 'b-foto-breit' : 'b-foto-rechts');
            if (!p.wide) fig.style.width = (p.w || 40) + '%';
            fig.innerHTML = '<img src="' + f.src + '" alt="' + f.alt.replace(/"/g, '&quot;') + '"' + (print ? '' : ' loading="lazy"') + (p.pos ? ' style="object-position:' + p.pos + '"' : '') + '>' +
                '<figcaption>' + f.credit + '</figcaption>';
            if (p.put === 'after') at.after(fig);
            else { at.prepend(fig); at.classList.add('b-mit-foto'); }
        });
    }

    // ---------- chapter list + strip + scroll progress ----------
    function buildToc() {
        const secs = Array.from(document.querySelectorAll('section.b-sec[id][data-toc]'));
        const toc = document.querySelector('.b-toc-list');
        const strip = document.querySelector('.b-strip');
        const links = [];
        secs.forEach(s => {
            const k = s.dataset.tocK || '';
            const label = s.dataset.toc;
            if (toc) {
                const a = document.createElement('a');
                a.href = '#' + s.id;
                a.innerHTML = '<span class="b-toc-k">' + k + '</span><span>' + label + '</span>';
                toc.appendChild(a); links.push([s, a]);
            }
            if (strip) {
                const p = document.createElement('a');
                p.href = '#' + s.id; p.textContent = s.dataset.tocShort || label;
                strip.appendChild(p); links.push([s, p]);
            }
        });
        const bar = document.querySelector('.b-progress');
        let current = null;
        function onScroll() {
            const head = document.querySelector('.b-top');
            const off = (head ? head.offsetHeight : 0) + 90;
            let cur = secs[0] || null;
            secs.forEach(s => { if (s.getBoundingClientRect().top - off <= 0) cur = s; });
            if (cur !== current) {
                current = cur;
                links.forEach(([s, a]) => a.classList.toggle('active', s === cur));
                const pill = links.find(([s, a]) => s === cur && a.parentElement === strip);
                if (pill && strip && strip.offsetParent !== null) {
                    const a = pill[1];
                    strip.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
                }
            }
            if (bar) {
                const max = document.documentElement.scrollHeight - innerHeight;
                bar.style.width = (max > 0 ? Math.min(100, scrollY / max * 100) : 0) + '%';
            }
        }
        addEventListener('scroll', onScroll, { passive: true });
        addEventListener('resize', onScroll);
        onScroll();
    }

    // ---------- small controls for widgets ----------
    // slider row: label, range, live value; returns { input, get, set }
    let rangeNo = 0;
    function range(parent, o) {
        const id = 'b-r' + (++rangeNo);
        const row = document.createElement('div');
        row.className = 'b-range';
        row.innerHTML = '<label for="' + id + '">' + o.label + '</label>' +
            '<input class="b-slider" id="' + id + '" type="range" min="' + o.min + '" max="' + o.max + '" step="' + (o.step || 0.1) + '">' +
            '<output></output>';
        parent.appendChild(row);
        const input = row.querySelector('input'), out = row.querySelector('output');
        const show = () => { out.innerHTML = o.fmt ? o.fmt(+input.value) : fmt(+input.value, 2); };
        input.value = o.value; show();
        input.addEventListener('input', () => { show(); if (o.onInput) o.onInput(+input.value); });
        return { input, get: () => +input.value, set: v => { input.value = v; show(); } };
    }
    // segmented choice: items [[value, label]], returns { get, set }
    function seg(parent, items, value, onPick, aria) {
        const box = document.createElement('div');
        box.className = 'b-seg'; box.setAttribute('role', 'group'); if (aria) box.setAttribute('aria-label', aria);
        box.innerHTML = items.map(([v, l]) => '<button type="button" data-v="' + v + '">' + l + '</button>').join('');
        parent.appendChild(box);
        let cur = value;
        const mark = () => box.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === String(cur)));
        box.addEventListener('click', e => {
            const b = e.target.closest('button'); if (!b) return;
            cur = b.dataset.v; mark(); if (onPick) onPick(cur);
        });
        mark();
        return { el: box, get: () => cur, set: v => { cur = v; mark(); } };
    }
    function div(parent, cls, html) {
        const d = document.createElement('div'); if (cls) d.className = cls; if (html != null) d.innerHTML = html;
        parent.appendChild(d); return d;
    }

    // ---------- the book: chapter list (window.BUCH from the book folder's kapitel.js) ----------
    function buildBook() {
        const B = window.BUCH; if (!B || !B.chapters) return;
        const file = (location.pathname.split('/').pop() || 'index.html');
        const i = B.chapters.findIndex(c => c.file === file);
        const top = document.querySelector('.b-top-book');
        if (top && top.tagName !== 'A') {
            const a = document.createElement('a');
            a.className = 'b-top-book'; a.href = 'index.html'; a.textContent = top.textContent;
            a.title = t('Inhaltsverzeichnis des Buches', 'Contents of the book', 'Índice del libro', 'Indice del libro', 'Sommaire du manuel', 'Yaliyomo katika kitabu', 'Índice do livro', 'Inhoudsopgave van het boek', 'Kitabın içindekiler', 'Зміст підручника', 'فهرست کتاب', 'فهرس الكتاب', '本书目录');
            top.replaceWith(a);
        }
        if (i < 0) return;
        const prev = B.chapters[i - 1], next = B.chapters[i + 1];
        const nav = document.createElement('nav');
        nav.className = 'b-chapnav'; nav.setAttribute('aria-label', t('Blättern', 'Turn the page', 'Pasar página', 'Sfoglia le pagine', 'Changer de chapitre', 'Kurasa', 'Mudar de capítulo', 'Bladeren', 'Bölümler arasında gezin', 'Гортати розділи', 'ورق زدن فصل‌ها', 'تصفّح الفصول', '翻页'));
        const card = (c, dir) => c
            ? '<a class="b-chapcard ' + dir + '" href="' + c.file + '"><span class="b-chapcard-k">' + (dir === 'prev' ? t('← ZURÜCK', '← BACK', '← ATRÁS', '← INDIETRO', '← PRÉCÉDENT', '← NYUMA', '← ANTERIOR', '← TERUG', '← GERİ', '← НАЗАД', '→ قبلی', '→ السابق', '← 上一章') : t('WEITER →', 'NEXT →', 'SIGUIENTE →', 'AVANTI →', 'SUIVANT →', 'MBELE →', 'SEGUINTE →', 'VERDER →', 'İLERİ →', 'ДАЛІ →', 'بعدی ←', 'التالي ←', '下一章 →')) +
              t(' · KAPITEL ', ' · CHAPTER ', ' · CAPÍTULO ', ' · CAPITOLO ', ' · CHAPITRE ', ' · SURA ', ' · CAPÍTULO ', ' · HOOFDSTUK ', ' · BÖLÜM ', ' · РОЗДІЛ ', ' · فصل ', ' · الفصل ', ' · 第 ') + c.k + (ZH ? ' 章' : '') + '</span><span class="b-chapcard-t">' + c.title + '</span></a>'
            : '<a class="b-chapcard ' + dir + '" href="index.html"><span class="b-chapcard-k">' + (dir === 'prev' ? BACK + ' ' : '') + t('INHALT', 'CONTENTS', 'ÍNDICE', 'INDICE', 'SOMMAIRE', 'YALIYOMO', 'ÍNDICE', 'INHOUD', 'İÇİNDEKİLER', 'ЗМІСТ', 'فهرست', 'المحتويات', '目录') + (dir === 'next' ? ' ' + NEXT : '') +
              '</span><span class="b-chapcard-t">' + t('Alle Kapitel', 'All chapters', 'Todos los capítulos', 'Tutti i capitoli', 'Tous les chapitres', 'Sura zote', 'Todos os capítulos', 'Alle hoofdstukken', 'Tüm bölümler', 'Усі розділи', 'همه فصل‌ها', 'كل الفصول', '全部章节') + '</span></a>';
        nav.innerHTML = card(prev, 'prev') + card(next, 'next');
        const foot = document.querySelector('.b-foot');
        if (foot) foot.parentNode.insertBefore(nav, foot); else document.querySelector('.b-main').appendChild(nav);
    }

    // the table of contents: chapter cards grouped by Lernbereich, with the solved self-checks of this browser
    function buildIndex() {
        const B = window.BUCH, box = document.querySelector('.b-chapters');
        if (!B || !box) return;
        const folder = location.pathname.replace(/^.*\/buch\//, '').replace(/[^/]*$/, '');
        let html = '', last = '';
        B.chapters.forEach(c => {
            if (c.lb !== last) { html += '<p class="b-lbhead">' + upper(c.lb) + '</p>'; last = c.lb; }
            let solved = 0;
            try { solved = Object.keys(JSON.parse(localStorage.getItem('buch:' + folder + c.file) || '{}')).length; } catch (_) { }
            html += '<a class="b-chap" href="' + c.file + '"><span class="b-chap-k">' + c.k + '<small>' + t('KAPITEL', 'CHAPTER', 'CAPÍTULO', 'CAPITOLO', 'CHAPITRE', 'SURA', 'CAPÍTULO', 'HOOFDSTUK', 'BÖLÜM', 'РОЗДІЛ', 'فصل', 'الفصل', '章') + '</small></span>' +
                '<span><span class="b-chap-t">' + c.title + '</span><span class="b-chap-s">' + c.sub + '</span></span>' +
                '<span class="b-chap-m">' + upper(c.when) + (c.ustd ? '<br>' + c.ustd + t(' USTD.', ' LESSONS', ' SESIONES', ' ORE', ' HEURES', ' VIPINDI', ' AULAS', ' LESUREN', ' DERS SAATİ', ' ГОД.', ' ساعت درسی', ' حصة دراسية', ' 课时') : '') +
                (solved ? '<br><span class="b-done">' + solved + t(' GELÖST', ' SOLVED', ' RESUELTOS', ' RISOLTI', ' RÉSOLUS', ' YAMETATULIWA', ' RESOLVIDOS', ' OPGELOST', ' ÇÖZÜLDÜ', ' РОЗВ’ЯЗАНО', ' حل شده', ' محلولة', ' 题已做对') + '</span>' : '') + '</span></a>';
        });
        box.innerHTML = html;
    }

    // ---------- overview of the print pages: O (or the grid pill in the header) ----------
    // Doc, 09.10.2026: "wie in den Decks auf O … alle Seiten, die dann im PDF stehen werden … auf einen Blick … eine
    // auswählen und reinspringen". The pages exist only once Paged.js has set the print edition, so the overview is
    // druck.html?uebersicht in a frame over the book (built on the first O, a few seconds, kept for the next one).
    // Every block of a section carries data-ziel="file|section|n" - set here and in js/buch-druck.js from the same
    // source order, so a printed page knows where its first block lives online and the book knows where the reader is.
    function ziele(root, file) {
        root.querySelectorAll('.b-sec[id]').forEach(s => Array.from(s.children).forEach((ch, n) => { ch.dataset.ziel = file + '|' + s.id + '|' + n; }));
    }
    const FILE = location.pathname.split('/').pop() || 'index.html';
    function headOffset() {
        const top = document.querySelector('.b-top'), strip = document.querySelector('.b-strip');
        return (top ? top.offsetHeight : 0) + (strip && strip.offsetParent !== null ? strip.offsetHeight : 0);
    }
    // where the reader is: the first block not yet scrolled away under the header
    function wo() {
        const off = headOffset() + 10;
        const e = Array.from(document.querySelectorAll('.b-main [data-ziel]')).find(x => x.getBoundingClientRect().bottom > off);
        return e ? e.dataset.ziel : FILE + '||';
    }
    function hin(ziel) {
        const [f, s, n] = ziel.split('|');
        let e = n ? document.querySelector('[data-ziel="' + ziel.replace(/"/g, '') + '"]') : null;
        if (!e && s) e = document.getElementById(s);
        // instant: the page scrolls smoothly (buch.css), a jump across half a chapter would crawl
        scrollTo({ top: e ? Math.max(0, e.getBoundingClientRect().top + scrollY - headOffset() - 14) : 0, behavior: 'instant' });
    }
    // a jump into another chapter: the hash gets the section, sessionStorage the exact block
    function sprung(ziel) {
        const f = ziel.split('|')[0];
        if (f === FILE) { zu(); hin(ziel); return; }
        try { sessionStorage.setItem('buch-sprung', ziel); } catch (_) { }
        const s = ziel.split('|')[1];
        location.href = f + (s ? '#' + s : '');
    }
    let ov = null, frame = null, ovBtn = null;
    function auf() {
        if (!ov) {
            ov = document.createElement('div');
            ov.className = 'b-ov';
            frame = document.createElement('iframe');
            frame.title = t('Alle Seiten der Druckausgabe', 'All pages of the print edition', 'Todas las páginas de la edición impresa', 'Tutte le pagine dell’edizione a stampa', 'Toutes les pages de l’édition imprimée', 'Kurasa zote za toleo la kuchapishwa', 'Todas as páginas da edição impressa', 'Alle pagina’s van de gedrukte editie', 'Basılı baskının tüm sayfaları', 'Усі сторінки друкованого видання', 'همه صفحه‌های نسخهٔ چاپی', 'كل صفحات النسخة المطبوعة', '印刷版的全部页面');
            frame.src = 'druck.html?uebersicht';
            frame.allow = 'fullscreen';                                  // the overview's full-screen button (js/buch-druck.js)
            ov.appendChild(frame);
            document.body.appendChild(ov);
        }
        ov.hidden = false;
        document.documentElement.classList.add('b-ov-open');
        const w = frame.contentWindow;
        if (w && w.BuchDruckOv) w.BuchDruckOv.zeige(wo());              // already built: mark the reader's page at once
        frame.focus();
    }
    function zu() {
        if (!ov || ov.hidden) return;
        ov.hidden = true;
        document.documentElement.classList.remove('b-ov-open');
        if (ovBtn) ovBtn.focus({ preventScroll: true });
    }
    function buildOverview() {
        const top = document.querySelector('.b-top');
        // a book without its print edition yet (kapitel.js: druck: false, e.g. the English edition) has no overview
        if (!top || !window.BUCH || window.BUCH.druck === false) return;
        ovBtn = document.createElement('button');
        ovBtn.type = 'button'; ovBtn.className = 'b-ovbtn';
        ovBtn.title = t('Alle Seiten der Druckausgabe (O)', 'All pages of the print edition (O)', 'Todas las páginas de la edición impresa (O)', 'Tutte le pagine dell’edizione a stampa (O)', 'Toutes les pages de l’édition imprimée (O)', 'Kurasa zote za toleo la kuchapishwa (O)', 'Todas as páginas da edição impressa (O)', 'Alle pagina’s van de gedrukte editie (O)', 'Basılı baskının tüm sayfaları (O)', 'Усі сторінки друкованого видання (O)', 'همه صفحه‌های نسخهٔ چاپی (O)', 'كل صفحات النسخة المطبوعة (O)', '印刷版的全部页面 (O)');
        ovBtn.setAttribute('aria-label', t('Alle Seiten der Druckausgabe', 'All pages of the print edition', 'Todas las páginas de la edición impresa', 'Tutte le pagine dell’edizione a stampa', 'Toutes les pages de l’édition imprimée', 'Kurasa zote za toleo la kuchapishwa', 'Todas as páginas da edição impressa', 'Alle pagina’s van de gedrukte editie', 'Basılı baskının tüm sayfaları', 'Усі сторінки друкованого видання', 'همه صفحه‌های نسخهٔ چاپی', 'كل صفحات النسخة المطبوعة', '印刷版的全部页面'));
        ovBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
            '<rect x="2.5" y="2.5" width="8.5" height="8.5" rx="1.2"/><rect x="13" y="2.5" width="8.5" height="8.5" rx="1.2"/>' +
            '<rect x="2.5" y="13" width="8.5" height="8.5" rx="1.2"/><rect x="13" y="13" width="8.5" height="8.5" rx="1.2"/></svg><span class="b-ovbtn-l">' + t('Seiten', 'Pages', 'Páginas', 'Pagine', 'Pages', 'Kurasa', 'Páginas', 'Pagina’s', 'Sayfalar', 'Сторінки', 'صفحه‌ها', 'صفحات', '页面') + '</span>';
        const book = top.querySelector('.b-top-book');
        if (book) book.after(ovBtn); else top.appendChild(ovBtn);
        ovBtn.addEventListener('click', () => { if (ov && !ov.hidden) zu(); else auf(); });
        addEventListener('keydown', e => {
            if (e.metaKey || e.ctrlKey || e.altKey) return;
            if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
            if (e.key === 'o' || e.key === 'O') { e.preventDefault(); if (ov && !ov.hidden) zu(); else auf(); }
            else if (e.key === 'Escape' && ov && !ov.hidden) zu();
        });
        // the frame calls back: where the reader is, close, jump
        window.BuchUebersicht = { wo, zu, sprung };
        // arrived from the overview of another chapter: to the exact block, once the page stands
        let ziel = null;
        try { ziel = sessionStorage.getItem('buch-sprung'); sessionStorage.removeItem('buch-sprung'); } catch (_) { }
        if (ziel && ziel.split('|')[0] === FILE) {
            requestAnimationFrame(() => hin(ziel));
            addEventListener('load', () => hin(ziel), { once: true });
        }
    }

    // ---------- Doc's foreword (js/buch-gruss.js): first on the start page, page 1 of the print edition ----------
    // Doc, 27.10.2026: "oben vor Titelseite des Buchs das Grußwort, denn das sieht man hier in der Online-Version gar
    // nicht, nur im Print". One text for both: the print edition takes it from here too (js/buch-druck.js).
    let grussP = null;
    function gruss() {
        if (!grussP) grussP = new Promise(done => {
            if (window.BUCH_GRUSS || !ME) { done(window.BUCH_GRUSS || null); return; }
            const sc = document.createElement('script');
            sc.src = ME.replace(/buch\.js(\?.*)?$/, 'buch-gruss.js');
            sc.onload = sc.onerror = () => done(window.BUCH_GRUSS || null);
            document.head.appendChild(sc);
        });
        return grussP;
    }
    // photo, letter, signature; pre names the classes: b-gruss online (js/buch.css), d-gruss in print (js/buch-druck.css)
    function grussHtml(G, pre) {
        const root = ME.replace(/js\/buch\.js(\?.*)?$/, '');
        return '<img class="' + pre + '-foto" src="' + root + G.foto + '" alt="' + G.name + '">' +
            '<div class="b-text">' + G.text.map(p => '<p>' + p + '</p>').join('') + '</div>' +
            '<p class="' + pre + '-sig"><b>' + G.name + '</b><br>' + G.zeile + '</p>';
    }
    // the section goes in at once, so the chapter list has it above "Titelseite"; the letter follows when its file is there
    // the title stands in the chapter list before the letter has loaded, so it lives here, not in js/buch-gruss.js
    const grussTitel = () => t('Grußwort', 'Foreword', 'Prólogo', 'Prefazione', 'Avant-propos', 'Dibaji', 'Prefácio', 'Voorwoord', 'Önsöz', 'Передмова', 'پیشگفتار', 'كلمة ترحيب', '序言');
    function buildGruss() {
        const start = FILE === 'index.html' && ME && document.getElementById('start');
        if (!start) return;
        const sec = document.createElement('section');
        sec.className = 'b-sec b-gruss'; sec.id = 'gruss';
        sec.dataset.toc = sec.dataset.tocShort = grussTitel(); sec.dataset.tocK = grussTitel()[0];
        sec.style.marginTop = '0';
        start.style.marginTop = '';                                              // no longer the first section
        start.before(sec);
        gruss().then(G => {
            const L = G && G[LANG];
            if (!L) { sec.hidden = true; return; }
            sec.innerHTML = '<div class="b-band"><span class="b-band-tag">' + upper(grussTitel()) + '</span></div>' + grussHtml(L, 'b-gruss');
            if (L.dank) sec.after(buildDank(L.dank));                             // the acknowledgement right below the letter
            // the letter pushed everything below it down: back to the section in the address, and the chapter list marks anew
            const h = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
            if (h && h !== sec) h.scrollIntoView({ block: 'start', behavior: 'instant' });
            dispatchEvent(new Event('scroll'));
        });
    }
    // ---------- the acknowledgement (dank in js/buch-gruss.js): on the start page, right after the foreword ----------
    // Doc, 23.11.2026: "dass die Danksagung in der Online-Version überhaupt nicht drin ist. Bitte." The same text as on the
    // back of the dedication in the print edition (js/buch-druck.js danksagung()), styled like the foreword, Solita's portrait
    // and lines under the signature as in print. Online in every language that has a dank (Doc: "Ja" to translating it);
    // dank.aktiv switches the print page only. No entry in the chapter list: the list is made before the text has loaded.
    function buildDank(D) {
        const root = ME.replace(/js\/buch\.js(\?.*)?$/, '');
        const sec = document.createElement('section');
        sec.className = 'b-sec b-gruss b-dank'; sec.id = 'dank';
        sec.innerHTML = '<div class="b-band"><span class="b-band-tag">' + upper(D.titel) + '</span></div>' +
            '<div class="b-text">' + D.text.map(p => '<p>' + p + '</p>').join('') + '</div>' +
            '<p class="b-dank-sig">' + D.sig + '</p>' +
            (D.bild ? '<div class="b-dank-bild"><img src="' + root + D.bild.src + '" alt="' + D.bild.name + '" loading="lazy" decoding="async">' +
                '<p><b>' + D.bild.name + '</b><br>' + D.bild.rolle + '</p></div>' : '');
        return sec;
    }

    // ---------- "PDF" in the header: the print edition as a finished PDF from R2 ----------
    // Doc, 27.10.2026: a pupil saved druck.html as a PDF herself and got a blank page after every page - Safari, and every
    // browser on an iPad or iPhone, breaks an A4 sheet in two on Letter paper. tools/buch-seiten/seitenbilder.mjs makes the
    // PDF with Chrome after every change of the book. Its pill sits in the header beside "Seiten", on every page of the book
    // (Doc: "den Button da oben hin"); on the start page it replaces "Als PDF drucken", which stays while there is no PDF.
    function buildPdf() {
        const top = document.querySelector('.b-top');
        const book = (location.pathname.match(/\/buch\/([^/]+)\//) || [])[1];
        if (!top || !book || !window.BUCH || window.BUCH.druck === false) return;
        const base = MEDIA + 'seiten/' + book + '/';
        fetch(base + 'seiten.json').then(r => r.ok ? r.json() : null).then(m => {
            if (!m || !m.pdf) return;
            const a = document.createElement('a');
            a.className = 'b-ovbtn b-pdfbtn';
            a.href = base + m.pdf.datei + '?v=' + encodeURIComponent(m.v);
            a.target = '_blank'; a.rel = 'noopener';
            a.title = t('PDF herunterladen', 'Download PDF', 'Descargar PDF', 'Scarica PDF', 'Télécharger le PDF', 'Pakua PDF', 'Descarregar PDF', 'PDF downloaden', 'PDF indir', 'Завантажити PDF', 'دانلود PDF', 'تنزيل PDF', '下载 PDF') + ' · ' +
                m.seiten.length + ' ' + t('Seiten', 'pages', 'páginas', 'pagine', 'pages', 'kurasa', 'páginas', 'pagina’s', 'sayfa', 'с.', 'صفحه', 'صفحة', '页') + ' · ' + Math.max(1, Math.round(m.pdf.bytes / 1048576)) + ' MB · ' +
                t('Stand', 'as of', 'versión del', 'aggiornato al', 'version du', 'toleo la', 'versão de', 'stand van', 'son güncelleme', 'станом на', 'تاریخ', 'التاريخ', '更新于') + ' ' + new Date(m.erstellt).toLocaleDateString(t('de-DE', 'en-GB', 'es-ES', 'it-IT', 'fr-FR', 'sw-KE', 'pt-PT', 'nl-NL', 'tr-TR', 'uk-UA', 'fa-AF', 'ar', 'zh-CN'));
            a.setAttribute('aria-label', t('PDF herunterladen', 'Download PDF', 'Descargar PDF', 'Scarica PDF', 'Télécharger le PDF', 'Pakua PDF', 'Descarregar PDF', 'PDF downloaden', 'PDF indir', 'Завантажити PDF', 'دانلود PDF', 'تنزيل PDF', '下载 PDF'));
            a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<path d="M12 3.5v11.5"/><path d="M7 10.5l5 5 5-5"/><path d="M4 16.5v3.5h16v-3.5"/></svg><span class="b-ovbtn-l">PDF</span>';
            // left of "Seiten", right of the book's name
            const seiten = top.querySelector('.b-ovbtn:not(.b-pdfbtn)'), name = top.querySelector('.b-top-book');
            if (seiten) seiten.before(a); else if (name) name.after(a); else top.appendChild(a);
            const old = document.querySelector('.b-start-acts a.b-btn[href="druck.html"]');
            if (old) old.remove();
        }).catch(() => { });
    }

    // ---------- "erhältlich bei Amazon": the printed book on sale, in the header beside "PDF" ----------
    // Doc, 22.11.2026: "da haben wir ja den Link gar nicht vom Amazon … sehr schön präsent machen, zum Beispiel oben … auf
    // jeden Fall das Amazon-Symbol … dass man direkt auf das Buch zum Kaufen kommt, neben PDF". ONE map for all books: the
    // folder of an edition → the ASIN of its paperback and the Amazon store of its language. An edition without an entry
    // (no paperback on sale yet) shows nothing. Plain product links, no affiliate tag.
    // The badge is Amazon's own "Available at Amazon" tag for KDP publishers (kdp.amazon.com/help/topic/G9WES4WJAC3GUVSV),
    // the files in resources/amazon/ exactly as downloaded there: never altered, recoloured, outlined or boxed, never part of
    // a sentence, with clear space around it (the width of its "o" beside it), horizontal tag at least 200 px wide - so it
    // is exactly 200 px wide (Doc: "so klein wie erlaubt"). On a phone the header has no room for that: there it opens the
    // page (buch.css).
    const AMAZON = {
        'mathe11':     { asin: 'B0HR1XY76S', shop: 'amazon.de' },    // ISBN 979-8161192665
        'mathe11-en':  { asin: 'B0HR34YTFX', shop: 'amazon.com' },   // ISBN 979-8140613136, KDP main store of the English edition
        'mathe11-es':  { asin: 'B0HR54GFVR', shop: 'amazon.es' },    // ISBN 979-8140619275
        'mathe11-fr':  { asin: 'B0HR51GPK1', shop: 'amazon.fr' },    // ISBN 979-8140786922
        'mathegy12lk': { asin: 'B0HRSLP8ST', shop: 'amazon.de' },    // ISBN 979-8142916655
        // not on sale yet - fill in the ASIN (amazon.de search by ISBN) once the paperback is live:
        // 'mathe11-it': { asin: '', shop: 'amazon.it' },            // ISBN 979-8140792220, KDP draft
        // 'mathe12':    { asin: '', shop: 'amazon.de' },            // ISBN 979-8144986588, submitted 22.11.2026
        // 'mathe13':    { asin: '', shop: 'amazon.de' },            // ISBN 979-8145000474, KDP set-up
    };
    const AMAZON_TAG = ['de', 'en', 'es', 'fr', 'it'];               // the languages of Amazon's tag in resources/amazon/
    function buildAmazon() {
        const top = document.querySelector('.b-top');
        const folder = (location.pathname.match(/\/buch\/([^/]+)\//) || [])[1];
        const ed = folder && AMAZON[folder];
        if (!top || !ed || !ed.asin || !ME) return;
        const href = 'https://www.' + ed.shop + '/dp/' + ed.asin;
        const res = ME.replace(/js\/buch\.js(\?.*)?$/, 'resources/amazon/available_at_amazon_' + (AMAZON_TAG.includes(LANG) ? LANG : 'en') + '_horizontal');
        const label = t('Gedrucktes Buch bei Amazon kaufen', 'Buy the printed book on Amazon', 'Comprar el libro impreso en Amazon',
            'Acquista il libro stampato su Amazon', 'Acheter le livre imprimé sur Amazon');
        const alt = t('erhältlich bei Amazon', 'available at Amazon', 'disponible en Amazon', 'disponibile su Amazon', 'disponible sur Amazon');
        // the two-colour tag of the dark grounds (Blau, Grau) and the one of the light ground (Hell, js/farbschema.js)
        const tag = cls => {
            const a = document.createElement('a');
            a.className = 'b-amazon ' + cls;
            a.href = href; a.target = '_blank'; a.rel = 'noopener';
            a.title = label; a.setAttribute('aria-label', label);
            a.innerHTML = '<img class="b-amazon-rev" src="' + res + '_rev.png" alt="' + alt + '">' +
                '<img class="b-amazon-clr" src="' + res + '.png" alt="' + alt + '">';
            return a;
        };
        // in the header: at the far right, after "PDF", "Seiten" and the colour pill (Doc, 22.11.2026: "Erhältlich bei Amazon
        // machen wir ganz rechts") - last in the header's order here, and buch.css keeps it last whatever is added later
        top.appendChild(tag('b-amazon-top'));
        top.classList.add('b-has-amazon');
        // the phone: first thing on the page, under the header
        const main = document.querySelector('.b-main');
        if (main) {
            const row = document.createElement('div');
            row.className = 'b-amazon-row';
            row.appendChild(tag('b-amazon-flow'));
            main.prepend(row);
        }
    }

    // ---------- Solita in the header, as in the decks (Doc, 09.10.2026): js/buch-solita.js loads the shared box itself ----------
    function buildSolita() {
        if (!ME || !document.querySelector('.b-top') || document.querySelector('script[src*="buch-solita.js"]')) return;
        const sc = document.createElement('script');
        sc.src = ME.replace(/buch\.js(\?.*)?$/, 'buch-solita.js');
        document.head.appendChild(sc);
    }
    // ---------- "Fehler melden", the red button in Solita's line (Doc, 09./10.10.2026): js/buch-feedback.js, spoken reports into the database ----------
    function buildFeedback() {
        if (!ME || !document.querySelector('.b-top') || document.querySelector('script[src*="buch-feedback.js"]')) return;
        const sc = document.createElement('script');
        sc.src = ME.replace(/buch\.js(\?.*)?$/, 'buch-feedback.js');
        document.head.appendChild(sc);
    }

    // ---------- widgets ----------
    const widgets = {};
    function widget(name, init) { widgets[name] = init; }
    function buildWidgets(root) {
        root.querySelectorAll('[data-widget]').forEach(el => {
            const init = widgets[el.dataset.widget];
            if (!init) { dbg('unknown widget ' + el.dataset.widget); return; }
            try { init(el); } catch (e) { dbg('widget ' + el.dataset.widget + ': ' + e.message); }
        });
    }

    // builds tasks, self-checks, examples, lab cards, widgets and maths inside root - also for content loaded later
    // (the print edition, js/buch-druck.js, fetches all chapters into one page and renders them with this)
    let PRINT = false;
    // widgets that load something first (Three.js for the vector chapters) hand in a promise; the print edition
    // waits for all of them before it freezes the canvases (js/buch-druck.js)
    const pending = [];
    // three.js 0.160.0 for the 3D widgets (js/buch-vektoren.js, buch-gy7.js, buch-gy12lk.js): from the site itself, in
    // vendor/ beside js/ (no request to jsDelivr - DSGVO, 30.12.2026), found from this file's own address so that it is
    // right on every page depth; loaded once, and only when a widget asks for it
    let threeP = null;
    function three() {
        return threeP || (threeP = import(new URL('../vendor/three-0.160.0/three.module.js', ME || new URL('/js/', location.href)).href));
    }
    function later(p) { pending.push(Promise.resolve(p).catch(e => dbg('later: ' + e.message))); return p; }
    function settled() { return Promise.all(pending.splice(0)); }
    function render(root, opt = {}) {
        PRINT = !!opt.print;
        buildTasks(root);
        buildChecks(root);
        buildLoose(root);
        buildLabs(root);
        buildWidgets(root);
        math(root);
    }
    function start() {
        if (document.body.classList.contains('b-print')) return;                // the print page renders itself
        const main = document.querySelector('.b-main') || document.body;
        buildGruss();                                                            // before the chapter list reads the sections
        ziele(main, FILE);                                                       // before render: the source order
        render(main);
        fotosReady.then(() => fotos(main, FILE));
        buildToc();
        buildBook();
        buildIndex();
        buildOverview();
        buildAmazon();                                                           // "erhältlich bei Amazon", far right in the header
        buildPdf();
        buildSolita();
        buildFeedback();
        dbg('ready ' + KEY);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();

    window.Buch = { en: EN, lang: LANG, dot: DOT, t, widget, math, Frac, gcd, fmt, texNum, pct, parseAnswer, matches, dbg, icon: ICON, range, seg, div, render, ziele, later, settled, three, printing: () => PRINT, sg, co, sgx, compile, fotos, fotoInfo, fotosReady, book: BOOK, media: MEDIA, gruss, grussHtml, grussTitel };
})();
