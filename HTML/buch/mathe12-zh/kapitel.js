/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Berufliches
 * Gymnasium 12" (buch/mathe12/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe12.html: LB 1 → LB 2
 * → LB 5). Package ZH0 (20.12.2026): a pilot, not public yet; the book: zh-2. All 11 chapters (lb2-4 … lb5-2 added
 * 31.12.2026).
 * Terms as in tools/buch-zh/shuyu.md. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Berufliches Gymnasium 12',
    short: '数学 12',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Berufliches Gymnasium（职业类文理高中）12 年级互动数学教科书：离散型随机变量与二项分布、从极限到最值问题的微分学、空间向量几何；配有实验室、模拟、三维图形和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '条件概率',
          sub: '树状图、四格表、事件的相互独立性', when: '8月 · 9月', ustd: 8 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '随机变量',
          sub: '概率分布、期望、方差、公平游戏', when: '9月', ustd: 12 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '二项分布',
          sub: 'n 重伯努利试验、组合数、累积概率', when: '10月 · 11月', ustd: 20 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '极限',
          sub: '无穷远处的变化趋势、渐近线、连续性', when: '11月 · 12月', ustd: 8 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '导数',
          sub: '变化率、从割线到切线、作导函数的图象', when: '12月', ustd: 8 },
        { file: 'lb2-3.html', lb: '学习领域 2', k: '2.3', title: '求导法则',
          sub: '幂、和与常数因子的求导法则，eˣ 与 sin x，简单的积', when: '1月', ustd: 12 },
        { file: 'lb2-4.html', lb: '学习领域 2', k: '2.4', title: '单调性、极值与拐点',
          sub: 'f′ 与 f″ 揭示的函数图象特征', when: '1月 · 3月', ustd: 12 },
        { file: 'lb2-5.html', lb: '学习领域 2', k: '2.5', title: '研究函数的图象',
          sub: '对称性、渐近线、切线与法线、实际情境中的函数', when: '3月', ustd: 12 },
        { file: 'lb2-6.html', lb: '学习领域 2', k: '2.6', title: '由条件求函数与最值问题',
          sub: '由已知条件确定函数，找出最优解', when: '4月 · 5月', ustd: 20 },
        { file: 'lb5-1.html', lb: '学习领域 5', k: '5.1', title: '空间向量',
          sub: '点与向量、向量的运算、模、中点', when: '5月 · 6月', ustd: 12 },
        { file: 'lb5-2.html', lb: '学习领域 5', k: '5.2', title: '数量积与夹角',
          sub: '垂直、向量的夹角、四边形的证明', when: '6月 · 7月', ustd: 8 }
    ]
};
