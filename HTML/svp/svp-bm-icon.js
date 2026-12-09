// The Bewertungsmatrix icon: a small table button that opens the grading sheet of one talk.
// One builder for both places that show it (Doc, 09.12.2026): the "Vortrag" line of the plans
// (svp-plan-talks.js, loaded through svp-plan.js) and the title of every card on the Vortraege pages
// (informatik/vortraege.js, own <script> tag). Look: svp-material.css .talk-bm.
// Since 09.12.2026 also the small "look at it" icon behind a card's points box (vortraege.js, Doc: "das Icon pro
// Vortrag mit den Bewertungen ... hinter die Bewertungspunkte"): the same table with a letter, C or T, that tells
// Doc's Coach sheet from the team's. Look: svp-material.css .talk-bm-view.
// Exposes window.svpBmIcon = { role, button, view }.
(function () {
    /* a small table: head row and three columns - the grading matrix */
    const SVG = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">' +
        '<rect x="1.5" y="2" width="13" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
        '<path d="M1.5 5.8h13M1.5 9.9h13M6 2v12M10.2 2v12" stroke="currentColor" stroke-width="1.2"/>' +
        '<rect x="1.5" y="2" width="13" height="3.8" rx="1.5" fill="currentColor" opacity=".35"/></svg>';

    /* Which sheet: Doc, logged in, gets his Coach sheet - only he can save it; everybody else, pupils too,
       the Team sheet the audience fills in (on the Vortraege page both buttons stand open to everybody).
       Decided at the click: the session may come in after the icon is drawn. */
    function role() {
        const a = window.svpAuth;
        return a && a.hasSession && a.hasSession() ? ['coach', 'Coach'] : ['publikum', 'Team'];
    }

    /* what: tooltip text without the sheet ("Bewertungsmatrix · Vortrag 3"), the sheet is added at hover time;
       open(role): called inside the click (the popup blocker wants the user gesture) with role() */
    function button(what, open) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'talk-bm';
        const named = function () {
            b.title = what + ' (' + role()[1] + ')';
            b.setAttribute('aria-label', b.title);
        };
        named();
        b.innerHTML = SVG;
        b.addEventListener('mouseenter', named);
        b.addEventListener('focus', named);
        b.addEventListener('click', function (ev) {
            ev.stopPropagation();
            open(role());
        });
        return b;
    }

    /* The read-only view of one sheet that was handed in. kind: 'coach' or 'publikum'; open(): called inside the
       click (popup blocker). No role decided here - the icon stands behind the points of exactly one sheet.
       Without open (Doc, 09.12.2026: "wo noch nicht vorgetragen ist, diese Matrix auch dahin ... aber eben ausgegraut,
       sodass man da nichts klicken kann"): the same icon greyed out (.is-off) - a plain span, so it has no handler,
       takes no focus and no click, and only says why in its tooltip. why: 'hand' when points stand but no sheet
       (a total Doc typed by hand) - "Bewertung nicht verfügbar" (Doc, 09.12.2026), else nothing is in yet. */
    function view(kind, open, why) {
        const coach = kind === 'coach';
        if (typeof open !== 'function') {
            const s = document.createElement('span');
            s.className = 'talk-bm talk-bm-view is-off ' + (coach ? 'is-coach' : 'is-team');
            s.title = why === 'hand' ? 'Bewertung nicht verfügbar' : 'Noch keine ' + (coach ? 'Coach' : 'Team') + '-Bewertung';
            s.setAttribute('role', 'img');
            s.setAttribute('aria-label', s.title);
            s.setAttribute('aria-disabled', 'true');
            s.innerHTML = SVG + '<span class="talk-bm-tag" aria-hidden="true">' + (coach ? 'C' : 'T') + '</span>';
            return s;
        }
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'talk-bm talk-bm-view ' + (coach ? 'is-coach' : 'is-team');
        b.title = coach ? 'Coach-Bewertung ansehen' : 'Team-Bewertung ansehen';
        b.setAttribute('aria-label', b.title);
        b.innerHTML = SVG + '<span class="talk-bm-tag" aria-hidden="true">' + (coach ? 'C' : 'T') + '</span>';
        b.addEventListener('click', function (ev) {
            ev.stopPropagation();
            open();
        });
        return b;
    }

    window.svpBmIcon = { role: role, button: button, view: view };
})();
