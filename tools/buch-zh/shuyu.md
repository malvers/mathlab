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

33. 条形统计图 (mathegy7, mathe7 text) vs 柱形图 (pruefung-zh achsentrick, daten.js): one word for Säulendiagramm?
34. 非负分数 for the German "gebrochene Zahlen" ℚ⁺ – Chinese books have no own name for this set.
35. 相离的直线 for Passante; the German letters U, I, ϱ (circles), e, k, f (Euler), G, M, O, u (prisms) kept – or Chinese letters?
36. ÷ in the text of grades 5–7 and \div in TeX; the colon kept for ratios – fine?
37. `\text{…}` in TeX translated in these books (see above) while point 32 keeps it German: which rule for all books?
38. Place names: 菲希特尔山, 开姆尼茨, 格尔利茨, 安娜贝格–布赫霍尔茨, 日德兰半岛 – fine?
39. Glücksrad: 幸运转盘 (spiele, stochastik, gy6) vs 转盘 (gy8 zh-12 widget text) – one word? Laplace-Versuch: 古典概型 (chapter text)
    vs 等可能试验 (gluecksrad8 of the zh-12 block).
40. Rechteck: 矩形 (widgets and mathe7 4.1) vs 长方形 (gy5 zh-21 words, OS 6 text in places) – 人教版 uses 长方形 in primary school.
41. Zahl as a coin side: gy5 (zh-21) has the word 'Zahl' = 数, so zufall6 parks it and rules write 反面 (as the Turkish edition does).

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

42. Stellenwerttafel: the book groups by three German places (Tausender, Millionen); Chinese schools read in four-digit 级 (万, 亿).
    Kept the German grouping with 百万组 / 千组 – or add the Chinese 数位顺序表?
43. 十进分数 in the chapter text vs "分母是 10、100、1000 的分数" in b's stellenwert5 – one word?
44. Überstumpfer Winkel 优角: fine for grade 5, or 大于平角的角?
45. German words kept on purpose (OTTO, UHU, Kerbholz idiom, "Das macht nach Adam Ries") with a Chinese gloss – fine?
46. schriftlichos5 shows the operation buttons as "·" and ":" (German signs) – change to × and ÷ in zh?
