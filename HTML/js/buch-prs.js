/* buch-prs.js — Dari for the widgets of the textbooks, in the Dari editions (HTML/buch/<book>-prs/, <html lang="fa-AF" dir="rtl">).
 * Package PRS0 (25.12.2026, Doc: "Dari … für die Mädchen in Afghanistan … als Symbol würde ich das auf jeden Fall machen"):
 * the Dari (Afghan Persian, ISO 639-3 prs) editions, first OS 5 (mathe5-prs, block prs-1) and GY 5 (mathegy5-prs, prs-2);
 * tools/buch-prs/README.md, the notation in tools/buch-prs/notation.md, the terms in tools/buch-prs/estelahat.md.
 *
 * The sibling of js/buch-uk.js (and of js/buch-tr.js, …), with the same mechanics: the widget modules (js/buch-os5.js, …)
 * and the add-ons in the header (Solita, "Fehler melden") write German, and this file translates what they write at the
 * moment they write it: innerHTML, insertAdjacentHTML, textContent, title, aria-label, placeholder and canvas text.
 * js/buch.js has its Dari words inline (Buch.t(de, en, es, it, fr, sw, pt, nl, tr, uk, prs), Buch.lang === 'prs'). A copy
 * and not a shared core: the other engines stay byte for byte as they are; the engine part below ("the module files" up to
 * the end) is the code of js/buch-uk.js, plus one hook (input.value, for Dari digits typed into a widget).
 *
 * The words of each widget module are in their own file, js/buch-prs/<module>.js for js/buch-<module>.js, which the
 * Dari page loads right after the module and which registers itself with BuchPRS.add(name, { word, phrase, rule }).
 *   WORD    a whole label (button, heading, cell, attribute, canvas text) → its Dari
 *   PHRASE  German words and sentence pieces inside longer strings, exactly as the widget source writes them
 *   RULE    patterns that change the word order or the notation; order: the rules here, then the rules of the module
 *           files in load order, then the header rules here
 * Numbers are NOT converted: the widgets write 0-9 with a decimal comma (Buch.dot is false), and js/buch-prs.css shows
 * every 0-9 as a Persian digit (۰–۹) through the font - the Afghan school books of grades 4-6 write Persian digits in the
 * text and in the formulas, and a comma-shaped decimal mark (tools/buch-prs/notation.md). Thousands get a narrow no-break
 * space (U+00A0, bidi class CS; U+202F is too thin in Vazirmatn). Every rule needs "\mid" or German words around the numbers - an SVG path "88,4 66,2" can never match.
 * Points as P(2; 5) (the \mid inside round brackets becomes a semicolon), × for a "·" between numbers (the KaTeX macro in
 * js/buch.js does \cdot). Right to left: the page runs right to left, every widget stays left to right (js/buch-prs.css),
 * its Dari sentences find their own direction there (unicode-bidi: plaintext).
 * The pupils are addressed in the plural (حل کنید، بنویسید), as the Afghan school books do.
 * node tools/buch-en/check.mjs --lang prs finds German widget sentences without Dari, and with ?debug every string
 * that still looks German is listed in the debug window ("[prs] still German: …").
 * Only pages with <html lang="fa-AF"> load this file, before js/buch.js. The other books never see it.
 */
(function () {
    'use strict';
    if (!/^(fa-AF|prs)\b/i.test(document.documentElement.lang || '')) return;

    // ---------- whole labels, shared ----------
    const WORD = {
        // js/buch-plot.js, shared
        'Funktionsgraph': 'گراف تابع', 'Funktion': 'تابع', 'Beispiel': 'مثال', 'Summe': 'مجموع',
        'Zurücksetzen': 'از سر گرفتن', 'Zurück': 'برگشت', 'Tipp': 'رهنمایی', 'Prüfen': 'بررسی', 'Umformung': 'تبدیل',
        // growth curves and regression models
        'linear': 'خطی', 'exponentiell': 'نمایی', 'quadratisch': 'درجه دوم', 'Modell': 'مدل',
        // the header: "Fehler melden" (js/buch-feedback.js) and Solita (js/buch-solita.js, js/solita-frage.js)
        'Fehler melden': 'گزارش اشتباه', 'Fehler melden: einsprechen oder tippen': 'گزارش اشتباه: بگویید یا بنویسید',
        'Schließen (Esc)': 'بستن (Esc)', 'Schließen': 'بستن', 'Einsprechen': 'گفتن', 'Zuhören beenden': 'پایان شنیدن',
        'Was ist falsch oder unklar? Sprich einfach los oder tippe.': 'چه چیزی اشتباه یا نامفهوم است؟ فقط بگویید یا بنویسید.',
        'Zum Beispiel: In Aufgabe 3 muss es 12 heißen, nicht 21.': 'مثلاً: در تمرین 3 باید 12 باشد، نه 21.',
        'Die Spracherkennung macht dein Browser. Gespeichert wird nur der Text mit der Stelle im Buch, keine Aufnahme und kein Name.':
            'تشخیص گفتار را براوزر شما انجام می‌دهد. فقط متن با جای آن در کتاب ذخیره می‌شود – نه صدا و نه نام.',
        'Senden': 'فرستادن', 'Ich höre zu …': 'گوش می‌دهم …', 'Bitte erst etwas einsprechen oder tippen.': 'لطفاً اول چیزی بگویید یا بنویسید.',
        'Wird gesendet …': 'در حال فرستادن …', 'Danke! Deine Meldung ist angekommen.': 'تشکر! گزارش شما رسید.',
        'Gerade sind es zu viele Meldungen. Bitte später noch einmal.': 'فعلاً گزارش‌ها زیاد است. لطفاً بعداً دوباره کوشش کنید.',
        'Das hat nicht geklappt. Bitte später noch einmal.': 'نشد. لطفاً بعداً دوباره کوشش کنید.',
        'Keine Verbindung. Bitte später noch einmal.': 'اتصال نیست. لطفاً بعداً دوباره کوشش کنید.',
        'Frage sprechen': 'سؤال را بگویید', 'Passwort zeigen': 'نشان دادن رمز', 'Passwort verbergen': 'پنهان کردن رمز',
        'Stimme anhalten': 'توقف صدا', 'Frage senden': 'فرستادن سؤال', 'Passwort': 'رمز',
        'Passwort – wird auf diesem Gerät gemerkt': 'رمز – روی همین دستگاه به یاد می‌ماند', 'Passwort bestätigen': 'تأیید رمز',
        'Das Passwort gilt nicht mehr.': 'این رمز دیگر اعتبار ندارد.',
        // Solita's right-click menu (js/solita-frage.js); "Brain" and "Model" stay as in every edition
        'Vorlesen': 'بلند خواندن', 'Kopieren': 'کاپی', 'Leeren': 'پاک کردن', 'Solitas Stimme': 'صدای Solita',
        'Docs Stimme': 'صدای Doc',
        // the colour scheme button in the header (js/farbschema.js): its label names the next scheme
        'Blau': 'آبی', 'Grau': 'خاکستری', 'Hell': 'روشن', 'Farbschema Blau einschalten': 'روشن کردن رنگ‌بندی آبی',
        'Farbschema Grau einschalten': 'روشن کردن رنگ‌بندی خاکستری', 'Farbschema Hell einschalten': 'روشن کردن رنگ‌بندی روشن'
    };

    // ---------- pieces of sentences, shared ----------
    const PHRASE = [
        // used by more than one module: graphquiz (funktionen), vierfeld-trainer (stochastik)
        ['richtig', 'درست'],
        // header; Solita's invitations "Frag Solita zu dieser Stelle im Buch" (the rule below turns "Frag Solita" first)
        ['Fehler<br>melden', 'گزارش<br>اشتباه'], ['Zur Markierung in ', 'دربارهٔ بخش نشانی‌شده در '],
        [' zu dieser Stelle im Buch', ' دربارهٔ این جای کتاب'], [' zu dieser Stelle', ' دربارهٔ این جا'], [' zur Markierung', ' دربارهٔ بخش نشانی‌شده']
    ];

    // ---------- word order and notation ----------
    const RULE = [
        // points: every \mid inside round brackets becomes a semicolon, A(1; 2), Q(x; f(x)) - unambiguous next to the
        // decimal comma (one level of brackets inside; \left( … \right) too); sets keep their bar {x ∈ ℝ | x ≥ 0}
        [/\(((?:[^()$]|\([^()$]*\))*?\\mid(?![A-Za-z])(?:[^()$]|\([^()$]*\))*)\)/g, (m, inner) => '(' + inner.split(/ ?\\mid(?![A-Za-z]) ?/).join('; ') + ')'],
        // the same for a point a widget writes as plain text: "A(1 | 2)" → "A(1; 2)" (numbers on both sides, nothing else)
        [/\(([-−]?\d+(?:,\d+)?) \| ([-−]?\d+(?:,\d+)?)\)/g, '($1; $2)'],
        // × for a product written with "·" between numbers outside TeX (SVG and canvas labels: "3 · 4 = 12"); the TeX
        // \cdot is a KaTeX macro in js/buch.js
        // (only in a calculation, with "=": "Geordnet: 8 · 12 · 15" is a list and keeps its dots)
        [/^[\s\S]*$/, s => /=/.test(s) ? s.replace(/(\d|\)) · (?=[\d(])/g, '$1 × ') : s]
    ];
    // after the rules of the module files
    const RULE_LAST = [
        // header
        [/^Zu (?=\S)/, 'دربارهٔ: '], [/\bFrag (Solita|Doc)\b/g, 'از $1 بپرسید'],
        [/Klick: zu (Solita|Doc) wechseln/g, 'کلیک: رفتن به $1'],
        [/Deine Frage an (Solita|Doc)/g, 'سؤال شما از $1'],
        [/Einmal das Passwort, dann kann (Solita|Doc) antworten\./g, 'یک بار رمز را بنویسید، بعد $1 می‌تواند جواب بدهد.'],
        // the AI marks in Solita's field (js/solita-frage.js): "Es antwortet Claude Haiku und DeepSeek"
        [/^Es antwortet (.+)$/, (m, w) => 'جواب می‌دهد: ' + w.replace(/ und /g, ' و ')],
        [/^Vorlesen ist aus – Rechtsklick auf (.+) schaltet es ein\.$/, 'بلند خواندن خاموش است – با کلیک راست روی $1 روشن می‌شود.']
    ];
    // after the pieces: a calculation written as plain text inside a Dari sentence ("4700 + 1300 = 6000") runs left to
    // right in its own isolate (U+2066 … U+2069) - in a right-to-left line the bidi algorithm would show "6000 = 1300 + 4700"
    // (the artefact of the Afghan teacher guides, tools/buch-prs/estelahat.md 1.2); TeX ($…$), parked tags and labels stay
    // and the thin U+202F the German widgets group thousands with becomes U+00A0 (U+202F is almost invisible in Vazirmatn;
    // both are bidi class CS) - only here, at the end: the module rules still see the German string as it was written
    // and a percent sign the German way ("30 %") becomes the Dari one right after the number (۳۰٪, U+066A) - with a space a
    // sign in a right-to-left line jumps to the other side of the number
    const POST = [[/^[\s\S]*$/, s => isolate(s)], [/\u202f/g, '\u00a0'], [/(\d)[ \u00a0\u202f]?%/g, '$1\u066a']];

    // a calculation as plain text: operands (numbers with decimal comma and groups, brackets, ?, □) joined by operators
    const OPND = '(?:\\(?[-−]?\\d[\\d\\u00a0\\u202f,.]*\\)?|[?□])';
    const CALC = new RegExp('(?<![\\d\\u2066])' + OPND + '(?:[ \\u00a0]?[-+−×÷=<>≈≤≥·:][ \\u00a0]?' + OPND + ')+', 'g');
    const ARABIC = /[\u0600-\u06FF]/;
    function isolate(s) {
        if (!ARABIC.test(s)) return s;
        return s.split(/(\$[^$]*\$|[\u0001\u0003]\d+[\u0002\u0004]|<[^>]*>|\u2066[^\u2069]*\u2069)/).map((part, i) =>
            i % 2 ? part : part.replace(CALC, m => {
                if (!/[-+−×÷=<>≈≤≥·:]/.test(m.replace(/^[-−]/, ''))) return m;
                const end = (/[,.\u00a0\u202f]+$/.exec(m) || [''])[0];          // a full stop or comma after it belongs to the sentence
                return '\u2066' + m.slice(0, m.length - end.length) + '\u2069' + end;
            })).join('');
    }
    // the chapter text itself (not written by a widget): the same isolates, once, when the page is read; never inside
    // a widget, a formula, a <bdi> or an element that already says dir="ltr"
    function isolateText(root) {
        const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n =>
            n.parentElement && !n.parentElement.closest('[data-widget], .katex, script, style, bdi, [dir="ltr"], pre, code, textarea')
                ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
        const todo = [];
        for (let n; (n = tw.nextNode());) if (ARABIC.test(n.data) && /\d/.test(n.data)) todo.push(n);
        todo.forEach(n => { const v = isolate(n.data); if (v !== n.data) n.data = v; });
    }
    if (typeof NodeFilter === 'undefined' || !document.createTreeWalker) { /* tools/buch-en/check.mjs reads the rules only */ }
    else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => isolateText(document.body));
    else isolateText(document.body);

    // ---------- the module files ----------
    const DICTS = [];
    let WORDS = WORD, MAP = new Map(), RULES = [], PHRASE_RE = null, dirty = true;
    function add(name, d) {
        DICTS.push({ name, word: d.word || {}, phrase: d.phrase || [], rule: d.rule || [] });
        dirty = true; memo.p.clear(); memo.h.clear();
    }

    // ---------- the engine ----------
    const LETTER = 'A-Za-zÄÖÜäöüß';
    const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    function compile() {
        WORDS = Object.assign({}, WORD); MAP = new Map(PHRASE); RULES = RULE.slice();
        DICTS.forEach(d => {
            // the same German translated differently by two files: the later one wins, ?debug says so
            Object.keys(d.word).forEach(k => { if (DEBUG && k in WORDS && WORDS[k] !== d.word[k]) say('[prs] ' + d.name + ' changes "' + k + '": ' + WORDS[k] + ' → ' + d.word[k]); });
            d.phrase.forEach(([de]) => { if (DEBUG && MAP.has(de) && MAP.get(de) !== new Map(d.phrase).get(de)) say('[prs] ' + d.name + ' changes "' + de + '"'); });
            Object.assign(WORDS, d.word); d.phrase.forEach(([de, en]) => MAP.set(de, en)); RULES.push(...d.rule);
        });
        RULES.push(...RULE_LAST);
        // one pass over the string: longest piece first, words never inside other words ("oben" not in "verschoben")
        const KEYS = Array.from(MAP.keys()).sort((a, b) => b.length - a.length);
        const ALT = KEYS.map(k => (new RegExp('^[' + LETTER + ']').test(k) ? '(?<![' + LETTER + '])' : '') + esc(k) +
            (new RegExp('[' + LETTER + ']$').test(k) ? '(?![' + LETTER + '])' : ''));
        PHRASE_RE = ALT.length ? new RegExp(ALT.join('|'), 'g') : null;
        dirty = false;
    }

    function word(s) {
        const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
        return Object.prototype.hasOwnProperty.call(WORDS, m[2]) ? m[1] + WORDS[m[2]] + m[3] : null;
    }
    const run = (s, list) => { list.forEach(([re, to]) => { s = s.replace(re, to); }); return s; };
    const pieces = s => PHRASE_RE ? s.replace(PHRASE_RE, k => MAP.get(k)) : s;
    function plain(s) {
        const w = word(s); if (w != null) return w;
        return run(pieces(run(s, RULES)), POST);
    }

    // the pieces never touch the inside of a tag (data-v="links" must stay "links"), except plain formatting tags,
    // which sentences run across ("geht <b>gleich viel</b> weg"): every other tag is parked while the pieces are replaced
    // a real tag starts with a letter or a slash: "$f(1) < 0$ und $f(2) > 0$" is maths, not a tag
    const TAG = /<(?=[A-Za-z\/!])(?!\/?(?:b|i|br)>)[^>]*>/g;
    const ATTR = /(\s(?:title|aria-label|placeholder|alt)=")([^"]*)(")/g;
    const SPLIT = /(<[A-Za-z\/!][^>]*>)/;
    const SPLIT_LABEL = /(<(?=[A-Za-z\/!])(?!\/?(?:b|i|br)>)[^>]*>)/;
    function html(s) {
        // whole labels between two tags first, before a piece ("und" → "and") can change a sentence that has its own English;
        // <b>, <i> and <br> belong to the sentence ("ist ein <b>Quadrat</b>"), so they do not cut it into labels here
        const done = [];
        s = s.split(SPLIT_LABEL).map(part => {
            if (part[0] === '<') return part;
            const w = word(part); return w == null ? part : '\u0003' + (done.push(w) - 1) + '\u0004';
        }).join('');
        s = run(s, RULES);
        const tags = [];
        s = s.replace(TAG, t => '\u0001' + (tags.push(t) - 1) + '\u0002');
        s = run(pieces(s), POST);
        s = s.replace(/\u0001(\d+)\u0002/g, (m, i) => tags[+i]).replace(/\u0003(\d+)\u0004/g, (m, i) => done[+i]);
        // whole labels: the text between two tags, and the words in title, aria-label, placeholder, alt
        return s.split(SPLIT).map(part => {
            if (part[0] === '<') return part.replace(ATTR, (all, a, v, b) => a + plain(v) + b);
            const w = word(part); return w != null ? w : THOU.test(part) ? thou(part) : part;
        }).join('');
    }

    // Dari as Ukrainian: one number with German thousands dots ("5.000", "10.000,00 €", "2.400 %") → no-break spaces;
    // for a whole string (tr) and for the text between two tags (html: the cells of a table)
    const THOU = /^\s*[-−]?\d{1,3}(?:\.\d{3})+(?:,\d+)?\s*(?:€|%)?\s*$/;
    const thou = s => s.length < 40 ? s.replace(/\.(?=\d{3}(?!\d))/g, '\u00a0') : s;
    // remembered: a widget draws the same labels again and again
    const memo = { p: new Map(), h: new Map() };
    function tr(s, kind) {
        // a bare number with German thousands dots, as the money sliders write it with toLocaleString('de-DE')
        // ("5.000", "10.000 €", "2.400,50 €"), gets a no-break space U+00A0 (5 000; bidi class CS, so the groups keep their
        // order in a right-to-left line - a plain space would swap them; U+202F is too thin in Vazirmatn) - only a whole short string
        // of one number with at most € or %, so an SVG path or a decimal point is never touched
        if (typeof s === 'string' && THOU.test(s)) { s = thou(s); if (!/€/.test(s)) return s; }   // Dari: € goes on to the rules
        // one difference to js/buch-en.js: a backslash counts too, so a bare interval "$[1;\,2]$" gets its semicolon
        if (typeof s !== 'string' || !s || !/[A-Za-zÄÖÜäöüß{\\·%€\u202f\u0600-\u06FF]/.test(s)) return s;   // Dari: its own sentences too (isolates)
        if (dirty) compile();
        // a very long string (OS 5 1.3: the picture of 12 by 12 tiles is longer than 20 000 characters): only the labels
        // in its tags - title, aria-label, placeholder, alt - go through the words, the full pass would cost too much
        if (s.length > 20000) return kind === 'h' ? s.replace(/<[A-Za-z][^>]*>/g, t => t.replace(ATTR, (all, a, v, b) => a + plain(v) + b)) : s;
        const m = memo[kind];
        let r = m.get(s);
        if (r === undefined) {
            r = kind === 'h' ? html(s) : plain(s);
            if (m.size > 5000) m.clear();
            m.set(s, r);
            if (DEBUG && /[äöüÄÖÜß]|\b(der|die|das|und|nicht|ist|mit|von|für|auf|eine?)\b/.test(r.replace(/<[^>]*>/g, ' ').replace(/\$[^$]*\$/g, ' '))) {
                say('[prs] still German: ' + r.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').slice(0, 160));
            }
        }
        return r;
    }
    const DEBUG = new URLSearchParams(location.search).has('debug');
    function say(msg) {
        try { if (window.Buch && Buch.dbg) Buch.dbg(msg); } catch (_) { }
        console.debug('[buch-prs] ' + msg);
    }
    // tools/buch-en/check.mjs --lang prs reads the registered files through dicts
    window.BuchPRS = { tr: s => tr(s, 'h'), plain: s => tr(s, 'p'), add, dicts: DICTS };

    // ---------- where the widgets write ----------
    function hookSetter(proto, prop, kind) {
        const d = Object.getOwnPropertyDescriptor(proto, prop);
        if (!d || !d.set) return;
        Object.defineProperty(proto, prop, Object.assign({}, d, { set(v) { d.set.call(this, tr(v, kind)); } }));
    }
    hookSetter(Element.prototype, 'innerHTML', 'h');
    hookSetter(Node.prototype, 'textContent', 'p');
    hookSetter(HTMLElement.prototype, 'innerText', 'p');
    hookSetter(HTMLElement.prototype, 'title', 'p');
    hookSetter(HTMLInputElement.prototype, 'placeholder', 'p');
    hookSetter(HTMLTextAreaElement.prototype, 'placeholder', 'p');
    const insertHTML = Element.prototype.insertAdjacentHTML;
    Element.prototype.insertAdjacentHTML = function (pos, s) { return insertHTML.call(this, pos, tr(s, 'h')); };
    const setAttr = Element.prototype.setAttribute;
    const TEXT_ATTR = { title: 1, 'aria-label': 1, placeholder: 1, alt: 1 };
    Element.prototype.setAttribute = function (name, v) { return setAttr.call(this, name, TEXT_ATTR[name] ? tr(String(v), 'p') : v); };

    // what a pupil types into a widget's own field: a Dari keyboard writes ۰–۹ (or the Arabic ٠–٩) and the decimal mark ٫;
    // the widgets read input.value with parseFloat, so they get 0-9 and a comma (Buch.parseAnswer does the same for the
    // self-checks). The field itself keeps what was typed; js/buch-prs.css shows 0-9 as Persian digits anyway.
    const DIG = /[\u06F0-\u06F9\u0660-\u0669\u066B\u066C]/;
    const latin = v => v.replace(/[\u06F0-\u06F9]/g, d => d.charCodeAt(0) - 0x06F0).replace(/[\u0660-\u0669]/g, d => d.charCodeAt(0) - 0x0660)
        .replace(/\u066B/g, ',').replace(/\u066C/g, '');
    const val = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    if (val && val.get) {
        Object.defineProperty(HTMLInputElement.prototype, 'value', Object.assign({}, val, {
            get() { const v = val.get.call(this); return typeof v === 'string' && DIG.test(v) ? latin(v) : v; }
        }));
    }

    // ---------- the Persian digits stay the last word (prs-e, 26.12.2026) ----------
    // js/buch-prs.css mixes Vazirmatn into Raleway, Orbitron, Outfit, 'Lab Ziffern' and KaTeX_Main and wins the digits
    // only as the last sheet that defines those families. A sheet added later that @imports fonts/raleway.css again
    // (js/solita-frage.css, which js/buch-solita.js adds to the head after the page) put Raleway's own faces after ours,
    // and every Raleway digit (SVG labels font-family="Raleway, …", the start page's credits, the foreword) was 0-9 again.
    // Faces added with document.fonts.add() rank after every face of a style sheet (CSS Font Loading 3: the CSS-connected
    // faces first, then the others; Blink and Gecko keep it so), so the faces of js/buch-prs.css are added once more that
    // way, and re-added after every sheet that loads later (WebKit appends new CSS faces at the end). They are loaded at
    // once: the same five files the page needs anyway, and a canvas finds them ready.
    // tools/buch-en/check.mjs runs this file without a DOM: no FontFace there.
    const FONTS = typeof FontFace !== 'undefined' && document.fonts && document.fonts.add && document.styleSheets ? document.fonts : null;
    const FACES = [];
    if (FONTS) {
        const sheet = [...document.styleSheets].find(s => /\/js\/buch-prs\.css(?:[?#]|$)/.test(s.href || ''));
        let rules = null;
        try { rules = sheet && sheet.cssRules; } catch (_) { /* a file:// page: the sheet alone has to do */ }
        [...(rules || [])].filter(r => r.type === 5).forEach(r => {          // CSSRule.FONT_FACE_RULE
            const get = p => r.style.getPropertyValue(p).trim();
            const src = get('src').replace(/url\(\s*(["']?)([^"')]+)\1\s*\)/g, (m, q, u) => 'url("' + new URL(u, sheet.href).href + '")');
            const d = { style: get('font-style') || 'normal', weight: get('font-weight') || 'normal', display: get('font-display') || 'auto' };
            if (get('unicode-range')) d.unicodeRange = get('unicode-range');
            if (get('size-adjust')) d.sizeAdjust = get('size-adjust');
            try { FACES.push(new FontFace(get('font-family').replace(/^(["'])(.*)\1$/, '$2'), src, d)); } catch (_) { }
        });
        const addFaces = () => FACES.forEach(f => { FONTS.delete(f); FONTS.add(f); });
        addFaces();
        FACES.forEach(f => f.load().catch(() => { }));
        document.addEventListener('load', e => {
            const t = e.target;
            if (t && (t.localName === 'style' || (t.localName === 'link' && /stylesheet/i.test(t.rel)))) addFaces();
        }, true);
    }

    // ---------- digits in a face without the Persian ones (prs-e) ----------
    // A system face (SVG labels and lab icons in "Cambria Math", Georgia, "Courier New", Arial, system-ui …) cannot get
    // the Vazirmatn digits through the style sheet, so 'Dari Ziffern' (only 0-9, js/buch-prs.css) goes in front of such an
    // element's own font list: its letters, signs and look stay as they were, its digits become ۰–۹. Once for the page and
    // for everything a widget writes later. Not in code, typed text or KaTeX (whose own faces have them, js/buch-prs.css).
    const OURS = /^["']?(?:Raleway|Orbitron|Outfit|Lab Ziffern|Dari Ziffern|KaTeX_\w+)["']?$/i;
    const NOFIX = 'script, style, pre, code, kbd, samp, textarea, .katex, title, desc, metadata';
    const SEEN = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
    function digitFonts(nodes) {
        const els = new Set();
        nodes.forEach(n => {
            if (n.nodeType === 3) { if (/\d/.test(n.data) && n.parentElement) els.add(n.parentElement); return; }
            if (n.nodeType !== 1 || !/\d/.test(n.textContent)) return;
            const tw = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
            for (let t; (t = tw.nextNode());) if (/\d/.test(t.data) && t.parentElement) els.add(t.parentElement);
        });
        // all reads first, then all writes: one style recalculation, not one per label
        const todo = [];
        els.forEach(el => {
            if (SEEN.has(el) || !el.isConnected) return;
            SEEN.add(el);
            if (el.closest(NOFIX)) return;
            const ff = getComputedStyle(el).fontFamily;
            if (ff && !OURS.test(ff.split(',')[0].trim())) todo.push([el, ff]);
        });
        todo.forEach(([el, ff]) => el.style.setProperty('font-family', '"Dari Ziffern", ' + ff));
    }

    // ---------- short inline formulas in one piece (prs-e) ----------
    // KaTeX may break an inline formula after "=", "+" or "≤"; in a right-to-left line the rest then starts the next line
    // on the right and the formula reads in the wrong order (a phone, 390 px). A short one (15 signs or fewer, about
    // 150 px) stays in one piece (js/buch-prs.css .b-prs-short) - in the running text only, not in a table, a widget or
    // a display formula, where the box may be narrower than the formula.
    function shortFormulas(nodes) {
        nodes.forEach(n => {
            if (n.nodeType !== 1) return;
            (n.matches('.katex') ? [n] : n.querySelectorAll('.katex')).forEach(k => {
                if (k.closest('.katex-display, [data-widget], table')) return;
                const t = (k.querySelector('.katex-html') || k).textContent.replace(/[\s\u200b]/g, '');
                if ([...t].length <= 15) k.classList.add('b-prs-short');
            });
        });
    }
    if (SEEN && typeof MutationObserver !== 'undefined' && document.body) {
        new MutationObserver(recs => {
            const nodes = [];
            recs.forEach(r => { if (r.type === 'characterData') nodes.push(r.target); else r.addedNodes.forEach(n => nodes.push(n)); });
            digitFonts(nodes);
            shortFormulas(nodes);
        }).observe(document.body, { childList: true, subtree: true, characterData: true });
        const all = () => { digitFonts([document.body]); shortFormulas([document.body]); };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all);
        else all();
    }

    // canvas: labels drawn by the widgets; numbers keep their decimal comma (unlike the English editions)
    const canvas = s => typeof s === 'string' ? tr(s, 'p') : s;
    // A canvas keeps what it drew: a label drawn before its Vazirmatn face had loaded stays in the fallback face, with
    // Latin digits (B.Plot's axis numbers, now and then on a first visit). So the first time a font draws digits or Dari
    // letters while it is not loaded yet, it is loaded and the page then gets one 'resize' - B.Plot and the other canvas
    // widgets redraw on it (js/buch-plot.js, buch-trigonometrie.js, buch-stochastik.js, buch-funktionen.js); no widget
    // changes for it.
    const READY = new Map();            // ctx.font → true once its faces are loaded
    let redraw = 0;
    function fontReady(ctx, s) {
        if (!FONTS || typeof s !== 'string' || !/[\d\u0600-\u06FF]/.test(s)) return;
        const f = ctx.font;
        if (READY.has(f)) return;
        let ok = true;
        try { ok = FONTS.check(f, '0\u0628'); } catch (_) { }
        READY.set(f, ok);
        if (ok) return;
        FONTS.load(f, '0\u0628').catch(() => { }).then(() => {
            READY.set(f, true);
            clearTimeout(redraw);
            redraw = setTimeout(() => window.dispatchEvent(new Event('resize')), 50);
        });
    }
    const C2D = CanvasRenderingContext2D.prototype;
    ['fillText', 'strokeText', 'measureText'].forEach(fn => {
        const orig = C2D[fn];
        C2D[fn] = fn === 'measureText'
            ? function (s, ...rest) { return orig.call(this, canvas(s), ...rest); }
            : function (s, ...rest) { const v = canvas(s); fontReady(this, v); return orig.call(this, v, ...rest); };
    });
})();
