/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Berufliches
 * Gymnasium 12 · Leistungskurs" (buch/mathe12lk/), in the order of the school year (Lehrplan Berufliches Gymnasium
 * Mathematik, Sachsen, 2026, Leistungskurs: LB 1 → LB 2 → LB 6 in Jahrgangsstufe 12). Book zh-4 (01.01.2027), the sibling
 * of mathe12-zh. Terms as in tools/buch-zh/shuyu.md. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Berufliches Gymnasium 12 · Leistungskurs',
    short: '数学 12 LK',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Berufliches Gymnasium（职业类文理高中）12 年级 Leistungskurs（高水平课程）互动数学教科书：带分布函数和二项分布的离散型随机变量，从极限与连续性到乘积与复合函数求导法则、回归和最值问题的微分学，空间向量几何；配有证明、实验室、三维图形和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '条件概率',
          sub: '树状图、四格表、贝叶斯公式、事件的相互独立性', when: '8月 · 9月', ustd: 8 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '随机变量',
          sub: '概率分布与分布函数、期望、方差', when: '9月 · 10月', ustd: 12 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '二项分布',
          sub: 'n 重伯努利试验、求和符号、求 n 与 p、数字特征', when: '10月 · 11月', ustd: 20 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '极限与连续性',
          sub: '无穷远处的变化趋势、某一点处的极限、间断点', when: '11月 · 12月', ustd: 10 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '导数',
          sub: '变化率、导数的定义、线性近似', when: '12月 · 1月', ustd: 12 },
        { file: 'lb2-3.html', lb: '学习领域 2', k: '2.3', title: '求导法则',
          sub: '幂、常数因子与和的求导法则，eˣ、ln x、sin x、cos x', when: '1月', ustd: 12 },
        { file: 'lb2-4.html', lb: '学习领域 2', k: '2.4', title: '乘积与复合函数的求导法则',
          sub: '对积与复合函数求导，根式与指数函数', when: '2月', ustd: 12 },
        { file: 'lb2-5.html', lb: '学习领域 2', k: '2.5', title: '单调性、极值与拐点',
          sub: '必要条件与充分条件、最大值与最小值', when: '2月 · 3月', ustd: 14 },
        { file: 'lb2-6.html', lb: '学习领域 2', k: '2.6', title: '研究函数的图象',
          sub: '对称性、渐近线、切线与法线、实际情境中的问题', when: '3月 · 4月', ustd: 14 },
        { file: 'lb2-7.html', lb: '学习领域 2', k: '2.7', title: '由条件求函数与回归',
          sub: '由已知条件确定函数，借助工具建立回归模型', when: '4月', ustd: 9 },
        { file: 'lb2-8.html', lb: '学习领域 2', k: '2.8', title: '最值问题',
          sub: '建立模型、端点最值、分类讨论', when: '5月', ustd: 12 },
        { file: 'lb6-1.html', lb: '学习领域 6', k: '6.1', title: '空间向量',
          sub: '位置向量与两点间的向量、线性组合、重心', when: '5月 · 6月', ustd: 12 },
        { file: 'lb6-2.html', lb: '学习领域 6', k: '6.2', title: '数量积与夹角',
          sub: '垂直、夹角、用向量证明', when: '6月 · 7月', ustd: 8 }
    ]
};
