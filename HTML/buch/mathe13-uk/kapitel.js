/* kapitel.js — the chapters of the Ukrainian edition of "Mathematik · Berufliches Gymnasium 13" (Grundkurs, buch/mathe13/),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathe13.html: LB 3 → LB 4 → Wahlpflicht 1 → LB 6 →
 * Abiturvorbereitung; Abiturjahrgang). Book uk-15 (24.12.2026): terms and notation as in tools/buch-uk/terminolohiia.md
 * (section 4 and the blocks uk-20, uk-21, uk-15) and tools/buch-uk/notatsiia.md. Single source for the table of contents
 * (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Математика · Berufliches Gymnasium 13',
    short: 'Математика BGY 13',
    lang: 'uk',
    druck: false,
    description: 'Інтерактивний підручник математики для 13 класу Berufliches Gymnasium (професійна гімназія в Німеччині з економічним або технічним профілем, що завершується атестатом Abitur), Саксонія: інтегральне числення, математична статистика з критеріями значущості, аналітична геометрія прямих і площин у просторі, інші застосування та розділ підготовки до Abitur — з лабораторіями, симуляціями та самоперевірками з миттєвою відповіддю.',
    chapters: [
        { file: 'lb3-1.html', lb: 'Тематичний блок 3', k: '3.1', title: 'Первісні',
          sub: 'Дія, обернена до диференціювання, невизначений інтеграл, правила інтегрування', when: 'Серпень · вересень', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Тематичний блок 3', k: '3.2', title: 'Визначений інтеграл',
          sub: 'Відновлена величина, властивості, основна теорема', when: 'Вересень', ustd: 8 },
        { file: 'lb3-3.html', lb: 'Тематичний блок 3', k: '3.3', title: 'Площі фігур',
          sub: 'Між графіком і віссю x, між двома графіками', when: 'Кінець вересня · жовтень', ustd: 8 },
        { file: 'lb3-4.html', lb: 'Тематичний блок 3', k: '3.4', title: 'Чисельне інтегрування та застосування',
          sub: 'Метод прямокутників і метод трапецій, змішані задачі', when: 'Жовтень · листопад', ustd: 8 },
        { file: 'lb4-1.html', lb: 'Тематичний блок 4', k: '4.1', title: 'Генеральна сукупність і вибірка',
          sub: 'Оцінювання й перевірка, вибіркове середнє та вибіркова дисперсія', when: 'Листопад', ustd: 4 },
        { file: 'lb4-2.html', lb: 'Тематичний блок 4', k: '4.2', title: 'Критерії значущості',
          sub: 'Гіпотези, критична область, помилки першого й другого роду', when: 'Листопад · грудень', ustd: 8 },
        { file: 'wp1-1.html', lb: 'Обов’язковий блок за вибором 1', k: 'В.1', title: 'Прямі й площини',
          sub: 'Параметричні рівняння, вектор нормалі через векторний добуток', when: 'Грудень', ustd: 8 },
        { file: 'wp1-2.html', lb: 'Обов’язковий блок за вибором 1', k: 'В.2', title: 'Загальне рівняння площини та взаємне розміщення',
          sub: 'Точка, пряма, площина: розміщення, точки перетину, сліди', when: 'Січень', ustd: 8 },
        { file: 'wp1-3.html', lb: 'Обов’язковий блок за вибором 1', k: 'В.3', title: 'Кути в просторі, призми й піраміди',
          sub: 'Кути між прямими й площинами, площі поверхонь і об’єми', when: 'Січень', ustd: 4 },
        { file: 'lb6.html', lb: 'Тематичний блок 6', k: '6', title: 'Інші застосування',
          sub: 'Сім’ї функцій, параметри в системах рівнянь, витрати й прибуток, відстані', when: 'Кінець січня · лютий', ustd: 8 },
        { file: 'abi.html', lb: 'Abitur', k: 'А', title: 'Готові до Abitur',
          sub: 'Чек-листи та завдання у форматі Abitur з усіх трьох років', when: 'Лютий · квітень', ustd: 0 }
    ]
};
