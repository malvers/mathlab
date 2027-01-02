/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Oberschule 8"
 * (buch/mathe8/, Realschulbildungsgang), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe8.html: LB 1 → LB 2 →
 * LB 3 → LB 4 → LB 5 → LB 6 → Wahlpflichtbereich 1; 4 Ustd./week, 100 + 8 Ustd.). Book zh-17 (02.01.2027). Terms as in
 * tools/buch-zh/shuyu.md, for grade 8 the words of the Chinese junior-high textbooks (人教版 初中); Oberschule = 中间学校 and
 * Realschulbildungsgang = 实科方向 as mathe7-zh. Single source for the table of contents (index.html) and the previous/next cards.
 * No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Oberschule 8',
    short: '数学 OS 8',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Oberschule（中间学校）8 年级实科方向互动数学教科书：代数式及其变形、一元一次方程与公式、函数、一次函数与二元一次方程组（含资费比较）、圆与泰勒斯定理、圆柱、相似与位似、树状图与随机试验、生活中的数学（房租、电费、装修费用）以及自行车；配有互动部件和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '代数式及其变形',
          sub: '代数式的值与公式、合并同类项、去括号、整式乘法与提取公因式', when: '8月 · 9月', ustd: 8 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '一元一次方程与公式',
          sub: '同解变形、无解或无数个解、公式变形、应用题', when: '9月', ustd: 8 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '函数',
          sub: '唯一确定的对应、自变量与函数值、定义域与值域、正比例函数', when: '10月', ustd: 8 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '一次函数',
          sub: 'y = m · x + n、斜率与 y 轴上的截距、零点、由点求解析式', when: '11月', ustd: 8 },
        { file: 'lb2-3.html', lb: '学习领域 2', k: '2.3', title: '二元一次方程组',
          sub: '图象法与代数方法、解的情况、资费与价格比较', when: '11月 · 12月', ustd: 10 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '圆',
          sub: '圆与直线、泰勒斯定理、周长与面积、圆周率 π、圆环', when: '12月 · 1月', ustd: 12 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '圆柱',
          sub: '展开图、视图与直观图、圆柱和空心圆柱的表面积、体积与质量', when: '1月', ustd: 6 },
        { file: 'lb4.html', lb: '学习领域 4', k: '4', title: '相似',
          sub: '位似与比例尺、相似三角形的判定、长度、面积与体积、全等', when: '3月', ustd: 14 },
        { file: 'lb5.html', lb: '学习领域 5', k: '5', title: '随机事件',
          sub: '模拟、树状图与路径法则、有放回与不放回、计数', when: '4月', ustd: 14 },
        { file: 'lb6.html', lb: '学习领域 6', k: '6', title: '生活中的数学',
          sub: '房租与附加费用、电费与水费结算、装修费用、比较报价与利息', when: '5月 · 6月', ustd: 12 },
        { file: 'wb.html', lb: '限定选修领域', k: 'W', title: '自行车',
          sub: '英寸与轮胎尺寸、车轮周长、传动比、踏频与速度', when: '6月', ustd: 8 }
    ]
};
