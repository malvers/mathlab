/* buch-uk.js — Ukrainian for the widgets of the textbooks, in the Ukrainian editions (HTML/buch/<book>-uk/, <html lang="uk">).
 * Package UK0 (20.12.2026, Doc: "starte mit Ukrainisch … es geht ja um die Kinder"): the Ukrainian editions, first OS 5
 * (mathe5-uk, block uk-1); tools/buch-uk/README.md, the terms in tools/buch-uk/terminolohiia.md, the notation in
 * tools/buch-uk/notatsiia.md.
 *
 * The sibling of js/buch-tr.js (and of js/buch-nl.js, js/buch-pt.js, js/buch-fr.js …), with the same mechanics: the widget
 * modules (js/buch-funktionen.js, …) and the add-ons in the header (Solita, "Fehler melden") write German, and this file
 * translates what they write at the moment they write it: innerHTML, insertAdjacentHTML, textContent, title, aria-label,
 * placeholder and canvas text. js/buch.js itself has its Ukrainian words inline (Buch.t(de, en, es, it, fr, sw, pt, nl, tr,
 * uk), Buch.lang === 'uk'). A copy and not a shared core: the other engines stay byte for byte as they are; the engine part
 * below ("the module files" up to the end) is the same code as in js/buch-tr.js, only the start of tr() differs (no
 * percent and narrow-space rules: Ukrainian writes 30 % and 1 000 like the German widgets; a bare "5.000" of the money
 * sliders becomes "5 000").
 *
 * The words of each widget module are in their own file, js/buch-uk/<module>.js for js/buch-<module>.js, which the
 * Ukrainian page loads right after the module and which registers itself with BuchUK.add(name, { word, phrase, rule }).
 *   WORD    a whole label (button, heading, cell, attribute, canvas text) → its Ukrainian
 *   PHRASE  German words and sentence pieces inside longer strings, exactly as the widget source writes them
 *   RULE    patterns that change the word order or the notation; order: the rules here, then the rules of the module
 *           files in load order, then the header rules here
 * Numbers are NOT converted: Ukrainian writes them like German, with a decimal comma (Buch.dot is false), thousands with
 * a space (1 000 000), the percent sign after a space (30 %). Every rule needs "\mid" or ";\," around the numbers - an SVG
 * path "88,4 66,2" or "88.4,664.6" can never match (tools/buch-es/auftrag.md, section 5). Canvas text keeps its decimal comma.
 * Ukrainian school notation (tools/buch-uk/notatsiia.md): points A(1; 2) and intervals [1; 2], (1; 2), [1; 2) always with a
 * semicolon, an open end with a round bracket; sets keep their bar {x | x ≥ 0}; tg, ctg, arctg (also as KaTeX macros in
 * js/buch.js). Ukrainian plural forms (1 день, 2 дні, 5 днів) need a rule with the number: BuchUK.plural below.
 * The pupil is addressed with "ти" (Обчисли, Знайди, Перевір), as the textbooks of the New Ukrainian School do.
 * node tools/buch-en/check.mjs --lang uk finds German widget sentences without Ukrainian, and with ?debug every string
 * that still looks German is listed in the debug window ("[uk] still German: …").
 * Only pages with <html lang="uk"> load this file, before js/buch.js. The other books never see it.
 */
(function () {
    'use strict';
    if (!/^uk/i.test(document.documentElement.lang || '')) return;

    // ---------- whole labels, shared ----------
    const WORD = {
        // js/buch-plot.js, shared
        'Funktionsgraph': 'Графік функції', 'Funktion': 'Функція', 'Beispiel': 'Приклад', 'Summe': 'Сума',
        'Zurücksetzen': 'Скинути', 'Zurück': 'Назад', 'Tipp': 'Підказка', 'Prüfen': 'Перевірити', 'Umformung': 'Перетворення',
        // growth curves and regression models
        'linear': 'лінійна', 'exponentiell': 'показникова', 'quadratisch': 'квадратична', 'Modell': 'Модель',
        // the header: "Fehler melden" (js/buch-feedback.js) and Solita (js/buch-solita.js, js/solita-frage.js)
        'Fehler melden': 'Повідомити про помилку', 'Fehler melden: einsprechen oder tippen': 'Повідомити про помилку: скажи або напиши',
        'Schließen (Esc)': 'Закрити (Esc)', 'Schließen': 'Закрити', 'Einsprechen': 'Сказати', 'Zuhören beenden': 'Завершити запис',
        'Was ist falsch oder unklar? Sprich einfach los oder tippe.': 'Що неправильно або незрозуміло? Просто скажи або напиши.',
        'Zum Beispiel: In Aufgabe 3 muss es 12 heißen, nicht 21.': 'Наприклад: у вправі 3 має бути 12, а не 21.',
        'Die Spracherkennung macht dein Browser. Gespeichert wird nur der Text mit der Stelle im Buch, keine Aufnahme und kein Name.':
            'Мовлення розпізнає твій браузер. Зберігається лише текст і місце в підручнику — жодного запису голосу й жодного імені.',
        'Senden': 'Надіслати', 'Ich höre zu …': 'Слухаю …', 'Bitte erst etwas einsprechen oder tippen.': 'Спочатку скажи або напиши щось.',
        'Wird gesendet …': 'Надсилаю …', 'Danke! Deine Meldung ist angekommen.': 'Дякую! Твоє повідомлення надійшло.',
        'Gerade sind es zu viele Meldungen. Bitte später noch einmal.': 'Зараз забагато повідомлень. Спробуй, будь ласка, пізніше.',
        'Das hat nicht geklappt. Bitte später noch einmal.': 'Не вдалося. Спробуй, будь ласка, пізніше.',
        'Keine Verbindung. Bitte später noch einmal.': 'Немає з’єднання. Спробуй, будь ласка, пізніше.',
        'Frage sprechen': 'Сказати запитання', 'Passwort zeigen': 'Показати пароль', 'Passwort verbergen': 'Сховати пароль',
        'Stimme anhalten': 'Зупинити голос', 'Frage senden': 'Надіслати запитання', 'Passwort': 'Пароль',
        'Passwort – wird auf diesem Gerät gemerkt': 'Пароль — запам’ятовується на цьому пристрої', 'Passwort bestätigen': 'Підтвердити пароль',
        'Das Passwort gilt nicht mehr.': 'Пароль більше не дійсний.',
        // Solita's right-click menu (js/solita-frage.js); "Brain" and "Model" stay as in every edition
        'Vorlesen': 'Читати вголос', 'Kopieren': 'Копіювати', 'Leeren': 'Очистити', 'Solitas Stimme': 'Голос Solita',
        'Docs Stimme': 'Голос Doc',
        // the colour scheme button in the header (js/farbschema.js): its label names the next scheme
        'Blau': 'Синя', 'Grau': 'Сіра', 'Hell': 'Світла', 'Farbschema Blau einschalten': 'Увімкнути синю колірну схему',
        'Farbschema Grau einschalten': 'Увімкнути сіру колірну схему', 'Farbschema Hell einschalten': 'Увімкнути світлу колірну схему'
    };

    // ---------- pieces of sentences, shared ----------
    const PHRASE = [
        // used by more than one module: graphquiz (funktionen), vierfeld-trainer (stochastik)
        ['richtig', 'правильно'],
        // header; Solita's invitations "Frag Solita zu dieser Stelle im Buch" (the rule below turns "Frag Solita" first)
        ['Fehler<br>melden', 'Повідомити<br>про помилку'], ['Zur Markierung in ', 'Про виділене в '],
        [' zu dieser Stelle im Buch', ' про це місце в підручнику'], [' zu dieser Stelle', ' про це місце'], [' zur Markierung', ' про виділене']
    ];

    // ---------- word order and notation ----------
    // a number as the German widgets write it: 2, -3, −3, 1,5 or in TeX 1{,}5 (Ukrainian keeps all of them)
    const NUM = '[-−]?\\d+(?:(?:\\{,\\}|,)\\d+)?';
    // an end of an interval: a number, ±∞ or a letter (a, b)
    const END = '(?:' + NUM + '|[-−+]?\\\\infty|[a-z])';
    const RULE = [
        // sets keep their bar: {x ∈ ℝ | x ≥ 0}
        // points: every \mid inside round brackets becomes a semicolon, as Ukrainian textbooks write coordinates: A(1; 2),
        // A(1,5; −2), Q(x; f(x)) (one level of brackets inside; \left( … \right) too)
        [/\(((?:[^()$]|\([^()$]*\))*?\\mid(?![A-Za-z])(?:[^()$]|\([^()$]*\))*)\)/g, (m, inner) => '(' + inner.split(/ ?\\mid(?![A-Za-z]) ?/).join('; ') + ')'],
        // intervals the Ukrainian way, always a semicolon, an open end with a round bracket: [1;\,2] → [1; 2], ]1;\,2[ → (1; 2),
        // [1;\,2[ → [1; 2), ]-\infty;\,0] → (-\infty; 0]
        [new RegExp('([\\[\\]])(' + END + ');\\\\,(' + END + ')([\\[\\]])', 'g'),
            (m, a, x, y, b) => (a === '[' ? '[' : '(') + x + '; ' + y + (b === ']' ? ']' : ')')],
        // tg, ctg, arctg outside TeX too (canvas and plain labels: "tan(30°)", "tan α"); a TeX \tan is a macro in js/buch.js
        [/(?<![A-Za-z\\])arctan(?=\(|\s|$)/g, 'arctg'], [/(?<![A-Za-z\\])tan(?=\(|\s[0-9α-ωA-Za-z(]|⁻¹|\^)/g, 'tg'],
        [/(?<![A-Za-z\\])cot(?=\(|\s[0-9α-ωA-Za-z(])/g, 'ctg']
    ];
    // after the rules of the module files
    const RULE_LAST = [
        // header
        [/^Zu (?=\S)/, 'Про: '], [/\bFrag (Solita|Doc)\b/g, 'Запитай $1'],
        [/Klick: zu (Solita|Doc) wechseln/g, 'Клацни: перейти до $1'],
        [/Deine Frage an (Solita|Doc)/g, 'Твоє запитання до $1'],
        [/Einmal das Passwort, dann kann (Solita|Doc) antworten\./g, 'Один раз введи пароль, і $1 зможе відповісти.'],
        // the AI marks in Solita's field (js/solita-frage.js): "Es antwortet Claude Haiku und DeepSeek"
        [/^Es antwortet (.+)$/, (m, w) => 'Відповідає: ' + w.replace(/ und /g, ' і ')],
        [/^Vorlesen ist aus – Rechtsklick auf (.+) schaltet es ein\.$/, 'Читання вголос вимкнено — клацни правою кнопкою на $1, щоб увімкнути.']
    ];
    // after the pieces: only the thousands for Ukrainian (Turkish moves the percent sign here)
    // - the German widgets group them with a normal space ("Schritt 1 000", int() of the simulations), the pages with the
    // narrow no-break space U+202F (Mega-Check, 31.12.2026); outside $…$ only, not after _ or ^ ("$\log_3 243$"), not in a row
    // of numbers ("1 000 2 000")
    const POST = [[/\$\$[\s\S]*?\$\$|\$[^$]*\$|[^$]+/g, t => t[0] === '$' ? t :
        t.replace(/(?<![\d.,_^]|\d )(\d{1,3})((?: \d{3})+)(?!\d)(?! \d)/g, (m, a, g) => a + g.replace(/ /g, '\u202f'))]];
    // Ukrainian plural after a number, for the module rules: BuchUK.plural(n, 'день', 'дні', 'днів') → 1 день, 2 дні, 5 днів,
    // 11 днів, 21 день; a decimal number takes the genitive singular ("1,5 дня") - give it as the fourth form, else the third
    const plural = (n, one, few, many, frac) => {
        const s = String(n).replace(/[\s\u202f\u00a0]/g, '').replace('−', '-');
        if (/[,.]\d/.test(s)) return frac || many;
        const v = Math.abs(parseInt(s, 10)) % 100, d = v % 10;
        return v >= 11 && v <= 14 ? many : d === 1 ? one : d >= 2 && d <= 4 ? few : many;
    };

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
            Object.keys(d.word).forEach(k => { if (DEBUG && k in WORDS && WORDS[k] !== d.word[k]) say('[uk] ' + d.name + ' changes "' + k + '": ' + WORDS[k] + ' → ' + d.word[k]); });
            d.phrase.forEach(([de]) => { if (DEBUG && MAP.has(de) && MAP.get(de) !== new Map(d.phrase).get(de)) say('[uk] ' + d.name + ' changes "' + de + '"'); });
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

    // Ukrainian only: one number with German thousands dots ("5.000", "10.000,00 €", "2.400 %") → narrow no-break spaces;
    // for a whole string (tr) and for the text between two tags (html: the cells of a table)
    const THOU = /^\s*[-−]?\d{1,3}(?:\.\d{3})+(?:,\d+)?\s*(?:€|%)?\s*$/;
    const thou = s => s.length < 40 ? s.replace(/\.(?=\d{3}(?!\d))/g, '\u202f') : s;
    // remembered: a widget draws the same labels again and again
    const memo = { p: new Map(), h: new Map() };
    function tr(s, kind) {
        // Ukrainian only: a bare number with German thousands dots, as the money sliders write it with toLocaleString('de-DE')
        // ("5.000", "10.000 €", "2.400,50 €"), gets the narrow no-break space of Ukrainian (5 000) - only a whole short string
        // of one number with at most € or %, so an SVG path or a decimal point is never touched
        if (typeof s === 'string' && THOU.test(s)) return thou(s);
        // one difference to js/buch-en.js: a backslash counts too, so a bare interval "$[1;\,2]$" gets its semicolon
        if (typeof s !== 'string' || !s || !/[A-Za-zÄÖÜäöüß{\\]/.test(s)) return s;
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
                say('[uk] still German: ' + r.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').slice(0, 160));
            }
        }
        return r;
    }
    const DEBUG = new URLSearchParams(location.search).has('debug');
    function say(msg) {
        try { if (window.Buch && Buch.dbg) Buch.dbg(msg); } catch (_) { }
        console.debug('[buch-uk] ' + msg);
    }
    // tools/buch-en/check.mjs --lang uk reads the registered files through dicts
    window.BuchUK = { tr: s => tr(s, 'h'), plain: s => tr(s, 'p'), add, dicts: DICTS, plural };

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

    // canvas: labels drawn by the widgets; numbers keep their decimal comma (unlike the English editions)
    const canvas = s => typeof s === 'string' ? tr(s, 'p') : s;
    const C2D = CanvasRenderingContext2D.prototype;
    ['fillText', 'strokeText', 'measureText'].forEach(fn => {
        const orig = C2D[fn];
        C2D[fn] = function (s, ...rest) { return orig.call(this, canvas(s), ...rest); };
    });
})();
