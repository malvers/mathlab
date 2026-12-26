# اصطلاحات · the terms of the Dari editions

Package PRS0 (25.12.2026). The research behind `notation.md`: how the Afghan Ministry of Education's math books of grades
4–9 write numbers and formulas, and about 130 Afghan Dari terms for grades 5–6 with the Iranian variant, a confidence and
the source (printed page). Translators: use the Afghan word; where the confidence is low, choose and say so in your block.
At the end, one block per book (prs-1 mathe5, prs-2 mathegy5 …) with the terms you decided.

## 0. Sources and how they were read

The MoE website itself (moe.gov.af) **could not be reached** from here (TCP connection timeout, also via WebFetch). Darakht-e Danesh (darakhtdanesh.org) answered 403. The primary evidence therefore comes from a public **GitHub mirror of moe.gov.af files**. The PDFs are original MoE layouts (logo, imprint `curriculum@moe.gov.af`, minister's foreword).

| ID | What it is | URL |
|---|---|---|
| MIRROR | Repo "Downloaded educational content from moe.gov.af" (last updated 2021-09) | https://github.com/LiaBooks/Afghan-CurriculumBooks |
| TG4 | رهنمای معلم ریاضی صنف چهارم, MoE, print year ۱۳۹۵ hš (2016), UNICEF/Japan | https://raw.githubusercontent.com/LiaBooks/Afghan-CurriculumBooks/main/files/2021-03/%D8%B1%D9%87%D9%86%D9%85%D8%A7%DB%8C%20%D9%85%D8%B9%D9%84%D9%85%20%D8%B1%DB%8C%D8%A7%D8%B6%DB%8C%20%D8%B5%D9%86%D9%81%20%DB%B4.pdf |
| TG5 | رهنمای معلم ریاضی صنف پنجم, MoE, ۱۳۹۵ hš | https://raw.githubusercontent.com/LiaBooks/Afghan-CurriculumBooks/main/files/2021-03/%D8%B1%D9%87%D9%86%D9%85%D8%A7%DB%8C%20%D9%85%D8%B9%D9%84%D9%85%20%D8%B1%DB%8C%D8%A7%D8%B6%DB%8C%D8%8C%20%D8%B5%D9%86%D9%81%20%DB%B5_0.pdf |
| TG6 | رهنمای معلم ریاضی صنف ششم, MoE, ۱۳۹۵ hš. It **reproduces the student-book pages** as insets. | https://raw.githubusercontent.com/LiaBooks/Afghan-CurriculumBooks/main/files/2021-03/%D8%B1%D9%87%D9%86%D9%85%D8%A7%DB%8C%20%D9%85%D8%B9%D9%84%D9%85%20%D8%B1%DB%8C%D8%A7%D8%B6%DB%8C%20%D8%B5%D9%86%D9%81%20%DB%B6_0.pdf |
| TG7 | رهنمای معلم ریاضی صنف هفتم, MoE, 1396 hš | https://raw.githubusercontent.com/LiaBooks/Afghan-CurriculumBooks/main/files/2021-03/%D8%B1%D9%87%D9%86%D9%85%D8%A7%DB%8C%20%D9%85%D8%B9%D9%84%D9%85%20%D8%B5%D9%86%D9%81%20%D8%B1%DB%8C%D8%A7%D8%B6%DB%8C%20%D8%B5%D9%86%D9%81%20%DB%B7.pdf |
| PS5 / PS6 | Student books ریاضي پنځم / شپږم ټولګی, MoE, print year ۱۳۹۸ hš (2019). These are the **Pashto** editions of the same national series; the Dari student books for grades 5–6 are not in the mirror. | https://raw.githubusercontent.com/LiaBooks/Afghan-CurriculumBooks/main/files/2020-03/G5-Ps-Math.pdf · https://raw.githubusercontent.com/LiaBooks/Afghan-CurriculumBooks/main/files/2020-03/G6-Ps-Math.pdf |
| IS7 / IS8 / IS9 | **Dari** student math books for grades 7–9 of the Islamic-education track (مدارس), MoE, 1398 hš. The text layer is extractable, so terms were counted. | https://raw.githubusercontent.com/LiaBooks/Afghan-CurriculumBooks/main/files/2020-02/G7-IS-Dr-Math.pdf (likewise G8-IS-Dr-Math.pdf, G9-IS-Dr-Math.pdf) |
| MTEG | ACER, *Class 6 Student Questionnaire, prepared in 2013 for the Ministry of Education, Afghanistan, Dari version* (classroom and everyday vocabulary) | https://www.acer.org/files/MTEGAfg_Class6_StudentQ_Dari.pdf |
| CLDR | Unicode CLDR `fa_AF.xml`. Number symbols are `↑↑↑`, i.e. inherited from `fa`. | https://raw.githubusercontent.com/unicode-org/cldr/main/common/main/fa_AF.xml |
| INTL | Local test: Node v26.9.0, ICU 78.3, CLDR 48.0 (`Intl.NumberFormat('fa-AF')` etc.) | (local run) |
| WP-EAN | Wikipedia "Eastern Arabic numerals" | https://en.wikipedia.org/wiki/Eastern_Arabic_numerals |
| WP-DS | Wikipedia "Decimal separator" | https://en.wikipedia.org/wiki/Decimal_separator |
| FA-MOM | fa.wikipedia "ممیز فارسی" | https://fa.wikipedia.org/wiki/ممیز_فارسی |
| FA-EDU | fa.wikipedia "آموزش و پرورش در افغانستان" | https://fa.wikipedia.org/wiki/آموزش_و_پرورش_در_افغانستان |
| LAW | MoE, *Education Law* (2008, English translation, UNESCO) | https://media.unesco.org/sites/default/files/webform/r2e002/f6695278e9f53c05e88ea2fb1d54fa966566a4f3.pdf |
| NUFFIC | Nuffic, Afghanistan, primary and secondary education | https://nuffic.nl/en/education-systems/afghanistan/primary-and-secondary-education |
| FAWP | Persian Wikipedia article titles, checked via API, as evidence for the **Iranian** standard term (fa.wikipedia is Iran-dominated). Example: https://fa.wikipedia.org/wiki/عدد_اول | https://fa.wikipedia.org/w/api.php |

Method: PDF pages were rendered (pdftoppm) and read visually. Persian text in TG4–TG7, PS5 and PS6 cannot be extracted (CorelDRAW/InDesign fonts without a ToUnicode map), so the **code points of the punctuation could not be read**, only its glyph shapes. IS7–IS9 have an extractable text layer.

Page citations use the **printed page number** (Persian page footer), with the PDF page in brackets.

---

## 1. Digits and notation

### 1.1 Key finding: two eras or levels in the same MoE system

| | Grades 4–6 (TG4–TG6 1395, PS5/PS6 1398) | Grades 7–9 (TG7 1396, IS7–IS9 1398) |
|---|---|---|
| Digits in running text | **Persian/Eastern digits ۰–۹** (۴ ۵ ۶ in Persian forms), including page numbers, tables and vertical calculations | **Latin 0–9** in text and formulas. Only some page numbers are Persian, e.g. IS7 p.۳. |
| Digits in formulas | **Persian**, also in MathType formulas (TG6 p.74–75 [PDF 84–85], TG5 p.72 [PDF 83]) | Latin (TG7 p.37 [PDF 46]: `(2³)⁴ = 2^(3×4) = 2¹²`) |
| Decimal separator | **comma-shaped mark, "۰,۲۵"**, called «مميزه» / decimal sign «,» (PS6 p.66 [PDF 75]) | **full stop**: `0.63`, `1.25`, `3.5` (IS7 text lines near "جزء اعشاری"; IS9) |
| Variables / labels | Points use **Arabic-script letters**: «نقطهٔ الف»، «قطعه خط (الف ب)» (TG5 p.73–74 [PDF 84–85]); «قطعه خط (اب)، نقطهٔ (د)، (هـ)، (و)، (ج)» in abjad order (TG6 p.244 [PDF 254]). Unknowns are `؟` or an empty box ☐ (PS5 p.12–13; TG6 p.157). A Latin letter appears only in a teacher note: `n(n−3)/2` with `(n=۶)` (TG5 p.72 [PDF 83]). | **Latin**: `A = {e, f, g}`, `A(5 , 5)`, `AD = 6cm`, `ABDC`, multiple-choice parts "جزء a / b" (IS7 p.3, IS8 ch.8, TG7 p.37) |
| Units | **Spelled out in Dari**: «۲۸۲ سانتی متر»، «۹۳۲ کیلومتر»، «۱۵ افغانی، ۵ کیلوگرام، ۵۰ متر» (TG5 p.1 [PDF 12]); «۳۲۰۰ ملی متر … دیسی متر» (TG6 p.167–168); «۰,۱۶ کیلوگرام» (TG6 p.170) | **Latin abbreviations** in tasks: `4cm`, `125cm3`, `kg`, `25cm 2` (IS7, IS9), but «سانتی متر» in running prose (IS7) |

**Conclusion for a grade 5–6 edition:** follow the grades 4–6 column (Persian digits everywhere). The Latin-digit style is the MoE's secondary-school style; it is not "wrong" Afghan, just not how primary books look.

The Eastern-digit usage in Afghanistan in general is supported by WP-EAN: "Eastern Arabic numerals are predominantly used … notably Iran and Afghanistan". In the Persian variant, 4, 5 and 6 differ from the Arabic forms and use separate code points U+06F0–06F9.

### 1.2 Equations: direction
- In the **student books** (PS5 1398) all horizontal equations are typeset **left to right**: `۱۶ + ۴ = ۲۰`, `۲۰ − ۴ = ۱۶`, `۱۶۷۴۲۳ − ☐ = ۹۷۴۲۳`, `۳۲۷ + ۸۵ = ۴۱۲` (PS5 p.7, 9, 12 [PDF 14–19]). The MathType formulas in TG5 and TG6 are also LTR.
- IS7 p.62–63 states the rule explicitly: «عملیه های ضرب و تقسیم را از طرف **چپ به راست** انجام می دهیم … جمع و تفریق را از چپ به راست».
- The Word-produced **teacher guides** often show inline sums visually reversed, for example `۷۷۶۵ = ۱۲۳ + ۷۶۴۲` for 7642 + 123 = 7765 (TG5 p.1 [PDF 12]) and `۳۲ دیسی متر = ۱۰۰ ÷ ۳۲۰۰` (TG6 p.168). This is the Unicode bidi algorithm at work: Persian digits are class EN, and `=`, `×`, `÷` and the spaced minus are neutrals, which resolve to RTL inside an RTL paragraph. It is an artefact, not a convention. TG4 p.32 [PDF 41] even shows space-separated digit groups in swapped order (`۷۰۴ ۴۳` for 43 704).
- **HTML consequence:** put every formula in an LTR isolate (`<bdi dir="ltr">`, or a `<span dir="ltr">` with `unicode-bidi: isolate`), with Persian digits inside. Otherwise browsers produce exactly the TG artefact.
- Vertical (written) arithmetic uses Persian digits, with the operator sign on the **left** of the lower number (`+۱۰۵۰۲۰۸`, `−۱۸`; PS5 p.9–10).
- **Written long division, Afghan layout** (differs from the German `47623 : 235 = 202 R 153`): the dividend is on the left, a vertical bar follows, and the divisor is on the right. The quotient goes **under the divisor**; the subtraction steps go under the dividend. Labels: مقسوم / مقسوم علیه / خارج قسمت, and the remainder is marked with an arrow (PS5 p.23–24 [PDF 30–31]).

### 1.3 Decimal separator
- Afghan primary print: a **comma-shaped** mark. Examples: `۱۴,۰۱ ، ۲,۰۰۰۲ ، ۵۰,۱ ، ۱۴۲,۱۸۹ ، ۰,۰۰۰۳۴`, answers `۰,۲۵ ، ۰,۸ ، ۰,۱۶۸ ، ۲۷,۰۳` (TG6 p.92 inset = student book p.36 [PDF 102]; PS6 p.68 [PDF 77]). PS6 p.66 names it: «… د اعشاري نښې يا مميزه «,» څخه کار اخلي».
  - Items in a list are separated by the **Arabic comma «،»**, so the decimal comma and the list comma look different.
  - The TG answer pages also contain a few `.` and a Latin `%` (TG6 p.157). Practice is not fully consistent.
- The code point cannot be read from these PDFs (broken font maps). The glyph is consistent with U+066B ARABIC DECIMAL SEPARATOR, which in Arial and Times New Roman (the usual Word fonts) renders as a low comma (local render test). It is also consistent with a Latin comma.
- Iranian contrast: per FA-MOM the Persian «ممیز» is U+066B, shaped like a slanted «ر» without a curve, and is often replaced by «/». Iranian print therefore looks like `۲/۵`. WP-DS: U+066B should look like "a shortened, lowered, and possibly more slanted slash". WP-EAN: "The Arabic decimal separator ٫ (U+066B) or the comma , is used as the decimal mark".
- **Recommendation: U+066B `٫`**. It is semantic, it matches CLDR and `Intl`, and it renders comma-like in many fonts, which looks Afghan. Check the glyph in the web font you actually use. If that font draws a slash-like stroke (Iranian look), a Latin comma `,` (bidi class CS, so it stays inside the number) reproduces the Afghan print more faithfully. **Never use `/`.**

### 1.4 Thousands grouping
- Grades 4–6 books usually write numbers **without grouping**: `۹۹۹۹۹`, `۲۶۰۰۰ افغانی`, `۸۵۰۰۰`, `۷۶۵۴۳۲۱۳` (TG4 p.2, TG6 p.157). For large numbers TG4 groups into «طبقه» (classes of three) with spaces, and once with commas `(۲,۵۰۱,۳۴۹,۲۷۸)` (TG4 p.30–31 [PDF 39–40]).
- CLDR / Intl for fa-AF uses U+066C `٬` (`۱٬۲۳۴٬۵۶۷٫۸۹`). In Arial and Times that glyph looks almost like «،», so it is easy to misread.
- **Recommendation:** no separator up to 4–5 digits. For millions and above, use U+202F NARROW NO-BREAK SPACE. Its bidi class is **CS**, so the digit groups stay in order, whereas a normal space U+0020 is WS and gets reordered (Unicode data, Python unicodedata 16.0). `Intl.NumberFormat('fa-AF', {useGrouping: 'min2'})` gives `۱۲۳۴` but `۱۲٬۳۴۵`.

### 1.5 Fractions, percent, mixed numbers, signs
- Fractions are stacked: صورت over مخرج with «خط کسری (خط بر)» (TG4 TOC). Mixed numbers are written with the whole part **visually on the left** of the fraction, e.g. `۵ ۲/۳` (TG6 p.75). In running text the same holds: «۴ ۷۵/۱۰۰ کیلو گرام» (TG6 p.157 inset).
- Percent: the word is **فیصد** and the sign `٪` sits **after** the digits, i.e. to their visual right: `۹۶٪ ، ۸۵٪ ، ۶۰٪` (TG6 p.157 inset, zoomed). This is identical to `Intl` fa-AF output `۲۵٪` (U+06F2 U+06F5 U+066A).
- Operators: `×` and `÷` (IS7 counts: × 729, ÷ 85; TG6 p.168), `=`, minus `−`. CLDR minus is U+200E + U+2212 (`Intl` fa-AF `formatToParts(-5)`).
- Degrees: `(۱۸۰°)` with Persian digits (TG5 p.72).
- List and part markers: «الف) ب) ج) د)» in abjad order (TG5 p.1, TG6 p.92 inset). Iranian school books mostly use «الف، ب، پ، ت». The ACER/MTEG Dari questionnaire also uses «الف) ب) پ) ت)», so Afghan usage varies. Confidence medium.
- Coordinates: **no Afghan primary source** (coordinates start in grade 8). IS8 ch.8 writes `A(5 , 5)` with Latin digits and «جورهٔ مرتب». For Persian digits I suggest an LTR isolate `(۲ ، ۳)` with the Arabic comma and spaces. Avoid the Latin comma here because it is confusable with the comma-like decimal mark. Confidence low.

### 1.6 What CLDR and Intl say for fa-AF (local run: Node 26.9, ICU 78.3, CLDR 48)
- `fa_AF.xml` inherits all number symbols from `fa` (`↑↑↑`). The numbering system is `arabext`, i.e. U+06F0–06F9.
- `new Intl.NumberFormat('fa-AF').format(1234567.89)` → `۱٬۲۳۴٬۵۶۷٫۸۹` (group U+066C, decimal U+066B).
- Percent → `۲۵٪` (U+066A after the digits). `fa-AF-u-nu-latn` → `1,234,567.89`, `25%`.
- `ps-AF` uses the same symbols.
- **Unit names in CLDR are Iranian:** `میلی‌متر`, `گرم`, `درصد` (long form of percent). Narrow forms are Latin `۵cm`, `۵kg`. The Afghan books say «ملی متر», «گرام», «فیصد». **Hard-code unit words; do not take them from Intl.**
- `Intl.DisplayNames('fa-AF').of('fa-AF')` → «دری».
- Dates: `fa-AF` defaults to the Persian calendar → `۴ جدی ۱۴۰۵` for 25.12.2026. Gregorian → `۲۵ دسمبر ۲۰۲۶`.

---

## 2. Glossary (Afghan Dari math terms)

Confidence: **high** = seen in an Afghan MoE source listed above · **medium** = common Persian or seen only in an adjacent grade or context, likely fine · **low** = not found in Afghan sources, my suggestion.
Iranian column: (W) = confirmed as an article title on fa.wikipedia (FAWP). Unmarked = common Iranian school usage, not verified here. "=" = same word.

### 2a. Numbers and place value
| German | English | Dari (Afghan) | Iranian variant | conf. | source |
|---|---|---|---|---|---|
| Zahl / Zahlen | number | عدد / اعداد | = | high | TG4 p.1 |
| Ziffer | digit | رقم / ارقام | = | high | TG4 p.2 |
| natürliche Zahl | natural number | عدد طبیعی | = (W) | high | TG7 TOC, IS7 |
| Stellenwert | place value | قیمت مقامی | ارزش مکانی (W) | high | TG4 p.1–2 |
| Einer, Zehner, Hunderter, Tausender | ones, tens, … | مرتبهٔ یکها، مرتبهٔ دهها، مرتبهٔ صدها، مرتبهٔ هزارها | یکان، دهگان، صدگان، یکان هزار | high | TG4 p.1–2 |
| Dreierklasse (Tausender-, Millionen-) | period | طبقه: طبقهٔ یکها / هزارها / ملیونها / ملیاردها; «طبقه بندی» | دسته | high | TG4 p.1, 30–31 |
| Million, Milliarde | million, billion | **ملیون، ملیارد** | میلیون، میلیارد | high | TG4 p.30–33 |
| Stellenwertschreibweise / Zerlegung | expanded form | شکل توسعوی | شکل گسترده | high | TG4 TOC |
| schätzen, Überschlag | estimate | تخمین، تخمین نمودن | = | high | TG4 p.6–7 |
| runden | round | تقریب / قیمت تقریبی (only in a root context; there is no Afghan wording for "round to tens") | گرد کردن (W) | low | IS9 |
| gerade / ungerade Zahl | even / odd | عدد جفت / عدد طاق (اعداد جفتی / طاقی) | عدد زوج / عدد فرد | high | IS7 p.4 |
| ganze Zahl | integer | عدد تام (اعداد تام) | عدد صحیح (W) | high | IS7 TOC, TG7 |
| positiv / negativ | positive / negative | مثبت / منفی | = | high | TG7 TOC |
| Zahlenstrahl | number line | محور اعداد | = | high | IS7 TOC |
| römische Zahlzeichen | Roman numerals | ارقام رومی | اعداد رومی | high | TG6 p.1–2 |
| babylonische / ägyptische Zahlzeichen | Babylonian / Egyptian numerals | ارقام بابلی / ارقام مصری | اعداد بابلی / مصری | low | (not in Afghan books) |
| Menge | set | ست (grade 7) | مجموعه (W) | high | IS7 ch.1, TG7 |

### 2b. Arithmetic
| German | English | Dari (Afghan) | Iranian variant | conf. | source |
|---|---|---|---|---|---|
| Addition, addieren | addition | جمع، عملیهٔ جمع، جمع کردن | جمع | high | TG5 TOC |
| Summand | addend | جزء جمع (جزء اول جمع / جزء دوم جمع) | (جمع‌شونده) | high | TG5 p.2 |
| Summe | sum | حاصل جمع | = | high | TG5, IS7 |
| Subtraktion | subtraction | تفریق، عملیهٔ تفریق | = | high | TG5 |
| Minuend / Subtrahend / Differenz | minuend / subtrahend / difference | مفروق منه / مفروق / حاصل تفریق | (عدد اول / دوم) / حاصل تفریق، تفاضل | high | TG5 p.19, PS5 p.9 |
| Multiplikation | multiplication | ضرب، عملیهٔ ضرب | = | high | TG5 |
| Faktor | factor | جزء ضربی (اجزای ضربی) | عامل، عدد | high | TG6 TOC, IS7 |
| Produkt | product | حاصل ضرب | = | high | IS7–IS9 (55×) |
| Division | division | تقسیم | = | high | TG4/TG5 |
| Dividend / Divisor / Quotient | dividend / divisor / quotient | مقسوم / مقسوم علیه / خارج قسمت (also حاصل تقسیم) | مقسوم / مقسوم‌علیه / خارج قسمت | high | PS5 p.23–24, IS7 |
| Rest | remainder | باقیمانده | باقی‌مانده | high | TG4 TOC |
| Probe (Rechenprobe) | check | امتحان عملیهٔ جمع / تفریق / ضرب / تقسیم | امتحان کردن، وارسی | high | TG5 TOC |
| schriftlich untereinander | column method | به صورت عمودی (… عمودی و افقی) | ستونی، عمودی | high | TG4 TOC |
| Kommutativgesetz | commutative property | خاصیت تبدیلی | خاصیت جابه‌جایی | high | TG5 TOC |
| Assoziativgesetz | associative property | خاصیت اتحادی | خاصیت شرکت‌پذیری | high | TG5 TOC |
| Distributivgesetz | distributive property | خاصیت توزیعی عملیهٔ ضرب **بالای** عملیهٔ جمع | خاصیت توزیع‌پذیری ضرب **نسبت به** جمع | high | TG5 TOC |
| Term, Rechenausdruck | expression | افادهٔ حسابی | عبارت | high | IS7 p.62–63 |
| Wert eines Terms bestimmen | evaluate | قیمت افادهٔ حسابی را دریافت کنید | مقدار عبارت را حساب کنید | high | IS7 p.62–63 |
| Klammern ( ) { } [ ] | brackets | قوس کوچک ( )، قوس متوسط { }، قوس کلان/بزرگ [ ]; «رفع قوس» | پرانتز، آکولاد، کروشه | high | IS7 p.62–63 |
| Rechenregeln (Punkt vor Strich) | order of operations | no single noun. IS7 rule: ۱) طاقت و جذر، ۲) قوس، ۳) ضرب و تقسیم از چپ به راست، ۴) جمع و تفریق از چپ به راست | ترتیب انجام عملیات | medium | IS7 p.62–63 |
| vier Grundrechenarten | four operations | عملیه‌های چهارگانه (حسابی) | چهار عمل اصلی | high | TG4 p.1, IS7 |
| Potenz | power | **طاقت** | توان | high | TG6 TOC, IS7, TG7 |
| Exponent / Basis | exponent / base | طاقت نما (توان نما) / قاعده | توان (نما) / پایه | high | TG6 TOC, TG7 p.37 |
| Zehnerpotenz | power of ten | طاقت‌های عدد ۱۰ | توان‌های ۱۰ | medium | constructed from طاقت |
| wissenschaftliche Schreibweise | scientific notation | روش علمی عدد نویسی | نماد علمی | high | TG7 TOC |
| Quadratzahl | square number | مربع یک عدد، مربع تام | مربع کامل | medium | IS7 TOC |
| Quadratwurzel | square root | جذر مربع | جذر، ریشهٔ دوم | high | IS7 (grade 7) |
| Teiler | divisor | قاسم | شمارنده، مقسوم‌علیه (W) | high | TG5 TOC «مفهوم قاسم» |
| Vielfaches | multiple | مضرب | = | high | TG5 TOC |
| teilbar / Teilbarkeit | divisible / divisibility | قابلیت تقسیم بر ۲، ۳ و ۶ …; «بر ۸ **پوره** تقسیم می‌شود» | بخش‌پذیری، بخش‌پذیر | high | TG5/TG6 TOC, IS7 |
| Primzahl | prime | **عدد اولیه** (اعداد اولیه، also «ساده») | عدد اول (W) | high | TG5 TOC, TG6 TOC |
| zusammengesetzte Zahl | composite | عدد غیر اولیه (مرکب) | عدد مرکب (W) | high | TG5/TG6 TOC |
| Primfaktorzerlegung | prime factorization | تجزیه به اعداد اولیه | تجزیه به عامل‌های اول | high | TG6 TOC |
| gemeinsamer Teiler | common divisor | قاسم مشترک | شمارندهٔ مشترک | high | TG5 TOC |
| ggT | GCD | بزرگترین قاسم مشترک (TG7 also «بزرگترین فکتور مشترک»); the old form «عاد اعظم مشترک» was not seen in current books | ب.م.م = بزرگ‌ترین شمارندهٔ مشترک (W) | high (old form: low) | TG5 TOC, TG7 TOC |
| kgV | LCM | کوچکترین مضرب مشترک; also «ذواضعاف اقل» | ک.م.م = کوچک‌ترین مضرب مشترک (W) | high | TG5 TOC (both) |

### 2c. Fractions, decimals, percent
| German | English | Dari (Afghan) | Iranian variant | conf. | source |
|---|---|---|---|---|---|
| Bruch | fraction | کسر; **کسر عام** (vs. کسر اعشاری) | کسر (W) | high | TG5/TG6 TOC |
| Zähler / Nenner / Bruchstrich | numerator / denominator / bar | صورت / مخرج / خط کسری (خط بر) | = | high | TG4 TOC |
| echter / unechter Bruch | proper / improper | کسر واقعی / کسر غیر واقعی («کسر بزرگتر از واحد») | کسر کوچک‌تر / بزرگ‌تر از واحد | high | TG5 TOC, p.251 |
| gemischte Zahl | mixed number | شکل تام-کسری («مرکب از عدد صحیح و کسر»); «کسرهایی که دارای عدد صحیح اند» | عدد مخلوط | high | TG5 p.251, 254 |
| unechter Bruch → gemischte Zahl | improper → mixed | تصحیح کسر عام | تبدیل به عدد مخلوط | high | TG5 p.251 |
| gemischte Zahl → unechter Bruch | mixed → improper | غیر واجب کردن کسر عام | تبدیل به کسر | high | TG5 p.254 |
| gleichwertige Brüche | equivalent fractions | کسرهای معادل | کسرهای مساوی | high | TG5 TOC |
| kürzen | simplify | اختصار (ساده کردن) کسر | ساده کردن | high | TG5/TG6 TOC |
| gleichnamig machen | common denominator | تجنیس (هم مخرج کردن) | هم‌مخرج کردن | high | TG6 TOC |
| Doppelbruch | complex fraction | کسرالکسر | کسر مرکب | high | TG6 p.74 |
| Dezimalbruch / Dezimalzahl | decimal | کسر اعشاری / عدد اعشاری | عدد اعشاری | high | TG6 TOC, IS7 |
| Komma (Dezimal-) | decimal mark | علامهٔ اعشاری, ممیز («مميزه» in Pashto) | ممیز (W) | high | PS6 p.66 |
| Zehntel, Hundertstel, Tausendstel | tenth, … | دهم، صدم، هزارم | = | high | TG6 p.91 |
| ganzer Teil / Dezimalteil | whole / decimal part | جزء صحیح / جزء اعشاری | قسمت صحیح / قسمت اعشاری | high | IS7 |
| periodischer Dezimalbruch | repeating decimal | کسر اعشاری متوالی | عدد اعشاری متناوب | high | TG6 TOC |
| Prozent | percent | **فیصد** (٪); «فیصدی» = percentage | درصد (W) | high | TG6 p.154, IS8 |
| Verhältnis | ratio | نسبت | = | high | TG6 TOC |
| Proportionalität | proportion | تناسب; تناسب مستقیم و معکوس | = | high | TG6 TOC |
| Gewinn / Verlust / Kapital | profit / loss / capital | نفع، فایده / ضرر / سرمایه | سود / زیان / سرمایه | high | TG6 p.154–157 |
| Rabatt | discount | تخفیف | = | high | IS8 TOC |

### 2d. Units and quantities
| German | English | Dari (Afghan) | Iranian variant | conf. | source |
|---|---|---|---|---|---|
| Einheit(en) | unit(s) | واحد / **واحدات** | واحد / واحدها | high | TG6 TOC |
| Länge | length | طول; واحد طول | = | high | TG6 p.167 |
| mm, cm, dm, m, km | — | **ملی متر**، سانتی متر، دیسی متر، متر، کیلومتر (spelled out in grades 4–6) | میلی‌متر، سانتی‌متر، دسی‌متر، متر، کیلومتر | high | TG5 p.1, TG6 p.167–168 |
| umrechnen | convert | ترقی و تنزل واحدات; «… را به … تبدیل کنید» | تبدیل واحد | high | TG6 p.168 |
| Masse / Gewicht | mass | **کتله** (واحد کتله); وزن everyday | جرم (W) | high | TG4 TOC, TG6 p.169 |
| g, kg, mg | — | **گرام**، کیلوگرام (کیلو گرام)، ملی گرام; also دیکاگرام، هکتوگرام | گرم، کیلوگرم، میلی‌گرم | high | TG6 p.169 |
| Tonne | tonne | تُن | تن | low | — |
| Zeit | time | وقت، زمان; «واحد مقیاس وقت»، «واحد زمان» | زمان | high | TG4 TOC, TG6 p.170 |
| s, min, h, Tag, Woche, Monat, Jahr, Jahrhundert | — | ثانیه، دقیقه، ساعت، شبانه روز (روز)، هفته، ماه، سال، قرن | = | high | TG6 p.170 |
| Geld / Afghani | money | پول; **افغانی** | (ریال / تومان) | high | TG5 p.1, TG6 p.157 |
| Hohlmaß, Liter | capacity, litre | ظرفیت; واحد پیمایش مایعات; لیتر | گنجایش; لیتر | high | TG4 TOC, TG6 TOC |
| Flächeneinheit, m², cm² | unit of area | واحد سطح; متر مربع، سانتی متر مربع | مترمربع | high | TG4 TOC, IS7 |
| Volumen, cm³ | volume | حجم; سانتی متر مکعب | = | high | TG6 TOC, IS7 |
| Grad Celsius | degree Celsius | درجهٔ سانتی گرید | درجهٔ سلسیوس | high | IS7 |
| Jerib (Afghan land unit) | jerib | جریب («جریب کشی اراضی») | — | high | TG6 p.194 |

### 2e. Geometry
| German | English | Dari (Afghan) | Iranian variant | conf. | source |
|---|---|---|---|---|---|
| Geometrie | geometry | هندسه | = | high | TG5 p.71 |
| Punkt | point | نقطه (labelled الف، ب …) | = (labelled A, B) | high | TG5 p.73 |
| Strecke | segment | **قطعه خط** | پاره‌خط | high | TG5 p.73 |
| Strahl | ray | نیم خط (شعاع) | نیم‌خط | high | TG5 TOC |
| Gerade | line | خط مستقیم; «خط غیر محدود» | خط راست | high | TG5 p.71 |
| gekrümmte Linie / gebrochene Linie | curve / polyline | خط منحنی / خط منکسر | خط خمیده / شکسته | high | TG5 p.71 |
| waagerecht / senkrecht / schräg | horizontal / vertical / oblique | خط افقی / خط قایم / خط مایل | افقی / عمودی / مایل | high | TG5 p.71 |
| parallel | parallel | موازی (خطوط موازی) | = | high | TG5, TG6 |
| senkrecht (zueinander) | perpendicular | عمود; «ترسیم عمود بالای یک قطعه خط» | عمود | high | TG6 p.244 |
| schneidend / deckungsgleich (Geraden) | intersecting / coincident | خطوط متقاطع / خطوط منطبق | = | high | TG5 TOC |
| Mittelsenkrechte | perpendicular bisector | ناصف عمودی | عمودمنصف | high | TG6 TOC |
| Winkelhalbierende | angle bisector | ناصف الزاویه | نیمساز | high | IS7 TOC |
| Winkel | angle | زاویه (زوایا) | = | high | TG5 TOC |
| Scheitel / Schenkel | vertex / arm | رأس / ضلع | = | medium | TG5 p.72 |
| Grad | degree | درجه (°); «واحد اندازه گیری زاویه» | = | high | TG5 TOC, p.72 |
| spitzer / rechter / stumpfer / gestreckter Winkel | acute / right / obtuse / straight | زاویهٔ **حاده** / **قایمه** / **منفرجه** / **مستقیمه** | زاویهٔ تند / راست (قائمه, W) / باز / نیم‌صفحه | high | TG5 p.71 |
| überstumpfer Winkel / Vollwinkel | reflex / full angle | — | — | low | not found |
| Nebenwinkel / Scheitelwinkel | adjacent / vertical | زاویه‌های مجاوره (مکمله) / زاویه‌های متقابل به رأس | مجاور / متقابل به رأس | high | TG5 TOC |
| Ergänzungswinkel 90° / 180° | complementary / supplementary | زاویه‌های متممه / مکمله | متمم / مکمل | high | TG5 TOC |
| Lineal, Zirkel, Geodreieck, Winkelmesser | ruler, compass, set square, protractor | خط کش، **پرکار**، گونیا، نقاله | خط‌کش، پرگار (W)، گونیا، نقاله | high | TG6 TOC, MTEG |
| Dreieck | triangle | مثلث | = | high | TG5 |
| spitz- / recht- / stumpfwinkliges Dreieck | acute / right / obtuse triangle | مثلث حاده الزاویه / **قایم الزاویه** / منفرجه الزاویه | قائم‌الزاویه | high | TG5 p.71, IS7 |
| gleichseitig / gleichschenklig / unregelmäßig | equilateral / isosceles / scalene | متساوی الاضلاع / متساوی الساقین / مختلف الاضلاع | = | high | TG5 p.71 |
| Hypotenuse / Kathete | hypotenuse / leg | وتر / ضلع قایم | وتر / ضلع قائم | high | TG6 TOC, IS7 |
| Viereck / Vieleck | quadrilateral / polygon | چهار ضلعی / مضلع (چند ضلعی، کثیر الاضلاع) | چهارضلعی / چندضلعی | high | TG5 p.71, IS7 |
| Rechteck / Quadrat | rectangle / square | مستطیل / مربع | = | high | TG5 TOC |
| Parallelogramm | parallelogram | متوازی الاضلاع | = (W) | high | TG5 p.72, IS7 |
| Raute | rhombus | **معین** (also لوزی) | لوزی (W) | high | TG6 TOC «معین یا لوزی» |
| Trapez | trapezoid | ذوزنقه | = | high | TG6 TOC |
| Drachenviereck (?) | kite (?) | «شبه معین» (TG6 TOC); meaning not verified | — | low | TG6 TOC |
| Diagonale | diagonal | قطر | = | high | TG5 p.72 |
| Kreis, Mittelpunkt, Radius, Durchmesser | circle, centre, radius, diameter | دایره، مرکز، شعاع، قطر | = | high | TG5 p.71 |
| Umfang | perimeter | محیط | = | high | TG4 TOC |
| Flächeninhalt | area | مساحت; also «سطح» | مساحت | high | TG4, TG6 |
| Formel | formula | **فورمول** | فرمول | high | TG6 p.194, TG5 p.72 |
| A = Länge × Breite | — | مساحت = طول × عرض (formula in words) | = | high | TG5 p.72 |
| Körper | solid | جسم / اجسام | = | high | TG5 p.71 |
| Würfel / Quader | cube / cuboid | مکعب / مکعب مستطیل | = (W) | high | TG5 TOC |
| Fläche / Kante / Ecke (Körper) | face / edge / vertex | **سطح / ضلع / رأس** («دارای ۶ سطح، ۸ رأس، ۱۲ ضلع») | وجه / یال / رأس | high | TG5 p.72 |
| Netz | net | (suggestion: «شکل باز شدهٔ مکعب») | گسترده | low | not found |
| Oberfläche(ninhalt) | surface area | (suggestion: «مساحت تمام سطوح») | مساحت کل | low | not found |
| Zylinder, Prisma, Pyramide, Kegel, Kugel | — | استوانه، منشور، هرم، مخروط، کره | = | high | TG6 TOC |
| kongruent | congruent | انطباق پذیر | همنهشت | high | TG5 p.72, IS7 |
| Achsensymmetrie / symmetrisch | line symmetry | **تناظر محوری** / متناظر | تقارن محوری (بازتابی, W) / متقارن | high | IS8 ch.4 |
| Symmetrieachse | axis of symmetry | محور تناظر | محور تقارن | high | IS8 p.81–83 |
| Punktsymmetrie | point symmetry | تناظر مرکزی | تقارن مرکزی | high | IS8 TOC |
| Spiegelung, Spiegelbild | reflection, image | «متناظر نقطهٔ A نسبت به خط d»; falten = «قات کردن» | بازتاب، قرینه | medium | IS8 p.83 |
| Verschiebung | translation | انتقال | انتقال (W) | low | not found in Afghan books |
| Koordinatensystem | coordinate system | سیستم کمیات وضعیهٔ قایم / سیستم مختصات قایم | دستگاه مختصات (W) | high | IS8 ch.8 |
| Achse, Ursprung, Quadrant | axis, origin, quadrant | محور، مبدأ (کمیات وضعیه)، ناحیه (ناحیهٔ اول) | محور، مبدأ، ربع یا ناحیه | high | IS8 ch.8 |
| geordnetes Paar / Koordinaten | ordered pair | **جورهٔ مرتب**; مختصات / کمیات وضعیه | زوج مرتب; مختصات | high | IS8 ch.8 |

### 2f. Classroom words and task headings
| German | English | Dari (Afghan) | Iranian variant | conf. | source |
|---|---|---|---|---|---|
| Schüler(in) | pupil | شاگرد / شاگردان (formal: متعلم) | دانش‌آموز | high | TG5, MTEG |
| Lehrer(in) | teacher | معلم | معلم، آموزگار | high | TG |
| Schule | school | مکتب | مدرسه | high | MTEG, FA-EDU |
| Klasse (Jahrgang) | grade | صنف | پایه، کلاس | high | TG covers |
| Heft | notebook | کتابچه | دفتر | high | TG5/TG6 |
| Tafel | board | تخته | تخته، تابلو | high | TG5 |
| Bleistift / Radiergummi / Spitzer / Kuli / Schultasche | pencil … | پنسل (MTEG spelling: پنسیل) / پنسل پاک (پنسیل پاک) / قلم تراش / خودکار / بیک مکتب | مداد / پاک‌کن / مدادتراش / خودکار / کیف | high | MTEG p.2, TG5 p.73 |
| Hausaufgabe | homework | **کارخانه گی** | تکلیف، کار در خانه | high | TG5, TG6 |
| Übung / Aufgaben | exercise / questions | تمرین / سؤالها | تمرین / مسئله‌ها | high | TG6 TOC |
| Textaufgabe | word problem | سؤال عبارتی | مسئلهٔ کلامی | high | TG5 TOC |
| Aktivität | activity | فعالیت | = | high | TG, IS7 |
| Beispiel / Lösung / Antwort | example / solution / answer | مثال / حل / جواب | مثال / حل / پاسخ | high | IS7, TG6 |
| Merke! / Definition / Zusammenfassung | — | به یاد داشته باشید / تعریف / خلاصهٔ درس (خلاصه و تمرین فصل) | به خاطر بسپارید / تعریف / خلاصه | high | IS7, TG |
| Kapitel / Lektion / Seite | chapter / lesson / page | فصل / درس / صفحه | = | high | TG |
| Liebe Schülerinnen und Schüler! | — | شاگردان عزیز! | دانش‌آموزان عزیز | high | TG5 p.19, TG6 p.2 |

### 2g. Task verbs (imperatives): always 2nd person **plural**
Counts in the Dari student books IS7–IS9 (MoE 1398): «دریابید» 110, «بنویسید» 87, «نشان دهید» 85, «رسم کنید» 73 (+ «رسم نمایید» 20), «دریافت کنید» 41 (+ «دریافت نمایید» 7), «بگویید» 36, «پر کنید» 26, «مقایسه کنید» 26, «تکمیل کنید» 22, «معلوم کنید» 22, «حل کنید» 18 (+ «حل نمایید» 13), «محاسبه کنید» 16, «تعیین کنید» 13, «انتخاب کنید» 12, «حساب کنید» 7, «ساده سازید» 7. «بیابید» occurs **0** times.

The grades 4–6 student pages use the same plural forms: «کسرهای اعشاری زیر را بخوانید»، «… بنویسید»، «خالیگاه … را … پر کنید»، «… حل و امتحان نمایید»، «… معلوم کنید»، «… پیدا کنید» (TG6 p.92 and p.157 insets, TG5 p.19). There is **no singular address** («بنویس») in any Afghan source seen.

Typical Afghan flavour, compared with Iranian books: «دریابید / دریافت کنید» (Iranian «پیدا کنید، به دست آورید»), «معلوم کنید», «نمایید» as the formal variant of «کنید», «ساده سازید», and colloquially «نوشته کنید» (IS7).
Iranian books also address pupils in the plural, so the difference lies in verb choice, not in person.

Another Afghan marker: «پوره» = "exactly / completely" («بر ۲ پوره قابل تقسیم», IS7).

---

## 3. School and grade naming
- **Grade = صنف** (plural صنوف). Book titles read «ریاضی صنف پنجم» and «ریاضی صنف ششم» (TG5 and TG6 covers, MoE 1395). In running text: «شاگردان صنف هفتم» (IS7 p.4), «فارغ التحصیل صنوف ۱۲» (TG6 p.157). Iranian: «پایهٔ پنجم» or «ریاضی پنجم دبستان».
- **School = مکتب**. FA-EDU: «به مکتب رفتند», «صنف (کلاس) اول تا نهم», «مکاتب ابتدایی», «لیسه حبیبیه در کابل».
- **Levels:**
  - Primary, grades 1–6: دورهٔ **ابتدائیه / ابتدایی**, «مکتب ابتدائیه». NUFFIC: primary = grades 1–6, ages 6–12.
  - Lower secondary, grades 7–9: **متوسطه**, «مکتب متوسطه». NUFFIC: grades 7–9.
  - Upper secondary, grades 10–12: **ثانوی**. A full school up to grade 12 is a **لیسه** (lycée), e.g. «لیسهٔ عالی حبیبیه»; IS8 also uses «لیسه».
  - Legally (LAW Art. 17 and 19), "intermediate (basic) education" covers grades 1–9 and is compulsory; "secondary general education" covers grades 10–12. Teaching is in Pashto or Dari (Art. 32).
  - Confidence: «صنف» high. The exact label spellings «ابتدائیه» vs «ابتدایی» and «مکتب متوسطه» are **medium**. Both spellings occur: FA-EDU has «ابتدایی», and the Vaud chart has «مکتب ابتدایی / مکتب متوسطه / لیسه». I found no MoE document in Dari that states the official form; I could not open moe.gov.af.
- **School year:** FA-EDU: «سال تعلیمی شامل ۲ سمستر است». Cold regions start on ۲ حمل and close on ۱۵ قوس; warm regions start in سنبله and close at the end of ثور.

## 4. Calendar and months (note only)
- Afghan solar Hijri months (CLDR fa_AF, Persian calendar): **حمل، ثور، جوزا، سرطان، اسد، سنبله، میزان، عقرب، قوس، جدی، دلو، حوت**. Iranian names: فروردین … اسفند. Note: CLDR stores «سنبلهٔ» with a hamza (ezafe form); in running text write «سنبله».
- Gregorian months in fa-AF (CLDR): **جنوری، فبروری، مارچ، اپریل، می، جون، جولای، اگست، سپتمبر، اکتوبر، نومبر، دسمبر**. Iranian: ژانویه، فوریه، مارس …
- MoE books date with the solar Hijri year: «سال چاپ: ۱۳۹۵ هـ. ش» (TG5 cover).

## 5. Not verified / open
1. Current **post-2021** MoE books (1400+ hš) were not accessible; the digit and notation conventions may have changed. All findings are from 1395–1398 hš editions.
2. The **Dari** student books for grades 5 and 6 themselves were not found. Evidence comes from the Dari teacher guides, whose insets reproduce student pages, plus the Pashto student books of the same series.
3. **Code points** of the decimal mark and percent sign could not be extracted, only glyph shapes.
4. No Afghan source for: rounding wording, net of a cube, surface area, translation, reflex and full angles, Babylonian and Egyptian numerals, coordinates with Persian digits, tonne, or the meaning of «شبه معین».
5. Iranian variants marked without (W) are general knowledge, not checked against an Iranian textbook in this run (the download of the Iranian grade 5 book was truncated).

## 6. Recommended conventions for the Dari edition (summary)
1. **Digits:** Persian U+06F0–06F9 everywhere: text, tables, formulas, page numbers.
2. **Formulas:** LTR-isolated (`<bdi dir="ltr">`) with Persian digits. Operators `+ − × ÷ =`; use U+2212 for minus.
3. **Decimal mark:** U+066B `٫` (check that it looks comma-like in the web font; fallback is Latin `,`). Never `/`.
4. **Grouping:** none for small numbers; U+202F for millions and above. Do not use plain spaces, and do not use `٬`.
   *Decision PRS0 (after the pilot):* U+00A0 instead – it is CS too, but U+202F is almost invisible in Vazirmatn (notation.md).
5. **Percent:** «فیصد», `۲۵٪`.
6. **Units:** spelled out in Afghan spelling (ملی متر، سانتی متر، کیلوگرام، گرام، لیتر، افغانی). No Latin abbreviations in grades 5–6, and do not take unit words from Intl.
7. **Letters:** points labelled الف، ب، ج، د (or ا ب ج د هـ و); unknowns `؟` or ☐; formulas in words («مساحت = طول × عرض»). Use Latin letters only where unavoidable, and then LTR.
8. **Address:** 2nd person plural imperatives (بنویسید، حل کنید، دریابید، معلوم کنید، پر کنید); greeting «شاگردان عزیز».
9. **Long division:** consider the Afghan layout (dividend | divisor, quotient under the divisor).
10. **Grade naming:** «صنف پنجم / صنف ششم»; homework «کارخانه گی»; exercise sections «فعالیت / تمرین / سؤالها».


---

## Blocks per book

### prs-1 mathe5-prs (Oberschule 5)

Decided 25.12.2026 (prs-1). "=" means: as in the glossary above; (low) = my choice, no Afghan source.

- **Structure / book:** as fixed in the brief. Elective chapter: `k: 'انتخابی'` (card «فصل انتخابی», title «فصل انتخابی»), lb «بخش انتخابی»; band «فراتر از درس»; «تمرین بیشتر آنلاین (به زبان آلمانی)» for "Mehr ausprobieren"; lab names translated, the lab itself stays German. Chips «7 ساعت درسی · 3 درس · 2 لابراتوار», «1 نگاه به آینده» (Ausblick).
- **Numbers:** عدد طبیعی · محور اعداد · نشانه (tick mark on a number line, (low), to keep درجه for degrees) · تقسیم‌بندی (Einteilung) · قدم (step) · عدد قبلی / عدد بعدی (Vorgänger/Nachfolger, (low)) · جدول قیمت مقامی · مرتبه (Stelle) · طبقه‌های سه‌رقمی (Dreiergruppen) · یکها، دهها، صدها، هزارها، ده‌هزارها، صدهزارها، ملیون‌ها، ملیاردها; table heads ص د ی (هـ for Tausender) · ملیون، ملیارد، تریلیون (= German Billion; note on German/English billion kept) · سیستم اعشاری (ده‌دهی) · number words Afghan: پنجصد، سه‌صد، هفتصد.
- **Rounding / estimating:** تقریب کردن, تقریب به بالا / به پایین, مرتبهٔ تقریب, ≈ «تقریباً مساوی» (low, as the glossary says) · تخمین زدن / تخمین (Schätzen and Überschlag) · عدد گِرد.
- **Written arithmetic:** تحریری (schriftlich) · نیمه‌تحریری · عدد انتقالی / انتقال دادن (Übertrag) · قرض گرفتن (Entbündeln) · تکمیل کردن (Ergänzen) · «… را در ذهن نگه دارید» (merke) · حاصل ضرب جزئی (Teilprodukt) · امتحان (Probe) · عملیهٔ معکوس (Umkehraufgabe) · = جزء جمع، حاصل جمع، مفروق منه، مفروق، حاصل تفریق، جزء ضربی، حاصل ضرب، مقسوم، مقسوم علیه، خارج قسمت، باقیمانده · the Afghan long-division layout is described once in lb1-2 le3, the tables keep the German layout with ÷.
- **Order of operations:** افادهٔ حسابی (Term) · قوس · قاعده‌های ترتیب عملیه‌ها · «ضرب و تقسیم پیش از جمع و تفریق» (Punkt vor Strich) · خاصیت تبدیلی، خاصیت اتحادی، خاصیت توزیعی ضرب بالای جمع.
- **Powers, equations, divisors:** طاقت، قاعده، طاقت نما، «ده به طاقت شش» · مربع تام (Quadratzahl, medium) · جذر مربع / جذر · معادله · نامساوات · متحول (Variable, Afghan, not متغیر) · حل (Lösung) · صدق کردن (erfüllen) · قاسم، مضرب، قاعده‌های قابلیت تقسیم، «بر 3 قابل تقسیم است»، مجموع ارقام (Quersumme)، عدد اولیه، اعداد اولیهٔ دوگانگی (twin primes, low)، غربال اراتوستن، جفت / طاق.
- **Fractions, decimals, percent:** کسر، صورت، مخرج، خط کسر، کسر واحد (Stammbruch, low)، کسر واقعی / غیر واقعی، حصه (Anteil)، «سه هشتم»، نصف · کسر ده‌دهی (Zehnerbruch, low: the Afghan کسر اعشاری means the number with a decimal mark) · عدد اعشاری (Dezimalzahl) · علامهٔ اعشاری (Komma) · دهم، صدم، هزارم · فیصد، 25٪ · جدول صدخانه (Hunderterfeld) · reading «سه و چهل و هفت صدم».
- **Quantities:** کمیت، واحد، عدد اندازه · کتله (Masse) · units spelled out (notation.md) plus تن، آر، هکتار، ملی‌گرام، ملی‌لیتر، سانتی‌متر مربع / مکعب · شبانه‌روز (d) · اوسط (Durchschnitt) · سنت (ct) · German school grades explained once (1 بسیار خوب … 6 ناکافی).
- **Geometry:** سیستم مختصات، محور x / y، مبدأ، مختص (one coordinate), مختصات · قطعه خط، نیم خط، خط مستقیم، موازی، عمود، قطع کردن · زاویه، رأس، ضلع (arm and cube edge), درجه · زاویهٔ حاده / قایمه / منفرجه / مستقیمه / منعکسه (reflex, low) / زاویهٔ کامل (Vollwinkel, low) · گونیا (Geodreieck; once «گونیای نقاله‌دار (Geodreieck)») · پرکار · مستطیل، مربع، محیط، مساحت · مکعب، سطح، ضلع، رأس · شکل فضایی (Schrägbild) · شکل باز شدهٔ مکعب (Netz, low) · مساحت تمام سطوح (Oberfläche, low) · حجم · مکعب واحد / مربع واحد · زاویهٔ میلان، نسبت کوتاه‌سازی (low) · نقطه‌چین · دانهٔ تاس (Spielwürfel) · گُدی‌پران (Drachen as a task title).
- **Symmetry:** تناظر، متناظر محوری، محور تناظر · انعکاس / منعکس کردن (Spiegelung), محور انعکاس, «پی پریم» (P′) · انتقال، تیر انتقال، فاصلهٔ انتقال · شکل اصلی / تصویر · انطباق‌پذیر (deckungsgleich) · جهت دور زدن (Umlaufsinn) · برگشتانده (umgeklappt) · نقش (Motiv)، نقش و نگار (Ornament)، نقش نواری (Bandornament) · خط آیینه‌ای.
- **History of numbers:** چوب خط (Kerbholz; the Dari saying «چوب خطش پر شده است» added) · جدول خط‌شماری · دستهٔ پنج‌تایی · خط میخی، میخ، میخ زاویه‌دار · سیستم شصت‌تایی · هیروگلیف: خط، قید، ریسمان، گل نیلوفر · سکه‌های حساب، میز حساب · حساب ابجد (one sentence added in wb le3) · خوارزمی and البیرونی named in the excursion of lb1-1.
- **Names in tasks:** مریم، زهرا، فاطمه، نرگس، سمیرا، پروانه، لیلا، احمد، علی، فرید، یوسف; families احمدی، نوری. Everyday words: بس، مینی‌بس، لاری، موتر، تکت، هوتل، نانوایی، تانک تیل، پترول، شیریخ، قند / کلهٔ قند، کشوی میز، کلکین، دروازه، زینه.

### prs-2 mathegy5-prs (Gymnasium 5)

Book prs-2 (GY 5, 25.12.2026). The structure terms of the commission are used as given (فصل، بخش آموزشی، درس، شروع، کاوش‌ها، تکرار · تعمیق · پیوند، فراتر از درس، مرور، آزمون …). Decisions of this book, where the glossary above left a choice or had no Afghan source:

- **Rounding (low in 2a):** تقریب کردن; «به بالا تقریب» / «به پایین تقریب»; «تقریب به دهها، صدها …»; the rounding place = مرتبه. Iranian گرد کردن avoided.
- **Place values:** مرتبه (Stelle), طبقه (Dreiergruppe), مرتبهٔ یکها / دهها / صدها, ده‌هزارها, صدهزارها; جدول قیمت مقامی. Column letters of the widget table ی د ص (یکها، دهها، صدها) in every class; decimal table هزار صد ده یک | دهم صدم هزارم with the heads جزء صحیح | جزء اعشاری.
- **Numbers in words** (stellenwert5 rule): Afghan hundreds «یک صد، دو صد، سه صد، پنج صد» (not دویست، سیصد، پانصد), هژده, ملیون / ملیارد, 10^12 = تریلیون; parts joined with «و». A decimal is read «سه عدد صحیح و چهل و هفت هزارم» (medium; the German digit-by-digit reading is named once in lb2-2).
- **Fractions:** کسر واقعی / غیر واقعی, **عدد مخلوط** for gemischte Zahl (no clear Afghan noun found; «(عدد صحیح با کسر)» added once), توسیع (erweitern), اختصار (kürzen), مخرج مشترک, کسر واحد (Stammbruch), **کسر ده‌دهی** for Zehnerbruch (German word named once), حصه for Anteil.
- **Decimals:** علامهٔ اعشاری for the decimal comma; «علامهٔ اعشاری زیر علامهٔ اعشاری» (Komma unter Komma); جابه‌جایی علامهٔ اعشاری.
- **Average:** اوسط / اوسط حسابی (Mittelwert, Durchschnitt).
- **Arithmetic:** جزء جمع، مفروق منه، مفروق، جزء ضربی، مقسوم، مقسوم علیه، خارج قسمت، باقیمانده، امتحان (Probe), تخمین (Überschlag), خاصیت تبدیلی / اتحادی / توزیعی, طاقت / قاعده / **طاقت‌نما** (Exponent), «دو به طاقت پنج», ترتیب عملیه‌ها, «ضرب و تقسیم پیش از جمع و تفریق». The Afghan long-division layout is named once in lb1-2 (the widgets and the table keep the German layout).
- **Divisibility:** قاسم، مضرب، ست قاسم‌ها $T_{12}$ (T from German Teiler, named once), **مجموع ارقام** (Quersumme), قابل تقسیم, عدد اولیه, تجزیه به اعداد اولیه, جزء ضربی اولیه, اعداد اولیهٔ دوگانه (twin primes), غربال اراتوستن. Sets and lists of numbers inside TeX with semicolons $\{1;\ 2;\ 3\}$.
- **Coordinates:** سیستم مختصات, محور x / y, مبدأ, مختص (one coordinate), points in TeX $P(3;\ 5)$ (the German $P(3 \mid 5)$ named once in lb3-1); plain-text points of the German book turned into TeX.
- **Angles:** حاده، قایمه، منفرجه، مستقیمه، **منعکسه** (überstumpf, low), **زاویهٔ کامل** (Vollwinkel, low), زاویهٔ صفر; مجاوره، متقابل به رأس، **متناظر** (Stufenwinkel), **متبادله** (Wechselwinkel); ضلع / رأس of an angle; Geodreieck = «گونیای نقاله‌دار (Geodreieck)».
- **Symmetry:** تناظر محوری / مرکزی, محور تناظر, مرکز تناظر, انعکاس (Spiegelung), انتقال, دوران, تصویر شکل (Bildfigur), «A پرایم», جهت دور (Umlaufsinn), برگشته (umgeklappt). Example 2 of lb3-2 adapted to the Persian digits (۰ and ۱ are point-symmetric, ۷ and ۸ swap), because the font draws every digit Persian.
- **Area, solids:** مساحت، محیط (letters A, u, V, O of the German book kept), واحدات مساحت, آر، هکتار (jerib = 2000 m² named once), مکعب مستطیل، مکعب; for solids ضلع (Kante), سطح (Fläche), رأس (Ecke) as TG5; نما، نمای بالا / پیش‌رو / پهلو, تصویر مایل, **شکل باز شده** (Netz, low), **مساحت سطوح** (Oberfläche, low), واحدات ظرفیت, هکتولیتر.
- **Everyday:** زینهٔ واحدات (Einheitentreppe), عدد اندازه (Maßzahl), کمیت, جدول حرکت, سؤال فرمی, بس، موتر، لاری، بایسکل، تشله (marbles)، قیماق (Sahne)، شیریخ (Eis)، کلچه (instead of Waffeln), قالین (Teppich), کتاره (Zaun), چوکات (Rahmen). Money stays یورو.
- **History of numbers:** سیستم جمعی / سیستم قیمت مقامی, سیستم دوتایی / پنج‌تایی / بیست‌تایی / ده‌دهی, صدف (Maya zero), سکه‌های حساب، تختهٔ خط‌دار، دسته کردن (bündeln). lb W names al-Khwarizmi (Baghdad, about 825) and al-Biruni (Ghazni) where the German book tells where our digits come from.
- **Names:** مریم، زهرا، فاطمه، نرگس، سمیرا، پروانه، احمد، علی، فرید، یوسف; classes «صنف 5 الف / ب / ج».
- **Notation helpers of this book:** plain-text calculations of the German book (solutions, MC buttons, Rückblick) are wrapped in `<bdi dir="ltr">` so they stay left to right; units after a formula stand outside the TeX ($A = 4{,}5 \cdot 3 = 13{,}5$ متر مربع); thousands U+202F, four digits without; ÷ in the text and `\div` in TeX, ratios keep «:».

### prs-3 mathe6-prs (Oberschule 6)

Decided 25.12.2026 (prs-3). Structure terms, numbers and the OS 5 terms as in prs-1; (low) = my choice, no Afghan source.

- **Fractional numbers, sets:** اعداد کسری (gebrochene Zahlen) · **ست**، عنصر، **ست فرعی** (Teilmenge, IS7 grade 7 «ست»; Iranian زیرمجموعه avoided), قوس‌های متوسط { } · دیاگرام ست‌ها (Mengendiagramm, low) · توسیع / اختصار, **کاملاً اختصار شده** (vollständig gekürzt), عدد مخلوط (as prs-2), بزرگترین قاسم مشترک · decimals: **محدود / متوالی** (endlich / periodisch, TG6 «کسر اعشاری متوالی»), **دوره** and **خط دوره** (Periode, Periodenstrich, low) · هم‌مخرج کردن، مخرج مشترک، کوچکترین مخرج مشترک، **مخرج مشترک اصلی** (Hauptnenner, low) · رقم‌های بعد از علامهٔ اعشاری (Nachkommastellen) · **معکوس** (Kehrwert).
- **Laws, mean, equations:** خاصیت تبدیلی / اتحادی / توزیعی ضرب بالای جمع; order «قوس ← طاقت ← ضرب و تقسیم ← جمع و تفریق» (arrows ← in Dari text) · آسان‌سازی محاسبه (Rechenvorteil, low) · **اوسط حسابی / اوسط** · عملیهٔ معکوس · **معادلهٔ تناسب** (Verhältnisgleichung, low) · نامساوات · سؤال عبارتی.
- **Relations (Zuordnungen):** **رابطه** (Zuordnung; تناظر is taken by symmetry), «نسبت دادن» (zuordnen), **یک‌قیمته / یک به یک / چندقیمته** (eindeutig / eineindeutig / mehrdeutig, low), ست مبدأ / ست مقصد, نمایش با تیرها, جدول قیمت‌ها (Wertetabelle), گراف; "A → B" in Dari text written «A ← B» (right to left), in TeX `\to` stays.
- **Proportionality:** **متناسب مستقیم / متناسب معکوس**, خارج قسمت برابر / حاصل ضرب برابر (quotienten- / produktgleich), مبدأ · **قاعدهٔ سه‌گانه** for Dreisatz (low; the German word explained once: «به آلمانی Dreisatz، یعنی سه جمله») · نسبت 2 : 3 and مقیاس 1 : 25 000 keep «:»; every division ÷ / `\div`.
- **Angles, triangles:** زاویه‌های **مجاوره / متقابل به رأس / متناظر / متبادله** (as prs-2), قضیهٔ مجموع زاویه‌های داخلی, حاده‌الزاویه / قایم‌الزاویه / منفرجه‌الزاویه, مختلف الاضلاع / متساوی الساقین / متساوی الاضلاع, زاویهٔ قاعده, ساق, **قضیه‌های انطباق** with the Dari letters **ض ض ض، ض ز ض، ز ض ز، ض ض ز، ز ز ز** (spaced: with ZWNJ Vazirmatn still joins them; German sss … named once), **نامساوات مثلث**, شکل طرح (Planfigur, low), ثبوت (proof), اقلیدس / «اصول».
- **Area:** قاعده / ارتفاع (g, h), **شبه معین** (Drachenviereck, TG6 TOC, low as the glossary says), معین, ذوزنقه, محیط, **تجزیه / تکمیل** (Zerlegen / Ergänzen, low), آر، هکتار (jerib = 2000 m² named once).
- **Solids:** رأس / ضلع / سطح (as TG5), کثیرالسطوح (low), منشور قایم، منشور مثلثی، هرم، استوانه، مخروط، کره, قاعده / سطح جانبی (Mantel) / سطح بالایی, **تصویر مایل** (Schrägbild – the word of the gy5 widget quader5; «شکل فضایی» named once), نمای بالا / پیش‌رو / پهلو, شکل باز شده, مساحت تمام سطوح, مکعب واحد, پولیومینو / هگزومینو.
- **Everyday maths, chance:** راه‌های حل مسئله, منظم امتحان کردن, از آخر به اول کار کردن, به چیزهای معلوم برگرداندن · **تجربهٔ تصادفی**، نتیجه، جدول خط‌شماری، **فریکونسی مطلق / نسبی** (Afghan statistics loan word; Iranian فراوانی avoided; medium), گراف ستونی, احتمال / چانس, عادلانه (fair), سکه: **شیر / خط** (Kopf / Zahl), چرخ بخت, پونز, تقلبی (gezinkt) · **اگر – پس**, **هر قدر – به همان اندازه** (je – desto), عکس (Umkehrung), مثال مخالف, شرط / نتیجه.
- **Games (os6 widgets):** تنگرام، توته (piece), مکعب سوما, برج هانوی، **حلقه** (disc), میله (peg), حرکت (move), پازل لغزنده، مهره (tile), خانهٔ خالی, بازی نیم، **چوب گوگرد** (match, Afghan; Iranian کبریت), کمپیوتر, دانهٔ تاس، **خال** (pip), مجموع خال‌ها, پرتاب.
- **Everyday words:** کتابچه، تکسی، کرایهٔ اساسی، کچالو، مسکه، تخم، آرد، ماست، آب میوه، شیریخ، کلچه، نل آب، مستری، پرزه، لاری، گز تکه (Elle), گروشن, کرد سبزی، برنده (terrace), کتاره، کلکین، دروازه، ورق جست، بند خاکی، چمن، قوطی کنسرو، قطی بوت، خیمه، بادبان، نمبر پلیت، نمبر بوت، الماری، طویله، موتر آب‌پاش. School subjects «ریاضی، ورزش، رسامی، دری». Names: زهرا، مریم، سمیرا، نرگس، پروانه، احمد، علی، فرید، یوسف.
- **Notation helper of this book:** a task-part list that is only formulas («a) $…$ &nbsp; b) $…$») is wrapped in `<bdi dir="ltr">` – otherwise the last KaTeX isolate after «e)» jumps to the far left of the right-to-left line (seen in lb1-1). Lists with Dari words stay as they are.


### prs-4 mathegy6-prs (Gymnasium 6)

Book prs-4 (GY 6, 25.12.2026). Structure terms as prs-2. Decisions of this book (and of `js/buch-prs/gy6.js`, whose widgets
OS 6 and OS 7 show too – the translators of mathe6/mathe7 should use the same words in their text):

- **Numbers:** اعداد کسری (gebrochene Zahlen, $\mathbb{Q}^+$), عدد تام only for "ganze Zahl"; ست، عنصر، ست فرعی (Menge, Element, Teilmenge, grade 7 «ست»), ساحهٔ اعداد (Zahlbereich, low), دیاگرام ست‌ها; lists and sets in TeX with semicolons $\{1;\ 2;\ 3\}$. The German "0 is natural" is said once («در مکتب‌های آلمان …»).
- **Decimals:** اعشاری **محدود** (endlich, low) / **متوالی** (periodisch, TG6 «کسر اعشاری متوالی»), دوره (Periode), خط دوره (Periodenstrich), مخرج اختصارشده.
- **Fractions:** مخرج مشترک (Hauptnenner), هم‌مخرج کردن (gleichnamig), **معکوس** (Kehrwert), اختصار ضربدری (über Kreuz kürzen), عدد مخلوط as prs-2.
- **Laws, equations:** خاصیت تبدیلی / اتحادی / توزیعی (Vertauschen, Verbinden, Verteilen = تبدیل، اتحاد، توزیع), ترتیب خودکار عملیه‌ها (Vorrangautomatik), معادله، **نامساوات** (Ungleichung), **متحول** (Variable, as prs-1), حل، امتحان (Probe), عملیهٔ معکوس (Umkehraufgabe), قرار دادن (einsetzen, as os5.js), صدق کردن (erfüllen/passen), پلان حل، شکل/نوار/جدول.
- **Zuordnungen (low – no Afghan source for grade 6):** **رابطه** (Zuordnung; تناظر avoided, it is symmetry here), **چندقیمتی / یک‌قیمتی / یک به یک** (mehrdeutig / eindeutig / eineindeutig), نمایش با تیرها (Pfeildarstellung), عنصر; with ← in Dari labels («شاگرد ← نام»: the arrow points from the right word to the left word; a Latin pair "t 2 → h 15" keeps →).
- **Frequencies:** **فریکونسی مطلق / نسبی** (absolute/relative Häufigkeit, low – Afghan statistics books use the loanword), آزمایش تصادفی، احتمال (Chance), سروی (Umfrage), سکه **شیر / خط** (Kopf / Zahl), دانهٔ تاس، چرخ بخت، جدول خط‌شماری.
- **Proportionality:** متناسب مستقیم / معکوس (direkt / indirekt proportional), خارج قسمت ثابت / حاصل ضرب ثابت (Quotienten-/Produktgleichheit), ضریب تناسب, **قاعدهٔ سه‌گانه** (Dreisatz, German word named once), گراف، منحنی، مبدأ؛ ÷ for every quotient ($y \div x$), ratios and scales keep «:».
- **Triangles:** **ثبوت** (Beweis), قضیه، تعریف، فرض / حکم (Voraussetzung / Behauptung), «اگر … آن وقت …», قضیهٔ زوایای داخلی، زاویهٔ خارجی، **انطباق‌پذیر** (kongruent), قضیه‌های انطباق **ض ض ض، ض ز ض، ز ض ز، ض ض ز، ز ز ز** (ض ضلع، ز زاویه; German sss, sws, wsw, SsW, www), شکل طرح (Planfigur), شرح ترسیم, نرم‌افزار هندسهٔ پویا; قضیهٔ زوایای قاعده، ساق / قاعده / رأس, رابطهٔ ضلع و زاویه, نامساوات مثلث; ناصف عمودی، ناصف‌الزاویه، ارتفاع، میانه؛ دایرهٔ محیطی / محاطی، نقطهٔ تقاطع ارتفاع‌ها، مرکز ثقل؛ خط اویلر. Points keep U, I, H, S.
- **Quadrilaterals, area:** متوازی الاضلاع (spelt as os6.js), معین (Raute), **شبه معین** (Drachenviereck, TG6 TOC, low), ذوزنقهٔ متساوی‌الساقین, خانهٔ چهارضلعی‌ها, منظم‌سازی, اصل برگشت (Rückführprinzip), اشکال مرکب، قاعده g، ارتفاع h (letters A, u of the German book kept). The kite toy is «گُدی‌پران».
- **Prisms:** منشور قایم، قاعده / سطح بالایی (Grund-/Deckfläche), **سطح جانبی / مساحت جانبی** (Mantel, M), مساحت سطوح (O, as prs-2), شکل باز شدهٔ جسم (Körpernetz), تصویر مایل, پرسپکتیو کاوالیر, منشور مثلثی / ذوزنقه‌ای / شش‌ضلعی؛ letters G, M, O, u, V kept. 1 لیتر = 1 دسی‌متر مکعب.
- **Pie charts:** دیاگرام دایره‌ای، حصه، قطاع دایره، حصهٔ مساحت / حجم.
- **Primes:** اعداد اولیه / غیر اولیه (مرکب), درخت اجزای ضربی (Faktorbaum), **ب.ق.م / ک.م.م** for ggT / kgV (abbreviations low; the full words are named once), مجموع ارقام, اعداد اولیهٔ دوگانه (as prs-2), **اعداد کامل** (vollkommen; not «تام», which is an integer here), **اعداد دوست (متحابه)** (befreundet; ثابت بن قره named in the aside), الگوریتم اقلیدس، اعداد مرسن.
- **Names, everyday:** فاطمه، مریم، زهرا، نرگس، سمیرا، پروانه، احمد، علی، فرید، یوسف; صنف 6 الف / 6 ب; تکسی، بایسکل، موتر، بس، تکت، کتابچه، پمپ، خرگوش، توته (Stück), تشله، شیریخ، قیف شیریخ، پونز، بند خاکی (Deich), سهٔ بام (Giebel), کلکین، کاشی، پرنتر، رنگمال، سفر صنفی. Money stays یورو.
- **Widgets (gy6.js):** slider values get a no-break space before the unit (no line break); a widget button is a flex box, so mengen6 writes ℕ / ℚ⁺ as letters (KaTeX in a button stands left to right of its Dari words); the units of the widgets are spelled out by gy6.js itself on the GY 6 pages (no gy5 there) – on the OS pages the gy5 rule has done it first, the result is the same.

### prs-5 mathe7-prs (Oberschule 7)

Decided 25.12.2026 (prs-5). Grade 7 = متوسطه: Latin letters for variables and points (x, A, B …) as the Afghan IS7–IS9 books,
said once on the start page; the German book's letters G, W, p, K, Z, A, u, V, O, M are kept and explained once where they appear.
(low) = my choice, no Afghan source seen.

- **Percent:** محاسبهٔ فیصد · Grundwert = **مقدار اصلی**, Prozentwert = **مقدار فیصدی**, Prozentsatz = **نرخ فیصدی** (low) · Dreisatz = قاعدهٔ سه‌گانه · die drei Grundaufgaben = سه سؤال اساسی · Promille = فی هزار · Kreisdiagramm = **گراف دایروی** · vermehrter / verminderter Grundwert = مقدار اصلیِ افزایش‌یافته / کاهش‌یافته · Faktor (growth) = ضریب · Rabatt = تخفیف · Skonto = تخفیف پرداخت نقد · Mehrwertsteuer = مالیات بر ارزش افزوده · netto / brutto = خالص / ناخالص · «um» / «auf» 20٪ = «به اندازهٔ» / «تا».
- **Interest (medium):** Zinsen = **ربح**, Zinssatz = نرخ ربح, Kapital = سرمایه, Zinseszins = ربح مرکب, einfache Verzinsung = ربح ساده, Jahres- / Tageszinsen = ربح سالانه / روزانه, Zinsjahr = سال ربح · Dispokredit = قرضهٔ اضافه‌برداشت · Girokonto = حساب جاری · auf Raten = به قسط · Tabellenkalkulation = جدول محاسباتی (مانند Excel), Zelle = خانه · Faustregel = قاعدهٔ سرانگشتی, 72er-Regel = قاعدهٔ 72. Money stays یورو (also after a widget formula: «$ یورو»).
- **Stochastics:** مبادی احتمالات و احصائیه · Zufallsversuch = تجربهٔ تصادفی · Ergebnis = نتیجه · Ergebnismenge = **ست نتیجه‌ها** (ست as IS7) · Ereignis = **حادثه**, Gegenereignis = حادثهٔ متمم, sicheres Ereignis = حادثهٔ حتمی · Laplace-Versuch = تجربهٔ لاپلاس · Urliste = لست اولیه · Strichliste = جدول خط‌شماری (prs-1) · absolute / relative Häufigkeit = **فریکونسی مطلق / نسبی** · Wahrscheinlichkeit = احتمال · Schätzwert = قیمت تخمینی · Simulation = شبیه‌سازی · Münze Kopf / Zahl = شیر / خط (K, Z kept in Ω) · Pasch = جفت · Glücksrad = چرخ بخت, Feld = خانه · Reißzwecke = پونز · Legostein = خشت لگو.
- **Rational numbers:** اعداد ناطق · Zahlengerade = محور اعداد · Gegenzahl = **عدد مقابل** (low) · Betrag = **قیمت مطلقه** · ganze Zahlen = اعداد تام · gebrochene Zahlen ℚ⁺ = اعداد کسری مثبت · Zahlbereiche = ست‌های اعداد, Teilmenge = زیرست · Quadrant = **ناحیه** (ناحیهٔ اول …, as IS8) · Vorzeichen = علامه, Vorzeichenregeln = قاعده‌های علامه · gegen den Uhrzeigersinn = خلاف جهت حرکت عقربه‌های ساعت · Spiegelpunkt = نقطهٔ منعکس · v. / n. Chr. = پیش از / بعد از میلاد.
- **Terms and equations:** Term = **افاده**, Termwert = قیمت افاده, Teilterm = جزء افاده, Rechenbaum = درخت محاسبه, Knoten = گره · Variable = متحول (prs-1) · Gleichung = معادله · Äquivalenzumformung = تبدیل معادل · Probe = امتحان · Verhältnisgleichung = **تناسب** · Formel umstellen = فورمول را (نسبت به …) تبدیل کردن · Wertetabelle = جدول قیمت‌ها · Klammer auflösen = رفع قوس · Rechengesetze = خاصیت‌های عملیه‌ها (تبدیلی، اتحادی، توزیعی ضرب بالای جمع) · Vorrangregeln = ترتیب عملیه‌ها · al-Chwarizmi = محمد بن موسی خوارزمی, الجبر / المقابله, «یک شیء و ده درهم».
- **Geometry:** Haus der Vierecke = خانهٔ چهارضلعی‌ها · Raute = معین · Drachenviereck = **شبه معین** (TG6 TOC; «شکل گُدی‌پران» added once; medium) · Trapez = ذوزنقه, gleichschenklig = متساوی الساقین · Planfigur = **خاکه** (low) · Konstruktionsbeschreibung = شرح ترسیم · konstruieren = ترسیم کردن · Winkelsumme = مجموع زاویه‌ها · n-Eck = n‌ضلعی, regelmäßig = منتظم, Innenwinkel = زاویهٔ داخلی · inhaltsgleich = هم‌مساحت, zerlegungsgleich = هم‌تجزیه (low) · Dreiecksungleichung = نامساوات مثلث · Gitterpunkt = نقطهٔ شبکه, Karopapier = کاغذ خانه‌دار.
- **Prisms:** منشور, gerades Prisma = منشور قایم · Grundfläche = قاعده, Deckfläche = سطح بالایی, Mantel = **سطح جانبی** · Schrägbild = شکل فضایی · Zweitafelbild = **نقشهٔ دونمایی** (نمای بالا / نمای پیش‌رو, Ordnungslinien = خطوط ربط; low) · Netz = شکل باز شده · Oberfläche = مساحت تمام سطوح · Dichte = **کثافت** (Afghan physics), Masse = کتله · Beton = **کانکریت** · Hohlkörper = جسم میان‌خالی · umbauter Raum = حجم ساختمان · Ecken / Kanten / Flächen = رأس / ضلع / سطح (TG5).
- **Tilings (Wahlbereich):** Parkett(ierung) = **کاشی‌کاری** (the tile work of Herat's Friday Mosque named in the hero), Kachel = کاشی, Schablone = قالب · Verschiebung = انتقال, Drehung = دوران · Escher = ام. سی. اِشر · Eidechse = کلپاسه.
- **Everyday:** موبایل، بتری، ستدیوم، چوکی، بایسکل، بس، موتر، تکسی، لفت، کتارهٔ زینه، کلکین، سفال بام، گُدی‌پران، قطی گوگرد، چوب ناجو (Fichte/Kiefer)، المونیم، پشک (Hund → cat), school subject Deutsch → دری. Names: مریم، احمد، فرید، لیلا، سمیرا، علی.
- **Notation helpers of this book:** negative numbers in the chapter text as TeX ($-8$), for one look with the formulas (a plain «−8» with U+2212 also stays «−۸» in a Dari line, tested); plain-text mappings «100 % → 250» as TeX `$100\,\%\to 250$`; a U+200E (&amp;lrm;) after the last formula of a task-label list that ends a paragraph («d) $9$&amp;lrm;؟»), else the label, its bracket and the formula are reordered («؟۹ (d»); `:` as division → `\div`, ratios and scales keep «:».

### prs-6 mathegy7-prs (Gymnasium 7)

Decided 25.12.2026 (prs-6). Grade 7: Latin letters for variables and points (said once on the start page, as prs-5); the German
letters G, W, p, M, O, u, e, k, f are kept and explained once where they appear. Also the words of `js/buch-prs/gy7.js`,
`gleichungen.js`, `daten.js` (prs-6 writes them for every Dari book: OS 7, OS 8, OS 9 show them too). (low) = my choice.

- **Circle:** خط خارجی (Passante, low) · مماس (Tangente) · خط قاطع (Sekante) · وتر (Sehne; also hypotenuse – context decides) · نقطهٔ تماس ·
  فاصلهٔ خط از مرکز · دایرهٔ محیطی / محاطی (as prs-4) · ناصف عمودی، ناصف‌الزاویه · قضیهٔ تالس، دایرهٔ تالس · زاویهٔ محاطی (Peripheriewinkel) ·
  زاویهٔ مرکزی · چهارضلعی محاطی (Sehnenviereck) · قوس.
- **Proof:** قضیه، تعریف، فرض / حکم (as prs-4), عکس قضیه (Umkehrung), «اگر – آن وقت», «فقط و فقط وقتی که» (genau dann, wenn),
  ثبوت مستقیم, مفکورهٔ ثبوت (Beweisidee, Afghan «مفکوره»), بیان کلی / بیان وجودی (All- / Existenzaussage, low), مثال مخالف (as prs-3),
  جدا کردن حالت‌ها (Fallunterscheidung).
- **Construction, problem solving:** خاکه (Planfigur, as prs-5), پلان ترسیم, شرح ترسیم, حل‌پذیری, دایرهٔ کمکی, مماس مشترک بیرونی ·
  کار از اول به آخر / از آخر به اول (vorwärts / rückwärts) · سؤال تعیینی / ثبوتی · تحلیل، پلان، حل و نوشتن، نگاه به گذشته (Pólya).
  WSW = ز ض ز (prs-4).
- **Rational numbers:** اعداد ناطق، عدد مقابل، قیمت مطلقه، علامه (Vorzeichen), علامهٔ عملیه (Rechenzeichen), قاعده‌های علامه (as prs-5) ·
  sets: ست، عنصر، **ست فرعی** (Teilmenge, as prs-4 – mathe7-prs writes «زیرست»), **تقاطع** (Schnittmenge), **اتحاد** (Vereinigung;
  Afghan, Iranian اشتراک / اجتماع avoided), ست خالی, دیاگرام ست‌ها, ساحه‌های اعداد · طاقت، طاقت‌نمای جفت / طاق، جذر مربع، غیر ناطق.
- **Equations:** معادله، متحول، ست حل L، تبدیل معادل، امتحان، رفع قوس، سؤال عبارتی، «فرض کنیم x …», ترازو / جعبه / وزنه ·
  تبدیل فورمول «نسبت به» (as prs-5) · step arrows between formulas in the Dari text are ← (right to left), `\big|\; \div 2` for ":2".
- **Percent:** مقدار اصلی / مقدار فیصدی / نرخ فیصدی, ضریب, «به اندازهٔ» / «تا», تخفیف, مالیات بر ارزش افزوده, خالص / ناخالص,
  تخفیف پرداخت نقد (Skonto), جدول محاسباتی (as prs-5) · **واحد فیصدی** (Prozentpunkt, low).
- **Diagrams:** گراف ستونی / خطی / دایروی (as prs-3/prs-5), گراف میله‌ای (Balkendiagramm), قطاع دایره, سروی, نشانهٔ تصویری, محور بریده‌شده.
- **Solids:** منشور، هرم، هرم ناقص (Pyramidenstumpf), رأس / ضلع / سطح (TG5), قاعده، سطح بالایی، سطح جانبی، مساحت تمام سطوح,
  شکل باز شده, **تصویر مایل** (Schrägbild – the word of the gy5/gy6 widgets; mathe7-prs lb4-2 writes «شکل فضایی»), **نقشهٔ دونمایی**,
  نمای پیش‌رو / نمای بالا (Aufriss / Grundriss), محور نماها x₁₂, خط ربط, صفحهٔ نما, طول حقیقی / اندازهٔ حقیقی (as prs-5) ·
  کثیرالسطوح، منتظم، اجسام افلاطونی, the five named by their faces with سطح: **چهارسطحی، مکعب (شش‌سطحی)، هشت‌سطحی، دوازده‌سطحی، بیست‌سطحی**
  (low; Iranian چهاروجهی … avoided) · قضیهٔ اویلر برای کثیرالسطوح‌ها · کتله، کثافت، چوب ناجو، شیشه، فولاد.
- **Widgets (gy7/gleichungen/daten):** units leave the TeX and follow spelled out («$v = 80$ کیلومتر فی ساعت», «گرام فی سانتی‌متر مکعب»);
  a «،» instead of "·" between two numbers in SVG labels (the middle dot looks like the Persian zero ۰); SVG labels that start with a digit
  in a right-to-left isolate (U+2067); مُد / میانه / اوسط, قیمت پرت (Ausreißer) for mittelwerte (OS 9); the diagramm7 voters مریم، احمد، فرید، زهرا.
- **Names, everyday:** مریم، احمد، زهرا، فرید، نرگس، سمیرا · بایسکل، بس، قطار، موتر، تکت، کتابچه، سفر صنفی، پول جیب، بیک پشتی، جاکت،
  پطلون، بوت، خیمه، گُوه (Keil), چهارراهی, اسکوتر برقی. Money stays یورو.

### prs-7 mathe8-prs (Oberschule 8)

Decided 25.12.2026 (prs-7). Grade 8 = متوسطه: Latin letters for variables and points as prs-5; the German book's letters (u, A, A_G,
A_M, O, V, D, W, L, k, i) are kept and named once where they appear. (low) = my choice, no Afghan source seen.

- **Terms:** Term = افاده, Termwert = قیمت افاده, gleichartige Glieder = **حدهای مشابه**, zusammenfassen = یکجا کردن, Klammern auflösen =
  رفع قوس, Plus-/Minusklammer = قوس با علامهٔ جمع / تفریق, gleichwertig = **معادل**, ausmultiplizieren = ضرب کردن در قوس, ausklammern =
  بیرون کشیدن جزء ضربی مشترک (low), Gegenbeispiel = مثال مخالف, Malpunkt = علامهٔ ضرب.
- **Equations:** Äquivalenzumformung = تبدیل معادل, keine / unendlich viele Lösungen = هیچ حل / بی‌نهایت حل, Lösungsmenge $L$ = ست حل,
  Aussage wahr / falsch = حکم درست / نادرست, Formel umstellen nach … = فورمول را نسبت به … تبدیل کردن, Sachaufgabe = سؤال عبارتی.
- **Functions (low – no Afghan grade 8 source):** Funktion = **تابع**, eindeutig = یک‌قیمتی (as gy6.js), Argument = **متحول مستقل**
  (آرگومنت named once), Funktionswert = قیمت تابع, Definitionsbereich $D$ = **ساحهٔ تعریف**, Wertebereich $W$ = **ساحهٔ قیمت‌ها**,
  Pfeildiagramm = دیاگرام تیری, Wortvorschrift = قاعدهٔ لفظی, proportionale / lineare Funktion = تابع متناسب / خطی, Ursprungsgerade =
  خط مستقیم گذرنده از مبدأ, Steigung = **میل** (Iranian شیب avoided), Steigungsdreieck = مثلث میل, y-Achsenabschnitt = **عرض از مبدأ**,
  Nullstelle = **صفر تابع**, Punktprobe = امتحان نقطه, Achsenschnittpunkt = نقطهٔ تقاطع با محور.
- **Linear systems:** lineares Gleichungssystem = سیستم معادله‌های خطی, Gleichsetzungs- / Einsetzungs- / Additionsverfahren =
  **روش برابر قرار دادن / روش تعویض / روش جمع** (low), Lösbarkeit = قابلیت حل, Tarif = **تعرفه**, Grundgebühr / Grundpreis = فیس اساسی,
  Carsharing = موتر اشتراکی, Mietwagen = موتر کرایی.
- **Circle, cylinder:** Sehne = **وتر دایره** (Hypotenuse stays وتر), Sekante = قاطع, Tangente = مماس, Passante = **خط بیرونی** (low),
  Berührpunkt = نقطهٔ تماس, Satz des Thales = قضیهٔ تالس, Thaleskreis = دایرهٔ تالس, Umkehrung = عکس قضیه, Kreiszahl = عدد دایره,
  Kreisring = **حلقهٔ دایروی**, Rosette = گل‌نقش, Blatt = گلبرگ, Kreiszylinder = **استوانهٔ دایروی** (the photo alt of konservendose
  says «استوانهٔ دایره‌ای» – one of the two should go), Hohlzylinder = استوانهٔ میان‌خالی, Mantel = سطح جانبی, Schrägbild = **تصویر مایل**
  (the word of gy5/gy6.js; «شکل فضایی» named once), Ellipse = بیضوی, Dichte = کثافت, Masse = کتله, Stahl = فولاد.
- **Similarity:** ähnlich = متشابه, Ähnlichkeit = تشابه, zentrische Streckung = **تجانس** («کش کردن از یک مرکز» added), Streckfaktor =
  ضریب تجانس, Zentrum = مرکز, Bildpunkt = نقطهٔ تصویر, Maßstab = مقیاس, Hauptähnlichkeitssatz = قضیهٔ اصلی تشابه, kongruent =
  انطباق‌پذیر, Kongruenzsätze ض ض ض، ض ز ض، ز ض ز، ض ض ز (as prs-4), Riese = دیو.
- **Chance:** Zufallsversuch = تجربهٔ تصادفی, Ereignis = حادثه, Gegenereignis = حادثهٔ متمم, Gesetz der großen Zahlen = قانون اعداد بزرگ,
  Baumdiagramm = **دیاگرام درختی**, Pfadregeln = قاعده‌های مسیر (Produkt- / Summenregel = قاعدهٔ ضرب / جمع), mit / ohne Zurücklegen =
  **با پس گذاشتن / بدون پس گذاشتن** (low), (un)abhängig = مستقل / وابسته, Zählprinzip = اصل شمارش, Fakultät = فاکتوریل, Urne = ظرف,
  Galtonbrett = تختهٔ گالتن, Münze Wappen / Zahl = شیر / خط, Los / Niete = تکت لاتری / پوچ.
- **Everyday:** Kaltmiete = کرایهٔ خالص, Warmmiete = کرایه با مصارف جانبی, Nebenkosten = مصارف جانبی, Abschlag = پیش‌پرداخت (ماهانه),
  Nachzahlung = پرداخت باقی‌مانده, Guthaben = اضافه‌پرداخت, Arbeitspreis = قیمت مصرف, Zählerstand = عدد میتر, kWh = **کیلووات ساعت**,
  Mehrwertsteuer = مالیات بر ارزش افزوده, Skonto = تخفیف پرداخت نقد, Ratenkauf = خرید قسطی, Rate = قسط, Anzahlung = پیش‌پرداخت,
  Verschnitt = ضایعات, Laminat = لمینیت, Eimer = سطل, Estrich = سمنت کف (low), Sack = بوجی, Bad = تشناب.
- **Bicycle:** Reifen = تایر, Felge = رینگ, Zoll = انچ, Kettenblatt = **چرخ‌دندهٔ پیشرو**, Ritzel = **چرخ‌دندهٔ عقب**, Kette = زنجیر,
  Übersetzung = نسبت انتقال, Trittfrequenz = دور پایدل در دقیقه, Kurbelumdrehung = دور پایدل, Gang = گیر, Rahmenhöhe = ارتفاع چوکات,
  Hochrad = بایسکل چرخ‌بلند, Laufmaschine = ماشین دویدن.
- **Names:** مریم، زهرا، فاطمه، نرگس، سمیرا، لیلا، احمد، علی، فرید; Mia of wegzeit8 = **مینا** in the chapter text (gy8 should say the same).
- **Notation helpers of this book:** task-part lists of formulas in `<bdi dir="ltr">`; units leave the chapter formulas («$A = 30$ سانتی‌متر
  مربع»); a Dari word **inside** a formula (`\text{دو شش}`, the units in the os8 table cells) gets a left-to-right mark (`&lrm;` /
  U+200E) after it, as a precaution only: in a test KaTeX kept the order of "67,2 متر مربع ÷ 7 ≈ 9,6" also without it; plain-text arrows in right-to-left cells and lines are «←».

### prs-8 mathegy8-prs (Gymnasium 8)

Decided 25.12.2026 (prs-8). Grade 8 = متوسطه: Latin letters for variables and points as prs-5 (said once on the start page). The
words of `js/buch-prs/funktionen.js`, `stochastik.js`, `lgs.js` and the prs-8 blocks of `gy8.js` and `spiele.js` (also shown by
mathe8 and mathe9) follow this list. (low) = my choice, no Afghan source seen.

- **Terms (prs-5 kept):** افاده، متحول، درخت محاسبه، گره، جزء افاده · Summe / Differenz / Produkt / Quotient / Potenz = حاصل جمع / حاصل تفریق / حاصل ضرب / خارج قسمت / طاقت (+ جزء جمع، مفروق منه، مفروق، جزء ضربی، مقسوم، مقسوم علیه، قاعده، طاقت‌نما) · Platzhalter / Unbekannte / Veränderliche = جانشین / مجهول / کمیت تغییرپذیر (low) · Name, Wert, Bedeutung = نام، قیمت، معنا · äquivalent = معادل · einsetzen = قرار دادن · gleichartige Glieder zusammenfassen = جمع کردن حدهای مشابه · ausmultiplizieren = رفع قوس · ausklammern = بیرون کشیدن عامل مشترک · Malpunkt = علامهٔ ضرب.
- **Binomial formulas, equations:** binomische Formel = **فورمول دوحده‌ای** (Binom = دوحده‌ای; Afghan books: یک‌حده‌ای، کثیرالحدود; medium) · Äquivalenzumformung = تبدیل معادل · Lösungsmenge = ست حل ($L = \{3\}$) · Ungleichung = نامساوات · in Faktoren zerlegen = تجزیه به اجزای ضربی · Widerspruch = تناقض · CAS stays; the German spreadsheet functions are given in English (RANDBETWEEN, SLOPE, INTERCEPT) with the German name in brackets.
- **Probability:** as prs-5 (تجربهٔ تصادفی، نتیجه، حادثه، ست نتیجه‌ها $\Omega$، حادثهٔ حتمی / ناممکن / متمم، فریکونسی مطلق / نسبی، احتمال، تجربهٔ لاپلاس، شیر / خط with W, Z kept) · Vereinigung / Durchschnitt / Differenz (sets) = **اتحاد / تقاطع / تفاضل** (IS7 sets) · unvereinbar = ناسازگار (low) · Venn-Diagramm = دیاگرام ون · Additionssatz = قضیهٔ جمع · de Morgan = قاعدهٔ دمورگان · Urne = **ظرف**, Kugel = **مهره**, Zurücklegen = **برگرداندن** (mit / ohne) (low) · Baumdiagramm = دیاگرام درختی · Pfadregel = قاعدهٔ مسیر (Produktregel = قاعدهٔ ضرب، Summenregel = قاعدهٔ جمع) · unabhängig / abhängig = مستقل / وابسته · Reihenfolge = ترتیب · Variation / Permutation / Kombination = ترتیب / پرموتیشن / ترکیب (low) · Fakultät = فکتوریل · Zufallsgröße = متحول تصادفی · Augenzahl / Augensumme = تعداد خال / مجموع خال‌ها · Pasch = جفت.
- **Functions:** Funktion = **تابع** · eindeutig = یک‌قیمتی (prs-4) · Definitionsbereich / Wertebereich = **ساحهٔ تعریف / ساحهٔ قیمت‌ها** · Funktionswert = قیمت تابع · unabhängige / abhängige Variable = متحول مستقل / وابسته · Senkrechten-Test = امتحان خط قایم · monoton steigend / fallend = صعودی / نزولی · Nullstelle = **صفر تابع** · Hoch- / Tiefpunkt = **نقطهٔ اعظمی / اصغری**, Extrema = اکستریمم‌ها · achsen- / punktsymmetrisch = متناظر محوری / مرکزی · periodisch = متناوب · Asymptote = مجانب · Parabel / Hyperbel = پارابول / هایپربول (low) · Weg-Zeit-Diagramm = گراف مسافه–زمان · "Zeit ↦ Entfernung" in Dari text «زمان ↤ فاصله» (arrow as prs-3).
- **Linear functions:** Gerade = خط مستقیم · Anstieg / Steigung = **میل** · y-Achsenabschnitt = **عرض از مبدأ** (medium) · Differenzenquotient = خارج قسمت تفاضل‌ها · Steigungsdreieck = مثلث میل · Regressionsgerade = خط رگرسیون · Bestimmtheitsmaß = ضریب تعیین · Methode der kleinsten Quadrate = روش کمترین مربع‌ها · Messreihe / Messpunkt = سلسلهٔ اندازه‌گیری / نقطهٔ اندازه‌گیری.
- **Systems:** lineares Gleichungssystem = **سیستم معادلات خطی** · Einsetzungs- / Gleichsetzungs- / Additionsverfahren = **روش تعویض / روش مساوی‌سازی / روش جمع** (low; Afghan «طریقهٔ تعویضی» seen in older books, not verified) · Schnittpunkt / Schnittwinkel = نقطهٔ تقاطع / زاویهٔ تقاطع · identisch = منطبق · orthogonal = عمود · vollständige Fallunterscheidung = تفکیک کامل حالت‌ها · grafisch / rechnerisch = گرافیکی / محاسبوی · Modellieren = مدل‌سازی.
- **Similarity:** zentrische Streckung = **تجانس مرکزی** (low), Streckzentrum / Streckfaktor = مرکز تجانس / ضریب تجانس, strecken = تجانس دادن, Bildpunkt = نقطهٔ تصویر · Vergrößerung / Verkleinerung = بزرگ‌سازی / کوچک‌سازی · winkel- / geraden- / parallelentreu = زاویه / خط مستقیم / موازی بودن را حفظ می‌کند · Strahlensätze = قضیه‌های نیم‌خط‌ها (German word named once) · Ähnlichkeit / ähnlich = **تشابه / متشابه** · Hauptähnlichkeitssatz = قضیهٔ اصلی تشابه · Hilfsfigur = شکل کمکی · Försterdreieck = مثلث جنگلبان (low) · Maßstab 1 : 50 = مقیاس, ratios keep «:» · Storchschnabel = پانتوگراف · DGS = نرم‌افزار هندسه (GeoGebra Dilate, German Streckung named).
- **Heuristics, simulation:** heuristische Strategien = **ستراتیژی‌های حل مسئله** · Vorwärts- / Rückwärtsarbeiten = کار از اول به آخر / از آخر به اول · Lösungsplan = پلان حل · Teilziel = هدف فرعی · Skizze = خاکه (prs-5) · präsentieren = ارائه کردن · strukturgleich = **هم‌ساختار** (low) · Zufallszahl / Zufallsziffer = عدد / رقم تصادفی · Monte-Carlo-Methode = روش مونت کارلو · Ziegenproblem = مسئلهٔ بزها · Sammelbild / Tüte / Album = کارت / پاکت / البوم · Pseudozufall = تصادف ساختگی.
- **Everyday, names:** مریم (Mia of the widget wegzeit8 too), لیلا (Lena), احمد (Tom, Max), فرید (Tim, Ben), یوسف (Jonas), سمیرا (Lisa) · تکت سینما، پاپ‌کورن، بستهٔ موبایل، سفر صنفی، مهمان‌خانهٔ جوانان، باشگاه ورزشی، کرد، باغچه، ساجق، تی‌شرت، پتلون، بوت، شیریخ‌فروشی، قیف شیریخ، لاتری «6 از 49»، دستهٔ ورق اسکات (دل، غلام، بی‌بی، شاه، تک)، سرپوش بوتل، خشت لگو، پونز، قرقاول، خرگوش، مرغ، حویلی، موترسایکل، پارکینگ، وان، اطفائیه‌چی، نیروسنج فنری، ستدیوم، دریا (river) · Kirche (lb4-2 task 18) = ساختمان تاریخی.
- **Notation helpers of this book:** points and ordered pairs in TeX `(2;\ 5)`; `\div` for every division (ratios and scales keep «:»); task-part lists of formulas in `<bdi dir="ltr">`; units outside TeX («$54$ سانتی‌متر مربع»); no Dari word inside a widget formula (gy8.js takes the units out); `P(\text{…})` with a Dari word inside the chapter TeX is fine (one right-to-left run).

### prs-9 mathe9-prs (Oberschule 9)

Decided 25.12.2026 (prs-9). Grade 9 = the last grade of متوسطه: Latin letters for variables and points as prs-5, and
sin, cos, tan as the German book. New source for this block: **IS9** (Dari student book grade 9, MoE 1398, text layer read
after NFKC normalisation) – it settles the trigonometry and the quadratic equation. (low) = my choice, no Afghan source seen.

- **Pythagoras (IS9):** قضیهٔ فیثاغورث · Hypotenuse = **وتر** · Kathete = **ضلع قایم** (glossary) · Gegenkathete / Ankathete =
  **ضلع مقابل / ضلع مجاور** (IS9: «ضلع مقابل زاویهٔ حاده»، «ضلع مجاور») · Umkehrung = **عکس قضیه** · pythagoreisches
  Zahlentripel = سه‌تایی فیثاغورثی (low) · Kathetensatz / Höhensatz = قضیهٔ ضلع قایم / قضیهٔ ارتفاع (low) · Thaleskreis =
  دایرهٔ تالس · Stützdreieck / Hilfsdreieck = **مثلث کمکی** · Hilfslinie = خط کمکی · Zwölfknotenschnur = ریسمان دوازده‌گره ·
  Zoll = انچ · Leiter = **زینه** (IS9) · Schulhof = حویلی مکتب.
- **Trigonometry (IS9):** Sinus, Kosinus, Tangens = **ساین، کوساین، تانجانت** (IS9 also «کوتانجانت»; Iranian سینوس،
  کسینوس، تانژانت avoided) · Seitenverhältnisse = **نسبت‌های مثلثاتی** (named once) · Umkehrtaste = دکمهٔ معکوس ·
  Steigung = **میلان**, Steigungswinkel = زاویهٔ میلان, Steigung in Prozent = میلان به فیصد · Höhenwinkel / Tiefenwinkel =
  زاویهٔ ارتفاع / **زاویهٔ انحطاط** (low) · waagerecht = افقی · Antwortsatz = جملهٔ جواب · Teilprobleme = سؤال‌های کوچک‌تر ·
  Rampe = سرازیری · Spannseil = سیم کششی · Satteldach = بام دوطرفه, First(höhe) = ارتفاع بام, Sparren = تیر بام, Giebel =
  سهٔ بام (prs-4) · Drachen = گُدی‌پران · the history of the word: «جیب» (Arabic / old Persian books) named in lb1-2.
- **Solids:** Pyramide = **هرم**, quadratische Pyramide = هرم مربع‌القاعده, gerade = قایم · Spitze = رأس · Grundkante =
  ضلع قاعده · Seitenkante = **ضلع جانبی** (Kante = ضلع, TG5) · Seitenhöhe $h_s$ = **ارتفاع سطح جانبی** (low) · Körperhöhe =
  ارتفاع جسم · Seitenfläche = سطح جانبی, Mantel = سطح جانبی $M$, Oberfläche = مساحت تمام سطوح $O$ (prs-1/5; for the sphere
  «مساحت سطح») · Netz / Schrägbild / Zweitafelbild / Grundriss / Aufriss = شکل باز شده / شکل فضایی / نقشهٔ دونمایی / نمای
  بالا / نمای پیش‌رو (prs-5) · Kreiskegel = **مخروط دایروی**, Mantellinie = **مولد**, Kreisausschnitt = قطاع دایره,
  Mittelpunktswinkel = زاویهٔ مرکزی, Öffnungswinkel = زاویهٔ رأس (low) · Kugel = کره, Halbkugel = نیم‌کره, Zylinder =
  استوانه, Kegelstumpf = مخروط ناقص · Kubikwurzel = **جذر مکعب** · Dichte = کثافت, Masse = کتله, Beton = کانکریت (prs-5) ·
  zerlegen / ergänzen = تقسیم کردن / تکمیل کردن, Bohrung = سوراخ, Werkstück = پرزه · the letters G, M, O, V, $V_Z$, $V_K$,
  $V_H$, $A_G$ of the German book stay.
- **Quadratic functions:** quadratische Funktion = **تابع درجهٔ دوم** · Parabel = **پارابول** (Iranian سهمی avoided; no
  Afghan source for grade 9, medium) · Normalparabel = پارابول نورمال (low) · Scheitelpunkt = **رأس** · Scheitelpunktform /
  Normalform = شکل رأس / شکل نورمال (low) · quadratische Ergänzung = **تکمیل مربع** (IS9 «طریقهٔ تکمیل مربع») · Streckfaktor =
  ضریب کشش, gestreckt / gestaucht = کشیده / فشرده, Verschiebung = انتقال (low) · nach oben geöffnet = دهانه به طرف بالا باز ·
  Definitionsbereich / Wertebereich = ساحهٔ تعریف / **ساحهٔ قیمت‌ها** · fallend / steigend = نزولی / صعودی · Hoch- /
  Tiefpunkt, Maximum / Minimum = نقطهٔ **اعظمی / اصغری** (Afghan; «(ماکزیمم / مینیمم)» added once) · Nullstelle = **صفر
  تابع** · Symmetrieachse = محور تناظر · binomische Formel = فورمول مربع دوجمله‌ای (low) · Wertetabelle = جدول قیمت‌ها.
- **Quadratic equations (IS9):** quadratische Gleichung = **معادلهٔ درجهٔ دوم** (IS9 «معادلات یک مجهولهٔ درجه دوم») · Lösung =
  **حل** (IS9 «حل (جذر)») · Lösungsmenge = ست حل, $L = \{\,\}$ · Lösungsformel = **فورمول حل**; IS9 calls the general formula
  for $ax^2 + bx + c = 0$ **«فورمول محمد بن موسی»** with $\Delta = b^2 - 4ac$ – said in lb3-2 (le2 aside and excursion),
  the German $D = (\tfrac{p}{2})^2 - q$ stays ($\Delta = 4D$ for $a = 1$) · Diskriminante = دیسکریمینانت (low; IS9 writes only Δ) ·
  Fallunterscheidung = بررسی حالت‌ها · ausklammern = بیرون کشیدن جزء ضربی مشترک · Vieta = ویت · Schnittpunkt = نقطهٔ تقاطع,
  berühren = تماس داشتن · Sachproblem = سؤال عبارتی · al-Chwarizmi = محمد بن موسی خوارزمی, الجبر.
- **Golden ratio (elective, k 'انتخابی', lb 'بخش انتخابی' as prs-5; the German "Wahlpflichtbereich" not translated
  separately):** goldener Schnitt = **نسبت طلایی**, golden teilen = تقسیم طلایی, goldene Zahl = عدد طلایی Φ, goldenes Rechteck =
  مستطیل طلایی, Pentagramm = **ستارهٔ پنج‌پر**, Spirale = مارپیچ, Teilungspunkt = نقطهٔ تقسیم, Ganzes / größerer / kleinerer
  Teil = کل / قسمت بزرگ‌تر / قسمت کوچک‌تر, Fibonacci-Folge = رشتهٔ فیبوناچی, Quotient = خارج قسمت, Kiefernzapfen = قوزهٔ ناجو,
  Sonnenblume = گل آفتاب‌پرست. Ratios keep «:», a division is ÷ ($10 \div 1{,}618$).
- **Statistics:** Mittelwert (arithmetisches Mittel) = **اوسط (اوسط حسابی)** (prs-1/2) · Zentralwert (Median) = **میانه** ·
  Modalwert = **مود** · Spannweite = **ساحهٔ تغییرات** (low) · "die drei Mittelwerte" = سه شاخص مرکزی (low) · Ausreißer =
  قیمت دورافتاده (low) · streuen = پراکنده بودن · absolute / relative Häufigkeit = فریکونسی مطلق / نسبی (prs-3/4/5) ·
  Säulen- / Linien- / Kreisdiagramm = گراف ستونی / خطی / دایروی · Häufigkeitstabelle = جدول فریکونسی, Urliste = لست اولیه,
  Strichliste = جدول خط‌شماری · Umfrage = سروی (prs-4), Fragebogen = پرسش‌نامه, Suggestivfrage = سؤال تلقینی, Datenschutz =
  حفاظت معلومات · German school grades named once (1 best, 6 weakest). The daten / gy7 widgets are prs-6's: their words
  (Mittelwert, Zentralwert, Modalwert; the names of the election in diagramm7) should match these – see the report.
- **Names, everyday:** مریم، زهرا، لیلا، احمد، علی، فرید; classes «9 الف / 9 ب» · تلویزیون، موبایل، طیاره، سرک، برج آب، سیلو،
  ستون اعلانات، نل کانکریتی، کوشک باغ، گلدان، قیف شیریخ، کلاه جشن، تودهٔ ریگ، توپ فوتبال، تشله، پینگ‌پانگ، فولاد، برنج زرد
  (Messing)، سنگ کاغذ، پاکت چای، خیمه، میخ خیمه، برج دریایی، بند خاکی، سرسره، چوکات، الماری، کارت بانکی. Money stays یورو.
- **Notation helpers of this book:** formula-only task lists in `<bdi dir="ltr">` (as prs-3); points $P(2;\ 4)$ also in
  every set of the chapter text; lists of numbers with «،» and of decimals with «؛». Widgets (os9.js): every unit spelled out
  by one rule that runs last on the OS 9 pages (slider values with U+00A0, units out of the formula); **SVG text runs left to
  right**, so an SVG label with a number or a Latin letter next to a Dari word sits in a right-to-left isolate U+2067 … U+2069
  («12 متر», «گروه A»), and the trigo side labels put the letter first («a ضلع مقابل» reads «ضلع مقابل a» from the right).

### prs-10 mathegy9-prs (Gymnasium 9)

Decided 25./26.12.2026 (prs-10). Grade 9 = last grade of متوسطه: Latin letters as prs-5, sin/cos/tan as prs-9. Also the words of the
prs-10 blocks of `js/buch-prs/geometrie.js`, `daten.js`, `gleichungen.js`, `zahlen.js` (mathegy9, mathegy10 komplex). (low) = my choice.

- **Powers and roots:** Potenz = طاقت, Exponent = طاقت‌نما, Basis = قاعده, potenzieren / radizieren = به طاقت رساندن / جذر گرفتن,
  n-te Wurzel = جذر n-ام, dritte Wurzel = جذر سوم (جذر مکعب) · Potenzgesetze = **قاعده‌های طاقت** · Permanenzprinzip = اصل دوام (low) ·
  Wurzelgleichung = معادلهٔ جذری · Scheinlösung = **حل کاذب** (low) · Definitionsmenge = ست تعریف · irrational = غیر ناطق ·
  reelle Zahlen = **اعداد حقیقی** · Zahlenbereich = ساحهٔ اعداد (prs-6) · nicht abbrechend / periodisch = نامختوم / متوالی ·
  Faltung = قات کردن · Mond = مهتاب · Fadenpendel = **رقاصک** (Afghan physics) · Lichtjahr = سال نوری · Sechzigersystem = سیستم شصتی.
- **Power functions:** تابع طاقتی · achsensymmetrisch zur y-Achse / punktsymmetrisch zum Ursprung = **نسبت به محور y متناظر محوری /
  نسبت به مبدأ متناظر مرکزی** · Polstelle = **قطب** (low), mit / ohne Vorzeichenwechsel = با / بدون تغییر علامه · Asymptote = مجانب
  (prs-8), senkrecht / waagerecht = عمودی / افقی · Polynom = **کثیرالحده**, Grad = درجه, ganzrationale Funktion = تابع ناطق تام (low) ·
  lokales Extremum = اکستریمم موضعی · Normalparabel = پارابول نورمال, Parabel n-ter Ordnung = پارابول درجهٔ n · Quadrat-Würfel-Gesetz =
  قانون مربع–مکعب · Lux = لوکس.
- **Parameters, quadratics:** strecken / stauchen / verschieben / spiegeln = کشیدن / فشرده کردن / انتقال دادن / منعکس کردن (Streckung =
  کشش) · Grundfunktion = تابع اساسی · Normalform / Scheitelpunktform / allgemeine Form = شکل نورمال / شکل رأس / شکل عمومی (prs-9) ·
  quadratische Ergänzung = تکمیل مربع · nach oben geöffnet = دهانه به طرف بالا باز · Schablone = قالب · Kettenlinie = **منحنی زنجیر** (low).
- **Quadratic equations, extrema:** Lösungsformel = فورمول حل (the IS9 name «فورمول محمد بن موسی» said in the lb1-4 excursion) ·
  Diskriminante = دیسکریمینانت · Fallunterscheidung = بررسی حالت‌ها · «genau eine» = **پوره یک** · Satz von Vieta = قضیهٔ ویت ·
  Nullproduktsatz = قضیهٔ حاصل ضرب صفر (low) · Zahlglied = حد ثابت · Extremwertaufgabe = **سؤال قیمت اکستریمم** · Zielgröße / Nebenbedingung
  = کمیت هدف / شرط جانبی (low) · Pferch = **آغل**, Zaun = کتاره (as the extremwert widget) · Einnahmen = عاید.
- **Circle, cylinder, sphere:** Kreisbogen = قوس دایره, Kreisausschnitt = قطاع دایره, Kreisring = حلقهٔ دایروی (prs-7), Mittelpunktswinkel =
  زاویهٔ مرکزی · Kreiszylinder = استوانهٔ دایروی, Kugel = **کره**, Kugeloberfläche = مساحت سطح · Dichte = کثافت, Masse = کتله · Blech = ورق
  فلزی · Unterlegscheibe = واشر · Satz von Cavalieri = قضیهٔ کاوالیری.
- **Pythagoras group:** گروه قضیه‌های فیثاغورث · Hypotenusenabschnitte = **قطعه‌های وتر** · Raumdiagonale = **قطر فضایی** · Quader =
  مکعب مستطیل · Beweis / Voraussetzung / Behauptung = ثبوت / فرض / حکم · indirekter Beweis = **ثبوت غیر مستقیم** · Widerspruch = تناقض ·
  genau dann, wenn = فقط و فقط وقتی که (prs-6) · pythagoreisches Tripel = سه‌تایی فیثاغورثی (prs-9) · Handwerker = استاکار.
- **Trigonometry (prs-9 kept):** مثلثات · ضلع مقابل / ضلع مجاور / وتر (in chapter TeX `\text{ضلع مقابل}`) · Steigung = میلان ·
  Höhen- / Tiefenwinkel = زاویهٔ ارتفاع / انحطاط · Gradmaß = اندازهٔ درجه · Grenzwert = **لیمیت** (low; prs-13 may decide otherwise) ·
  regelmäßiges n-Eck = n‌ضلعی منتظم, Vieleck = کثیرالاضلاع · eingeschlossener Winkel = زاویهٔ بین دو ضلع · the German mnemonic GAG-HHA
  replaced by «ساین = مقابل بر وتر …».
- **Pyramid, cone, surveying:** as prs-9 (هرم مربع‌القاعده، ضلع جانبی، ارتفاع سطح جانبی، مولد، مخروط دایروی) · Landvermessung =
  **نقشه‌برداری زمین** · Grundstück = **نمرهٔ زمین** · Maßband = فیتهٔ متر · Sandhaufen = تودهٔ ریگ · Kirchturmdach = بام نوک‌تیز یک برج.
- **Statistics:** Modalwert = **مُد** (the word of the daten widget mittelwerte; prs-9 text writes «مود») · Median = میانه · arithmetisches
  Mittel = اوسط حسابی · die drei Mittelwerte = سه شاخص مرکزی (prs-9) · Ausreißer = **قیمت پرت** (as the daten widget; prs-9 os9 writes
  «قیمت دورافتاده» – one of the two should go) · Spannweite = ساحهٔ تغییرات · Varianz = **واریانس** · Standardabweichung = **انحراف معیاری**
  (low) · Streuung / Streuungsmaß = پراکندگی / معیار پراکندگی · Klasse (statistics) = **دسته**, Klassenbreite = عرض دسته (low; صنف is the
  school class) · Histogramm = هستوگرام (gy8) · Nominal- / Ordinal- / metrische Skala = مقیاس اسمی / ترتیبی / متریک (low) ·
  Prozentpunkt = واحد فیصدی (prs-6) · Kelvin = کلوین · Bogenschützin = کماندار · the spreadsheet functions in English (AVERAGE, VAR.P,
  STDEV.P) with the German names in brackets (as prs-8) · Krimkrieg = جنگ کریمه, Lazarett = شفاخانهٔ نظامی, Typhus = محرقه.
- **Computing, money:** Tabellenkalkulation = جدول محاسباتی, Zelle = خانه · Miete / Kaltmiete / Nebenkosten = کرایه / کرایهٔ خالص / مصارف
  جانبی (prs-7) · Stromtarif = تعرفهٔ برق, Grundpreis = فیس اساسی · Glühlampe = گروپ رشته‌ای, LED-Lampe = گروپ LED · WG-Zimmer = اتاق در
  خانهٔ مشترک · Mietspiegel = جدول کرایه‌های شهر · Statistisches Landesamt = ادارهٔ احصائیه · Rechenuhr = ساعت حساب.
- **Golden ratio (elective, k «انتخابی»):** as prs-9 (نسبت طلایی، عدد طلایی Φ، مستطیل طلایی، ستارهٔ پنج‌پر، مارپیچ طلایی، رشتهٔ فیبوناچی)
  · goldenes Dreieck = مثلث طلایی · äußere Teilung = تقسیم بیرونی · Zirkel und Lineal = پرگار و خط‌کش · Drittel-Regel = قاعدهٔ یک سوم ·
  Rathaus = شاروالی · Euclid's «äußeres und mittleres Verhältnis» = «نسبت ذات وسط و طرفین».
- **Widgets (prs-10 blocks):** Zahlenbereiche / komplexe Zahl = ساحه‌های اعداد / **عدد مختلط**, Gaußsche Zahlenebene = مستوی اعداد گاوس,
  Betrag = قیمت مطلقه, Rechenart = عملیه, Ergebnis = جواب (one Dari per German: os5/gy6) · Schalter = سویچ, Lampe = گروپ, Treppenhaus =
  راه‌زینه (zahlen helpers) · the two towns of streuung = شهر ساحلی / شهر دور از بحر (Afghanistan has no sea) · units out of the widget
  formulas by rules anchored on each widget's own output (pythagoras, kreisteil, spitzkoerper, koerper), slider values «4,5 سانتی‌متر».
- **Names:** مریم، زهرا، سمیرا (Lisa) · classes «9 الف / 9 ب».

### prs-11 mathe10-prs (Oberschule 10)

Decided 25.12.2026 (prs-11). Grade 10 = صنف دهم (first grade of ثانوی / لیسه, said on the start page with the Realschulabschluss
after it); Latin letters for variables and points and sin, cos, tan as prs-9. Also the words of `js/buch-prs/os10.js` and of the
prs-11 blocks in `trigonometrie.js`, `spiele.js`, `finanz.js`, `exponential.js` (they serve mathegy10-prs too). (low) = my choice.

- **Triangles:** Sinussatz / Kosinussatz = **قضیهٔ ساین / قضیهٔ کوساین** (low; IS9 names the ratios only) · Gegenwinkel = زاویهٔ مقابل ·
  eingeschlossener Winkel = زاویهٔ بین دو ضلع · Korrekturterm = حد اصلاحی (low) · Winkelsumme = مجموع زاویه‌ها · Haus der Vierecke =
  خانهٔ چهارضلعی‌ها (prs-5) · Vieleck = **مضلع**, n-Eck = n‌ضلعی, regelmäßig = منتظم · Mittelpunktswinkel = زاویهٔ مرکزی · Umkreis =
  دایرهٔ محیطی · Höhe $h_c$ = ارتفاع $h_c$ · dreieckloeser: SSS … = ض ض ض … (prs-4/prs-9), "zwei Dreiecke" = حالت دوجوابی ض ض ز ·
  Satteldach / Giebel / First / Sparren = بام دوطرفه / سهٔ بام / نوک بام / تیر بام (prs-9) · Heron = هرون اسکندرانی, Aryabhata = آریابهاتا.
- **Functions:** Potenzfunktion = **تابع طاقتی** · Parabel / Hyperbel = پارابول / هایپربول (prs-8/9) · Asymptote = مجانب ·
  Polstelle = **قطب** (low) · umgekehrt proportional = متناسب معکوس · Monotonie = صعودی و نزولی بودن (یکنوایی named once) ·
  Exponentialfunktion = **تابع نمایی** · Wachstum / Zerfall = **رشد / زوال** (low) · Wachstumsfaktor = ضریب رشد · Anfangswert =
  قیمت آغازین · Halbwertszeit = **نیم‌عمر** · Bestand = مقدار, Schranke = حد, beschränkt / logistisch = محدود / لوجستیک (low) ·
  rekursiv / explizit = بازگشتی / صریح · Sinusfunktion = تابع ساین · Bogenmaß = **رادیان** · Einheitskreis = **دایرهٔ واحد** ·
  Amplitude = **امپلیتود** · Periode = **دوره**, periodisch = متناوب (prs-8) · Mittellinie / Mittellage = خط وسط · Funktionsklasse =
  نوع تابع · ganzrational / gebrochenrational = کثیرالحدودی / ناطق کسری (low) · logarithmisch = لوگاریتمی · Verknüpfung = عملیه,
  innere / äußere Funktion = تابع داخلی / خارجی · Rechenschieber = خط‌کش محاسبه (low) · Skizze = خاکه (prs-5).
- **Chance:** Zufallsgröße = متحول تصادفی (prs-8) · Erwartungswert = **قیمت متوقع** (low; Iranian امید ریاضی avoided) ·
  Wahrscheinlichkeitsverteilung = توزیع احتمال · fair = عادلانه · Gewinn (game) = **برد**, Einsatz = شرط (prs-8), Auszahlung = جایزه ·
  Standardabweichung = انحراف معیاری · Risiko = خطر · Simulation = شبیه‌سازی · Schätzwert = قیمت تخمینی · Gesetz der großen Zahlen =
  قانون اعداد بزرگ · Reihe / parallel (components) = پی‌درپی / موازی · Urne, Kugel, Zurücklegen = ظرف، مهره، برگرداندن (prs-8) ·
  Ergebnis (outcome) = نتیجه, but the word Ergebnis of gy6/os5 (a computed result) stays جواب.
- **Money:** Bruttolohn / Nettolohn = **معاش ناخالص / معاش خالص** · Lohnsteuer = مالیات معاش · Sozialabgaben = سهم بیمه‌های اجتماعی ·
  Arbeitgeberanteil = سهم کارفرما · Renten- / Kranken- / Pflege- / Arbeitslosenversicherung = بیمهٔ تقاعد / صحی / مراقبت / بیکاری ·
  Haushaltsplan = بودجهٔ خانه · Kaufkraft = قدرت خرید · Kredit = قرضه · Rate = قسط · Tilgung = بازپرداخت · Restschuld = قرض باقی‌مانده ·
  Annuitätendarlehen = قرضه با قسط ثابت, Annuität = قسط ثابت سالانه, Ratentilgung = بازپرداخت مساوی اصل قرض (low) · Sparplan = پلان
  پس‌انداز · effektiver Jahreszins = نرخ ربح مؤثر سالانه · Schuldenfalle = دام قرض · Dispokredit = قرضهٔ اضافه‌برداشت, Girokonto =
  حساب جاری, Zinseszins = ربح مرکب (prs-5) · Sparkasse = صندوق پس‌انداز.
- **Solids:** Kegelstumpf / Pyramidenstumpf = **مخروط ناقص / هرم ناقص** (prs-6/9), Stumpf = جسم ناقص · Mantellinie = مولد ·
  Spitzkörper = اجسام نوک‌دار · Achsenschnitt = مقطع محوری · Werkstück = پرزه · Dichte = کثافت, Beton = کانکریت (prs-5).
- **Surveying (elective):** Vermessung = **مساحی** (Afghan; سروی is Umfrage) · Försterdreieck = مثلث جنگلبان (prs-8) · Messrad = چرخ
  اندازه‌گیری · Peilstab = چوب نشانه‌گیری · Daumensprung = پریدن شست · Standlinie = خط قاعده · Höhenwinkel = زاویهٔ ارتفاع (prs-9) ·
  Nivellieren = ترازیابی · Triangulation = مثلث‌بندی · Strahlensatz = قضیهٔ نیم‌خط‌ها (prs-8).
- **Names, everyday:** مریم، احمد (Anna, Ben)، لیلا (Lea) · بازار جشن (Weihnachtsmarkt), جشن مکتب, قلک, موبایل / سمارت‌فون,
  تکت لاتری, سطل, گلدان, سرپوش چراغ, گادر, اکواریوم, چراغ ترافیک, کتاره, حوض, حویلی مکتب. Money stays یورو.
- **Notation helpers of this book:** formula-only and signed-number lists in `<bdi dir="ltr">` (as prs-3/prs-9); units out of the
  chapter TeX; points $P(2;\ 4)$; Dari never inside chapter TeX (P of "Summe 7" written in words). **Inline SVGs of a chapter** (lb4-2,
  lb4-3) get `dir="ltr"` on their `.b-svgbox` (a `dir` on the `<svg>` itself does nothing in Chrome) and Dari labels inside U+2067 …
  U+2069. Widget euro rules only where the strings of their own widget need them (a general "N € → N یورو" rule would change the
  euro sentences of other modules' phrases before they are looked up). Axis labels keep the "t به ساعت" pattern of gy8/funktionen.

### prs-12 mathegy10-prs (Gymnasium 10)

Decided 25.12.2026 (prs-12). Grade 10 = صنف دهم, the first grade of the لیسه (دورهٔ ثانوی): Latin letters for variables and points,
sin, cos, tan, lg, ln, log as the German book (said once on the start page). Also the words of the prs-12 blocks of
`js/buch-prs/funktionen.js`, `folgen.js` and `komplex.js` (GY 9, OS 10, GY 10, GY 11 show them). (low) = my choice, no Afghan source seen.

- **Growth (1.1):** Wachstum / Zerfall = رشد / زوال · linear / exponentiell / beschränkt / logistisch = خطی / نمایی / محدود / لوجستیک ·
  Bestand = موجودی · Schranke = سرحد (the bound of growth; for sequences کران) · Wachstumsfaktor = ضریب رشد · Halbwertszeit = **نیمه‌عمر** ·
  Verdopplungszeit = زمان دو برابر شدن · rekursiv / explizit = **بازگشتی / صریح** (low) · Exponentialfunktion = تابع نمایی · Anfangswert =
  قیمت آغازین · Extrapolation = اکستراپولیشن · GTR = ماشین حساب گرافیکی · Prozentpunkt = واحد فیصدی (prs-6).
- **Periodic (1.2):** periodisch = متناوب · Periode = **دوره** (prs-8) · Frequenz = فریکونسی, Hertz = هرتز · Amplitude = **دامنه** ·
  Mittellage = **سطح وسط**, Mittellinie (widget) = خط وسط · Bogenmaß / Gradmaß = **رادیان** (اندازهٔ رادیانی) / درجه · Einheitskreis =
  دایرهٔ واحد · gedämpfte Schwingung = نوسان میرا · Ebbe / Flut, Hoch- / Niedrigwasser = جزر / مد · Riesenrad = چرخ فلک بزرگ.
- **Random variables (2.1, 2.2; stochastik is prs-13's):** Zufallsgröße = **متحول تصادفی** (Afghan متحول, low) · Wahrscheinlichkeits-
  verteilung = توزیع احتمال · Stabdiagramm = دیاگرام میله‌ای · Histogramm = هیستوگرام · Pfadmultiplikations- / Pfadadditionsregel =
  قاعدهٔ ضرب / جمع مسیر · Treffer / Niete = موفقیت / ناکامی · genau / mindestens / höchstens = **پوره / حد اقل / حد اکثر** · mit / ohne
  Zurücklegen = با پس گذاشتن / بدون پس گذاشتن (prs-7) · Wappen / Zahl = شیر / خط with W, Z kept · Erwartungswert = **قیمت متوقع** (low) ·
  Varianz = واریانس · Standardabweichung = **انحراف معیاری** · fair = عادلانه · Einsatz / Auszahlung / Gewinn = پول بازی / پرداخت / برد ·
  Tombola = لاتری خیریه · Pasch = دو خال یکسان (جفت is "even" in the Afghan books).
- **Trigonometry (3.1, 3.2):** Sinussatz / Kosinussatz = **قضیهٔ ساین / قضیهٔ کوساین** · mehrdeutiger Fall = حالت مبهم · Umkreis = دایرهٔ محیطی ·
  the cases SSS, SWS, WSW, SWW, SSW, WWW = **ض ض ض، ض ز ض، ز ض ز، ض ز ز، ض ض ز، ز ز ز** (ض = ضلع، ز = زاویه, as prs-4) · Lösungsplan = پلان حل ·
  Höhenwinkel = زاویهٔ ارتفاع (prs-9) · Neigungswinkel = زاویهٔ میلان · Seitenhöhe / Seitenkante / Grundkante = ارتفاع سطح جانبی / ضلع جانبی /
  ضلع قاعده (prs-9) · Mantellinie = مولد, Öffnungswinkel = زاویهٔ رأس (prs-9) · Triangulation = مثلث‌بندی · Fluss = دریا, See = جهیل.
- **Functions (4.1–4.4):** Umkehrfunktion = **تابع معکوس**, umkehrbar = معکوس‌پذیر · Logarithmus = **لوگاریتم**, Zehnerlogarithmus = لوگاریتم
  اعشاری, natürlicher Logarithmus = لوگاریتم طبیعی · Logarithmengesetze = قوانین لوگاریتم · Basiswechsel = تبدیل قاعده · Exponentialgleichung =
  معادلهٔ نمایی · Verknüpfen / Verketten = **یکجا کردن / ترکیب** (low), innere / äußere Funktion = تابع داخلی / خارجی · Polstelle = **قطب** (low) ·
  Asymptote = مجانب · Funktionsklasse = دستهٔ تابع‌ها · ganzrational = **کثیرالحدود** · gebrochenrational = ناطق کسری (low) · Wurzelfunktion =
  تابع جذری · Steckbrief = **شناسنامهٔ تابع** (low) · Grundfunktion = تابع اساسی · Vielfachheit = مرتبهٔ تکرار · Vorzeichenwechsel = تغییر علامه ·
  Sattelpunkt = نقطهٔ زینی · Rechenschieber = خط‌کش محاسبه · Dezibel = دیسی‌بل, Richterskala = مقیاس ریشتر.
- **Sequences (4.5, folgen.js):** Zahlenfolge = **ترادف عددی** (Afghan, medium; prs-9 wrote «رشتهٔ فیبوناچی» – ترادف is the word of the
  Afghan upper grades) · Glied = **حد** · Grenzwert = **لمیت** (Afghan, medium; Iranian حد avoided because حد is the term) · arithmetisch /
  geometrisch = حسابی / هندسی · alternierend = متناوب‌العلامه · monoton steigend / fallend = صعودی / نزولی, streng = اکیداً · beschränkt = محدود,
  Schranke = **کران** · konvergent / divergent = متقارب / متباعد · Nullfolge = ترادف صفری · ε-Schlauch = نوار · Parameterdarstellung = شکل
  پارامتری · Halbachse = نیم‌محور · Ellipse = بیضوی (prs-7).
- **Interest (5):** Zins = **ربح** (finanz.js) · Zinseszins = ربح مرکب · Zinsfaktor = ضریب ربح · Kredit = قرضه · Tilgung = بازپرداخت ·
  Tilgungsplan = پلان بازپرداخت · Restschuld = قرض باقی‌مانده · Rate = قسط · Ratentilgung = بازپرداخت با اصل یکسان (low) · Annuitätentilgung =
  بازپرداخت با قسط یکسان, Annuität = قسط ثابت سالانه (low) · Dispositionskredit = اضافه‌برداشت · Barwert = ارزش فعلی · Inflation = تورم.
- **Complex numbers (W, komplex.js):** komplexe Zahl = **عدد مختلط** · imaginäre Einheit = واحد موهومی · Real- / Imaginärteil = قسمت حقیقی /
  قسمت موهومی · konjugiert = مزدوج · Betrag = قیمت مطلقه (prs-8) · Argument = **آرگومنت** (prs-7 spelling) · Gaußsche Zahlenebene =
  **صفحهٔ گاوس** (low) · Diskriminante = ممیز (prs-8) · Vieta = ویت.
- **Notation helpers of this book:** points and pairs `(2;\ 5)` also in dice pairs; lists of decimals with «؛»; formula-only task lists in
  `<bdi dir="ltr">`; ÷ for divisions (`65\,536 \div 256`); Dari inside chapter TeX only as `\text{…}` (Mittellage formula). Widgets: a seg
  label with a root («هرون (√2)») gets √2 in a left-to-right isolate (U+2066 … U+2069), and a slider label with brackets around a formula
  lost its bracket order in the right-to-left line («ضریب $b$، دوره …» without brackets).

### prs-13 mathegy11-prs (Gymnasium 11)

Decided 25.12.2026 (prs-13). Grade 11 = لیسه (صنف یازدهم), Grundkurs = **کورس اساسی** (Leistungskurs = کورس پیشرفته, named once on the
start page). Latin letters for variables, points and vectors as the German book; the German initials H, T, W (Hoch-/Tief-/Wendepunkt),
R, B (Rot/Blau) and T, N (Treffer/Niete) in the widgets stay and are named once in the chapter text. (low) = my choice, no Afghan source seen.
The words of `js/buch-prs/analysis.js`, `vektoren.js`, `gy11.js`, `numerik.js` and the prs-13 blocks of `lgs.js` and `stochastik.js` follow this list.

- **Limits, continuity:** Grenzwert = **لیمت** (links-/rechtsseitig = لیمت چپ / راست, Grenzwertsätze = قضیه‌های لیمت) · stetig / Stetigkeit =
  **متمادی / متمادیت** (Iranian پیوسته avoided), unstetig = غیرمتمادی, Unstetigkeitsstelle = نقطهٔ عدم متمادیت, Sprungstelle = نقطهٔ جهش ·
  Polstelle = **قطب** (low), Lücke / Loch = **سوراخ**, hebbar = قابل رفع · waagerechte / senkrechte / schiefe Asymptote = مجانب افقی / عمودی / مایل ·
  ganzrationale Funktion = تابع کثیرالحد, gebrochenrational = **تابع ناطق کسری** (low), Leitkoeffizient = ضریب پیشرو, Zählergrad = درجهٔ صورت ·
  Sättigungsgrenze = حد اشباع, beschränktes Wachstum = رشد محدود, Folge = رشته (prs-9), Knick = شکستگی, Treppenfunktion = تابع زینه‌ای.
- **Derivative:** Ableitung = **مشتق**, ableiten = مشتق گرفتن («مشتق بگیرید»), differenzierbar = مشتق‌پذیر, Ableitungsfunktion = تابع مشتق,
  f′ = «f پریم» · Änderungsrate = **میزان تغییر** (mittlere / momentane = اوسط / لحظه‌ای) · Differenzen- / Differentialquotient = خارج قسمت
  تفاضل‌ها / **خارج قسمت دیفرنسیالی** · Sekante = خط قاطع (prs-7), Tangente = مماس, Normale = خط نورمال, Berührpunkt = نقطهٔ تماس,
  Anstieg / Steigung = میل (prs-8) · h-Methode = روش h · Potenz- / Faktor- / Summen- / Produkt- / Kettenregel = قاعدهٔ طاقت / قاعدهٔ ضریب ثابت /
  قاعدهٔ جمع / قاعدهٔ ضرب / **قاعدهٔ زنجیری**, Quotientenregel = قاعدهٔ تقسیم · innere / äußere Funktion = تابع درونی / بیرونی, verkettet = مرکب ·
  Eulersche Zahl = عدد اویلر, Bogenmaß = رادیان, Umkehrfunktion = تابع معکوس, Stammfunktion = تابع اولیه.
- **Curve sketching:** Monotonie = صعودی و نزولی بودن, streng monoton = اکیداً صعودی / نزولی · Hoch- / Tiefpunkt = نقطهٔ اعظمی / اصغری (prs-8),
  Extrema = اکستریمم‌ها (lokal / global = نسبی / مطلق) · Wendepunkt = **نقطهٔ انعطاف** (low; Iranian عطف), Sattelpunkt = نقطهٔ زینی,
  Wendetangente = مماس در نقطهٔ انعطاف · Krümmung = انحنا, links- / rechtsgekrümmt = انحنای چپ / راست (خم رو به بالا / پایین) ·
  notwendige / hinreichende Bedingung = شرط لازم / کافی, Randwerte = قیمت‌های سرحدی · Intervall = **انتروال** (low) · Nullproduktsatz =
  قاعدهٔ حاصل ضرب صفر, Substitution = تعویض, doppelte Nullstelle = صفر مضاعف, Vielfachheit = تکرار · achsen- / punktsymmetrisch = متناظر
  محوری / مرکزی (prs-8).
- **Functions from conditions, optimisation, regression:** Funktionen nach Maß = **تابع‌های سفارشی** · Bedingung = شرط, Ansatz = شکل فرضی,
  Probe = امتحان · Extremwertproblem = مسئلهٔ قیمت اعظمی و اصغری, Zielfunktion = تابع هدف, Nebenbedingung = شرط جانبی · Residuum =
  باقیمانده, Bestimmtheitsmaß = ضریب تعیین (prs-8), Methode der kleinsten Quadrate = روش کمترین مربع‌ها, Überanpassung = انطباق بیش از حد,
  Extrapolation = اکستراپولیشن, Halbwertszeit = نیمه‌عمر · Rutsche = سرسره, Schachtel = جعبه, Dose = قوطی, Blech = ورق فلزی, Zaun = کتاره.
- **Matrices:** Matrix = **ماتریس** (low), Typ (m,n) = نوع $m \times n$ (a comma between the two numbers would read as a decimal comma; between
  two types the widget writes `\mathbin{\cdotp}`), Zeile / Spalte = سطر / ستون, Koeffizientenmatrix (erweitert) = ماتریس (توسعه‌یافتهٔ) ضریب‌ها,
  verkettet = هم‌خوان, Einheitsmatrix / Nullmatrix = ماتریس واحد / صفر · Zeilenumformung = عملیهٔ سطری, Stufenform = **شکل زینه‌ای** (low),
  Pivot = عنصر محوری, Gauß-Jordan-Verfahren = روش گاوس–جوردن · Drehmatrix = ماتریس دوران, Verflechtung = زنجیرهٔ تولید.
- **Numerical methods (elective, k 'انتخابی', lb «بخش انتخابی 2»):** Bisektion = **روش تنصیف** (low), Newton-Verfahren = روش نیوتن,
  Startwert / Startintervall = قیمت آغازین / انتروال آغازین, Iteration = تکرار, Zyklus = دور, Heron = هرون.
- **Vectors, lines, planes:** Vektor = **وکتور** (Afghan, not بردار) · räumliches Koordinatensystem = سیستم کمیات وضعیهٔ فضایی, Koordinatenebene
  = مستوی مختصاتی, Koordinate = مختصه · Ortsvektor = وکتور موقعیت, Verbindungsvektor = وکتور وصل‌کننده («نوک منفی پایه»), Betrag = طول,
  Gegenvektor = وکتور مخالف, Nullvektor = وکتور صفر, Einheitsvektor = وکتور واحد, Schwerpunkt = مرکز ثقل · linear (un)abhängig = وابسته /
  مستقل خطی, Linearkombination = ترکیب خطی, kollinear / komplanar = هم‌خط / هم‌مستوی · Gerade = خط مستقیم, Parameterform = شکل پارامتری,
  Stütz- / Richtungsvektor = وکتور تکیه / وکتور جهت, Punktprobe = امتحان نقطه, Spurpunkt = **نقطهٔ اثر** (low) · identisch / parallel /
  schneidend / windschief = منطبق / موازی / متقاطع / **متنافر** · Ebene = **مستوی**, Spannvektoren = وکتورهای سازنده (low), Koordinatenform
  (parameterfrei) = شکل مختصاتی (بدون پارامتر), Achsenabschnitt(sform) = (شکل) قطعه‌های محوری, Spurdreieck = مثلث اثر, Durchstoßpunkt =
  نقطهٔ عبور, Normalenvektor = وکتور نورمال. Points with three coordinates $P(1;\ 2;\ 3)$, vector rows $(3;\,-2;\,2)$ as the German book.
  **Scalar product:** the German $\circ$ (`\circ`) stays; `\cdot` would be drawn as × on the Dari pages and read as a cross product.
- **Probability:** as prs-8 (ظرف، مهره، برگرداندن، دیاگرام درختی، قاعدهٔ مسیر، حادثهٔ متمم، ناسازگار، متحول تصادفی) · Vierfeldertafel =
  **جدول چهارخانه‌ای**, stochastisch unabhängig = مستقل احتمالی (استقلال احتمالی) · Bernoulli-Experiment / -Kette = آزمایش / زنجیرهٔ برنولی,
  Treffer / Niete = **موفقیت / ناکامی** (low) · Binomialverteilung = **توزیع دوحده‌ای**, Binomialkoeffizient = ضریب دوحده‌ای (\binom stays),
  Fakultät = فکتوریل (prs-8) · Einzel- / kumulierte Wahrscheinlichkeit = احتمال تکی / تجمعی · Erwartungswert = **قیمت متوقعه** (low; Iranian
  امید ریاضی), Varianz = واریانس, Standardabweichung = **انحراف معیاری**, σ-Umgebung = همسایگی σ · Histogramm = هستوگرام (prs-8),
  Stabdiagramm = گراف میله‌ای (spiele) · Galtonbrett = تختهٔ گالتن · Einsatz (game) = فیس بازی, Auszahlung = پول دریافتی, Gewinn = برد.
- **Everyday, names:** Klausur = امتحان کتبی, Gymnasiallehrer = معلم Gymnasium · Glühlampe = گروپ, Samen keimen = تخم سبز می‌شود,
  Linkshänder = چپ‌دست, Ausschuss = کمیته (Anna → زهرا), Müsli = موسلی (مخلوط جو دلیده و مغزیجات), Haferflocken = جو دلیده, Nüsse = مغزیجات,
  Fahnenstange = میلهٔ بیرق, Hocker = چوکی سه‌پایه, Zelt = خیمه, Drohne = درون, Flugfläche = سطح پرواز, Fuß = فت, Flugsicherung = کنترول
  ترافیک هوایی, Kondensstreifen = خط سفید دود.
- **Notation helpers of this book:** formula-only task lists and number-only solutions in `<bdi dir="ltr">`; a plain-text arrow in a box title
  («x → ±∞») in `<bdi dir="ltr">`; units leave the chapter TeX («$45{,}8$ درجه»); `P(\text{دست کم یک بار})` with Dari inside the chapter TeX.

### prs-14 mathegy12-prs (Gymnasium 12)

Decided 26.12.2026 (prs-14). Grade 12 = صنف دوازدهم, the last grade of the لیسه (said on the start page: «صنف 12 آخرین صنف Gymnasium است … که آن
هم آخرین صنف مکتب است»). Letters, sin/cos/ln and the German initials H, T, W, G, M, O as prs-13. Also the words of the prs-14 blocks of
`js/buch-prs/analysis.js`, `integral.js`, `gy12.js`, `vektoren.js`. (low) = my choice, no Afghan source seen.

- **Integral calculus (5.1–5.3):** Stammfunktion = **تابع اولیه** (prs-13), integrieren = انتگرال گرفتن, Integration / Integralrechnung = انتگرال‌گیری /
  حساب انتگرال, unbestimmtes / bestimmtes Integral = **انتگرال نامعین / انتگرال معین**, Integrationskonstante = ثابت انتگرال‌گیری, Grundintegrale =
  انتگرال‌های اساسی, Faktor- / Summenregel = قاعدهٔ ضریب ثابت / قاعدهٔ جمع (prs-13), lineare Verkettung = **تابع درونی خطی** («ترکیب با تابع درونی
  خطی»; not ترکیب خطی, that is the Linearkombination of prs-13) (low), innere Ableitung = مشتق تابع درونی · Ober- / Untersumme = **مجموع بالایی /
  مجموع پایینی** (letters O, U kept) (low), Streifen = نوار, orientierter Flächeninhalt = **مساحت جهت‌دار** (low), Hauptsatz der Differential- und
  Integralrechnung = قضیهٔ اساسی حساب دیفرنسیال و انتگرال, Integralfunktion = تابع انتگرالی, untere / obere Grenze = حد پایین / حد بالا (Grenze of an
  integral = حد; Grenzwert stays لیمت), Integrand = تابع زیر انتگرال, Intervalladditivität = جمع‌پذیری انتروال‌ها · Bestand = **موجودی** (prs-12),
  Änderungsrate = میزان تغییر (prs-13), Zuflussrate = میزان جریان ورودی, Anfangsbestand = موجودی آغازین · Schnittstelle (x of an intersection) =
  نقطهٔ تقاطع, Differenzfunktion = تابع تفاضل, Sehne = وتر · units out of the TeX («$20$ لیتر»), m/s = متر فی ثانیه, m/s² = متر فی ثانیه مربع.
- **Numerical integration (W):** Rechteck- / Trapezverfahren = **روش مستطیل‌ها / روش ذوزنقه‌ها**, Mittelpunktsregel = قاعدهٔ نقطهٔ وسط,
  Stützstelle = نقطهٔ تکیه, Näherung = قیمت تقریبی, Genauigkeit = دقت, Fehler = خطا, Keplersche Fassregel = **قاعدهٔ بشکهٔ کپلر** (low),
  Glockenkurve = منحنی زنگوله‌ای, Tabellenkalkulation = جدول محاسباتی (prs-10), spreadsheet functions in English (SUM, EXP) with the German name once.
- **Inferential statistics (6):** beurteilende Statistik = **احصائیهٔ استنباطی** (low), Stichprobe = **نمونه**, Stichprobenumfang = اندازهٔ نمونه,
  Grundgesamtheit = **جامعهٔ احصائیوی** (low), Stichprobenmittel / -varianz = اوسط نمونه / واریانس نمونه, schätzen = تخمین کردن, Hochrechnung =
  برآورد برای کل (low), Anteil = حصه (zahlen), relative Häufigkeit = فریکونسی نسبی (stochastik), Streuung = پراکندگی · Signifikanztest =
  **آزمون معناداری**, ein- / zweiseitig = یک‌طرفه / دوطرفه, rechts- / linksseitig = طرف راست / طرف چپ, Nullhypothese = **فرضیهٔ صفر**, Testgröße =
  متحول آزمون (low), Ablehnungsbereich = **ساحهٔ رد**, Signifikanzniveau = سطح معناداری, kritischer Wert = قیمت بحرانی, Entscheidungsregel = قاعدهٔ
  تصمیم, Fehler 1. / 2. Art = **خطای نوع اول / دوم**, signifikant = معنادار · Erwartungswert = قیمت متوقعه (prs-13) · Sollwert = قیمت مطلوب,
  Abfüllanlage = ماشین پُرکننده, Prüferin = بررسی‌کننده · Münze: Wappen / Zahl = شیر / خط (prs-12).
- **Vectors (7.1–7.3):** Skalarprodukt = **ضرب سکالری** (low; Iranian ضرب داخلی avoided), Vektorprodukt = **ضرب وکتوری** (low); the German ∘ stays
  (prs-13), and where the German text names the other notation $\vec a \cdot \vec b$ the Dari text writes `\mathbin{\cdotp}` (a `\cdot` would be
  drawn as ×) · Projektion = تصویر, Orthogonalität(sbedingung) = (شرط) عمود بودن, orthogonal = عمود (funktionen) · Normalenform = **شکل نورمال**
  (low; the same words as the Normalform of a quadratic in prs-9, a different grade), Hessesche Normalform = شکل نورمال هسه, Koordinatenform = شکل
  مختصاتی, Spurpunkt / Spurdreieck = نقطهٔ اثر / مثلث اثر (prs-13), Achsenabschnittsform = شکل قطعه‌های محوری · Schnittwinkel = **زاویهٔ تقاطع**,
  Schnittgerade = خط تقاطع, Neigung(swinkel) = میلان (زاویهٔ میلان), Steigungswinkel = زاویهٔ میل, Innenwinkel = زاویهٔ داخلی, Nebenwinkel = زاویهٔ
  مجاور, spitz / stumpf = حاده / منفرجه (gy5) · Abstand = فاصله, Lot / Lotgerade = عمود / خط عمود, Lotfußpunkt = **پای عمود**, Abstandsformel = فورمول
  فاصله · Grundfläche G / Mantel M / Oberfläche O = مساحت قاعده / سطح جانبی / مساحت تمام سطوح (os8), Seitenkante / Seitenhöhe = ضلع جانبی / ارتفاع
  سطح جانبی (prs-9), Tetraeder = چهاروجهی, Prinzip von Cavalieri = اصل کاوالیری · Arbeit / Kraft = کار / قوه, N / J = نیوتن / ژول.
- **Connected topics (8.1, 8.2):** Abstandsfunktion = **تابع فاصله**, extremale Entfernung = فاصلهٔ اکستریمم · spiegeln / Spiegelung = منعکس کردن /
  **انعکاس** (prs-10), Spiegelpunkt = نقطهٔ انعکاس, Spiegelebene = مستوی انعکاس, Einfalls- / Ausfallswinkel = زاویهٔ تابش / انعکاس, Brechung = شکست
  نور · Funktionenschar = **خانوادهٔ توابع** (funktionen.js), Geradenschar = خانوادهٔ خط‌های مستقیم, Parallelenschar = خانوادهٔ خط‌های موازی,
  Geradenbüschel = **دستهٔ خط‌ها** (low), Ortskurve = **منحنی مکان** (low), Hüllkurve = منحنی پوش (low), Fadenbild = تصویر نخی, Parameter = پارامتر,
  Diskriminante = دیسکریمینانت (prs-10; prs-8/prs-12 write ممیز – one of the two should go) · vernetzte Aufgaben = سؤال‌های ترکیبی.
- **Abitur chapter:** Gebiet = ساحه, Analysis = آنالیز, Analytische Geometrie = هندسهٔ تحلیلی, Stochastik = **احتمالات و احصائیه**, Checkliste =
  چک‌لیست, Prüfungsaufgabe = سؤال امتحانی, Antwortsatz = جملهٔ جواب, Folgefehler = اشتباه ناشی از جواب میانی, Klausur = امتحان کتبی (prs-13),
  the online trainings keep their German names («Konsultation»).
- **Everyday, names:** Lea → لیلا, Max → فرید · Fahrstuhl = لفت, Zug = قطار, Radfahrer = بایسکل‌ران, Tacho = سرعت‌سنج, Ortsschild = تابلوی نام شهر,
  Wasserzähler = میتر آب, Tank = ذخیرهٔ آب, Freibad = حوض آب‌بازی سرباز, Bäcker / Brötchen = نانوا / نان‌های کوچک, Saatgut keimt = تخم سبز می‌شود
  (prs-13), Schlitten = سورتمه, Leuchtturm = برج نور, Billard / Bande = بلیارد / کنارهٔ میز, Sonnensegel = سایبان, Drohne = درون (prs-13), Satellit =
  ستلایت, Ziegenproblem = مسئلهٔ بزها · Kepler's wine barrels named once («بشکه‌های شراب», the title of his book), the heading says «کپلر و بشکه‌ها».
- **Notation helpers of this book:** formula-only solution lists in `<bdi dir="ltr">`; points $P(1;\ 2;\ 3)$ also in 2D; units out of the chapter
  TeX; a widget sentence whose TeX begins with «=» or «≈» right after Dari words reads backwards in a right-to-left line: merged into one formula
  (stammfunktion «میل $F = f(…)$») or the ≈ said in words (abstandmin «زاویه تقریباً $90^\circ$ است»).

### prs-15 mathegy11lk-prs (Gymnasium 11 LK)

Decided 26.12.2026 (prs-15, two translators: lb1-1 … lb3-3 and the start page by the first, lb4-1 … lb4-3 by the second). Leistungskurs =
**کورس پیشرفته** (prs-13), grade 11 = صنف 11 (لیسه). Wherever the German LK chapter is word for word the Grundkurs, the Dari of mathegy11-prs
(prs-13) was taken over. Latin letters for variables, points and vectors; the German initials of the widgets (H, T, W; R, B; T, N; W, Z; R, Z, E
of verflechtung) stay and are named once next to their widget. Also the words of the prs-15 blocks of `js/buch-prs/gy11lk.js`, `gy11lk-vek.js`,
`gy11lk-stoch.js`, `numerik.js` (gy11.js and exponential.js: nothing new). (low) = my choice, no Afghan source seen.

- **Limits, derivative (1.1–1.3):** as prs-13 (لیمت، متمادی، مشتق، خارج قسمت دیفرنسیالی، قاعدهٔ زنجیری) · abschnittsweise definiert =
  **چندضابطه‌ای** (low), Übergangsstelle = نقطهٔ اتصال, hebbar = قابل رفع · ε-δ: Streifen = نوار, Behauptung = ادعا · lineare Approximation =
  **تقریب خطی**, Ausschnitt = پنجره, Schrittweite = طول قدم · Zuwachs = افزایش, Ecke = کنج · Umkehrung des Ableitens = عکس مشتق‌گیری.
- **Curve sketching, Steckbrief (1.4, 1.5):** as prs-13 · lokal / global = نسبی / مطلق, Rand (of an interval) = سرحد · Steckbrief =
  **شناسنامهٔ تابع** (low; prs-13 writes «تابع‌های سفارشی» for "Funktionen nach Maß") · Rettungsschwimmerin = نجات‌دهنده, Brechungsgesetz =
  قانون انکسار.
- **Matrices (2):** as prs-13 (ماتریس، هم‌خوان، روش گاوس–جوردن، ماتریس دوران) · Drehachse = محور دوران · Verflechtung = زنجیرهٔ تولید,
  ME = واحد, Rohstoff / Zwischen- / Endprodukt = مادهٔ خام / محصول میانی / محصول نهایی, Tafel / Box = قالب / جعبه, Zartbitter / Vollmilch =
  تلخ / شیری, Zucker = **بوره**; the product names «Classic» and «Mix» stay.
- **Numerical methods (W):** as prs-13 (روش تنصیف، روش نیوتن) · Fixpunkt(-Iteration) = (تکرار) **نقطهٔ ثابت**, anziehend / abstoßend =
  جذب‌کننده / دفع‌کننده, Spinnennetz = تار عنکبوت, Satz von Banach = قضیهٔ باناخ · Rechteck- / Trapezverfahren = روش مستطیل‌ها / ذوزنقه‌ها
  (numerik flaeche, as prs-14).
- **Vectors, lines, planes (3):** as prs-13 (وکتور، مستوی، وابسته / مستقل خطی، هم‌خط، هم‌مستوی، نقطهٔ اثر، متنافر) · Zylinder- /
  Kugelkoordinaten = مختصات استوانه‌ای / کروی, geographische Länge / Breite = طول / عرض جغرافیایی · Mittenviereck = چهارضلعی نقطه‌های وسط,
  räumliches Viereck = چهارضلعی فضایی, konvex = محدب · Spurgerade = خط اثر, Dach = بام · rechte Seite (of an equation) = طرف راست.
- **Probability and counting (4.1):** statistisch / Laplace / axiomatisch = **احصائیوی** (not the Iranian آماری) / لاپلاس / **اکسیوماتیک**
  (low), Axiom = **اکسیوم** (low; a loanword like لیمت and وکتور), Kolmogorow = کولموگوروف, Folgerungen = نتیجه‌گیری‌ها · relative Häufigkeit =
  فریکونسی نسبی, empirisches Gesetz der großen Zahlen = قانون تجربی اعداد بزرگ, Schätzwert = قیمت تخمینی, gleich wahrscheinlich = **هم‌احتمال**,
  günstig / möglich = مساعد / ممکن, unvereinbar = ناسازگار, Additionssatz = قضیهٔ جمع · Zufallsexperiment = تجربهٔ تصادفی, mehrstufig =
  چندمرحله‌ای, Augenzahl / Augensumme = تعداد خال / مجموع خال‌ها, Pasch = دو خال یکسان, gerade = جفت, Paar (two dice, two persons) = **جوره**,
  Münze = سکه, Wappen / Zahl = شیر / خط, Reißzwecke = پونز, Rücken- / Seitenlage = روی پشت / روی پهلو · Urne = ظرف, Kugel = مهره, mit / ohne
  Zurücklegen = با / بدون برگرداندن, Pfadende = آخر مسیر, Knoten / Ast = گره / شاخه, Schnittwahrscheinlichkeit = احتمال تقاطع, Rand- / Zeilen- /
  Spaltensumme = مجموع کنار / سطر / ستون · Abzählverfahren = روش‌های شمارش, Produktregel = قاعدهٔ ضرب, mit / ohne Reihenfolge = با / بدون در نظر
  گرفتن ترتیب, Anordnung = ترتیب, Fakultät = فکتوریل, «n über k» = «انتخاب k از n» (prs-17) · mindestens / höchstens / genau = **دست کم** (as GY 11
  lb4; the glossary also has حد اقل) / حد اکثر / پوره · Skat: Herz / Bube = دل / **غلام** (low), Lotto «6 aus 49» = لاتری «6 از 49», Tipp = تکت,
  Richtige = عدد درست, Fahrradschloss = قفل بایسکل, PIN stays · Pascal / Fermat = بلز پاسکال / پیر دو فرما, Pistole (coin) = پیستول, das
  abgebrochene Spiel = بازی نیمه‌تمام · mischerbig = ناخالص, rezessiv / dominant = مغلوب / غالب, Allel = الیل, Kreuzung = تلقیح, Nachkommen = اولاده.
- **Conditional probability (4.2):** bedingte Wahrscheinlichkeit = **احتمال شرطی**, «unter der Bedingung» = به شرط, Multiplikationssatz = قضیهٔ
  ضرب, totale Wahrscheinlichkeit = **احتمال کل**, Satz von Bayes = **قضیهٔ بیز**, umgekehrter Baum = دیاگرام درختی برعکس, natürliche Häufigkeiten
  = فریکونسی‌های طبیعی (prs-17), Basisrate = نرخ پایه (low), Ausgangswahrscheinlichkeit = احتمال آغازین · stochastisch unabhängig = مستقل احتمالی,
  abhängig = وابسته, paarweise = دوبه‌دو, Zufallsgröße = متحول تصادفی, gleichwertig = هم‌ارز, Grundmenge = ست اساسی · Schnelltest = تست سریع,
  krank / gesund = **مریض / صحت‌مند** (umkehrbaum; the schnelltest widget of prs-17 writes بیمار / صحتمند), positiv / negativ = مثبت / منفی,
  Spamfilter = فلتر سپم, „Gratis“ = «مجانی», Ausschuss = جنس معیوب, defekt = خراب, Bauteil = پرزه, Reihen- / Parallelschaltung = وصل سلسله‌وار /
  موازی · Ziegenproblem = مسئلهٔ بزها, Tür / Auto / Moderator = دروازه / موتر / مجری · Alarmanlage / Einbruch / Fehlalarm = سیستم آلارم / دزدی / آلارم
  غلط, Brille = عینک, linkshändig = چپ‌دست, Umfrage = نظرسنجی, Streamingdienst = خدمت استریم.
- **Binomial distribution (4.3):** as prs-13 (آزمایش / زنجیرهٔ برنولی، موفقیت / ناکامی، توزیع دوحده‌ای، احتمال تکی / تجمعی، قیمت متوقعه،
  واریانس، انحراف معیاری، همسایگی σ) · Formel von Bernoulli = فورمول برنولی, Herleitung = استخراج, Summenzeichen = **علامهٔ مجموع**, Index =
  اندیس, binomischer Lehrsatz = قضیهٔ دوحده‌ای, Summand = جمع‌شونده · Kenngrößen = کمیت‌های مشخصه, Modellieren = مدل‌سازی, fair = منصفانه ·
  Galtonbrett = تختهٔ گالتن, Nagelreihe = ردیف میخ, Fach = خانه, Balken = میله · Glockenkurve = منحنی زنگوله‌ای, de Moivre = دموآور · «Ars
  Conjectandi» stays (= هنر حدس زدن), goldenes Theorem = قضیهٔ طلایی · Imker / Bienenvolk / Varroamilbe = زنبوردار / کندوی زنبور عسل / کنهٔ واروا,
  Bildung für nachhaltige Entwicklung = آموزش برای انکشاف پایدار, keimen = سبز شدن, Fluggesellschaft = شرکت هوایی.
- **Notation helpers of this book:** points and dice pairs $(1;\ 6)$ in the chapter TeX, lists of numbers $2;\ 3;\ \ldots;\ 12$; a conditional
  probability keeps $P(B \mid A)$; `P_{\text{…}}(\text{…})` with Dari words and numbers spelled out (`P_{\text{مجموع هشت}}`); the axioms line
  «(K1) …&rlm;، (K2) …» and a task list «(a)&rlm; 20 بار …» with `&rlm;`; formula-only solutions in `<bdi dir="ltr">`; a spreadsheet formula
  in English (`=INT(6*RAND())+1`); sources keep their original title (encheck lists them as "Latin:", lb1-1 as "DE text:"),
  only Kolmogorow's German book in lb4-1 is given in Dari («مفاهیم اساسی حساب احتمالات»).

### prs-16 mathe11-prs (Berufliches Gymnasium 11)

Decided 26.12.2026 (prs-16). Grade 11 of the Berufliches Gymnasium = **صنف یازدهم** (لیسه); the school form is named once on the start
page («نوعی لیسهٔ مسلکی در آلمان … از صنف 11 تا صنف 13 … Abitur»). Latin letters for variables and points, sin, log, lg, ln as the German
book. The words of the prs-16 blocks of `js/buch-prs/funktionen.js`, `lgs.js` and `gleichungen.js` follow this list; where an older block
already had a word, it was kept (prs-8 … prs-13). (low) = my choice, no Afghan source seen.

- **Equations (lb2):** Äquivalenzumformung = تبدیل معادل · Fahrplan = پلان کار · Formel umstellen nach = فورمول را نسبت به … تبدیل کردن ·
  inhaltliches Lösen = **حل مفهومی** (low) · Werkzeugebenen = سطح‌های وسایل · exakt / numerisch / grafisch / algebraisch = دقیق / عددی / گرافیکی /
  الجبری · Plausibilität = معقول بودن · Hilfsmittel = وسایل کمکی (as all prs books) · GTR = ماشین حساب گرافیکی (GTR) · binomische Formel =
  فورمول دوحده‌ای (prs-8) · faktorisieren = تجزیه به اجزای ضربی · antiproportional = متناسب معکوس · Personentage = روز‌کار (low) ·
  Mehrwertsteuer / Nettopreis = مالیات بر ارزش افزوده / قیمت خالص · Fahrenheit = فارنهایت · Diophantos = **دیوفانت اسکندرانی**, Arithmetica =
  «آریتمتیکا» (حساب), Anthologia Graeca = گلچین یونانی · m/s, m/s² = متر فی ثانیه / متر فی ثانیه مربع (as prs-9/10) · Ω, V, A = اهم، ولت، امپیر.
- **Functions (lb3-1):** Wortvorschrift = قاعدهٔ لفظی, Wertetabelle = جدول قیمت‌ها (prs-5/8) · Senkrechtentest = امتحان خط قایم (prs-8) ·
  Treppe = زینه · Periodizität = **تناوب** · asymptotisches Verhalten = رفتار مجانبی · implizite Kurve = **منحنی ضمنی** (low) · Produkt-Null-Regel =
  قاعدهٔ حاصل ضرب صفر (prs-13) · Kennzeichen = نمبر پلیت · Handwerker = استاکار (prs-10).
- **Growth (lb3-2):** Wachstum / Zerfall = رشد / زوال · Halbwertszeit = **نیمه‌عمر** (prs-12/13 and the funktionen widget; prs-11 «نیم‌عمر») ·
  Verdopplungszeit = زمان دو برابر شدن · lineare Abschreibung = **استهلاک خطی**, Buchwert = **ارزش دفتری**, Anschaffungspreis = قیمت خرید (low) ·
  Differenzen / Quotienten aufeinanderfolgender Werte = تفاضل‌ها / خارج قسمت‌های قیمت‌های پی‌درپی · Faustregel = قاعدهٔ سرانگشتی ·
  Bildung für nachhaltige Entwicklung = آموزش برای انکشاف پایدار · Club of Rome = کلوپ روم, „Die Grenzen des Wachstums“ = «حدود رشد» ·
  Jod-131 / Cäsium-137 = یود 131 / سزیم 137 · Ibn Challikan = ابن خلکان · Fibonacci-Folge = رشتهٔ فیبوناچی (prs-9), goldener Schnitt = نسبت طلایی.
- **Quadratics (lb3-3):** as prs-9 (شکل رأس، شکل نورمال، تکمیل مربع، فورمول حل، دیسکریمینانت، قضیهٔ ویت) – the IS9 name «فورمول محمد بن موسی»
  with $\Delta = b^2 - 4ac$ is said once in the box (Δ = 4D for a = 1) · gleichmäßig beschleunigte Bewegung = **حرکت با تعجیل یکنواخت**
  (Afghan physics تعجیل; low) · freier Fall = سقوط آزاد · Bremsweg / Anhalteweg / Reaktionszeit = مسافهٔ برک (widget) / مسافهٔ توقف / زمان عکس‌العمل ·
  Fahrschul-Faustformel = قاعدهٔ سرانگشتی مکتب دریوری · Gehege = آغل (prs-10) · Galileis Fallrinne = ناوهٔ مایل گالیله.
- **Sine (lb3-4):** Bogenmaß = رادیان · Einheitskreis = دایرهٔ واحد · Amplitude = **دامنه** (the word of the sinus widget, prs-12; prs-11 wrote
  «امپلیتود») · Mittellinie = خط وسط · Riesenrad / Gondel = چرخ فلک بزرگ / کابین · Netzspannung = ولتاژ برق شهری, Effektivwert = قیمت مؤثر ·
  Ebbe / Flut = جزر / مد · Kammerton a′ = نت مرجع a′, Obertöne = صداهای بالایی (هارمونیک‌ها) · Fourier = ژوزف فوریه.
- **Regression (lb3-5):** Regressionsfunktion = تابع رگرسیون · Bestimmtheitsmaß = ضریب تعیین · Punktwolke = ابر نقطه‌ها · Interpolation /
  Extrapolation = **انترپولیشن / اکستراپولیشن** · Prognose = پیش‌بینی · Modellkritik = نقد مدل · Sachzusammenhang = متن سؤال · Ausreißer = قیمت پرت ·
  Datensatz = **مجموعهٔ معلومات** (anscombe widget) · Anscombe-Quartett = چهارگانهٔ انسکوم · Bewegungsenergie = انرژی حرکی.
- **Inverse, logarithm (lb3-6):** Umkehrfunktion = تابع معکوس · Wurzelfunktion = تابع جذری · Zehnerlogarithmus = لوگاریتم اعشاری (prs-12) ·
  Basiswechsel = تبدیل قاعده · logarithmieren = لوگاریتم گرفتن · Kehrwert = معکوس ضربی · Benfordsches Gesetz = قانون بنفورد ·
  Radiokarbon-Methode = روش کاربن رادیواکتیف · Napier = جان نپیر.
- **Parameters (lb3-7):** Grundfunktion = تابع اساسی · strecken / stauchen / spiegeln / verschieben = کشیدن / فشرده کردن / منعکس کردن /
  انتقال دادن (prs-10), Streckung / Stauchung = کشش / فشردگی · Steckbrief = شناسنامهٔ تابع (prs-12) · Modellierungskreislauf = چرخهٔ مدل‌سازی
  (فهمیدن، ریاضی‌سازی، محاسبه، تفسیر، ارزیابی اعتبار) · Achterbahn = قطار شهربازی (رولر کوستر) · Flatrate = بستهٔ ثابت.
- **LGS, matrices (lb4):** as prs-13 (ماتریس، سطر، ستون، ماتریس توسعه‌یافتهٔ ضریب‌ها، شکل زینه‌ای، عنصر محوری، گاوس–جوردن، ماتریس واحد / صفر) ·
  quadratisch / obere Dreiecks- / Diagonal- / Spalten- / Zeilenmatrix = مربعی / مثلثی بالایی / قطری / ستونی / سطری · Nullzeile = سطر صفر ·
  Element / Eintrag = **عنصر** · skalare Multiplikation = ضرب در یک عدد (ضرب اسکالر) · transponieren = **ترانسپوز کردن** (low) ·
  Format = نوع (prs-13) · Filiale = شعبه · PageRank stays, Zufallssurfer = گردشگر تصادفی, Webseite = صفحهٔ ویب.
- **Multi-stage chance (lb1):** as prs-8/prs-13 (دیاگرام درختی، مسیر، قاعده‌های مسیر، حادثهٔ متمم، ظرف، مهره، با / بدون برگرداندن، جدول چهارخانه‌ای) ·
  Merkmal / Ausprägung = ویژگی / حالت · bedingte Wahrscheinlichkeit = **احتمال شرطی** · empirisches Gesetz der großen Zahlen = قانون تجربی
  اعداد بزرگ · Pasch = **دو خال یکسان** (prs-12: جفت is "even") · Schnelltest = تست سریع · Geburtstagsparadoxon = پارادوکس روز تولد ·
  Ziegenproblem = مسئلهٔ بزها · de Méré = دو مِره (as the stochastik widget) · R, B (rot/blau), W, Z (Wappen/Zahl) stay and are named once.
- **Numerics (wb3, kicker «فصل انتخابی · بخش انتخابی 3»):** Bisektion = روش تنصیف (prs-13) · durchgehend (ohne Sprung) = بدون انقطاع (بدون جهش) ·
  Streifenverfahren = **روش نوارها**, Mittelpunkt-Rechtecke = مستطیل‌های نقطهٔ وسط (low) · Monte-Carlo-Methode = روش مونت کارلو, Treffer = اصابت ·
  Hilberts Hotel = هوتل هیلبرت, Portier = دربان · Cantor = گیورگ کانتور.
- **Names, everyday:** سمیرا (Lisa), لیلا (Lena), نرگس (Lea), فرید (Tim), مینا (Mia), زهرا / احمد / فرید (Anna, Ben, Cem) · موبایل، تکسی،
  بایسکل کرایی، قوطی نوشابه، قیف شیریخ، حوض آب‌بازی، لپ‌تاپ، پطرول، کولا، آب میوه. Money stays یورو.
- **Notation helpers of this book:** formula-only task lists and solutions in `<bdi dir="ltr">` (as prs-3/9/13); units out of the chapter TeX;
  points and lists `(2;\ 5)`, `$2;\ 6;\ 18$`; number lists in the text with «؛» (decimals) or «،»; ÷ for divisions (`\big|\; \div 2{,}2`, `\text{II} \div (-2)`);
  Dari inside TeX only as `\text{…}` (`P(\text{سرخ})`, `\tfrac{\text{ضلع مقابل}}{\text{وتر}}`); GeoGebra commands in English (Solve, NSolve, Root,
  FitLine, FitPoly, FitExp, If, Sequence, RandomBetween, CountIf – the English names work in every language); spreadsheet functions in English
  (RANDBETWEEN, COUNTIF, IF) with the German name once in brackets; code comments in Dari, identifiers in English (`hits`).

### prs-17 mathefos11-prs (Fachoberschule 11)

Decided 26.12.2026 (prs-17). Grade 11 = صنف یازدهم (لیسه); the school form is explained once on the start page: «Fachoberschule نوعی مکتب
مسلکی در آلمان برای صنف‌های 11 و 12 … با شهادت‌نامهٔ Fachhochschulreife … پوهنتون‌های علوم کاربردی (Fachhochschule)». Latin letters for
variables and points as prs-5/prs-13; GTR = ماشین حساب گرافیکی. Also the words of the prs-17 blocks of `js/buch-prs/stochastik.js`,
`zahlen.js`, `finanz.js` (FOS 11, and the stochastik widgets that GY 12, GY 11 LK and BGY 11 show). (low) = my choice, no Afghan source seen.

- **Structure:** Ausblicke = **نگاه به آینده** (lb, k «آینده»; prs-1 chip word), Wahlbereich = بخش انتخابی (k «انتخابی»), Exkurs = فراتر از درس,
  Klausur = امتحان کتبی («آمادگی برای امتحان کتبی 1»).
- **Numbers, terms (1.1):** Zahlenbereich = ساحهٔ اعداد, abbrechend / periodisch = (اعشاری) محدود / متوالی, nicht abbrechend = نامختوم ·
  Betrag = قیمت مطلقه, Abstand = فاصله · Struktur eines Terms = ساختار افاده, binomische Formeln = **فورمول‌های دوحده‌ای** (اول / دوم / سوم) ·
  Formel umstellen nach … = فورمول را نسبت به … تبدیل کردن · Widerspruchsbeweis = **ثبوت از راه تناقض** (ثبوت غیر مستقیم) · Bewegungsenergie
  = انرژی حرکی, Joule = ژول · Mehrwertsteuer = مالیات بر ارزش افزوده, netto / brutto = خالص / ناخالص, Prozentpunkt = واحد فیصدی (prs-6) ·
  Zehnerpotenz = طاقت‌های 10 · DIN = «معیار آلمانی DIN».
- **Functions (1.2–1.7):** Zuordnung = رابطه, eindeutig = یک‌قیمتی, Senkrechter Test = امتحان خط قایم, Fixkosten / variable Kosten = مصارف ثابت /
  **مصارف تغییرپذیر** (low; متغیر is Iranian), Punkt-Steigungs-Form = شکل نقطه–میل, Steigungswinkel = زاویهٔ میلان, Steigung (Straße) = میلان ·
  Lagebeziehung = وضعیت نسبت به هم, identisch = منطبق, orthogonal = عمود بر یکدیگر, Geradenschar / Funktionenschar = **خانوادهٔ** خط‌های مستقیم /
  تابع‌ها, Ortskurve = منحنی مکان هندسی · Gleichsetzungs- / Einsetzungs- / Additionsverfahren = روش مساوی‌سازی / تعویض / جمع (prs-8) ·
  Grundmenge = ست اساسی (low), Scheinlösung = حل کاذب, Bruchgleichung = معادلهٔ کسری, Hauptnenner = مخرج مشترک · Linearfaktor(form) =
  (شکل) اجزای ضربی خطی, Fallunterscheidung = بررسی حالت‌ها, berühren = لمس کردن (Berührpunkt = نقطهٔ تماس) · ganzrational = **کثیرالحدود**
  (as the funktionen widget ganzrational; prs-13 writes کثیرالحد), Leitkoeffizient = ضریب پیشرو, Absolutglied = حد ثابت, Substitution = تعویض,
  Vielfachheit = مرتبهٔ تکرار, einfach / doppelt / dreifach = ساده / مضاعف / سه‌گانه, Verhalten im Unendlichen = رفتار در بی‌نهایت · the IS9 name
  «فورمول محمد بن موسی» named once in lb1-5 le2 · Brennpunkt = محراق, Brennspiegel = آیینهٔ سوزان, Kettenlinie = منحنی زنجیر (prs-10).
- **Chance (2.1–2.3):** as prs-8/prs-13 (تجربهٔ تصادفی، نتیجه، ست نتیجه‌ها، حادثه، ست حادثه‌ها، حادثهٔ حتمی / ناممکن / متمم، ناسازگار،
  اتحاد / تقاطع، قضیهٔ جمع، دمورگان، ظرف، مهره، برگرداندن، دیاگرام درختی، قاعدهٔ مسیر، موفقیت / ناکامی، زنجیرهٔ برنولی، ضریب دوحده‌ای،
  فکتوریل، پرموتیشن / ترتیب / ترکیب) · Pasch = **دو خال یکسان** (جفت is "even") · stochastisch unabhängig = مستقل احتمالی, Multiplikationsregel =
  قاعدهٔ ضرب, Pfadmultiplikation / -addition = ضرب در امتداد مسیر / جمع مسیرها, Knoten / Ast / Wurzel / Blatt = گره / شاخه / ریشه / برگ ·
  natürliche Häufigkeiten = فریکونسی‌های طبیعی, Vierfeldertafel = جدول چهارخانه‌ای · Zählprinzip = اصل شمارش, Urnenmodell = مدل ظرف,
  «n über k» = «انتخاب k از n» · Bauteil = پرزه, Ausschuss = جنس معیوب, Qualitätskontrolle = کنترول کیفیت · the German tree letters W/Z, R/B,
  K/G and T/N stay and are named once next to their widget · the dice table of lb2-1 and the truth table of exkurse get `dir="ltr"`.
- **Widgets of this block:** schnelltest: krank / gesund = بیمار / **صحتمند**, Sensitivität / Spezifität = حساسیت / **اختصاصیت** (low) ·
  stichprobe: Stichprobe = نمونه, Stichprobenumfang = اندازهٔ نمونه, Grundgesamtheit = **جامعهٔ احصائیوی** (low), Theorie = تیوری ·
  signifikanztest: Nullhypothese = فرضیهٔ صفر, Signifikanzniveau = سطح معنی‌داری, Ablehnungsbereich = ساحهٔ رد, Irrtumswahrscheinlichkeit =
  احتمال خطا, Fehler 2. Art = خطای نوع دوم, links- / rechts- / zweiseitig = یک‌طرفهٔ چپ / یک‌طرفهٔ راست / دوطرفه (low), the region
  \{32; \ldots; 50\} with semicolons · schaltung: Schaltung = مدار, Quelle = منبع, Schalter umlegen = تغییر دادن سویچ, Term = افاده.
- **Money (W):** as prs-5/prs-11 (ربح، ربح مرکب، ربح ساده، سرمایه، نرخ ربح، مدت، قرضه، قسط، بازپرداخت، قرض باقی‌مانده، پلان پس‌انداز) ·
  Ratentilgung = بازپرداخت مساوی اصل قرض, Annuitätentilgung = **بازپرداخت با قسط ثابت**, Annuität = قسط ثابت سالانه (the finanz widget words) ·
  Barwert = ارزش فعلی, abzinsen = تنزیل کردن, Aufzinsungsfaktor = ضریب ربح, Tilgungsplan = پلان بازپرداخت, effektiver Jahreszins = نرخ ربح
  مؤثر سالانه, Dispozins = ربح اضافه‌برداشت, Ratenkauf = خرید قسطی, Barpreis = قیمت نقد · Oma = مادرکلان.
- **Outlooks (E):** komplexe Zahl = عدد مختلط, imaginäre Einheit = واحد موهومی, Real- / Imaginärteil = قسمت حقیقی / موهومی, konjugiert = مزدوج,
  Gaußsche Zahlenebene = **مستوی اعداد گاوس** (zahlen.js; prs-12 writes صفحهٔ گاوس) · Schaltalgebra = **الجبر سویچ‌ها** (low; «الجبر بول»
  named once), UND / ODER / NICHT = و / یا / نه, Konjunktion / Disjunktion / Negation = عطف / فصل / نفی, Wahrheitstafel = **جدول صدق** (low),
  Reihen- / Parallelschaltung = وصل سلسله‌وار / موازی (the zahlen.js words), Wechselschaltung = سویچ دوطرفه, Treppenhaus = راه‌زینه, Öffner =
  سویچ بازکننده, Halbaddierer / Volladdierer = نیم‌جمع‌کننده / جمع‌کنندهٔ کامل, Binärzahl = عدد دوتایی.
- **Names, everyday:** families احمدی / نوری (Lehmann / Krause) · گدام، دیش ستلایت، پروژکتور، فواره، لاری، موتر سواری، موتر باربری، دریور،
  تکسی، پارکینگ، استاکار، برق‌کار، غذاخانه، نانوایی، حوض آببازی، جواز رانندگی، کار جانبی، معاش دورهٔ آموزش مسلکی · Pascal's triangle: «مثلث
  خیام» named once (lb2-3 excursion) · Money stays یورو.
- **Notation helpers of this book:** formula-only task lists in `<bdi dir="ltr">`; in a Dari line of task parts, an item that is only a formula
  or a number gets `&rlm;` at its end, and a label right before a plain number gets `&rlm;` after its bracket («b)&rlm; 2,5 ساعت») – else the
  formula and the next label merge into one left-to-right run («c) x = −3 &nbsp; d) حل ندارد» showed «d» before the formula of c);
  `P(\text{…})` only with Dari words, numbers spelled out inside (`P(\text{حد اکثر دو})`); spaces inside `<code>` as `&nbsp;` (no break
  inside a spreadsheet formula); units and € out of the chapter TeX.

### prs-18 mathegy12lk-prs (Gymnasium 12 LK)

Decided 26.12.2026 (prs-18). GY 12 LK takes the Dari of GY 12 (prs-14) wherever the German line is the same (a translation memory of all
Dari books, line by line); terms, letters and notation as prs-13 and prs-14. Leistungskurs = **کورس پیشرفته** (prs-13, prs-15), the start
page explains it («در هفته 5 ساعت درسی به جای 4 ساعت، با ثبوت‌ها …»). Also the words of the prs-18 blocks of `js/buch-prs/gy12lk.js`
(new) and `vektoren.js` (zentralprojektion of BGY 12 and FOS 12). (low) = my choice, no Afghan source seen.

- **Integral calculus, LK parts:** lineare Substitution = **تعویض خطی** (Substitution = تعویض, prs-13), Kettenregel rückwärts = **قاعدهٔ زنجیری
  معکوس**, innere Ableitung = مشتق تابع درونی (prs-14), Beweis = **ثبوت** (beweisen = ثبوت کردن), Riemann-Summe = مجموع ریمان, physikalische
  Größe = کمیت فزیکی, Ladung = چارج, Stromstärke = شدت جریان, Akku = بتری, Federkonstante = ثابت فنر, Hooke = قانون هوک, Gravitationskraft =
  قوهٔ جاذبه, Fluchtgeschwindigkeit = سرعت فرار · Rotationskörper = **جسم دورانی** (Rotation um die $x$-Achse = دوران به دور محور $x$), Kreisscheibe
  = **قرص دایره‌ای**, Hohlkörper = جسم میان‌خالی, Kegelstumpf = مخروط ناقص, Mantellinie = مولد, Fass = بشکه, Paraboloid = پارابولوئید (low),
  herleiten = استخراج کردن · Fassregel / Simpsonregel = **قاعدهٔ بشکه / قاعدهٔ سیمپسون** (Keplersche Fassregel = قاعدهٔ بشکهٔ کپلر, prs-14),
  Parabelbogen = کمان پارابول, Abbruchregel = **قاعدهٔ توقف** (low), Fluss = دریا (Afghan: river).
- **Normal distribution (6):** Normalverteilung = **توزیع نورمال**, normalverteilt = دارای توزیع نورمال, Standardnormalverteilung = **توزیع نورمال
  معیاری**, standardisieren = **معیاری ساختن** (Standardabweichung = انحراف معیاری), Dichte(funktion) = **(تابع) کثافت** (the same word as the
  physical Dichte, gy7: one German, one Dari), Verteilungsfunktion = **تابع توزیع**, stetige Zufallsgröße = متحول تصادفی متمادی, Gaußsche
  Glockenkurve = منحنی زنگوله‌ای گاوس, σ-Regeln = قاعده‌های σ, Satz von de Moivre-Laplace = **قضیهٔ دموآور–لاپلاس** (low), Laplace-Bedingung =
  شرط لاپلاس, Faustregel = قاعدهٔ سرانگشتی, Stetigkeitskorrektur = **تصحیح متمادیت** (low), Säule = ستون, Klasse = دسته, Exponentialverteilung =
  توزیع نمایی, Median = میانه, Lebensdauer = عمر, Bauteil = پرزه, Galtonbrett = تختهٔ گالتن (prs-13) · Kopf (coin) = شیر (prs-12), Flasche =
  بوتل, Ampel = چراغ ترافیک, Ausschuss (rejects) = محصول معیوب, Toleranz = حد مجاز, Multiple-Choice-Test = آزمون چندگزینه‌ای, Airline = شرکت
  هوایی, Ticket = تکت, Platz = چوکی, Zehnmarkschein = نوت ده مارکی, Portemonnaie = بکس پول, Hugenotte = هوگنو.
- **Inferential statistics (7):** as prs-14, but **Signifikanz = معنی‌داری** (Signifikanztest = آزمون معنی‌داری, Signifikanzniveau = سطح معنی‌داری,
  signifikant = معنی‌دار): the form of the widgets in `js/buch-prs/stochastik.js`; the GY 12 chapter text (prs-14) writes معناداری – one of the two
  should go there too. statistische Sicherheit = اطمینان احصائیوی (low).
- **Vectors, LK parts (8):** Hessesche Normalform = شکل نورمال هسه (prs-14), Normaleneinheitsvektor = وکتور واحد نورمال, Abstand mit Vorzeichen =
  **فاصلهٔ علامه‌دار**, Aufpunkt = نقطهٔ تکیه, Hilfsebene = **مستوی کمکی**, windschief = متنافر (prs-13), Lotfußpunkt = پای عمود (prs-14), das
  kürzeste Verbindungsstück = کوتاه‌ترین قطعه خط وصل‌کننده, Ebenenschar = خانوادهٔ مستوی‌ها, Ebenenbüschel = دستهٔ مستوی‌ها, Trägergerade = خط
  مستقیم حامل · Zentralprojektion = **تصویر مرکزی**, Fluchtpunkt / Fluchtlinie = **نقطهٔ گریز / خط گریز** (low), Horizont = افق, Bildebene = مستوی
  تصویر.
- **Connected topics (9):** Sehwinkel = **زاویهٔ دید**, Additionstheorem = فورمول جمع زاویه‌ها, geometrisches Mittel = اوسط هندسی,
  uneigentliches Integral / unbegrenzte Fläche = **مساحت نامحدود** (an unbounded region with finite area: «ساحهٔ نامحدود … مساحت محدود»),
  Polstelle = قطب (prs-13), Gabriels Horn = شیپور جبرئیل, Torricellis Körper = جسم توریچلی.
- **Everyday, names:** Kamera = کمره, Flugzeug = طیاره, Seil = ریسمان, Mast = میله, Statue = مجسمه, Sockel = پایه, Anzeigetafel = تختهٔ اعلانات,
  Rugby = رگبی (a try = «امتیاز (try)», Kicker = شوت‌زننده), LED-Lampe = گروپ LED, Generalprobe = تمرین نهایی · Regiomontanus = رگیومونتانوس,
  Otto Hesse = اوتو هسه, de Moivre = آبراهام دموآور, Thomas Simpson = توماس سیمپسون.
- **Widget words:** pink = **گلابی** (the colour of a line), Kreisscheiben $n$ «خاموش» for "aus" (slider at 0), Simpson in the table = سیمپسون,
  Trapez = ذوزنقه.
- **Notation helpers of this book:** a long formula of a solution split into two formulas inside `<bdi dir="ltr">` (lb6, values of φ and the
  trapezoid sum: overflow at 390 px – the German page overflows there too); the right-to-left mark after a formula-only task part (rlm17.py)
  in every chapter; a Latin comma between two formulas outside TeX became «،».

### prs-19 mathe12-prs (Berufliches Gymnasium 12)

Decided 26.12.2026 (prs-19). Grade 12 of the Berufliches Gymnasium = **صنف دوازدهم** (لیسه); the start page says that in Germany grade 13 still
follows («در آلمان بعد از آن هنوز صنف 13 می‌آید») and names کورس اساسی (Grundkurs, this book) / کورس پیشرفته (Leistungskurs) once. Letters,
sin/cos/ln and the German initials H, T, W (named once in lb2-4 le2), W/Z (Wappen/Zahl, named once in lb1-2), N (Niete, named once in lb1-3)
and R/B as prs-13. Also the words of the prs-19 blocks of `js/buch-prs/analysis.js` (titelbild12, titelbildfos12, efunktion, gewinn).
Where an older block had a word, it was kept; (low) = my choice, no Afghan source seen.

- **Conditional probability (1.1):** bedingte Wahrscheinlichkeit = احتمال شرطی (prs-16), «P von A unter B» = «احتمال A به شرط B» ·
  Multiplikationssatz = قضیهٔ ضرب · stochastisch (un)abhängig = مستقل احتمالی / وابسته · unvereinbar = ناسازگار (prs-8) · Grundmenge = ست اساسی
  (prs-17) · Schnittwahrscheinlichkeit = احتمال تقاطع · umgekehrter Baum = درخت معکوس · krank / gesund = بیمار / صحتمند (prs-17) · falsch positiv =
  به اشتباه مثبت · Spam = سپم, E-Mail = ایمیل · Royal Statistical Society = انجمن شاهی احصائیه (named in English once).
- **Random variables (1.2):** Zufallsgröße = **متحول تصادفی** (prs-13), diskret = **گسسته** (low) · Wahrscheinlichkeitsverteilung = توزیع احتمال ·
  Stabdiagramm = گراف میله‌ای · Erwartungswert = قیمت متوقعه · Varianz = واریانس · Standardabweichung = انحراف معیاری · fair = **عادلانه** (spiele,
  stochastik widgets) · Einsatz / Auszahlung / Gewinn (game) = فیس بازی / پول دریافتی / برد (prs-13) · Glücksrad = چرخ بخت · Tombola / Los = لاتری /
  تکت · Versicherung / Prämie = بیمه / حق بیمه · Abfüllanlage = ماشین پُرکننده (prs-14) · Chuck-a-Luck = چاک‌اِلاک (the widget button keeps
  "Chuck-a-luck") · Petersburger Spiel = بازی پترزبورگ, Nutzen = فایده.
- **Binomial distribution (1.3):** as prs-13 (آزمایش / زنجیرهٔ برنولی، موفقیت / ناکامی، ضریب دوحده‌ای، فکتوریل، توزیع دوحده‌ای) ·
  kumuliert = تجمعی · höchstens / mindestens / genau = حد اکثر / حد اقل / پوره · Ausschuss = جنس معیوب (prs-17) · überbucht = بیشتر از ظرفیت
  فروخته شده · Faustregel = قاعدهٔ سرانگشتی · Wurzel-n-Gesetz = قانون جذر n · Galtonbrett = تختهٔ گالتن (the lab name of mathe11-prs) ·
  rechtsschief / linksschief = به راست کج / به چپ کج · Lotto «6 aus 49» = لوتوی «6 از 49» · nCr, binompdf, binomcdf stay.
- **Limits (2.1):** as prs-13 (لیمت، مجانب افقی / عمودی، قطب، سوراخ، متمادی / متمادیت، لیمت چپ / راست) · ganzrational = **کثیرالحدود** (the
  funktionen widget's word, as prs-17; prs-13 wrote کثیرالحد) · gebrochenrational = تابع ناطق کسری · Verhalten im Unendlichen = رفتار در بی‌نهایت
  (prs-17) · stetige Ergänzung = تکمیل متمادی (low) · Definitionslücke = نقطهٔ تعریف‌نشده · Paketporto = کرایهٔ پارسل · Zenon / Achilles =
  زنون الئایی / آشیل.
- **Derivative (2.2, 2.3):** mittlere / lokale Änderungsrate = **میزان اوسط تغییر / میزان لحظه‌ای تغییر** (the forms already in the pages;
  «موضعی» once in brackets) · Differenzenquotient = خارج قسمت تفاضل‌ها · Momentangeschwindigkeit = سرعت لحظه‌ای · grafisches Ableiten =
  مشتق‌گیری گرافیکی · Ableitungsregeln = قاعده‌های مشتق‌گیری · Knick = شکستگی (prs-13) · Exponent = طاقت‌نما, Basis (of a power) = قاعده ·
  Bogenmaß = رادیان · Fluxionsrechnung = حساب فلاکسیون‌ها · Newton / Leibniz / Lagrange = نیوتن / لایبنیتس / لاگرانژ · lab names as the
  other prs books (لابراتوار میل، لابراتوار دیفرنسیال، لابراتوار طاقت).
- **Curve sketching (2.4, 2.5):** Monotonie = صعودی و نزولی بودن, Monotonieintervall = انتروال صعود و نزول, Monotoniesatz = قضیهٔ صعود و نزول (low) ·
  links- / rechtsgekrümmt = انحنای چپ / راست (خم رو به بالا / پایین) (prs-13) · notwendige / hinreichende Bedingung = شرط لازم / کافی ·
  Randwert / Randextremum = قیمت سرحدی / اکستریمم سرحدی · Sattelpunkt = نقطهٔ زینی · Wendetangente = مماس در نقطهٔ انعطاف · Normale = خط نورمال ·
  achsen- / punktsymmetrisch = **متناظر محوری / متناظر مرکزی** · Vorzeichentabelle = جدول علامه · Grenzkosten = مصرف نهایی (low) ·
  Apollonios = آپولونیوس پرگایی, Kegelschnitte = مقاطع مخروطی, Ellipse = بیضی (الیپس).
- **Steckbriefe, optimisation (2.6):** Steckbrief(aufgabe) = **(سؤال) شناسنامهٔ تابع** (prs-12/16) · Ansatz = شکل فرضی · Probe = امتحان ·
  Zielfunktion / Nebenbedingung = تابع هدف / شرط جانبی (prs-13) · Extremwertproblem = مسئلهٔ قیمت اعظمی و اصغری · Optimum = بهترین حالت ·
  Teilchenschwarm (particle swarm) = **ازدحام ذرات** (low; also the lab name) · Lückenschluss = پر کردن خالیگاه · isoperimetrisches Problem =
  مسئلهٔ هم‌محیطی · Dido / Karthago = دیدو / کارتاژ, Vergil: Aeneis = ویرژیل: انه‌اید.
- **Vectors (5.1, 5.2):** as prs-13/prs-14 (وکتور، وکتور موقعیت، وکتور وصل‌کننده «نوک منفی پایه»، طول، وکتور واحد، ترکیب خطی، هم‌خط، مرکز
  ثقل، ضرب سکالری، عمود) · Komponente = **مؤلفه** · resultierende Kraft = قوهٔ محصله · Raute = معین · Raumdiagonale = قطر فضایی ·
  Seitenhalbierende = میانه · Satz des Thales = قضیهٔ تالس · Kosinus-Ähnlichkeit = شباهت کوساینی · Graßmann = هرمان گراسمان (his German book title
  stays, «علم امتداد خطی» once). The German ∘ for the scalar product stays (as prs-13/14); **a number times a vector** is written
  `r \mathbin{\cdotp} \vec{a}` (a `\cdot` would be drawn as × and read as a cross product).
- **Everyday, names:** Schulbus = سرویس, verspätet = ناوقت · Theater-AG = گروه تیاتر, Informatik = درس کمپیوتر · Brille = عینک · Basketball /
  Freiwurf = باسکتبال / پرتاب آزاد · Fahrrad = بایسکل · Radtour = سفر با بایسکل, Gefälle = سرازیری · Skisprungschanze = سکوی پرش اسکی ·
  Freizeitpark = پارک تفریحی · Springbrunnen = فواره · Becken = حوض · Fenster = کلکین · Zaun = کتاره (prs-13) · Dose = قوطی · Schlitten = سورتمه
  (prs-14) · Dachstuhl / First / Sparren = چوب‌بست بام / تیر بالایی / تیر مایل · Kosten / Erlös / Gewinn (firm) = **مصارف / عاید / فایده**,
  Gewinnschwelle / -grenze = آستانهٔ فایده / سرحد فایده (gewinn widget, low) · Stück = دانه · Money stays یورو, cent = سنت.
- **Notation helpers of this book:** formula-only task lists and solutions in `<bdi dir="ltr">` (as prs-13/16); in a Dari line of task
  parts `&rlm;` after a formula item (rlm17.py; a TeX `(… \le b)` must not get one - the script found «b) » inside a formula once, removed by
  hand); number lists in the text with «؛» (decimals) or «،»; sets and vector rows with semicolons (`\{1;\ 2\}`, `(3;\ 1;\ 0)`); points
  $P(1;\ 2;\ 3)$; a plain-text implication arrow between two formulas in a Dari line is **⇐** / **←** (reading direction); a formula that
  would start with «=» after Dari words was moved whole into the result span; Dari in TeX only as `\text{…}` and without digits
  (`P_{\text{باز شدن در سوم}}(\text{موتر پشت در دوم})` – a digit at the start of a Dari `\text` lands at the wrong end); Latin source
  titles in `<bdi dir="ltr">`.

### prs-20 mathefos12-prs (Fachoberschule 12)

Decided 26.12.2026 (prs-20). Grade 12 = **صنف دوازدهم** (the last grade of the لیسه, said on the start page); the school form as prs-17
(«Fachoberschule نوعی مکتب مسلکی در آلمان برای صنف‌های 11 و 12 …»), the final exam stays «امتحان FHR» (Fachhochschulreife named once).
Latin letters for variables, points, vectors and the German initials H, T, W (named once in lb2-3) as prs-13. Where earlier blocks disagree,
the form the widgets in js/buch-prs/ already use was taken. Also the words of the prs-20 rules in `funktionen.js` and `numerik.js`.
(low) = my choice, no Afghan source seen.

- **Structure:** Prüfung (k, lb) = **امتحان** («آماده برای امتحان FHR», k «امتحان»), Wahlbereich 3 = بخش انتخابی 3 (k «انتخابی»), Klausur =
  امتحان کتبی, Lerneinheit = درس, Gebiet (FHR chapter) = ساحه, Checkliste = چک‌لیست, Prüfungsaufgabe = سؤال امتحانی, mündliche Prüfung =
  امتحان شفاهی, Folgefehler = اشتباه ناشی از جواب میانی (prs-14), Abbildung (box title) = شکل.
- **Vectors (1.1–1.4):** as prs-13/prs-14 (وکتور، طول، وکتور موقعیت، وکتور وصل‌کننده «نوک منفی پایه»، وکتور واحد، هم‌خط، ضرب سکالری $\circ$،
  ضرب وکتوری، خط مستقیم، شکل پارامتری، وکتور تکیه، وکتور جهت، امتحان نقطه، نقطهٔ اثر، متنافر، مستوی، وکتورهای سازنده، معادلهٔ مختصاتی،
  وکتور نورمال، نقطهٔ عبور، مثلث اثر، پای عمود، خط عمود، نقطهٔ انعکاس) · Punkt-Richtungs-Form / Zwei-Punkte-Form / Drei-Punkte-Form =
  **شکل نقطه–جهت / شکل دو نقطه / شکل سه نقطه** (low) · Stützpunkt = نقطهٔ تکیه · echt parallel = **موازی واقعی** (low) · Schrägbild =
  **تصویر مایل** (low) · Raumdiagonale = قطر فضایی · Miller-Indizes = اندیس‌های میلر · the other notation of the scalar product
  $\vec a \mathbin{\cdotp} \vec b$ (prs-14), a scalar multiple stays `\cdot` (drawn ×) · Drohne = درون, Kran = جرثقیل, kN / kJ = کیلونیوتن / کیلوژول,
  Flugsicherung = کنترول ترافیک هوایی, Flugfläche FL = سطح پرواز FL, Fuß = فت, nautische Meile = میل بحری, Pavillon = سایه‌بان.
- **Limits, derivative (2.1–2.2):** Folge / Zahlenfolge = **ترادف / ترادف عددی** (the folgen widget and GY 10; prs-13 wrote رشته), Glied = حد
  (folgen widget), konvergent / divergent = **متقارب / متباعد**, Nullfolge = ترادف صفری, Grenzwert = **لیمت** (the analysis widgets; prs-12 لمیت),
  Toleranz = تلورانس (low) · Ableitung, Differenzialquotient, Kettenregel … as prs-13 · Konstantenregel = قاعدهٔ ثابت, Quotientenregel =
  قاعدهٔ تقسیم, Produktregel = قاعدهٔ ضرب · Fluxionsrechnung = حساب فلوکسیون‌ها · Beschleunigung = تعجیل (prs-16) · Achill = آشیل,
  Schildkröte = سنگ‌پشت, Zenon von Elea = زنون الیایی, Skisprungschanze = سکوی پرش اسکی.
- **Curve sketching (2.3–2.4):** Kurvendiskussion = **بررسی منحنی** (low), Schema = طرح · Vielfachheit = **مرتبهٔ تکرار** (prs-17 and the
  ganzrational widget; prs-13 تکرار), einfach / doppelt = ساده / مضاعف · linksgekrümmt / rechtsgekrümmt = انحنای چپ / انحنای راست (خم رو به
  بالا / پایین) · Wendetangente = مماس نقطهٔ انعطاف · Schar = **خانواده**, Funktionenschar = خانوادهٔ توابع, Ortskurve = **منحنی مکان**
  (prs-14; prs-17 منحنی مکان هندسی) · Steckbrief(aufgabe) = **شناسنامه / سؤال شناسنامه** (prs-12) · Extremalaufgabe = مسئلهٔ قیمت اعظمی و
  اصغری, Haupt- / Nebenbedingung = شرط اصلی / شرط جانبی, Zielfunktion = تابع هدف · knickfrei = **بدون شکستگی** (low) · Wabenvermutung =
  حدس شانهٔ عسل.
- **Integral (3):** as prs-14 (تابع اولیه، انتگرال نامعین / معین، ثابت انتگرال‌گیری، انتگرال اساسی، مجموع بالایی / پایینی، نوار، مساحت جهت‌دار،
  قضیهٔ اساسی، تابع تفاضل، حد) · Rechtecksumme = مجموع مستطیل‌ها · Archimedes' Quadratur der Parabel = «تربیع پارابول».
- **Rational, exponential (4.1–4.2):** gebrochenrational = **ناطق کسری** (prs-13), Polstelle = قطب, (hebbare) Lücke = سوراخ (قابل رفع),
  Definitionslücke = **نقطهٔ تعریف‌نشده** (low), waagerecht / senkrecht / schief Asymptote = مجانب افقی / عمودی / مایل, Zähler- / Nennergrad =
  درجهٔ صورت / درجهٔ مخرج, Wertebereich = ساحهٔ قیمت‌ها (W kept) · Eulersche Zahl = عدد اویلر, natürliche Exponentialfunktion = تابع نمایی
  طبیعی, e-Funktion = **تابع e**, Exponentenvergleich = مقایسهٔ توان‌ها, begrenztes Wachstum = رشد محدود, Schranke = حد, Halbwertszeit =
  نیمه‌عمر, Verdopplungszeit = زمان دو برابر شدن · Enzym = انزایم, Substrat = سوبستریت, Michaelis / Menten = میکائیلیس / منتن, Linse =
  عدسیه, Brennweite = فاصلهٔ محراقی, Radiokarbonmethode = روش کاربن رادیواکتیف · units out of TeX: ملی‌گرام در لیتر، درجهٔ سانتی‌گراد
  فی ساعت، متر فی ثانیه مربع.
- **CAS, economics (W):** CAS = سیستم الجبر کمپیوتری (CAS) · GeoGebra commands in English (Derivative, Solve, Integral, Factor, Numeric, If,
  FitPoly, FitExp) with the German name once, as prs-16 · Kosten / Erlös / Gewinn = **مصارف / عاید / مفاد** (low; Afghan economics words),
  Gewinnschwelle / Gewinngrenze / Gewinnmaximum = آستانهٔ مفاد / حد مفاد / مفاد اعظمی (low), Fixkosten = مصارف ثابت (prs-17), Grenzkosten =
  مصارف نهایی, Stück = دانه, Mengenrabatt = تخفیف مقدار · abschnittsweise definiert = **چندضابطه‌ای** (low), Übergangsstelle = جای اتصال ·
  Regression, Bestimmtheitsmaß, Interpolation / Extrapolation as prs-16 · Zentralprojektion = **تصویر مرکزی** (low), Fluchtpunkt = نقطهٔ گریز,
  Perspektive = پرسپکتیف.
- **Notation helpers of this book:** formula-only lists with `&rlm;` after each item (prs-17), points always `;\ ` (also in kept formula lines);
  plain-text arrows in Dari sentences («یک حل ← نقطهٔ عبور») point in the reading direction, ←; a ratio in `<bdi dir="ltr">1 : 2</bdi>`;
  the FHR chapter links its FOS 11 revision cards to `../mathefos11-prs/` (as the Ukrainian edition links to -uk). Widget rules of this block:
  `funktionen.js` ganzrational – the summary separators « · » become «،» (a middle dot next to Persian digits reads as ۰: «−۳ · ۴» ≈ «−۳۰۴»)
  and its list arrow → becomes ←; `numerik.js` flaeche – the result line separators « · » become «،».

### prs-21 mathe13-prs (Berufliches Gymnasium 13)

Decided 26.12.2026 (prs-21). Grade 13 of the Berufliches Gymnasium = **صنف سیزدهم**, the Abitur year («سال Abitur»); the start page
says that the لیسه in Afghanistan ends with grade 12 and grade 13 is one year more («یک سال بیشتر از آن»), names کورس اساسی (Grundkurs,
this book) / کورس پیشرفته once. Wahlpflicht 1 = **بخش انتخابی 1**, the chapter numbers W.1–W.3 and A stay those of the German book
(the start page says W = Wahlpflicht once). Letters, sin/cos/ln, H₀/H₁ and vectors as prs-13/14/19. Where an older block had a word,
it was kept; (low) = my choice, no Afghan source seen. Also the words of the prs-21 blocks of `js/buch-prs/integral.js` and `vektoren.js`.

- **Integral (3.1–3.4):** as prs-14 (تابع اولیه، انتگرال نامعین / معین، ثابت، قاعدهٔ طاقت، قاعدهٔ ضریب ثابت / جمع، قضیهٔ اساسی، حد پایین / بالا،
  موجودی بازسازی‌شده، میزان تغییر، میزان جریان ورودی، جمع‌پذیری انتروال‌ها، روش مستطیل‌ها / ذوزنقه‌ها، نقطهٔ تکیه، قاعدهٔ بشکهٔ کپلر) ·
  rückwärts ableiten = **مشتق‌گیری معکوس** · Nachweis (durch Ableiten) = ثبوت · Anfangsbedingung = شرط آغازین · Linearität = خطی بودن ·
  Gesamtänderung = تغییر کلی · Flächenfunktion = تابع مساحت · Betrag = قیمت مطلقه, an Nullstellen zerlegen = در صفرها تقسیم کردن ·
  Differenzfunktion = تابع تفاضل · Mittelwert einer Funktion = **قیمت اوسط** (mean of data: اوسط) · Messwerte = قیمت‌های اندازه‌گیری‌شده ·
  Leistung = توان, kW / kWh = کیلووات / کیلووات ساعت, Federkonstante = ثابت فنر, Arbeit = کار · INTEGRAL-REAKTOR (lab) = راکتور انتگرال ·
  Eingangstest 13 = آزمون ورودی صنف 13 · Leibniz = لایبنیتس, Barrow = آیزک بارو, Archimedes von Syrakus = ارشمیدس سیراکوزی,
  Kepler (Linz, Fassregel) = کپلر (لینتس، قاعدهٔ بشکه).
- **Inferential statistics (4.1, 4.2):** as prs-14 (نمونه، جامعهٔ احصائیوی، اوسط / واریانس نمونه، فرضیهٔ صفر، ساحهٔ رد، قیمت بحرانی، قاعدهٔ
  تصمیم، خطای نوع اول / دوم، متحول آزمون) · Gegenhypothese = **فرضیهٔ مقابل** (low) · Signifikanz(test) = **معنی‌داری** (آزمون معنی‌داری;
  the widget word; prs-14 wrote معناداری) · rechts- / linksseitig = **یک‌طرفهٔ راست / یک‌طرفهٔ چپ** (signifikanztest widget) · verwerfen =
  رد کردن · repräsentativ = نماینده (low) · Schätzproblem / Testproblem = مسئلهٔ تخمین / مسئلهٔ آزمون (low) · Verzerrung = کج شدن نتیجه (low) ·
  Umfrage = سروی · Prozentpunkt = واحد فیصدی · Wahlberechtigte = رأی‌دهندگان, Partei = حزب · Stichprobenkennwerte = مشخصه‌های نمونه ·
  Literary Digest / Gallup / Fisher («خانمی که چای را آزمود») named in Latin once in `<bdi dir="ltr">`.
- **Lines and planes (W.1–W.3):** as prs-13/14/20 (خط مستقیم، مستوی، معادلهٔ پارامتری، شکل پارامتری، وکتور تکیه / جهت، نقطهٔ تکیه، امتحان
  نقطه، نقطهٔ اثر، مثلث اثر، وکتورهای سازنده، وکتور نورمال، ضرب وکتوری، معادلهٔ مختصاتی، شکل قطعه‌های محوری، منطبق / موازی / متقاطع / متنافر،
  موازی واقعی، زاویهٔ تقاطع، پای عمود) · Gleichsetzen = **مساوی قرار دادن** (geradenlage widget) · Komponente = مؤلفه · Schrägbild of a
  pen in space: دو قلم در فضا · Oberfläche = مساحت تمام سطوح, Mantel = سطح جانبی, Grundfläche = قاعده / مساحت قاعده (os8) ·
  Pyramidenstumpf = هرم ناقص (low) · Elle = ذراع · Descartes = رنه دکارت, «Discours de la méthode» = گفتار در روش, kartesisch = کارتیزی,
  Fermat = پیر دو فرما · Lambert (Photometria) = یوهان هاینریش لامبرت.
- **Further applications (6):** Funktionenschar = خانوادهٔ توابع, Ortskurve = منحنی مکان (prs-14) · wandernde Scheitel = رأس‌های سرگردان ·
  Lösbarkeit = **قابل حل بودن** · Sonderfall = حالت خاص · Kosten / Erlös / Gewinn = **مصارف / عاید / مفاد** (as prs-20; the gewinn widget
  of analysis.js still says فایده) · Gewinnschwelle / Gewinngrenze / Gewinnmaximum = آستانهٔ مفاد / حد مفاد / مفاد اعظمی · Grenzerlös =
  عاید نهایی · Stückkosten = مصارف فی دانه · Betriebsoptimum = بهینهٔ تولید (low) · Preisuntergrenze = حد پایین قیمت · ertragsgesetzlich =
  مطابق قانون بازده (low) · Cournot = آنتوان اوگوستن کورنو, Cournotscher Punkt = نقطهٔ کورنو · Fließband = تسمهٔ نقاله.
- **Abitur chapter:** Gebiet = ساحه, Abituraufgabe = **سؤال Abitur**, Checkliste = چک‌لیست, Operatoren = فعل‌های سؤال, Ansatz = شکل فرضی,
  Folgefehler = اشتباه ناشی از جواب میانی (prs-14) · Hochwasser = سیلاب, Stausee = بند, Rücksendung = بستهٔ برگشتی, Zelt = خیمه,
  Zeltstoff = تکهٔ خیمه. The revision cards link to the Dari editions (`../mathe12-prs/`, `../mathe11-prs/`), as the other editions link to
  their own language (wrap.py reports these hrefs as its only differences).
- **Notation helpers of this book:** points `P(1;\ 2;\ 3)` and vector rows `(1;\ -1;\ 2)` in all TeX (also in TeX copied from other
  books), sets `\{0;\ \ldots;\ 9\}`, data lists `-2;\ 2;\ 0`; a number times a vector `t \mathbin{\cdotp} \vec{u}` (and in the widgets by
  the prs-21 rule of `vektoren.js`); formula-only solution lists in `<bdi dir="ltr">`; in task-part lines `&rlm;` after a formula item,
  also when the item has a Persian comma between two formulas («a) $F$، $f$ b) …»); a formula that would start with «=» after Dari words
  was moved whole into the result span (lb6 example 1); plain-text arrows ← in the reading direction; thousands `1&nbsp;000`; units out
  of TeX (لیتر، متر، متر مربع، متر مکعب، کیلووات ساعت، ژول، درجهٔ سانتی‌گراد).

### prs-22 mathe12lk-prs (Berufliches Gymnasium 12 LK)

Decided 26.12.2026 (prs-22). BGY 12 LK takes the Dari of BGY 12 (prs-19), GY 11 LK (prs-15) and GY 12 LK (prs-18) wherever the German line
is the same (translation memory of all Dari pages, line by line; pages whose line count differs from the German were aligned by their tag
skeleton). Grade = صنف دوازدهم, Leistungskurs = **کورس پیشرفته** (the start page explains it as in mathe12-prs and mathegy12lk-prs). The
unified terms of round 7 were applied to everything taken over: krank / gesund = **مریض / صحت‌مند** (prs-19 had بیمار / صحتمند),
Gewinn (profit) = **مفاد** (Nutzen stays فایده), Grenzwert = لیمت, ganzrational = کثیرالحدود. Also the words of the new module
`js/buch-prs/bgy12lk.js` (titelbildbgy12lk, verteilungsfunktion). (low) = my choice, no Afghan source seen.

- **Random variables (1.1, 1.2):** Satz von der totalen Wahrscheinlichkeit = **قضیهٔ احتمال کل** (prs-15), Zerlegung (of the sample space) =
  **افراز** (low), Pfad = مسیر · Verteilungsfunktion = **تابع توزیع**, Wahrscheinlichkeitsfunktion = **تابع احتمال** (low), Treppenfunktion =
  تابع زینه‌ای (prs-13), Treppe / Stufe = زینه / پله, Sprungstelle / Sprunghöhe = نقطهٔ جهش / بلندی جهش, «höchstens / mehr als / zwischen» =
  «حد اکثر / بیشتر از / میان», abschnittsweise angeben = به شکل چندضابطه‌ای نوشتن (prs-15) · Verschiebungssatz = **قضیهٔ انتقال** (low),
  Bonus = جایزه, Gewinnerwartungswert = قیمت متوقعهٔ برد, Summand = جمع‌شونده · Zulieferer / Lieferant = تهیه‌کننده, Sensor = سنسور,
  Qualitätsprüfung = کنترول کیفیت, defekt = معیوب, natürliche Häufigkeiten = فریکونسی‌های طبیعی (prs-15), Mammografie = ماموگرافی,
  Brustkrebs = سرطان سینه, Befund = نتیجهٔ معاینه, Ausgangswahrscheinlichkeit = احتمال آغازین, Chor = گروه سرود, Bus und Bahn = بس و قطار.
- **Binomial distribution (1.3):** gesuchtes n oder p = **n یا p مطلوب**, logarithmieren = لوگاریتم گرفتن (the spelling of all pages),
  binomischer Lehrsatz = قضیهٔ دوحده‌ای, Galtonbrett: Kugeln = مهره‌ها (the word of the galton widget).
- **Limits, derivative (2.1, 2.2):** Unstetigkeitsstelle = **نقطهٔ عدم متمادیت**, hebbare Unstetigkeit = عدم متمادیت قابل رفع (prs-15),
  Lücke = سوراخ, stetig ergänzen = به شکل متمادی تکمیل کردن, Nahtstelle = نقطهٔ اتصال, Zwischenwertsatz = قضیهٔ قیمت میانی, Taxitarif =
  تعرفهٔ تکسی · differenzierbar / Differenzierbarkeit = **مشتق‌پذیر / مشتق‌پذیری**, «differenzierbar heißt stetig» = «مشتق‌پذیر یعنی
  متمادی», glatt zusammensetzen = هموار وصل کردن, Gegenbeispiel = مثال نقض, Grundstück = زمین, Grenzerlös = **عاید نهایی** (low).
- **Rules (2.3, 2.4):** Logarithmusfunktion = تابع لوگاریتمی, Umkehrfunktion = تابع معکوس, Kehrwert = معکوس, Logarithmengesetze = قانون‌های
  لوگاریتم, Spiegelachse = محور انعکاس · Produktregel = **قاعدهٔ ضرب**, Verkettung = **ترکیب / تابع مرکب**, innere / äußere Funktion =
  تابع درونی / بیرونی, Ausklammern = بیرون کشیدن جزء ضربی مشترک, Quotientenregel = قاعدهٔ خارج قسمت, Satz vom Nullprodukt = قضیهٔ حاصل ضرب
  صفر, «trigonometrischer Pythagoras» = «فیثاغورث مثلثاتی», Konzentration = غلظت, Wirkstoff = مادهٔ مؤثر, Bateman-Funktion = تابع بیتمن,
  harmonische Schwingung = نوسان هارمونیک, Leibniz' «Nova methodus» = «روش نوی» لایبنیتس (the Latin title stays).
- **Curve sketching, models (2.5–2.8):** globales / lokales Extremum = **اکستریمم مطلق / نسبی** (prs-15), Kandidat = نامزد,
  Fallunterscheidung = جدا کردن حالت‌ها (heading: بررسی حالت‌ها, prs-18), Wendetangente = مماس در نقطهٔ انعطاف (prs-19, also as a graph
  label), Absatz (sales) = فروش, App / Nutzer = اپلیکیشن / استفاده‌کننده · Lückenschluss = پر کردن خالیگاه (prs-19, also the graph label),
  Bestand = موجودی, Methode der kleinsten Quadrate = روش کمترین مربع‌ها, Ceres / Zwergplanet = سرس / سیارهٔ کوتوله, Piazzi, von Zach,
  Olbers = پیاتزی، فون تساخ، اولبرس · Baumstamm = تنهٔ درخت, Balken = شاه‌تیر, Tragfähigkeit = ظرفیت باربری.
- **Vectors (6.1, 6.2):** dreiseitige Pyramide = **هرم مثلث‌القاعده**, Spitze = رأس بالایی, Grundfläche = قاعده, Seitenhalbierende = میانه,
  Raute = معین (prs-19), a number times a vector `\tfrac34 \mathbin{\cdotp} \vec{DG}` (prs-19).
- **Notation helpers of this book:** formula-only task lists in `<bdi dir="ltr">` (as prs-19); a «·» between two formulas in a Dari line
  became «؛» in the lines I wrote (a «·» between Persian digits reads like ۰); a Latin comma between formulas «،» (commafix); points
  `P(1;\ 2;\ 3)` in TeX; percentages 30٪ in the text; numbers in words where a percentage would follow a formula directly («تهیه‌کنندهٔ
  $Z_1$ پنجاه فیصد …», else the formula and the number merge into one left-to-right run); `$$… \quad \text{für } x > 0$$` became
  «برای $x > 0$: $$…$$»; a section title that starts with Latin letters got a Dari word first («مشتق eˣ، sin x و cos x»), so that the entry
  starts right to left in the table of contents; data-ph of answers with units in Dari (متر، متر مربع) or a letter («c =»).

### prs-24 pruefung-prs, Abitur (Prüfungstraining)

Decided 26.12.2026 (prs-24). Title «تمرین امتحان ریاضی · Abitur، BLF و Vergleichsarbeit», short «تمرین امتحان», widmung «تقدیم به فرانسیسکا و
فرانتس». The shared decisions of both halves (Abitur, BLF, Vergleichsarbeit, Berufliches Gymnasium, MMS stay German; Teil A / B = بخش A / B; BE = نمره;
AFB I/II/III = سطح دشواری I/II/III; Hilfsmittel = وسایل کمکی; Taschenrechner = ماشین حساب, GTR = ماشین حساب گرافیکی; GK / LK = کورس اساسی / کورس
پیشرفته, short اساسی / پیشرفته; Generalprobe = تمرین نهایی; Lösung = حل) are used throughout. abi-ueberblick explains Abitur and Berufliches
Gymnasium in the hero, Grundkurs / Leistungskurs, BLF and Vergleichsarbeit in the first text box. Also the words of the prs-24 blocks of
`js/buch-prs/pruefung.js` and `bgy13lk.js`. (low) = my choice, no Afghan source seen.

- **Structure of every chapter:** Kapitel = فصل, Überblick = نگاه کلی, Aufgabe = سؤال, Pflichtaufgabe = سؤال اجباری, Wahlaufgabe = سؤال انتخابی,
  Teilaufgabe = قسمت سؤال, Ankreuzaufgabe = سؤال چندگزینه‌ای, ankreuzen = علامت زدن, "Richtig ist (B)" = «جواب درست (B) است», Kennziffer = کود
  (Kennziffer named once) · boxes: DAS WIRD GEPRÜFT = این‌ها امتحان می‌شود, CHECK-IN: DAS BRAUCHST DU = آمادگی: این‌ها را لازم دارید,
  WERKZEUGKASTEN = جعبهٔ ابزار (sub آنچه برای این فصل لازم دارید), MERKE = به یاد داشته باشید, STRATEGIE = استراتیژی, METHODE = روش, INTERAKTIV =
  تعاملی · bands: AFB I · REPRODUZIEREN / II · ZUSAMMENHÄNGE / III · BEURTEILEN = سطح دشواری I · بازتولید / II · ارتباط‌ها / III · ارزیابی,
  RÜCKBLICK · DIE IDEE UND DIE FALLE = مرور · ایده و دام (Falle = دام), TEST · DIESELBEN IDEEN, NEUE ZAHLEN = آزمون · همان ایده‌ها، عددهای نو ·
  captions "Zu c)" = «مربوط به c)» · footer «Doc Alvers Mathe-Labor · تمرین امتحان ریاضی · بر اساس نوع سؤال‌های امتحان‌های Abitur و BLF زاکسن و
  Vergleichsarbeit صنف 11 از 2021/22 تا 2024/25.» and «همهٔ متن‌ها، سؤال‌ها و شکل‌ها محتوای خود این کتاب است. امتحان‌های اصلی نقل نمی‌شوند.»
- **Operators** (the table once in abi-ueberblick, Dari verb + German operator in «…»; in the tasks only the plural verb): angeben / nennen =
  بنویسید / نام ببرید, berechnen / bestimmen / ermitteln = محاسبه کنید / معلوم کنید / دریابید, zeigen / nachweisen = نشان دهید / ثابت کنید,
  begründen = دلیل بیاورید, beurteilen = ارزیابی کنید («این ادعا را ارزیابی کنید: «…»»), deuten = تفسیر کنید, untersuchen = بررسی کنید,
  entscheiden = تصمیم بگیرید, skizzieren = خاکه کنید (prs-14).
- **Analysis:** Schar = خانواده (Scharkurve = منحنی خانواده, Funktionenschar = خانوادهٔ توابع), Ortskurve = منحنی مکان, Nahtstelle = **جای اتصال**,
  knickfrei = بدون شکستگی, Ruck = **تکان** (low), Übergangsbogen = کمان انتقالی, Klothoide = کلوتوئید, Gefälle = سرازیری, Periode = دوره, Mittellinie
  (sine) = خط وسط, Halbgerade = نیم‌خط, Winkelhalbierende = خط ناصف‌الزاویه, Punktspiegelung = انعکاس مرکزی, Symmetriezentrum = مرکز تناظر,
  Halbwertszeit = نیمه‌عمر (the exponential word), Sättigungsgrenze = حد اشباع, Prozentpunkt = واحد فیصدی, Akku / Ladegerät = بتری / چارجر,
  Leistung / Energie = توان / انرژی (kW, kWh = کیلووات، کیلووات ساعت), Konzentration = غلظت, Flächeneinheit (FE) = واحد مساحت.
- **Geometry:** Walmdach = **بام چهارشیبه** (low), Pultdach = بام یک‌طرفه (low), First(linie) = (خط) **تیغهٔ بام** (low), Traufe = لبهٔ بام, Quader =
  مکعب مستطیل, Kompaktheit = فشردگی, Hüllfläche = سطح پوش, Aufriss / Aufsicht = نمای روبه‌رو / نمای از بالا, gleichschenklig = متساوی‌الساقین,
  Gerätehaus = خانهٔ ابزار, Pavillon = سایه‌بان (prs-20) · the x-y-Ebene is written `مستوی $xy$`: the German `$x$-$y$` reads «y-x» in a right-to-left
  line.
- **Linear algebra:** Mengeneinheit (ME) = **واحد مقدار** (ME named once; slider values of the leontief widget «100 واحد»), Rohstoff / Zwischen- /
  Endprodukt = مادهٔ خام / محصول میانی / محصول نهایی, Verflechtungsdiagramm = دیاگرام زنجیرهٔ تولید, Gozinto-Graph = گراف گوزینتو, Deckungsbeitrag =
  **سهم پوشش** (low), variable / fixe Kosten = مصارف متغیر / ثابت, Erlös = عاید, Gewinn = مفاد, Lager = گدام, überbestimmt = بیش از حد معین ·
  Technologiematrix = **ماتریس تکنالوژی**, Leontief-Inverse = معکوس لئونتیف, Sektor = سکتور, Endnachfrage = تقاضای نهایی, Konsum = مصرف,
  Input-Output-Tabelle = جدول ورودی–خروجی, Determinante = دترمینانت, invertierbar = معکوس‌پذیر, Entwicklung nach der Zeile = بسط نسبت به سطر,
  Landwirtschaft / Industrie / Dienstleistung = زراعت / صنعت / خدمات (letters L, I, D of the widget table stay) · the matrix product stays `\cdot`
  (drawn ×) as in prs-13.
- **Stochastics:** Signifikanz = **معنی‌داری** (Festlegung round 7; the translation memory once gave معناداری of GY 12, corrected), Annahmebereich =
  ساحهٔ قبول, Gegenhypothese = فرضیهٔ مقابل · Los / Losbude = تکت / غرفهٔ لاتری, Glücksrad = چرخ بخت, Sektor (wheel) = **قطاع**, Hauptgewinn =
  جایزهٔ بزرگ, Kugel = مهره, Gesetz der großen Zahlen = قانون عددهای بزرگ · Einsatz / Auszahlung / Gewinn (game) = **شرط / جایزه / برد**: the words
  of the fairesspiel widget on the same page (prs-11); prs-13/prs-19 chapter texts and the zufallsgroesse widget say فیس بازی / پول دریافتی - one
  of the two should go · Beanstandung = ایراد, Zulieferer = تأمین‌کننده, schadhaft = معیوب, Bayes = بیز · German event letters (S Schüler, G Grill)
  named once in the text.
- **Everyday:** Keller = تهکاوی, Schublade = دراز میز, Grillstand = غرفهٔ کباب, Schulfest = جشن مکتب, Vereinsfest = جشن باشگاه, Achterbahn = ترن
  هوایی, Lern-App = اپلیکیشن آموزشی, Versandhandel = فروش آنلاین, Retoure = برگشتی, See = جهیل, Ufer = ساحل, Kabel = کیبل, Verteilerkasten = صندوق
  توزیع برق, Becquerel = بکرل, Energydrink = نوشابهٔ انرژی‌زا, Bakterienkultur = کشت باکتری, Wirkstoff = مادهٔ مؤثر, Photovoltaikanlage = سیستم برق
  آفتابی (فوتوولتاییک).
- **Notation helpers of this book:** points with `;\ ` in the chapter TeX (the conversion of `\mid` leaves conditions `P(X \le 39 \mid p = 0{,}25)`,
  events and the scheme `(E - A \mid E)` alone); vector rows `(1;\ 0;\ 0)`; a number times a vector `\mathbin{\cdotp}`; units out of the TeX
  («$6$ متر»); every SVG label with a German word and every SVG aria-label translated («8 €» → «8 یورو»); lab cards link to the Dari books
  (mathe11/12/12lk/13, mathegy10 -prs), the BGY 13 LK cards stay on the German mathe13lk with «(آلمانی)» until it exists in Dari (round 8);
  a ratio in task text `<bdi dir="ltr">1 : 7</bdi>`.

### prs-24b pruefung-prs, BLF und Vergleichsarbeit (Prüfungstraining)

Decided 26.12.2026 (prs-24b: start page, blf-*, va-*). The shared list of both halves is followed (Abitur, BLF, Vergleichsarbeit,
Berufliches Gymnasium, MMS stay German and are explained once on the start page; بخش A / B، نمره، سطح دشواری I–III، وسایل کمکی،
ماشین حساب، کورس اساسی / پیشرفته، تمرین نهایی، حل، صنف دهم / یازدهم). Box titles, band labels and the footer are those of the
Abitur half (prs-24): شروع، جعبهٔ ابزار (ابزار)، این‌ها امتحان می‌شود، آمادگی: این‌ها را لازم دارید، آنچه برای این فصل لازم دارید،
برای تکرار، سطح دشواری I · بازتولید / II · ارتباط‌ها / III · ارزیابی، مرور، ایده و دام، آزمون، همان ایده‌ها، عددهای نو، دور 1.
(low) = my choice, no Afghan source seen.

- **Exam words:** BE = **نمره**, so the school grade (Note 1–6) is **درجه** (low), explained once in each overview («درجه در آلمان از 1
  (بهترین) تا 6 (ضعیف‌ترین)»; Notenskala = جدول درجه‌ها, eine Vier = درجهٔ 4 (کامیاب)) · Klassenarbeit = امتحان صنفی · Ankreuzaufgabe =
  **سؤال چندگزینه‌ای**, ankreuzen = علامت زدن · Satz 1 / 2 (of Teil A) = **سری 1 / 2** · Aufgabe = **سؤال**, Teilaufgabe = سؤال فرعی ·
  Aufgabenblatt = ورق سؤال‌ها · Zeichengeräte = وسایل رسم · Wörterbuch = قاموس · Formelsammlung = مجموعهٔ فورمول‌ها (Tabellen- und
  Formelsammlung = مجموعهٔ جدول‌ها و فورمول‌ها) · Rechenweg = راه حل · Näherungswert = قیمت تقریبی · Abzug = کم شدن نمره · Wecker = زنگ
  ساعت · Falle = دام · Strategie = راهبرد · Überblick = نمای کلی · MMS = modulares Mathematiksystem: ماشین حسابی که CAS، گراف، جدول
  محاسباتی و هندسهٔ پویا را با هم دارد (start page) · BGY Klasse 11 = «BGY، صنف یازدهم» (kapitel.js when).
- **Operators (tasks in the plural, no German in brackets – the operator table is prs-24's abi-ueberblick):** berechnen = محاسبه کنید ·
  bestimmen = دریابید · ermitteln = معلوم کنید · angeben = بنویسید · begründen = دلیل بیاورید · zeigen = نشان دهید · nachweisen = ثابت
  کنید · beurteilen = ارزیابی کنید · deuten / interpretieren = تفسیر کنید · prüfen / untersuchen = بررسی کنید · skizzieren = خاکهٔ … را رسم
  کنید · erläutern = توضیح دهید · beschreiben = توضیح دهید · lösen = حل کنید · aufstellen = بسازید · umstellen nach = نسبت به … تبدیل کنید.
- **Functions:** Anstieg / Steigung (of a line) = **میل** (gerade widget), Steigung in Prozent / Neigungswinkel (ramps, roofs) = میلان به
  فیصد / زاویهٔ میلان (prs-9) · y-Achsenabschnitt = عرض از مبدأ · Senkrechte = خط عمود · Scheitelform = شکل رأس · Polstelle = قطب ·
  Definitionslücke = نقطه‌ای که در ساحهٔ تعریف نیست · Argument (x-value) = قیمت $x$ · streng monoton steigend = اکیداً صعودی · LE / FE =
  واحد طول / واحد مساحت · Hyperbel = هایپربول · Spiegelbild = انعکاس · Sehne = وتر · Berührpunkt = نقطهٔ تماس · Diskriminante =
  دیسکریمینانت · p-q-Formel = فورمول p-q · Halbwertszeit = **نیمه‌عمر** (prs-16) · Raumtemperatur = حرارت اتاق.
- **Chance:** Pasch = **دو خال یکسان**, Augensumme = مجموع خال‌ها · Erwartungswert = **قیمت متوقعه** · Einsatz / Auszahlung / Gewinn
  (game) = شرط / جایزه / برد · Los / Gewinnlos / Niete = تکت / تکت برنده / **تکت پوچ** · Lostrommel = صندوق لاتری, Losbude = دکان
  لاتری · Kopf (coin) = شیر · Ass = آس · Skatblatt = دستهٔ کارت بازی · Bezugsgruppe = **گروه مرجع** · Merkmal = ویژگی · zufrieden = راضی.
- **Solids, triangles:** Gewächshaus = گلخانه · Stirnseite = دیوار سر · Glasdach = سقف شیشه‌ای · Eiswaffel = قیف شیریخ, Eiskugel =
  گلولهٔ شیریخ · Öffnungswinkel (camera) = زاویهٔ دید, (cone) = زاویهٔ رأس · Boje = بویه · Peilung = نشانه‌گیری · Nebenwinkel = زاویهٔ
  مجاور (مکمل) · Umkreis / Inkreis = دایرهٔ محیطی / محاطی · Slipanlage = سرازیری کشتی · Fahrmischer = موتر کانکریت‌ساز.
- **Places, people, culture:** Kriebstein, Bastei, Lilienstein, Königstein, Görlitz, Pillnitz, Moritzburg = کریبشتاین، باستای، لیلین‌اشتاین،
  کونیگ‌اشتاین، گورلیتس، پیلنیتس، موریتسبورگ (German name in brackets where it is a sight) · Striezelmarkt = بازار جشن کریسمس درسدن ·
  **Glühwein → «نوشیدنی گرم»** (cups of a hot-drink stall; the mathematics is unchanged) · Weihnachtspyramide = هرم کریسمس (explained
  once) · Engel / Bergmann = فرشته / معدنچی · Mensa = طعام‌خانه · Lena = لیلا, Tom = احمد.
- **Notation helpers of this half:** points $(2;\ 5)$ also in SVG labels (post-fixed where the label had no word); units out of the
  formulas («$12$ متر»), inside TeX only as the last item (`\approx 66{,}8\ \text{متر مکعب}`) – **a Dari `\text{}` followed by
  more digits in the same formula turns the rest round** (`$1\ \text{لیتر} = 1\ \text{دسی‌متر مکعب}$` shows «دسی‌متر مکعب ۱ = لیتر ۱»):
  such unit equations are sentences («$1$ لیتر برابر $1$ دسی‌متر مکعب است»); a Latin letter right before a number in Dari prose is
  avoided («بخش B سی نمره دارد»); SVG labels that start with a Latin letter sit in U+2067 … U+2069; axis labels «x به متر», «T به درجه»
  (short, the y-axis label grows to the left).

### prs-23 mathe13lk-prs, lb3-1 … wp1-1 (Berufliches Gymnasium 13 LK)

Decided 26.12.2026 (prs-23). BGY 13 LK takes the Dari of BGY 13 (prs-21), BGY 12 LK (prs-22) and GY 12 LK (prs-18) wherever the German
line is the same (translation memory of all Dari pages, line by line, mathe13-prs first; about 85 % of the lines came over unchanged).
Grade = صنف سیزدهم, Leistungskurs = **کورس پیشرفته** (the start page explains both as mathe13-prs and mathe12lk-prs do), Wahlpflicht 1 / 2 =
**بخش انتخابی 1 / 2**, the chapter numbers W1.1 … W2.3 stay. The unified terms of round 8 hold everywhere. (low) = my choice, no Afghan source seen.

- **Integral, LK parts (3.1–3.4):** Satz und Beweis = **قضیه و ثبوت**, Nachweis / nachweisen (by differentiating) = ثبوت / **ثابت کردن**
  (prs-21), Voraussetzung „Intervall“ = شرط «انتروال», Monotoniesatz = قضیهٔ صعودی و نزولی بودن (prs-15), Integrand = **تابع زیر انتگرال**
  (prs-18), faktorweise integrieren = ضریب به ضریب انتگرال گرفتن, Term und Variable (CAS input) = عبارت و متحول, die Lücke bei minus eins =
  خالیگاه در منفی یک (low), Glasscheibe = شیشهٔ کلکین, Gurke = بادرنگ, Weinfass = **بشکهٔ چوبی** (no wine in an Afghan school book),
  Fass aus Scheiben = بشکه‌ای از قرص‌ها, Hohlkörper = جسم میان‌خالی (prs-18), Sekundarstufe I = صنف‌های 5 تا 10, Vernetzen mit der Wirtschaft =
  پیوند با اقتصاد, Offene Aufgabe = **سؤال باز**, Max = فرید (as mathegy12lk-prs), Lena = زهرا.
- **Normal distribution, statistics (4, 5.1, 5.2):** as prs-18/prs-21 · Tabellenkalkulation = **جدول محاسباتی** (prs-18); the German function
  names stay in `<code>` (NORM.VERT, WAHR, MITTELWERT, STABW.S) and the English ones follow once in `<bdi dir="ltr">` (as the Ukrainian
  edition does) · Hochrechnung = برآورد برای کل (prs-18), Verschiebungssatz = قضیهٔ انتقال (prs-22), Tests planen = آزمون‌ها را طرح‌ریزی کردن,
  statistische Sicherheit = اطمینان احصائیوی (prs-18), Bäckerei = نانوایی, Abfüllmaschine = ماشین پُرکننده, «FÜR DEN LEISTUNGSKURS» =
  «برای کورس پیشرفته».
- **Planes (W1.1):** Hessesche Normalform = **شکل نورمال هسه** (also for «HNF», never abbreviated), Abstand mit Vorzeichen = **فاصلهٔ علامه‌دار**
  (prs-18), Einheitsvektor = وکتور واحد, Punktprobe = امتحان نقطه, Spannvektor = وکتور سازنده, Ebenenbüschel = دستهٔ مستوی‌ها (prs-18), Buchrücken =
  پشت کتاب · „in der Ebene“ meaning two dimensions = **در دو بعد** (مستوی is the plane in space; «در مستوی، یک خط مستقیم نقش مستوی را …» would be
  nonsense), Idee = ایده.
- **Start page, kapitel.js:** Populationsmodelle = **مدل‌های جمعیت** (low; W2.3 is prs-23b's, who may choose otherwise – then the description of
  kapitel.js and the start page follow), Käferpopulation = جمعیت یک نوع قنغوزک (low), Volkswirtschaft = اقتصاد یک کشور, Leontief = لئونتیف
  (prs-24), Histogramm = هستوگرام.
- **Notation helpers of this book:** lessons and examples that the LK book numbers differently from the book they came from (lb3-4, lb5-2,
  wp1-1) follow the German ids, data-toc-k, h2 numbers and «مثال n»; four digits without a group space in the text (3750, 1000 – lines taken over
  from mathe13-prs had «1 000»); points and vector rows `(1;\ 2;\ 3)` in all TeX (vec21.py of prs-21); units out of TeX (دسی‌متر مکعب، گرام);
  `&rlm;` after formula-only task parts; Persian commas between formulas.


### prs-23b mathe13lk-prs, wp1-2 … abi (Berufliches Gymnasium 13 LK)

Decided 26.12.2026 (prs-23b: the chapters wp1-2 … abi, their entries in kapitel.js, the prs-23b blocks of `js/buch-prs/bgy13lk.js`
and `analysis.js`). BGY 13 LK takes the Dari of BGY 13 (mathe13-prs), of the Prüfungstraining (abi-leontief, abi-matrizen) and of the
LK books wherever the German line is the same (translation memory of all Dari pages, line by line). Leistungskurs = کورس پیشرفته,
Wahlpflicht 1 / 2 = بخش انتخابی 1 / 2, Lernbereich 7 = بخش آموزشی 7; the chapter numbers W1.2 … W2.3, 7.1, 7.2, A stay. "FÜR DEN
LEISTUNGSKURS" = برای کورس پیشرفته. (low) = my choice, no Afghan source seen.

- **Lines and planes (W1.2, W1.3):** as prs-21 (وضعیت‌ها نسبت به هم، نقطهٔ تقاطع، نقطهٔ اثر، خط تقاطع، خط اثر، زاویهٔ تقاطع، پای عمود، شکل
  نورمال هسه، مساحت تمام سطوح) · Satteldach = **بام دوطرفه**, First = **نوک بام** (prs-15/18/21; prs-24 wrote تیغهٔ بام) · Neigung gegen die
  Waagerechte = میلان نسبت به خط افقی · Lampe = چراغ, Funkantenne = انتن رادیو, Hang = دامنهٔ کوه · Lotfußpunkt spiegeln = انعکاس دادن نسبت به
  مستوی · schiefe Grundfläche = قاعدهٔ مایل · Widget (in the chapter text) = **بخش تعاملی** (as all Dari books, not ویجت).
- **Matrices (W2.1):** Matrizenprodukt = حاصل ضرب ماتریس‌ها, verkettet = **هم‌خوان** (prs-13/15), Typ $(m;\ n)$ = نوع, Eintrag = **عنصر**,
  quadratisch = مربعی, Einheits- / Null- / Diagonalmatrix = ماتریس واحد / صفر / قطری, Transponierte = ترانسپوز (low), Kommutativ- /
  Assoziativ- / Distributivgesetz = خاصیت تبدیلی / اتحادی / توزیعی, Falksches Schema = طرح فالک, Zeilenvektor = وکتور سطری, Potenz = توان,
  invertierbar (regulär) / nicht invertierbar (singulär) = **معکوس‌پذیر (غیرمنفرد) / معکوس‌ناپذیر (منفرد)** (low), Gauß-Jordan-Verfahren =
  روش گاوس–جوردن, Zeilenumformung = عملیه‌های سطری, Nullzeile = سطر صفر, Matrizengleichung = معادلهٔ ماتریسی, „kürzen“ = «اختصار کردن» ·
  Bäckerei = نانوایی, **Brötchen / Brezel = نان کوچک / کلچه** (low; the mathematics is unchanged, cf. «نوشیدنی گرم» of prs-24b), Mehl /
  Butter = آرد / **مسکه**, Café = **چایخانه** · Socken / Schuhe = جوراب / بوت · Sylvester / Cayley = جیمز جوزف سیلوستر / آرتور کیلی,
  Gebärmutter = رحم, Rechtsanwalt = وکیل مدافع.
- **Verflechtung, Leontief (W2.2):** the Müsli words of abi-matrizen (prs-24): Haferflocken / Nüsse / Trockenfrüchte = جو دلیده / مغزیجات /
  میوهٔ خشک, Basis / Frucht (intermediate) = «پایه» / «میوه‌ای», Classic / Frucht-Müsli = کلاسیک / موسلی میوه‌ای, Manufaktur = کارگاه, ME =
  **واحد مقدار** (data-ph «واحد»), Bedarf(smatrix) = (ماتریس) **ضرورت**, Gesamtbedarfsmatrix = ماتریس ضرورت کل, Produktionsplan = **پلان
  تولید**, Beutel = **بسته**, Lager = گدام, restlos = بدون باقی‌مانده, überbestimmt = بیش از حد معین · Stückkosten (variabel) = مصارف (متغیر)
  فی دانه, Fixkosten = مصارف ثابت, Deckungsbeitrag = **سهم پوشش**, Preisvektor = وکتور قیمت‌ها · Volkswirtschaft = اقتصاد ملی, Kraftwerk /
  Stahlhütte = فابریکهٔ برق / فابریکهٔ فولاد, Haushalte = خانواده‌ها, Vorleistungen = ورودی‌های تولید (low), Eigenverbrauch = مصرف خودی,
  produktiv = تولیدی, Mühle = آسیاب, Saatgut = تخم برای کشت · Andrew Vazsonyi = اندرو واژونی, Wassily Leontief = واسیلی لئونتیف, Statistisches
  Bundesamt = ادارهٔ احصائیهٔ فدرال.
- **Population models (W2.3):** Population = **نفوس** (low; the Afghan word for a population count, used here also for beetles) ·
  Übergangsmatrix / -graph = **ماتریس / گراف انتقال** (low), Zustand = حالت, „von“ / „nach“ = «از» / «به», Grenzmatrix = **ماتریس لیمت**,
  Fixvektor = **وکتور ثابت** (as Fixpunkt = نقطهٔ ثابت, prs-15), stochastische Matrix = **ماتریس احتمالی** (low), zyklisch / Periode =
  دوره‌ای / دوره, Wachstum / Aussterben = رشد / انقراض (in sentences: از بین رفتن), Klasse = گروه, absorbierender Zustand = حالت جذب‌کننده ·
  Ei / Larve / Käfer = تخم / لارو / قنغوزک (prs-24), Jungtier / Jährling / Alttier = نوزاد / یک‌ساله / بالغ, Pflanzenschutzmittel = دوای ضد
  آفات نباتی, Schädlingsbekämpfung = مبارزه با آفات · Stadtwerke / Konkurrenz = شرکت برق شهر / رقیب, Kunden(wanderung) = (جابه‌جایی)
  مشتریان, Anbieter = فراهم‌کننده (prs-24), Mietwagen = موتر کرایی, Carsharing = کرایهٔ مشترک موتر, Glücksspiel = بازی بخت · Leslie = پاتریک
  لزلی, Markow = آندری مارکوف, Puschkin / Eugen Onegin = الکساندر پوشکین / «یوگنی آنگین», Vokal / Konsonant = حرف صدادار / بی‌صدا,
  Markow-Kette = زنجیرهٔ مارکوف (Markow's German-titled paper given in Dari in the source line).
- **Parameters (7.1, 7.2):** biquadratisch = **دومجذوری** (low), Substitution / Rücksubstitution = **تعویض متحول / تعویض برگشتی** (pruefung:
  تعویض), Lösungsvielfalt = تعداد حل‌ها, Fallunterscheidung = بررسی حالت‌ها (prs-18), kritische Werte = قیمت‌های بحرانی, notwendig /
  hinreichend = لازم / کافی, Leitkoeffizient = ضریب پیشرو (low), Exponent = طاقت‌نما (mathe13-prs), dritte Wurzel / Quadratwurzel = جذر سوم /
  جذر مربع, Ursprungsgerade = خط مستقیم گذرنده از مبدأ · Extremwerte (title) = **قیمت‌های اعظمی و اصغری** (mathe12-prs 2.6), Drehmatrix =
  ماتریس دوران, gegen den Uhrzeigersinn = خلاف جهت عقربه‌های ساعت, längentreu = حافظ طول, Drohne / Turm = درون / برج, Flugzeug = طیاره ·
  Monopol = انحصار, Nachfrage = تقاضا, Cournotscher Punkt = نقطهٔ کورنو (prs-21).
- **Abitur chapter:** as prs-21 (ساحه، سؤال Abitur، چک‌لیست، وسایل کمکی) · Online-Training (lab cards) = «تمرین آنلاین (آلمانی)», ABITUR-
  TRAINING (LK) = تمرین Abitur (کورس پیشرفته), Teil A = بخش A · the Konsultation training = «مشوره» (Konsultation), as its card.
- **Notation helpers of this half:** points and vector rows with `;\ ` in all TeX (also matrix types `(2;\ 3)`); in the matrix
  chapters (W2.1–W2.3, 7.2, A) `\cdot` stays everywhere (matrix × matrix and matrix × vector are drawn ×; the vec21 `\mathbin{\cdotp}`
  rule ran only on W1.2/W1.3, where only a number times a vector occurs); a formula that would end in «=» before a result span was
  moved whole into the span (W2.1 Beispiel 6, W2.2 Beispiel 4); `(\text{Gesamtzahl}) \cdot \vec{v}` became «$N \cdot \vec{v}$، که $N$ تعداد
  کل است»; the `\text{…}` of the matrix product formula moved out of the display formula; units out of TeX (گرام، کیلوگرام، متر مربع،
  کیلومتر، دقیقه); «؛» between formula items of a Dari list; a number before an entity in widget summaries («(800 تخم، 200 لارو، 50
  قنغوزک)», «(A: 5000، B: 3000، C: 2000)») by rules in bgy13lk.js; the long-run shares as «سهم A برابر 42,1٪ …».
- **Engine notes:** the schar notes (analysis.js) were not translated at run time: a shorter phrase that starts at the «$» before
  «Für $a …» took the start of the note; my block keys both notes from «$. » on (fixes mathe13-prs lb6 too). For check.mjs, the
  pieces of the uebergang growth sentence are phrases as well (on the page the rules take the whole sentence first).

### prs-k: unified terms (26.12.2026)

One pass over all finished Dari books (not mathe13lk-prs, which takes the same list) and the values of `js/buch-prs/*.js`,
place by place in context; the form of the widgets and most books wins. Use these from now on:
1. Grenzwert = **لیمت** (لیمت‌ها, لیمتی); «لمیت» is gone (GY 10 lb4-5, folgen widget).
2. Signifikanz = **معنی‌داری**, signifikant = **معنی‌دار** (GY 12 lb6); «معنادار» in the everyday sense «sinnvoll» stays.
3. Erwartungswert = **قیمت متوقعه**, with the ezafe **قیمت متوقعهٔ** before a genitive or adjective (قیمت متوقعهٔ برد،
   قیمت متوقعهٔ یکسان، قیمت متوقعهٔ $X$). After other nouns the adjective stays «متوقع» (برد / ضرر / پرداخت / تعداد / جایزهٔ متوقع).
4. krank / gesund (test context) = **مریض / صحت‌مند**, Kranke = مریضان, Krankheit = **مریضی**; «بیماری» of an epidemic (GY 8 wb) stays.
5. Halbwertszeit = **نیمه‌عمر**.
6. ganzrationale Funktion = **تابع کثیرالحدود**; the bare «کثیرالحد» is gone also for the Polynom (Polynomdivision =
   **تقسیم کثیرالحدودها**), so no chapter mixes both. Open: GY 9's Polynom word «کثیرالحده» (GY 9 lb1-2, GY 12 wb5) stays.
7. Diskriminante = **دیسکریمینانت**; «ممیزه» (decimal sign) stays.
8. Pasch = **دو خال یکسان**; «جفت» = gerade / Paar stays, also «جفت شش» = Sechserpasch (GY 8 lb2-2, GY 11 lb4-1).
9. Gewinn (profit of a firm, a seller, an insurer, the class fund) = **مفاد**, verdienen = **مفاد کردن**, Gewinnschwelle /
   Gewinngrenze = **آستانهٔ مفاد / حد مفاد**; also where «نفع» stood (GY 11 lb1-4/5, OS 9 lb4, OS 8 lb6). «فایده» = Nutzen /
   «به فایده است» = lohnt sich, «به نفع» = in favour of, and the player's win **برد** stay.
10. Folge (Zahlenfolge, iteration, Fibonacci-Folge) = **ترادف** (ترادف‌های عددی، ترادف فیبوناچی). «رشته» = Fachrichtung,
    Datenreihe / Messreihe, گروپ رشته‌ای stay; GY 6 «رشتهٔ مضرب‌ها» (Vielfachenfolge, before sequences) stays.
Not unified (noticed): Gewinnmaximum = مفاد اعظمی (prs-20) / بیشترین مفاد (gewinn widget); Bestand = مقدار (prs-11) /
موجودی (prs-12 …); OS 10 lb3 «چانس، متوقع نیست» for "Chance ist nicht Erwartung".
