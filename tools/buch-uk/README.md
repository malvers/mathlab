# Ukrainian editions of the textbooks (Українські видання)

Doc, 20.12.2026: "Ja, starte mit Ukrainisch … es geht ja um die Kinder. … Also los, haut rein." Many Ukrainian children
now go to German schools; the Ukrainian editions let them learn the same mathematics in their own language, side by side
with the German book their class uses. They must read like a proper Ukrainian school book.

Package UK0 (20.12.2026) built the architecture as a sibling of the Turkish one (`tools/buch-tr/README.md`, decimal
comma like Ukrainian); the recipe of all rounds is in `tools/buch-it/README.md` ("Round 2", "What round 2 taught us")
and `tools/buch-es/auftrag.md` sections 1, 4, 5 (es → uk). The German book is the single source.

- **Notation:** `notatsiia.md` (numbers, units in Cyrillic, points A(2; 3), intervals [a; b), tg, D(f)/E(f), НСД …).
- **Terms:** `terminolohiia.md` (structure of the book, grades 5–6, 7–10, upper school; a block per book at the end).
- The pupil is "ти" (Обчисли, Знайди), group tasks plural, the teachers "ви". Apostrophe ’, quotes «…».

## What is where

- **Pages:** `HTML/buch/<book>-uk/` with `<html lang="uk">`, `kapitel.js` (`lang: 'uk'`, `druck: false`), the start page
  with the Ukrainian flag (`<span class="b-titel-flag b-titel-flag-uk" role="img" aria-label="Українське видання">`,
  `js/buch-titel.css`) and buttons to the other editions: "Німецьке видання", "English edition", "Edición española",
  "Edizione italiana", "Édition française", "Edição portuguesa", "Nederlandse editie", "Türkçe baskı" (only those that
  exist for the book: `ls HTML/buch | grep <book>-`; **no Swahili button** - Swahili is withdrawn since 20.12.2026).
  The "Українське видання" buttons on the other editions are added by the orchestrator when merging.
- **Start page text:** as in the Turkish edition, plus one sentence for the children this edition is for: it is the
  Ukrainian edition of the German book that Saxon schools use, it follows the Saxon curriculum, and the German edition
  (button) has the same chapters, tasks and numbers - handy for learning the German words next to the Ukrainian ones.
  Compare the grade with the Ukrainian school (Oberschule 5 ≈ 5 клас; Gymnasium 5–12 ends with the Abitur).
- **Engine:** `js/buch-uk.js` (`window.BuchUK`), a sibling copy of the engine part of `js/buch-tr.js`. Shared words and
  the header ("Повідомити про помилку", Solita) are there; the points/intervals rules and tg/ctg too. `BuchUK.plural(n,
  'день', 'дні', 'днів')` for plural forms in module rules. Not yours: write what you need into your report.
- **`js/buch.js`:** `Buch.lang` = … `| 'uk'`, `Buch.t(de, en, es, it, fr, sw, pt, nl, tr, uk)`, the tenth word; KaTeX
  macros make `\tan` render as tg, `\cot` as ctg, `\arctan` as arctg on uk pages only.
- **Dictionaries:** `js/buch-uk/<module>.js`, `BuchUK.add(name, { word, phrase, rule })`, with the lines
  `// uk0: …` and `// book uk-<n> <book>-uk:` in word, phrase and rule. Write only right below your book's line, every
  entry ending with a comma. The Turkish file `js/buch-tr/<module>.js` of the same module (and the Dutch one) shows which
  German strings the widgets write; every German string there needs a Ukrainian one in your block if your pages use the
  widget and no block has it yet.
- **Fonts:** Orbitron has no Cyrillic; `js/buch.css` adds Tektur's Cyrillic letters to the family 'Orbitron'
  (unicode-range), so every heading, widget and canvas gets them. The running text is Raleway (has Cyrillic).
  In KaTeX, Cyrillic only inside `\text{…}`.
- **Speech:** "Повідомити про помилку" dictates in `uk-UA`, the finish word is "готово". **Foreword:** `js/buch-gruss.js`,
  block `uk`. **Link previews:** `tools/og-preview/make-og.mjs` has Ukrainian card words (`uk_UA`).
- **Photos:** the alt texts of `js/buch-fotos.js` get a `uk:` entry; translators do not edit that file (conflicts) but
  write a TSV (name TAB Ukrainian alt) that the orchestrator applies.

## Tools

    python3 tools/buch-en/wrap.py <book> <chapter> <file> --lang uk     # → HTML/buch/<book>-uk/<chapter>.html, "0 differences"
    node tools/buch-en/check.mjs --lang uk [book-uk …]                   # known strings: tools/buch-uk/known.json
    PORT=<port> node tools/buch-en/encheck.mjs <book>-uk --poke [page.html]   # also lists lines with Latin words ("Latin:")
    PORT=<port> node tools/buch-en/dump.mjs <book>-uk
    PORT=<port> node tools/buch-en/geo.mjs uk <book>-uk
    PORT=<port> node tools/buch-en/fit.mjs uk <book>-uk

There is no Ukrainian word list on macOS: `check.mjs --lang uk` counts every Latin word of a widget string that is not
in a Ukrainian dictionary value (names like Solita, PDF) as suspect, and `encheck` lists every visible line with a
Latin word of five letters or more ("Latin:") - German left over shows up there even without an umlaut.

## Round 1 (20.12.2026): Oberschule and Gymnasium 5–10 first

The children who need it most are in the lower grades, so the order is OS 5–10, GY 5–10, then the upper books.
Blocks: uk-1 mathe5, uk-2 mathe6, uk-3 mathe7, uk-4 mathe8, uk-5 mathe9, uk-6 mathe10, uk-7 mathegy5, uk-8 mathegy6,
uk-9 mathegy7, uk-10 mathegy8, uk-11 mathegy9, uk-12 mathegy10, uk-13 mathe11, uk-14 mathe12, uk-15 mathe13,
uk-16 mathe12lk, uk-17 mathe13lk, uk-18 mathefos11, uk-19 mathefos12, uk-20 mathegy11, uk-21 mathegy12,
uk-22 mathegy11lk, uk-23 mathegy12lk, uk-24 / uk-24b pruefung.

Rules for every translator (as in `tools/buch-it/README.md`, round 2):

1. **Only your own worktree**, never the main checkout. No `git switch`, `stash`, `rebase`, `checkout --`, no push, no
   make-og, no own subagents. Commit on your branch after every chapter (`uk-<n>: <book>-uk <chapter> (<title>)`).
2. **Own server** from your worktree: `python3 -m http.server <port> -d HTML --bind localhost`; every browser tool with
   `PORT=<port>`. Stop it when you are done.
3. **Shared files:** your block in every `js/buch-uk/<module>.js` and your block at the end of `terminolohiia.md`.
   `js/buch-uk.js`, `js/buch.js`, `js/buch-fotos.js`, `js/buch-titel.css`, the hub, the other editions: not yours.
   A German error found on the way: smallest fix in the German book, named in the report.
4. **`known.json`** conflicts between the books are expected; the orchestrator takes the union when merging.
5. Per chapter: translate the content of `<main class="b-main">`, `wrap.py` → "0 differences", then `check.mjs --lang
   uk <book>-uk`, `encheck --poke` page by page (1280 and 390), look at "Latin:" and "DE canvas:", fix your block.
6. **Report** at the end: branch, commits, check results, German errors fixed, open notation questions, and the photo
   alts TSV path.

What round 1 taught us: see the reports in the memory note `project_sonntag_uebersetzen.md` (So 20.12. Runde uk).

## Round 4 (24.12.2026): the vocational and FOS books

Doc, 24.12.2026: "Ja, die ukrainischen Bücher, die können wir direkt anfangen." The blocks uk-13 … uk-19 (mathe11,
mathe12, mathe13, mathe12lk, mathe13lk, mathefos11, mathefos12) were already in every module; the prep only added their
headings to `terminolohiia.md`. The LK books start from their Grundkurs book (mathe12lk ← mathe12-uk, ~65 % of the lines
are the same German; mathe13lk ← mathe13-uk, mathegy12-uk, mathegy12lk-uk) - diff the German pages first.

## Round 5 (24.12.2026): the Prüfungstraining

Doc, 24.12.2026: "go now". The last Ukrainian book, `pruefung-uk`, in two halves as in tr/nl: uk-24 (start page and the
17 Abitur chapters abi-*) and uk-24b (the 9 BLF chapters blf-* and the 9 Vergleichsarbeit chapters va-*). The prep wrote
`HTML/buch/pruefung-uk/kapitel.js` (all 35 chapters, so both halves can run wrap.py from the start) and the two glossary
headings. Scalar product: `\cdot` (·) in the text as in the widgets, never `\circ`; Bayes = Байєс (формула Байєса).
