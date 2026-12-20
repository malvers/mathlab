# 术语表 · Chinese terms and notation of the Chinese editions (zh-1, BGY 11, 20.12.2026)

Simplified Chinese (简体中文) as Mainland Chinese high schools write it (人教A版 2019 as the model). One term per German
term, everywhere: chapter text, widgets (`js/buch-zh/*.js`), `js/buch.js`, the start page. Pilot, not checked by a native
speaker yet: the open questions are at the end.

## Notation (tools/buch-zh/notation.py does the mechanical part)

| German book | Chinese edition | note |
|---|---|---|
| 0,5 · `9{,}81` | 0.5 · `9.81` | decimal point (Buch.dot) |
| 1.682 · 11.878 | 1682 · 11 878 | thousands: none up to 4 digits, else a narrow space (GB/T 15835) |
| 30 % · `30\,\%` | 30% · `30\%` | no space |
| S(3 \| −4), `S(3 \mid -4)` | S(3, −4) | points with a comma |
| [1; 2], ]1; 2[, [1; 2[ | [1, 2], (1, 2), [1, 2) | open end = round bracket |
| {2; 3}, (2 − t; 1; t) | {2, 3}, (2 − t, 1, t) | sets and tuples with a comma |
| {x \| x > 0} | {x \| x > 0} | sets keep their bar |
| L = {2; 3} | 解集为 {2, 3} · x₁ = 2，x₂ = 3 | "L =" becomes words; empty set ∅ |
| P_A(B) | P(B \| A) | conditional probability |
| $\overline{A}$ | $\overline{A}$ | complement (对立事件), the same |
| 2 · 15 (numbers) | 2 × 15 | × between numbers, · or nothing between letters |
| \| :2 (transformation) | \| ÷2 | `\div` |
| f(x) = a(x − d)² + e, S(d \| e) | f(x) = a(x − h)² + k，顶点 S(h, k) | vertex form as in China (only the quadratic chapter and its tasks; parameters elsewhere keep their letters) |
| lg, ln, log_a | lg, ln, log_a | the same in China |
| V(X) (Varianz) | D(X)（方差） | 人教A版; E(X) and σ stay |
| $\binom{n}{k}$ | $\mathrm{C}_n^k$ | combinations / binomial coefficient (组合数) |
| sin, cos, tan | sin, cos, tan | the same |
| Lösungsformel (abc) | 求根公式, Δ = b² − 4ac | discriminant Δ |
| 2 € | 2 欧元 | money stays in euros, written in words |
| „…“ | “…” | Chinese quotes; book titles 《…》 |
| Aufgabe 3 a) | 第 3 题 (a) or a) | keep the a) b) c) of the parts |

Full-width punctuation in Chinese sentences: ，。：；？！（）、 – a list of items with 、; a space between Chinese and
a formula `$…$`, a number with a unit or a Latin word ("函数 $f$ 的图象", "长 3 cm"); no space before or after full-width
punctuation. Formulas and numbers inside `$…$` keep Latin letters and half-width signs. Units stay SI symbols (m, s,
km/h, °C); axis labels as in Chinese physics: "t/s", "h/m".

Worked examples (BEISPIEL): the solution starts with **解：** where the German one simply starts calculating; a word problem
ends with **答：…。** when the German one ends with an answer sentence ("Antwort: …", "Der Brunnen ist … tief").

## Words of the book

| German | Chinese |
|---|---|
| Kapitel · Lernbereich · Wahlbereich · Lerneinheit | 章 · 学习领域 · 选修领域 · 学习单元 |
| Auftakt · Erkundungen · Zum Einstieg · in Gruppen | 导入 · 探究 · 入门 · 分组活动 |
| DAS LERNST DU IN DIESEM KAPITEL | 本章学习目标 |
| CHECK-IN: DAS KANNST DU SCHON? | 课前检测：这些你已经会了吗？ |
| MERKE | 要点 |
| BEISPIEL 1 | 例 1 |
| AUFGABEN | 练习 |
| TESTE DICH! | 自我检测 |
| Tipp · Lösung · Lösung zeigen · Prüfen · richtig | 提示 · 解答 · 查看解答 · 检查 · 正确 |
| Grundlage · Mittel · Anspruchsvoll (levels) | 基础 · 中等 · 拓展 |
| Wiederholen · Vertiefen · Vernetzen | 复习 · 深化 · 联系 |
| Exkurs | 阅读与拓展 |
| Zusammenfassung · Auf einen Blick | 本章小结 · 一览 |
| Test (Runde 1, Runde 2) | 测验（第一轮、第二轮） |
| INTERAKTIV | 互动 |
| Lab · Labs · Mehr üben online (auf Deutsch) | 实验室 · 在线练习（德语） |
| USTD. (Unterrichtsstunden) | 课时 |
| Grußwort · Danksagung | 序言 · 致谢 |
| Fehler melden | 报告错误 |

## Mathematics

| German | Chinese |
|---|---|
| Funktion · Funktionsterm · Funktionsgleichung | 函数 · 函数解析式 · 函数表达式 |
| Graph | 图象 (人教版 spelling, not 图像) |
| Definitionsbereich D · Wertebereich W | 定义域 D · 值域 W (letters stay) |
| Nullstelle | 零点 |
| Monotonie · (streng) monoton steigend / fallend | 单调性 · 单调递增 / 单调递减 |
| achsensymmetrisch zur y-Achse · punktsymmetrisch zum Ursprung | 关于 y 轴对称（偶函数）· 关于原点对称（奇函数） |
| periodisch · Periode | 周期性的 · 周期 |
| Asymptote | 渐近线 |
| Gerade · Steigung m · y-Achsenabschnitt | 直线 · 斜率 m · 纵截距 |
| lineare Funktion · Proportionalität | 一次函数 · 正比例函数 |
| quadratische Funktion · Parabel · Normalparabel | 二次函数 · 抛物线 · 标准抛物线 y = x² |
| Scheitelpunkt · Scheitelpunktform · Normalform | 顶点 · 顶点式 · 一般式 |
| nach oben / unten geöffnet | 开口向上 / 向下 |
| quadratische Ergänzung · Ausklammern · Satz von Vieta | 配方法 · 提取公因式 · 韦达定理（根与系数的关系） |
| Produkt-Null-Regel | 积为零的性质 |
| Diskriminante | 判别式 Δ |
| Exponentialfunktion · Wachstumsfaktor · Startwert | 指数函数 · 增长因子（底数）· 初始值 |
| lineares / exponentielles Wachstum · Abnahme · Zerfall | 线性增长 / 指数增长 · 减少 · 衰减 |
| Halbwertszeit · Verdopplungszeit | 半衰期 · 倍增时间 |
| Zins · Zinseszins | 利息 · 复利 |
| Sinusfunktion · Amplitude · Periode · Mittellinie | 正弦函数 · 振幅 · 周期 · 平衡位置（中线） |
| Einheitskreis · Bogenmaß · Gradmaß | 单位圆 · 弧度制 · 角度制 |
| Regression · Regressionsgerade · Bestimmtheitsmaß R² · Messreihe · Punktwolke | 回归 · 回归直线 · 决定系数 R² · 测量数据 · 散点图 |
| Umkehrfunktion · Wurzelfunktion | 反函数 · 平方根函数 |
| Logarithmus · Zehnerlogarithmus lg · Exponentialgleichung | 对数 · 常用对数 lg · 指数方程 |
| Probe | 检验 |
| Parameter · strecken · stauchen · verschieben · spiegeln | 参数 · 伸长 · 缩短 · 平移 · 对称变换（关于……对称） |
| Grundfunktion | 基本函数 |
| Gleichung · Formel · Term · Variable | 方程 · 公式 · 式子（代数式）· 变量 |
| Äquivalenzumformung | 同解变形 |
| lineares Gleichungssystem (LGS) | 线性方程组 |
| Gauß-Verfahren · Stufenform · Zeile · Spalte | 高斯消元法 · 阶梯形 · 行 · 列 |
| eindeutig lösbar · keine Lösung · unendlich viele Lösungen | 有唯一解 · 无解 · 有无穷多解 |
| Lösungsmenge | 解集 |
| Matrix · Koeffizientenmatrix · erweiterte Koeffizientenmatrix · Einheitsmatrix | 矩阵 · 系数矩阵 · 增广矩阵 · 单位矩阵 |
| Wahrscheinlichkeit · Zufallsexperiment · mehrstufig | 概率 · 随机试验 · 多步（多阶段） |
| Ereignis · Gegenereignis · unvereinbar | 事件 · 对立事件 · 互斥 |
| Baumdiagramm · Pfad · 1. / 2. Pfadregel | 树状图 · 路径 · 路径乘法法则 / 路径加法法则 |
| Vierfeldertafel | 四格表（2×2 列联表） |
| bedingte Wahrscheinlichkeit · stochastisch unabhängig | 条件概率 · 相互独立 |
| absolute / relative Häufigkeit | 频数 / 频率 (频率 IS the relative frequency in Chinese) |
| Urne · Kugel · ziehen mit / ohne Zurücklegen | 袋子 · 球 · 有放回 / 不放回地抽取 |
| Würfel · Münze · Wappen / Zahl | 骰子 · 硬币 · 正面 / 反面 |
| Simulation · Zufallszahl | 模拟 · 随机数 |
| Sensitivität · Spezifität · Schnelltest | 灵敏度 · 特异度 · 快速检测 |
| Bisektionsverfahren | 二分法 |
| Näherung · Flächeninhalt · Rechtecksumme · Streifen | 近似值 · 面积 · 矩形和 · 窄条 |
| Monte-Carlo-Methode | 蒙特卡洛方法 |
| Satz des Pythagoras · Strahlensatz · ähnlich | 勾股定理 · 平行线分线段成比例定理 · 相似 |
| Zylinder · Kegel · Kugel · Mantelfläche M · Oberfläche O · Volumen V | 圆柱 · 圆锥 · 球 · 侧面积 M · 表面积 O · 体积 V |

Letters in the widgets stay as the German widgets draw them, named once in the text: R/B red and blue balls (红球 R、蓝球 B),
K/K̄ sick/healthy (患病 K、健康 $\overline{K}$), T⁺/T⁻ test positive/negative; the coin is 正/反.

## Names, places, school

- "Doc Alvers Mathe-Labor" is never translated. Solita (the voice) stays German; labs and weekly quizzes stay German
  (said once on the start page and in every "在线练习（德语）" heading).
- School names stay German and are explained once on the start page: Berufliches Gymnasium (德国的职业类文理高中),
  Abitur (德国高中毕业考试，相当于高考与高中毕业证书的结合), Sachsen = 萨克森州, Dresden = 德累斯顿.
- People in the tasks: German names stay German (Lena, Tim …) – the book is set in Germany; places stay (德累斯顿, 易北河).

## Open questions for a native speaker (pilot)

1. 图象 or 图像 (人教版 2019 still prints 图象; many online sources write 图像).
2. Vertex form letters h, k (our choice) – keep the German d, e instead?
3. Equations of a system: I, II, III (as the widgets show) or ①②③ as Chinese textbooks number them.
4. Levels 基础 · 中等 · 拓展 – or A组 · B组 · C组 as in 人教版 exercises.
5. Tree letters R/B and K/K̄ kept from German.
6. Thousands with a narrow space (10 000) – or none / a comma.
