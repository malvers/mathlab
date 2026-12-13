/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Oberschule 10" (buch/mathe10/,
 * Realschulbildungsgang), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe10.html: LB 1 → LB 2 →
 * LB 3 → LB 4 → Wahlpflichtbereich 3; 4 Ustd./week, 80 + 8 Ustd.). Book nl-19 (13.12.2026). Terms and the Dutch
 * lower-secondary notation as in tools/buch-nl/README.md and woordenlijst.md, sections mathegy6-nl, mathegy10-nl and
 * mathe10-nl. Single source for the table of contents (index.html) and the previous/next cards at the end of every
 * chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Oberschule 10',
    short: 'Wiskunde OS 10',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor de Oberschule (een Duitse school voor voortgezet onderwijs in Saksen), klas 10, Realschule-leerweg: driehoeken en veelhoeken met sinusregel en cosinusregel, machtsfuncties, exponentiële functies en sinusfuncties, toevalsvariabelen en verwachtingswaarde, loon, sparen en lenen, ruimtefiguren met afgeknotte piramide en kegel, problemen oplossen voor het eindexamen en landmeten, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Driehoeken, vierhoeken en goniometrie',
          sub: 'Huis van de vierhoeken, hoekensommen, sinus, cosinus en tangens in figuren', when: 'Augustus · september', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Sinusregel en cosinusregel',
          sub: 'Zijden en hoeken in willekeurige driehoeken, afstanden bepalen', when: 'September', ustd: 8 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'Oppervlakte van driehoeken en veelhoeken',
          sub: 'Oppervlakte met de sinus, regelmatige veelhoeken, percelen berekenen', when: 'September · oktober', ustd: 4 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'Machtsfuncties',
          sub: 'Parabolen en hyperbolen, symmetrie, asymptoten, omgekeerd evenredige verbanden', when: 'November', ustd: 8 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'Exponentiële functies',
          sub: 'Groei en verval, groeifactor, samengestelde interest, halveringstijd', when: 'November', ustd: 4 },
        { file: 'lb2-3.html', lb: 'Leergebied 2', k: '2.3', title: 'De sinusfunctie',
          sub: 'Radialen, eenheidscirkel, amplitude en periode, functies in overzicht', when: 'November · december', ustd: 8 },
        { file: 'lb3.html', lb: 'Leergebied 3', k: '3', title: 'Toevalsvariabelen en verwachtingswaarde',
          sub: 'Kansverdeling, verwachtingswaarde, eerlijke spellen, simulatie en risico', when: 'December · januari', ustd: 12 },
        { file: 'lb4-1.html', lb: 'Leergebied 4', k: '4.1', title: 'Geld in het dagelijks leven',
          sub: 'Loon en inhoudingen, huishoudbudget, sparen, lenen en de schuldenval', when: 'Januari', ustd: 8 },
        { file: 'lb4-2.html', lb: 'Leergebied 4', k: '4.2', title: 'Ruimtefiguren en afgeknotte figuren',
          sub: 'Prisma, cilinder, piramide, kegel en bol, afgeknotte piramide en afgeknotte kegel, massa en kosten', when: 'Februari · maart', ustd: 8 },
        { file: 'lb4-3.html', lb: 'Leergebied 4', k: '4.3', title: 'Problemen oplossen',
          sub: 'Kansen en functies in het dagelijks leven, basiskennis zonder hulpmiddelen, klaar voor het examen', when: 'Maart', ustd: 12 },
        { file: 'wb.html', lb: 'Keuzedeel', k: 'K', title: 'Landmeten',
          sub: 'Boswachtersdriehoek, schaduwmethode, snavelfiguur, driehoeksmeting, landmeten rond de school', when: 'Mei', ustd: 8 }
    ]
};
