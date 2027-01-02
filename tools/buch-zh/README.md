# Chinese editions of the textbooks (Mainland China, simplified characters) – PILOT

Package ZH0 (20.12.2026) built the architecture for Chinese `zh` as a sibling of the Turkish, Portuguese and Dutch ones
(`tools/buch-tr/README.md`, commit d06055cb1) and of Swahili for the numbers (`tools/buch-sw/README.md`). The first book is
BGY 11 (`HTML/buch/mathe11-zh/`, block `zh-1`, complete); BGY 12 (`HTML/buch/mathe12-zh/`, block `zh-2`): the first six
chapters on 20.12.2026, the other five (lb2-4 … lb5-2) and the dictionary `vektoren` on 31.12.2026 – complete, 11/11. **A pilot, not public:** no bookshelf entry (BOOK_LANGS in index.html),
no preview cards (make-og), no page pictures; Doc decides whether Chinese goes online. The German book is the single
source. Terms and notation: `shuyu.md` (术语表).

## Language and conventions (zh-1, BGY 11)

- Simplified Chinese as Mainland high schools write it (人教A版 2019 as the model): 函数的图象, 定义域/值域, 零点, 单调递增,
  顶点式 y = a(x − h)² + k, 判别式 Δ, 解集, 频率 (= relative frequency), 树状图, 四格表, 二分法. The pupil is addressed with
  你, tasks are imperatives without 请 (求……, 计算……, 画出……), group tasks in the explorations with 你们, the teachers in the
  foreword with 您/各位老师.
- **Notation of Chinese schools** (`shuyu.md`, done mechanically by `notation.py prep`): decimal point (`Buch.dot` is
  true for zh, as for English and Swahili), thousands with a narrow space from five digits (11 878), percent without a
  space, points S(3, −4), intervals [1, 2], (1, 2), [1, 2), sets {x | x > 0}, × between numbers, ÷ in a transformation
  step, P(B | A) for the conditional probability. Worked examples start their solution with 解：, word problems end with
  答：…。
- Full-width punctuation (，。：；？！（）、“”《》), a space between Chinese and a formula, a number with a unit or a Latin
  word, none next to full-width punctuation.
- School names stay German ("Berufliches Gymnasium", "Abitur") and are explained once on the start page. Labs, weekly
  quizzes and Solita stay German: said once on the start page and in every "在线练习（德语）" heading. German names and
  places of the tasks stay (Lena, 德累斯顿), money in euros (欧元).
- "Doc Alvers Mathe-Labor" is never translated.
- **Fonts:** Orbitron and Raleway have no Chinese. `js/buch.css` adds a system CJK stack for `:lang(zh)` – PingFang SC
  (Apple), Hiragino Sans GB, Microsoft YaHei (Windows), Noto Sans SC / Noto Sans CJK SC / Source Han Sans SC (Android,
  Linux) – behind the Latin fonts, so Latin letters and figures keep the book's faces and every Chinese character comes
  from the system; no webfont download (a Chinese webfont is several MB). Headings set in Orbitron take their Chinese
  from the same stack. `line-break: strict` keeps 。，、 away from the start of a line.

## What is where

- **Pages:** `HTML/buch/mathe11-zh/` with `<html lang="zh-CN">` (zh-CN, not zh: Chinese glyphs and a Chinese voice),
  `kapitel.js` (`lang: 'zh'`, `druck: false`), the start page with the Chinese flag (`.b-titel-flag-cn` in
  `js/buch-titel.css`) and buttons to the other editions. The other BGY 11 start pages have a button "中文版".
- **Engine:** `js/buch-zh.js` (`window.BuchZH`), a sibling copy of the engine part of `js/buch-sw.js` (decimal points);
  header words in Chinese ("报告错误", 问 Solita); the notation rules above in RULE and POST.
- **`js/buch.js`:** `Buch.lang` = … `| 'zh'`, `Buch.t(de, en, es, it, fr, sw, pt, nl, tr, zh)`, the tenth word; `Buch.dot`
  true; "第 3.2 章" on the chapter cards.
- **Dictionaries:** `js/buch-zh/<module>.js` for funktionen, gleichungen, lgs, numerik, stochastik, analysis, vektoren; a `zh0` part and
  the blocks `// book zh-1 mathe11-zh:` and `// book zh-2 mathe12-zh:` (the keys are those of `tr0`, `tr-1`, `tr-2` of the Turkish
  dictionaries). Stochastics: D(X) for the variance and C_n^k for the binomial coefficient (人教A版), also in the widgets.
- **Speech:** the error report dictates in `zh-CN`, the finish word is "我说完了". **Foreword:** `js/buch-gruss.js`, block `zh`.
- **Photos:** `js/buch-fotos.js` has `zh` alt texts for the photos of BGY 11.
- **Link previews:** `tools/og-preview/make-og.mjs` has Chinese card words (`zh_CN`); cards made 02.01.2027 (see Live).

## Translating a chapter

    python3 tools/buch-zh/notation.py prep mathe11 lb3-3 /tmp/…/lb3-3.de.html     # German content, Chinese notation
    # translate the words of that file (tags and structural attributes untouched) → /tmp/…/lb3-3.zh.html
    python3 tools/buch-en/wrap.py mathe11 lb3-3 /tmp/…/lb3-3.zh.html --lang zh   # → HTML/buch/mathe11-zh/lb3-3.html, 0 differences
    python3 tools/buch-zh/notation.py check HTML/buch/mathe11-zh/lb3-3.html     # notation and German left over
    node tools/buch-en/check.mjs --lang zh mathe11-zh                            # answers, scripts, widget sentences
    PORT=<port> node tools/buch-en/encheck.mjs mathe11-zh lb3-3.html --poke     # browser: errors, overflow, German

Translated: the text, and the text attributes `data-toc`, `data-toc-short`, `data-labels`, `data-aria`, `data-xl`,
`data-yl`, `data-ph`, `title`, `aria-label`, `alt`. Never touched: `data-ans`, `data-tol`, `data-mc`, `data-fns`, `data-x`,
`data-y`, `data-pts`, `data-widget`, ids, classes, hrefs.

There is no Chinese word list, so `check.mjs --lang zh` measures leftover Latin words only against the Chinese
dictionaries; the GERMAN pattern works unchanged (Chinese characters are no word characters for `\b`).

## Live (01.01.2027)

Doc, 01.01.2027: "Ja, der chinesische Pilot darf live gehen". Branch `claude/zh-live` merged `zh-pilot` into main behind
Arabic: `Buch.t(de, en, es, it, fr, sw, pt, nl, tr, uk, prs, ar, zh)`, zh the **thirteenth** word; zh after ar in every
language list (check.mjs, encheck.mjs, wrap.py, make-og.mjs, buch-feedback.js, buch-gruss.js, buch-fotos.js). The 中文版
buttons are on every start page of the books that have a Chinese edition, the zh start pages link every edition incl.
العربية; BOOK_LANGS in index.html lists zh. Preview cards and page pictures: made on Doc's Mac after landing.

Same day, six more books (three translators in parallel, blocks = the Turkish ones): BGY 13 `mathe13-zh` (zh-3, 11 chapters),
BGY 12 LK `mathe12lk-zh` (zh-4, 13), BGY 13 LK `mathe13lk-zh` (zh-5, 16), FOS 11 `mathefos11-zh` (zh-6, 12), FOS 12
`mathefos12-zh` (zh-7, 13) and the exam book `pruefung-zh` (zh-24 / zh-24b, 35) – each with its start page, 中文版 buttons on
all its editions, BOOK_LANGS and zh photo alts. Dictionary modules new for zh: integral, bgy12lk, bgy13lk, gy11, gy11lk,
gy11lk-stoch, gy11lk-vek, gy12, gy12lk, finanz, zahlen, daten, exponential, geometrie, pruefung, spiele, trigonometrie.
A German key that two books' blocks translate keeps the word of the first block (check.mjs: one Chinese per German key).

Preview cards (02.01.2027, Doc: "Ja, bitte pushen und Vorschaubilder bauen"): make-og for the 8 books, 130 cards on R2
(og/buch-<book>-zh*.jpg) and the 8 covers in resources/og. No page pictures: the zh books have no print edition
(`druck: false`, no druck.html), so seitenbilder.mjs does not list them.

## All 24 books (02.01.2027)

Doc, 02.01.2027: the Gymnasium and Oberschule books were still missing in Chinese. The last 16 books, four translators in
parallel (branches claude/zh-rest-a … -d, merged in claude/zh-rest), blocks = the Turkish ones: Gymnasium `mathegy11-zh`
(zh-9), `mathegy12-zh` (zh-8), `mathegy11lk-zh` (zh-22), `mathegy12lk-zh` (zh-23), `mathegy10-zh` (zh-20), `mathegy9-zh`
(zh-13), `mathegy8-zh` (zh-12), `mathegy7-zh` (zh-11), `mathegy6-zh` (zh-10), `mathegy5-zh` (zh-21); Oberschule `mathe10-zh`
(zh-19), `mathe9-zh` (zh-18), `mathe8-zh` (zh-17), `mathe7-zh` (zh-16), `mathe6-zh` (zh-15), `mathe5-zh` (zh-14) – each
complete, with its start page, 中文版 buttons on all its editions, BOOK_LANGS and zh photo alts. New modules: folgen,
komplex, gy5, gy6, gy7, gy8, os5, os6, os7, os8, os9, os10. Grades 5–10 follow 人教版 初中/小学 where it differs from 人教A版
(`shuyu.md`, sections zh-rest-a … d, open questions 33–82). The hub (i18n-index-zh.js) describes all 24 Chinese editions.
Live since 02.01.2027 evening (Doc: "Die könnt ihr direkt online stellen"). Preview cards: make-og for the 16 books,
194 cards on R2 (og/buch-<book>-zh*.jpg, read back) and the 16 covers in resources/og. No page pictures (`druck: false`).

## Not yet

Print edition, a native speaker's review (open questions at the end of `shuyu.md`).
