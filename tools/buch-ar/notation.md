# الترميز · the notation of the Arabic editions

Package AR0 (31.12.2026). The Arabic editions are for girls and boys who read Arabic – above all the many children from
Syria, Iraq and the other Arab countries who now sit in German classrooms. They must read like a school book of the
**Mashreq** (Syria, Iraq, Jordan, Lebanon, Palestine, Egypt, the Gulf) in **Modern Standard Arabic**, while the
mathematics, the tasks and the answers stay exactly those of the German book. The terms: `mustalahat.md`.
The rules marked **engine** are done by `js/buch-ar.js`, `js/buch-ar.css` or `js/buch.js`; the rest you write.
`js/buch-ar.js` only sees what the **widgets** write: the chapter text and its TeX are yours (write `P(2;\ 5)` there).

## 1 Language and direction

- Modern Standard Arabic (الفصحى), plain and friendly, as in a good grade-5 book – short sentences, no rare words.
  Hamza and tāʾ marbūṭa correct (أ إ آ ؤ ئ ة), Arabic yāʾ **ي** and kāf **ك** (never the Persian ی ک), alif maqṣūra ى only
  where it belongs (على، إلى، مستوى). Tashkīl only where a word would be misread (مُعامِل، يُساوي is not needed).
- The pupil is addressed in the **singular masculine** imperative, as Arabic school books do: احسب، أوجد، اكتب، ارسم،
  قارن، أكمل، بيّن، علّل، استنتج، تحقّق، اختر. Group work (the German "ihr": Erkundungen, Projekte) in the plural:
  اعملوا، ناقشوا، قارنوا. The foreword greets «عزيزتي الطالبة، عزيزي الطالب»; teachers are «المعلّمات والمعلّمون».
- Punctuation: the Arabic comma «،», semicolon «؛» and question mark «؟»; quotes «…». A full stop is a normal «.».
- **Direction (engine):** the page is `dir="rtl"`; formulas, widgets and the digit tables run left to right by themselves.
  In the text you write nothing for the direction. Latin words inside an Arabic line (Oberschule, Solita, PDF) are fine.
  A calculation written as plain text in an Arabic sentence (4700 + 1300 = 6000, 7 × 8 = ?) is put into a left-to-right
  isolate by `js/buch-ar.js` (chapter text and widget text alike) – write it plainly. A signed number in the running text
  stays TeX (`$-5$`); a raw «−5» (a widget's «الأصفار: −2، 1», one left in a chapter) is made a left-to-right unit by the
  engine as well, so the minus stands on its left (−٥, never ٥−) – **engine**. Only if a mixed line still comes out
  wrong: `<bdi>…</bdi>` or `dir="ltr"` on that one element (wrap.py ignores both). A table with the class `os5-sw` that is
  **no** place-value table (angle types, percent) gets `dir="rtl"` – the digit tables run left to right by themselves.
- Arrows: "back" is **→** and "next/forward" is **←** in a right-to-left book (Start: «ابدأ بالفصل 1.1 ←»).
- "Doc Alvers Mathe-Labor" is never translated. Solita stays Solita (a woman: «تساعدك Solita»). School names stay German
  and are explained once on the start page (Oberschule, Gymnasium, Abitur …). Labs and weekly quizzes stay German: say so
  once on the start page and in every "Mehr üben online" heading («تمارين إضافية على الإنترنت (باللغة الألمانية)»).
- Names of people stay as in the German book, written in Arabic letters where a child would read them aloud (Lina → لينا,
  Ben → بن, Emma → إيما, Paul → باول, Mia → ميا); places in Germany in Arabic letters with the usual spelling (دريسدن،
  لايبزيغ، ساكسونيا، برلين); German food and things that have no Arabic word are explained, not replaced.

## 2 Numbers

| What | German book | Arabic edition (source) |
|---|---|---|
| digits | 0–9 | **write 0–9** – the font draws them as Arabic-Indic digits ٠١٢٣٤٥٦٧٨٩ (**engine**, `js/buch-ar.css`, the cut "Vazirmatn AD NL"); never type ٠–٩ or ۰–۹ (check.mjs refuses them) |
| decimal | `0{,}5`, 1,5 | the same: `0{,}5`, 1,5 – the comma is the decimal mark of the Mashreq books («٢,٥»); a pupil may type ٫ too (**engine**) |
| thousands | 10.000 / `10\,000` | 10 000 with **U+00A0** (no-break space, `&nbsp;`; bidi class CS – a normal space swaps the groups in a right-to-left line), `10\,000` in TeX; four digits without one: 2500 |
| percent | 30 %, `30\,\%` | **30٪** in the text (U+066A, no space – with a space the sign jumps to the wrong side), `30\,\%` in TeX; the word is «بالمئة» / «النسبة المئوية» |
| list of numbers | 2; 3 | «2، 3 و4» in the text (Arabic comma, «و» joined to the next word: و4، وب), in TeX `2;\ 3` |
| money | 2 €, 1,50 € | 2 يورو, 1,50 يورو (never convert to another currency) |
| units | cm, m², kg, l, h, min | **Arabic abbreviations of the Mashreq books**: مم، سم، دسم، م، كم، سم²، م²، م³، هكتار، مل، ل، غ، كغ، طن، ثانية/ث، دقيقة/د، ساعة/سا، كم/سا، °س (درجة مئوية). The font draws ² ³ as small Arabic-Indic digits (**engine**). In running text a unit after a number: «5 سم» |
| units in TeX | `5\,\text{cm}` | `5\,\text{سم}` (Arabic only inside `\text{…}`) – or take the unit out of the formula: `$5$ سم`. When `\text{…}` with Arabic and more digits after it turns a formula round, write the equation of units as a sentence |
| time, date | 14:30, 20.12.2026 | 14:30; dates as «20 ديسمبر 2026» (months: يناير، فبراير، مارس، أبريل، مايو، يونيو، يوليو، أغسطس، سبتمبر، أكتوبر، نوفمبر، ديسمبر) |

`data-ans`, `data-tol` keep their values exactly (0,5 and 0.5 are read alike, 12 000 with a space too); `Buch.parseAnswer`
also reads ٠–٩, ٫ ٬ and ٪ when a pupil types them on an Arabic keyboard, and an Arabic unit after the number (**engine**).
Placeholders (`data-ph`): "z. B. 3/4" → «مثلًا 3/4», "Zahl" → «عدد».

## 3 Notation

| What | German book | Arabic edition |
|---|---|---|
| multiplication | `\cdot`, 3 · 4 | **×** next to a number: `\cdot` beside a digit is drawn as × (**engine**, KaTeX preProcess in js/buch.js – a dot between Arabic-Indic digits reads like their zero ٠); in the text write ×; widget labels "3 · 4 = 12" get × (**engine**). A product of letters or vectors keeps its dot (`a \cdot b`, $\vec a \cdot \vec b$); a dot that only separates two parts of a widget line becomes «، » (**engine**, README Decisions) |
| division | `:`, 84 : 4 | **÷** for a division in the text and in TeX (`84 \div 4`); a ratio or a scale stays `1 : 100` |
| fraction | `\frac{3}{4}`, 3/4 | the same (stacked: البسط over المقام); mixed numbers `2\tfrac{1}{3}` |
| formulas | | **left to right** with Latin letters, exactly as in the German book (2 + 3 = 5, $f(x) = 2x + 1$), with Arabic-Indic digits (**engine**). The Mashreq books write some formulas right to left with Arabic letters (س، ص) – these editions do not: the pupils use them beside the German book and the German lessons, and every widget draws Latin letters. Never reverse a formula for the right-to-left page |
| point | `P(2 \mid 5)` | `P(2;\ 5)` in the chapter text (write it); in the widgets the engine turns `\mid` and " | " inside round brackets into a semicolon (as the Dari editions; a comma would collide with the decimal comma) |
| letters | A, B, x, □ | the Latin letters of the German book stay (the widgets draw them): points A, B, C, unknown x or □ |
| task parts | a) b) c) | **أ) ب) ج) د) هـ) و) ز) ح)** in the chapter text, in the order of the Arabic books (أبجد). The training book's numbered parts (data-abc) count 3أ، 3ب … by themselves (**engine**). In a solution: «أ) 99 و101» |
| angle, degree | ∠ABC, 30° | the same (30° shows as ٣٠°) |
| index | `x_0`, `H_0`, `a_{10}` | the same TeX; the index digits are Arabic-Indic too, and the **zero of an index** (and of an exponent, a sum's limits, a small fraction, `<sub>`) is drawn as a larger ٠ – the ٠ of the text would be a dot there («x.») (**engine**, font feature `ss20`, README Decisions) |
| written calculation | German layout | the German layout of the widgets and tables (left to right); where the German book introduces written division, name once that the Arab books set it differently (the divisor beside the dividend) |

Names of mathematicians in Arabic: فيثاغورس، إقليدس، أرخميدس، إراتوستينس، فيبوناتشي، غاوس، الخوارزمي (al-Khwarizmi –
"Algorithmus" and "Algebra" come from him and from his book «الجبر والمقابلة»; say so with pride where the German book names
him), طاليس، ديكارت، باسكال، أويلر، نيوتن، لايبنتس، برنولي.
