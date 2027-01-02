# Arabic editions of the textbooks (النسخة العربية)

Doc, 31.12.2026: "Ja, starte bitte die Übersetzung ins Arabische". The Arabic editions are for the many children from
Syria, Iraq and the other Arab countries in German schools, and for everyone who wants to learn mathematics in Arabic.
The second right-to-left language of the books after Dari: package AR0 builds on the Dari architecture
(`tools/buch-prs/README.md`, rounds 1–8 and the engine pass prs-e) rule for rule. The German book is the single source.

## Decisions (31.12.2026, the Arabic orchestrator for Marie and Doc)

- **Language:** Modern Standard Arabic with the terms of the Mashreq school books (`mustalahat.md`); the pupil in the
  singular (احسب، أوجد), group work in the plural – as Arabic school books do (`notation.md` 1).
- **Digits: Arabic-Indic ٠١٢٣٤٥٦٧٨٩ everywhere** – text, headings, formulas, widgets, SVG, canvas – as the Mashreq books
  print them and as the Dari editions show their Persian digits. The source keeps 0-9 (data-ans, widgets, TeX unchanged);
  the font draws them. The answer check reads ٠–٩, ۰–۹, 0-9, ٫ ٬ ٪ alike (`Buch.parseAnswer`, the `input.value` hook).
  Decimal mark: the comma, as in the German book (a pupil may type ٫). Thousands: U+00A0.
- **Font: Vazirmatn** (already self-hosted for Dari, OFL 1.1 without a Reserved Font Name), in a new cut
  **"Vazirmatn AD NL"** (`HTML/fonts/vazirmatn-ad-nl-*.woff2`): static instances (400/500/600/700) of the variable
  non-Latin cut with 0-9 mapped to Vazirmatn's own Arabic-Indic glyphs (٤ ٥ ٦ in their Arabic shapes – the Farsi-digit cut
  draws even U+0664-0666 the Persian way, so it is not the source), ¹ ² ³ as small raised ١ ٢ ٣ for «سم²», and an index
  zero behind the feature `ss20` (`make_ad_fonts.py`, below). Why not Noto Naskh/Sans Arabic: Vazirmatn draws Arabic
  fully (ي ك ة ى، hamza forms, marks), matches the sans look of Raleway/Orbitron, is ~22 KB per weight, and every right-to-left rule of the books is already tested with it. A
  Naskh face would look more like a printed school book but needs new line metrics everywhere – not clearly better on screen.
- **Formulas left to right with Latin letters** as in the German book (the Mashreq books write some right to left with
  س، ص – KaTeX cannot, the widgets draw Latin letters, and the pupils sit in German lessons). × instead of a "·" next to a
  digit (a dot between Arabic-Indic digits reads like ٠), ÷ for a division.
- **The zero in indices** (ar-engine, 01.01.2027): at index size the ٠ of the text – a rhombus of 0.2 em, low in the line –
  is a dot: «x٠», «H٠», «p٠» read as «x.», «H.». The cut has a second ٠ (`uni0660.sub`): the same rhombus, twice as large
  and raised to the middle of the digits; `js/buch-ar.css` swaps it in with `font-feature-settings: "ss20"` in KaTeX's
  script sizes (`.katex .mtight`: indices x₀ H₀ a₁₀, the limits of a sum, exponents 10⁰, a small fraction) and in
  `<sub>`/`<sup>`. So the Arabic-Indic digits stay everywhere (no Latin 0 in an index, which would break «arabisch-indische
  Ziffern überall» just where the pupils read formulas most) and the zero reads as a zero. Not an open circle, as some
  books print it: at index size a ring looks like the ٥ (five) of the Arabic-Indic digits. A feature and not a second font
  family: KaTeX sets the letters of an index in KaTeX_Math – a feature leaves every font choice as it is, and only our
  cut has an `ss20` (Raleway, Outfit, Orbitron and the KaTeX fonts have none). The full-size ٠ of the text is unchanged.
- **Signed numbers as plain text** (ar-engine, 01.01.2027): «الأصفار: −2، 1», «الخطأ −0,9167», «مضروبًا في −2» – after an
  Arabic word the bidi algorithm makes the digits Arabic numbers and sets the minus on their right («٢−»). `js/buch-ar.js`
  (`isolate`, for every widget string and once for the chapter text) gives such a number its own left-to-right unit, so it
  reads «−٢» as in the formulas, the minus on the left: in HTML an isolate U+2066 … U+2069, in the text of an SVG `<text>`
  (isolates tear its digits apart in Chrome) U+200E before the minus and U+200F after the number – only with an Arabic
  letter before or after it, an axis label «−2» alone finds its own direction –, on a canvas an isolate
  and, when the label starts with an Arabic word, a right-to-left isolate around the whole label (a widget's canvas runs
  left to right). Only a sign: not after a digit, a Latin letter or a bracket (5−2, x-2 are differences), not next to
  `$…$`, not after an Arabic letter except the one-letter words و ف ب ل ك (so «الكربون-14», «اليود-131» keep their
  hyphen), and not after a Latin letter as the last strong letter («x = −2» is already right, an isolate would split it).
  A number in a list keeps its place («−٢، ١» reads from the right). TeX and attributes (`d=`, `points=`) are never touched.
  In the chapter text `$-2$` stays the rule; the engine catches the raw ones that are left.
- **The separating middle dot** (ar-engine2, 01.01.2027): the German widgets join the parts of a line with " · "
  («$P \approx 16,7\,\%$ · 6 من النواتج», «U₁ ≈ 0 · المجموع العلوي», «$a < b$ · $b = 2$»); next to Arabic-Indic digits
  that dot reads like ٠. `js/buch-ar.js` (`commas`, first step of POST, every widget string with Arabic letters) writes
  «، » instead – where the dot stands next to a number or a formula, and then for every separating dot of that line.
  A product keeps its dot (a "·" in a calculation with = < ≈ … and something on both sides, «2 · x = 6», unless both
  sides are statements of their own), and so does a dot named as a sign, between two Latin words (photo credits), between
  two Arabic words («→ السابق · الفصل 2.3»), in TeX and in tags. A list of signed numbers that a block rule put into one
  isolate («⁦+6 · −8⁩») becomes a list of the sentence («+٦، −٨», reading from the right); `+2` is a signed number now.
- **Calculations as plain text in the chapter** (ar-engine2, 01.01.2027): a text node without an Arabic letter that is a
  calculation (`<td>6 + 9</td>`, a `<span class="b-res">` in an Arabic sentence, «60° + 60° = 120°», «1.23×10¹¹») gets its
  left-to-right isolate too – before, only text nodes with Arabic letters did, and «6 + 9» in a table cell read «9 + 6».
  An operator at the edge of such a node goes inside («÷ 7 = 136»), a colon stays outside («3-4-5:»). Not in widgets,
  KaTeX, SVG, code, `<bdi>`, `dir="ltr"`. `OPND` knows ° and the superscript digits.
- **Fields with a Latin placeholder** (ar-engine2): «x =», «f(−3) =», «σ =» in a right-to-left field read «= x»; `js/buch-ar.js`
  gives every field whose placeholder starts with a Latin or Greek letter or a digit the class `b-ar-ltr` (left to right,
  `js/buch-ar.css`), also when a widget changes the placeholder; Arabic placeholders («عدد», «سم²») stay right to left.
- **Subscript digits ₀-₉** (ar-engine2, 01.01.2027): twelve widget modules write U+2080-2089 as text («B₀ B₁», «z₁ z₂»,
  «f(x₀)», canvas labels too), which drew Latin digits. The cut has them now as small lowered ١ ٢ ٣ … (composites, like
  ¹ ² ³), ₀ as the index zero `uni0660.sub` at the same scale (the large rhombus of ss20, never a dot); every digit face
  of `js/buch-ar.css` has U+2080-2089 in its unicode-range, and `js/buch-ar.js` gives a system-font label with them the
  'Arabic Ziffern' face as for 0-9.
- **Formulas in widget sentences in one piece** (ar-engine2, 01.01.2027): at 390 px KaTeX broke a long inline formula of
  a widget sentence after "+" or "=", and its pieces stood in the wrong order in the right-to-left line («٢٠ +» above
  «∫ … ≈ ٣٣,٣٣»). `js/buch-ar.js` marks every inline formula of a widget `<p>`, `<li>` or output box `.b-ar-nowrap`
  (not in a table cell, a button or SVG): it never breaks and starts a line of its own when it does not fit. A formula
  wider than its whole box scrolls by itself from its start (`.b-ar-kscroll`, an inline-block scroll box); a sentence
  that still overflows scrolls sideways (`.b-ar-scroll`, from the right when it has Arabic words). Both only while
  they are too wide (measured again on resize and when the fonts load); `position: relative` keeps KaTeX's hidden MathML
  inside the scroll box – without it the page grew to 543 px.
- **The unit beside the result** (ar-polish, 02.01.2027): «عند $x = 2$ سم: $V \approx 832$ سم³» – a formula is a
  left-to-right isolate, so in the right-to-left line its unit stood on its left, beside "x" and "V" («سم x = ٢»), and the
  number had none. `js/buch-ar.js` (`units`: every widget string in POST, and once the chapter text in `isolateText`) puts
  a formula with a result (=, ≈, <, ≤ … and a number at its end) and the unit after it into one left-to-right isolate with
  a no-break space: «x = ٢ سم»، «V ≈ ٨٣٢ سم³», as «x = 2 cm» stands on the German board; a widget line that starts with it
  gets an RLM (it stays right-aligned). A calculation as plain text the same way («12 + 8 = 40 م», `CALC_U` in `isolate`).
  A lone number («الحجم $12$ سم³») keeps the Arabic order – its unit is already beside it. A one-letter word written onto
  the formula («و$h = 5$ سم») gets a no-break space, or it would touch the unit and read «وسم». The units: `UNIT_W`
  (length, area with ² ³, volume, mass, time, €, N, J, W, «وحدة مساحة», «مرة»; a second unit after a slash, «غ/سم³»); «د»
  and «س» are not in it (task parts). The superscript of «سم²» stays where Arabic writes it (left of the word), so the line
  reads «٢٤ ²سم» – as the whole-line formulas of GY 5/6, OS 9, GY 9 (w390b, block rules) did already.
- **The separating dot beside a number, also across a Latin run** (ar-polish): «الرياضيات · GYMNASIUM 12» (the header of
  every book) reads «GYMNASIUM ١٢ · الرياضيات» in a right-to-left line – the Latin run runs left to right, its ١٢ touches the
  dot, and «١٢ ·» reads ١٢٠. `commas` now also turns a dot whose Latin neighbour run ends (after it) or starts (before it)
  with a digit: «الرياضيات، GYMNASIUM 12»; the LK books had the comma already (their second dot is beside the ١٢). The
  title of the browser tab the same way (`titleDots`). A dot between words stays («مراجعة · تعمّق · ربط», the Prüfungs-
  training header «… · ABITUR وBLF …»).
- **Segmented choices** (`.b-seg`, ar-polish): in right-to-left order like the control rows – the first choice on the
  right (`js/buch-ar.css`); each button keeps the direction of its own text.
- **Task parts أ) ب) ج) د) هـ)** written in the chapters; the numbered parts of the training book count 3أ، 3ب … (js/buch.js).
- **No flag**: the cover says `<span class="b-titel-ed">النسخة العربية</span>`; the buttons on the other editions read
  «العربية». "Doc Alvers Mathe-Labor" is never translated; labs, weekly quizzes and school names stay German (explained).

## What is where

- **Pages:** `HTML/buch/<book>-ar/` with `<html lang="ar" dir="rtl">`, `<link rel="stylesheet" href="../../js/buch-ar.css">`
  right after js/buch.css (wrap.py does both), `kapitel.js` (`lang: 'ar'`, `druck: false`), the start page with the edition
  label (above) and buttons to the other editions: «النسخة الألمانية», "English edition", "Edición española", "Edizione
  italiana", "Édition française", "Edição portuguesa", "Nederlandse editie", "Türkçe baskı", "Українське видання",
  «نسخهٔ دری» (those that exist: `ls HTML/buch | grep <book>-`; no Swahili). The «العربية» buttons on the other editions
  are added by the orchestrator at the merge.
- **Start page text:** as in the Dari edition (what the book does, the school form explained, the German edition has the
  same chapters and numbers – so a pupil in a German school can learn the German words beside the Arabic ones, labs are
  German), plus the grade in Arab words: Oberschule 5 / Gymnasium 5 ≈ «الصف الخامس»; and that the edition is for all
  children who want to learn mathematics in Arabic, «وخاصة للأطفال الذين وصلوا حديثًا إلى ألمانيا».
- **Right to left (`js/buch-ar.css`, `js/buch.css`):** the sibling of `js/buch-prs.css`: logical properties mirror the page;
  formulas (`.katex`), widgets (`[data-widget]`, their Arabic sentences `unicode-bidi: plaintext`), the digit tables
  (`.os5-sw`, `.os5-calc`, `.os5-magic`, `.g5-div`) and code stay left to right. No letter-spacing.
- **Engine:** `js/buch-ar.js` (`window.BuchAR`), the copy of `js/buch-prs.js` with the Arabic shared words: points
  `P(2; 5)`, × between numbers in a calculation, isolates around plain-text calculations and signed numbers, `30 %` →
  `30٪`, U+202F → U+00A0, the Arabic-Indic digits through the FontFace API and 'Arabic Ziffern' in front of system
  fonts, canvas redraw.
- **`js/buch.js`:** `Buch.lang` = … `| 'ar'`, `Buch.t(de, en, es, it, fr, sw, pt, nl, tr, uk, prs, ar)`, the **twelfth**
  word (the `zh-pilot` branch: zh takes the next free slot when it is merged); `MATH_OPTS.preProcess` × next to a digit;
  level names; abjad letters for data-abc; the arrows turn round (`RTL`).
- **Dictionaries:** `js/buch-ar/<module>.js`, `BuchAR.add(name, { word, phrase, rule })`. **The blocks are those of the
  Dari files**: block `// book ar-N <book>-ar:` … `// (end ar-N)` holds the Arabic of exactly the German keys of block
  `// book prs-N <book>-prs:` in `js/buch-prs/<module>.js` (word, phrase and rule). So the Dari file is your list of what
  the widgets of your book write; its comments say which widget. Rules: keep the German pattern, write the Arabic
  replacement (Arabic word order, `$…$` and parked tags kept). `// ar0:` lines are the orchestrator's.
- **Speech:** «الإبلاغ عن خطأ» dictates in `ar-SA`, the finish word is «انتهيت». **Foreword:** `js/buch-gruss.js`, block
  `ar`. **Photos:** the alt texts of `js/buch-fotos.js` get an `ar:` entry; translators write a TSV (name TAB Arabic alt)
  that the orchestrator applies.

## Tools

    python3 tools/buch-en/wrap.py <book> <chapter> <file> --lang ar     # → HTML/buch/<book>-ar/<chapter>.html, "0 differences"
    node tools/buch-en/check.mjs --lang ar [book-ar …]                 # known strings: tools/buch-ar/known.json
    PORT=<port> node tools/buch-en/encheck.mjs <book>-ar --poke [page.html]   # "Latin:" lines, "Latin digits:", overflow left

`known.json` started as a copy of `tools/buch-prs/known.json` (the helper strings Dari accepted as untranslated).
`wrap.py <book> <chapter> /dev/null` OVERWRITES the page (no test mode) – never call it as a test. "Latin digits:" lists
every digit drawn by a face that is not Vazirmatn AD NL (a Persian ۴ from a Dari face counts too).

What the pilot taught (31.12.2026): a number with groups needs U+00A0 between them (a plain space swaps the groups in a
right-to-left line); an Arabic sentence written by a widget should start with an Arabic word (or U+200F) – a line that
starts with a `<b>` label and then only has numbers runs left to right (the widget's inline elements are isolates); a
unit in `\text{…}` with digits after it turns a formula round – write the unit outside or the line as a sentence; links
of a chapter to a sister book go to its Arabic edition once it exists (the orchestrator rewrites them at the merge).

## Rules for every translator (as `tools/buch-prs/README.md`)

1. **Only your own worktree**, never the main checkout. No `git switch`, `stash`, `rebase`, `checkout --`, no push, no
   make-og, no own subagents. Commit on your branch after every chapter (`ar-<n>: <book>-ar <chapter> (<title>)`).
2. **Own server** from your worktree: `python3 -m http.server <port> -d HTML --bind localhost`; every browser tool with
   `PORT=<port>`. Stop it when you are done.
3. **Shared files:** your block in every `js/buch-ar/<module>.js` where the Dari file has your number, your block at the end
   of `mustalahat.md`. `js/buch-ar.js`, `js/buch-ar.css`, `js/buch.js`, `js/buch.css`, `js/buch-fotos.js`, the hub, the
   other editions: not yours. A German error found on the way: smallest fix in the German book, named in the report.
4. Per chapter: translate the content of `<main class="b-main">` from the German page (the source; the Dari, Ukrainian or
   English page of the same chapter may help with a hard sentence), `wrap.py` → "0 differences", then `check.mjs --lang ar
   <book>-ar`, `encheck --poke` page by page, look at "DE text", "Latin:", "Latin digits:" and "DE canvas:", fix your block.
   Look at every page yourself at least once at 1280 and 390 px.
5. **Report** at the end: branch, commits, check results, German errors fixed, open notation questions, the photo alts TSV
   path, and every place where the right-to-left layout looked wrong (page, element, what).

## Rounds (the block numbers are those of Dari: ar-N = prs-N)

| Block | Book | Block | Book | Block | Book |
|---|---|---|---|---|---|
| ar-1 | mathe5 (OS 5) | ar-9 | mathe9 | ar-17 | mathefos11 |
| ar-2 | mathegy5 (GY 5) | ar-10 | mathegy9 | ar-18 | mathegy12lk |
| ar-3 | mathe6 | ar-11 | mathe10 | ar-19 | mathe12 |
| ar-4 | mathegy6 | ar-12 | mathegy10 | ar-20 | mathefos12 |
| ar-5 | mathe7 | ar-13 | mathegy11 | ar-21 | mathe13 |
| ar-6 | mathegy7 | ar-14 | mathegy12 | ar-22 | mathe12lk |
| ar-7 | mathe8 | ar-15 | mathegy11lk | ar-23 / 23b | mathe13lk (two halves) |
| ar-8 | mathegy8 | ar-16 | mathe11 | ar-24 / 24b | pruefung (two halves) |

The pilot (31.12.2026): ar-1 mathe5 and ar-2 mathegy5, with ar-3 mathe6 beside them; then up to three translators at a time
in the order of the table. A widget of a block that is not merged yet stays German on your pages until the merge – leave it.

## Done (31.12.2026 – 01.01.2027): all 24 books live

Pushed ff to main as b91878709 (Doc, 01.01.2027: "Ja, Arabisch darf bitte live gehen"): 24 editions, 324 pages, 932
widgets, check.mjs ✓ in all languages. Rounds: pilot OS 5/GY 5/OS 6 → OS 7–9, GY 6–8 → GY 9–12, OS 10, GY 11 LK →
BGY 11–13, FOS 11/12, GY 12 LK → BGY 12 LK, BGY 13 LK (two halves), Prüfungstraining (two halves + two for the rest), a
term pass (ar-unify) and a QA pass (ar-qa, partly: middle dots beside digits, German left in OS/GY 5–8). Up to six
translators at a time, ~0.3–0.7 million tokens per book (later books much cheaper with the translation memory tools in
the scratchpad: seg.py/tm.json).

What is still open (engine wishes, js/buch-ar.js / js/buch-ar.css – not done, for Doc to decide):
- A widget line that starts with a formula runs left to right – the blocks put U+200F in front by hand; a general rule in
  the engine would be cleaner. Checked (ar-engine, 01.01.2027): in Chromium and WebKit (Playwright's) such a line already
  runs right to left – the formula is an isolate (`.katex`), which the first-strong rule of `unicode-bidi: plaintext`
  skips; «$y = …$ · التمثيل البياني …» of linearos8 without its hand U+200F is right to left too. So no engine rule (a
  sketch was tested: it changed nothing in either browser); the hand marks are harmless. Firefox the same (ar-polish).
- ~~Long inline formulas inside widget sentences break at 390 px~~ – done (ar-engine2, 01.01.2027), see Decisions.
- ~~A raw negative number written by a widget ("−2") shows as «٢−»~~ – done (ar-engine, 01.01.2027), see Decisions.
- ~~The subscript ٠ (x₀, H₀) looks like a dot~~ – done (ar-engine, 01.01.2027): a larger index zero, see Decisions.
- `30\,\%` in TeX keeps the Latin % (the text writes ٪).
- The QA pass did not reach all books: raw negative numbers in the text and number groups with plain spaces may be left in GY 9+ and the upper grades.

## Polish pass (ar-polish, 02.01.2027)

Done (Decisions above): the unit beside the result (a scan of all 324 pages at 1280 px: 1050 of 1138 result+unit places
had the unit on the left of the formula, 184 of them in widgets – afterwards 1107 of 1109 on the right, the rest on the
next line), the dot beside a number across a Latin run (header bar, tab title, one box title by hand), `.b-seg` in
right-to-left order, the short label «تدريب» of the training section in all books (`mustalahat.md`).

Firefox and WebKit (Safari) tested for the first time (Playwright 1.62, 3 pages per book at 390 px, one per book at
1280 px): no script error, no overflow, the Arabic-Indic digits in Raleway, Orbitron, KaTeX_Main and 'Lab Ziffern', the
page right to left, every formula left to right. Found and fixed: WebKit broke a line between a formula and its unit
(`unitBox`). Left, not Arabic only:
- Firefox writes ~60–80 console warnings per page «downloadable font: STAT: Invalid nameID: 257 … Table discarded» for
  `vazirmatn-ad-nl-*.woff2` and `vazirmatn-nl-wght.woff2` (the variable cut of Dari and the Orbitron letters here): the
  STAT table names IDs the name table does not have. Firefox drops the table and draws the font as it is – digits and
  letters are right (measured). Fix when wanted: `del t['STAT']` (or add the names) in `make_ad_fonts.py`, rebuild the four
  cuts (fontTools needs `brotli` for woff2); the variable file is shared with Dari.
- Firefox: «Invalid markup: Incorrect number of children for <msub/> tag.» on GY 9 lb4 – the German page the same (KaTeX's
  hidden MathML of one formula), not visible.
- WebKit: «ResizeObserver loop completed with undelivered notifications» on OS 8 lb3-1, OS 9 lb4 – the German pages the same.
