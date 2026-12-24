/* kapitel.js — the chapters of the Ukrainian edition of "Mathematik · Berufliches Gymnasium 12" (Grundkurs, buch/mathe12/),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathe12.html: LB 1 → LB 2 → LB 5; Kurshalbjahre 12/I and
 * 12/II). Book uk-14 (24.12.2026): terms and notation as in tools/buch-uk/terminolohiia.md (section 4 and the blocks
 * uk-20, uk-21, uk-14 mathe12-uk) and tools/buch-uk/notatsiia.md. Single source for the table of contents (index.html) and
 * the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Математика · Berufliches Gymnasium 12',
    short: 'Математика 12',
    lang: 'uk',
    druck: false,
    description: 'Інтерактивний підручник математики для 12 класу Berufliches Gymnasium (професійна гімназія в Німеччині, що завершується атестатом Abitur), базовий курс (Grundkurs), Саксонія: дискретні випадкові величини й біноміальний розподіл, диференціальне числення — від границь до задач на екстремум — і вектори в просторі, з лабораторіями, симуляціями, 3D-графікою та самоперевірками з миттєвою відповіддю.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Тематичний блок 1', k: '1.1', title: 'Умовна ймовірність',
          sub: 'Дерева ймовірностей, таблиці 2 × 2, незалежні події', when: 'Серпень · вересень', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Тематичний блок 1', k: '1.2', title: 'Випадкові величини',
          sub: 'Розподіл ймовірностей, математичне сподівання, дисперсія, справедливі ігри', when: 'Вересень', ustd: 12 },
        { file: 'lb1-3.html', lb: 'Тематичний блок 1', k: '1.3', title: 'Біноміальний розподіл',
          sub: 'Схема Бернуллі, біноміальний коефіцієнт, накопичені ймовірності', when: 'Жовтень · листопад', ustd: 20 },
        { file: 'lb2-1.html', lb: 'Тематичний блок 2', k: '2.1', title: 'Границі',
          sub: 'Поведінка на нескінченності, асимптоти, неперервність', when: 'Листопад · грудень', ustd: 8 },
        { file: 'lb2-2.html', lb: 'Тематичний блок 2', k: '2.2', title: 'Похідна',
          sub: 'Швидкість зміни, від січної до дотичної, графічне диференціювання', when: 'Грудень', ustd: 8 },
        { file: 'lb2-3.html', lb: 'Тематичний блок 2', k: '2.3', title: 'Правила диференціювання',
          sub: 'Похідна степеня, суми й сталого множника, eˣ і sin x, прості добутки', when: 'Січень', ustd: 12 },
        { file: 'lb2-4.html', lb: 'Тематичний блок 2', k: '2.4', title: 'Монотонність, екстремуми, точки перегину',
          sub: 'Що f′ і f″ розповідають про графік', when: 'Січень · березень', ustd: 12 },
        { file: 'lb2-5.html', lb: 'Тематичний блок 2', k: '2.5', title: 'Дослідження графіків',
          sub: 'Симетрія, асимптоти, дотичні й нормалі, функції в прикладних задачах', when: 'Березень', ustd: 12 },
        { file: 'lb2-6.html', lb: 'Тематичний блок 2', k: '2.6', title: 'Функції за умовами й задачі на екстремум',
          sub: 'Функція за заданими умовами, пошук найкращого', when: 'Квітень · травень', ustd: 20 },
        { file: 'lb5-1.html', lb: 'Тематичний блок 5', k: '5.1', title: 'Вектори в просторі',
          sub: 'Точки й вектори, дії з векторами, довжина, середина відрізка', when: 'Травень · червень', ustd: 12 },
        { file: 'lb5-2.html', lb: 'Тематичний блок 5', k: '5.2', title: 'Скалярний добуток і кути',
          sub: 'Перпендикулярність, кут між векторами, доведення для чотирикутників', when: 'Червень · липень', ustd: 8 }
    ]
};
