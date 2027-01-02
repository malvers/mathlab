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

## zh-rest-a (02.01.2027): mathegy11, mathegy10, mathegy6, mathe10

Books zh-9 mathegy11-zh, zh-20 mathegy10-zh, zh-10 mathegy6-zh, zh-19 mathe10-zh. New dictionary modules: js/buch-zh/folgen.js,
komplex.js (zh-20), os10.js (zh-19); gy6.js is the file of claude/zh-rest-d (zh0 + zh-16) with a zh-10 block added, gy8.js the file
of claude/zh-rest-c (zh-12) unchanged. School words as above: Gymnasium / Abitur / Oberschule / Realschulabschluss stay German and are
explained once on the start page (Oberschule = 中间学校, Realschulbildungsgang = 实科方向, Wahlpflichtbereich = 限定选修领域 as mathe8-zh).

Grade 11 (mathegy11-zh):

| German | Chinese | note |
|---|---|---|
| Differenzenquotient · Differentialquotient | 差商（平均变化率）· 微分商（导数） | 人教A版 says 平均变化率 / 导数; 微分商 only as the German name |
| Ableitung · Ableitungsfunktion · Tangente · Normale | 导数 · 导函数 · 切线 · 法线 | |
| Vierfeldertafel · bedingte Wahrscheinlichkeit | 四格表 · 条件概率 | |
| Stützvektor · Spannvektor | 定点向量 · 方向向量 | 人教 has no word for Stützvektor |

Grade 10 (mathegy10-zh, mathe10-zh):

| German | Chinese | note |
|---|---|---|
| explizite / rekursive Darstellung | 通项式 / 递推式 | |
| Umkehrfunktion · umkehrbar · Horizontalentest | 反函数 · 可逆 · 水平线检验 | |
| dekadischer / natürlicher Logarithmus | 常用对数 lg / 自然对数 ln | |
| Logarithmengesetze · Basiswechsel | 对数运算法则 · 换底公式 | |
| Rechenschieber · Verdopplungszeit · Halbwertszeit · 72er-Regel | 计算尺 · 倍增时间 · 半衰期 · 72 法则 | |
| C14-Methode · Richterskala | 放射性碳定年法 · 里氏震级 | |
| Verkettung · innere / äußere Funktion | 复合 · 内层 / 外层函数 | |
| Tangensfunktion · Polstelle · Steigungswinkel | 正切函数 · 极点 · 倾斜角 | |
| Steckbrief (einer Funktion) | 函数档案 | open question |
| Potenz-, gebrochen-rationale, Wurzelfunktion | 幂函数 · 分式函数 · 平方根函数 | |
| Folge · Glied · beschränkt · Grenzwert · konvergent / divergent · Nullfolge · ε-Schlauch | 数列 · 项 · 有界 · 极限 · 收敛 / 发散 · 零数列 · ε 带 | |
| Zinseszins · einfache Zinsen · Zinsfaktor | 复利 · 单利 · 增长因子 | Zinsfaktor: open question (复利因子 in zh-2) |
| Ratentilgung · Annuitätentilgung · Annuität · Restschuld · Tilgungsplan | 等额本金还款 · 等额本息还款 · 年金 · 剩余本金 · 还款计划表 | as zh-2 |
| Dispokredit · Ratenkauf · Ratenkredit · effektiver Jahreszins | 透支 · 分期付款 · 分期贷款 · 实际年利率 | |
| Brutto · Netto · Lohnsteuer · Sozialabgaben · Arbeitgeberanteil | 税前工资 · 税后工资 · 工资税 · 社会保险费 · 雇主承担部分 | lohnos10 |
| Renten- / Kranken- / Pflege- / Arbeitslosenversicherung | 养老 / 医疗 / 护理 / 失业保险 | |
| Kaufkraft · Schuldenfalle · Schuldnerberatung | 购买力 · 债务陷阱 · 债务咨询机构 | |
| Gaußsche Zahlenebene · Betrag · Argument · imaginäre Einheit · konjugiert | 复平面（高斯平面）· 模 · 辐角 · 虚数单位 · 共轭复数 | |
| Satz von Vieta · Mandelbrot-Menge | 韦达定理 · 曼德博集合 | |
| Bogenmaß · Gradmaß · Einheitskreis · Amplitude · Periode | 弧度制 · 角度制 · 单位圆 · 振幅 · 周期 | |
| Hoch- / Tiefpunkt (Sinus) · Nullstelle | 最高点 / 最低点 · 零点 | |
| Zufallsgröße · Wahrscheinlichkeitsverteilung · Erwartungswert | 随机变量 · 概率分布 · 期望 | 数学期望 once |
| Pfadregel · Summenregel · Gegenereignis · Pasch | 路径乘法法则 · 路径加法法则 · 对立事件 · 对子 | |
| Gewinnchance · Gewinnerwartung · faires Spiel · Einsatz · Auszahlung | 获胜机会 · 收益期望 · 公平游戏 · 赌注 · 奖金（得到的钱） | |
| Gesetz der großen Zahlen · Reihen- / Parallelschaltung | 大数定律 · 串联 / 并联 | |
| Ankathete · Gegenkathete · Hypotenuse · Kathete | 邻边 · 对边 · 斜边 · 直角边 | |
| Haus der Vierecke · Drachenviereck · Raute | 四边形之家 · 筝形 · 菱形 | |
| Basiswinkel · Schenkel (Trapez, Dreieck) · Spitze | 底角 · 腰 · 顶角 | |
| Satteldach · Giebel · First · Traufe · Dachsparren | 双坡屋顶 · 山墙 · 屋脊 · 屋檐 · 椽子 | |
| Steigung p % · Neigungswinkel | 坡度 · 倾斜角 | |
| Sinussatz · Kosinussatz · WSW / SWW / SsW / SSS / SWS | 正弦定理 · 余弦定理 · ASA / AAS / SSA / SSS / SAS | |
| Dreiecksungleichung | 三角形三边关系 | |
| Bestimmungsdreieck · Mittelpunktswinkel · Umkreisradius | （中心处的）三角形 · 中心角 · 外接圆半径 | |
| Heronsche Formel · halber Umfang | 海伦公式 · 半周长 | |
| Normalparabel · strecken / stauchen / spiegeln | 标准抛物线 · 伸长 / 压缩 / 翻折 | |
| achsensymmetrisch zur y-Achse · punktsymmetrisch zum Ursprung | 关于 y 轴对称 · 关于原点对称 | |
| umgekehrt proportional · Asymptote · Hyperbel | 成反比例 · 渐近线 · 双曲线 | |
| Kegelstumpf · Pyramidenstumpf · Stumpf | 圆台 · 棱台 · 台体 | 棱台 as zh-12 |
| Mantellinie · Mantel M · Seitenhöhe · Spitzkörper · Säulen | 母线 · 侧面积 M · 斜高 · 锥体 · 柱体 | |
| Körper | 几何体 | as the geometrie dictionary |
| Försterdreieck · Schattenmethode · Messrad · Peilstab · Daumensprung | 林务员三角板 · 影子法 · 测距轮 · 测杆 · 拇指跳跃法 | first two as zh-12 |
| Standlinie · Nivellieren · Messlatte · Scheingenauigkeit | 基线 · 水准测量 · 水准尺 · 虚假的精确 | |
| Strahlensatz | 平行线分线段成比例定理 | |
| Fermi-Aufgabe | 费米问题 | |
| ":" between numbers in TeX (mathe10) | \div | 初中 notation, as mathegy6; mathegy10-zh keeps ":" |
| $a &lt; b$ in TeX | \lt | notation.py check turns "&lt;" into "&lt," (it takes the ";" for a German list separator) |

Grade 6 (mathegy6-zh):

| German | Chinese | note |
|---|---|---|
| gebrochene Zahlen (ℚ⁺) | 非负分数 | as zh-16; open question |
| Zähler · Nenner · Hauptnenner · gleichnamig machen · Kehrwert | 分子 · 分母 · 公分母 · 通分 · 倒数 | |
| endliche / periodische Dezimalbrüche | 有限小数 / 循环小数 | bar notation kept, 人教 writes dots |
| Menge · Element · Teilmenge · Mengenbild | 集合 · 元素 · 子集 · 集合图 | |
| Rechengesetze · Vorrangregeln | 交换律 / 结合律 / 乘法分配律 · 运算顺序 | |
| Variable (Platzhalter) · Umkehraufgabe · Probe | 未知数 · 逆运算 · 检验 | |
| Zuordnung · eindeutig / eineindeutig · Pfeildiagramm | 对应 · 唯一对应 / 一一对应 · 箭头图 | |
| proportional / antiproportional · quotientengleich / produktgleich · Proportionalitätsfaktor | 成正比例 / 成反比例 · 商一定 / 积一定 · 比例系数 | |
| Dreisatz | 归一法 | |
| Innenwinkelsatz · Kongruenzsätze · Basiswinkelsatz | 三角形内角和定理 · 全等判定 · 底角定理 | |
| Mittelsenkrechte · Winkelhalbierende · Seitenhalbierende · Höhe | 垂直平分线 · 角平分线 · 中线 · 高 | |
| Umkreis · Inkreis · Höhenschnittpunkt · Schwerpunkt · Eulersche Gerade | 外接圆 · 内切圆 · 垂心 · 重心 · 欧拉线 | |
| Satz von Pick · Prisma · Schrägbild · Netz | 皮克定理 · 直棱柱 · 直观图（斜二测画法）· 展开图 | |
| Kreisdiagramm · Anteil | 扇形统计图 · 所占的比 | |
| Primzahl · zusammengesetzte Zahl · Primfaktorzerlegung · Faktorbaum | 质数 · 合数 · 分解质因数 · 因数树 | |
| ggT · kgV · euklidischer Algorithmus · Quersumme | 最大公因数 · 最小公倍数 · 辗转相除法 · 各位数字之和 | |
| Primzahlzwillinge · vollkommene / befreundete Zahlen · Mersenne-Zahlen | 孪生质数 · 完全数 · 亲和数 · 梅森数 | |

### Open questions for a native speaker (zh-rest-a)

33. 微分商 for Differentialquotient (only as the German name next to 导数) – fine, or drop it?
34. Steckbrief = 函数档案; maßgeschneiderte Funktion = 量身定做的函数 – natural?
35. Zinsfaktor = 增长因子 (mathegy10) vs. 复利因子 (zh-2) – one word?
36. Repeating decimals with a bar ($0.\overline{3}$) instead of the dot of 人教版 – acceptable in a German-based book?
37. 非负分数 for the German "gebrochene Zahlen" (ℚ⁺ without the integers' point of view) – or 分数 / 正有理数?
38. German Trapez = "at least one pair of parallel sides" (parallelograms are trapezia), Chinese 梯形 = exactly one pair;
    the text says so once (mathegy6 lb3-3, mathe10 lb1-1 keeps the German definition) – enough?
39. Realschulabschluss = 中等毕业证书, Hauptschulabschluss = 普通中学毕业证书 – clear?
40. Ibn Challikan = 伊本·赫里康, Wafayat al-ayan = 《名人列传》 – the usual Chinese names?
41. ":" (German division) → ÷ in mathegy6 and mathe10, kept ":" in mathegy10 and mathegy11 – draw the line at grade 9/10?
42. 林务员三角板 / 拇指跳跃法 / 测杆 for Försterdreieck / Daumensprung / Peilstab – or other words?
## zh-rest-b (02.01.2027): mathegy12-zh, mathegy9-zh, mathegy5-zh, mathe9-zh (mathe5-zh was handed over to translator d)

### Gymnasium 12 Grundkurs (mathegy12-zh, block zh-8)

| German | Chinese | note |
|---|---|---|
| Gymnasium · Grundkurs · Leistungskurs | Gymnasium（通向 Abitur 的文理中学）· Grundkurs（基础课程）· Leistungskurs（高水平课程） | explained once on the start page and in kapitel.js |
| Stammfunktion · unbestimmtes Integral · Integrationskonstante | 原函数 · 不定积分 · 积分常数 | as mathe13lk-zh |
| Grundintegrale · Potenzregel (integral) · Faktor- / Summenregel | 基本积分公式 · 幂的积分法则 · 常数倍法则 / 和的法则 | |
| lineare Verkettung · innere / äußere Funktion | 线性复合函数 · 内层函数 / 外层函数 | |
| Bestand · rekonstruierter Bestand · Änderungsrate | 总量 · 重建的总量 · 变化率 | |
| Ober- / Untersumme $O_n$, $U_n$ · orientierter Flächeninhalt | 上和 / 下和（letters stay）· 有向面积 | |
| Integrationsgrenze · Integrand · Integralfunktion $I_a$ | 积分限（积分下限 / 上限）· 被积函数 · 积分函数 | |
| Hauptsatz der Differential- und Integralrechnung | 微积分基本定理 | |
| Rechteck- / Trapezverfahren · Mittelpunktsregel · Stützstellen | 矩形法 / 梯形法 · 中点法则 · 节点 | $L_n$, $R_n$, $M_n$, $T_n$ keep their letters |
| Keplersche Fassregel | 开普勒酒桶公式 | (= Simpson's rule for one strip) |
| Grundgesamtheit · Stichprobe · Stichprobenmittel · Stichprobenvarianz · Hochrechnung | 总体 · 样本 · 样本均值 · 样本方差 · 推算 | |
| Nullhypothese · Testgröße · Ablehnungsbereich · Signifikanzniveau · kritischer Wert | 原假设 · 检验统计量 · 拒绝域 · 显著性水平 · 临界值 | |
| Fehler 1. / 2. Art · rechts- / links- / zweiseitig | 第一类 / 第二类错误 · 右侧 / 左侧 / 双侧检验 | |
| Normalenform · Koordinatenform · Achsenabschnittsform | 点法式 · 坐标方程 · 截距式 | 点法式 is new (no earlier zh term); question below |
| Vektorprodukt · Skalarprodukt ($\circ$) | 向量积 · 数量积（$\cdot$） | ∘ written · in the zh text, the aside "Schreibweise" explains the German ∘ once |
| Schnittwinkel · Steigungswinkel · Innenwinkel (an einer Kante) | 夹角 · 倾斜角 · 内角 | line–plane angle = 直线与平面所成的角 |
| Lotgerade · Lotfußpunkt · Abstandsformel · Hessesche Normalform | 垂线 · 垂足 · 距离公式 · 黑塞法线式 | |
| Abstandsfunktion · extremale Entfernung · Spiegelpunkt · Spiegelebene | 距离函数 · 极值距离 · 对称点 · 对称平面 | "spiegeln an E" = 作关于 E 的对称点 |
| Funktionenschar · Geradenschar · Büschel · Parallelenschar · Ortskurve · Hüllkurve | 函数族 · 直线族 · 直线束 · 平行直线族 · 轨迹 · 包络线 | |
| Klausur 12/I (lab name) | 12/I 考试 | Klausur once glossed as 阶段考试 on the start page |
| Seked · Königselle · Handbreit | seked · 皇家肘尺 · 掌宽 | |

Open questions for a native speaker (zh-8):

43. 点法式 for the German Normalenform $(\vec x - \vec p) \cdot \vec n = 0$ (人教A版 has no name for it; university books say 点法式方程) – fine?
44. 开普勒酒桶公式 for the Keplersche Fassregel – or 开普勒桶形公式 / 辛普森公式?
45. 积分函数 for the Integralfunktion $I_a(x) = \int_a^x f(t)\,\mathrm{d}t$ (kept from the earlier books) – Chinese books say 变上限积分（积分上限函数）.

### Gymnasium 9 (mathegy9-zh, block zh-13)

| German | Chinese | note |
|---|---|---|
| Potenz · Wurzel · Potenzgesetze · Permanenzprinzip | 乘方 / 幂 · 开方 / 根式 · 幂的运算法则 · 运算律保持不变的原则 | |
| Quadratwurzel · $n$-te Wurzel · irrationale / reelle Zahl | 算术平方根 · $n$ 次算术根 · 无理数 / 实数 | |
| Wurzelgleichung · Scheinlösung | 根式方程 · 增根 | |
| Potenzfunktion · Hyperbel · Polstelle (mit / ohne Vorzeichenwechsel) | 幂函数 · 双曲线 · 极点（变号 / 不变号） | |
| Scheitelpunktform $a(x - h)^2 + k$ · Normalform $x^2 + px + q$ · allgemeine Form | 顶点式 · 一般式（二次项系数为 1）· 一般式（一般情形） | the parameters d, e become h, k in the quadratic chapters (data-ph too) |
| quadratische Ergänzung · binomische Formeln · Lösungsformel · Diskriminante $D$ | 配方法 · 完全平方公式（乘法公式）· 求根公式 · 判别式 $D$ | $D = (p/2)^2 - q$ glossed once as 即 Δ/4 |
| Satz von Vieta · Satz vom Nullprodukt | 根与系数的关系（韦达定理）· 积为零的性质 | |
| Zielgröße · Nebenbedingung (Extremwertaufgabe) | 目标量 · 约束条件 | |
| Kreisbogen · Kreisausschnitt · Kreisring | 弧长 · 扇形 · 圆环 | |
| Mantel $M$ · Oberfläche $O$ (Zylinder, Kegel, Pyramide) | 侧面积 $M$ · 表面积 $O$ | letters stay |
| Satz von Cavalieri (lab name) | 祖暅原理 | as the earlier zh books |
| Höhensatz · Kathetensatz · Hypotenusenabschnitte $p$, $q$ | 射影定理（高）· 射影定理（直角边）· 直角边在斜边上的射影 $p$, $q$ | |
| Satz des Thales · Umkehrung · indirekter Beweis · pythagoreisches Tripel | 泰勒斯定理 · 逆定理 · 反证法 · 勾股数 | |
| Gegenkathete · Ankathete · Hypotenuse · „GAG HHA“ | 对边 · 邻边 · 斜边 · 正弦对比斜，余弦邻比斜，正切对比邻 | the German mnemonic is replaced |
| Höhenwinkel · Tiefenwinkel · Steigung in % | 仰角 · 俯角 · 坡度（百分比） | |
| Pyramide · quadratische Pyramide · Seitenhöhe $h_s$ · Seitenkante $s$ · Kreiskegel · Mantellinie $s$ | 棱锥 · 正四棱锥 · 斜高 $h_s$ · 侧棱 $s$ · 圆锥 · 母线 $s$ | |
| Modalwert · Median · arithmetisches Mittel · Ausreißer | 众数 · 中位数 · 算术平均数 · 离群值 | as the daten module |
| Nominal- / Ordinal- / metrische Skala | 定类尺度 · 定序尺度 · 定量尺度 | new; question below |
| Spannweite · Varianz · Standardabweichung | 极差 · 方差 · 标准差 | |
| Klasse · Klassenbreite · absolute / relative Häufigkeit · Histogramm | 组 · 组距 · 频数 / 频率 · （频数分布）直方图 | |
| Prozentpunkte · Bezugsgröße · abgeschnittene Achse | 百分点 · 参照量 · 截断的坐标轴 | |
| Tabellenkalkulation · MITTELWERT, STABW.N, STABW.S | 电子表格 · AVERAGE, STDEV.P, STDEV.S | the Chinese Excel uses the English function names |
| goldener Schnitt · goldene Zahl $\Phi$ · goldenes Rechteck / Dreieck · goldene Spirale | 黄金分割 · 黄金数 $\Phi$ · 黄金矩形 / 三角形 · 黄金螺线 | aside notes that Chinese books call 0.618 黄金比 |
| äußere Teilung · „äußeres und mittleres Verhältnis“ (Euklid) · Pentagramm | 外分 · 中外比 · 五角星 | |

Open questions for a native speaker (zh-13):

46. 定类 / 定序 / 定量尺度 for Nominal- / Ordinal- / metrische Skala – do Chinese Grade 9 pupils know these, or is 分类数据 / 顺序数据 / 数值数据 better?
47. 射影定理（高）/（直角边）for Höhensatz and Kathetensatz – fine, or name them by formula only?
48. 幂的运算法则 / 运算律保持不变的原则 for Potenzgesetze / Permanenzprinzip – the second has no school term in China.

### Gymnasium 5 (mathegy5-zh, block zh-21; new module js/buch-zh/gy5.js)

| German | Chinese | note |
|---|---|---|
| Stellenwerttafel · Stelle · Ziffer · Dreiergruppe | 数位顺序表 · 数位 · 数字 · （德国的）三位一组 | the widget keeps the German three-digit groups (十亿 · 百万 · 千 · 个) with Chinese column names; the text explains the Chinese 个级/万级/亿级 once |
| Zahlwort (wort() of gy5) | 四百七十三万八千二百一十六 · 三点零四七 | zh0 rule, 人教版 reading (零, 一十 → 十 at the start) |
| runden · aufrunden / abrunden · auf Zehner | 求近似数 · 五入 / 四舍 · 精确到十位 | 四舍五入法; "aufrunden" in Sachaufgaben = 进一法 |
| Vorgänger / Nachfolger | 前一个数 / 后一个数 | |
| Summe · Differenz · Produkt · Quotient; Summand, Minuend, Subtrahend, Faktor, Dividend, Divisor | 和 · 差 · 积 · 商；加数、被减数、减数、因数、被除数、除数 | |
| Vertauschungs- / Verbindungs- / Verteilungsgesetz | 交换律 / 结合律 / 分配律 | |
| Überschlag · Probe · Rest | 估算 · 验算 · 余数（“6 余 3”） | |
| Potenz · Basis · Exponent · Vorrangregeln · Punkt vor Strich | 乘方 · 底数 · 指数 · 运算顺序 · 先乘除后加减 | "zwei hoch fünf" = 2 的 5 次方 |
| ":" (Division) · "·" zwischen Zahlen | \div in TeX, ÷ and × in plain text and in the widgets | ratios stay ":"; \cdot stays between letters |
| Teiler · Vielfaches · Teilermenge · Quersumme · Teilbarkeitsregeln | 因数 · 倍数 · 因数集合 · 各位数字之和 · 整除的特征 | $3 \mid 12$ kept, explained as the German notation |
| Primzahl · Primfaktorzerlegung · Primzahlzwillinge · kgV | 质数 · 分解质因数 · 孪生质数 · 最小公倍数 | |
| Zähler · Nenner · Stammbruch · kürzen · erweitern · echter / unechter Bruch · gemischte Zahl | 分子 · 分母 · 分数单位 · 约分 · 扩分（分子分母同乘） · 真分数 / 假分数 · 带分数 | 扩分 is not a 人教版 word; question below |
| Zehnerbruch · Dezimalzahl · Komma · Zehntel | 分母是 10、100、1000 的分数 · 小数 · 小数点 · 十分之一 / 十分位 | 3.47 读作三点四七 |
| arithmetisches Mittel (Klasse 5) · Ausgleichen | 平均数 · 移多补少 | |
| Koordinatensystem · Ursprung · x-/y-Koordinate · Gitterpunkt | 坐标系 · 原点 · 横坐标 / 纵坐标 · 格点 | points (2, 7) |
| Strecke · Strahl · Gerade · parallel · senkrecht | 线段 · 射线 · 直线 · 平行 · 垂直 | |
| Scheitel · Schenkel · spitz / recht / stumpf / gestreckt / überstumpf / Vollwinkel · Nullwinkel | 顶点 · 边 · 锐角 / 直角 / 钝角 / 平角 / 优角 / 周角 · 零角 | 优角 is not 人教版 primary school |
| Scheitel- / Neben- / Stufen- / Wechselwinkel | 对顶角 / 邻补角 / 同位角 / 内错角 | as 人教版 七年级 |
| Geodreieck | 三角尺（德国带量角刻度的 Geodreieck）/ 量角器 | explained once |
| achsensymmetrisch · punktsymmetrisch · Symmetrieachse · Symmetriezentrum | 轴对称图形 · 中心对称图形 · 对称轴 · 对称中心 | |
| Verschiebung · Drehung · Spiegelung · Bildfigur · A′ | 平移 · 旋转 · 轴对称（翻折） · 像 · A 撇 | |
| Rechteck · Umfang u · Flächeninhalt A · Ar · Hektar | 长方形（widget key "Rechteck" = 矩形, as the other branches） · 周长 u · 面积 A · 公亩 · 公顷 | letters stay German, Chinese S / C named once |
| Quader · Würfel · Ecke · Kante · Fläche · Schrägbild · Körpernetz · Ansichten | 长方体 · 正方体 · 顶点 · 棱 · 面 · 直观图 · 展开图 · 俯视图 / 主视图 / 左视图 | |
| Volumen V · Oberflächeninhalt O · Hohlmaße | 体积 V · 表面积 O · 容积单位（升、毫升） | |
| Größe · Maßzahl · Einheit · Umrechnungszahl · gemischte Angabe | 量 · 数值 · 单位 · 进率 · 复名数 | widget key "Größe" = 量 (not 大小 as d-os6) |
| Fermi-Aufgabe · Fahrplan | 费米问题 · 时刻表 | |
| Additionssystem · Stellenwertsystem · Zweier- / Fünfer- / Zwanzigersystem | 累加记数制 · 位值制 · 二进制 / 五进制 / 二十进制 | |
| Linienbrett · Rechenpfennig · bündeln | 线算板 · 算币 · 进位 | |

Open questions for a native speaker (zh-21):

49. 扩分 for "erweitern" (Chinese primary books only say 分子和分母同时乘相同的数) – acceptable as a short name?
50. The place-value widget keeps the German three-digit groups (十亿 · 百万 · 千 · 个) – confusing for Chinese pupils who learn 个级/万级/亿级?
51. 优角 for "überstumpfer Winkel" and 零角 for "Nullwinkel" – fine for grade 5?
52. Letters u (Umfang), A (Fläche), O (Oberfläche) kept from the German book, with the Chinese C / S named once – or replace them?

### Oberschule 9 (mathe9-zh, block zh-18; new module js/buch-zh/os9.js; gy7.js copied from zh-rest-d)

| German | Chinese | Note |
|---|---|---|
| Oberschule · Realschulbildungsgang · Hauptschulbildungsgang | Oberschule（中间学校） · 实科方向 · 普通方向 | as zh-rest-c (mathe8-zh); explained once on the start page |
| Satz des Pythagoras · Umkehrung · Hypotenuse · Kathete · pythagoreisches Zahlentripel | 勾股定理 · 勾股定理的逆定理 · 斜边 · 直角边 · 勾股数 | |
| Stützdreieck | 辅助直角三角形 | |
| Gegenkathete · Ankathete · Umkehrtaste (SHIFT sin) | 对边 · 邻边 · 反函数键 | |
| Steigung in Prozent · Steigungswinkel · Höhenwinkel · Tiefenwinkel · Hilfslinie | 坡度（百分比） · 坡角 · 仰角 · 俯角 · 辅助线 | |
| Körperhöhe · Seitenhöhe $h_s$ · Seitenkante $s$ · Grundkante · Mantel $M$ | 高 · 斜高 · 侧棱 · 底面边长 / 底棱 · 侧面（积） $M$ | |
| Netz · Schrägbild · Zweitafelbild · Grundriss / Aufriss | 展开图 · 直观图 · 两视图 · 俯视图 / 主视图 | as geometrie.js |
| Kreiskegel · Mantellinie · Kreisausschnitt · Mittelpunktswinkel · Kubikwurzel · Halbkugel | 圆锥 · 母线 · 扇形 · 圆心角 · 立方根 · 半球 | |
| zerlegen · ergänzen (zusammengesetzte Körper) · Kegelstumpf | 分割 · 补形 · 圆台 | |
| Normalparabel · Scheitelpunkt · Scheitelpunktform · Normalform · quadratische Ergänzung | 标准抛物线 · 顶点 · 顶点式 · 一般式 · 配方 | |
| $y = (x + d)^2 + e$, $S(-d, e)$ | text: $y = (x - h)^2 + k$, $S(h, k)$ | the widget sliders keep d and e, labelled "$d = -h$", "$e = k$" |
| gestreckt / gestaucht · Wertebereich · Monotonie (fallend / steigend) · Nullstelle | 伸长 / 压缩 · 值域 · y 随 x 的增大而减小 / 增大 · 零点 | |
| Lösungsformel (p-q-Formel) · Diskriminante $D = (p/2)^2 - q$ · Fallunterscheidung · Vieta | 求根公式 · 判别式 $D$（= Δ/4, explained once） · 分类讨论 · 韦达定理 | the p-q form is kept |
| "$\mid :3$" (Äquivalenzumformung) | 两边同除以 3 | written as words |
| Lösungsmenge $L$ | 解集 $L$ | |
| goldener Schnitt · goldene Zahl Φ · goldenes Rechteck · Pentagramm | 黄金分割 · 黄金数 Φ · 黄金矩形 · 五角星 | as mathegy9-zh |
| absolute / relative Häufigkeit · Säulen- / Linien- / Kreisdiagramm | 频数 / 频率 · 条形 / 折线 / 扇形统计图 | |
| Mittelwert · Zentralwert · Modalwert · Spannweite · Ausreißer | 平均数 · 中位数 · 众数 · 极差 · 离群值 | 离群值 as the widgets (mittelwerte, spannweiteos9) |
| Noten 1–6 | 成绩（德国的分数等级，1 最好，6 最差） | explained once in lb4 |

Open questions for a native speaker (zh-18):

53. Vertex form: the text uses $y = (x - h)^2 + k$ while the parabola widget still shows the German sliders d and e (with "$d = -h$") – clear enough?
54. 坡度 for "Steigung in Prozent" (Chinese 坡度 is usually a ratio i = h : l) – or 坡度百分比?
55. D = (p/2)² − q called 判别式 like Δ = b² − 4ac – acceptable, or name it differently?
56. 极差 for "Spannweite" (人教版 七年级 / 八年级) – fine for an Oberschule grade 9 pupil?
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

57. Gymnasium: 文理中学 (grade 8 book) vs 文理高中 (LK book) — one word for all books?
58. Laplace-Versuch: 等可能试验 (mine, gy8 zh-12, first pushed) vs 古典概型 (zh-rest-d); Feld 扇区 vs 格 — which for the gluecksrad8 keys?
59. 介值定理 vs 零点存在定理 (gy11lk); 定点向量 for Stützvektor; 曲率无突变 for krümmungsruckfrei; 极点 for Polstelle.
60. 斜率 for Anstieg already in grade 8 (人教 初中 only says k); keeping m, n instead of k, b.
61. The German letter Z for the centre of zentrische Streckung kept (Chinese books use O).
62. Widget label 式子 (shared key of exponential.js) vs 代数式 in the grade-8 page text.
63. Oberschule: 中间学校 as the explanation (zh-rest-d) — or 中学 / 实科中学?
64. Passante: 与圆相离的直线 in the text, 相离 on the widget button — is a short noun wanted?
65. Laminat 复合地板 or 强化地板; Kaltmiete / Warmmiete 基本租金 / 总租金 — the usual words in a Chinese flat advert?
## zh-rest-d (02.01.2027): mathegy12lk, mathegy7, mathe7, mathe6

Books zh-23 mathegy12lk-zh (12 chapters), zh-11 mathegy7-zh (11), zh-16 mathe7-zh (9), zh-15 mathe6-zh (10). New modules
js/buch-zh/gy7.js, gy6.js, gy8.js, os6.js, os7.js (gy5.js builds on the zh-21 module; the gy6 block of OS 6 and the gy8 rueckwaerts8
entries are the zh-10 / zh-12 entries letter for letter).

- Analysis LK 12: Stammfunktion 原函数, Integralfunktion 积分上限函数, Simpsonregel 辛普森公式, Keplersche Fassregel 开普勒酒桶公式,
  Abbruchregel 终止准则, Integrationsgrenze 积分限, unbegrenzte Fläche 无界区域的面积, Stützstelle 分点, Mittelpunktsregel 中点法,
  Stetigkeitskorrektur 连续性修正, Satz von de Moivre-Laplace 棣莫弗–拉普拉斯定理 (en dash).
- Vectors LK 12: windschief 异面, Lotgerade / Lotfußpunkt 垂线 / 垂足, Hilfsebene 辅助平面, Sehwinkel 视角, Büschel 直线束,
  Parallelenschar 平行直线族, Ortskurve 轨迹, Skalarprodukt written · (the German ∘ note kept with \mathbin{\circ}).
- Geometry GY 7: Passante 相离的直线, Sekante 割线, Tangente 切线, Sehne 弦, Berührungspunkt 切点, Umkreis / Inkreis 外接圆 / 内切圆
  (U, I, ϱ kept), Mittelsenkrechte 垂直平分线, Winkelhalbierende 角平分线, Thaleskreis 泰勒斯圆, Peripherie- / Zentriwinkel 圆周角 / 圆心角,
  Sehnenviereck 圆内接四边形, Voraussetzung / Behauptung 题设 / 结论, Umkehrung 逆命题 / 逆定理, genau dann, wenn 当且仅当,
  Allaussage / Existenzaussage 全称命题 / 存在性命题, Gegenbeispiel 反例, Nebenwinkel 邻补角, Scheitelwinkel 对顶角, Stufen- /
  Wechselwinkel 同位角 / 内错角, Planfigur 草图, Konstruktionsplan 作图步骤, Konstruktionsbeschreibung 作法, vorwärts / rückwärts arbeiten
  顺推 / 逆推, WSW / SSS / SWS 角边角 ASA / 边边边 SSS / 边角边 SAS, SsW 边边角（大边对角）, Drachenviereck 筝形, Haus der Vierecke 四边形之家.
- Numbers GY 7 / OS 6–7: Betrag 绝对值, Gegenzahl 相反数, gebrochene Zahlen ℚ⁺ 非负分数, Mengendiagramm 集合图（韦恩图）, Vorzeichen /
  Rechenzeichen 性质符号 / 运算符号, Potenz 乘方, Quadratwurzel 平方根（算术平方根）, Punkt vor Strich 先乘除后加减, Vorrangregeln 运算顺序,
  Vertauschungs- / Verbindungs- / Verteilungsgesetz 交换律 / 结合律 / 分配律, Äquivalenzumformung 同解变形, Term 式子, Termwert 式子的值,
  Variable 变量 (GY 7: 未知数（变量）), Verhältnisgleichung 比例式 (the colon a : b = c : d kept), Erweitern / Kürzen 扩分 / 约分,
  gleichnamig machen 通分, Hauptnenner 最小公分母, Kehrwert 倒数, endlich / periodisch 有限小数 / 循环小数, Periode 循环节,
  gemischte Zahl 带分数, Zahlenstrahl 数射线, Zahlengerade 数轴, Quadrant 象限 (第一象限 …).
- Percent and interest: Grundwert / Prozentwert / Prozentsatz 基准量 G / 比较量 W / 百分率 p % (letters kept), Dreisatz 归一法,
  Rabatt 折扣, Skonto 现金折扣, Mehrwertsteuer 增值税, netto / brutto 净价 / 含税价, vermehrter / verminderter Grundwert 增加后的量 /
  减少后的量, um / auf 增加了 / 增加到, Prozentpunkte 百分点, Faktor 因数, Kapital K 本金, Zinssatz 利率, Jahres- / Tageszinsen 年利息 /
  按天计算的利息, Zinsjahr 计息年, Zinseszins 复利, Dispokredit 透支贷款, 72er-Regel 72 法则.
- Solids: Schrägbild 直观图（斜二测画法）, Zweitafelbild 两视图, Aufriss / Grundriss 主视图 / 俯视图, Seitenansicht 侧视图, Rissachse
  投影轴 x₁₂, Ordnungslinie 投影连线, wahre Länge / Größe 实长 / 实形, Netz 展开图, Bauplan 搭建图, Mantel M 侧面积 / 侧面, Oberfläche O
  表面积, h_s 斜高, Prisma / Pyramide / Pyramidenstumpf 棱柱 / 棱锥 / 棱台, Polyeder 多面体, platonische Körper 柏拉图立体（正多面体）,
  Euler e − k + f = 2 with the German letters (顶点数 e, 棱数 k, 面数 f), Dichte ϱ 密度, Parkett 密铺, zerlegungsgleich 剖分等积,
  inhaltsgleich 等积.
- Data and chance: Säulen- / Linien- / Kreisdiagramm 条形 / 折线 / 扇形统计图, Zufallsversuch 随机试验, Ergebnismenge 样本空间 Ω,
  Gegenereignis 对立事件, sicheres / unmögliches Ereignis 必然 / 不可能事件, Laplace-Versuch 古典概型（拉普拉斯试验）, Urliste 原始数据表,
  Strichliste 划记表, absolute / relative Häufigkeit 频数 / 频率, Glücksrad 幸运转盘, Pasch 对子, Reißzwecke 图钉.
- Assignments OS 6: eindeutig 唯一对应, eineindeutig 一一对应, mehrdeutig 一对多 (as the zh-10 widget words), direkt / indirekt
  proportional 成正比例 / 成反比例, quotientengleich / produktgleich 商相等 / 积相等.
- Notation: ÷ for division in grades 5–7 (also in the widgets, only inside TeX or tied to the widget's markup), a ratio and a map
  scale keep the colon; TR / DGS badges → 计算器 / 几何软件; German text inside TeX `\text{…}` translated in these four books
  (\text{大于 } 4, \text{欧元}, V_\text{大}) – this deviates from point 32 above.

### Open questions (zh-rest-d)

66. 条形统计图 (mathegy7, mathe7 text) vs 柱形图 (pruefung-zh achsentrick, daten.js): one word for Säulendiagramm?
67. 非负分数 for the German "gebrochene Zahlen" ℚ⁺ – Chinese books have no own name for this set.
68. 相离的直线 for Passante; the German letters U, I, ϱ (circles), e, k, f (Euler), G, M, O, u (prisms) kept – or Chinese letters?
69. ÷ in the text of grades 5–7 and \div in TeX; the colon kept for ratios – fine?
70. `\text{…}` in TeX translated in these books (see above) while point 32 keeps it German: which rule for all books?
71. Place names: 菲希特尔山, 开姆尼茨, 格尔利茨, 安娜贝格–布赫霍尔茨, 日德兰半岛 – fine?
72. Glücksrad: 幸运转盘 (spiele, stochastik, gy6) vs 转盘 (gy8 zh-12 widget text) – one word? Laplace-Versuch: 古典概型 (chapter text)
    vs 等可能试验 (gluecksrad8 of the zh-12 block).
73. Rechteck: 矩形 (widgets and mathe7 4.1) vs 长方形 (gy5 zh-21 words, OS 6 text in places) – 人教版 uses 长方形 in primary school.
74. Zahl as a coin side: gy5 (zh-21) has the word 'Zahl' = 数, so zufall6 parks it and rules write 反面 (as the Turkish edition does).

### mathe5-zh

- Numbers and written arithmetic (os5, new module): Stellenwerttafel 数位顺序表 with the German three-digit groups (Millionen /
  Tausender / Einer → 百万组 / 千组 / 个组) and the abbreviations of the German table kept (HM, ZM, M, HT, ZT, T, H, Z, E), Vorgänger /
  Nachfolger 前一个数 / 后一个数, Zahlenstrahl 数轴 (b's zh-21 word; 数射线 dropped), runden auf … 精确到……位 (四舍五入, 舍去 / 进一),
  schriftlich 竖式, Übertrag 进位, entbündeln 退位 ("1 个十 → 10 个一"), Ergänzen 往上加, Überschlag / Probe 估算 / 验算, Summand / Summe
  加数 / 和, Minuend / Subtrahend / Differenz 被减数 / 减数 / 差, Faktor / Produkt 因数 / 积, Dividend / Divisor / Quotient 被除数 / 除数 /
  商, Rest 余数 (余 in the widget), Zehnerpotenz 10 的乘方, Basis / Exponent 底数 / 指数, Quadratzahl 平方数, Variable 未知数,
  Teilbarkeitsregel 整除的特征, Quersumme 各位数字之和, Primzahl / Primzahlzwillinge 质数 / 孪生质数.
- Fractions and decimals: Stammbruch 单位分数, echter / unechter Bruch 真分数 / 假分数, Bruchteil 几分之几, Zehnerbruch 十进分数
  (b's stellenwert5 writes "分母是 10、100、1000 的分数"), Dezimalzahl 小数, Komma 小数点, Komma unter Komma 小数点对齐, Zehntel / Hundertstel /
  Tausendstel 十分位 / 百分位 / 千分位 (as places) and 十分之一 … (as parts), Prozent 百分数 / 百分号, Hunderterfeld 百格图, Durchschnitt
  平均数, Notendurchschnitt 平均成绩 (German grades explained once: 1 最好), ct 欧分.
- Geometry: Geodreieck 三角尺 (explained once as 带量角刻度的三角尺, Geodreieck), Scheitelpunkt / Schenkel 顶点 / 边, spitz / recht /
  stumpf / gestreckt / überstumpf / Vollwinkel 锐角 / 直角 / 钝角 / 平角 / 优角 / 周角, Strecke / Strahl / Gerade 线段 / 射线 / 直线,
  Schrägbild 直观图（斜二测画法）, Verzerrungswinkel / Verkürzungsverhältnis 倾斜角 / 缩短比, Kantenmodell / Vollmodell 棱框模型 / 实心模型,
  Würfelnetz 正方体的展开图, Kreuznetz 十字形展开图, Klebelasche 粘贴边, Umfang u 周长, Flächeninhalt A 面积, Oberfläche O 表面积, Umrechnungszahl
  进率, Vorsätze 词头 (千 / 分 / 厘 / 毫), achsensymmetrisch 轴对称图形, Symmetrieachse / Spiegelachse 对称轴, Geradenspiegelung 轴对称变换
  (spiegeln 作轴对称), Original / Bild 原图 / 像, Bildpunkt 对应点, Umlaufsinn 环绕方向, Verschiebung 平移, Verschiebungspfeil 平移箭头,
  deckungsgleich 全等 (能够完全重合), Ornament 装饰图案, Bandornament 带状图案, Motiv 图案.
- Numerals (wb): Strichliste 划记表, Kerbholz 刻痕计数棒, Fünferbündel 五道一组, Keil / Winkelhaken 竖楔 / 角楔, Keilschrift 楔形文字,
  Sechzigersystem 六十进制, Strich / Fessel / Seil / Lotus 竖线 / 脚镣 / 绳圈 / 莲花 (b's gy5 words), Rechenpfennig 算币, Linie / Zwischenraum
  线 / 空格, bündeln on the lines 进位 (b's linien5), Adam Ries 亚当·里斯, Papyrus Rhind 莱因德纸草书, Ahmose 阿赫摩斯, Ishango 伊尚戈骨.
- Code: js/buch-os5.js DP now also gives the decimal point where Buch.dot is set (rundenos5 and schriftlichos5 showed "3,476" in zh).

### Open questions (mathe5-zh)

75. Stellenwerttafel: the book groups by three German places (Tausender, Millionen); Chinese schools read in four-digit 级 (万, 亿).
    Kept the German grouping with 百万组 / 千组 – or add the Chinese 数位顺序表?
76. 十进分数 in the chapter text vs "分母是 10、100、1000 的分数" in b's stellenwert5 – one word?
77. Überstumpfer Winkel 优角: fine for grade 5, or 大于平角的角?
78. German words kept on purpose (OTTO, UHU, Kerbholz idiom, "Das macht nach Adam Ries") with a Chinese gloss – fine?
79. schriftlichos5 shows the operation buttons as "·" and ":" (German signs) – change to × and ÷ in zh?

## zh-rest merge (02.01.2027, the four branches in claude/zh-rest)

One Chinese per German key across all modules after the union (check.mjs): where two branches translated the same widget
key differently, the entry already on main stays, otherwise the last new one (the engine's order). Chosen at the merge:
Anteil = 所占比例 (gy6 and gy7; the branches had 所占的比 / 百分比); the coin side "Zahl" only by gy6's rules (反面), since gy5
has 'Zahl' = 数; Einheitswürfel by gy8's rules (单位正方体 in Gulliver, 小正方体 in gy5's solids widget, as tr).

### Open questions (merge)

80. School name: the books say 文理中学 (Gymnasium) and 中间学校 / 实科方向 (Oberschule); is one wording for all 24 start pages wanted?
81. Widget and chapter text can differ where two translators shared a widget: 扇区 / 格 for the fields of the Glücksrad,
    等可能试验 / 古典概型 for Laplace-Versuch, 平方根曲线 / 平方根函数曲线 – one word each?
82. 所占比例 for "Anteil" in the pie-chart and survey widgets (grades 6–7) – or 所占百分比?
