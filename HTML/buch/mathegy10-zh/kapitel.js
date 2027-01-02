/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Gymnasium 10"
 * (buch/mathegy10/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy10.html: LB 1 → LB 2 → LB 3 →
 * LB 4 → LB 5 → Wahlbereich). Book zh-20 (02.01.2027). Terms as in tools/buch-zh/shuyu.md (section zh-rest-a for grade 10).
 * Single source for the table of contents (index.html) and the previous/next cards. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Gymnasium 10',
    short: '数学 GY 10',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Gymnasium（通向 Abitur 的文理中学）10 年级互动数学教科书：增长与指数函数、周期现象与正弦函数、随机变量、期望与公平游戏、正弦定理与余弦定理、对数与指数方程、正切、函数概览、数列与极限、利息计算与复数；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '增长与指数函数',
          sub: '线性增长、指数增长、有限增长，递推与通项，参数与回归', when: '8月 · 9月', ustd: 12 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '周期现象与正弦函数',
          sub: '周期、振幅、平衡位置，角度制与弧度制，正弦函数的参数', when: '9月 · 10月', ustd: 10 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '随机变量与路径法则',
          sub: '概率分布、条形图，“恰好 k”“至少 k”“至多 k”', when: '11月', ustd: 8 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '期望与公平游戏',
          sub: '期望、方差与标准差，公平游戏与不公平游戏', when: '11月', ustd: 8 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '正弦定理、余弦定理与面积',
          sub: '一般三角形、多解的情况、作为特例的勾股定理、用正弦表示的面积公式', when: '12月', ustd: 12 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '三角形与几何体的计算',
          sub: '解题步骤、测量、棱锥与圆锥、贴近实际的问题', when: '1月', ustd: 8 },
        { file: 'lb4-1.html', lb: '学习领域 4', k: '4.1', title: '反函数与对数',
          sub: '可逆性、关于 y = x 对称、对数、对数的运算法则', when: '1月 · 2月', ustd: 12 },
        { file: 'lb4-2.html', lb: '学习领域 4', k: '4.2', title: '对数函数与指数方程',
          sub: '图象与性质、指数方程、倍增时间与半衰期', when: '3月', ustd: 8 },
        { file: 'lb4-3.html', lb: '学习领域 4', k: '4.3', title: '函数的运算、复合与正切函数',
          sub: '和、积、商，内层函数与外层函数，有极点的正切函数', when: '3月', ustd: 8 },
        { file: 'lb4-4.html', lb: '学习领域 4', k: '4.4', title: '函数概览',
          sub: '给函数类型分类、函数档案、不用辅助工具画图象草图', when: '4月', ustd: 8 },
        { file: 'lb4-5.html', lb: '学习领域 4', k: '4.5', title: '数列与极限',
          sub: '通项公式与递推公式、单调性、有界性、极限、圆的参数方程', when: '4月', ustd: 6 },
        { file: 'lb5.html', lb: '学习领域 5', k: '5', title: '利息计算',
          sub: '利息与复利、贷款与还款计划表、一笔贷款实际要花多少钱', when: '5月', ustd: 4 },
        { file: 'wb.html', lb: '选修领域', k: 'W', title: '复数',
          sub: '虚数单位、在 ℂ 中运算、复平面、模与辐角', when: '5月 · 6月', ustd: 8 }
    ]
};
