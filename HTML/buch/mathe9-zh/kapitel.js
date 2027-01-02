/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Oberschule 9"
 * (buch/mathe9/, Realschulbildungsgang), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe9.html:
 * LB 1 → LB 2 → LB 3 → Wahlpflichtbereich 1 → LB 4; 4 Ustd./week, 100 + 8 Ustd.); the book: zh-18 (02.01.2027). Terms as in
 * tools/buch-zh/shuyu.md, for grade 9 those of the Chinese junior-high textbooks (人教版初中: 勾股定理, 锐角三角函数, 母线, 顶点式).
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Oberschule 9',
    short: '数学 OS 9',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Oberschule（从 5 年级读到 10 年级的一种中学）9 年级 Realschule 方向（实科中学方向）互动数学教科书：勾股定理及其逆定理、正弦、余弦和正切、生活中的直角三角形、棱锥、圆锥和球、组合体、二次函数以及用求根公式解一元二次方程、黄金分割，还有自己完成的描述统计项目；配有可以动手尝试的互动工具和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '勾股定理',
          sub: '斜边和直角边、求边长和高、坐标系中的距离、逆定理和绳结', when: '8月 · 9月', ustd: 12 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '正弦、余弦和正切',
          sub: '直角三角形中边的比，用计算器求边和角', when: '9月', ustd: 8 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '生活中的直角三角形',
          sub: '坡度（百分比）和坡角，梯子、屋顶和拉索，把问题分解成小问题', when: '9月 · 10月', ustd: 8 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '棱锥',
          sub: '展开图、直观图和两视图，高、斜高和侧棱，表面积、体积和质量', when: '11月', ustd: 12 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '圆锥和球',
          sub: '母线，侧面展开是扇形，圆锥和球的表面积与体积，立方根', when: '12月', ustd: 12 },
        { file: 'lb2-3.html', lb: '学习领域 2', k: '2.3', title: '组合体',
          sub: '把塔、筒仓、工件和容器分解开；体积、表面积和用料', when: '1月', ustd: 4 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '二次函数',
          sub: '标准抛物线，y = a · x² + c，顶点式 y = (x − h)² + k，一般式和配方', when: '1月 · 2月 · 3月', ustd: 16 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '一元二次方程',
          sub: '不用公式求解，求根公式和解的情况，零点、交点和实际问题', when: '3月', ustd: 12 },
        { file: 'wb.html', lb: '选修领域', k: 'W', title: '黄金分割',
          sub: '分割比和数 Φ，作图，斐波那契数，艺术、建筑和自然', when: '4月', ustd: 8 },
        { file: 'lb4.html', lb: '学习领域 4', k: '4', title: '描述统计',
          sub: '媒体中的数据，平均数、中位数和众数，极差，自己的统计项目', when: '5月 · 6月', ustd: 16 }
    ]
};
