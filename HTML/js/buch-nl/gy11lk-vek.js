/* js/buch-nl/gy11lk-vek.js — Dutch for the widgets of js/buch-gy11lk-vek.js.
 * Loaded by the Dutch editions right after js/buch-gy11lk-vek.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl2-prep (29.11.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('gy11lk-vek', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy11lk-vek/*)
        // eqRow: the aria labels of the four number fields "E₁, Koeffizient von x" (phrases below)
        'Koeffizient von x': 'coëfficiënt van x', 'Koeffizient von y': 'coëfficiënt van y', 'Koeffizient von z': 'coëfficiënt van z', 'rechte Seite': 'rechterlid',
        // book nl-5 mathe13lk-nl:
        // ebenenlage (wp1-2): Schnittgerade = snijlijn, Spurgerade = snijlijn met een coördinaatvlak; the preset "parallel" by the rule in vektoren.js
        'Dach': 'Dak', 'Spurgerade': 'Snijlijn met coördinaatvlak', 'Zwei Ebenen im Raum und ihre Schnittgerade': 'Twee vlakken in de ruimte en hun snijlijn',
        'Mindestens ein Koeffizient von $x$, $y$, $z$ muss ungleich null sein, sonst ist es keine Ebene.': 'Minstens één coëfficiënt van $x$, $y$, $z$ moet ongelijk aan nul zijn, anders is het geen vlak.',
        // book nl-22 mathegy11lk-nl:
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy11lk-vek/*)
        // eqRow
        [', Koeffizient von ', ', coëfficiënt van '], [', rechte Seite', ', rechterlid'],
        // book nl-5 mathe13lk-nl:
        // ebenenlage
        ['Die linke Seite von $E_2$ ist das ', 'Het linkerlid van $E_2$ is '], ['-Fache der linken Seite von $E_1$. Rechts: $', ' keer het linkerlid van $E_1$. Rechts: $'],
        ['Beide Gleichungen sind gleichwertig: <b>identisch</b>.', 'Beide vergelijkingen zijn gelijkwaardig: <b>samenvallend</b>.'],
        ['Das System hat keine Lösung: <b>parallel</b> und verschieden.', 'Het stelsel heeft geen oplossing: <b>evenwijdig</b> en verschillend.'],
        ['Die linken Seiten sind keine Vielfachen: Die Ebenen <b>schneiden</b> sich in einer Geraden. Freie Variable $',
            'De linkerleden zijn geen veelvouden: de vlakken <b>snijden</b> elkaar in een lijn. Vrije variabele $'],
        [' = t$, übrig bleibt für $', ' = t$, er blijft over voor $'], ['Gelöst: $', 'Opgelost: $'], ['Schnittgerade: <b>$g', 'Snijlijn: <b>$g'],
        ['. Ganzzahliger Richtungsvektor: $', '. Richtingsvector met gehele getallen: $'],
        ['$ und $', '$ en $'],
        // book nl-22 mathegy11lk-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-5 mathe13lk-nl:
        // book nl-22 mathegy11lk-nl:
    ]
});
