// Deck editor - only on Doc's machine: serve.py puts this file into /decks/*.html, docalvers.de never loads it.
// E (or the pencil in the footer, right of "?") turns editing on: every text of the deck gets a dashed frame, a click shows its
// source ($...$ formulas, **bold**), Enter or a click elsewhere writes it straight into the deck file, Esc drops
// the change (Doc, 17.09.2026: "Deck ist Master"). What counts as a text and how it is written back lives in
// tools/pptx/deck_edit.py - this page only asks it.
// In an open bullet line Cmd-D puts a copy right below it (open for typing), Cmd-Backspace removes the line.
// Enter in a bullet line works as in PowerPoint: the rest after the caret becomes a new bullet below, Shift-Enter only
// breaks the line, Cmd-Enter writes and closes, Alt-Up / Alt-Down move the line one place (Doc, 29.10.2026).
// The pencil is yellow while editing. As soon as the deck differs from what is live, a green cloud button shows up
// next to it - a click puts the deck live (commit + push of this one deck, Doc's standing go-ahead). Both sit in the
// footer next to the slide triangles; top left stays free (Doc, 17.09.2026: "mach hier ein Stift ... oben links weg").
(function () {
  if (typeof slides === 'undefined') return;
  // The presenter window gets the slide menu too (Doc, 22.09.2026: right-click in the strip gave Chrome's
  // menu) - but nothing that edits text: there is no room for a caret while the class is watching.
  const PRES = document.documentElement.classList.contains('presenter');
  const root = document.documentElement;
  const DECK = decodeURIComponent(location.pathname.split('/').pop());
  const SRC = new WeakMap();                          // element -> its source text, as the file holds it
  // element -> where the file holds it: {deck, slide, n}. A slide a stub fills from a file of its own (deck.js data-aus,
  // decks/vorspann) is written there - in every deck that shows it (Doc, 05.10.2026: "Ich kann die ganze Textbox nicht
  // editieren. Die beginnt mit geboren 1946 ... Möchte ich bitte.")
  const ADDR = new WeakMap();
  let AUS = [];                                       // those files, for Cmd-Z across the page
  const where = el => ADDR.get(el) || { deck: DECK, slide: +el.dataset.ed.split(':')[0], n: +el.dataset.ed.split(':')[1] };
  // a reply of the server: the page's own file time only from the deck itself; "not live yet" from either
  function took(j, to) {
    if (to.deck === DECK) { known = j.mtime; pending = j.pending; } else pending = pending || j.pending;
  }
  let on = false, cur = null, busy = false, tt = 0, selector = '', pending = false, publishing = false, dirty = false;
  let held = 0;                                       // when a drag ended (deck-label.js): its click, if one comes at all, opens no text
  let known = Math.floor(Date.parse(document.lastModified) / 1000) || 0;   // file time this page was loaded with
  const MAC = /Mac|iP(hone|ad|od)/.test(navigator.platform);
  const cmd = e => MAC ? e.metaKey : e.ctrlKey;       // Ctrl-D on a Mac stays "delete forward" while typing
  const K = MAC ? '⌘' : 'Strg+';

  const css = document.createElement('style');
  css.textContent = [
    'html.deck-edit #nav #nav-edit{background:rgb(245,194,66);color:#0E244E;opacity:1}',
    '#nav #nav-live{background:rgb(121,158,49);color:#fff}',
    '#nav #nav-live[hidden]{display:none}',
    '#nav #nav-live:disabled{opacity:.55;cursor:progress}',
    'html.deck-edit .slide .step{opacity:1!important;filter:none!important}',
    // a widget (live-frame) is wider than what it draws: while editing it takes no pointer, so a box or picture under
    // its see-through rim can still be taken (Doc, 29.10.2026: "Ich kann ihn da kaum bewegen ... dass ein Widget da drüber liegt")
    'html.deck-edit .slide .live-frame{pointer-events:none}',
    // a figure (.pic, 816 x 330, drawn SVG) lies over the whole width of the slide, also over the text lines left of
    // its drawing: while editing its empty box and its SVG take no pointer, only what stands in it (the figure's words,
    // pictures) - so a line under it opens again (Doc, 12.11.2026, mathe11-pq-herleitung slide 11: "Kommt zwar das
    // Edit-Ding, aber wenn ich die Boxen klicke, passiert nichts")
    'html.deck-edit .slide .pic{pointer-events:none}',
    'html.deck-edit .slide .pic > :not(svg){pointer-events:auto}',
    /* thin and grey: the frames say where a text is, they are not the thing to look at
       (Doc, 22.09.2026: "alle Linien duenner und gray") - the deck's own muted blue-grey, never black */
    // 1 px out, not 3: sub-points stand 6 px apart and their frames ran into each other (Doc, 29.10.2026: "dass die
    // halt nicht überlappen")
    'html.deck-edit [data-ed]{cursor:text;outline:.5px dashed rgba(110,126,159,.5);outline-offset:1px}',
    'html.deck-edit [data-ed]:hover{outline:1px dashed rgba(110,126,159,.85)}',
    'html.deck-edit [data-ed].ed-on{outline:1px solid rgba(110,126,159,.95);background:rgba(110,126,159,.10);',
    '  white-space:pre-wrap;caret-color:rgb(176,36,24)}',
    'html.deck-edit [data-ed].ed-busy{opacity:.5}',
    // one row over the whole slide - the Fahrplan's tools came along (Doc, 05.10.2026: "Wir haben ja hier Platz über
    // die ganze Folie ... mach erst mal eine Zeile"); place() lets it grow as wide as the slide, narrower it wraps
    // width:max-content - left at the middle and shrink-to-fit, a fixed bar only ever got the right half of the window
    // and broke into two rows at half its width
    '#ed-bar{position:fixed;z-index:31;transform:translateX(-50%);display:flex;align-items:center;gap:2px;',
    '  flex-wrap:wrap;justify-content:center;width:max-content;max-width:96vw;',
    '  padding:6px;border-radius:10px;background:rgba(7,22,48,.98);border:1px solid rgba(245,194,66,.55);',
    '  box-shadow:0 10px 30px rgba(0,0,0,.45)}',
    '#ed-bar[hidden],#ed-menu[hidden]{display:none}',
    '#ed-bar button{display:flex;align-items:center;justify-content:center;width:28px;height:30px;padding:0;',
    '  border:0;border-radius:7px;background:none;color:#eaf1ff;cursor:pointer;',
    '  font:700 16px Raleway,system-ui,sans-serif}',
    '#ed-bar button:hover:not(:disabled){background:rgba(245,194,66,.22)}',
    '#ed-bar button.on{background:rgba(245,194,66,.34);color:rgb(245,194,66)}',
    '#ed-bar button:disabled{opacity:.35;cursor:default}',
    '#ed-bar button svg{width:22px;height:22px}',
    '#ed-bar .ed-dot{width:23px;height:25px}',
    '#ed-bar .ed-dot svg{width:19px;height:19px}',
    '#ed-bar .ed-kursiv{font-weight:500;font-style:italic;font-family:Georgia,serif}',
    '#ed-bar .ed-unter{text-decoration:underline}',
    '#ed-bar .ed-durch{text-decoration:line-through}',
    '#ed-bar .ed-schrift{width:auto;gap:6px;padding:0 10px;font-weight:500;font-size:14px}',
    '#ed-bar .ed-sep{width:1px;height:20px;margin:0 4px;background:rgba(255,255,255,.18)}',
    '#ed-bar .ed-slot{display:contents}',
    // the Fahrplan's smileys and pictures (svp-fmtbar.js WERKZEUGE) - apple-emoji.js draws the faces
    '#ed-bar .ed-emo{font:400 18px/1 system-ui,sans-serif}',
    '#ed-bar .ed-emo svg{width:20px;height:20px}',
    '#ed-bar .ed-pic img{display:block;width:22px;height:22px;object-fit:cover;border-radius:5px}',
    '#ed-bar .ed-mark span{padding:1px 4px;border-radius:3px;background:rgba(245,194,66,.45);color:#fff;font-size:14px}',
    '#ed-bar .ed-tx{font-size:14px}',
    '#ed-menu{position:fixed;z-index:32;min-width:180px;padding:6px;border-radius:10px;',
    '  background:rgba(7,22,48,.98);border:1px solid rgba(245,194,66,.55);box-shadow:0 10px 30px rgba(0,0,0,.45)}',
    '#ed-menu button{display:block;width:100%;padding:9px 12px;border:0;border-radius:7px;background:none;',
    '  color:#eaf1ff;font-size:16px;text-align:left;cursor:pointer}',
    '#ed-menu button:hover{background:rgba(245,194,66,.22)}',
    '#ed-menu button.on{color:rgb(245,194,66)}',
    '#ov-menu{position:fixed;z-index:30;min-width:190px;padding:6px;border-radius:10px;',
    '  background:rgba(7,22,48,.98);border:1px solid rgba(245,194,66,.55);box-shadow:0 10px 30px rgba(0,0,0,.45)}',
    '#ov-menu button{display:block;width:100%;padding:8px 12px;border:0;border-radius:7px;background:none;',
    '  color:#eaf1ff;font:500 14px Raleway,system-ui,sans-serif;text-align:left;cursor:pointer}',
    '#ov-menu button:hover:not(:disabled){background:rgba(245,194,66,.22)}',
    '#ov-menu button:disabled{opacity:.35;cursor:default}',
    '#ov-menu hr{border:0;border-top:1px solid rgba(255,255,255,.14);margin:5px 8px}',
    '@media print{#nav-edit,#nav-live,#ed-bar{display:none}}'
  ].join('\n');
  document.head.appendChild(css);

  const ICON = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" '
    + 'stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  function navButton(id, icon, after) {
    const b = document.createElement('button');
    b.id = id; b.type = 'button'; b.innerHTML = ICON(icon);
    // mousedown would take the focus from the text being typed and save it on its own - the click does both steps
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    after.after(b);
    return b;
  }
  const nav = document.getElementById('nav');
  // after the H and the laser, so those two stand in the same place on Doc's machine and live
  const anchor = document.getElementById('nav-laser') || document.getElementById('nav-help') || document.getElementById('nav-next') || nav;
  if (!nav) return;                                   // a deck without the footer: no editor controls
  const btn = navButton('nav-edit', '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>', anchor);
  const live = navButton('nav-live', '<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 17.6 8.6 4 4 0 0 1 17 18"/>'
    + '<path d="M12 12v9"/><path d="M9 15l3-3 3 3"/>', btn);
  if (PRES) { btn.hidden = true; live.hidden = true; }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (publishing || busy) return;                  // a text is still being written
    toggle();
  });
  live.addEventListener('click', function (e) {
    e.stopPropagation();
    if (publishing || busy) return;
    // write the open text first, then put the deck live
    (cur ? end(true) : Promise.resolve(true)).then(function (ok) { if (ok && pending) publish(); });
  });

  function label() {
    if (PRES) return;
    btn.title = on ? 'Bearbeiten beenden (E)' : 'Texte bearbeiten (E)';
    btn.setAttribute('aria-label', btn.title);
    live.hidden = !(pending || dirty || publishing);
    live.disabled = publishing;
    live.title = publishing ? 'Wird live gestellt …' : 'Änderungen speichern und live stellen (docalvers.de)';
    live.setAttribute('aria-label', live.title);
  }
  label();

  function publish() {
    publishing = true; label();
    fetch('/__deck/publish', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ deck: DECK }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status); return j; }); })
      .then(function (j) {
        pending = j.pending;
        msg(j.files.length ? 'Live gestellt (' + j.commit + ') – auf docalvers.de in 1–2 Minuten' : 'Schon live – nichts zu tun');
      })
      .catch(function (err) { msg(/fetch/i.test(err.message) ? 'Nicht live gestellt: serve.py antwortet nicht' : err.message); })
      .finally(function () { publishing = false; label(); });
  }

  // the deck's own message box (#linkmsg in deck.css), so the editor speaks in the same voice
  function msg(t) {
    let b = document.getElementById('linkmsg');
    if (!b) {
      b = document.createElement('div'); b.id = 'linkmsg'; b.setAttribute('role', 'status');
      document.body.appendChild(b);
    }
    // under the toolbar, never over it (Doc, 23.09.2026: "mindestens UNTER die Toolbar")
    const r = !tools.hidden && tools.getBoundingClientRect();
    b.style.top = r && r.height ? Math.round(r.bottom + 10) + 'px' : '';
    b.textContent = t; b.classList.remove('probe'); b.hidden = false;   // the screen probe's look must not stick
    clearTimeout(tt); tt = setTimeout(function () { b.hidden = true; }, 4500);
  }

  // a line's square follows the size of its first letters (deck.js deckLead) - while typing and once written
  const lead = el => { if (window.deckLead && el.matches('p.line')) window.deckLead(el); };
  // a number that names something (Beweis 1) back in the text's font (deck.js deckNr) - once written, never while typing
  const nr = el => { if (window.deckNr) window.deckNr(el); };

  function tex(el) {
    if (!window.katex) return;
    el.querySelectorAll('.tex').forEach(function (t) {
      try { katex.render(t.dataset.tex, t, { throwOnError: false, displayMode: false }); }
      catch (err) { t.textContent = t.dataset.tex; }
    });
  }

  // ---------------------------------------------------------------- markup ---
  // The browser's copy of tools/pptx/deck_markup.py, with one difference: a formula stays the text
  // $...$ that Doc types, everything else is SHOWN instead of spelled out - bold reads as bold, not as
  // '**bold**' (Doc, 22.09.2026: "die markups moechte ich eigentlich nicht (ausser LaTeX - logisch)").
  // What travels back to the server is markup again, so the file keeps the shape html_deck.py writes.
  const B0 = String.fromCharCode(2), B1 = String.fromCharCode(3);   // a **...** around a formula, kept through the split at $
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // a line break the browser leaves at either end (Shift-Enter at the end writes two) is none of the file's
  const clean = s => s.replace(/\s*\n\s*/g, ' ').replace(/\s*<nl>\s*/g, '<nl>').replace(/^(?:<nl>)+|(?:<nl>)+$/g, '').trim();

  function inline(part) {
    return esc(part)
      .replace(/\*\*((?:[^*]|\*(?!\*))+?)\*\*/g, '<b>$1</b>')   // a lone * may sit inside: **COUNT(*)**
      .replace(/&lt;(\/?)([bius])&gt;/g, '<$1$2>')
      .replace(/&lt;([cfmz][1-9]|g[1-3])&gt;/g, '<span class="$1">')   // g1-g3: the cells of an aligned equation (deck.css .gleich)
      .replace(/&lt;\/(?:[cfmz][1-9]|g[1-3])&gt;/g, '</span>')
      .replace(/&lt;emo:([a-z0-9-]+)\.(webp|png)&gt;/g, '<img class="emo" src="../svp/emo/$1.$2" alt="$1">')
      .replace(/&lt;nl&gt;/g, '<br>');                // a line break inside a line (deck_markup.py)
  }

  function srcToHtml(src) {
    if (src.indexOf('$') < 0) return inline(src);
    const t = src.replace(/\*\*((?:[^*$]|\*(?!\*)|\$[^$]*\$)+?)\*\*/g,
      function (m, g) { return g.indexOf('$') >= 0 ? B0 + g + B1 : m; });
    return t.split(/(\$[^$]*\$)/).map(function (part, i) { return i % 2 ? esc(part) : inline(part); })
      .join('').split(B0).join('<b>').split(B1).join('</b>');
  }

  // a colour is <c1>..<c9>, a typeface <f1>..<f4>, a type size <z1>..<z9>, the marker <m1> - one span each, so a word
  // can carry all of them
  function kindOf(n, k) {
    if (n.nodeType !== 1 || !n.classList) return '';
    for (let i = 0; i < n.classList.length; i++) {
      const c = n.classList[i];
      if (c.length === 2 && c[0] === k && c[1] >= '1' && c[1] <= '9') return c;
    }
    return '';
  }

  // The way back: <b>, <i> and <c2> are what deck_markup reads. Whatever the browser invented while
  // typing (a stray <span style>, a <div>, a <font>) falls away and its text stays - the file only ever
  // holds the four things the deck knows.
  function htmlToSrc(node) {
    let out = '';
    node.childNodes.forEach(function (n) {
      if (n.nodeType === 3) { out += n.nodeValue; return; }
      if (n.nodeType !== 1) return;
      if (n.nodeName === 'BR') { out += '<nl>'; return; }   // clean() drops the ones the browser adds at the ends
      if (n.nodeName === 'IMG') {                     // one of the Fahrplan's pictures - any other picture falls away
        const m = n.classList.contains('emo') && /^\.\.\/svp\/emo\/([a-z0-9-]+\.(?:webp|png))$/.exec(n.getAttribute('src') || '');
        if (m) out += '<emo:' + m[1] + '>';
        return;
      }
      const inner = htmlToSrc(n);
      if (!inner) return;
      const c = kindOf(n, 'c') || kindOf(n, 'f') || kindOf(n, 'z') || kindOf(n, 'm') || kindOf(n, 'g');
      const t = n.nodeName;
      if (!inner.trim()) out += inner;                // nothing but blanks: no tag around it
      else if (c) out += '<' + c + '>' + inner + '</' + c + '>';
      else if (t === 'B' || t === 'STRONG') out += '<b>' + inner + '</b>';
      else if (t === 'I' || t === 'EM') out += '<i>' + inner + '</i>';
      else if (t === 'U' || t === 'INS') out += '<u>' + inner + '</u>';
      else if (t === 'S' || t === 'STRIKE' || t === 'DEL') out += '<s>' + inner + '</s>';
      else out += inner;
    });
    return out;
  }

  // ------------------------------------------------------------- Werkzeuge ---
  // Over the slide, for as long as edit mode is on (Doc, 22.09.2026: "Werkzeuge oben ueber der Folie:
  // Farben etc."). The three colours are the deck's own (deck.css .c1/.c2/.c3), so a coloured word on a
  // slide looks like every other accent in the house.
  const DOT = f => '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="' + f + '"/></svg>';
  const CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" '
    + 'stroke-linejoin="round" aria-hidden="true" style="width:13px;height:13px"><path d="M6 9l6 6 6-6"/></svg>';
  const VAR = { c1: 'orange', c2: 'red', c3: 'green', c4: 'blue', c5: 'teal',
                c6: 'violet', c7: 'magenta', c8: 'brown', c9: 'slate' };
  const NODOT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'
    + '<circle cx="12" cy="12" r="8"/><path d="M6.3 17.7L17.7 6.3"/></svg>';
  // The nine colours are deck.css .c1-.c9, the four typefaces .f1-.f4 - one place for the look, here only
  // the buttons. Keep both lists in step with the stylesheet, or a word would carry a class nobody draws.
  const TONE = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9'];
  const NAME = { c1: 'Orange', c2: 'Rot', c3: 'Gruen', c4: 'Blau', c5: 'Petrol',
                 c6: 'Violett', c7: 'Magenta', c8: 'Braun', c9: 'Grau' };
  const FONTS = [
    ['f0', 'Wie die Folie', ''],
    ['f1', 'Raleway', 'Raleway,system-ui,sans-serif'],
    ['f2', 'Orbitron', 'Orbitron,system-ui,sans-serif'],
    ['f3', 'Times', '"Times New Roman",Times,Georgia,serif'],
    ['f4', 'Menlo', 'Menlo,Consolas,monospace']
  ];
  // Lucide "indent-increase" / "indent-decrease" (ISC) - as in the Fahrplan's bar (svp-fmtbar.js)
  const INDENT = a => ICON('<path d="M21 5H11"/><path d="M21 12H11"/><path d="M21 19H11"/><path d="' + a + '"/>');
  // In the Fahrplan's order - smileys, marks, sizes, colours, marker, Tx, indent (Doc, 05.10.2026: "in Fahrplan haben
  // wir ein großes Edit-Menü. Versuch mal alles, was dort ist, auch hierher zu bringen, aber die Farben, die wir hier
  // haben"). A 'slot:' entry is a place others fill: the smileys once svp-fmtbar.js is here, the sizes (deck-label.js).
  const TOOLS = [
    ['slot:emos'],
    null,
    ['bold', 'F', '', 'Fett (' + K + 'B)'],
    ['italic', 'K', 'ed-kursiv', 'Kursiv (' + K + 'I)'],
    ['underline', 'U', 'ed-unter', 'Unterstrichen (' + K + 'U)'],
    ['strikeThrough', 'S', 'ed-durch', 'Durchgestrichen'],
    null,
    ['slot:size'],
    null
  ].concat(TONE.map(function (c) { return [c, '', 'ed-dot', NAME[c]]; }),
           [['c0', '', 'ed-dot', 'Farbe weg'], null,
            ['marker', '', 'ed-mark', 'Marker'],
            ['clear', 'Tx', 'ed-tx', 'Formatierung entfernen'],
            null,
            ['in', '', '', 'Einrücken (Tab)'],
            ['out', '', '', 'Ausrücken (Shift+Tab)'],
            null,
            ['slot:align'],                          // left / centred / right for a text box (deck-label.js)
            null,
            ['schrift', 'Aa', 'ed-schrift', 'Schrift waehlen']]);

  const tools = document.createElement('div');
  tools.id = 'ed-bar';
  tools.hidden = true;
  function toolButton(t) {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.cmd = t[0]; b.title = t[3]; b.setAttribute('aria-label', t[3]);
    b.className = t[2] || '';
    if (t[0] === 'schrift') b.innerHTML = '<span>Aa</span>' + CHEV;
    else if (t[0] === 'marker') b.innerHTML = '<span>M</span>';
    else if (t[0] === 'in' || t[0] === 'out') b.innerHTML = INDENT(t[0] === 'in' ? 'm3 8 4 4-4 4' : 'm7 8-4 4 4 4');
    else if (t[1]) b.textContent = t[1];
    else b.innerHTML = t[0] === 'c0' ? NODOT : DOT('var(--' + VAR[t[0]] + ')');
    // mousedown would take the caret out of the text and save it on its own - the click does the work
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      if (t[0] === 'schrift') fontMenu(b); else { closeFonts(); apply(t[0]); }
    });
    return b;
  }
  TOOLS.forEach(function (t) {
    if (!t) { const sep = document.createElement('span'); sep.className = 'ed-sep'; tools.appendChild(sep); return; }
    if (t[0].indexOf('slot:') === 0) {
      const slot = document.createElement('span'); slot.className = 'ed-slot'; slot.dataset.slot = t[0].slice(5);
      tools.appendChild(slot);
      return;
    }
    tools.appendChild(toolButton(t));
  });
  if (!PRES) document.body.appendChild(tools);

  // The Fahrplan's smileys and pictures come from its own list (HTML/svp/svp-fmtbar.js WERKZEUGE), so one added there
  // shows up here too. A smiley is typed as its character; a picture goes in as <emo:kuh.webp> (deck_markup.py).
  // Doc, 01.10.2026: the division sign is drawn, its glyph sat off centre - Lucide "divide" (ISC), as there.
  const DRAWN = { '÷': ICON('<circle cx="12" cy="6" r="1"/><path d="M5 12h14"/><circle cx="12" cy="18" r="1"/>') };
  function emoButton(html, cls, title, fn) {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.cmd = 'emo'; b.className = cls; b.title = title; b.setAttribute('aria-label', title);
    b.innerHTML = html;
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function (e) {
      e.stopPropagation(); closeFonts();
      if (!cur || busy) { msg('Erst einen Text anklicken - dann kommt es an die Stelle des Cursors'); return; }
      cur.el.focus(); fn(); if (cur.input) cur.input(); state();
    });
    return b;
  }
  function fahrplan(W) {
    const slot = tools.querySelector('[data-slot=emos]');
    if (!slot || !W) return;
    (W.emojis || []).forEach(function (e) {
      slot.appendChild(emoButton(DRAWN[e] || '<span>' + e + '</span>', 'ed-emo', e + ' einfügen',
        function () { document.execCommand('insertText', false, e); }));
    });
    (W.bilder || []).forEach(function (p) {
      const m = /^\/svp\/emo\/([a-z0-9-]+\.(?:webp|png))$/.exec(p[0]);   // only our own folder, as deck_markup._EMO
      if (!m) return;
      slot.appendChild(emoButton('<img src="' + p[0] + '" alt="">', 'ed-pic', p[1] + ' einfügen', function () {
        document.execCommand('insertHTML', false, srcToHtml('<emo:' + m[1] + '>'));
      }));
    });
    state(); place();
  }
  if (!PRES) {
    if (window.svpFmtBar) fahrplan(window.svpFmtBar.WERKZEUGE);
    else {
      const fp = document.createElement('script');
      fp.src = '/svp/svp-fmtbar.js';
      fp.onload = function () { if (window.svpFmtBar) fahrplan(window.svpFmtBar.WERKZEUGE); };
      fp.onerror = function () { fp.remove(); };
      document.head.appendChild(fp);
    }
  }

  // the typefaces sit in a little list instead of the row: each entry is set in its own face, so Doc
  // picks what he sees (Doc, 22.09.2026: "Fonts ... Raleway Times etc.")
  let fonts = null;
  function closeFonts() { if (fonts) { fonts.remove(); fonts = null; } }
  function fontMenu(anchorBtn) {
    if (fonts) { closeFonts(); return; }
    if (!cur || busy) { msg('Erst einen Text anklicken - dann wirken die Werkzeuge'); return; }
    fonts = document.createElement('div');
    fonts.id = 'ed-menu';
    const now = here('f');
    FONTS.forEach(function (f) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = f[1];
      if (f[2]) b.style.fontFamily = f[2];
      if ((now || 'f0') === f[0]) b.classList.add('on');
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.addEventListener('click', function (e) { e.stopPropagation(); closeFonts(); apply(f[0]); });
      fonts.appendChild(b);
    });
    document.body.appendChild(fonts);
    const r = anchorBtn.getBoundingClientRect(), m = fonts.getBoundingClientRect();
    fonts.style.left = Math.max(8, Math.min(r.left, innerWidth - m.width - 8)) + 'px';
    fonts.style.top = Math.min(r.bottom + 6, innerHeight - m.height - 8) + 'px';
  }

  function place() {
    const d = document.getElementById('deck');
    if (!d || tools.hidden) return;
    const r = d.getBoundingClientRect();
    tools.style.maxWidth = Math.round(Math.min(innerWidth * 0.98, Math.max(r.width, 640))) + 'px';
    tools.style.left = Math.round(r.left + r.width / 2) + 'px';
    tools.style.top = Math.max(8, Math.round(r.top - tools.offsetHeight - 12)) + 'px';
  }
  addEventListener('resize', place);

  function unwrap(el) {
    const p = el.parentNode;
    while (el.firstChild) p.insertBefore(el.firstChild, el);
    p.removeChild(el);
  }
  function covers(r, el) {                            // does the selection hold this element whole?
    const a = document.createRange();
    a.selectNodeContents(el);
    return r.compareBoundaryPoints(Range.START_TO_START, a) <= 0
        && r.compareBoundaryPoints(Range.END_TO_END, a) >= 0;
  }

  // what the selection already carries of this kind ('c' or 'f'), read from the caret upwards
  function here(kind) {
    if (!cur) return '';
    const sel = getSelection();
    const n = sel.rangeCount ? sel.getRangeAt(0).commonAncestorContainer : null;
    for (let p = n; p && p !== cur.el; p = p.parentNode) { const c = kindOf(p, kind); if (c) return c; }
    return '';
  }

  // One span of this kind around the selection, and only one: an older one inside it goes, and one that
  // wrapped the selection from outside goes too - otherwise "Farbe weg" would leave the outer one behind.
  // Colour and typeface are separate kinds, so setting a colour never throws the typeface away.
  function wrap(kind, cls) {
    const sel = getSelection();
    if (!sel.rangeCount || sel.isCollapsed) { msg('Erst ein Stueck Text markieren'); return; }
    const r = sel.getRangeAt(0);
    if (!cur.el.contains(r.commonAncestorContainer)) return;
    let outer = null;
    for (let p = r.commonAncestorContainer; p && p !== cur.el; p = p.parentNode) {
      if (kindOf(p, kind) && covers(r, p)) { outer = p; break; }
    }
    const frag = r.extractContents();
    frag.querySelectorAll('span').forEach(function (sp) { if (kindOf(sp, kind)) unwrap(sp); });
    let first = frag.firstChild, last = frag.lastChild;
    if (cls) {
      const sp = document.createElement('span');
      sp.className = cls;
      sp.appendChild(frag);
      r.insertNode(sp);
      first = last = sp;
    } else {
      r.insertNode(frag);
    }
    if (outer && outer.parentNode) unwrap(outer);
    if (first && last && first.parentNode) {
      const nr = document.createRange();
      nr.setStartBefore(first); nr.setEndAfter(last);
      sel.removeAllRanges(); sel.addRange(nr);
    }
  }

  // Type size of the marked words - the small and big A in the bar (deck-label.js) step through deck.css .z1-.z9
  // (Doc, 05.10.2026: "das, was selektiert ist, soll größer gemacht werden ... So wie es immer ist"). Nothing marked:
  // the whole open text. The text's own size sits between z4 and z5 and carries no class. A size span never sits
  // inside another one - em on em would multiply - so the marked words are lifted out of the one around them first.
  const SIZES = ['z1', 'z2', 'z3', 'z4', '', 'z5', 'z6', 'z7', 'z8', 'z9'];
  function firstText(r) {                             // the first letter the range holds: whose size the A buttons show
    const w = document.createTreeWalker(cur.el, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) if (n.nodeValue.trim() && r.intersectsNode(n)) return n;
    return null;
  }
  function sizeOf(n) {                                // the size class a node carries, read upwards to the open text
    for (let p = n; p && p !== cur.el; p = p.parentNode) { const z = kindOf(p, 'z'); if (z) return z; }
    return '';
  }
  function lift(r, kind) {                            // the range out of the span of this kind around it; before and after keep it
    let p = r.commonAncestorContainer;
    while (p && p !== cur.el && !kindOf(p, kind)) p = p.parentNode;
    if (!p || p === cur.el) return;
    const a = document.createRange(), b = document.createRange();
    a.setStart(r.endContainer, r.endOffset); a.setEnd(p, p.childNodes.length);
    const after = a.extractContents();                 // the end first: the start's offsets stay as they are
    b.setStart(p, 0); b.setEnd(r.startContainer, r.startOffset);
    const before = b.extractContents();
    if (after.textContent) { const s = p.cloneNode(false); s.appendChild(after); p.after(s); }
    if (before.textContent) { const s = p.cloneNode(false); s.appendChild(before); p.before(s); }
    const first = p.firstChild, last = p.lastChild;   // p holds just the marked words now: they step out of it
    unwrap(p);
    if (first) { r.setStartBefore(first); r.setEndAfter(last); }
  }
  function size(d) {
    if (!cur || busy) return false;
    cur.el.focus();
    const sel = getSelection();
    if (!sel.rangeCount || !cur.el.contains(sel.getRangeAt(0).commonAncestorContainer)) return false;
    if (sel.isCollapsed) {
      const all = document.createRange(); all.selectNodeContents(cur.el);
      sel.removeAllRanges(); sel.addRange(all);
    }
    const r = sel.getRangeAt(0), t = firstText(r);
    if (!t) { msg('Erst ein Stueck Text markieren'); return false; }
    const now = SIZES.indexOf(sizeOf(t));
    const next = SIZES[Math.max(0, Math.min(SIZES.length - 1, now + d))];
    lift(r, 'z');
    sel.removeAllRanges(); sel.addRange(r);
    wrap('z', next);
    // a size span cut open at a text's edge leaves an empty shell behind - nothing the file should see
    cur.el.querySelectorAll('span').forEach(function (sp) { if (kindOf(sp, 'z') && !sp.textContent) sp.remove(); });
    if (cur.input) cur.input();
    state();
    return true;
  }
  function sizePx() {                                 // what the A buttons show: the size they will step from, in px
    if (!cur) return 0;
    const sel = getSelection();
    let r = sel.rangeCount && !sel.isCollapsed ? sel.getRangeAt(0) : null;
    if (!r) { r = document.createRange(); r.selectNodeContents(cur.el); }   // nothing marked: the whole text, as size()
    const t = firstText(r);
    return parseFloat(getComputedStyle(t ? t.parentNode : cur.el).fontSize) || 0;
  }

  const MARKS = ['bold', 'italic', 'underline', 'strikeThrough'];

  // nothing marked: the whole open text (as the sizes do)
  function marked() {
    const sel = getSelection();
    if (!sel.rangeCount || !cur.el.contains(sel.getRangeAt(0).commonAncestorContainer)) return null;
    if (sel.isCollapsed) { const all = document.createRange(); all.selectNodeContents(cur.el); sel.removeAllRanges(); sel.addRange(all); }
    return sel.getRangeAt(0);
  }
  // the marker as in the Fahrplan (its WERKZEUGE.marker colour, deck.css .m1): on, or off again where it is
  function marker() {
    const sel = getSelection();
    if (!sel.rangeCount || sel.isCollapsed) { msg('Erst ein Stueck Text markieren'); return; }
    const r = sel.getRangeAt(0), off = !!here('m');
    lift(r, 'm'); sel.removeAllRanges(); sel.addRange(r);
    wrap('m', off ? '' : 'm1');
  }
  // Tx: every mark, colour, face, size and marker off the marked words - nothing marked: the whole text
  function clear() {
    if (!marked()) return;
    try { document.execCommand('removeFormat'); } catch (e) { }   // b, i, u, s
    const sel = getSelection();
    if (!sel.rangeCount || sel.isCollapsed) return;
    ['c', 'f', 'z', 'm'].forEach(function (k) {
      const r = sel.getRangeAt(0);
      lift(r, k); sel.removeAllRanges(); sel.addRange(r);
      wrap(k, '');
    });
    cur.el.querySelectorAll('span').forEach(function (sp) { if (!sp.textContent && !sp.querySelector('img')) sp.remove(); });
  }

  function apply(what) {
    if (!cur || busy) { msg('Erst einen Text anklicken - dann wirken die Werkzeuge'); return; }
    if (what === 'in' || what === 'out') { level(what); return; }
    cur.el.focus();
    if (what === 'marker') marker();
    else if (what === 'clear') clear();
    else if (MARKS.indexOf(what) >= 0) {
      try { document.execCommand('styleWithCSS', false, false); } catch (e) { }   // <b>, not <span style>
      document.execCommand(what);
    } else {
      wrap(what[0], what[1] === '0' ? '' : what);     // c0 / f0 take the colour or the typeface off again
    }
    if (cur.input) cur.input();
    state();
  }

  // which tools are on right now - lit while the selection carries them. Never greyed out: in edit mode the bar stands
  // there in full (Doc, 05.10.2026: "Du zeigst die manchmal grayed out. Wenn man im Edit-Modus ist, zeigt sie richtig
  // bitte. Voll") - a click with no text open says what to do first (apply(), level(), the smileys).
  function state() {
    const open = !!cur && !busy;
    tools.querySelectorAll('button').forEach(function (b) {
      if (b.dataset.own) return;                     // not ours: it says itself when it is on (deck-label.js's type size)
      const c = b.dataset.cmd;
      let act = false;
      if (open && MARKS.indexOf(c) >= 0) { try { act = document.queryCommandState(c); } catch (e) { } }
      if (open && /^c[1-9]$/.test(c)) act = here('c') === c;
      if (open && c === 'schrift') act = !!here('f');
      if (open && c === 'marker') act = !!here('m');
      b.classList.toggle('on', act);
    });
    document.dispatchEvent(new Event('deck-edit-state'));   // a text opened, closed or marked: deck-label.js's size number
  }
  document.addEventListener('selectionchange', function () { if (on && !PRES) state(); });

  function source(file) {
    return fetch('/__deck/source?deck=' + encodeURIComponent(file), { cache: 'no-store' })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status); return j; }); });
  }
  function load() {
    const aus = [...new Set(slides.filter(function (sl) { return sl.hasAttribute('data-aus'); })
      .map(function (sl) { return sl.getAttribute('data-aus').split('#')[0]; }))];
    // a vorspann file that does not answer leaves only its slides alone, not the deck
    return Promise.all([source(DECK)].concat(aus.map(function (f) { return source(f).catch(function () { return null; }); })))
      .then(function (maps) {
        const m = maps[0], from = {};
        aus.forEach(function (f, k) { from[f] = maps[k + 1]; });
        if (m.mtime > known + 1) throw new Error('Die Datei ist neuer als diese Seite – bitte neu laden (Cmd-Shift-R).');
        if (m.slides.length !== slides.length) throw new Error('Folienzahl passt nicht zur Datei – bitte neu laden.');
        selector = m.selector; pending = m.pending; AUS = aus;
        document.querySelectorAll('[data-ed]').forEach(function (el) { el.removeAttribute('data-ed'); });
        let skipped = 0;
        slides.forEach(function (sl, i) {
          let src = m.slides[i], to = null;
          if (sl.hasAttribute('data-aus')) {          // filled from its own file (deck.js): its texts are written there
            const ref = sl.getAttribute('data-aus').split('#'), f = from[ref[0]], k = (+ref[1] || 1) - 1;
            if (!f || !f.slides[k]) { skipped++; return; }
            src = f.slides[k]; to = { deck: ref[0], slide: k };
          }
          const els = sl.querySelectorAll(m.selector);
          if (els.length !== src.length) { skipped++; return; }   // counted differently: leave this slide alone
          els.forEach(function (el, n) {
            if (src[n] === null) return;
            el.dataset.ed = i + ':' + n;               // where it stands on this page (the overview's copies)
            SRC.set(el, src[n]);
            if (to) ADDR.set(el, { deck: to.deck, slide: to.slide, n: n }); else ADDR.delete(el);
          });
        });
        return skipped;
      });
  }

  function toggle() {
    if (on) {
      if (cur) end(true);
      on = false; root.classList.remove('deck-edit'); label();
      tools.hidden = true; closeFonts();
      document.dispatchEvent(new Event('deck-edit-off'));
      return;
    }
    load().then(function (skipped) {
      on = true; root.classList.add('deck-edit'); label();
      if (!PRES) { tools.hidden = false; place(); state(); }
      document.dispatchEvent(new Event('deck-edit-on'));
      // no welcome note any more - the bar is there to be seen, the keys stand in the help (Doc, 23.09.2026:
      // "dieser Erklärtext soll raus"). A skipped slide is real news and still says so.
      if (skipped) msg(skipped + ' Folie(n) lassen sich nicht bearbeiten – der Rest schon.');
    }).catch(function (err) {
      msg('Bearbeiten geht nicht: ' + (/fetch/i.test(err.message) ? 'serve.py antwortet nicht' : err.message));
    });
  }

  // one step back (or forward) on the server, then the page shows the file as it is now - back in edit mode, same slide
  function undo(redo) {
    if (busy || publishing) return;
    busy = true;
    fetch('/__deck/undo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ deck: DECK, redo: !!redo, also: AUS }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status); return j; }); })
      .then(function (j) {
        try { sessionStorage.setItem('deck-edit-resume', (redo ? 'Wiederhergestellt: ' : 'Rückgängig: ') + (j.what || 'Änderung')); } catch (e) { }
        location.reload();
      })
      .catch(function (err) { msg(/fetch/i.test(err.message) ? 'serve.py antwortet nicht' : err.message); })
      .finally(function () { busy = false; });
  }

  // our own write is no reason for live reload (tools/live_reload.py) to reload the page
  const rebase = () => { try { if (window.__liveReload) window.__liveReload.rebase(); } catch (e) { } };

  // x, y: where the click landed - the caret goes there, not to the end (Doc, 29.10.2026: "Ich möchte den aber bitte
  // unbedingt immer da haben, wo ich auch wirklich reinklicke")
  function begin(el, x, y) {
    cur = { el: el, html: el.innerHTML, src: SRC.get(el), open: '', blur: null, input: null, paste: null };
    el.classList.add('ed-on');
    // the text as it reads, not as it is spelled: bold is bold, a colour is a colour, only $...$ stays text
    el.innerHTML = srcToHtml(cur.src);
    cur.open = el.innerHTML;                          // untouched means nothing to save - the file stays byte for byte
    el.setAttribute('contenteditable', 'true');
    cur.blur = function () { if (cur && cur.el === el && document.hasFocus()) end(true); };   // not when Doc only switches apps
    // the button turns to "Änderungen speichern" with the first typed letter, not only after Enter (Doc, 17.09.2026)
    cur.input = function () { dirty = !!cur && el.innerHTML !== cur.open; lead(el); label(); };
    // what is pasted comes in as plain text - a deck knows four kinds of markup, not a web page's worth
    cur.paste = function (e) {
      e.preventDefault();
      const cb = e.clipboardData || window.clipboardData;
      document.execCommand('insertText', false, clean(cb ? cb.getData('text/plain') || '' : ''));
    };
    el.addEventListener('blur', cur.blur);
    el.addEventListener('input', cur.input);
    el.addEventListener('paste', cur.paste);
    el.focus();
    let r = null;
    if (x !== undefined) {                            // the source view is laid out anew: ask it where that point is now
      if (document.caretRangeFromPoint) r = document.caretRangeFromPoint(x, y);
      else if (document.caretPositionFromPoint) {
        const p = document.caretPositionFromPoint(x, y);
        if (p) { r = document.createRange(); r.setStart(p.offsetNode, p.offset); }
      }
      if (r && !el.contains(r.startContainer)) r = null;
    }
    if (!r) { r = document.createRange(); r.selectNodeContents(el); r.collapse(false); }   // no point: at the end, as before
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    state();
  }

  // keep: write what was typed; otherwise put the rendered text back as it was.
  // Resolves true once the text is written (or had nothing to write), false when it was dropped or failed.
  function end(keep) {
    if (!cur || busy) return Promise.resolve(false);
    const c = cur, el = c.el;
    // a bullet Enter made and nothing was typed into: gone again, no empty square left on the slide
    if (FRESH.has(el) && !clean(htmlToSrc(el))) { FRESH.delete(el); line('del'); return Promise.resolve(false); }
    FRESH.delete(el);
    // an untouched text goes back as it came: never let <b> and ** argue about the same word
    const text = el.innerHTML === c.open ? c.src : clean(htmlToSrc(el));
    el.removeEventListener('blur', c.blur);
    el.removeEventListener('input', c.input);
    el.removeEventListener('paste', c.paste);
    el.removeAttribute('contenteditable');
    if (!keep || text === c.src) {
      el.innerHTML = c.html; lead(el); el.classList.remove('ed-on'); cur = null; dirty = false; label(); state();
      return Promise.resolve(keep);
    }
    const at = el.dataset.ed.split(':').map(Number), to = where(el);
    busy = true; el.classList.add('ed-busy');
    return fetch('/__deck/save', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deck: to.deck, slide: to.slide, n: to.n, old: c.src, new: text })
    })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status); return j; }); })
      .then(function (j) {
        el.innerHTML = j.html; tex(el); lead(el); nr(el); SRC.set(el, j.src); took(j, to); rebase();
        const tile = document.querySelectorAll('#overview .ov-thumb')[at[0]];   // the overview keeps copies
        const copy = tile && tile.querySelectorAll(selector)[at[1]];
        if (copy) { copy.innerHTML = j.html; tex(copy); lead(copy); nr(copy); }
        el.classList.remove('ed-on'); cur = null; dirty = false;
        msg('Gespeichert – live erst mit „Änderungen speichern“'); label(); state();
        return true;
      })
      .catch(function (err) {                          // the typed text stays in the box - nothing is lost, Esc drops it
        el.innerHTML = srcToHtml(text);
        el.setAttribute('contenteditable', 'true');
        el.addEventListener('blur', c.blur);
        el.addEventListener('input', c.input);
        el.addEventListener('paste', c.paste);
        msg('Nicht gespeichert: ' + (/fetch/i.test(err.message) ? 'serve.py antwortet nicht' : err.message));
        return false;
      })
      .finally(function () { busy = false; el.classList.remove('ed-busy'); });
  }

  // the change deck_edit.line made in the file, once more on a slide or its overview copy; returns the copy
  function restructure(box, n, op, own, g) {
    const el = box.querySelectorAll(selector)[n];
    if (!el) return null;
    if (own) box.querySelectorAll('.step').forEach(function (s) {
      if (+s.dataset.g > g) s.dataset.g = +s.dataset.g + (op === 'dup' ? 1 : -1);
    });
    if (op === 'del') { el.remove(); return null; }
    const copy = el.cloneNode(true);
    copy.classList.remove('ed-on', 'ed-busy');
    copy.removeAttribute('data-ed');
    if (own) copy.dataset.g = g + 1;
    el.after(copy);
    return copy;
  }

  // Cmd-D: the open line once more right below it, ready to type over; Cmd-Backspace: the open line is gone.
  // A copy is silent in Solita's reading (Doc, 17.09.2026: "erst mal nix").
  function line(op) {
    if (!cur || busy) return;
    const el = cur.el;
    if (!el.matches('p.line, p.col')) { msg('Kopieren und Löschen geht nur bei Aufzählungszeilen.'); return; }
    // copy: what was typed is saved first; remove: what was typed goes with the line
    end(op === 'dup').then(function (ok) {
      if (op === 'dup' && !ok) return;               // not saved - the message says why, nothing is copied
      const at = el.dataset.ed.split(':').map(Number), to = where(el);
      busy = true; el.classList.add('ed-busy');
      return fetch('/__deck/line', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deck: to.deck, slide: to.slide, n: to.n, old: SRC.get(el), op: op })
      })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status); return j; }); })
        .then(function (j) {
          took(j, to); rebase();
          const copy = restructure(slides[at[0]], at[1], op, j.own, j.g);
          const tile = document.querySelectorAll('#overview .ov-thumb')[at[0]];
          if (tile) restructure(tile, at[1], op, j.own, j.g);
          return load().then(function () {
            label();
            if (copy && !copy.dataset.ed) { msg('Neu laden (Cmd-Shift-R), dann geht es weiter.'); return; }
            if (copy) { el.classList.remove('ed-busy'); busy = false; begin(copy); }
            msg((op === 'dup' ? 'Zeile kopiert' : 'Zeile gelöscht') + (j.narration ? ' – für Solita einmal neu laden' : ''));
          });
        })
        .catch(function (err) {
          msg((op === 'dup' ? 'Nicht kopiert: ' : 'Nicht gelöscht: ') + (/fetch/i.test(err.message) ? 'serve.py antwortet nicht' : err.message));
        })
        .finally(function () { busy = false; el.classList.remove('ed-busy'); });
    });
  }

  // Enter in a bullet line, as in PowerPoint: what stands before the caret stays, the rest becomes a new line right
  // below on the same level, open with the caret at its start (Doc, 29.10.2026: "Wenn ich also irgendwo einen Return
  // mache, soll ein neuer Bullet Point entstehen"). One write in the file (deck_edit.line "split"), so one Cmd-Z.
  // Anything else - a title, a cell, a label - Enter writes and closes as before.
  const FRESH = new WeakSet();                        // lines Enter made: left empty, they go again (end)
  function split() {
    if (!cur || busy) return;
    const c = cur, el = c.el, s = getSelection();
    if (!el.matches('p.line, p.col') || !s.rangeCount || !el.contains(s.getRangeAt(0).startContainer)) { end(true); return; }
    const r = s.getRangeAt(0);
    const half = function (first) {                   // the text before / after the caret, its bold and colours kept
      const h = document.createRange(); h.selectNodeContents(el);
      if (first) h.setEnd(r.startContainer, r.startOffset); else h.setStart(r.endContainer, r.endOffset);
      const box = document.createElement('div'); box.appendChild(h.cloneContents());
      return clean(htmlToSrc(box));
    };
    const head = half(true), tail = half(false);
    if (!head && !tail && FRESH.has(el)) { end(true); return; }   // Enter on a new empty bullet: done, it goes again
    const at = el.dataset.ed.split(':').map(Number), to = where(el);
    busy = true; el.classList.add('ed-busy');
    fetch('/__deck/line', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deck: to.deck, slide: to.slide, n: to.n, old: c.src, op: 'split', head: head, tail: tail })
    })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status); return j; }); })
      .then(function (j) {
        el.removeEventListener('blur', c.blur);
        el.removeEventListener('input', c.input);
        el.removeEventListener('paste', c.paste);
        el.removeAttribute('contenteditable');
        el.classList.remove('ed-on', 'ed-busy'); FRESH.delete(el); cur = null; dirty = false;
        took(j, to); rebase();
        const put = function (x, html) { if (x) { x.innerHTML = html; tex(x); lead(x); nr(x); } };
        const copy = restructure(slides[at[0]], at[1], 'dup', j.own, j.g);
        put(el, j.html[0]); put(copy, j.html[1]);
        const tile = document.querySelectorAll('#overview .ov-thumb')[at[0]];
        if (tile) { const tc = restructure(tile, at[1], 'dup', j.own, j.g); put(tile.querySelectorAll(selector)[at[1]], j.html[0]); put(tc, j.html[1]); }
        return load().then(function () {
          label();
          if (!copy || !copy.dataset.ed) { msg('Neu laden (Cmd-Shift-R), dann geht es weiter.'); return; }
          busy = false;
          FRESH.add(copy); begin(copy);
          const a = document.createRange(); a.selectNodeContents(copy); a.collapse(true);   // the caret at its start
          const sl = getSelection(); sl.removeAllRanges(); sl.addRange(a);
          msg('Neue Zeile' + (j.narration ? ' – für Solita einmal neu laden' : ''));
        });
      })
      .catch(function (err) {                          // nothing changed in the file - the line stays open as it was
        msg('Nicht geteilt: ' + (/fetch/i.test(err.message) ? 'serve.py antwortet nicht' : err.message));
      })
      .finally(function () { busy = false; el.classList.remove('ed-busy'); });
  }

  // Tab / Shift-Tab and the two indent buttons: a bullet line one level in or out (l0 .. l2, deck_edit.line). What was
  // typed is written first; the line stays open for typing afterwards, as in the Fahrplan.
  function level(op) {
    if (!cur || busy) return;
    const el = cur.el;
    if (!el.matches('p.line')) { msg('Ein- und Ausrücken geht nur bei Aufzählungszeilen.'); return; }
    end(true).then(function (ok) {
      if (!ok) return;
      const at = el.dataset.ed.split(':').map(Number), to = where(el);
      busy = true; el.classList.add('ed-busy');
      return fetch('/__deck/line', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deck: to.deck, slide: to.slide, n: to.n, old: SRC.get(el), op: op })
      })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status); return j; }); })
        .then(function (j) {
          took(j, to); rebase(); label();
          const tile = document.querySelectorAll('#overview .ov-thumb')[at[0]];
          const copy = tile && tile.querySelectorAll(selector)[at[1]];
          [el, copy].forEach(function (x) { if (x) { x.classList.remove('l0', 'l1', 'l2'); x.classList.add('l' + j.level); } });
        })
        .catch(function (err) { msg('Nicht gerückt: ' + (/fetch/i.test(err.message) ? 'serve.py antwortet nicht' : err.message)); })
        .finally(function () { busy = false; el.classList.remove('ed-busy'); begin(el); });
    });
  }

  // Alt-Up / Alt-Down: the open line changes places with the one above or below, as in PowerPoint - the click groups
  // stay with the places, so the slide still builds from the top (Doc, 29.10.2026). The line stays open: press again.
  function move(op) {
    if (!cur || busy) return;
    const el = cur.el;
    if (!el.matches('p.line, p.col')) { msg('Verschieben geht nur bei Aufzählungszeilen.'); return; }
    end(true).then(function (ok) {
      if (!ok) return;
      const at = el.dataset.ed.split(':').map(Number), to = where(el);
      busy = true; el.classList.add('ed-busy');
      return fetch('/__deck/line', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deck: to.deck, slide: to.slide, n: to.n, old: SRC.get(el), op: op })
      })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status); return j; }); })
        .then(function (j) {
          took(j, to); rebase();
          const swap = function (box, n) {               // the same on the slide and on its overview copy
            const all = box.querySelectorAll(selector), x = all[n], y = all[n + (op === 'up' ? -1 : 1)];
            if (!x || !y) return;
            ['g', 'k'].forEach(function (d) {
              const v = x.dataset[d];
              if (v !== undefined && y.dataset[d] !== undefined) { x.dataset[d] = y.dataset[d]; y.dataset[d] = v; }
            });
            if (op === 'up') y.before(x); else y.after(x);
          };
          swap(slides[at[0]], at[1]);
          const tile = document.querySelectorAll('#overview .ov-thumb')[at[0]];
          if (tile) swap(tile, at[1]);
          return load().then(function () {
            label();
            msg('Zeile verschoben' + (j.narration ? ' – Solitas Aufnahmen sind mitgewandert' : ''));
          });
        })
        .catch(function (err) { msg('Nicht verschoben: ' + (/fetch/i.test(err.message) ? 'serve.py antwortet nicht' : err.message)); })
        .finally(function () { busy = false; el.classList.remove('ed-busy'); begin(el); });
    });
  }

  // ---------------------------------------------------------------- slides ---
  // In edit mode the overview (o) is the place where slides are ordered: drag a tile to its new place, or
  // right-click one for hide / show and one step left or right (Doc, 21.09.2026: "in Overview Folien
  // verschieben und ausblenden (rechte Maus)"). Hiding only sets a class, so it happens right here on the
  // page; moving renumbers Solita as well, so the page comes back from the file afterwards.
  const OV = () => window.DeckOverview;
  const TILES = '#overview .ov-cell, #pres .p-cell';
  const cellIndex = c => +c.dataset.i;

  function slideOp(body) {
    if (busy || publishing) return Promise.resolve(false);
    busy = true;
    return fetch('/__deck/slide', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.assign({ deck: DECK }, body))
    })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status); return j; }); })
      .then(function (j) { known = j.mtime; pending = j.pending; rebase(); label(); return j; })
      .catch(function (err) { msg('Ging nicht: ' + (/fetch/i.test(err.message) ? 'serve.py antwortet nicht' : err.message)); return false; })
      .finally(function () { busy = false; });
  }

  function hideSlide(i, hide) {
    slideOp({ index: i, op: hide ? 'hide' : 'show' }).then(function (j) {
      if (!j) return;
      window.DeckSlides.setHidden(i, hide);         // deck window, presenter strip and the other window
      msg(hide ? 'Folie ausgeblendet – die Klasse sieht sie nicht mehr' : 'Folie wieder eingeblendet');
    });
  }

  // the whole page comes back from the file: order, page numbers and Solita's parts all moved with it
  function structure(body, note, where) {
    slideOp(body).then(function (j) {
      if (!j) return;
      try {
        sessionStorage.setItem('deck-edit-resume', note + (j.narration ? ' – Solitas Aufnahmen sind mitgewandert' : ''));
        sessionStorage.setItem('deck-edit-overview', String(typeof j.at === 'number' ? j.at : where));
        sessionStorage.setItem('deck-edit-was', on ? '1' : '0');
      } catch (e) { }
      location.reload();
    });
  }
  function moveSlide(from, to) {
    if (from !== to) structure({ index: from, op: 'move', to: to }, 'Folie verschoben', to);
  }

  // right-click menu on a tile - the deck's own look, Esc or a click beside it closes
  let menu = null;
  function closeMenu() { if (menu) { menu.remove(); menu = null; } }
  function openMenu(x, y, i) {
    closeMenu();
    const last = slides.length - 1;
    const items = [
      [hiddenSlide(i) ? 'Einblenden' : 'Ausblenden', function () { hideSlide(i, !hiddenSlide(i)); }],
      ['Folie einfügen', function () { structure({ index: i, op: 'insert' }, 'Folie eingefügt – Text anklicken', i + 1); }],
      ['Folie kopieren', function () { structure({ index: i, op: 'dup' }, 'Folie kopiert', i + 1); }],
      ['Folie löschen', last > 0 ? function () { structure({ index: i, op: 'del' }, 'Folie gelöscht – ' + K + 'Z holt sie zurück', Math.max(0, i - 1)); } : null],
      null,
      ['Eine nach vorn', i > 0 ? function () { moveSlide(i, i - 1); } : null],
      ['Eine nach hinten', i < last ? function () { moveSlide(i, i + 1); } : null],
      ['An den Anfang', i > 0 ? function () { moveSlide(i, 0); } : null],
      ['Ans Ende', i < last ? function () { moveSlide(i, last); } : null],
    ];
    menu = document.createElement('div');
    menu.id = 'ov-menu';
    items.forEach(function (it) {
      if (!it) { menu.appendChild(document.createElement('hr')); return; }
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = it[0];
      b.disabled = !it[1];
      b.addEventListener('click', function (e) { e.stopPropagation(); closeMenu(); it[1](); });
      menu.appendChild(b);
    });
    document.body.appendChild(menu);
    const r = menu.getBoundingClientRect();          // never off screen
    menu.style.left = Math.min(x, innerWidth - r.width - 8) + 'px';
    menu.style.top = Math.min(y, innerHeight - r.height - 8) + 'px';
  }
  // capture: a click anywhere closes the menu - except inside it, where the entry still has to fire
  addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('#ov-menu')) closeMenu(); }, true);
  addEventListener('click', function (e) {
    if (!e.target.closest || (!e.target.closest('#ed-menu') && !e.target.closest('#ed-bar'))) closeFonts();
  }, true);
  addEventListener('scroll', closeMenu, true);

  // the menu hangs on the overview, not on edit mode: a right-click there is never meant for the browser
  addEventListener('contextmenu', function (e) {
    const cell = e.target.closest && e.target.closest(TILES);
    if (!cell || cell.dataset.i === undefined) return;
    e.preventDefault(); e.stopPropagation();
    openMenu(e.clientX, e.clientY, cellIndex(cell));
  }, true);

  // drag and drop inside the overview: the yellow edge shows where the slide lands
  let from = -1;
  const clearMarks = () => document.querySelectorAll('.ov-before,.ov-after,.ov-drag')
    .forEach(function (c) { c.classList.remove('ov-before', 'ov-after', 'ov-drag'); });
  addEventListener('dragstart', function (e) {
    const cell = e.target.closest && e.target.closest(TILES);
    if (!cell || cell.dataset.i === undefined) return;
    from = cellIndex(cell);
    cell.classList.add('ov-drag');
    try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(from)); } catch (err) { }
  }, true);
  addEventListener('dragover', function (e) {
    if (from < 0) return;
    const cell = e.target.closest && e.target.closest(TILES);
    e.preventDefault();
    try { e.dataTransfer.dropEffect = 'move'; } catch (err) { }
    document.querySelectorAll('.ov-before,.ov-after').forEach(function (c) { c.classList.remove('ov-before', 'ov-after'); });
    if (!cell || cellIndex(cell) === from) return;
    const r = cell.getBoundingClientRect();
    cell.classList.add(e.clientX < r.left + r.width / 2 ? 'ov-before' : 'ov-after');
  }, true);
  addEventListener('drop', function (e) {
    if (from < 0) return;
    const cell = e.target.closest && e.target.closest(TILES);
    e.preventDefault();
    const start = from;
    const before = cell && cell.classList.contains('ov-before');
    clearMarks(); from = -1;
    if (!cell) return;
    const j = cellIndex(cell);
    if (j === start) return;
    // where it lands among the others: before the tile, or right after it
    moveSlide(start, before ? (j > start ? j - 1 : j) : (j > start ? j : j + 1));
  }, true);
  addEventListener('dragend', function () { clearMarks(); from = -1; }, true);

  // pressing in a text opens it at once, so a drag from there marks words as in any text field - the box only moves
  // by its rim (deck-label.js) (Doc, 29.10.2026: "wenn ich klicke und sofort ziehe, soll sich ... Text markieren").
  // A figure's label still opens on the click: dragging it by its words moves it. Links are the click's (below) -
  // except a picture's caption, a link that is a text of its own: it opens for typing, Cmd-click follows it, as in
  // PowerPoint (Doc, 30.10.2026: "kann die Bildunterschrift wieder nicht verändern")
  addEventListener('mousedown', function (e) {
    if (PRES || !on || busy || e.button !== 0 || !e.target.closest || !e.target.closest('#deck')) return;
    const el = e.target.closest('[data-ed]'), a = e.target.closest('a');
    if (!el || el.matches('.pic p.fl') || (a && (a !== el || e.metaKey)) || (cur && cur.el === el)) return;
    if (held && Date.now() - held < 400) return;     // a label was just dragged
    if (cur) end(true);
    if (!cur && !busy) begin(el, e.clientX, e.clientY);
  }, true);

  // capture phase: in edit mode a click on the slide edits and never turns the page
  addEventListener('click', function (e) {
    if (PRES || !on || !e.target.closest || !e.target.closest('#deck')) return;
    e.stopPropagation();
    // a link (picture credits, Wikipedia, the video) opens in a new tab while editing too - the deck stays where it is
    // (Doc, 05.10.2026: "wenn man auf dem Wikipedia-Link klickt, dann wird die Seite nicht geöffnet. Bitte öffnen in
    // einem neuen Tab"); only inside a text open for typing the click is for the caret
    const a = e.target.closest('a');
    if (a) e.preventDefault();
    if (a && a.href && !(cur && cur.el.contains(a))) {
      if (cur) end(true);
      window.open(a.href, '_blank', 'noopener');
      return;
    }
    if (cur && cur.el.contains(e.target)) return;
    if (cur) end(true);
    if (held && Date.now() - held < 400) { held = 0; return; }   // a label was just dragged - nothing to open
    held = 0;                                        // a handle drag ends without a click: the hold must not outlive it
    const el = e.target.closest('[data-ed]');
    if (el && !cur && !busy) begin(el, e.clientX, e.clientY);
  }, true);

  // capture phase: keys typed into a text never reach the deck (arrows, space, digits, P, F ...)
  addEventListener('keydown', function (e) {
    if (cur && cur.el.contains(e.target)) {
      e.stopPropagation();
      if (e.isComposing) return;
      if (cmd(e) && (e.key === 'b' || e.key === 'B')) { e.preventDefault(); apply('bold'); }
      else if (cmd(e) && (e.key === 'i' || e.key === 'I')) { e.preventDefault(); apply('italic'); }
      else if (cmd(e) && (e.key === 'u' || e.key === 'U')) { e.preventDefault(); apply('underline'); }
      else if (cmd(e) && (e.key === 'd' || e.key === 'D')) { e.preventDefault(); line('dup'); }
      else if (cmd(e) && e.key === 'Backspace') { e.preventDefault(); line('del'); }
      else if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); move(e.key === 'ArrowUp' ? 'up' : 'down'); }
      else if (e.key === 'Tab') { e.preventDefault(); level(e.shiftKey ? 'out' : 'in'); }
      else if (e.key === 'Enter' && e.shiftKey) { e.preventDefault(); document.execCommand('insertLineBreak'); }   // a break inside the line
      else if (e.key === 'Enter' && cmd(e)) { e.preventDefault(); end(true); }
      else if (e.key === 'Enter') { e.preventDefault(); split(); }
      else if (e.key === 'Escape') { e.preventDefault(); end(false); }
      else if ((e.metaKey || e.ctrlKey) && (e.key === 's' || e.key === 'S')) { e.preventDefault(); end(true); }
      return;
    }
    // Cmd-Z / Cmd-Shift-Z with no text open: one step of the deck back or forward (deck_undo.py) - texts, lines, pictures
    if (on && !cur && cmd(e) && (e.key === 'z' || e.key === 'Z')) {
      e.stopPropagation(); e.preventDefault();
      undo(e.shiftKey);
      return;
    }
    if (on && cmd(e) && (e.key === 'd' || e.key === 'D' || e.key === 'Backspace')) {
      e.stopPropagation(); e.preventDefault();       // no bookmark dialog in edit mode
      msg('Erst eine Zeile anklicken – dann ' + K + 'D kopiert, ' + K + '⌫ löscht');
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable], #ask')) return;
    if (PRES) return;                                // the presenter never edits text
    if (e.key === 'e' || e.key === 'E') { e.stopPropagation(); e.preventDefault(); toggle(); }
    else if (on && e.key === 'Escape' && !cur) { e.stopPropagation(); toggle(); }
  }, true);

  // the keys above in the help (H), a tab of their own (Doc, 03.11.2026: "Hier fehlen noch die Hoch- und Runter-Tasten.
  // Dass man die Bullet Points verschieben kann" - and the help in tabs). The pictures' and labels' keys (deck-image.js,
  // deck-label.js) and the spoken remarks (deck-kritik.js) are edit mode too, so they stand here as well
  if (window.DeckHelp && !PRES) DeckHelp.tab('Bearbeiten', function (K, hint) {
    return [
      [K(['E']) + hint('Edit'), 'Bearbeiten an / aus – auch der Stift unten'],
      [hint('Klick'), 'Einen Text öffnen – darin wie gewohnt schreiben'],
      [K(['Alt', '↑', '/', 'Alt', '↓']), 'Aufzählungspunkt nach oben / unten verschieben'],
      [K(['Tab', '/', 'Shift', 'Tab']), 'Punkt einrücken / ausrücken'],
      [K(['Enter', '/', 'Shift', 'Enter']), 'Neuer Punkt darunter / Zeilenumbruch im Punkt'],
      [K(['Cmd', 'D', '/', 'Cmd', '⌫']), 'Punkt verdoppeln / löschen'],
      [K(['Cmd', 'B', '|', 'I', '|', 'U']), 'Fett, kursiv, unterstrichen'],
      [K(['Cmd', 'Enter', '/', 'Esc']), 'Text speichern / verwerfen – Esc ohne offenen Text: Bearbeiten aus'],
      [K(['Cmd', 'Z', '/', 'Cmd', 'Shift', 'Z']), 'Rückgängig / wiederholen – wenn kein Text offen ist'],
      null,
      [K(['←', '|', '→', '|', '↑', '|', '↓']), 'Bild oder Kasten verschieben – mit Shift in 10er-Schritten'],
      [K(['⌫']), 'Bild oder Kasten löschen'],
      null,
      [K(['Leertaste', '/', 'K']), 'Kommentar zur Folie einsprechen – nochmal drücken speichert']
    ];
  });

  // turning the page with a text still open saves it first
  painted.push(function () { if (cur && !cur.el.closest('.slide.on')) end(true); });

  // DocPoint pictures (HTML/decks/deck-image.js, built by a second agent on 17.09.2026) plug in here, so the file time,
  // the "not live yet" flag and the pencil/cloud stay in this one place. deck-image.js writes through
  // /__deck/image/... and hands each reply ({mtime, pending}) to changed().
  window.DeckEdit = {
    deck: DECK,
    on: function () { return on; },
    changed: function (reply) {
      rebase();
      if (reply && reply.mtime) known = reply.mtime;
      if (reply && typeof reply.pending === 'boolean') pending = reply.pending;
      label();
    },
    msg: msg,
    text: function () { return cur && !busy ? cur.el : null; },   // the text open for typing (deck-label.js: the A buttons)
    size: size,
    sizePx: sizePx,
    hold: function () { held = Date.now(); },        // deck-label.js: a click inside #deck right now is a drag's end
    // deck-label.js: a text box went - the page comes back from the file, in edit mode, on the same slide (as after Cmd-Z)
    resume: function (note) {
      try { sessionStorage.setItem('deck-edit-resume', note); } catch (e) { }
      location.reload();
    }
  };
  const pics = document.createElement('script');
  pics.src = '/decks/deck-image.js';
  pics.onerror = function () { pics.remove(); };      // not there yet: the text editor works without it
  document.head.appendChild(pics);
  const labels = document.createElement('script');    // a figure's words and the text boxes: moved, sized, removed (deck-label.js)
  labels.src = '/decks/deck-label.js';
  labels.onerror = function () { labels.remove(); };
  document.head.appendChild(labels);

  // after an undo the page came back: edit mode on again, and say what was undone
  try {
    const note = sessionStorage.getItem('deck-edit-resume');
    if (note !== null) {
      sessionStorage.removeItem('deck-edit-resume');
      const back = sessionStorage.getItem('deck-edit-overview');   // a moved slide: stand on it, overview open
      const was = sessionStorage.getItem('deck-edit-was') !== '0';   // it only comes back on if it was on
      sessionStorage.removeItem('deck-edit-overview');
      sessionStorage.removeItem('deck-edit-was');
      const show = function () {
        msg(note);
        if (back !== null && window.DeckOverview) { si = Math.max(0, Math.min(slides.length - 1, +back)); step = 0; paint(); DeckOverview.open(); }
      };
      if (!was) { show(); }
      else load().then(function () {
        on = true; root.classList.add('deck-edit'); label();
        if (!PRES) { tools.hidden = false; place(); state(); }
        document.dispatchEvent(new Event('deck-edit-on')); show();
      }).catch(function (err) { msg(err.message); });
    }
  } catch (e) { }

})();
// the spoken remarks on a running deck live next to the editor, on this machine only
(function () { const s = document.createElement('script'); s.src = '/decks/deck-kritik.js'; document.head.appendChild(s); })();
