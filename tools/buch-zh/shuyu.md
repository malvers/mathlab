# 术语表 · Chinese terms and notation of the Chinese editions (zh-1 BGY 11, 20.12.2026; zh-2 BGY 12, 31.12.2026)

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

## Mathematics of BGY 12 (zh-2, chapters lb2-4 … lb5-2, 31.12.2026)

Analysis: monotonicity, extrema, inflection, investigating graphs (lb2-4, lb2-5):

| German | Chinese | note |
|---|---|---|
| Hochpunkt H · Tiefpunkt T · Extrempunkt | 极大值点 H · 极小值点 T · 极值点 | as the kurve widget already says; strictly 极大值点 is x₀ in 人教A版, used here for the point on the graph |
| lokales Extremum · globales Maximum / Minimum | 局部极值（极值）· 最大值 / 最小值（最值） | 人教A版: 极值 vs 最值 |
| Randwerte | 端点处的函数值 | |
| notwendige / hinreichende Bedingung | 必要条件 / 充分条件 | |
| Vorzeichenwechsel · Vorzeichentabelle | 变号 · 符号表 | |
| Monotonieintervall · Monotoniesatz | 单调区间 · 导数与单调性 | |
| zweite Ableitung f″ | 二阶导数 | |
| Krümmung · Krümmungsverhalten | 弯曲方向 · 弯曲方向（凹凸性） | |
| linksgekrümmt / Linkskurve · rechtsgekrümmt / Rechtskurve | 左弯（下凸）· 右弯（上凸） | 左弯/右弯 keeps the book's bicycle rule; 下凸/上凸 in brackets once |
| Wendepunkt W · Sattelpunkt S | 拐点 W · 鞍点 S | as the kurve widget |
| Stelle extremer Steigung | 斜率取极值的点 | |
| lokale Änderungsrate | 瞬时变化率 | as lb2-2 |
| Kurvendiskussion (lab name) | 函数图象分析 | |
| Normale · Wendetangente · Berührpunkt | 法线 · 拐点切线 · 切点 | 切点 as the tangente widget |
| ganzrationale Funktion · gebrochenrationale Funktion | 多项式函数 · 分式函数 | |
| gerade / ungerade Potenz (Exponent) | 偶次幂 / 奇次幂 | |
| Verhalten an den Rändern (des Definitionsbereichs) · Definitionslücke | 边界处的变化趋势 · 没有定义的点 | Polstellen avoided: 竖直渐近线 |
| Sachzusammenhang · Funktionen im Kontext | 实际情境 · 实际情境中的函数 | as kapitel.js |
| Höhenprofil · Steigung in Prozent · Gefälle | 高度剖面 · 坡度（百分比）· 下坡的坡度 | axis labels x/km, h/m |
| Grenzkosten | 边际成本 | |
| Quotientenregel · Integralrechnung | 商的求导法则 · 积分学 | |
| Kegelschnitte · Apollonios von Perge · Konika | 圆锥曲线 · 佩尔加的阿波罗尼奥斯 · 《圆锥曲线论》 | |

Functions from conditions and optimisation (lb2-6):

| German | Chinese | note |
|---|---|---|
| Steckbriefaufgabe · Steckbrief | 由条件求函数（待定系数法） | chapter title "由条件求函数与最值问题" (kapitel.js); h2 "由条件求函数：待定系数法"; "Wähle einen Steckbrief" → 选择一组条件; MERKE "Steckbrief in Gleichungen" → 把条件转化为方程 |
| Funktion aus Bedingungen | 由条件确定函数 | as in the widget dictionary (analysis.js) |
| Ansatz (f(x) = ax² + bx + c) | 设 f(x) = ax² + bx + c | 待定系数法 always starts with 设 |
| Bedingung · Koeffizient | 条件 · 系数 | |
| ganzrationale Funktion vom Grad n · Funktion dritten Grades | n 次多项式函数 · 三次函数 | |
| Hochpunkt · Tiefpunkt · Extremstelle · Extrempunkt | 极大值点 · 极小值点 · 极值点（在 x₀ 处取得极值）· 极值点 | as the widgets (H, T stay) |
| Wendepunkt · Wendestelle | 拐点 · 在 x₀ 处有拐点 | |
| achsensymmetrisch / punktsymmetrisch → nur gerade / ungerade Exponenten | 所设解析式中只含偶次项 / 奇次项 | |
| schneidet die y-Achse bei c | 纵截距为 c | |
| Extremwertproblem | 最值问题 | kapitel.js; "Optimieren" (widget, toc-short) → 优化 |
| Zielfunktion | 目标函数 | |
| Nebenbedingung | 约束条件 | |
| hinreichende Bedingung | 充分条件 | |
| Randextremum · Randwerte · am Rand | 端点最值 · 端点处的函数值 · 在端点处 | |
| Optimum | 最优解 | |
| Modell kritisch bewerten / prüfen | 对模型作出批判性的评价 / 检验 | |
| Schachtel (offen) · Karton · Dose · Blech | （无盖）盒子 · 纸板 · 罐头 · 铁皮（材料） | Volumen of a container = 容积 (as the widget), else 体积 |
| Flächeneinheiten | 面积单位 | |
| Zaun · Mauer | 篱笆 · 墙 | widget: 靠墙的围栏 |
| Teilchenschwarm · Particle Swarm (lab) | 粒子群（算法）· 粒子群 | |
| isoperimetrisches Problem · Dido · Karthago · Vergil: Aeneis | 等周问题 · 狄多 · 迦太基 · 维吉尔《埃涅阿斯纪》 | |

Vectors in space, scalar product (lb5-1, lb5-2, js/buch-zh/vektoren.js; 人教A版 选择性必修第一册 第一章 as the model):

| German | Chinese | note |
|---|---|---|
| Vektor · Pfeil · Spaltenvektor | 向量 · 箭头（有向线段）· 列向量 | column vectors as in the German book, `\vec{a}` kept (no bold a) |
| räumliches Koordinatensystem | 空间直角坐标系 | |
| x-Achse · xy-Ebene | $x$ 轴 · $xy$ 平面 | letters as the German book; 人教A版 2019 writes Oxy 平面 (question 1) |
| Koordinate (Punkt) · Komponente (Vektor) | 坐标 · 坐标 | Chinese schools say 坐标 for both ("$\vec{AB}$ 的 $x$ 坐标"); in a column vector "erste Zeile" = 第一行 |
| Punkt im Raum | A(2, −1, 1) | points with commas (notation.py, as in the plane) |
| Ortsvektor | 位置向量 $\vec{OP}$ | 人教A版: "点 P 的位置向量" |
| Verbindungsvektor | 向量 $\vec{AB}$, in headings 两点间的向量 | no term of its own in Chinese; "Spitze minus Fuß" = 终点减起点 |
| Betrag (Länge) eines Vektors | 模（长度）$\|\vec{a}\|$ | 长度 where the German says Länge |
| Abstand zweier Punkte | 距离 | |
| Nullvektor · Gegenvektor · Einheitsvektor | 零向量 $\vec{0}$ · 相反向量 · 单位向量 | |
| Vielfaches (r · a) · Faktor r | 数乘 · 系数 $r$ | 系数 as in lgs/funktionen; "das −2-Fache" = −2 倍 |
| Summe · Differenz (von Vektoren) | 和 · 差 | "Spitze an Fuß hängen" = 起点接到终点 |
| parallel (kollinear) | 平行（共线）, 平行向量（共线向量） | |
| Linearkombination | 线性组合 | |
| Mittelpunkt (Strecke) · Schwerpunkt (Dreieck) · Seitenhalbierende | 中点 · 重心 · 中线 | letters M, S stay; ratio 2∶1 with U+2236 |
| Quader · Würfel (Körper) · Raumdiagonale | 长方体 · 正方体 · 体对角线 | Würfel the dice stays 骰子 |
| resultierende Kraft · Gewichtskraft · Gleichgewicht | 合力 · 重力 · 平衡 | |
| Skalarprodukt | 数量积 $\vec{a} \cdot \vec{b}$ | German a ∘ b → a · b in the text and in the widgets (rule in js/buch-zh/vektoren.js); 3 × (−2) between numbers |
| Winkel zwischen zwei Vektoren | 夹角 φ | the letter φ stays as the widget draws it (人教A版: θ or ⟨a, b⟩) |
| orthogonal · senkrecht | 垂直 $\vec{a} \perp \vec{b}$ | |
| spitzer · stumpfer · rechter Winkel | 锐角 · 钝角 · 直角 | |
| Viereck · Parallelogramm · Rechteck · Raute · Quadrat · Trapez | 四边形 · 平行四边形 · 矩形 · 菱形 · 正方形 · 梯形 | |
| Diagonale · gegenüberliegende / benachbarte Seiten | 对角线 · 对边 / 邻边 | |
| Projektion ("Schatten" von b auf a) | 投影（“影子”） | |
| Arbeit (Physik) | 功 $W = \vec{F} \cdot \vec{s}$ | |
| Satz des Thales | 泰勒斯定理（直径所对的圆周角是直角） | |
| gleichseitiges · gleichschenkliges Dreieck · Winkelsumme | 等边三角形 · 等腰三角形 · 内角和 | |
| First · Sparren · Traufe (Dachstuhl) | 屋脊 · 椽子 · 檐口（屋架） | |
| Kosinus-Ähnlichkeit | 余弦相似度 | |

## Open questions for a native speaker (pilot)

1. 图象 or 图像 (人教版 2019 still prints 图象; many online sources write 图像).
2. Vertex form letters h, k (our choice) – keep the German d, e instead?
3. Equations of a system: I, II, III (as the widgets show) or ①②③ as Chinese textbooks number them.
4. Levels 基础 · 中等 · 拓展 – or A组 · B组 · C组 as in 人教版 exercises.
5. Tree letters R/B and K/K̄ kept from German.
6. Thousands with a narrow space (10 000) – or none / a comma.
7. 左弯/右弯 for Links-/Rechtskurve: Chinese schools only know 凹凸性 (and 下凸/上凸, with university books calling f″ > 0 "凹"). Is 左弯（下凸） understandable, or better 下凸 alone?
8. 鞍点 for the German Sattelpunkt (a stationary inflection point): Chinese usage of 鞍点 is mostly multivariable; alternative 驻点拐点 / 水平拐点.
9. 由条件求函数 (with 待定系数法 in brackets) for "Steckbriefaufgaben" – or simply 待定系数法 as the name of the task type?
10. 端点最值 for "Randextremum" – or 边界最值?
11. Coordinate planes: we keep the German letters "$xy$ 平面"; 人教A版 2019 says "Oxy 平面" (older editions "xOy 平面"). Switch?
12. Vectors: `\vec{AB}` (a short arrow) as in the German book; Chinese books print $\overrightarrow{AB}$ for two letters and bold **a** for one. Change the TeX in the zh edition?
13. The angle between two vectors is φ in the widget and the text (German); Chinese textbooks write θ or ⟨a, b⟩.

## Open questions for a native speaker (go-live, 01.01.2027: BGY 13, LK 12, LK 13, FOS 11, FOS 12, exam book)

14. Produktregel / Kettenregel: 积的法则 (as mathe12-zh) and 链式法则 (once with 复合函数的求导法则) – or 乘积法则?
15. Lücke vs. hebbare Unstetigkeit (mathe12lk 2.1): 定义缺口（图象上的“洞”） vs. 可去间断点 – Chinese books call both 可去间断点;
    mathe13/FOS use 极点 / 空洞（可去间断点）/ 无定义点 for Polstelle / Loch / Definitionslücke. One set of words?
16. Linearfaktorform = 交点式 (the factors 一次因式).
17. LGS methods: Gleichsetzungsverfahren = 等值法 (no 人教 term), Einsetzungs- = 代入消元法, Additionsverfahren = 加减消元法.
18. Urnenmodell = 袋子模型; Variation = 排列, Permutation = 全排列, Kombination = 组合 (人教 has no own word for Variation).
19. Finance: Annuitätentilgung = 等额本息还款, Ratentilgung = 等额本金还款, Tilgung = 还本, Barwert = 现值, Aufzinsungsfaktor = 复利因子.
20. Ergebnis / Ergebnismenge = 样本点 / 样本空间; Ereignismenge = 事件的全体.
21. Switching algebra: Öffner = 常闭触点, Wechselschaltung = 双控开关电路.
22. School words: Leistungskurs = 高水平课程, Fachoberschule = 面向职业领域的专科高中, Fachhochschulreife = 进入应用科学大学学习的资格,
    Wahlpflicht = 限定选修, Klassenarbeit = 课堂测验, grades 等级 1–6 (explained once: 1 best, 4 pass, 6 worst).
23. Discriminant of the pq-formula D = (p/2)² − q kept (with "即 Δ/4" once) – or Δ = b² − 4ac throughout?
24. Vector geometry: 迹点 / 迹线 (Spurpunkt / Spurgerade), 坐标方程 (Koordinatengleichung), 定点 / 方向向量 (Stütz- / Spannvektor),
    点的检验 (Punktprobe), 黑塞法线式 (Hessesche Normalform), 正四棱锥, 斜高 h_s, 端坡三角形 (Walmdreieck).
25. Testing: 拒绝域 with the letter $\overline{A}$ kept from German.
26. Economics: 盈亏平衡点 / 盈利上限点 (Gewinnschwelle / Gewinngrenze), 边际贡献 (Deckungsbeitrag), 零件需求图 (Gozintograph).
27. 总量 for Bestand (growth); 函数族 / 轨迹 for Schar / Ortskurve; 无折点 for knickfrei; 配方 (quadratische Ergänzung); 平方差公式
    (3rd binomial formula); 基准量 / 比较量 / 百分率 (Grundwert / Prozentwert / Prozentsatz); 进一 / 去尾 (auf-/abrunden);
    邻补角 (Nebenwinkel); 古典概型（拉普拉斯试验）; 参照组 (Bezugsgruppe); SSA for the German SSW.
28. Lab names: 积分反应堆, 幂实验室 – keep the German lab names as elsewhere?
29. Sample variance: Chinese textbooks define it with 1/n, the book uses n − 1 – explain once?
30. Units: LE / FE written out as 长度单位 / 面积单位; axis labels "t in h" → "t/h".
31. Saxon words with a gloss: Striezelmarkt（圣诞市场）, Erzgebirge（厄尔士山脉）, Moritzburg 宫, Königstein 要塞, 易北河,
    Schwibbogen = 烛光拱架, Weihnachtspyramide = 圣诞塔, Skatblatt = 斯卡特牌 – fine?
32. German words inside TeX `\text{…}` stay German (TeX is never touched): `\text{Änderung}`, `\text{Höhe}`, `\text{Gewinn}`,
    `\text{Dach}` … (exam book); the sentence around explains them. Translate the TeX in the zh edition?

## zh-rest-c (02.01.2027): mathegy11lk-zh (zh-22), mathegy8-zh (zh-12), mathe8-zh (zh-17)

### Gymnasium 11 Leistungskurs (zh-22, mathegy11lk-zh)

School words: Gymnasium = 文理高中 (explained once on the start page, as in pruefung-zh), Grundkurs = 基础课程, Klausur = 学期考试（Klausur）.

| German | Chinese | note |
|---|---|---|
| ε-Definition · ε-δ-Definition | ε 定义 · ε-δ 定义 | |
| Grenzwertsätze | 极限的运算法则 | 积的极限法则, 和的极限法则 for the single rules |
| bestimmt divergent | 发散到无穷大 | |
| h-Methode · einseitiger Grenzwert | h 方法 · 单侧极限（左极限 / 右极限） | |
| schiefe Asymptote · Polynomdivision | 斜渐近线 · 多项式除法 | |
| Sprungstelle · Polstelle · hebbare Unstetigkeit / Lücke | 跳跃间断点 · 极点 · 可去间断点（图象上的“洞”） | 极点 as mathe12lk-zh / mathe13-zh |
| Zwischenwertsatz · Einschließung | 介值定理 · 夹逼准则 | 人教A版 calls the special case 零点存在定理 |
| Nahtstelle (abschnittsweise definiert) | 分段点 | |
| Differenzenquotient · Differentialquotient | 差商 · 微商 | |
| differenzierbar · Ableitungsfunktion · Knick | 可导 · 导函数 · 折点 | |
| Momentangeschwindigkeit · lokale / mittlere Änderungsrate | 瞬时速度 · 瞬时变化率 / 平均变化率 | |
| Potenz-, Faktor-, Summenregel | 幂的求导法则 · 常数因子法则 · 和的求导法则 | |
| Stammfunktion · Umkehrung des Differenzierens | 原函数 · 求导的逆运算 | |
| Kettenregel · äußere / innere Ableitung | 链式法则 · 外层导数 / 内层导数 | |
| Sattelpunkt · Wendetangente · Ortskurve · Schar | 鞍点 · 拐点切线 · 轨迹 · 函数族 | as the earlier books |
| Vielfachheit (einfache / doppelte Nullstelle) | 重数（一重 / 二重零点） | |
| Typ (m,n) einer Matrix · verkettet | 类型 (m,n) / (m,n) 型 · 可相乘 | widget (zh-5) says 型 |
| Gauß-Jordan-Verfahren · elementare Zeilenumformungen | 高斯-若尔当消元法 · 初等行变换 | |
| Drehmatrix · Verflechtung · Gozinto-Graph · ME | 旋转矩阵 · 生产关联 · 零件需求图 · ME（数量单位） | ME kept as in zh-5 |
| Steckbrief / Funktion aus Bedingungen | 由条件求函数 / 由条件确定函数 | as zh-2 |
| knickfrei · krümmungsruckfrei | 无折点 · 曲率无突变 | |
| Methode der kleinsten Quadrate · Extrapolation | 最小二乘法 · 外推 | |
| Bisektion · Newton-Verfahren · Heron-Verfahren | 二分法 · 牛顿法 · 海伦法 | |
| Fixpunkt · Fixpunktiteration · anziehend / abstoßend · Spinnennetz | 不动点 · 不动点迭代 · 吸引的 / 排斥的 · 蛛网图 | |
| Fixpunktsatz von Banach · kontrahierend | 巴拿赫不动点定理 · 压缩映射 | |
| Zylinder- / Kugel- / Polarkoordinaten · Länge / Breite | 柱面坐标 / 球面坐标 / 极坐标 · 经度 / 纬度 | |
| Oktant · Schrägbild | 卦限 · 直观图 | |
| Verbindungsvektor · Gegenvektor · Nullvektor | 两点间的向量 · 相反向量 · 零向量 $\vec{0}$ | German $\vec{o}$ written $\vec{0}$ in the zh text and widgets |
| linear (un)abhängig · komplanar · kollinear · Basis | 线性相关（无关）· 共面 · 共线 · 基底 | |
| Teilpunkt · Teilverhältnis · geschlossener Vektorzug · Koeffizientenvergleich | 分点 · 分比 · 封闭向量链 · 比较系数 | |
| Stützvektor · Spannvektor / Richtungsvektor | 定点向量 · 方向向量 | |
| windschief | 异面（直线） | |
| parameterfreie Form · Achsenabschnittsform | 不含参数的形式 · 截距式 | |
| Durchstoßpunkt · Schnittgerade · Spurdreieck · First | 交点 · 交线 · 迹三角形 · 屋脊 | |
| Streichen (Geologie) | 走向 | |
| Kolmogorow-Axiome · Additionssatz · empirisches Gesetz der großen Zahlen | 柯尔莫哥洛夫公理 · 概率加法公式 · 经验的大数定律 | |
| Fakultät · Binomialkoeffizient | 阶乘 · 组合数 $\mathrm{C}_n^k$ | |
| Lotto 6 aus 49 · Skatblatt · Herz / Bube | 49 选 6 乐透 · 斯卡特牌 · 红心 / J | |
| Multiplikationssatz · totale Wahrscheinlichkeit · natürliche Häufigkeiten · Basisrate | 乘法公式 · 全概率公式 · 自然频数 · 基础比率 | |
| Ziegenproblem | 三门问题 | |
| Bernoulli-Kette · Treffer / Niete · kumuliert | n 重伯努利试验 · 成功 / 失败 · 累积 | path letters T/N kept |
| Galtonbrett | 高尔顿板 | |

Conditional probabilities the German book writes $P_A(B)$, $P_{\overline{A}}(B)$, $P_+(K)$ are written $P(B \mid A)$, $P(B \mid \overline{A})$, $P(K \mid +)$ in the zh text (notation.py prep only turns $P_A(B)$); V(X) in the text → D(X). Spreadsheet formula in lb4-1: the German Excel names (GANZZAHL, ZUFALLSZAHL) → INT, RAND. Coin letters in lb4-2: Z (正面) / F (反面) instead of the German W / Z.

### Gymnasium 8 (zh-12, mathegy8-zh)

Words of the 人教版 初中 books where they exist; new module js/buch-zh/gy8.js.

| German | Chinese | note |
|---|---|---|
| Gymnasium (start page) | Gymnasium（文理中学） | 5 to 12, grade 8 ≈ 初二; the LK book says 文理高中 |
| Variable · Platzhalter / Unbekannte / Veränderliche | 字母（变量）· 占位符 / 未知数 / 变量 | |
| Term (page text) · Term (widget label) · Teilterm | 代数式 · 式子 (as exponential.js) · 子式 | |
| Rechenbaum · Knoten | 运算树 · 节点 | |
| Summe / Differenz / Produkt / Quotient / Potenz | 和 / 差 / 积 / 商 / 乘方 | parts 加数, 被减数 / 减数, 因数, 被除数 / 除数, 底数 / 指数 |
| zusammenfassen · ausmultiplizieren · ausklammern | 合并同类项 · 去括号（展开）· 提取公因式 | |
| binomische Formeln (1., 2., 3.) | 乘法公式：完全平方公式 (1, 2)，平方差公式 (3) | labels 公式 1/2/3 |
| Faktorisieren | 因式分解 | |
| lineare Gleichung · Äquivalenzumformung · Probe | 一元一次方程 · 同解变形 · 检验 | |
| Ungleichung · Zeichen dreht sich um | 不等式 · 不等号改变方向 | |
| Zufallsversuch · Ergebnis · Ergebnismenge | 随机试验 · 结果 · 样本空间 | |
| sicheres / unmögliches Ereignis · Gegenereignis | 必然事件 / 不可能事件 · 对立事件 | |
| Vereinigung / Durchschnitt / Differenz (Mengen) | 并 / 交 / 差 | |
| Venn-Diagramm | 韦恩图 | |
| absolute / relative Häufigkeit | 频数 / 频率 | |
| Laplace-Versuch · Laplace-Regel | 等可能试验（拉普拉斯试验）· 拉普拉斯公式 | zh-rest-d's gy8 block (mathe7) says 古典概型 — see question below |
| Glücksrad · Feld | 转盘 · 扇区 | zh-rest-d: 幸运转盘 · 格 |
| Urnenmodell · Baumdiagramm · Pfadregeln (Produkt-/Summenregel) | 袋子模型 · 树状图 · 路径的乘法法则 / 加法法则 | |
| Produktregel (Zählen) | 乘法原理 | |
| Funktion · Definitions- / Wertebereich · Senkrechten-Test | 函数 · 定义域 / 值域 · 竖线检验法 | |
| Hochpunkt / Tiefpunkt (grade 8) | 极大值点 / 极小值点 | as the detektiv widget |
| lineare Funktion · Anstieg · y-Achsenabschnitt | 一次函数 · 斜率 · y 轴上的截距 | letters m, n kept (widgets); MERKE notes 中国教材写作 y = kx + b |
| Differenzenquotient · Steigungsdreieck | 差商 · 斜率三角形 | |
| Regressionsgerade · Methode der kleinsten Quadrate | 回归直线 · 最小二乘法 | Excel STEIGUNG/ACHSENABSCHNITT → SLOPE/INTERCEPT |
| lineares Gleichungssystem | 二元一次方程组 | |
| Einsetzungs- / Gleichsetzungs- / Additionsverfahren | 代入消元法 / 等值法 / 加减消元法 | |
| zentrische Streckung · Streckzentrum · Streckfaktor | 位似 · 位似中心 · 位似比 | negative k kept (位似中心另一侧); centre letter Z kept (widget draws Z) |
| geraden-/parallelen-/winkeltreu | 把直线变成直线 / 保持平行 / 保角 | |
| Strahlensätze | 平行线分线段成比例定理 | |
| Ähnlichkeit · Hauptähnlichkeitssatz | 相似 · 相似三角形的判定定理（两角分别相等） | |
| Hilfsfigur · Vorwärts- / Rückwärtsarbeiten | 辅助图形 · 顺推 / 逆推 | |
| Försterdreieck · Schattenmethode · Daumensprung | 林务员三角板 · 影子法 · 拇指跳 | |
| Storchschnabel (Pantograph) | 缩放仪 | |
| heuristische Strategien · Lösungsplan | 解题策略 · 解题计划 | Pólya 《怎样解题》 |
| strukturgleich · Monte-Carlo-Methode · Pseudozufall | 结构相同 · 蒙特卡洛方法 · 伪随机 | |
| Sammelalbum · Bild · Tüte | 集卡册 · 卡片 · 包 | |
| Fasane und Hasen (Sunzi) | 雉兔同笼（《孙子算经》） | original wording quoted |

Notation: division in terms and in the arithmetic of the pages is ÷ / `\div` (not the colon); the widgets' colon by the zh0 rules of gy8.js. Solution sets: 解集为 $\{3\}$, empty set $\varnothing$. Coin letters Z (正面) / F (反面) as in mathegy11lk. `&lt;`/`&gt;` inside formulas written `\lt`/`\gt` (notation.py treats the entity's semicolon as a set separator, see the report).

### Oberschule 8 (zh-17, mathe8-zh)

Words of the 人教版 初中 books where they exist; new module js/buch-zh/os8.js; gy6.js and gy7.js came with the keys of the
branches that wrote them (zh-rest-a, zh-rest-d), the mathe8 keys are zh-17 blocks in them.

| German | Chinese | note |
|---|---|---|
| Oberschule · Realschulbildungsgang (start page, footers) | Oberschule（中间学校）· 实科方向 | as zh-rest-d's mathe7-zh |
| Wahlpflichtbereich | 限定选修领域 | |
| Tarif · Grundgebühr / Grundpreis · Arbeitspreis | 套餐 · 基本费 · 电量电价 (Strom), 单价 (general) | |
| Abschlag · Nachzahlung · Guthaben | 预付款 · 补缴 · 退款 | |
| Kaltmiete · Nebenkosten · Warmmiete | 基本租金 · 附加费 · 总租金 | |
| Mehrwertsteuer · brutto / netto | 增值税 · 含税价 / 不含税价 | |
| Rabatt · Skonto · Ratenkauf · Anzahlung | 折扣 · 现金折扣 · 分期付款 · 首付款 | |
| Zinsen · Zinseszins | 利息 · 复利 (单利 for simple interest) | |
| Verschnitt · aufrunden | 损耗 · 向上取整 | |
| Laminat | 复合地板 | as the raumos8 rule |
| Passante · Tangente · Sekante · Sehne | 与圆相离的直线（相离）· 切线 · 割线 · 弦 | 'Passante' as zh-rest-d's gy7.js |
| Satz des Thales · Thaleskreis · Umkehrung | 泰勒斯定理 · 泰勒斯圆 · 逆定理 | as zh-rest-d's mathegy7-zh |
| Kreiszahl · Umfang · Kreisring | 圆周率 · 周长 · 圆环 | letters u, A kept with a note (中国教材写作 C, S) |
| Kreiszylinder · Hohlzylinder · Mantel(fläche) · Oberfläche | 圆柱 · 空心圆柱 · 侧面（积）· 表面积 | A_G, A_M, O kept |
| Kongruenzsätze sss / sws / wsw / SsW / www | SSS / SAS / ASA / SSA（大边对角）/ AAA | as zh-rest-a's mathegy6-zh |
| Maßstab | 比例尺 | ratios keep the colon (1 : 25 000), divisions are ÷ |
| Zählprinzip · Fakultät · Anordnung | 分步乘法计数原理 · 阶乘 · 排列 | |
| Galtonbrett | 高尔顿板 | paths written 左左右 …, coin sequences 正正反 … (no letters) |
| Kettenblatt · Ritzel · Übersetzung(sverhältnis) · Trittfrequenz | 牙盘 · 飞轮 · 传动比 · 踏频 | Kurbelumdrehung 曲柄转一圈 |
| Zoll | 英寸 | |
| Laufmaschine (Drais) · Hochrad | 滑行车 · 高轮自行车 | |

Notation as mathegy8-zh. js/buch-zh/finanz.js turns "21,90 €" into "21.90 €" before the os8 rules: rules on euro amounts
in plain text accept both (`21[,.]90`).

#### Open questions for the native speaker (zh-rest-c)

1. Gymnasium: 文理中学 (grade 8 book) vs 文理高中 (LK book) — one word for all books?
2. Laplace-Versuch: 等可能试验 (mine, gy8 zh-12, first pushed) vs 古典概型 (zh-rest-d); Feld 扇区 vs 格 — which for the gluecksrad8 keys?
3. 介值定理 vs 零点存在定理 (gy11lk); 定点向量 for Stützvektor; 曲率无突变 for krümmungsruckfrei; 极点 for Polstelle.
4. 斜率 for Anstieg already in grade 8 (人教 初中 only says k); keeping m, n instead of k, b.
5. The German letter Z for the centre of zentrische Streckung kept (Chinese books use O).
6. Widget label 式子 (shared key of exponential.js) vs 代数式 in the grade-8 page text.
7. Oberschule: 中间学校 as the explanation (zh-rest-d) — or 中学 / 实科中学?
8. Passante: 与圆相离的直线 in the text, 相离 on the widget button — is a short noun wanted?
9. Laminat 复合地板 or 强化地板; Kaltmiete / Warmmiete 基本租金 / 总租金 — the usual words in a Chinese flat advert?
