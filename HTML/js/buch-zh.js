/* buch-zh.js — Chinese for the widgets of the textbooks, in the Chinese editions (HTML/buch/<book>-zh/, <html lang="zh-CN">).
 * Package ZH0 (20.12.2026): a pilot for Simplified Chinese as Mainland Chinese schools write it, with BGY 11 (mathe11-zh,
 * block zh-1) as the first book; not public yet (Doc decides). tools/buch-zh/README.md, terms in tools/buch-zh/shuyu.md.
 *
 * The sibling of js/buch-sw.js (and of js/buch-en.js, js/buch-fr.js, …), with the same mechanics: the widget modules
 * (js/buch-funktionen.js, …) and the add-ons in the header (Solita, "Fehler melden") write German, and this file translates
 * what they write at the moment they write it: innerHTML, insertAdjacentHTML, textContent, title, aria-label, placeholder
 * and canvas text. js/buch.js itself has its Chinese words inline (Buch.t(de, en, es, it, fr, sw, pt, nl, tr, zh)).
 * A copy and not a shared core, as for the other languages: the other engines stay byte for byte as they are. The engine
 * part below ("the module files" up to the end) is the code of js/buch-sw.js (decimal point numbers), only the names
 * BuchSW / [sw] are BuchZH / [zh].
 *
 * The words of each widget module are in their own file, js/buch-zh/<module>.js for js/buch-<module>.js, which the
 * Chinese page loads right after the module and which registers itself with BuchZH.add(name, { word, phrase, rule }).
 *   WORD    a whole label (button, heading, cell, attribute, canvas text) → its Chinese
 *   PHRASE  German words and sentence pieces inside longer strings, exactly as the widget source writes them
 *   RULE    patterns that change the word order or the notation; order: the number rules here, then the rules of the
 *           module files in load order, then the header rules here
 * Chinese school notation (Mainland, tools/buch-zh/shuyu.md), as Buch.fmt does it for Chinese (Buch.dot):
 *   a decimal point (0.5); thousands with a narrow space as GB/T 15835 groups them (10 000); percent without a space (30%);
 *   × between two numbers (2 × 15), · stays between letters; points with a comma: every \mid of a widget becomes a comma,
 *   S(1 \mid 2) → S(1, 2), except inside a set \{ … \}: {x ∈ ℝ | x ≥ 0} keeps its bar; intervals [1;\,2] → [1, 2],
 *   ]1;\,2[ → (1, 2), [1;\,2[ → [1, 2); euros as "2 欧元".
 * Full-width punctuation (，。：；？！（）) in Chinese sentences; a space between Chinese and a formula or a Latin word.
 * node tools/buch-en/check.mjs --lang zh finds German widget sentences without Chinese, and with ?debug every string
 * that still looks German is listed in the debug window ("[zh] still German: …").
 * Only pages with <html lang="zh-CN"> load this file, before js/buch.js. The other books never see it.
 */
(function () {
    'use strict';
    if (!/^zh/i.test(document.documentElement.lang || '')) return;

    // ---------- whole labels, shared ----------
    const WORD = {
        // js/buch-plot.js, shared
        'Funktionsgraph': '函数图象', 'Funktion': '函数', 'Beispiel': '例', 'Summe': '总和',
        'Zurücksetzen': '重置', 'Zurück': '撤销', 'Tipp': '提示', 'Prüfen': '检查', 'Umformung': '变形',
        // growth curves and regression models
        'linear': '线性', 'exponentiell': '指数', 'quadratisch': '二次', 'Modell': '模型',
        // the header: "Fehler melden" (js/buch-feedback.js) and Solita (js/buch-solita.js, js/solita-frage.js)
        'Fehler melden': '报告错误', 'Fehler melden: einsprechen oder tippen': '报告错误：说出来或打字',
        'Schließen (Esc)': '关闭 (Esc)', 'Schließen': '关闭', 'Einsprechen': '语音输入', 'Zuhören beenden': '停止聆听',
        'Was ist falsch oder unklar? Sprich einfach los oder tippe.': '哪里有错或不清楚？直接说出来或打字。',
        'Zum Beispiel: In Aufgabe 3 muss es 12 heißen, nicht 21.': '例如：第 3 题应该是 12，而不是 21。',
        'Die Spracherkennung macht dein Browser. Gespeichert wird nur der Text mit der Stelle im Buch, keine Aufnahme und kein Name.':
            '语音识别由你的浏览器完成。只保存文字和它在书中的位置，不保存录音，也不保存姓名。',
        'Senden': '发送', 'Ich höre zu …': '正在聆听……', 'Bitte erst etwas einsprechen oder tippen.': '请先说点什么或打字。',
        'Wird gesendet …': '正在发送……', 'Danke! Deine Meldung ist angekommen.': '谢谢！你的报告已收到。',
        'Gerade sind es zu viele Meldungen. Bitte später noch einmal.': '目前报告太多，请稍后再试。',
        'Das hat nicht geklappt. Bitte später noch einmal.': '没有成功，请稍后再试。',
        'Keine Verbindung. Bitte später noch einmal.': '没有网络连接，请稍后再试。',
        'Frage sprechen': '说出问题', 'Passwort zeigen': '显示密码', 'Passwort verbergen': '隐藏密码',
        'Stimme anhalten': '停止朗读', 'Frage senden': '发送问题', 'Passwort': '密码',
        'Passwort – wird auf diesem Gerät gemerkt': '密码——会保存在这台设备上', 'Passwort bestätigen': '确认密码',
        'Das Passwort gilt nicht mehr.': '这个密码已经失效。',
        // Solita's right-click menu (js/solita-frage.js), as js/buch-uk.js; "Brain" and "Model" stay as in every edition
        'Vorlesen': '朗读', 'Kopieren': '复制', 'Leeren': '清空', 'Solitas Stimme': 'Solita 的声音', 'Docs Stimme': 'Doc 的声音',
        // the colour scheme button in the header (js/farbschema.js): its label names the next scheme
        'Blau': '蓝色', 'Grau': '灰色', 'Hell': '浅色', 'Farbschema Blau einschalten': '切换到蓝色配色',
        'Farbschema Grau einschalten': '切换到灰色配色', 'Farbschema Hell einschalten': '切换到浅色配色'
    };

    // ---------- pieces of sentences, shared ----------
    const PHRASE = [
        // used by more than one module: graphquiz (funktionen), vierfeld-trainer (stochastik)
        ['richtig', '正确'],
        // header; Solita's invitations "Frag Solita zu dieser Stelle im Buch" (the rule below turns "Frag Solita" first)
        ['Fehler<br>melden', '报告<br>错误'], ['Zur Markierung in ', '关于你在此处选中的内容：'], ['Deine Frage an ', '你想问 '],
        [' zu dieser Stelle im Buch', '：关于书中的这个地方'], [' zu dieser Stelle', '：关于这个地方'], [' zur Markierung', '：关于选中的内容']
    ];

    // ---------- word order and notation ----------
    // a number after the first rules have given it its decimal point: 2, -3, −3, 1.5
    const NUM = '[-−]?\\d+(?:\\.\\d+)?';
    const RULE = [
        // numbers first: thousands keep their narrow space (toLocaleString('de-DE') with the dot replaced: 10 000, GB/T 15835);
        // every other narrow space → a plain one ("30 %" → "30 %", POST takes the space away)
        [/ (?!\d{3}(?!\d))/g, ' '],
        // decimal commas that the widget source writes by hand in TeX: 4{,}905 → 4.905
        [/(\d)\{,\}(\d)/g, '$1.$2'],
        // a product of two numbers in TeX with the multiplication sign of Chinese schools: 2 \cdot 15 → 2 \times 15 (\cdot
        // stays between letters and in front of a function: 4.28 \cdot \sin, k \cdot \pi)
        [/(\d) ?\\cdot ?(?=\d)/g, '$1 \\times '],
        // points: every \mid → a comma, whatever the coordinates are; not inside a set \{ … \} of the same formula
        // ("\{\, x \in \mathbb{R} \mid x \geq 0 \,\}" keeps its bar), never \middle
        [/(?<!\\\{(?:(?!\\\})[^$])*) ?\\mid(?![A-Za-z]) ?/g, ', '],
        // intervals as in Chinese schools: [1;\,2] → [1, 2], ]0.5;\,3[ → (0.5, 3), [1;\,2[ → [1, 2), ]1;\,2] → (1, 2]
        [new RegExp('([\\[\\]])(' + NUM + ');\\\\,(' + NUM + ')([\\[\\]])', 'g'), (m, a, x, y, b) => (a === '[' ? '[' : '(') + x + ', ' + y + (b === ']' ? ']' : ')')]
    ];
    // after the rules of the module files
    const RULE_LAST = [
        // header
        [/^Zu (?=\S)/, '关于：'], [/\bFrag (Solita|Doc)\b/g, '问 $1'], [/Klick: zu (Solita|Doc) wechseln/g, '点击：切换到 $1'],
        [/Einmal das Passwort, dann kann (Solita|Doc) antworten\./g, '输入一次密码，$1 就能回答。'],
        // the AI marks in Solita's field (js/solita-frage.js): "Es antwortet Claude Haiku und DeepSeek"
        [/^Es antwortet (.+)$/, (m, w) => '回答：' + w.replace(/ und /g, ' 和 ')]
    ];
    // after the pieces: percent without a space ("30 %" → "30%", "30\,\%" → "30\%"), euros in words ("2 €" → "2 欧元"),
    // and a word joiner between a formula and the full-width sign after it (，。： never start a line: tools/buch-zh/notation.py tidy)
    const POST = [[/(\d) %/g, '$1%'], [/\\,\\%/g, '\\%'], [/(\d) ?€/g, '$1 欧元'], [/\$(?=[，。：；？！）、”])/g, '$\u2060']];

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
            Object.keys(d.word).forEach(k => { if (DEBUG && k in WORDS && WORDS[k] !== d.word[k]) say('[zh] ' + d.name + ' changes "' + k + '": ' + WORDS[k] + ' → ' + d.word[k]); });
            d.phrase.forEach(([de]) => { if (DEBUG && MAP.has(de) && MAP.get(de) !== new Map(d.phrase).get(de)) say('[zh] ' + d.name + ' changes "' + de + '"'); });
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
            const w = word(part); return w != null ? w : part;
        }).join('');
    }

    // remembered: a widget draws the same labels again and again
    const memo = { p: new Map(), h: new Map() };
    function tr(s, kind) {
        // one difference to js/buch-en.js (as in js/buch-sw.js): a backslash counts too (and the euro sign, so a bare "2 €" reaches
        // the euro rule of POST above and becomes "2 欧元"), so a bare interval "$[1;\,2]$" turns
        if (typeof s !== 'string' || !s || !/[A-Za-zÄÖÜäöüß {\\€]/.test(s)) return s;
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
                say('[zh] still German: ' + r.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').slice(0, 160));
            }
        }
        return r;
    }
    const DEBUG = new URLSearchParams(location.search).has('debug');
    function say(msg) {
        try { if (window.Buch && Buch.dbg) Buch.dbg(msg); } catch (_) { }
        console.debug('[buch-zh] ' + msg);
    }
    // tools/buch-en/check.mjs --lang zh reads the registered files through dicts
    window.BuchZH = { tr: s => tr(s, 'h'), plain: s => tr(s, 'p'), add, dicts: DICTS };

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

    // canvas: labels and numbers drawn by the widgets (a decimal comma between digits is always one there)
    const canvas = s => { if (typeof s !== 'string') return s; return tr(s, 'p').replace(/(\d),(\d)/g, '$1.$2'); };
    const C2D = CanvasRenderingContext2D.prototype;
    ['fillText', 'strokeText', 'measureText'].forEach(fn => {
        const orig = C2D[fn];
        C2D[fn] = function (s, ...rest) { return orig.call(this, canvas(s), ...rest); };
    });
})();
