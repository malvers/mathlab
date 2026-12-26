# Dari editions of the textbooks (نسخهٔ دری)

Doc, 25.12.2026: "du hattest ja … selber vorgeschlagen, Dari zu nehmen für die Mädchen in Afghanistan. … Aber als Symbol
würde ich das auf jeden Fall machen. … die schreiben irgendwie von rechts nach links … Also ich denke, ich würde da sehr
gerne beitragen." The Dari editions start with grade 5 (OS 5, GY 5) – grades 5 and 6 are the last grades girls in
Afghanistan may still attend. The first right-to-left language of the books.

Package PRS0 (25.12.2026) built the architecture as a sibling of the Ukrainian one (`tools/buch-uk/README.md`); the recipe
of all rounds is in `tools/buch-it/README.md` ("Round 2") and `tools/buch-es/auftrag.md` sections 1, 4, 5. The German book
is the single source.

- **Code:** Dari has no two-letter code. The folder suffix and `Buch.lang` are the ISO 639-3 code **prs**
  (`HTML/buch/mathe5-prs/`), the pages say `<html lang="fa-AF" dir="rtl">` (Persian as written in Afghanistan – what
  browsers, fonts, speech and screen readers understand).
- **Notation:** `notation.md` (digits, decimal comma, units spelled out, ×/÷, points, direction).
- **Terms:** `estelahat.md` (the research of 25.12.2026 with its sources: Afghan MoE books of grades 4–9, about 130 terms
  with the Iranian variant and a confidence; a block per book at the end).
- **No flag** anywhere: the cover names the edition in words, `<span class="b-titel-ed">نسخهٔ دری</span>` in the place of
  the flag (`js/buch-titel.css`); the buttons on the other editions read «نسخهٔ دری» too.

## What is where

- **Pages:** `HTML/buch/<book>-prs/` with `<html lang="fa-AF" dir="rtl">`, `<link rel="stylesheet" href="../../js/buch-prs.css">`
  right after js/buch.css, `kapitel.js` (`lang: 'prs'`, `druck: false`), the start page with the edition label (above) and
  buttons to the other editions: «نسخهٔ آلمانی», "English edition", "Edición española", "Edizione italiana",
  "Édition française", "Edição portuguesa", "Nederlandse editie", "Türkçe baskı", "Українське видання" (those that exist:
  `ls HTML/buch | grep <book>-`; no Swahili). The «نسخهٔ دری» buttons on the other editions are added by the orchestrator.
- **Start page text:** as in the Ukrainian edition (what the book does, the school form explained, the German edition
  has the same chapters and numbers, labs are German), plus the grade in Afghan words: Oberschule 5 / Gymnasium 5 ≈ صنف پنجم.
- **Right to left (`js/buch-prs.css`, `js/buch.css`):** the book CSS uses logical properties (margin-inline-start …), so
  the page mirrors by itself: chapter list on the right, accent bars on the right, prev card on the right. What stays left
  to right: KaTeX (`.katex`, an isolate), every widget (`[data-widget]`, its Dari sentences with `unicode-bidi: plaintext`),
  the digit tables (`.os5-sw`, `.os5-calc`, `.os5-magic`, `.g5-div` – add a new one there), code. The cover's spine is on
  the right. No letter-spacing (it tears Arabic letters apart).
- **Letters and digits:** Vazirmatn (OFL, `HTML/fonts/vazirmatn-*.woff2`, served from docalvers.de like every font of the site) in its "Farsi digits, non-Latin" cut,
  mixed into the families Raleway, Orbitron, 'Lab Ziffern' and KaTeX_Main with a unicode-range: Arabic-script letters and
  0-9 – which it draws as ۰–۹. So the source keeps 0-9 everywhere (text, TeX, data-ans, widgets) and every heading,
  sentence, formula, SVG label and canvas shows Persian digits, as the Afghan books of grades 4–6 do.
- **Engine:** `js/buch-prs.js` (`window.BuchPRS`), the engine part of `js/buch-uk.js` plus a hook on `input.value`
  (۰–۹ typed on a Dari keyboard reach the widgets as 0-9). Shared words and the header («گزارش اشتباه», Solita) are there,
  the points rule `P(2; 5)`, × for "·" between numbers, and the left-to-right isolates (U+2066 … U+2069) around every
  plain-text calculation in a Dari line – in widget strings and, once at load, in the chapter text. Not yours: write what
  you need into your report.
- **`js/buch.js`:** `Buch.lang` = … `| 'prs'`, `Buch.t(de, en, es, it, fr, sw, pt, nl, tr, uk, prs)`, the **eleventh** word
  (the `zh-pilot` branch also uses slot 10 or 11: when it is merged, zh takes the next free slot); KaTeX macro `\cdot` → `\times`
  on Dari pages only; `parseAnswer` reads ۰–۹ ٫ ٪ and Dari units; the prev/next arrows turn round (`RTL`).
- **Dictionaries:** `js/buch-prs/<module>.js`, `BuchPRS.add(name, { word, phrase, rule })`, with the lines `// prs0: …`
  and `// book prs-<n> <book>-prs:` in word, phrase and rule. Write only between your book's line and its `// (end prs-<n>)`,
  every entry ending with a comma. The Ukrainian file `js/buch-uk/<module>.js` of the same module shows which German
  strings the widgets write.
- **Speech:** «گزارش اشتباه» dictates in `fa-AF`, the finish word is «تمام شد». **Foreword:** `js/buch-gruss.js`, block
  `prs`. **Photos:** the alt texts of `js/buch-fotos.js` get a `prs:` entry; translators write a TSV (name TAB Dari alt)
  that the orchestrator applies.

## Tools

    python3 tools/buch-en/wrap.py <book> <chapter> <file> --lang prs     # → HTML/buch/<book>-prs/<chapter>.html, "0 differences"
    node tools/buch-en/check.mjs --lang prs [book-prs …]                 # known strings: tools/buch-prs/known.json
    PORT=<port> node tools/buch-en/encheck.mjs <book>-prs --poke [page.html]   # "Latin:" lines, "Latin digits:", overflow left

There is no Dari word list on macOS: `check.mjs --lang prs` counts every Latin word of a widget string that is not in a
Dari dictionary value as suspect (as for Ukrainian). `encheck` lists every visible line with a Latin word of five letters
or more ("Latin:") and every digit that a system font would show as 0-9 ("Latin digits:").

## Round 1 (25.12.2026): the pilot, OS 5 and GY 5

Blocks: prs-1 mathe5, prs-2 mathegy5 (later: prs-3 mathe6, prs-4 mathegy6 …). Module owners in round 1: prs-1 writes
`os5.js` and `os6.js`, prs-2 writes `gy5.js` and `geometrie.js` – OS 5 uses many GY 5 widgets, so the mathe5 translator
leaves their German to the other one (it is merged afterwards) and does not put those strings into known.json.

Rules for every translator (as in `tools/buch-uk/README.md`):

1. **Only your own worktree**, never the main checkout. No `git switch`, `stash`, `rebase`, `checkout --`, no push, no
   make-og, no own subagents. Commit on your branch after every chapter (`prs-<n>: <book>-prs <chapter> (<title>)`).
2. **Own server** from your worktree: `python3 -m http.server <port> -d HTML --bind localhost`; every browser tool with
   `PORT=<port>`. Stop it when you are done.
3. **Shared files:** your block in every `js/buch-prs/<module>.js` you own and your block at the end of `estelahat.md`.
   `js/buch-prs.js`, `js/buch-prs.css`, `js/buch.js`, `js/buch.css`, `js/buch-fotos.js`, the hub, the other editions:
   not yours. A German error found on the way: smallest fix in the German book, named in the report.
4. Per chapter: translate the content of `<main class="b-main">`, `wrap.py` → "0 differences", then `check.mjs --lang
   prs <book>-prs`, `encheck --poke` page by page, look at "Latin:", "Latin digits:" and "DE canvas:", fix your block.
   Look at every page yourself at least once at 1280 and 390 px – right to left is new, a wrong line is easy to see.
5. **Report** at the end: branch, commits, check results, German errors fixed, open notation questions, the photo alts
   TSV path, and every place where the right-to-left layout looked wrong (page, element, what).

## Round 2 (25.12.2026, Doc: "bei Dari müssen wir ein bisschen mehr Gas geben"): grades 6 and 7

Four translators at once: prs-3 mathe6, prs-4 mathegy6, prs-5 mathe7, prs-6 mathegy7 (grades 5-6 first - what girls in
Afghanistan may still attend). **One owner per module file**, who writes the Dari for every widget of that module that
any of the four books shows: prs-3 os6 (block prs-3) and spiele · prs-4 gy6 · prs-5 os7, gy8, finanz · prs-6 gy7,
gleichungen, daten. gy5, os5 and the os6 widgets of OS 5 are done (round 1). A widget of a module you do not own stays
German on your pages until the merge - leave it, and keep its strings out of known.json.
What round 1 taught (now in the engine, nothing to do by hand): plain-text calculations in a Dari line are isolated
by js/buch-prs.js; thousands are U+00A0 (also what the widgets write); `os5-sw` tables that are no place-value table get
`dir="rtl"`. Rules that take a formula apart (units out of TeX) run before the rules of later modules: when you write a
rule, test it on a page that also loads the other modules (geometrie, gy5 …), and give a phrase as a fallback.

## Round 3 (25.12.2026): GY 7, grade 8, OS 9

prs-6 mathegy7 (from round 2: gy7, gleichungen, daten - for every book of this round), prs-7 mathe8 (os8; its gy6 and
finanz widgets in new blocks), prs-8 mathegy8 (funktionen, stochastik, lgs, and new blocks in gy8 and spiele), prs-9
mathe9 (os9, trigonometrie, and a new block in geometrie). One owner per module file and round; earlier blocks are done.
mathe7-prs (round 2) waits for the gy7/daten/gleichungen words of prs-6.

## Round 4 (25./26.12.2026): GY 9, OS 10, GY 10, GY 11

prs-10 mathegy9 (geometrie, daten, gleichungen, zahlen), prs-11 mathe10 (os10, trigonometrie, spiele, finanz,
exponential, gy8), prs-12 mathegy10 (funktionen, folgen, komplex), prs-13 mathegy11 (analysis, vektoren, gy11, numerik,
lgs, stochastik) - each owner writes, in a new block, the Dari of every widget of its modules that any book of this
round shows and that has no Dari yet (check.mjs says which). One Dari per German across all files: before a new word,
grep js/buch-prs/ for it (check.mjs reports two different Dari for one German as a problem).

## Round 5 (26.12.2026): GY 12, GY 11 LK, BGY 11, FOS 11

prs-14 mathegy12 (analysis, gy12, integral, vektoren); prs-15 mathegy11lk (gy11, gy11lk, gy11lk-stoch, gy11lk-vek, numerik); prs-16 mathe11 (funktionen, gleichungen, lgs); prs-17 mathefos11 (finanz, stochastik, zahlen). Each owner writes, in a new block, the Dari of every widget of its modules that any book of this round shows and that has no Dari yet. One Dari per German across all files.

## Round 6 (26.12.2026): GY 11 LK (rest), GY 12 LK, BGY 12, FOS 12

prs-15 mathegy11lk finishes lb4-1 … lb4-3 (its first translator ran out of context after 10 of 13 chapters - a commit per
chapter saved the rest); prs-18 mathegy12lk (gy12lk, gy12, integral, vektoren); prs-19 mathe12 (analysis, stochastik);
prs-20 mathefos12 (funktionen, lgs, numerik). Each owner writes, in a new block, the Dari of every widget of its modules
that any book of this round shows and that has no Dari yet. GY 12 LK takes the Dari of GY 12 (mathegy12-prs) wherever the
German is the same. What round 5 taught: a German number group written by `toLocaleString('de-DE')` arrives on a Dari page
with U+00A0 («+1 000 Punkte»), so a word key with a number group needs the U+00A0 form; `check.mjs --accept` rewrites
known.json with another indentation - add accepted strings by hand in the file's own format.

## Round 7 (26.12.2026): BGY 13, BGY 12 LK, Prüfungstraining (two halves)

prs-21 mathe13 (integral, lgs, numerik, vektoren); prs-22 mathe12lk (bgy12lk, gy11, gy11lk, gy11lk-stoch, analysis,
funktionen); prs-24 pruefung, Abitur half: the pages abi-*, the title, short, widmung and description of kapitel.js
(pruefung, bgy13lk, exponential, spiele); prs-24b pruefung, BLF and Vergleichsarbeit half: the pages blf-*, va-* and the
start page (stochastik, daten, geometrie, trigonometrie, and the pruefung widgets that only its pages show, in block
prs-24b). `HTML/buch/pruefung-prs/kapitel.js` was written by the orchestrator with the German entries, so both halves can
wrap at once; each half puts its own entries into Dari. BGY 12 LK takes the Dari of BGY 12 (mathe12-prs) and GY 11/12 LK
wherever the German is the same. BGY 13 LK (prs-23) follows in round 8 with the Dari of BGY 13.
What round 6 taught: a translation memory of all Dari pages (line by line, German → Dari, by prs-18) makes the LK books
cheap; `data-labels` of the graph widget are chapter text (translate them on the page); a "·" between Persian digits reads
like ۰ - write «،» in widget summaries.

## Round 8 (26.12.2026): BGY 13 LK in two halves, and two passes over all Dari books

prs-23 mathe13lk: start page, title/description of kapitel.js and the chapters lb3-1 … wp1-1 (integral, gy12, gy12lk,
numerik, stochastik, funktionen); prs-23b mathe13lk: the chapters wp1-2 … abi (vektoren, gy11lk-vek, bgy13lk, gy11, gy11lk,
lgs, analysis). `HTML/buch/mathe13lk-prs/kapitel.js` was written by the orchestrator with the German entries (as for the
Prüfungstraining); each half puts its own entries into Dari. Both take the Dari of BGY 13 (mathe13-prs) and the LK books
wherever the German is the same. In parallel, on their own branches: one pass that makes the terms agree across all Dari
books (the forms the widgets use), and one on js/buch-prs.css / js/buch-prs.js (Persian digits in every SVG label).
What round 7 taught: a link of a Dari chapter to another book goes to that book's Dari edition once it exists (the
orchestrator rewrites them at the merge); `\text{…}` with Dari and more digits after it turns the formula round - write
such equations of units as a sentence; kapitel.js shared by two halves: resolve the merge entry by entry.

## Engine pass prs-e (26.12.2026): Persian digits whatever loads later

- **Faces through the FontFace API (`js/buch-prs.js`):** the faces of `js/buch-prs.css` win the digits only as the last
  sheet that defines Raleway, Orbitron …; `js/solita-frage.css` (added after the page) @imports `fonts/raleway.css` again,
  and Raleway's own 0-9 came back (SVG labels `font-family="Raleway, …"`, the start page's credits, the foreword). The
  engine adds the same faces with `document.fonts.add()` (they rank after every CSS face) and re-adds them after every
  sheet that loads later; it loads them at once. A new family with Persian digits goes into `js/buch-prs.css` only.
- **System faces:** an element whose digits are set in a face without the Persian ones ("Cambria Math", Georgia,
  "Courier New", Arial, system-ui … – lab icons, figures, widget SVGs) gets `"Dari Ziffern", <its own list>` inline, at
  load and for everything a widget writes later (MutationObserver). Not in code, typed text or KaTeX.
- **Canvas:** a font that draws digits or Dari letters before it has loaded is loaded, then the page gets one `resize`
  (B.Plot and the other canvas widgets redraw on it).
- **Short inline formulas** (≤ 15 signs, running text) stay in one piece (`.b-prs-short`, `white-space: nowrap`);
  **`td`/`th` with `style="text-align:left"`** from the German start on the right (not in widgets or digit tables).
- **encheck:** "Latin digits" now asks the browser which face draws 0-9 (one CDP probe per font group,
  `CSS.getPlatformFontsForNode`); a line reads `Raleway [Raleway Thin]: 1` when it is not Vazirmatn.
