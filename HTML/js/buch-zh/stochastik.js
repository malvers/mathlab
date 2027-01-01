/* js/buch-zh/stochastik.js — Chinese for the widgets of js/buch-stochastik.js.
 * Loaded by the Chinese editions right after js/buch-stochastik.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Package ZH0 (20.12.2026): what every book needs goes below the zh0 line, what one book needs below its own comment line.
 * The letters of the trees stay as the German widgets draw them: R/B for red and blue balls (as in English), K/K̄ for
 * sick/healthy, the chapter text names them once (红球记作 R …). The complement keeps its bar \overline{A}, as in China.
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('stochastik', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        'Baumdiagramm': '树状图',
        'gerade · Vielfaches von 3': '偶数 · 3 的倍数',
        'Primzahl · größer als 6': '质数 · 大于 6',
        'unvereinbar': '互斥',
        // book zh-1 mathe11-zh:
        // baum-hero, baum, schnelltest, vierfeld-trainer, simulation, ziegen
        'Baumdiagramm: zwei Kugeln ohne Zurücklegen': '树状图：不放回地取两个球',
        'Rot': '红球', 'eine rote Kugel weniger': '少一个红球', 'eine rote Kugel mehr': '多一个红球',
        'eine blaue Kugel weniger': '少一个蓝球', 'eine blaue Kugel mehr': '多一个蓝球',
        'Anzahl der Züge': '抽取次数', '2 Züge': '抽 2 次', '3 Züge': '抽 3 次', 'Ziehen': '抽取',
        'ohne Zurücklegen': '不放回', 'mit Zurücklegen': '有放回', 'Urne:': '袋子：',
        'Ereignis wählen:': '选择事件：', 'Ereignis': '事件', 'Baumdiagramm der Urne': '袋中取球的树状图', 'unmöglich': '不可能',
        'beide Rot': '两个都是红球', 'alle Rot': '全是红球', 'genau einmal Rot': '恰好一次红球', 'mindestens einmal Rot': '至少一次红球',
        'keinmal Rot': '一次红球也没有', 'beide gleich': '两个颜色相同', 'alle gleich': '颜色全都相同', 'leeren': '清空',
        'Anteil der Erkrankten': '患病率', 'Test erkennt Kranke (Sensitivität)': '检测识别出患者的概率（灵敏度）',
        'Test erkennt Gesunde (Spezifität)': '检测识别出健康者的概率（特异度）', 'Darstellung': '显示方式',
        'Anzahlen (von 10 000)': '人数（每 10 000 人）', 'Wahrscheinlichkeiten': '概率', 'Anzahlen': '人数',
        'positiv $T^+$': '阳性 $T^+$', 'negativ $T^-$': '阴性 $T^-$', 'krank $K$': '患病 $K$', 'gesund $\\overline{K}$': '健康 $\\overline{K}$',
        'krank': '患病', 'gesund': '健康', 'Baumdiagramm: krank oder gesund, dann Testergebnis': '树状图：先看是否患病，再看检测结果',
        'Neue Tafel': '新表格', 'A und B': 'A 且 B', 'A und nicht B': 'A 且非 B', 'nicht A und B': '非 A 且 B', 'nicht A und nicht B': '非 A 且非 B',
        'A gesamt': 'A 合计', 'nicht A gesamt': '非 A 合计', 'B gesamt': 'B 合计', 'nicht B gesamt': '非 B 合计', 'gesamt': '合计',
        'Münze': '硬币', 'Würfel': '骰子', 'Zwei Würfel': '两颗骰子', 'Urne': '袋子', 'Wappen': '正面', 'Sechs': '6 点', 'Augensumme 7': '点数之和为 7',
        'beide rot (3 rot, 2 blau, ohne Zurücklegen)': '两个都是红球（3 红 2 蓝，不放回）',
        'mindestens eine Sechs in vier Würfen': '掷 4 次至少出现一次 6 点', 'Zufallsversuch': '随机试验', 'Durchführen:': '进行：',
        'Relative Häufigkeit in Abhängigkeit von der Anzahl der Versuche': '频率随试验次数的变化',
        'VERSUCHE n': '试验次数 n', 'TREFFER': '事件发生次数', 'REL. HÄUFIGKEIT': '频率', 'WAHRSCHEINLICHKEIT': '概率',
        'Noch kein Versuch – starte mit +1 oder +10.': '还没有进行试验——点 +1 或 +10 开始。',
        'Hinter einer Tür steht ein Auto, hinter den anderen beiden je eine Ziege. Wähle eine Tür.':
            '一扇门后面是一辆汽车，另外两扇门后面各有一只山羊。选一扇门吧。',
        'Neues Spiel': '新游戏', '1000 Spiele vom Rechner spielen lassen': '让计算机玩 1000 局',
        'Strategie': '策略', 'Spiele': '局数', 'Autos': '赢得汽车', 'Gewinnquote': '获胜率',
        'du: bleiben': '你：不换', 'du: wechseln': '你：换门', 'Rechner: bleiben': '计算机：不换', 'Rechner: wechseln': '计算机：换门',
        // book zh-2 mathe12-zh:
        // unabhaengig, histo-hero, zufallsgroesse, bernoulli-baum, binomial
        'Unabhängig machen': '使其相互独立', 'Unvereinbar machen': '使其互斥',
        'Einheitsquadrat: Anteil von A in B und in nicht B': '单位正方形：A 在 B 中和在非 B 中所占的比例',
        'Histogramm einer Wahrscheinlichkeitsverteilung': '概率分布的直方图', 'Histogramm einer Binomialverteilung': '二项分布的直方图',
        'Drei Münzen': '三枚硬币', 'Augensumme': '点数之和', 'Glücksrad': '幸运转盘', 'Zufallsgröße': '随机变量', 'Einsatz': '赌注',
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': '概率分布的条形图', 'Spielen:': '玩：', 'SPIELE n': '局数 n',
        'MITTELWERT': '平均值', 'ERWARTUNGSWERT': '期望', 'LETZTE': '最近一局', 'Stufen $n$:': '次数 $n$：', 'Anzahl der Stufen': '试验次数',
        'Trefferwahrscheinlichkeit $p$': '成功概率 $p$', 'Genau $k$ Treffer:': '恰好 $k$ 次成功：', 'Anzahl der Treffer': '成功次数',
        'Baumdiagramm einer Bernoulli-Kette': 'n 重伯努利试验的树状图', 'Anzahl der Versuche $n$': '试验次数 $n$', 'Was wird berechnet?': '计算什么？',
        'Histogramm der Binomialverteilung': '二项分布的直方图',
        // book zh-3 mathe13-zh:
        // stichprobe (lb4-1): Grundgesamtheit = 总体, Stichprobe = 样本, Stichprobenumfang = 样本容量, Anteil = 比例
        'Anteil in der Grundgesamtheit $p$': '总体中的比例 $p$', 'Stichprobenumfang $n$': '样本容量 $n$',
        'Verteilung der relativen Häufigkeiten vieler Stichproben': '许多样本的频率分布',
        'Noch keine Stichprobe gezogen.': '还没有抽取样本。',
        // signifikanztest (lb4-2): Nullhypothese = 原假设, Signifikanzniveau = 显著性水平, Ablehnungsbereich = 拒绝域 (the letter
        // $\overline{A}$ of the German book stays, as in the chapter text), Fehler 1./2. Art = 第一类 / 第二类错误,
        // links-/rechts-/zweiseitig = 左侧 / 右侧 / 双侧检验, Treffer = 成功
        'Nullhypothese $p_0$': '原假设 $p_0$', 'Art des Tests': '检验类型', 'Signifikanzniveau': '显著性水平',
        'Beobachtete Trefferzahl $k$': '观测到的成功次数 $k$', 'linksseitig': '左侧', 'rechtsseitig': '右侧', 'zweiseitig': '双侧',
        'Binomialverteilung unter der Nullhypothese mit Ablehnungsbereich': '原假设下的二项分布及拒绝域',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        // venn: what the operation says, inside the sentence "$A \cup B$ (…) $= …$"
        ['$A$ oder $B$ (oder beide)', '$A$ 或 $B$（或两者都发生）'],
        ['$A$ und $B$', '$A$ 且 $B$'],
        ['nicht $A$', '非 $A$'],
        ['weder $A$ noch $B$', '既非 $A$ 也非 $B$'],
        ['nicht $A$ und nicht $B$', '非 $A$ 且非 $B$'],
        ['nicht beide', '不同时发生'],
        ['nicht $A$ oder nicht $B$', '非 $A$ 或非 $B$'],
        // book zh-1 mathe11-zh:
        // baum, schnelltest, vierfeld-trainer, simulation, ziegen
        ['Klicke auf die Enden der Pfade (rechts im Baum) oder wähle oben ein Ereignis. ', '点击路径的末端（树的右侧），或者在上方选择一个事件。'],
        ['Das Buch rechnet dir die Pfadregeln vor.', '书会用路径法则为你演算。'],
        ['<b>1. Pfadregel</b> (multiplizieren entlang des Pfades):', '<b>路径乘法法则</b>（沿着路径相乘）：'],
        ['<b>2. Pfadregel</b> (Pfade addieren):', '<b>路径加法法则</b>（把各条路径相加）：'],
        ['Anteil der Kranken unter den positiv Getesteten: ', '检测呈阳性的人中真正患病的比例：'],
        [' alles richtig', ' 全部正确'], ['Ereignis: <b>', '事件：<b>'], ['Zuletzt: ', '最近几次：'],
        ['TÜR', '门'], ['Tür', '门'], ['Gewonnen – das Auto! ', '赢了——是汽车！'], ['Leider eine Ziege. ', '可惜，是山羊。'],
        ['Du hast gewechselt.', '你换了门。'], ['Du bist geblieben.', '你没有换门。'],
        // book zh-2 mathe12-zh:
        // unabhaengig, zufallsgroesse, bernoulli-baum, binomial
        ['$ und $', '$ 和 $'],
        ['<b>Unabhängig:</b> Ob $B$ eintritt oder nicht, der Anteil von $A$ bleibt gleich. Im Quadrat liegt die Grenze in beiden Spalten auf gleicher Höhe.',
            '<b>相互独立：</b>无论 $B$ 是否发生，$A$ 所占的比例都不变。在正方形中，两列的分界线位于同一高度。'],
        ['<b>Unvereinbar</b> ($A \\cap B = \\emptyset$) und damit <b>abhängig</b>: Wenn $B$ eintritt, kann $A$ nicht mehr eintreten.',
            '<b>互斥</b>（$A \\cap B = \\emptyset$），因此<b>不独立</b>：$B$ 一旦发生，$A$ 就不可能再发生。'],
        ['Augensumme zweier Würfel', '两颗骰子的点数之和'], ['Augenzahl', '点数'], ['Anzahl Wappen', '正面朝上的次数'],
        ['Gewinn = Auszahlung − Einsatz', '收益 = 返还金额 − 赌注'], ['Gewinn bei 1 € Einsatz', '下注 1 欧元时的收益'],
        [' Auszahlungen 0 €, 1 €, 2 €, 10 € mit den Wahrscheinlichkeiten ', ' 返还金额为 0、1、2、10 欧元，对应的概率为 '],
        [' Du setzt 1 € auf eine Zahl, dann werden drei Würfel geworfen. Für jeden Würfel mit deiner Zahl bekommst du 1 € Gewinn, sonst ist der Einsatz weg.',
            ' 你在一个数字上下注 1 欧元，然后掷三颗骰子。每有一颗骰子掷出你选的数字，你就赢 1 欧元；一颗也没有，赌注就输掉了。'],
        ['Erwartungswert: ', '期望：'], ['Varianz: ', '方差：'], [' · Standardabweichung: ', ' · 标准差：'], [' · Das Spiel ist <b>fair</b>.', ' · 这个游戏是<b>公平</b>的。'],
        ['$ · jeder hat die Wahrscheinlichkeit $', '$ · 每种结果的概率都是 $'], ['Formel von Bernoulli: $', '伯努利公式：$'],
        ['$X$ ist binomialverteilt mit $n = ', '$X$ 服从二项分布，$n = '], ['$ und $p = ', '$，$p = '],
        ['Erwartungswert $\\mu', '期望 $\\mu'], [' · Standardabweichung $\\sigma', ' · 标准差 $\\sigma'],
        // book zh-3 mathe13-zh:
        // stichprobe (lb4-1)
        ['Stichproben ziehen:', '抽取样本：'], ['Noch keine Stichprobe gezogen.', '还没有抽取样本。'], [' · letzte: $h = ', ' · 最近一个：$h = '], ['$ (gold)', '$（金色）'],
        ['Mittelwert der $h$: $', '$h$ 的平均值：$'], ['$ · Standardabweichung der $h$: $', '$ · $h$ 的标准差：$'],
        ['Theorie: $', '理论值：$'], ['$. Viermal so großes $n$ halbiert die Streuung.', '$。$n$ 变为原来的 4 倍，离散程度减半。'],
        // signifikanztest (lb4-2)
        ['>Test:<', '>检验：<'],
        ['Signifikanzniveau $\\alpha$:', '显著性水平 $\\alpha$：'], [' Fehler 2. Art zeigen: wahres $p$ =', ' 显示第二类错误：真实的 $p$ ='],
        ['$ gegen $H_1\\colon ', '$，备择假设 $H_1\\colon '], ['$ · tatsächliche Irrtumswahrscheinlichkeit $\\approx ', '$ · 实际犯第一类错误的概率 $\\approx '],
        ['Ablehnungsbereich (rot): $', '拒绝域（红色）：$'], ['$, $\\alpha = ', '$，$\\alpha = '],
        ['<b>$H_0$ wird abgelehnt.</b> Das Ergebnis ist signifikant.', '<b>拒绝 $H_0$。</b>结果是显著的。'],
        ['<b>$H_0$ wird nicht abgelehnt.</b> Das beweist aber nicht, dass $H_0$ stimmt.', '<b>不拒绝 $H_0$。</b>但这并不能证明 $H_0$ 是正确的。'],
        ['Ist in Wahrheit $p = ', '如果实际上 $p = '], ['$ (violett), wird $H_0$ mit $\\beta \\approx ', '$（紫色），那么 $H_0$ 以 $\\beta \\approx '],
        ['$ fälschlich beibehalten (Fehler 2. Art).', '$ 的概率被错误地保留（第二类错误）。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // zh0: conditional probability the Chinese way: P_B(A) → P(A | B) (after the point rule of js/buch-zh.js, so the bar stays)
        [/P_\{([^{}]+)\}\(([^()]+)\)/g, 'P($2 \\mid $1)'], [/P_([A-Z])\(([^()]+)\)/g, 'P($2 \\mid $1)'],
        // zh0: variance D(X) and the binomial coefficient C_n^k as in Chinese textbooks (人教A版): V(X) → D(X), \binom{n}{k} → \mathrm{C}_{n}^{k}
        [/(^|[^A-Za-z\\])V\(X\)/g, '$1D(X)'], [/\\[td]?binom\{([^{}]*)\}\{([^{}]*)\}/g, '\\mathrm{C}_{$1}^{$2}'], [/\\[td]?binom\s*(\w)(\w)/g, '\\mathrm{C}_{$1}^{$2}'],
        // book zh-1 mathe11-zh:
        // simulator: coin W/Z (Wappen/Zahl) → 正/反 (正面/反面)
        [/(margin-right:10px">)W</g, '$1正<'], [/(margin-right:10px">)Z</g, '$1反<'],
        // four-field trainer: "3 von 5 richtig" → "5 题中答对 3 题"
        [/(\d+) von (\d+) richtig/g, '$2 题中答对 $1 题'],
        // rapid test: "Positiv getestet werden <b>680</b> von 10 000 Personen – aber nur <b>190</b> davon sind wirklich krank."
        [/Positiv getestet werden <b>([^<]*)<\/b> von 10[\s\u00a0\u202f.]?000 Personen – aber nur <b>([^<]*)<\/b> davon sind wirklich krank\./g,
            (m, n, k) => '每 10 000 人中有 <b>' + n + '</b> 人检测呈阳性——但其中只有 <b>' + k + '</b> 人真正患病。'],
        // goats
        [/Der Moderator weiß, wo das Auto steht, und öffnet Tür (\d): eine Ziege\. Bleibst du oder wechselst du\?/g,
            (m, d) => '主持人知道汽车在哪扇门后，他打开了 ' + d + ' 号门：是一只山羊。你坚持原来的选择，还是换门？'],
        [/Bei Tür (\d) bleiben/g, (m, d) => '坚持选 ' + d + ' 号门'], [/Zu Tür (\d) wechseln/g, (m, d) => '换到 ' + d + ' 号门'],
        [/(TÜR|Tür) (\d)(?!\d)/g, (m, w, d) => d + ' 号门'],
        // book zh-2 mathe12-zh:
        // unabhaengig: "B verändert die Wahrscheinlichkeit von A nach oben" → "B 使 A 的概率变大"
        [/<b>Abhängig:<\/b> \$B\$ verändert die Wahrscheinlichkeit von \$A\$ nach (oben|unten)\./g,
            (m, d) => '<b>不独立：</b>$B$ 使 $A$ 的概率' + (d === 'oben' ? '变大' : '变小') + '。'],
        // zufallsgroesse: "Auf lange Sicht verlierst du im Mittel 0.25 € pro Spiel." → "从长远看，你平均每局输掉 0.25 欧元。"
        [/ · Auf lange Sicht <b>(verlierst|gewinnst)<\/b> du im Mittel (\$[^$]*\$|\S+) € pro Spiel\./g,
            (m, w, x) => ' · 从长远看，你平均每局<b>' + (w === 'verlierst' ? '输掉' : '赢得') + '</b> ' + x + ' 欧元。'],
        // bernoulli-baum: "Pfade mit genau 2 Treffern: …" → "恰好 2 次成功的路径：…" (the letters T/N of the tree stay: 成功 T, 失败 N)
        [/Pfade mit genau (\d+) Treffern: /g, '恰好 $1 次成功的路径：'],
        // book zh-3 mathe13-zh:
        // signifikanztest: "Beobachtet $k = 31$: …" → "观测值 $k = 31$：…"
        [/Beobachtet (\$k = [^$]*\$): /g, '观测值 $1：'],
        // signifikanztest: "$H_0\colon p = 0.5$ gegen …" → "原假设 $H_0\colon p = 0.5$，备择假设 …"
        [/^(<p style="margin:0 0 6px">)(\$H_0\\colon )/, '$1原假设 $2'],
        // stichprobe: "5 Stichproben vom Umfang 50" → "5 个容量为 50 的样本"
        [/(\d{1,3}(?:[.\s   ]\d{3})*) Stichproben? vom Umfang (\d+)/g, '$1 个容量为 $2 的样本'],
    ]
});
