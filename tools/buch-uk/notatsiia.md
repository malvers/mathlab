# Нотація · the notation of the Ukrainian editions

Package UK0 (20.12.2026). The Ukrainian editions are read by Ukrainian children, many of whom now go to German schools:
they must read like a proper Ukrainian school book (Нова українська школа, НУШ; the textbooks of Істер, Мерзляк, Тарасенкова
as the model), while the mathematics, the tasks and the answers stay exactly those of the German book. The rules marked
**engine** are done by `js/buch-uk.js` / `js/buch.js` for the widgets; in the chapter text you write them yourself.

## 1 Language

- Current Ukrainian orthography (Український правопис 2019). Real letters і ї є ґ, the apostrophe is **’** (U+2019:
  розв’язання, з’єднай, п’ять) – never `'` (it also ends a JS string) and never `ʼ`.
- The pupil is addressed with **ти**, imperative singular, as the НУШ textbooks for grades 5–6 do: Обчисли, Знайди,
  Розв’яжи, Перевір, Порівняй, Поясни, Накресли, Запиши, Познач. Group tasks of the explorations in the plural
  (Обговоріть, Порівняйте, Складіть таблицю). The teachers (foreword, start page) with **ви**.
- Quotes «…», inside them „…“. The dash is an em dash with spaces ( — ); ranges with an en dash without spaces (5–10).
- Headings in sentence case in the text; the bands and kickers are upper case through CSS or `wrap.py` (Python and JS
  upper-case Ukrainian correctly).
- Abbreviations: напр., тощо, т. д., с. (page), год (hours), хв, с (seconds) – units without a full stop.
- Names of mathematicians in Ukrainian spelling: Гаусс, Ейлер, Піфагор, Евклід, Фалес, Декарт, Ферма, Паскаль,
  Ньютон, Лейбніц, Бернуллі, Лаплас, Фібоначчі, Архімед, Ератосфен, Діофант, Герон, Віет. People in tasks get
  Ukrainian names (Олена, Андрій, Софія, Максим, Дарина, Богдан, Марко, Ірина …); German places with real data stay
  (Дрезден, Лейпциг, Хемніц, Саксонія, Ельба), written in Ukrainian.
- School names stay German and are explained once on the start page: Oberschule, Gymnasium, Berufliches Gymnasium,
  Fachoberschule, Abitur, Hauptschulabschluss, Realschulabschluss. Labs and weekly quizzes stay German: say so once
  on the start page and in every "Більше вправ онлайн (німецькою)" heading.
- "Doc Alvers Mathe-Labor" is never translated. Solita (the voice) stays German.

## 2 Numbers and units

| What | German book | Ukrainian edition |
|---|---|---|
| decimal | `0{,}5`, 1,5 | the same: `0{,}5`, 1,5 (decimal comma) |
| thousands | 10.000 / `10\,000` | 10 000, `10\,000` (a thin space - in the text the narrow no-break space U+202F, all pages aligned 30.12.2026, the widgets through the POST rule of js/buch-uk.js 31.12.2026; four digits without one: 2500) |
| percent | 30 %, `30\,\%` | the same: 30 %, `30\,\%` |
| list of numbers, roots | 2; 3 | 2; 3 (semicolon: "Відповідь: −2; 3", {1; 2; 3}) |
| money | 2 €, 1,50 € | the same: 2 €, 1,50 € (євро, цент); never convert to гривні |
| units | cm, m², kg, l, h, min, s, km/h | **Cyrillic**: мм, см, дм, м, км, см², м², га, мл, л, г, кг, т, год, хв, с, км/год, °C |
| units in TeX | `\text{cm}` | `\text{см}`, `5\,\text{кг}` – Cyrillic in maths **only inside** `\text{…}` |
| time, date | 14:30, 20.12.2026 | 14:30, 20.12.2026 or 20 грудня 2026 року |

`data-ans`, `data-tol` keep their values exactly (the checker reads 0,5 and 0.5 alike, and 12 000 with a space).
Placeholders (`data-ph`) are translated: "z. B. 3/4" → "напр. 3/4", "Zahl" → "Число".

## 3 Notation

| What | German book | Ukrainian edition |
|---|---|---|
| point | `P(2 \mid 5)` | `P(2; 5)` – **always a semicolon** (engine for `\mid` in round brackets) |
| interval | `[a; b]`, `]a; b[`, `[a; b[` | `[a; b]`, `(a; b)`, `[a; b)`, `(-\infty; 3]` (engine for `;\,`) |
| set | `\{x \mid x > 0\}`, `\{2; 3\}` | `\{x \,|\, x > 0\}`, `\{2; 3\}` |
| solution set | `L = \{2; 3\}`, `L = \{\,\}` | in the examples "Відповідь: 2; 3." / "Відповідь: розв’язків немає."; where a set is meant: множина розв’язків `\{2; 3\}`, `\varnothing` |
| product · quotient | `\cdot`, `:` | the same (`\cdot`, `:`; ratio 1 : 2) |
| divisors | ggT(12, 18), kgV | НСД(12; 18), НСК(4; 6) – `\text{НСД}(12;\,18)` |
| line | $y = mx + b$ | $y = kx + b$ (кутовий коефіцієнт $k$); keep $m$ only where a widget shows m and cannot change |
| quadratic | p-q formula, $ax^2+bx+c$ | дискримінант $D = b^2 - 4ac$, $x_{1,2} = \dfrac{-b \pm \sqrt{D}}{2a}$; the p-q formula stays where the German book uses it: «формула коренів зведеного квадратного рівняння $x^2 + px + q = 0$»; теорема Вієта |
| vertex | $S(d \mid e)$, $f(x) = a(x-d)^2 + e$ | вершина параболи $(m; n)$, $y = a(x - m)^2 + n$; keep d, e where the widget's sliders say d, e |
| trigonometry | sin, cos, tan, `\tan` | sin, cos, **tg**, ctg, arcsin, arctg (engine; `\tan` renders as tg through a KaTeX macro) |
| logarithm | log, lg, ln | the same: $\log_a b$, lg, ln |
| domain / range | $D_f$, $W_f$ | $D(f)$ область визначення, $E(f)$ множина значень |
| perimeter, area, volume | u, A, V, O, M, G | P, S, V, $S_\text{повн}$, $S_\text{біч}$, $S_\text{осн}$ in the text – keep the German letter where a widget shows it and cannot change (then the same letter in that chapter's text) |
| congruent | ≅, SSS, SWS, WSW, SsW | рівні трикутники, △ABC = △DEF; ознаки рівності: за трьома сторонами (ССС), за двома сторонами і кутом між ними (СКС), за стороною і двома прилеглими кутами (КСК), ССК |
| similar | ∼ | ∼ (подібні) |
| angle, triangle | ∠ABC, △ABC | the same |
| vector | $\vec a$, $\overrightarrow{AB}$, columns | the same; coordinates in a row $\vec a(2; 3)$ where the German book writes a row |
| scalar product | $\vec a \circ \vec b$ | $\vec a \cdot \vec b$ (·) in the text, as Ukrainian textbooks (Doc, 24.12.2026); the widgets show · through a rule in `buch-uk/vektoren.js` (German keys keep `\circ`); the German $\circ$ named once where the scalar product is introduced |
| probability | $P(A)$, $P_A(B)$, $\overline{A}$ | the same: $P(A)$, $P_A(B)$ (умовна ймовірність), $\overline{A}$ (протилежна подія) |
| expected value, variance | $E(X)$, $V(X)$, $\sigma$ | $M(X)$ математичне сподівання, $D(X)$ дисперсія, $\sigma(X)$ – widget labels by a module rule only if safe |
| binomial coefficient | $\binom{n}{k}$ | $C_n^k$ in the text (`C_n^k`); `\binom` stays where the German book means a column vector |
| identity matrix | $E$ | $E$ одинична матриця |

Letters for events from Ukrainian words where the German uses German initials (rote/blaue Kugel R/B → червона Ч /
синя С; Wappen/Zahl → герб Г / число Ч; Treffer → успіх У), never two equal letters in one task. Keep a widget's
letter where it cannot change.
