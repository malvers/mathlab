# نشانه‌گذاری · the notation of the Dari editions

Package PRS0 (25.12.2026). The Dari editions are for girls and boys who read Dari (Afghan Persian) – a symbol first of all
for the girls of Afghanistan, who may attend school only up to grade 6. They must read like an Afghan school book (the
Ministry of Education's books of grades 4–6, 1395–1398 hš), **not** like an Iranian one, while the mathematics, the
tasks and the answers stay exactly those of the German book. Evidence and sources: `estelahat.md` (sections 0, 1, 5).
The rules marked **engine** are done by `js/buch-prs.js`, `js/buch-prs.css` or `js/buch.js`; the rest you write.
`js/buch-prs.js` only sees what the **widgets** write: the chapter text and its TeX are yours (write `P(2;\ 5)` there).

## 1 Language and direction

- Afghan Dari, modern spelling: ی and ک (never ي ك), the ezafe after ه as **ۀ / هٔ** (نسخهٔ دری), the zero-width non-joiner
  U+200C where Persian writes half-spaces (می‌شود، مثال‌ها، سانتی‌متر). Afghan words where they differ from Iran:
  صنف (not کلاس/پایه), مکتب (not مدرسه), شاگرد (not دانش‌آموز), فیصد (not درصد), جواب (not پاسخ), کتابچه (not دفتر),
  رهنمایی (hint), «دریابید / دریافت کنید» (find), «معلوم کنید», «پوره» (exactly). The glossary is `estelahat.md`.
- The pupils are addressed in the **plural**, as every Afghan school book does: حل کنید، بنویسید، دریابید، رسم کنید،
  پر کنید، مقایسه کنید، معلوم کنید، محاسبه کنید (also «نمایید»). «بیابید» does not occur in Afghan books – do not use it.
  The foreword greets «شاگردان عزیز!»; teachers are «معلمان محترم».
- Punctuation: the Persian comma «،», semicolon «؛» and question mark «؟»; quotes «…». A full stop is a normal «.».
- **Direction (engine):** the page is `dir="rtl"`; formulas, widgets and the digit tables run left to right by themselves.
  In the text you write nothing for the direction. Latin words inside a Dari line (Oberschule, Solita, PDF) are fine.
  A calculation written as plain text in a Dari sentence (4700 + 1300 = 6000, 7 × 8 = ?) is put into a left-to-right isolate
  by `js/buch-prs.js` (chapter text and widget text alike) – write it plainly. Only if a mixed line still comes out wrong:
  `<bdi>…</bdi>` or `dir="ltr"` on that one element (wrap.py ignores both). A table with the class `os5-sw` that is **no**
  place-value table (angle types, percent) gets `dir="rtl"` – the digit tables run left to right by themselves.
- Arrows: "back" is **→** and "next/forward" is **←** in a right-to-left book (Start: «از فصل 1.1 شروع کنید ←»).
- "Doc Alvers Mathe-Labor" is never translated. Solita stays Solita. School names stay German and are explained once on
  the start page (Oberschule, Gymnasium, Abitur …). Labs and weekly quizzes stay German: say so once on the start page
  and in every "Mehr üben online" heading («تمرین بیشتر آنلاین (به زبان آلمانی)»).

## 2 Numbers

| What | German book | Dari edition (source) |
|---|---|---|
| digits | 0–9 | **write 0–9** – the font draws them as Persian digits ۰–۹ (**engine**, `js/buch-prs.css`); never type ۰–۹ or ٠–٩ (check.mjs refuses them) |
| decimal | `0{,}5`, 1,5 | the same: `0{,}5`, 1,5 – the Afghan books print a comma-shaped decimal mark («۰,۲۵»), the comma is exactly that |
| thousands | 10.000 / `10\,000` | 10 000 with **U+00A0** (no-break space, `&nbsp;`; bidi class CS – a normal space swaps the groups in a right-to-left line, and U+202F is almost invisible in Vazirmatn), `10\,000` in TeX; four digits without one: 2500 |
| percent | 30 %, `30\,\%` | **30٪** in the text (U+066A, no space – with a space the sign jumps to the wrong side), `30\,\%` in TeX; the word is فیصد |
| list of numbers | 2; 3 | «2، 3 و 4» in the text (Persian comma); in TeX `2;\ 3` |
| money | 2 €, 1,50 € | 2 یورو, 1,50 یورو (never convert to افغانی; the Afghan books' own currency examples are افغانی) |
| units | cm, m², kg, l, h, min | **spelled out, Afghan spelling**: ملی‌متر، سانتی‌متر، دسی‌متر، متر، کیلومتر، سانتی‌متر مربع، متر مربع، هکتار، ملی‌لیتر، لیتر، گرام، کیلوگرام، تن، ساعت، دقیقه، ثانیه، کیلومتر فی ساعت، درجهٔ سانتی‌گراد. Never the Iranian «میلی‌متر», «گرم», «درصد». No Latin cm/kg in grades 5–6 |
| units in TeX | `5\,\text{cm}` | `5\,\text{سانتی‌متر}` (Dari only inside `\text{…}`), or take the unit out of the formula: `$5$ سانتی‌متر` |
| time, date | 14:30, 20.12.2026 | 14:30; dates as «20 دسمبر 2026» (Gregorian months as in Afghanistan: جنوری، فبروری، مارچ، اپریل، می، جون، جولای، اگست، سپتمبر، اکتوبر، نومبر، دسمبر) |

`data-ans`, `data-tol` keep their values exactly (0,5 and 0.5 are read alike, 12 000 with a space too); `Buch.parseAnswer`
also reads ۰–۹, ٫ and ٪ when a pupil types them on a Dari keyboard, and a Dari unit after the number (**engine**).
Placeholders (`data-ph`): "z. B. 3/4" → «مثلاً 3/4», "Zahl" → «عدد».

## 3 Notation

| What | German book | Dari edition |
|---|---|---|
| multiplication | `\cdot`, 3 · 4 | **×** – `\cdot` is drawn as × by a KaTeX macro (**engine**); in the text write ×; widget labels "3 · 4" get × (**engine**) |
| division | `:`, 84 : 4 | **÷** for a division in the text and in TeX (`84 \div 4`); a ratio or a scale stays `1 : 100` |
| fraction | `\frac{3}{4}`, 3/4 | the same (stacked, صورت over مخرج); mixed numbers `2\tfrac{1}{3}` |
| formulas | | left to right (2 + 3 = 5) with Persian digits (**engine**); never reverse a formula for the right-to-left page |
| point | `P(2 \mid 5)` | `P(2;\ 5)` in the chapter text (write it); in the widgets the engine turns `\mid` and " | " inside round brackets into a semicolon; the Afghan grade 8 book writes A(5 , 5), which would collide with the decimal comma |
| letters | A, B, x, □ | the Latin letters of the German book stay (the widgets draw them): points A, B, C, unknown x or □. Afghan grades 5–6 label points الف، ب، ج and write unknowns as ☐ / ؟ – where the German book uses □, keep □ |
| task parts | a) b) c) | a) b) c) as the German book and js/buch.js number them (the Afghan الف) ب) ج) is a later engine wish) |
| angle, degree | ∠ABC, 30° | the same (30° shows as ۳۰°) |
| written calculation | German layout | the German layout of the widgets and tables (left to right); the Afghan long-division layout (dividend | divisor, quotient under the divisor) is named once in the text where the German book introduces written division |

Names of mathematicians in Dari: فیثاغورث، اقلیدس، ارشمیدس، اراتوستن، فیبوناچی، گاوس، خوارزمی (al-Khwarizmi – the
Afghan books are proud of him and of البیرونی; name them where the German book names the history of numbers). People in
tasks get Afghan names (مریم، زهرا، فاطمه، پروانه، نرگس، احمد، علی، فرید، یوسف، سمیرا …), more girls than boys is fine;
German places with real data stay (درسدن، لایپزیگ، کمنیتس، زاکسن، رود الب).
