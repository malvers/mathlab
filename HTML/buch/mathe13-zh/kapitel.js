/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Berufliches
 * Gymnasium 13" (buch/mathe13/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe13.html: LB 3 →
 * LB 4 → Wahlpflicht 1 → LB 6 → Abiturvorbereitung; Grundkurs, Abiturjahrgang). Book zh-3 (01.01.2027), the sibling of
 * mathe12-zh. Terms as in tools/buch-zh/shuyu.md. Single source for the table of contents (index.html) and the
 * previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Berufliches Gymnasium 13',
    short: '数学 13',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Berufliches Gymnasium（职业类文理高中）13 年级互动数学教科书：积分学、含显著性检验的统计推断、空间直线与平面的解析几何、更多应用以及 Abitur 备考一章；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '原函数',
          sub: '逆向求导、不定积分、积分法则', when: '8月 · 9月', ustd: 12 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '定积分',
          sub: '由变化率重建总量、性质、微积分基本定理', when: '9月', ustd: 8 },
        { file: 'lb3-3.html', lb: '学习领域 3', k: '3.3', title: '面积',
          sub: '图象与 x 轴之间、两个图象之间', when: '9月底 · 10月', ustd: 8 },
        { file: 'lb3-4.html', lb: '学习领域 3', k: '3.4', title: '数值积分与应用',
          sub: '矩形法与梯形法、综合问题', when: '10月 · 11月', ustd: 8 },
        { file: 'lb4-1.html', lb: '学习领域 4', k: '4.1', title: '总体与样本',
          sub: '估计与检验、样本均值与样本方差', when: '11月', ustd: 4 },
        { file: 'lb4-2.html', lb: '学习领域 4', k: '4.2', title: '显著性检验',
          sub: '假设、拒绝域、第一类错误与第二类错误', when: '11月 · 12月', ustd: 8 },
        { file: 'wp1-1.html', lb: '选修领域 1', k: 'W.1', title: '直线与平面',
          sub: '参数方程、用向量积求法向量', when: '12月', ustd: 8 },
        { file: 'wp1-2.html', lb: '选修领域 1', k: 'W.2', title: '平面的坐标方程与位置关系',
          sub: '点、直线、平面：位置关系、交点、迹点', when: '1月', ustd: 8 },
        { file: 'wp1-3.html', lb: '选修领域 1', k: 'W.3', title: '夹角、棱柱与棱锥',
          sub: '直线与平面之间的夹角、表面积与体积', when: '1月', ustd: 4 },
        { file: 'lb6.html', lb: '学习领域 6', k: '6', title: '更多应用',
          sub: '函数族、方程组中的参数、成本与利润、距离', when: '1月底 · 2月', ustd: 8 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: '备战 Abitur',
          sub: '三个学年全部内容的检查清单和 Abitur 形式的练习', when: '2月 · 4月', ustd: 0 }
    ]
};
