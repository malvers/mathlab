/* buch-ar.js — Arabic for the widgets of the textbooks, in the Arabic editions (HTML/buch/<book>-ar/, <html lang="ar" dir="rtl">).
 * Package AR0 (31.12.2026, Doc: "Ja, starte bitte die Übersetzung ins Arabische"): the Arabic editions in Modern Standard
 * Arabic with the terms of the Mashreq school books, first OS 5 (mathe5-ar, block ar-1) and GY 5 (mathegy5-ar, ar-2);
 * tools/buch-ar/README.md, the notation in tools/buch-ar/notation.md, the terms in tools/buch-ar/mustalahat.md.
 *
 * The sibling of js/buch-prs.js (Dari, the first right-to-left edition), with the same mechanics: the widget modules
 * (js/buch-os5.js, …) and the add-ons in the header (Solita, "Fehler melden") write German, and this file translates what
 * they write at the moment they write it: innerHTML, insertAdjacentHTML, textContent, title, aria-label, placeholder and
 * canvas text. js/buch.js has its Arabic words inline (Buch.t(de, en, es, it, fr, sw, pt, nl, tr, uk, prs, ar),
 * Buch.lang === 'ar'). A copy and not a shared core: the other engines stay byte for byte as they are.
 *
 * The words of each widget module are in their own file, js/buch-ar/<module>.js for js/buch-<module>.js, which the
 * Arabic page loads right after the module and which registers itself with BuchAR.add(name, { word, phrase, rule }).
 *   WORD    a whole label (button, heading, cell, attribute, canvas text) → its Arabic
 *   PHRASE  German words and sentence pieces inside longer strings, exactly as the widget source writes them
 *   RULE    patterns that change the word order or the notation; order: the rules here, then the rules of the module
 *           files in load order, then the header rules here
 * Numbers are NOT converted: the widgets write 0-9 with a decimal comma (Buch.dot is false), and js/buch-ar.css shows
 * every 0-9 as an Arabic-Indic digit (٠–٩) through the font - the Mashreq school books write these digits in the text and
 * in the formulas, and a comma-shaped decimal mark (tools/buch-ar/notation.md). Thousands get a no-break space (U+00A0,
 * bidi class CS). Every rule needs "\mid" or German words around the numbers - an SVG path "88,4 66,2" can never match.
 * Points as P(2; 5) (the \mid inside round brackets becomes a semicolon), × for a "·" between numbers (js/buch.js does the
 * same for \cdot next to a digit). Right to left: the page runs right to left, every widget stays left to right
 * (js/buch-ar.css), its Arabic sentences find their own direction there (unicode-bidi: plaintext).
 * The pupil is addressed in the singular (احسب، اكتب، ارسم), as the Arabic school books do.
 * node tools/buch-en/check.mjs --lang ar finds German widget sentences without Arabic, and with ?debug every string that
 * still looks German is listed in the debug window ("[ar] still German: …").
 * Only pages with <html lang="ar"> load this file, before js/buch.js. The other books never see it.
 */
(function () {
    'use strict';
    if (!/^ar\b/i.test(document.documentElement.lang || '')) return;

    // ---------- whole labels, shared ----------
    const WORD = {
        // js/buch-plot.js, shared
        'Funktionsgraph': 'التمثيل البياني للدالة', 'Funktion': 'الدالة', 'Beispiel': 'مثال', 'Summe': 'المجموع',
        'Zurücksetzen': 'إعادة الضبط', 'Zurück': 'رجوع', 'Tipp': 'تلميح', 'Prüfen': 'تحقّق', 'Umformung': 'تحويل',
        // growth curves and regression models
        'linear': 'خطّي', 'exponentiell': 'أسّي', 'quadratisch': 'تربيعي', 'Modell': 'النموذج',
        // the header: "Fehler melden" (js/buch-feedback.js) and Solita (js/buch-solita.js, js/solita-frage.js)
        'Fehler melden': 'الإبلاغ عن خطأ', 'Fehler melden: einsprechen oder tippen': 'الإبلاغ عن خطأ: تحدّث أو اكتب',
        'Schließen (Esc)': 'إغلاق (Esc)', 'Schließen': 'إغلاق', 'Einsprechen': 'تحدّث', 'Zuhören beenden': 'إيقاف الاستماع',
        'Was ist falsch oder unklar? Sprich einfach los oder tippe.': 'ما الخطأ أو غير الواضح؟ تحدّث مباشرةً أو اكتب.',
        'Zum Beispiel: In Aufgabe 3 muss es 12 heißen, nicht 21.': 'مثلًا: في التمرين 3 يجب أن يكون الناتج 12، لا 21.',
        'Die Spracherkennung macht dein Browser. Gespeichert wird nur der Text mit der Stelle im Buch, keine Aufnahme und kein Name.':
            'يتولّى متصفّحك التعرّف على الكلام. يُحفَظ النص فقط مع موضعه في الكتاب، دون تسجيل صوتي ودون اسم.',
        'Senden': 'إرسال', 'Ich höre zu …': 'أستمع إليك …', 'Bitte erst etwas einsprechen oder tippen.': 'من فضلك تحدّث أو اكتب شيئًا أولًا.',
        'Wird gesendet …': 'جارٍ الإرسال …', 'Danke! Deine Meldung ist angekommen.': 'شكرًا! وصل بلاغك.',
        'Gerade sind es zu viele Meldungen. Bitte später noch einmal.': 'البلاغات كثيرة الآن. من فضلك حاول مرة أخرى لاحقًا.',
        'Das hat nicht geklappt. Bitte später noch einmal.': 'لم ينجح ذلك. من فضلك حاول مرة أخرى لاحقًا.',
        'Keine Verbindung. Bitte später noch einmal.': 'لا يوجد اتصال. من فضلك حاول مرة أخرى لاحقًا.',
        'Frage sprechen': 'قل سؤالك', 'Passwort zeigen': 'إظهار كلمة المرور', 'Passwort verbergen': 'إخفاء كلمة المرور',
        'Stimme anhalten': 'إيقاف الصوت', 'Frage senden': 'إرسال السؤال', 'Passwort': 'كلمة المرور',
        'Passwort – wird auf diesem Gerät gemerkt': 'كلمة المرور – تُحفَظ على هذا الجهاز', 'Passwort bestätigen': 'تأكيد كلمة المرور',
        'Das Passwort gilt nicht mehr.': 'كلمة المرور لم تعد صالحة.',
        // Solita's right-click menu (js/solita-frage.js); "Brain" and "Model" stay as in every edition
        'Vorlesen': 'قراءة بصوت عالٍ', 'Kopieren': 'نسخ', 'Leeren': 'مسح', 'Solitas Stimme': 'صوت Solita',
        'Docs Stimme': 'صوت Doc',
        // the colour scheme button in the header (js/farbschema.js): its label names the next scheme
        'Blau': 'أزرق', 'Grau': 'رمادي', 'Hell': 'فاتح', 'Farbschema Blau einschalten': 'تشغيل الألوان الزرقاء',
        'Farbschema Grau einschalten': 'تشغيل الألوان الرمادية', 'Farbschema Hell einschalten': 'تشغيل الألوان الفاتحة'
    };

    // ---------- pieces of sentences, shared ----------
    const PHRASE = [
        // used by more than one module: graphquiz (funktionen), vierfeld-trainer (stochastik)
        ['richtig', 'صحيح'],
        // header; Solita's invitations "Frag Solita zu dieser Stelle im Buch" (the rule below turns "Frag Solita" first)
        ['Fehler<br>melden', 'الإبلاغ<br>عن خطأ'], ['Zur Markierung in ', 'عن الجزء المحدَّد في '],
        [' zu dieser Stelle im Buch', ' عن هذا الموضع في الكتاب'], [' zu dieser Stelle', ' عن هذا الموضع'], [' zur Markierung', ' عن الجزء المحدَّد']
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
        // header (Solita is a woman: تستطيع, Doc a man: يستطيع)
        [/^Zu (?=\S)/, 'عن: '], [/\bFrag (Solita|Doc)\b/g, 'اسأل $1'],
        [/Klick: zu (Solita|Doc) wechseln/g, 'انقر: الانتقال إلى $1'],
        [/Deine Frage an (Solita|Doc)/g, 'سؤالك إلى $1'],
        [/Einmal das Passwort, dann kann (Solita|Doc) antworten\./g, (m, w) => 'اكتب كلمة المرور مرة واحدة، ثم ' + (w === 'Solita' ? 'تستطيع ' + w + ' أن تجيب.' : 'يستطيع ' + w + ' أن يجيب.')],
        // the AI marks in Solita's field (js/solita-frage.js): "Es antwortet Claude Haiku und DeepSeek"
        [/^Es antwortet (.+)$/, (m, w) => 'يجيب: ' + w.replace(/ und /g, ' و')],
        [/^Vorlesen ist aus – Rechtsklick auf (.+) schaltet es ein\.$/, 'القراءة بصوت عالٍ متوقفة – النقر بالزر الأيمن على $1 يشغّلها.']
    ];
    // after the pieces: a calculation written as plain text inside an Arabic sentence ("4700 + 1300 = 6000") runs left to
    // right in its own isolate (U+2066 … U+2069) - in a right-to-left line the bidi algorithm would show "6000 = 1300 + 4700";
    // TeX ($…$), parked tags and labels stay
    // and the thin U+202F the German widgets group thousands with becomes U+00A0 (U+202F is almost invisible in Vazirmatn;
    // both are bidi class CS) - only here, at the end: the module rules still see the German string as it was written
    // and a percent sign the German way ("30 %") becomes the Arabic one right after the number (٣٠٪, U+066A) - with a space a
    // sign in a right-to-left line jumps to the other side of the number
    // (also right after an isolate or a mark around a number: "⁦−30⁩ %" → "⁦−30⁩٪", the sign outside, where it stands after
    // every other number of the line)
    // (first of all: a middle dot that separates two parts of the sentence becomes the Arabic comma, see commas below)
    // (then a formula with a result and its unit go into one left-to-right isolate, the unit right of the number, see units)
    const POST = [[/^[\s\S]*$/, s => commas(s)], [/^[\s\S]*$/, s => MODE === 'h' ? units(s, true) : s], [/^[\s\S]*$/, s => isolate(s)], [/\u202f/g, '\u00a0'], [/(\d[\u2069\u200f]?)[ \u00a0\u202f]?%/g, '$1\u066a']];

    // A middle dot that separates two parts of a widget sentence ("$P \approx 16,7\,\%$ · 6 من النواتج", "U₁ ≈ 0 · المجموع
    // العلوي", "$a < b$ · $b = 2$", "+4 · −2 · −14 يورو") is the Arabic comma «، » (ar-engine2, 01.01.2027): between
    // Arabic-Indic digits a "·" reads like the ٠ (zero). It is turned where it stands next to a number or a formula, and then
    // every separating dot of the same line (so a line never mixes · and ،). A product keeps its dot: a "·" inside a
    // calculation with = < > ≈ ≤ ≥ and something on both sides ("2 · x = 6"; a product of numbers is × already, RULE above),
    // unless both sides are statements of their own ("a < b · b = 2"), and a "·" named as a sign ("+ − · :"). Never in TeX, a
    // tag or its attributes, a label between tags, between two Latin words (the photo credits "CC BY 2.0 · Wikimedia
    // Commons"), and only in a string with Arabic letters - a dot between two Arabic words ("→ السابق · الفصل 2.3",
    // «مراجعة · تعمّق · ربط») stays as the German design has it.
    const MID = /[ \u00a0]\u00b7[ \u00a0]/;
    const REL = /[=<>≈≤≥≠]/;
    const LAT = 'A-Za-zÄÖÜäöüß\\u00C0-\\u024F', ARL = '\\u0620-\\u064A\\u066E\\u066F\\u0671-\\u06D3\\u06D5\\u06FA-\\u06FF\\u0750-\\u077F';
    const LAT_BEFORE = new RegExp('[' + LAT + ']{2,}[^' + LAT + ARL + '\\ue000]*$'), LAT_AFTER = new RegExp('^[^' + LAT + ARL + '\\ue000]*[' + LAT + ']{2}');
    const RUN_STOP = new RegExp('[' + ARL + '\\n]');
    // the side of a dot up to the next Arabic letter, new line or separating dot; a Latin letter at its start
    const SIDE_STOP = new RegExp('[' + ARL + '\\n]|' + MID.source), LAT_START = new RegExp('^[' + LAT + ']');
    const LIST = /^[-+−]?\d[\d\u00a0,]*(?:[ \u00a0]\u00b7[ \u00a0][-+−]?\d[\d\u00a0,]*)+$/;
    function commas(s) {
        if (!MID.test(s) || !AR_LETTER.test(s)) return s;
        // a shadow of the string: TeX and isolates one neutral operand (U+E000), a tag of a new line a line break, a label
        // between tags an Arabic letter, every other tag nothing (<b>, a parked <span>)
        const parts = s.split(/(\$\$[\s\S]*?\$\$|\$[^$]*\$|[\u0001\u0003]\d+[\u0002\u0004]|<(?=[A-Za-z\/!])[^>]*>|\u2066[^\u2069]*\u2069)/);
        // a list of signed numbers a block rule put into one left-to-right isolate ("الأرصدة: ⁦+6 · −8 · +16⁩ يورو") is a
        // list of the sentence as well: it reads from the right, each number its own unit (signed, isolate below)
        for (let i = 1; i < parts.length; i += 2) {
            if (parts[i][0] === '\u2066' && LIST.test(parts[i].slice(1, -1))) { parts[i - 1] += parts[i].slice(1, -1) + parts[i + 1]; parts.splice(i, 2); i -= 2; }
        }
        const start = [];
        let sh = '';
        parts.forEach((p, i) => {
            start.push(sh.length);
            if (!(i % 2)) { sh += p; return; }
            const tag = p[0] === '<' ? p : p[0] === '\u0001' && PARKED ? PARKED[+p.slice(1, -1)] || '' : '';
            sh += p[0] === '$' || p[0] === '\u2066' ? '\ue000' : p[0] === '\u0003' ? '\u0628' : BLOCK.test(tag) ? '\n' : '';
        });
        const cand = [];                       // [part, offset, shadow index, next to a number]
        parts.forEach((p, i) => {
            if (i % 2) return;
            const re = new RegExp(MID.source, 'g');
            for (let m; (m = re.exec(p));) {
                const o = m.index, k = start[i] + o + 1, left = sh.slice(0, k - 1), right = sh.slice(k + 2);
                const l = left.replace(/[\s\u00a0]+$/, '').slice(-1), r = right.replace(/^[\s\u00a0]+/, '');
                // a sign named in the sentence ("+ − · :"), not a separator
                if (/[-+−×÷=<>≈≤≥:*\/·]/.test(l) || /^(?:[×÷=<>≈≤≥:*\/·]|[-+−](?!\d))/.test(r)) continue;
                if (LAT_BEFORE.test(left) && LAT_AFTER.test(right)) continue;
                // the calculation around the dot (no Arabic letter, no new line): a product or a list?
                let a = k; while (a > 0 && !RUN_STOP.test(sh[a - 1])) a--;
                let b = k; while (b < sh.length && !RUN_STOP.test(sh[b])) b++;
                const run = sh.slice(a, b);
                if (REL.test(run)) {
                    const L = left.slice(a).split(MID).pop().trim(), R = right.slice(0, b - k - 2).split(MID)[0].trim();
                    if (L && R && !(REL.test(L) && REL.test(R))) continue;
                }
                // next to a number also when a Latin run between the dot and the next Arabic word ends with one: in a
                // right-to-left line that run reads left to right, so its last digit stands beside the dot («الرياضيات ·
                // GYMNASIUM 12» shows «GYMNASIUM ١٢ · الرياضيات», the ١٢ and the dot read as ١٢٠ - the header of every book,
                // ar-polish 02.01.2027); the same for a Latin run before the dot that starts with a digit
                const lr = left.split(SIDE_STOP).pop().replace(/^[\s\u00a0]+/, ''), rr = r.split(SIDE_STOP)[0].replace(/[\s\u00a0]+$/, '');
                const latinDigit = (LAT_START.test(rr) && /\d$/.test(rr)) || (/^\d/.test(lr) && LAT_START.test(lr.replace(/^[\d\s\u00a0,.]+/, '')));
                cand.push([i, o, k, /[\d%\u066a\ue000)\]²³¹⁰-⁹₀-₉]/.test(l) || /^[\d\ue000(\[]|^[-+−]\d/.test(r) || latinDigit]);
            }
        });
        if (!cand.length) return s;
        // one line (between two tags of a new line) turns all its separating dots, if one of them stands next to a number
        const line = k => sh.slice(0, k).split('\n').length;
        const hot = new Set(cand.filter(c => c[3]).map(c => line(c[2])));
        cand.filter(c => hot.has(line(c[2]))).reverse().forEach(([i, o]) => {
            parts[i] = parts[i].slice(0, o) + '\u060c ' + parts[i].slice(o + 3);
        });
        return parts.join('');
    }

    // a calculation as plain text: operands (numbers with decimal comma and groups, an angle in degrees «60°», a power
    // «10¹¹», brackets, ?, □, ☐) joined by operators
    const OPND = '(?:\\(?[-−]?\\d[\\d\\u00a0\\u202f,.]*[°\\u00b2\\u00b3\\u00b9\\u2070-\\u2079]*\\)?|[?□☐])';
    const CALC = new RegExp('(?<![\\d\\u2066])' + OPND + '(?:[ \\u00a0]?[-+−×÷=<>≈≤≥·:][ \\u00a0]?' + OPND + ')+', 'g');
    const ARABIC = /[\u0600-\u06FF]/;
    // a signed number written as plain text ("Nullstellen: −2, 1", "Fehler −0,9167", "مضروبًا في −2"): after an Arabic
    // word the bidi algorithm makes its digits Arabic numbers and puts the minus on their right (٢−); as one left-to-right
    // unit it reads −٢, as in the formulas. Only a minus that is a sign: not after a digit, a Latin letter, a bracket or a
    // decimal mark (5−2, x-2, (a)−1 are differences, 2026-12 a date), not at a "$" (a piece of a sentence around TeX), and
    // after an Arabic letter only after the one-letter words و ف ب ل ك («و−0,5»; «الكربون-14» is a name with a hyphen).
    // A letter right after the number belongs to it («−2x» is a term: −٢x, not x−٢). A plus sign the same way (ar-engine2:
    // the balances «+6، −8، +16» of spielstreuung read +٦, not ٦+).
    const SIGNED = /(?<![\dA-Za-zÄÖÜäöüß)\]}\u2069,.$])[-−+]\d+(?:[\u00a0\u202f]\d{3})*(?:,\d+)?(?:[a-z][²³]?(?![A-Za-z]))?(?![\d\u00a0\u202f,.]*\$)/g;
    const AR_LETTER = /[\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06FA-\u06FF\u0750-\u077F]/;
    // the strong letters for the look-back: left to right (Latin, Greek, Cyrillic, U+200E) and Arabic (U+200F, U+061C)
    const STRONG_L = /[A-Za-zÄÖÜäöüß\u00C0-\u024F\u0370-\u03FF\u0400-\u04FF\u200E]/;
    const STRONG_R = /[\u061B\u061C\u061F\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06FA-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u200F]/;
    const lastStrong = s => { for (let i = s.length - 1; i >= 0; i--) { if (STRONG_R.test(s[i])) return 'R'; if (STRONG_L.test(s[i])) return 'L'; } return null; };
    const firstStrong = s => { for (let i = 0; i < s.length; i++) { if (STRONG_R.test(s[i])) return 'R'; if (STRONG_L.test(s[i])) return 'L'; } return null; };
    // where the string is going: 'h' HTML (isolates), 's' the text of an SVG <text> (Chrome tears the digits of an
    // isolate apart there - README round 2 - so U+200E before the minus and U+200F after the number: the minus joins
    // the digits, a number after it stays an Arabic number of the sentence), 'c' a canvas (isolates; the canvas line of
    // a widget runs left to right, so a label that starts with an Arabic word gets a right-to-left isolate around it,
    // as unicode-bidi: plaintext gives its HTML sentence). Set by tr() for one string; the tags html() parks are in PARKED.
    let MODE = 'h', PARKED = null;
    const SVG_TEXT_OPEN = /^<(?:text|tspan|textPath)\b/i, SVG_TEXT_CLOSE = /^<\/(?:text|tspan|textPath)\s*>/i;
    // a new line or box of its own: the look-back starts again
    const BLOCK = /^<\/?(?:p|div|li|ul|ol|td|th|tr|table|h[1-6]|dd|dt|dl|figcaption|caption|label|button|output|legend|summary|text|br)\b/i;
    // prev0: the strong direction of the text before s ('L', 'R', null) when s is one text node of the chapter
    function signed(seg, prev, svg, tex0, tex1) {
        return seg.replace(SIGNED, (m, off) => {
            if ((off === 0 && tex0) || (off + m.length === seg.length && tex1)) return m;      // right at a formula: its own
            if (AR_LETTER.test(seg[off - 1] || '') && !(/[وفبلك]/.test(seg[off - 1]) && !AR_LETTER.test(seg[off - 2] || ''))) return m;
            const before = lastStrong(seg.slice(0, off)) || prev;
            if (before === 'L') return m;
            if (!svg) return '\u2066' + m + '\u2069';
            // an SVG label finds its own direction (plaintext): one without an Arabic letter before or after the number
            // ("−2" on an axis) is left to right already; one that starts with the number ("−3 م") keeps its right-to-left
            // direction (a first U+200E would turn it round)
            const after = firstStrong(seg.slice(off + m.length));
            if (before === null && after !== 'R') return m;
            return (before === null ? '\u200f' : '') + '\u200e' + m + '\u200f';
        });
    }
    // calc: a text node of the chapter without an Arabic letter that is a calculation (see isolateText)
    function isolate(s, prev0, calc) {
        const ctx = prev0 !== undefined;
        if (!ARABIC.test(s) && !(ctx && prev0 !== 'L') && !calc) return s;
        const onlySigned = !ARABIC.test(s) && !calc;       // a text node of the chapter with a number only ("<b>−3</b>")
        let prev = ctx ? prev0 : null, svg = MODE === 's' ? 1 : 0, marked = false;
        // (a display formula $$…$$ first: its inside is TeX as well)
        const parts = s.split(/(\$\$[\s\S]*?\$\$|\$[^$]*\$|[\u0001\u0003]\d+[\u0002\u0004]|<[^>]*>|\u2066[^\u2069]*\u2069)/);
        const out = parts.map((part, i) => {
            if (i % 2) {
                // a tag: SVG text opens or closes, a block starts the look-back again; TeX, labels and isolates are neutral
                const tag = part[0] === '<' ? part : part[0] === '\u0001' && PARKED ? PARKED[+part.slice(1, -1)] || '' : '';
                if (SVG_TEXT_OPEN.test(tag)) svg++; else if (SVG_TEXT_CLOSE.test(tag) && svg > 0) svg--;
                if (BLOCK.test(tag)) prev = null;
                return part;
            }
            if (!onlySigned) part = part.replace(CALC_U, (m, sp, u) => {
                const core = u ? m.slice(0, m.length - sp.length - u.length) : m;
                if (!/[-+−×÷=<>≈≤≥·:]/.test(core.replace(/^[-−]/, ''))) return m;
                const end = (/[,.\u00a0\u202f]+$/.exec(core) || [''])[0];    // a full stop or comma after it belongs to the sentence
                const body = core.slice(0, core.length - end.length);
                // a result with its unit ("12 + 8 = 40 م"): the unit goes into the isolate, right of the number (see units)
                if (u && (end || sp) && /^[\u00a0\u202f]*$/.test(end) && !svg && MODE !== 'c' && /[=<>≈≤≥]/.test(body) && /\d$/.test(body)) {
                    return '\u2066' + body + '\u00a0' + u + '\u2069';
                }
                return '\u2066' + body + '\u2069' + end + (u ? sp + u : '');
            });
            // a node that is a piece of a calculation ("÷ 7 = 136", "3 + 4 =") keeps its operator at the numbers
            // (a colon after it belongs to the sentence: «3-4-5:»)
            if (calc) part = part.replace(/^([\s\u00a0]*)([+×÷=<>≈≤≥·][\s\u00a0]*)\u2066/, '$1\u2066$2').replace(/\u2069([\s\u00a0]*[-+−×÷=<>≈≤≥·])([\s\u00a0]*)$/, '$1\u2069$2');
            // the signed numbers outside the calculations just isolated
            const tex0 = i > 0 && parts[i - 1][0] === '$', tex1 = i + 1 < parts.length && parts[i + 1][0] === '$';
            part = part.split(/(\u2066[^\u2069]*\u2069)/).map((seg, j, a) => {
                if (j % 2) return seg;
                const v = /[-−+]\d/.test(seg) ? signed(seg, prev, svg > 0, tex0 && j === 0, tex1 && j === a.length - 1) : seg;
                if (v !== seg) marked = true;
                prev = lastStrong(seg) || prev;
                return v;
            }).join('');
            return part;
        }).join('');
        // a canvas: a label with a marked number that starts with an Arabic word runs right to left as a whole
        return MODE === 'c' && marked && firstStrong(s) === 'R' ? '\u2067' + out + '\u2069' : out;
    }
    // the chapter text itself (not written by a widget): the same isolates, once, when the page is read; never inside
    // a widget, a formula, a <bdi> or an element that already says dir="ltr"
    function isolateText(root) {
        const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n =>
            n.parentElement && !n.parentElement.closest('[data-widget], .katex, script, style, bdi, [dir="ltr"], pre, code, textarea')
                ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
        const todo = [];
        for (let n; (n = tw.nextNode());) if ((ARABIC.test(n.data) && /\d/.test(n.data)) || SIGNED1.test(n.data) || calcNode(n)) todo.push(n);
        todo.forEach(n => {
            // a signed number: the strong letters before it in its block decide (a raw "−3" in "<b>−3</b>" or in a cell
            // of a right-to-left table shows «٣−» just as well); a label of an SVG figure gets the marks, no isolates
            const ctx = SIGNED1.test(n.data) ? before(n) : undefined;
            MODE = n.parentElement.closest('text') ? 's' : 'h';
            try { const v = isolate(MODE === 'h' ? units(n.data, false) : n.data, ctx, calcNode(n)); if (v !== n.data) n.data = v; } finally { MODE = 'h'; }
        });
    }
    // a text node without an Arabic letter that is a calculation ("<span class="b-res">100 000 ÷ 100 = 1000</span>" in an
    // Arabic sentence, a <p> of a solution, "60° + 60° = 120°") runs backwards in a right-to-left line just as well
    // (ar-engine2, 01.01.2027): it gets its isolate when its block has Arabic letters or the page runs right to left - not
    // in an SVG label (no isolates there, see isolate) and not in TeX (the formulas are their own isolates)
    function calcNode(n) {
        if (ARABIC.test(n.data) || !/\d/.test(n.data) || n.parentElement.closest('svg')) return false;
        const t = n.data.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, ' ');
        if (!(t.match(CALC) || []).some(m => /[-+−×÷=<>≈≤≥·:]/.test(m.replace(/^[-−]/, '')))) return false;
        if (/\brtl\b/i.test(document.documentElement.dir || '')) return true;
        const blk = n.parentElement.closest('p, li, td, th, dd, dt, h1, h2, h3, h4, h5, h6, figcaption, caption, summary, label, div');
        return !!blk && ARABIC.test(blk.textContent);
    }
    const SIGNED1 = new RegExp(SIGNED.source);

    // ---------- the unit of a result beside its number (ar-polish, 02.01.2027) ----------
    // "عند $x = 2$ سم: $V \approx 832$ سم³": a formula is a left-to-right isolate, so in the right-to-left line its unit
    // stood on its LEFT, beside "x" and "V", and the result (the right end of the formula) had no unit. A formula with a
    // result (=, ≈, <, ≤ … and a number at its end) goes with its unit into one left-to-right isolate, the unit right of the
    // number after a no-break space: «x = ٢ سم»، «V ≈ ٨٣٢ سم³». The same for a calculation as plain text («12 + 8 = 40 م»,
    // in isolate below). A lone number ("الحجم $12$ سم³") keeps the Arabic order - the unit is already beside it. For every
    // widget string (POST) and once for the chapter text (isolateText); not in SVG or on a canvas, not in $$…$$, not inside
    // an isolate a block rule wrote itself (gy5, gy6, os9, gy9: '\u200F\u2066$…$\u00A0سم²\u2069').
    const UNIT_W = ['مم', 'سم', 'دسم', 'م', 'كم', 'متر', 'مترًا', 'أمتار', 'سنتيمتر', 'سنتيمترًا', 'كيلومتر', 'كيلومترًا',
        'هكتار', 'آر', 'مل', 'لتر', 'لترًا', 'لترات', 'ملغ', 'غ', 'كغ', 'طن', 'غرام', 'غرامًا', 'كيلوغرام', 'كيلوغرامًا',
        'ث', 'ثانية', 'ثوانٍ', 'ثوان', 'دقيقة', 'دقائق', 'ساعة', 'ساعات', 'يوم', 'يومًا', 'أيام', 'أسبوع', 'أسابيع', 'شهر', 'شهرًا',
        'أشهر', 'سنة', 'سنوات', 'عامًا', 'أعوام', 'يورو', 'سنت', 'درجة', 'درجات', 'نيوتن', 'جول', 'واط', 'كيلوواط ساعة', 'فولت',
        'وحدة مساحة', 'وحدات مساحة', 'وحدة مربعة', 'وحدات مربعة', 'وحدة طول', 'وحدات طول', 'وحدة', 'وحدات', 'مرة', 'مرات']
        .sort((a, b) => b.length - a.length).map(u => u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    // a unit, with ² ³ and a second unit after a slash (غ/سم³، م/ث²، نيوتن/م), never the start of a longer word («مرّة» ≠ م)
    const UNIT = '(?:' + UNIT_W + ')[²³]?(?:/(?:' + UNIT_W + ')[²³]?)?(?![\\u0620-\\u065F\\u066E-\\u06D3\\u06D5-\\u06FF\\u0750-\\u077F²³/])';
    const UNIT_AFTER = new RegExp('^[ \\u00a0](' + UNIT + ')');
    // a calculation as plain text with the unit after it (isolate): CALC and a unit after a space or a no-break space
    const CALC_U = new RegExp(CALC.source + '(?:([ \\u00a0]?)(' + UNIT + '))?', 'g');
    const TEX_REL = /=|<|>|≈|≤|≥|\\approx(?![A-Za-z])|\\[lg]eq?(?![A-Za-z])|\\neq?(?![A-Za-z])/;
    const TEX_END = /\d\}*(?:\s|\\[,;:!]|~)*$/;
    function units(s, line) {
        if (!/\$/.test(s) || !AR_LETTER.test(s)) return s;
        // the formulas paired from the left, as KaTeX pairs them; display formulas and the isolates already written stay
        const p = s.split(/(\$\$[\s\S]*?\$\$|\u2066[^\u2069]*\u2069|\$[^$]*\$)/);
        for (let i = 1; i < p.length; i += 2) {
            if (p[i][0] !== '$' || p[i][1] === '$') continue;
            const u = UNIT_AFTER.exec(p[i + 1]), tex = p[i].slice(1, -1);
            if (!u || !TEX_REL.test(tex) || !TEX_END.test(tex)) continue;
            // a widget line that starts with the formula keeps its right-to-left direction (unicode-bidi: plaintext skips
            // the isolate when it looks for the first strong letter)
            const rlm = line && lastStrong(lineText(p.slice(0, i).join(''))) === null ? '\u200f' : '';
            // a one-letter word written onto the formula («و$h = 5$ سم») would touch the unit now and read as one word
            // («وسم»): a no-break space between them
            if (/(?:^|[^\u0620-\u065F\u066E-\u06D3\u06D5-\u06FF\u0750-\u077F])[وفبلك]$/.test(p[i - 1])) p[i - 1] += '\u00a0';
            p[i] = rlm + '\u2066' + p[i] + '\u00a0' + u[1] + '\u2069';
            p[i + 1] = p[i + 1].slice(u[0].length);
        }
        return p.join('');
    }
    // the text of the current line before a place in a widget string: from the last tag of a new line on, without TeX
    function lineText(s) {
        const bits = s.split(/(<[^>]*>|\u0001\d+\u0002)/);
        let t = '';
        for (let i = bits.length - 1; i >= 0; i--) {
            if (i % 2) {
                const tag = bits[i][0] === '\u0001' ? (PARKED && PARKED[+bits[i].slice(1, -1)]) || '' : bits[i];
                if (BLOCK.test(tag)) break;
                continue;
            }
            t = bits[i] + t;
        }
        return t.replace(/\$[^$]*\$/g, ' ').replace(/\u2066[^\u2069]*\u2069/g, ' ').replace(/\u0003\d+\u0004/g, '\u0628');
    }
    // the strong direction of the text before node n in its block (TeX not rendered yet: $…$ is neutral, a formula)
    function before(n) {
        const blk = n.parentElement.closest('p, li, td, th, dd, dt, h1, h2, h3, h4, h5, h6, figcaption, caption, summary, label, text, div') || n.parentElement;
        const tw = document.createTreeWalker(blk, NodeFilter.SHOW_TEXT, { acceptNode: t =>
            t.parentElement && !t.parentElement.closest('.katex, script, style, bdi, [dir="ltr"], math') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
        let s = '';
        for (let t; (t = tw.nextNode()) && t !== n;) s += t.data;
        return lastStrong(s.replace(/\$[^$]*\$/g, ' ').replace(/\u2066[^\u2069]*\u2069/g, ' '));
    }
    if (typeof NodeFilter === 'undefined' || !document.createTreeWalker) { /* tools/buch-en/check.mjs reads the rules only */ }
    else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { isolateText(document.body); titleDots(); });
    else { isolateText(document.body); titleDots(); }
    // the title of the tab as well («الرياضيات GY 12 · الفصل 5.1 · …»: the dots beside the digits read as a zero)
    function titleDots() { const t = commas(document.title); if (t !== document.title) document.title = t; }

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
            Object.keys(d.word).forEach(k => { if (DEBUG && k in WORDS && WORDS[k] !== d.word[k]) say('[ar] ' + d.name + ' changes "' + k + '": ' + WORDS[k] + ' → ' + d.word[k]); });
            d.phrase.forEach(([de]) => { if (DEBUG && MAP.has(de) && MAP.get(de) !== new Map(d.phrase).get(de)) say('[ar] ' + d.name + ' changes "' + de + '"'); });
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
        // (a whole label skips the rules; its unit still goes beside its result, see units)
        const w = word(s); if (w != null) return MODE === 'h' ? units(w, true) : w;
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
        PARKED = tags;
        try { s = run(pieces(s), POST); } finally { PARKED = null; }
        s = s.replace(/\u0001(\d+)\u0002/g, (m, i) => tags[+i]).replace(/\u0003(\d+)\u0004/g, (m, i) => MODE === 'h' ? units(done[+i], true) : done[+i]);
        // whole labels: the text between two tags, and the words in title, aria-label, placeholder, alt
        return s.split(SPLIT).map(part => {
            if (part[0] === '<') return part.replace(ATTR, (all, a, v, b) => a + plain(v) + b);
            const w = word(part); return w != null ? (MODE === 'h' ? units(w, true) : w) : THOU.test(part) ? thou(part) : part;
        }).join('');
    }

    // Arabic as Dari and Ukrainian: one number with German thousands dots ("5.000", "10.000,00 €", "2.400 %") → no-break spaces;
    // for a whole string (tr) and for the text between two tags (html: the cells of a table)
    const THOU = /^\s*[-−]?\d{1,3}(?:\.\d{3})+(?:,\d+)?\s*(?:€|%)?\s*$/;
    const thou = s => s.length < 40 ? s.replace(/\.(?=\d{3}(?!\d))/g, '\u00a0') : s;
    // remembered: a widget draws the same labels again and again
    // (one map per kind: 'h' HTML, 'p' plain text, 'hs' / 's' the same written into an SVG <text>, 'c' a canvas label)
    const memo = { p: new Map(), h: new Map(), hs: new Map(), s: new Map(), c: new Map() };
    function tr(s, kind) {
        // a bare number with German thousands dots, as the money sliders write it with toLocaleString('de-DE')
        // ("5.000", "10.000 €", "2.400,50 €"), gets a no-break space U+00A0 (5 000; bidi class CS, so the groups keep their
        // order in a right-to-left line - a plain space would swap them; U+202F is too thin in Vazirmatn) - only a whole short string
        // of one number with at most € or %, so an SVG path or a decimal point is never touched
        if (typeof s === 'string' && THOU.test(s)) { s = thou(s); if (!/€/.test(s)) return s; }   // Arabic: € goes on to the rules
        // one difference to js/buch-en.js: a backslash counts too, so a bare interval "$[1;\,2]$" gets its semicolon
        if (typeof s !== 'string' || !s || !/[A-Za-zÄÖÜäöüß{\\·%€\u202f\u0600-\u06FF]/.test(s)) return s;   // Arabic: its own sentences too (isolates)
        if (dirty) compile();
        // a very long string (OS 5 1.3: the picture of 12 by 12 tiles is longer than 20 000 characters): only the labels
        // in its tags - title, aria-label, placeholder, alt - go through the words, the full pass would cost too much
        if (s.length > 20000) return kind === 'h' || kind === 'hs' ? s.replace(/<[A-Za-z][^>]*>/g, t => t.replace(ATTR, (all, a, v, b) => a + plain(v) + b)) : s;
        const m = memo[kind];
        let r = m.get(s);
        if (r === undefined) {
            MODE = kind === 'hs' || kind === 's' ? 's' : kind === 'c' ? 'c' : 'h';
            try { r = kind === 'h' || kind === 'hs' ? html(s) : plain(s); } finally { MODE = 'h'; }
            if (m.size > 5000) m.clear();
            m.set(s, r);
            if (DEBUG && /[äöüÄÖÜß]|\b(der|die|das|und|nicht|ist|mit|von|für|auf|eine?)\b/.test(r.replace(/<[^>]*>/g, ' ').replace(/\$[^$]*\$/g, ' '))) {
                say('[ar] still German: ' + r.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').slice(0, 160));
            }
        }
        return r;
    }
    const DEBUG = new URLSearchParams(location.search).has('debug');
    function say(msg) {
        try { if (window.Buch && Buch.dbg) Buch.dbg(msg); } catch (_) { }
        console.debug('[buch-ar] ' + msg);
    }
    // tools/buch-en/check.mjs --lang ar reads the registered files through dicts
    window.BuchAR = { tr: s => tr(s, 'h'), plain: s => tr(s, 'p'), add, dicts: DICTS };

    // ---------- where the widgets write ----------
    // the text of an SVG <text> (or <tspan>) gets no isolates (see isolate)
    const SVGT = typeof SVGTextContentElement !== 'undefined' ? SVGTextContentElement : null;
    const inSvgText = el => !!SVGT && (el instanceof SVGT || (el instanceof Element && el.parentNode instanceof SVGT));
    function hookSetter(proto, prop, kind) {
        const d = Object.getOwnPropertyDescriptor(proto, prop);
        if (!d || !d.set) return;
        Object.defineProperty(proto, prop, Object.assign({}, d, { set(v) { d.set.call(this, tr(v, inSvgText(this) ? (kind === 'h' ? 'hs' : 's') : kind)); } }));
    }
    hookSetter(Element.prototype, 'innerHTML', 'h');
    hookSetter(Node.prototype, 'textContent', 'p');
    hookSetter(HTMLElement.prototype, 'innerText', 'p');
    hookSetter(HTMLElement.prototype, 'title', 'p');
    hookSetter(HTMLInputElement.prototype, 'placeholder', 'p');
    hookSetter(HTMLTextAreaElement.prototype, 'placeholder', 'p');
    const insertHTML = Element.prototype.insertAdjacentHTML;
    Element.prototype.insertAdjacentHTML = function (pos, s) { return insertHTML.call(this, pos, tr(s, inSvgText(this) && /^(?:afterbegin|beforeend)$/i.test(pos) ? 'hs' : 'h')); };
    const setAttr = Element.prototype.setAttribute;
    const TEXT_ATTR = { title: 1, 'aria-label': 1, placeholder: 1, alt: 1 };
    Element.prototype.setAttribute = function (name, v) { return setAttr.call(this, name, TEXT_ATTR[name] ? tr(String(v), 'p') : v); };

    // what a pupil types into a widget's own field: an Arabic keyboard writes ٠–٩ (a Persian one ۰–۹) and the decimal mark ٫;
    // the widgets read input.value with parseFloat, so they get 0-9 and a comma (Buch.parseAnswer does the same for the
    // self-checks). The field itself keeps what was typed; js/buch-ar.css shows 0-9 as Arabic-Indic digits anyway.
    const DIG = /[\u06F0-\u06F9\u0660-\u0669\u066B\u066C]/;
    const latin = v => v.replace(/[\u06F0-\u06F9]/g, d => d.charCodeAt(0) - 0x06F0).replace(/[\u0660-\u0669]/g, d => d.charCodeAt(0) - 0x0660)
        .replace(/\u066B/g, ',').replace(/\u066C/g, '');
    const val = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    if (val && val.get) {
        Object.defineProperty(HTMLInputElement.prototype, 'value', Object.assign({}, val, {
            get() { const v = val.get.call(this); return typeof v === 'string' && DIG.test(v) ? latin(v) : v; }
        }));
    }

    // ---------- the Arabic-Indic digits stay the last word (as prs-e, 26.12.2026) ----------
    // js/buch-ar.css mixes Vazirmatn into Raleway, Orbitron, Outfit, 'Lab Ziffern' and KaTeX_Main and wins the digits
    // only as the last sheet that defines those families. A sheet added later that @imports fonts/raleway.css again
    // (js/solita-frage.css, which js/buch-solita.js adds to the head after the page) put Raleway's own faces after ours,
    // and every Raleway digit (SVG labels font-family="Raleway, …", the start page's credits, the foreword) was 0-9 again.
    // Faces added with document.fonts.add() rank after every face of a style sheet (CSS Font Loading 3: the CSS-connected
    // faces first, then the others; Blink and Gecko keep it so), so the faces of js/buch-ar.css are added once more that
    // way, and re-added after every sheet that loads later (WebKit appends new CSS faces at the end). They are loaded at
    // once: the same five files the page needs anyway, and a canvas finds them ready.
    // tools/buch-en/check.mjs runs this file without a DOM: no FontFace there.
    const FONTS = typeof FontFace !== 'undefined' && document.fonts && document.fonts.add && document.styleSheets ? document.fonts : null;
    const FACES = [];
    if (FONTS) {
        const sheet = [...document.styleSheets].find(s => /\/js\/buch-ar\.css(?:[?#]|$)/.test(s.href || ''));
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

    // ---------- digits in a face without the Arabic-Indic ones (as prs-e) ----------
    // A system face (SVG labels and lab icons in "Cambria Math", Georgia, "Courier New", Arial, system-ui …) cannot get
    // the Vazirmatn digits through the style sheet, so 'Arabic Ziffern' (only 0-9, js/buch-ar.css) goes in front of such an
    // element's own font list: its letters, signs and look stay as they were, its digits become ٠–٩. Once for the page and
    // for everything a widget writes later. Not in code, typed text or KaTeX (whose own faces have them, js/buch-ar.css).
    const OURS = /^["']?(?:Raleway|Orbitron|Outfit|Lab Ziffern|Arabic Ziffern|KaTeX_\w+)["']?$/i;
    const NOFIX = 'script, style, pre, code, kbd, samp, textarea, .katex, title, desc, metadata';
    const SEEN = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
    const DIGITS = /[\d\u00b2\u00b3\u00b9\u2080-\u2089]/;        // 0-9, ¹ ² ³ and the subscripts ₀-₉ (the faces of js/buch-ar.css)
    function digitFonts(nodes) {
        const els = new Set();
        nodes.forEach(n => {
            if (n.nodeType === 3) { if (DIGITS.test(n.data) && n.parentElement) els.add(n.parentElement); return; }
            if (n.nodeType !== 1 || !DIGITS.test(n.textContent)) return;
            const tw = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
            for (let t; (t = tw.nextNode());) if (DIGITS.test(t.data) && t.parentElement) els.add(t.parentElement);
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
        todo.forEach(([el, ff]) => el.style.setProperty('font-family', '"Arabic Ziffern", ' + ff));
    }

    // ---------- short inline formulas in one piece (as prs-e) ----------
    // KaTeX may break an inline formula after "=", "+" or "≤"; in a right-to-left line the rest then starts the next line
    // on the right and the formula reads in the wrong order (a phone, 390 px). A short one (15 signs or fewer, about
    // 150 px) stays in one piece (js/buch-ar.css .b-ar-short) - in the running text only, not in a table, a widget or
    // a display formula, where the box may be narrower than the formula.
    function shortFormulas(nodes) {
        nodes.forEach(n => {
            if (n.nodeType !== 1) return;
            (n.matches('.katex') ? [n] : n.querySelectorAll('.katex')).forEach(k => {
                if (k.closest('.katex-display')) return;
                const t = (k.querySelector('.katex-html') || k).textContent.replace(/[\s\u200b]/g, '');
                const short = [...t].length <= 15;
                if (short) unitBox(k);
                if (short && !k.closest('[data-widget], table')) k.classList.add('b-ar-short');
            });
        });
    }
    // WebKit (Safari) breaks a line between a formula and the no-break space after it (an atomic inline before U+00A0;
    // Chromium and Firefox keep them together), so «h = ١٠ سم» of units() stood on two lines at 390 px: a short formula
    // and its unit get one box that never breaks (js/buch-ar.css .b-ar-unit) - KaTeX's own span around the formula and
    // the text "\u00a0سم" after it; the isolate marks stay outside. A long formula keeps its breaks.
    const UNIT_NB = new RegExp('^\\u00a0(?:' + UNIT + ')(?=\\u2069)');
    function unitBox(k) {
        const host = k.parentElement && k.parentElement.localName === 'span' && !k.parentElement.className && k.parentElement.childNodes.length === 1 ? k.parentElement : k;
        const box = host.parentElement;
        if (!box || box.classList.contains('b-ar-unit')) return;
        const t = host.nextSibling, m = t && t.nodeType === 3 ? UNIT_NB.exec(t.data) : null;
        if (!m) return;
        t.splitText(m[0].length);
        const b = document.createElement('span');
        b.className = 'b-ar-unit';
        box.insertBefore(b, host); b.appendChild(host); b.appendChild(t);
    }
    // ---------- a field with a Latin placeholder runs left to right (ar-engine2, 01.01.2027) ----------
    // "x =", "f(−3) =", "P =", "σ =" in a right-to-left field read «= x», «= f(−٣)»: the sign jumps to the other side. A
    // field whose placeholder starts with a Latin or Greek letter or a digit gets js/buch-ar.css .b-ar-ltr (left to
    // right), an Arabic one («عدد», «سم²», «مثلًا 3/10») stays right to left. Again when a widget changes the placeholder.
    const LTR_PH = /^[\s\u00a0]*[(−-]?[\s\u00a0]*[A-Za-z\u00C0-\u024F\u0370-\u03FF\d]/;
    const FIELDS = 'input:not([type]), input[type="text"], input[type="number"], input[type="search"], textarea';
    function fieldDir(nodes) {
        nodes.forEach(n => {
            if (n.nodeType !== 1) return;
            (n.matches(FIELDS) ? [n] : n.querySelectorAll(FIELDS)).forEach(f => {
                const on = LTR_PH.test(f.getAttribute('placeholder') || '');
                if (on !== f.classList.contains('b-ar-ltr')) f.classList.toggle('b-ar-ltr', on);
            });
        });
    }
    // ---------- formulas in a widget sentence in one piece, the sentence scrolls (ar-engine2, 01.01.2027) ----------
    // At 390 px a long formula in a widget sentence («الكمية المتراكمة بعد $t = 4$: $20 + \int_0^4 r(s)\,ds \approx 33,33$
    // لتر») broke after "+" and stood in pieces in the right-to-left line. js/buch-ar.css keeps every inline formula of a
    // widget sentence in one piece (.b-ar-nowrap: <p>, <li>, the output boxes - not in a table cell or a button); a
    // formula wider than its sentence then starts a line of its own, and a sentence that is still too wide (one formula
    // wider than the phone) scrolls sideways (.b-ar-scroll, only that sentence, only while it is too wide) - from the
    // right when the sentence has Arabic words, so its overflow on the left can be reached. Nothing is cut off, the page
    // keeps its width.
    const WBLOCK = 'p, li, dd, dt, output, figcaption, .b-out, .b-help';
    function nowrap(nodes) {
        const blocks = new Set();
        nodes.forEach(n => {
            if (n.nodeType !== 1) return;
            (n.matches('.katex') ? [n] : n.querySelectorAll('.katex')).forEach(k => {
                if (!k.closest('[data-widget]') || k.closest('.katex-display, td, th, button, svg, [dir="ltr"]')) return;
                const blk = k.parentElement && k.parentElement.closest(WBLOCK);
                if (!blk || !blk.closest('[data-widget]')) return;
                k.classList.add('b-ar-nowrap'); blocks.add(blk);
            });
        });
        if (blocks.size) wide(blocks);
    }
    // the text of a block without its formulas: with Arabic letters it scrolls from the right (its Arabic stays in view),
    // a line that is only a formula from the left (its start in view)
    const bare = el => { let s = ''; const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: t => t.parentElement.closest('.katex') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }); for (let t; (t = tw.nextNode());) s += t.data; return s; };
    function wide(blocks) {
        // all reads first, then all writes
        const todo = [], ks = [];
        blocks.forEach(blk => {
            if (!blk.isConnected) return;
            const r = blk.getBoundingClientRect(), cw = blk.clientWidth;
            if (!r.width) return;
            let over = false;
            blk.querySelectorAll('.katex.b-ar-nowrap').forEach(k => {
                // a formula wider than the whole sentence box scrolls by itself, from its start (.b-ar-kscroll); it stands
                // on a line of its own anyway
                const on = k.classList.contains('b-ar-kscroll'), w = on ? k.scrollWidth : k.getBoundingClientRect().width;
                if ((w > cw + 1) !== on) ks.push([k, !on]);
                if (on || w > cw + 1) return;
                const q = k.getBoundingClientRect();
                if (q.left < r.left - 1 || q.right > r.right + 1) over = true;
            });
            if (over !== blk.classList.contains('b-ar-scroll')) todo.push([blk, over, over && AR_LETTER.test(bare(blk))]);
        });
        ks.forEach(([k, on]) => k.classList.toggle('b-ar-kscroll', on));
        todo.forEach(([blk, over, rtl]) => { blk.classList.toggle('b-ar-scroll', over); blk.classList.toggle('b-ar-scroll-rtl', rtl); });
    }
    let wideT = 0;
    const wideAll = () => { clearTimeout(wideT); wideT = setTimeout(() => nowrap([document.body]), 120); };
    if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('resize', wideAll);
    if (FONTS && FONTS.addEventListener) FONTS.addEventListener('loadingdone', wideAll);
    if (SEEN && typeof MutationObserver !== 'undefined' && document.body) {
        new MutationObserver(recs => {
            const nodes = [];
            recs.forEach(r => { if (r.type === 'characterData' || r.type === 'attributes') nodes.push(r.target); else r.addedNodes.forEach(n => nodes.push(n)); });
            digitFonts(nodes);
            shortFormulas(nodes);
            fieldDir(nodes);
            nowrap(nodes);
        }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder'] });
        const all = () => { digitFonts([document.body]); shortFormulas([document.body]); fieldDir([document.body]); nowrap([document.body]); };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all);
        else all();
    }

    // canvas: labels drawn by the widgets; numbers keep their decimal comma (unlike the English editions)
    const canvas = s => typeof s === 'string' ? tr(s, 'c') : s;
    // A canvas keeps what it drew: a label drawn before its Vazirmatn face had loaded stays in the fallback face, with
    // Latin digits (B.Plot's axis numbers, now and then on a first visit). So the first time a font draws digits or Arabic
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
