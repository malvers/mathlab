// The shell every deck shares - THE source (27.09.2026): edit here; tools/pptx/html_deck.py links or embeds this file.

// time-aware greeting - the browser knows the real clock, a .pptx never does
(function(){
  var h = new Date().getHours();
  var t = h < 5 ? 'Good night!' : h < 12 ? 'Good morning!' :
          h < 18 ? 'Good afternoon!' : h < 22 ? 'Good evening!' : 'Good night!';
  var el = document.getElementById('greet-text');
  if (el) el.textContent = t;
})();

/* A slide that lives in a file of its own and is shown by several decks: the deck holds an empty stub,
   <section class="slide" data-aus="vorspann/vos-savant.html#2"></section> (the 2nd slide of that file), and the stub is
   filled from there when the deck opens - changed in one place, the same in every deck (Doc, 03.10.2026: "die macht man an
   einer Stelle und dann ist die überall so"). The Tafel deck reads the same files (tafel.html, VORSPANN). The stub keeps
   its place and its own classes (skip), so moving and hiding it stay the deck's business; its text is edited in the file.
   Synchronous on purpose: everything below takes the slides as they stand, and deck-edit.js and the others share its
   globals - a fill that came later would find the deck already counted.
   A file under privat/ (HTML/decks/privat/, gitignored) holds private slides that exist on Doc's Mac only (Doc,
   04.12.2026: "Ins Deck aber nicht ins repo"): away from localhost it is never even asked for, and wherever it is
   missing its stub simply goes - no "Folie fehlt", no gap, the deck looks as it does without it.
   tools/pptx/deck_edit.py never publishes such a file. */
(function () {
  const files = {};
  const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  document.querySelectorAll('section.slide[data-aus]').forEach(function (stub) {
    const ref = stub.getAttribute('data-aus').split('#'), file = ref[0], nr = +ref[1] || 1;
    const privat = /^(\.\/)?privat\//.test(file);
    if (privat && !LOCAL) { stub.remove(); return; }
    if (!(file in files)) {
      files[file] = [];
      try {
        const x = new XMLHttpRequest();
        x.open('GET', file, false);
        x.setRequestHeader('Cache-Control', 'no-cache');        // a changed file shows at once, not after the cache
        x.send();
        if (x.status === 200) {
          const t = document.createElement('template');
          t.innerHTML = x.responseText;
          files[file] = [...t.content.querySelectorAll('section.slide')];
        }
      } catch (e) { /* the stub says so below */ }
    }
    const src = files[file][nr - 1], own = [...stub.classList];
    if (!src && privat) { stub.remove(); return; }
    // Solita's words for this place stay the deck's (see SOLITA below), the shared file's own words give way to them
    const say = stub.querySelector(':scope > script.say');
    if (say) say.remove();
    if (!src) {
      stub.className = 'slide content';
      stub.innerHTML = '<h3>Folie fehlt</h3><div class="rules"></div><div class="body"><p class="line l0">' +
        file + ' (Folie ' + nr + ') lässt sich nicht laden.</p></div><p class="pageno"></p>';
    } else {
      [...src.attributes].forEach(function (a) { if (a.name !== 'data-aus') stub.setAttribute(a.name, a.value); });
      own.forEach(function (c) { stub.classList.add(c); });
      stub.innerHTML = src.innerHTML;
    }
    if (say) {
      stub.querySelectorAll(':scope > script.say').forEach(function (s) { s.remove(); });
      stub.appendChild(say);
    }
  });
})();

const deck = document.getElementById('deck');
const slides = [...document.querySelectorAll('.slide')];

/* Solita's words travel with their slide (Doc, 13.11.2026: "Weil bei jeder Änderung müssen wir da nachfeilen. Können wir
   uns da nicht ein besseres System ausdenken?"). Each slide that she speaks on carries them itself, as its last child:
     <script type="application/json" class="say">{"say": [part 0, part 1, ...], "hold": true, "demo": {"0": [[ms, what], ...], "8": [...]}}</script>
   part 0 when the slide appears, part k while click group k comes in; hold: after it she waits for a click; demo: her
   actions in clip k (see narr). The deck-wide <script id="narration"> keeps only the deck's settings: deck (the folder
   audio/<deck>/), minutes, tempo, countdown, voice. A clip is named after its words - the first 12 hex digits of the
   SHA-256 of voice + "\n" + text (tools/pptx/deck_audio.mjs makes the missing ones) - so moving, copying, deleting or
   merging slides and lines never renames a clip, the same words are the same file anywhere, and changed words stay
   silent until their clip is made. Gathered here into the shape the rest of this file reads: {deck, minutes, tempo,
   countdown, voice, slides: {index: [parts]}, hold: [index], demo: {"index" | "index.part": [...]}}, or null. */
const SOLITA = (function () {
  let head = null;
  try { head = JSON.parse(document.getElementById('narration').textContent || 'null'); } catch (e) { }
  if (head && head.slides) console.warn('narration: the old format (slides by number) - tools/pptx/narration_migrate.py moves it into the slides');
  const out = { slides: {}, hold: [], demo: {} };
  let any = false;
  slides.forEach(function (s, i) {
    const tag = s.querySelector(':scope > script.say');
    if (!tag) return;
    let d = null;
    try { d = JSON.parse(tag.textContent); } catch (e) { console.warn('narration: slide ' + (i + 1) + ' has broken words', e); }
    if (!d) return;
    any = true;
    if (Array.isArray(d.say) && d.say.length) out.slides[i] = d.say;
    if (d.hold) out.hold.push(i);
    Object.keys(d.demo || {}).forEach(function (k) { out.demo[+k ? i + '.' + k : String(i)] = d.demo[k]; });
  });
  if (!any) return null;
  const file = location.pathname.split('/').pop().replace(/\.html$/, '');
  return Object.assign(out, {
    deck: (head && head.deck) || file, voice: (head && head.voice) || 'de-DE-Studio-C',
    minutes: head && head.minutes, tempo: head && head.tempo, countdown: head && head.countdown
  });
})();
/** SHA-256 of a text's UTF-8 bytes, in hex (FIPS 180-4) - synchronous and on any page, also where crypto.subtle is
 *  missing (a phone on plain http). The same as node's crypto and Python's hashlib (deck_audio.mjs, narration_migrate.py). */
function sha256(text) {
  const prime = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const P = [];
  for (let n = 2; P.length < 64; n++) if (prime(n)) P.push(n);
  const frac = x => ((x - Math.floor(x)) * 4294967296) | 0;
  const K = P.map(p => frac(Math.cbrt(p)));
  let H = P.slice(0, 8).map(p => frac(Math.sqrt(p)));
  const b = new TextEncoder().encode(text), n = (((b.length + 8) >> 6) + 1) << 6, m = new Uint8Array(n);
  m.set(b); m[b.length] = 0x80;
  const v = new DataView(m.buffer);
  v.setUint32(n - 8, Math.floor(b.length / 536870912)); v.setUint32(n - 4, (b.length * 8) >>> 0);
  const w = new Int32Array(64), r = (x, k) => (x >>> k) | (x << (32 - k));
  for (let o = 0; o < n; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = v.getInt32(o + 4 * i);
    for (let i = 16; i < 64; i++) {
      const x = w[i - 15], y = w[i - 2];
      w[i] = (r(x, 7) ^ r(x, 18) ^ (x >>> 3)) + w[i - 7] + (r(y, 17) ^ r(y, 19) ^ (y >>> 10)) + w[i - 16];
    }
    let [a, bb, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
    }
    H = [a, bb, c, d, e, f, g, h].map((x, i) => (x + H[i]) | 0);
  }
  return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
}
/** The file of Solita's clip for these words: audio/<deck>/<12 hex>.mp3 (see SOLITA). */
const clipFile = text => 'audio/' + SOLITA.deck + '/' + sha256(SOLITA.voice + '\n' + text).slice(0, 12) + '.mp3';
// The two strokes under a title sit higher now; a title of two lines would run into them, so its slide keeps the old place
// (.slide.h3-zwei in deck.css). A hidden slide has no layout: each title is measured in a hidden copy, once Orbitron is there.
// The title slide's h1 the same way: more than two lines ran into the subtitle (.slide.title.h1-lang, Doc 03.11.2026 on the
// card of "Wie Informationssysteme arbeiten": "noch nicht so toll ... ein bisschen korrigieren").
function titleLines() {
  const host = slides[0] && slides[0].parentNode;
  if (!host) return;
  const probe = document.createElement('div');
  host.appendChild(probe);
  document.querySelectorAll('.slide').forEach(s => {
    const t = s.classList.contains('title') && s.querySelector(':scope > h1');
    if (t) {
      probe.className = s.className.replace(/\bh1-lang\b/, '');   // measured at the full size
      probe.style.cssText = 'display:block;visibility:hidden;pointer-events:none';
      probe.replaceChildren(t.cloneNode(true));
      s.classList.toggle('h1-lang', probe.firstChild.offsetHeight > 100);   // two lines at 44px: 95px
      return;
    }
    const h = s.querySelector(':scope > h3');
    if (!h || !s.querySelector(':scope > .rules')) return;
    probe.className = s.className;
    probe.style.cssText = 'display:block;visibility:hidden;pointer-events:none';
    probe.replaceChildren(h.cloneNode(true));
    s.classList.toggle('h3-zwei', probe.firstChild.offsetHeight > 40);
  });
  probe.remove();
}
if (document.fonts) document.fonts.ready.then(() => document.fonts.load('700 28px Orbitron')).then(titleLines, titleLines);
else titleLines();
// every multiplication dot round: "·" in the slides' text is set in Times New Roman, Raleway draws it small and square
// (Doc, 31.10.2026: "alle Malpunkte immer in Times New Roman, die sollen schön rund sein"). Formulas and SVG keep theirs.
(function roundDots(){
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n =>
    n.data.includes('\u00B7') && n.parentElement.closest('.slide, .pop')
      && !n.parentElement.closest('.katex, .tex, svg, script, style, .f3, [contenteditable]')
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const hits = []; while (w.nextNode()) hits.push(w.currentNode);
  hits.forEach(n => {
    const f = document.createDocumentFragment();
    n.data.split('\u00B7').forEach((part, i) => {
      if (i) { const d = document.createElement('span'); d.className = 'f3'; d.textContent = '\u00B7'; f.appendChild(d); }
      if (part) f.appendChild(document.createTextNode(part));
    });
    n.replaceWith(f);
  });
})();
let si = 0, step = 0;
// the screenshot of a lab or 3D die for the presenter's previews and strip (tools/pptx/deck_shots.mjs takes them):
// named by what the frame shows and its size, not by its place - a moved lab or reordered slides keep their picture
function shotKey(f) {
  const s = f.getAttribute('src') + '|' + f.style.width + 'x' + f.style.height;
  let h = 0x811c9dc5;                                // FNV-1a, 32 bit
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return 'img/shots/shot-' + (h >>> 0).toString(16).padStart(8, '0') + '.webp';
}
// labs and dice that must not run live (the presenter's previews, strip and overview: every one would be one more
// WebGL context): a stand-in keeps the place and wears the screenshot if there is one - asked once per picture,
// a missing one keeps the label
const shotHas = {};
function standIns(node, keep) {
  node.querySelectorAll('iframe').forEach(function (f) {
    if (keep && keep(f)) return;                    // the tablet keeps its labs live (deck-ink.js)
    const d = document.createElement('div');
    d.className = 'p-live';
    if (f.classList.contains('live-frame')) { d.classList.add('dice'); d.style.cssText = f.style.cssText; d.textContent = '3D-Würfel'; }
    else d.textContent = 'Labor';
    const url = shotKey(f);
    if (!shotHas[url]) shotHas[url] = new Promise(function (ok) {
      const img = new Image();
      img.onload = function () { ok(true); }; img.onerror = function () { ok(false); };
      img.src = url;
    });
    shotHas[url].then(function (has) {
      if (has) { d.style.backgroundImage = 'url("' + url + '")'; d.classList.add('shot'); }
    });
    f.replaceWith(d);
  });
}
// ?presenter: this window is the presenter view on the laptop (see PRES_JS at the end)
const PRESENTER = /[?&]presenter(&|=|$)/.test(location.search);
if (PRESENTER) document.documentElement.classList.add('presenter');
// how the help and the titles write Cmd+O, the class's overview: Cmd on a Mac, Ctrl elsewhere (both work everywhere)
const MAC_KEYS = /Mac|iPhone|iPad/.test(navigator.platform);
const AUD_KEY = MAC_KEYS ? '⌘O' : 'Strg+O';
// "Beamer eingefroren" (link below): one key in both windows of a show. F for Freeze; fullscreen moved to V for
// Vollbild (Doc, 23.11.2026: "V für Vollbild und F für Freeze")
const FREEZE_KEY = 'F';
const freezeKey = e => !e.metaKey && !e.ctrlKey && !e.altKey && String(e.key).toUpperCase() === FREEZE_KEY;
// While the beamer window is frozen its own keys change its picture no more than the presenter's messages do. Window
// capture, registered before every other key listener of the deck, so none of them sees the key; the arrows go on to
// the presenter view, where Doc works meanwhile. F itself, Esc (the end of the show), Cmd/Ctrl/Alt (a reload) and a
// text being typed pass.
addEventListener('keydown', function (e) {
  if (!window.DeckLink || !DeckLink.held() || freezeKey(e) || e.key === 'Escape' || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target && e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (/^(Arrow|Page)/.test(e.key)) DeckLink.nav(e.key, e.shiftKey);
}, true);
// the title slide's night runs live in the beamer window only (deck-flow.js, Doc 18.09.2026) - the presenter keeps
// the still picture from deck.css: one WebGL scene is enough. Offline or without WebGL the picture simply stays.
if (!PRESENTER && document.querySelector('.slide.title'))
  import('./deck-flow.js').then(function (m) { m.start(document.querySelector('.slide.title')); }).catch(function () { });
// the pen (s): ink on the slides, and a tablet as a remote pen (deck-ink.js, Doc 27.09.2026) - a module runs only
// after this whole file, so everything it uses is there
import('./deck-ink.js').catch(function () { });
// the board on the laptop (t): its real picture where the presenter view shows the slide after next (deck-spiegel.js)
import('./deck-spiegel.js').catch(function () { });
// slide and click survive a reload (Doc, 17.09.2026: "persist slide and click") - per tab, so a new tab still
// starts at the beginning; a #7 in the URL wins
const KEEP = 'deck-pos:' + location.pathname + (PRESENTER ? ':presenter' : '');
const painted = [];                                  // run after every paint - the presenter link hooks in
// A slide can be hidden (class "skip", set by right-click in the overview while editing, Doc 21.09.2026).
// It stays in the file and keeps its number there - narration, clips and pictures stay where they are -
// but nothing navigates onto it. While editing every slide is shown, otherwise the deck skips it.
const EDITING = () => document.documentElement.classList.contains('deck-edit');
const skipped = i => slides[i].classList.contains('skip') && !EDITING();
/** The first slide from `from` in direction d that is shown, or -1. */
function seek(from, d) {
  for (let i = from; i >= 0 && i < slides.length; i += d) if (!skipped(i)) return i;
  return -1;
}
const hiddenSlide = i => slides[i].classList.contains('skip');
/** The n-th slide the class sees (1-based, clamped) - typed numbers and #7 links count those, not the file. */
function nth(n) {
  const list = slides.map((s, i) => i).filter(i => !skipped(i));
  return list.length ? list[Math.max(0, Math.min(list.length - 1, n - 1))] : 0;
}
/** Page numbers count what the class sees: a hidden slide says so instead of carrying a number. */
function renumber() {
  const total = slides.filter((s, i) => !hiddenSlide(i)).length;
  let k = 0;
  slides.forEach((s, i) => {
    const p = s.querySelector('.pageno');
    if (!p) return;
    if (hiddenSlide(i)) { p.textContent = 'ausgeblendet'; return; }   // only ever seen while editing
    // a bar between the numbers, no spaces around it, a small margin instead (deck.css .pn-sl): with spaces they stood
    // wide apart, and thin ones gave back only 2 px - every character carries the letter-spacing (Doc, 30.09.2026:
    // "den Abstand zwischen den 34 / 35 kleiner", then "/ -> |")
    p.innerHTML = (++k) + '<span class="pn-sl">|</span>' + total;
  });
}
renumber();

// keep the 960x540 stage as large as the window allows - phone, beamer, print
function fit(){
  const s = Math.min(innerWidth / 960, innerHeight / 540);
  deck.style.transform = 'scale(' + s + ')';
  dock();
}
// HUD buttons and Solita sit in the footer row, right behind the page number, flush with the end of the
// footer line (Doc, 16.09.2026: "mach die butts und Solita hinter / 24"). They keep a size a finger can
// hit, in screen pixels, so the page number moves left to make room for them - never off screen.
function dock(){
  const hud = document.getElementById('hud'), ask = document.getElementById('ask');
  if (!hud) return;
  const s = Math.min(innerWidth / 960, innerHeight / 540);
  const r = deck.getBoundingClientRect();           // the scaled slide on screen
  const btn = Math.round(Math.min(34, Math.max(22, 16 * s)));   // a third bigger (Doc, 17.09.2026: "mach die butts größer")
  const av = Math.round(Math.min(46, Math.max(26, 24 * s)));
  document.documentElement.style.setProperty('--hudbtn', btn + 'px');
  document.documentElement.style.setProperty('--askav', av + 'px');
  // The buttons keep a finger's size; on a narrow screen (a phone upright: the slide 390 px wide, its footer band ~15 px
  // high) they no longer fit into the footer band and lay over the slide's last line (Grace, 11.11.2026: ai-wasserzeichen
  // #23 and #24 at 390 px). There the slide has empty room under it - so the whole dock moves under the slide, the
  // slide keeps its size. On a beamer, a laptop and a phone across the slide fills the height: nothing changes.
  const need = Math.max(btn, av), band = 36 * s;    // the footer band, 504-540 of the slide
  const outside = need > band + 4 && innerHeight - r.bottom >= need + 12;
  const cy = outside ? r.bottom + 6 + need / 2     // under the slide
                     : r.top + 522 * s;            // middle of the footer band = middle of the footer text
  let right = Math.max(8, Math.round(innerWidth - (r.right - 16 * s)));
  if (ask) {
    ask.style.right = right + 'px'; ask.style.bottom = 'auto'; ask.style.top = Math.round(cy - av / 2) + 'px';
    if (ask.querySelector(':scope > #ask-btn') && !ask.classList.contains('greet')) right += av + 8;   // her picture in the corner needs the room - in the footer line, or hidden on her greeting page, it does not
  }
  hud.style.right = right + 'px'; hud.style.bottom = 'auto'; hud.style.top = Math.round(cy - btn / 2) + 'px';
  const nav = document.getElementById('nav');       // the slide triangles: left end of the footer line
  if (nav) { nav.style.left = Math.max(8, Math.round(r.left + 16 * s)) + 'px'; nav.style.bottom = 'auto';
             nav.style.top = Math.round(cy - btn / 2) + 'px'; }
  const left = hud.getBoundingClientRect().left;
  // the slide triangles frame the page number, ◀ 9 / 23 ▶, right before the HUD (Doc, 27.09.2026: "vor und nach den
  // Seitenzahlen"); the H stays alone at the left end. Fixed inside #nav, so they keep its looks and its hiding.
  const prevB = document.getElementById('nav-prev'), nextB = document.getElementById('nav-next');
  const pn = slides[si] && slides[si].querySelector('.pageno');
  // closer to the number, and flush with the right end of the footer line when no button stands in the HUD any more -
  // the overview and fullscreen went left (Doc, 30.09.2026: "enger rechtsbündig")
  const hudUsed = [].some.call(hud.children, b => !b.hidden && b.getBoundingClientRect().width);
  const gap = 3, top = Math.round(cy - btn / 2) + 'px';
  const nextX = left - (hudUsed ? 8 : 0) - btn;     // screen px
  // under the slide the page number needs no room for the buttons: back to its place in the footer
  if (outside) deck.style.removeProperty('--pnright');
  else deck.style.setProperty('--pnright', Math.max(16, (r.right - (nextB ? nextX - gap : left - 12)) / s) + 'px');
  if (prevB && nextB) {
    const w = pn && !outside ? pn.getBoundingClientRect() : null;   // under the slide: right before the buttons
    const prevX = w && w.width ? w.left - gap - btn : nextX - 4 - btn;
    [[prevB, prevX], [nextB, nextX]].forEach(([b, x]) => {
      b.style.position = 'fixed'; b.style.left = Math.round(x) + 'px'; b.style.top = top;
    });
  }
  const jump = document.getElementById('jump');     // the typed slide number floats above the dock
  if (jump) { jump.style.right = right + 'px'; jump.style.bottom = Math.round(innerHeight - cy + av / 2 + 8) + 'px'; }
}
addEventListener('resize', fit); fit();
addEventListener('load', dock);                      // the overview and play buttons join the HUD later
painted.push(dock);                                  // "9 / 23" and "10 / 23" differ in width: the ◀ moves along

// Sub-points take a click of their own (Doc, 29.10.2026: "dass die Unterpunkte auch auf Klick eine eigene Box
// bekommen ... für alle dieser Art"): a bullet line under another line of its click group becomes the next click, the
// groups after it move up. The file keeps its numbers (data-g - the editor and Solita's clips count those), the clicks
// run on data-k. Lines in a card stay with the card's box.
function grp(e){ return +(e.dataset.k !== undefined ? e.dataset.k : e.dataset.g); }
function clickOf(root, g){                           // the click a group of the file starts with
  return g + [...root.querySelectorAll('.step.sub-klick')].filter(e => +e.dataset.g < g).length;
}
slides.forEach(sl => {
  const all = [...sl.querySelectorAll('.step')];
  const subs = all.filter((e, i) => e.matches('p.line.l1, p.line.l2') && !e.closest('.card') &&
    all.slice(0, i).some(f => f.matches('p.line') && f.dataset.g === e.dataset.g));
  if (!subs.length) return;
  subs.forEach(e => e.classList.add('sub-klick'));
  all.forEach(e => {
    const g = +e.dataset.g;
    if (isNaN(g)) return;
    e.dataset.k = clickOf(sl, g) + subs.filter(f => f.dataset.g === e.dataset.g).indexOf(e) + 1;
  });
});
function groups(sl){
  // a data-ab="k" no step carries is a click of its own: only something changes there (deck.css .vorhang)
  return [...new Set([...sl.querySelectorAll('.step')].map(grp)
    .concat([...sl.querySelectorAll('[data-ab]')].map(e => +e.dataset.ab)))].length;
}
// a slide reached with a footer triangle stands built in full - then no box on its last part (Doc, 31.10.2026: "mach den
// roten Kasten für das letzte Bullet immer weg"); the next step by click, key or finger brings the box back
let ganz = false;
// every line is in view from the start; the group clicked last carries the triangle and the box - on its first
// element; what was shown before steps back a little
// (Doc, 27.09.2026: "alle sichtbar ... ein Dreieck davor", "die schon gezeigten ein klein wenig heller")
function stepMarks(root, st){
  const all = [...root.querySelectorAll('.step')];
  let top = -1;
  all.forEach(e => { const g = grp(e); if (g < st && g > top) top = g; });
  // a part that only flashes in colour ("step flash") never carries the triangle and the box: they stay on the line of its
  // click, also when the flash stands earlier on the slide - the step note right of the line above (Doc, 10.11.2026)
  const first = all.find(e => grp(e) === top && !e.matches('.flash')) || all.find(e => grp(e) === top);
  // a part of a line that comes with a click of its own (<b class="step kommt">): the line keeps the triangle and the
  // box (Doc, 29.10.2026: "lass bitte die rund 4,1 Mio auf Click erscheinen")
  const cur = ganz ? null : first && first.matches('.kommt') && first.parentElement.closest('p.line.step') || first;
  const abflug = flugVor(root, top);                 // before the toggles: the parts a copy flies to with this click
  all.forEach(e => {
    const g = grp(e);
    e.classList.toggle('on', g < st); e.classList.toggle('past', g < top); e.classList.toggle('now', e === cur);
  });
  // a card that is one group as a whole is its own box - a box around the heading alone would cut into the card
  root.querySelectorAll('.card').forEach(c => c.classList.toggle('now', !!cur && c.contains(cur) &&
    [...c.querySelectorAll('.step')].every(e => grp(e) === top)));
  // a part that goes again: data-bis="k" - gone once group k is on (deck.css .bis-vorbei; Doc, 06.10.2026: a frame that
  // walks from pair to pair, a line covered)
  root.querySelectorAll('[data-bis]').forEach(e => e.classList.toggle('bis-vorbei', clickOf(root, +e.dataset.bis) < st));
  // a part that changes from click group k on: data-ab="k" (deck.css .ab-da) - the box in the middle (.vorhang) shrinks
  // to the top right (Doc, 30.10.2026: "auf den nächsten Klick die Box ... verkleinern und nach rechts oben schieben")
  root.querySelectorAll('[data-ab]').forEach(e => e.classList.toggle('ab-da', clickOf(root, +e.dataset.ab) < st));
  // the buttons of a drawn animation come with the last click of their figure (aniCtl data-mit, Doc 11.11.2026)
  root.querySelectorAll('.ani-ctl[data-mit]').forEach(e => e.classList.toggle('mit-da', clickOf(root, +e.dataset.mit) < st));
  leuchten(root);
  flug(root, abflug);
}
// A copy of a formula flies from its line to a part elsewhere on the slide, on the click that brings the part (Doc,
// 14.11.2026, pq slide 14: "wenn du das x plus p halbe zum Quadrat in Klammern da hochfliegen lässt, wenn die Box
// kommt"). The source carries data-flug="name", the part data-flug-von="name" and "step kommt". The copy leaves the
// source (which stays) and turns into the part on the way, glyph by glyph: every character and fraction bar flies
// from its place in the source to its place in the part and grows or shrinks to its size, all in FLUG_MS - a big
// \dfrac becomes a small \tfrac smoothly and nothing jumps on landing (Doc: "wenn die Formel aufschlägt, ändert die
// ihr Design unterwegs ... Das muss smooth sein"). A glyph the part draws from another font (a bracket of another
// size) fades over into that one on the way. The part waits hidden (.flug-wartet) and stands there once the copy has
// landed. Formulas whose glyphs do not match fly as one copy, evenly scaled. Only on the newest click forward, on the
// slide on screen or the presenter's live one - not in previews, a slide built in full or the editor; a click back
// takes it all away. Overview and paper show the part in place.
const FLUG_MS = 900, FLUG_EASE = 'cubic-bezier(.45,0,.25,1)';
function flugVor(root, top) {
  if (ganz || document.documentElement.classList.contains('deck-edit')) return [];
  if (!slides.includes(root) && !root.classList.contains('live')) return [];
  return [...root.querySelectorAll('[data-flug-von].step')].filter(e => !e.classList.contains('on') && grp(e) === top);
}
function flugGlyphen(f) {                          // a formula's glyphs in order: characters and fraction bars
  const out = [];
  (f.querySelector('.katex-html') || f).querySelectorAll('*').forEach(e => {
    const t = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.data).join('').replace(/[\s​]/g, '');
    if (t || e.classList.contains('frac-line')) out.push({ e: e, t: t || '—' });
  });
  return out;
}
function flugEnde(ziel) {
  (ziel.flugTeile || []).forEach(d => d.remove());
  ziel.flugTeile = null;
  ziel.classList.remove('flug-wartet');
}
function flug(root, neu) {
  root.querySelectorAll('[data-flug-von].step:not(.on)').forEach(flugEnde);
  if (!neu.length || !root.isConnected || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const R = root.getBoundingClientRect(), k = R.width / 960;
  if (!k) return;
  const box = b => ({ x: (b.left - R.left) / k, y: (b.top - R.top) / k, w: b.width / k, h: b.height / k });
  const kern = e => e.querySelector('.katex-html') || e;
  // a layer on the slide showing e exactly where it stands: one glyph, or the whole formula (ganz)
  function schicht(e, ganz) {
    const cs = getComputedStyle(e), d = document.createElement('div');
    let innen;
    if (ganz) {
      innen = e.cloneNode(true); innen.removeAttribute('data-flug');
      d.style.fontSize = cs.fontSize; d.style.lineHeight = cs.lineHeight;
    } else if (e.classList.contains('frac-line')) {
      const b = box(e.getBoundingClientRect());
      innen = document.createElement('div');
      innen.style.cssText = 'width:' + b.w + 'px;height:' + b.h + 'px;background:currentColor';
    } else {
      innen = document.createElement('span');
      innen.textContent = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.data).join('');
      innen.style.cssText = 'font-family:' + cs.fontFamily + ';font-size:' + cs.fontSize + ';font-style:' + cs.fontStyle
        + ';font-weight:' + cs.fontWeight;
    }
    d.className = 'flug-kopie'; d.style.color = cs.color;
    d.appendChild(innen); root.appendChild(d);
    const a = box((ganz ? kern(e) : e).getBoundingClientRect()), c = box((ganz ? kern(innen) : innen).getBoundingClientRect());
    d.style.left = (a.x - c.x) + 'px'; d.style.top = (a.y - c.y) + 'px';   // c measured with the layer at 0,0
    return { d: d, a: a, i: [c.x, c.y] };
  }
  // the transform that lays a layer's own box onto box X (origin top left)
  function auf(L, X) {
    const sx = X.w / L.a.w, sy = X.h / L.a.h, ox = L.a.x - L.i[0], oy = L.a.y - L.i[1];
    return 'translate(' + (X.x - ox - sx * L.i[0]) + 'px,' + (X.y - oy - sy * L.i[1]) + 'px) scale(' + sx + ',' + sy + ')';
  }
  const opt = { duration: FLUG_MS, easing: FLUG_EASE, fill: 'forwards' };
  neu.forEach(ziel => {
    const quelle = root.querySelector('[data-flug="' + ziel.dataset.flugVon + '"]');
    if (!quelle) return;
    flugEnde(ziel);
    ziel.classList.add('flug-wartet');
    const teile = [], anis = [], gq = flugGlyphen(quelle), gz = flugGlyphen(ziel);
    if (gq.length && gq.length === gz.length && gq.every((g, n) => g.t === gz[n].t)) {
      gq.forEach((g, n) => {
        const h = gz[n].e, A = box(g.e.getBoundingClientRect()), Z = box(h.getBoundingClientRect());
        if (!A.w || !A.h || !Z.w || !Z.h) return;
        const cq = getComputedStyle(g.e), cz = getComputedStyle(h);
        if (g.t === '—' || cq.fontFamily === cz.fontFamily) {          // the same glyph, only bigger or smaller
          const L = schicht(g.e); teile.push(L.d);
          anis.push(L.d.animate([{ transform: 'none', color: cq.color }, { transform: auf(L, Z), color: cz.color }], opt));
        } else {                                                         // drawn otherwise there: fade over on the way
          const L1 = schicht(g.e), L2 = schicht(h); teile.push(L1.d, L2.d);
          anis.push(L1.d.animate([{ transform: 'none', opacity: 1 }, { transform: auf(L1, Z), opacity: 0 }], opt));
          anis.push(L2.d.animate([{ transform: auf(L2, A), opacity: 0 }, { transform: 'none', opacity: 1 }], opt));
        }
      });
    } else {                                                             // one copy, evenly scaled onto the part's middle
      const L = schicht(quelle, true), z = box(kern(ziel).getBoundingClientRect()), s = z.w / L.a.w;
      teile.push(L.d);
      anis.push(L.d.animate([{ transform: 'none' },
        { transform: auf(L, { x: z.x, y: z.y + z.h / 2 - L.a.h * s / 2, w: z.w, h: L.a.h * s }) }], opt));
    }
    ziel.flugTeile = teile;
    Promise.all(anis.map(a => a.finished)).then(() => { if (ziel.flugTeile === teile) flugEnde(ziel); }, () => {});
  });
}
// Patches that light up behind a number when their click comes (deck.css .leuchten; Doc, 11.11.2026, the perceptron's
// 3,70 in the neuron and in the formula: "die müssen unbedingt synchron leuchten", "lieber ... mit Flächen"): only on the
// newest click, three flashes, then a slow fade to nothing. All patches that start together get one start time, so
// they flash in the same frame. A patch whose click is taken back (or goes past) stops and is hidden again.
const LEUCHTEN = [
  { fillOpacity: 0, offset: 0 }, { fillOpacity: .55, offset: .1 }, { fillOpacity: .15, offset: .22 },
  { fillOpacity: .55, offset: .34 }, { fillOpacity: .15, offset: .46 }, { fillOpacity: .55, offset: .58 },
  { fillOpacity: 0, offset: 1 }];
function leuchten(root) {
  if (document.documentElement.classList.contains('deck-edit')) return;
  const neu = [];
  root.querySelectorAll('.leuchten.step').forEach(e => {
    const an = e.classList.contains('on') && !e.classList.contains('past');
    if (!an && e.leuchtet) { e.leuchtet.cancel(); e.leuchtet = null; }
    if (an && !e.leuchtet) neu.push(e);
  });
  if (!neu.length || !document.timeline || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const t0 = document.timeline.currentTime + 350;      // a moment after the click, once the step has faded in
  neu.forEach(e => {
    const a = e.animate(LEUCHTEN, { duration: 3200, easing: 'ease-in-out', fill: 'none' });
    a.startTime = t0;                                   // the same clock for all of them
    e.leuchtet = a;
  });
}
let gestartet = false;   // the start has read the #7 of a link (fromHash) - only from then on may paint() drop it
let shownSi = -1;        // the slide paint() last showed - a slide coming up restarts its drawn animations
function paint(){
  slides.forEach((s, i) => s.classList.toggle('on', i === si));
  const sl = slides[si];
  // dark slides (greeting, title at night): the buttons turn light (Doc, 18.09.2026: "wenn der HG dunkel ist kaum zu sehen")
  document.documentElement.classList.toggle('dark-slide', sl.matches('.greet, .title'));
  stepMarks(sl, step);
  // a drawn animation (SMIL inside a figure's svg) waits at its beginning when its slide comes up - Start is the
  // presenter's (aniCtl below; Doc, 28.10.2026: the net that learns to add, ai-wasserzeichen)
  if (si !== shownSi) {
    shownSi = si;
    sl.querySelectorAll('svg').forEach(v => { if (v.aniReset) v.aniReset(); });
  }
  const shown = slides.filter((s, i) => !skipped(i)).length;          // the bar counts what the class sees
  const at = slides.filter((s, i) => i <= si && !skipped(i)).length;
  document.getElementById('bar').style.width = (at / (shown || 1) * 100) + '%';
  try { sessionStorage.setItem(KEEP, si + ':' + step + ':' + groups(sl)); } catch (e) { }
  // a link with #7 opened slide 7 - once the page has moved on, the #7 goes from the address: a reload (live reload
  // too) then comes back where we are, from the kept position, not on slide 7 again (Doc, 07.10.2026: "der öffnet
  // immer auf Seite 4. Why is that?" - the address still ended in #4 from a link). replaceState: no hashchange, no
  // history entry
  const h = parseInt(location.hash.slice(1), 10);
  if (gestartet && location.hash && !(h >= 1 && h <= slides.length && nth(h) === si)) {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { }
  }
  painted.forEach(f => f());
}
function next(){
  if (trommel.laeuft()) return;                      // the drum still rolls: the click waits for the crash
  ganz = false;
  if (step < groups(slides[si])) { step++; }
  else { const j = seek(si + 1, 1); if (j >= 0) { si = j; step = 0; } }
  paint();
}
function prev(){
  ganz = false;
  if (step > 0) { step--; }
  else { const j = seek(si - 1, -1); if (j >= 0) { si = j; step = groups(slides[si]); } }
  paint();
}
// a whole slide back or forth, shown fully built - the footer triangles and Shift+arrows (Doc, 17.09.2026)
function jump(d){
  const j = seek(si + d, d > 0 ? 1 : -1);
  // while Solita talks the triangles do what Shift+arrows do: she tells that slide from its top (Doc, 03.11.2026, on
  // the phone: "wenn ich unten die Navigationsdreiecke bediene, hört Solita immer noch auf")
  if (typeof narr !== 'undefined' && narr.playing && j >= 0) { narr.stop(); narr.from(j); return; }
  if (typeof narr !== 'undefined') narr.stop();     // paused: turning by hand only turns
  if (j >= 0) si = j;
  step = groups(slides[si]); ganz = true; paint();
}

/* ————— A drum roll before a part (data-trommel) ————————————————————————————
 * Doc, 28.10.2026: "wenn die 49 Cent auf Klick eingeblendet werden, vorher im Trommelwirbel kommt. So Spannung".
 * A step that carries data-trommel does not come with its click: the click starts the roll, the part stays away until
 * the cymbal crash, then it springs in (deck.css). The children of a .trommel-folge in the same click group come one
 * after another while it rolls, ever faster, the last just before the crash (Doc, 28.10.2026: "während des
 * Trommelwirbels Münzen der Reihe nach erscheinen"). Only on one step forward - back, a jump, a #7 link and a reload
 * show it all at once. While it rolls, a further click is swallowed, so an impatient click does not throw the moment
 * away. In a show the beamer window drums; the presenter window stays silent, shows it all at once and waits along.
 * The sound is resources/trommelwirbel.mp3, Doc's pick of four (28.10.2026: "Nummer 4" - "ein bisschen mehr Pathos";
 * a roll made in Web Audio before "haut mich jetzt nicht vom Hocker"). Cut and mixed from two CC0 recordings on
 * Freesound: zemidlo, "snare roll hit crash" (freesound.org/s/165523, from 5.05 s) and nomiqbomi, "Timpani Crescendo"
 * (freesound.org/s/578574, 1.2 s in, its peak on the crash). The crash comes 3.5 s into the file.
 */
const trommel = (function () {
  const QUELLE = '../resources/trommelwirbel.mp3', KNALL = 3.5;   // the crash, in seconds from the file's start
  let lastSi = -1, lastStep = -1, bis = 0, wartend = [], folge = [], audio = null, uhr = 0, t0 = 0, ton = false;
  function laden() {
    if (!audio) { audio = new Audio(QUELLE); audio.preload = 'auto'; }
    return audio;
  }
  if (!PRESENTER && document.querySelector('.step[data-trommel], .step.trommel-folge')) laden();   // the click starts it at once
  function da(e) {
    e.classList.remove('trommel-wartet'); e.classList.add('trommel-da');
    e.addEventListener('animationend', () => e.classList.remove('trommel-da'), { once: true });
  }
  function zeigen() {
    cancelAnimationFrame(uhr); uhr = 0; bis = 0;
    folge.filter(e => e.classList.contains('trommel-wartet')).forEach(da);
    wartend.forEach(da);
    wartend = []; folge = [];
  }
  function abbrechen() {                              // turned back or jumped: the roll stops, all is as its step says
    cancelAnimationFrame(uhr); uhr = 0; bis = 0;
    if (audio) audio.pause();
    wartend.concat(folge).forEach(e => e.classList.remove('trommel-wartet'));
    wartend = []; folge = [];
  }
  function warten() {                                 // the clock is the file once it plays: the part comes with the crash
    const lauf = (performance.now() - t0) / 1000;
    const t = ton && !audio.paused ? audio.currentTime : lauf;
    folge.forEach((e, i) => {
      if (e.classList.contains('trommel-wartet') && t >= KNALL * 0.96 * Math.pow((i + 1) / folge.length, 0.8)) da(e);
    });
    if (t >= KNALL || lauf >= KNALL + 1.5) { zeigen(); return; }   // + 1.5 s: a sound that stalls still lets it in
    uhr = requestAnimationFrame(warten);
  }
  painted.push(function () {
    const vor = si === lastSi && step === lastStep + 1, gleich = si === lastSi && step === lastStep;
    lastSi = si; lastStep = step;
    if (gleich) return;                               // painted again where it stands: the roll goes on
    if (bis || wartend.length || folge.length) abbrechen();
    if (!vor) return;
    const inGruppe = e => grp(e) === step - 1;
    const teile = [...slides[si].querySelectorAll('.step[data-trommel]')].filter(inGruppe);
    const reihe = [...slides[si].querySelectorAll('.step.trommel-folge')].filter(inGruppe)
      .reduce((a, f) => a.concat([...f.children]), []);
    if (!teile.length && !reihe.length) return;
    bis = Date.now() + KNALL * 1000;
    if (PRESENTER) return;
    wartend = teile; folge = reihe;
    teile.concat(reihe).forEach(e => e.classList.add('trommel-wartet'));
    const a = laden();
    a.currentTime = 0; ton = false; t0 = performance.now();
    a.play().then(() => { ton = true; }).catch(() => { });   // no sound: the clock runs alone
    uhr = requestAnimationFrame(warten);
  });
  return { laeuft: function () { return wartend.length > 0 || folge.length > 0 || Date.now() < bis; } };
})();

/* ————— A sound with a part (data-ton="file") ——————————————————————————————
 * Doc, 02.11.2026, the closing slide: "noch den Sound einblenden, wenn docalvers.de unten kommt. Wo die alle so jubeln".
 * The step plays its file when its click comes - only on one step forward, as the drum roll; turning back or leaving
 * the slide stops it. The presenter window stays silent.
 * A short line of Solita's works the same way (Doc, 11.11.2026, the stamp "Tokens rock!" on ai-wasserzeichen: "Egal, ob
 * Solita da spricht oder nicht: Wenn das erscheint, soll sie sagen 'Tokens rock!'"): data-ton="audio/<deck>/name.mp3",
 * a clip in her folder plays at her pace (narr TEMPO, window.deckTempo). Not in the editor, not when a slide is opened
 * built (a link with #16), since that is no step forward.
 */
(function () {
  let lastSi = -1, lastStep = -1, audio = null;
  const holen = src => { if (!audio || audio.dataset.src !== src) { audio = new Audio(src); audio.preload = 'auto'; audio.dataset.src = src; } return audio; };
  // Solita's quiet clock asks this before it turns the page, so a step's sound is never cut off (narr still())
  window.deckTon = { laeuft: function () { return !!audio && !audio.paused && !audio.ended; } };
  painted.push(function () {
    const vor = si === lastSi && step === lastStep + 1, gleich = si === lastSi && step === lastStep, zurueck = si !== lastSi || step < lastStep;
    lastSi = si; lastStep = step;
    if (gleich || PRESENTER || document.documentElement.classList.contains('deck-edit')) return;
    if (audio && zurueck) audio.pause();
    const teile = [...slides[si].querySelectorAll('.step[data-ton]')];
    if (!teile.length) return;
    if (!vor) { holen(teile[0].dataset.ton); return; }   // on the slide: loaded before its click
    const e = teile.find(x => grp(x) === step - 1);
    if (!e) return;
    const a = holen(e.dataset.ton);
    a.currentTime = 0;
    if (/^audio\//.test(e.dataset.ton)) { a.preservesPitch = true; a.playbackRate = window.deckTempo || 1; }   // her voice
    a.play().catch(() => { });
  });
})();

/* ————— Jeopardy music on J ———————————————————————————————————————————————————
 * Doc, 12.11.2026: "dass ich auf J Jeopardy Musik kriege? Idealerweise die Originale." On Doc's Mac J plays his own copy
 * of the original "Think!" (Merv Griffin), audio/privat/jeopardy.mp3 next to this file - that folder is in .gitignore,
 * it never goes into the repo nor onto docalvers.de (Doc: "Lokale Datei."). Where it is missing (online) J opens the
 * show's own think music in a small YouTube player over the slide's top right corner (js/video-lightbox.js, mini; Doc:
 * "ganz kleines YouTube-Fensterchen"), embedded, never copied: the official Jeopardy! channel (youtube.com/@jeopardy,
 * UCnxxhf9PSA3VJ4Q80pWJoow), "Final Jeopardy!: TV Theme Music | JEOPARDY!", e1WmddIHHDk, only its 30 s of think music
 * (19-49 s; the clip itself reads the clue before and shows the answers after). On a phone upright the player sits
 * under the slide and its buttons. Since 13.11.2026 the player is off (YOUTUBE below): J plays only on Doc's Mac.
 * J again or the player's x stops it with a short fade; at its end it stops by itself. While Solita speaks (her
 * narration or one of her answers) the music goes down to a fifth and comes back after her - the 30 s go on, they are a
 * clock. In a show the beamer window plays it: J in the presenter window tells it so, and the presenter shows an/aus.
 */
const jeopardy = (function () {
  const VIDEO = 'https://youtu.be/e1WmddIHHDk?start=19&end=49';
  // Doc, 13.11.2026: no YouTube any more ("so ein Mitschnitt von der direkten TV-Show ... es reicht doch völlig, wenn ich
  // das bei mir habe, denn ich bin ja der Präsenter"). Without his private mp3, J does nothing and is not in the help.
  // The player code below stays; true here would bring it back.
  const YOUTUBE = false;
  const own = [].find.call(document.scripts, function (s) { return /\/deck\.js(\?|$)/.test(s.src); });
  const base = own ? own.src : location.href;
  const FILE = new URL('audio/privat/jeopardy.mp3', base).href;
  // the file exists on Doc's Mac only. ?jeopardy=youtube is ignored since there is no YouTube any more (Doc, 13.11.2026:
  // an old tab with it had a silent J and no J in the help)
  const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const SOFT = 0.2, FADE = 400;
  let on = false, a = null, p = null, probe = null, lib = null;
  let level = 1, goal = 1, watch = 0, ramp = 0;

  function hasFile() {
    if (!LOCAL) return Promise.resolve(false);
    if (!probe) probe = fetch(FILE, { method: 'HEAD', cache: 'no-store' }).then(function (r) { return r.ok; }, function () { return false; });
    return probe;
  }
  function loadPlayer() {                              // js/video-lightbox.js, on the first J only
    if (window.VideoLightbox) return Promise.resolve();
    if (!lib) lib = new Promise(function (ok, no) {
      const s = document.createElement('script');
      s.src = new URL('../js/video-lightbox.js', base).href;
      s.onload = ok;
      s.onerror = function () { lib = null; no(); };
      document.head.appendChild(s);
    });
    return lib;
  }
  function speaking() { return narr.playing || !!document.querySelector('.sf-stop:not([hidden])'); }
  function set(v) { level = v; if (a) a.volume = v; if (p) p.volume(v * 100); }
  function glide(to) {                                 // a short ramp to the new level
    clearInterval(ramp);
    const from = level, n = FADE / 40;
    let i = 0;
    ramp = setInterval(function () { i++; set(from + (to - from) * i / n); if (i >= n) clearInterval(ramp); }, 40);
  }
  function duck() {
    const want = speaking() ? SOFT : 1;
    if (want !== goal) { goal = want; glide(want); }
  }
  // the player's corner: over the slide's top right. A phone upright has room under the slide and its buttons, a small
  // one above the slide - it covers as little of the slide as it can. (serve.py's LOCAL sign is a click-through frame
  // around the window since 19.11.2026, no pill in the corner any more - nothing to keep free.)
  function place(box) {
    const r = deck.getBoundingClientRect(), m = 12, size = 200;
    const below = ['hud', 'nav', 'nav-prev', 'nav-next', 'ask'].reduce(function (y, id) {   // the slide and its dock
      const el = document.getElementById(id), b = el && el.getBoundingClientRect();
      return b && b.width && b.height ? Math.max(y, b.bottom) : y;
    }, r.bottom);
    const top = innerHeight - below >= size + 2 * m ? below + m : Math.max(m, r.top - m - size);
    box.style.top = Math.round(top) + 'px';
    box.style.right = Math.round(Math.max(m, innerWidth - r.right + m)) + 'px';
  }
  function tell(state) { link.music(state); }          // the presenter window shows "an"/"aus"
  function start() {
    on = true; tell(true);
    level = goal = speaking() ? SOFT : 1;
    hasFile().then(function (file) {
      if (!on) return;                                 // J again meanwhile
      watch = setInterval(duck, 200);
      if (file) {
        const el = a = new Audio(FILE);
        el.volume = level;
        el.addEventListener('ended', function () { if (a === el) stop(true); });
        el.play().catch(function () { if (a === el) stop(true); });
        return;
      }
      if (!YOUTUBE) { stop(true); return; }            // no private file here, and no YouTube (Doc, 13.11.2026)
      loadPlayer().then(function () {
        if (!on) return;
        const h = VideoLightbox.mini(VIDEO, {
          title: 'Jeopardy! – Think!', place: place,
          onend: function () { if (p === h) stop(true); },
          onclose: function () { if (p === h) { p = null; stop(true); } }   // its x
        });
        p = h;
        if (h && level < 1) h.volume(level * 100);
      }, function () { stop(true); if (window.DeckNote) DeckNote('Jeopardy-Musik: YouTube nicht erreichbar'); });
    });
  }
  function stop(now) {                                 // now: it ended, or its x closed it
    if (!on) return;
    on = false; tell(false);
    clearInterval(watch); clearInterval(ramp);
    const fa = a, fp = p, from = level;
    a = p = null;                                      // a new J starts afresh while this one fades
    const end = function () { if (fa) fa.pause(); if (fp) fp.close(); };
    if (now) { end(); return; }
    let i = 0;
    const n = FADE / 40, t = setInterval(function () {
      i++;
      const v = from * (1 - i / n);
      if (fa) fa.volume = Math.max(0, v);
      if (fp) fp.volume(v * 100);
      if (i >= n) { clearInterval(t); end(); }
    }, 40);
  }
  // A slide with data-jeopardy plays the think music while it stands and stops it when left (Doc, 25.11.2026: the survey
  // of "Was geht?!") - only in the window that plays (in a show the beamer, the presenter stays silent), only where the
  // file is (Doc's Mac). Music started by J stays J's business.
  let auto = false;
  painted.push(function () {
    if (PRESENTER || !LOCAL || document.documentElement.classList.contains('deck-edit')) return;
    const want = !!(slides[si] && slides[si].hasAttribute('data-jeopardy'));
    if (want && !on) { auto = true; start(); }
    else if (!want && on && auto) { auto = false; stop(); }
  });
  return {
    available: LOCAL || YOUTUBE,                       // the help shows J only where it can play
    toggle: function () {
      if (!LOCAL && !YOUTUBE) return;                  // online: J does nothing (Doc, 13.11.2026)
      if (PRESENTER) { link.send({ t: 'jeopardy' }); return; }   // the beamer window plays it
      if (on) stop(); else start();
    }
  };
})();
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;     // never eat Cmd-Shift-R
  const k = e.key;
  // turning pages by hand pauses Solita - but an arrow while she talks skips: she goes on at the new point
  // (Doc, 03.11.2026: "wenn ich unterwegs die Pfeile benutze hört sie auf zu sprechen" - "ja")
  // (during a drum roll the click waits, she too)
  const talking = narr.playing && !e.shiftKey && /^(Arrow|Page)/.test(k);
  // Shift+arrows while she talks: a whole slide on or back, and she tells that one from its top
  // (Doc, 03.11.2026: "Sie hört jetzt einfach auf und das ist Mist")
  if (narr.playing && e.shiftKey && (k === 'ArrowRight' || k === 'ArrowLeft')) {
    const d = k === 'ArrowRight' ? 1 : -1, j = seek(si + d, d);
    if (j >= 0) { narr.stop(); narr.from(j); e.preventDefault(); return; }
  }
  if (talking && trommel.laeuft()) { e.preventDefault(); return; }
  if (/^(Arrow|Page|Home|End)/.test(k)) narr.stop();
  if (talking) setTimeout(function () { if (!narr.playing) narr.toggle(); }, 0);   // after the turn below
  if (e.shiftKey && (k === 'ArrowRight' || k === 'ArrowLeft')) { jump(k === 'ArrowRight' ? 1 : -1); e.preventDefault(); }
  // not Space: it is the mic's key (Doc, 30.09.2026: "das Space, das die Folien weiterschaltet, nehmen wir raus, denn
  // dafür haben wir ja die Pfeiltasten") - js/solita-frage.js takes it
  else if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown') { next(); e.preventDefault(); }
  else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') { prev(); e.preventDefault(); }
  else if (k === 'Home') { si = Math.max(0, seek(0, 1)); step = 0; paint(); }
  else if (k === 'End') { si = Math.max(0, seek(slides.length - 1, -1)); step = groups(slides[si]); paint(); }
  else if (k === 'a' || k === 'A') { narr.stop(); step = groups(slides[si]); paint(); }   // everything on this slide in (Doc, 17.09.2026)
  else if (k === 'v' || k === 'V') { full(); }            // V for Vollbild - F freezes the beamer (FREEZE_KEY)
  else if ((k === 'j' || k === 'J') && !(e.target.closest && e.target.closest('input, textarea, select, [contenteditable]'))) {
    jeopardy.toggle(); e.preventDefault();            // the think music (Doc, 12.11.2026)
  }
});
addEventListener('click', e => {
  // links (lab bar, picture credits) open - they do not turn the page as well
  if (e.target.closest('#hud') || e.target.closest('#nav') || e.target.closest('a') || e.target.closest('.play-big')) return;
  // the LIVE key of a poster (deck-live.css .live-knopf): the next slide, exactly as the arrow - in a show from either
  // window, the other follows (Doc, 24.11.2026: "LIVE ... auf die nächste Folie, was ich ja nicht schlecht finde")
  if (e.target.closest('.live-knopf') && !document.documentElement.classList.contains('deck-edit')) { narr.stop(); next(); return; }
  if (e.target.closest('#pres')) return;             // the presenter view handles its own clicks
  const help = document.getElementById('help');     // a click beside the open help only closes it
  if (help && !help.hidden) { help.hidden = true; return; }
  // a click on the slide no longer turns the page - the arrow keys and the buttons do (Doc, 30.10.2026: "Nimm mal
  // bitte raus, dass ein Klick die nächste Folie oder die vorhergehende Folie macht. Das macht mich wahnsinnig.")
  if (e.target.closest('.labbar button')) { narr.stop(); next(); }
});   // clicks inside a lab stay in the lab - they never reach this document
// A box that opens on a click (Doc, 31.10.2026: "wenn jemand fragt, hat man da nochmal den Zusammenhang"): an element
// with data-pop="id" opens the .pop with that id; the x, a click beside it, Esc or turning the page close it again.
// Never in the editor - there a click picks the element. The presenter's slide is a copy without ids (shot() keeps the
// id as data-pop-id), and what it opens there the beamer opens too.
function popTell(id) { if (PRESENTER) link.send({ t: 'pop', si: si, box: id || '' }); }
function popApply(m) {                               // beamer: as the presenter has it
  document.querySelectorAll('.pop:not([hidden])').forEach(p => { p.hidden = true; });
  const p = m.box && document.getElementById(m.box);
  if (p) p.hidden = false;
}
addEventListener('click', e => {
  if (document.documentElement.classList.contains('deck-edit') || !e.target.closest) return;
  const open = document.querySelector('.pop:not([hidden])'), t = e.target.closest('[data-pop]');
  const id = t && t.dataset.pop, was = open && (open.id || open.dataset.popId);
  if (open && (!e.target.closest('.pop') || e.target.closest('.pop-x'))) { open.hidden = true; popTell(''); }
  if (t && id !== was) {
    const s = t.closest('.slide'), p = s && s.querySelector('[data-pop-id="' + id + '"]') || document.getElementById(id);
    if (p) { p.hidden = false; popTell(id); }
  }
  if (t || e.target.closest('.pop')) e.stopPropagation();   // in the presenter view it must not turn the page as well
}, true);
addEventListener('keydown', e => {
  const p = document.querySelector('.pop:not([hidden])');
  if (!p || !(e.key === 'Escape' || /^(Arrow|Page|Home|End)/.test(e.key))) return;
  p.hidden = true; popTell('');
  e.deckPopClosed = p;                               // later listeners know this key closed a box (deck-vote.js)
  if (e.key === 'Escape') e.stopImmediatePropagation();   // Esc only closes the box
}, true);
// In fullscreen the browser keeps Esc for itself: a press meant for an open box left fullscreen and ended the show (Doc,
// 09.11.2026, mid-talk: "wenn ich Escape drücke, wird die Präsentation beendet"). While something that Esc closes is
// open - a box, the overview, Solita's answers or line - Esc is locked to the page (Keyboard Lock API, Chrome/Edge) and
// only closes that; holding Esc still leaves fullscreen. Each of them adds a test to escWants and calls escSync().
const escWants = [function () { return !!document.querySelector('.pop:not([hidden])'); }];
let escHeld = false;
function escSync() {
  const kb = navigator.keyboard;
  if (!kb || !kb.lock) return;
  const fs = !!(document.fullscreenElement || document.webkitFullscreenElement);
  const want = fs && escWants.some(function (f) { try { return f(); } catch (e) { return false; } });
  if (want === escHeld) return;
  escHeld = want;
  if (want) kb.lock(['Escape']).catch(function () { escHeld = false; }); else kb.unlock();
}
new MutationObserver(escSync).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
document.addEventListener('fullscreenchange', escSync);
document.addEventListener('webkitfullscreenchange', escSync);
// A picture with data-zoom stands big in the middle of the slide (Doc, 31.10.2026: "on hover ... soll der 10-Euro-Schein
// riesengroß in der Mitte erscheinen") as long as the mouse is on it or on the big one; from the file itself, so that file
// should be sharp.
// Hovered on the presenter's slide it shows on the beamer too. Only a real mouse, and never while editing.
const hoverZoom = (function () {
  let cur = null, wait = 0;
  function show(slide, src) {
    document.querySelectorAll('.zoom-big').forEach(z => z.remove());
    if (!slide || !src) return;
    const z = new Image();
    z.className = 'zoom-big'; z.alt = '';
    z.style.visibility = 'hidden';                   // until it has its size: at file size it would flash and take the clicks
    z.onload = () => {                               // a tall one fits the slide
      z.style.width = Math.min(800, 440 * z.naturalWidth / z.naturalHeight) + 'px';
      z.style.visibility = '';
    };
    z.src = src;
    slide.appendChild(z);
  }
  function to(t) {
    clearTimeout(wait);
    if (t === cur) return;
    cur = t;
    show(t && t.closest('.slide'), t && t.src);
    if (PRESENTER) link.send({ t: 'zoom', si: si, src: t ? t.src : '' });
  }
  addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse' || !e.target.closest) return;
    if (e.target.classList.contains('zoom-big')) { clearTimeout(wait); return; }   // on the big picture it stays: there Doc points at things
    const t = e.target.closest('[data-zoom]');
    if (t && !t.matches('.step:not(.on)') && !document.documentElement.classList.contains('deck-edit')
      && (!PRESENTER || t.closest('.slide.live'))) to(t);
    else if (cur) { clearTimeout(wait); wait = setTimeout(() => to(null), 450); }   // time to get from a small picture over to its big one
  }, true);
  document.documentElement.addEventListener('pointerleave', () => to(null));
  addEventListener('keydown', e => { if (/^(Arrow|Page|Home|End|Esc)/.test(e.key)) to(null); }, true);   // not l for the laser
  return { apply: m => show(slides[m.si], m.src) };   // beamer: as the presenter has it
})();
// A strip on a chart: while the mouse is on it, a box above says how rare that spot is if it were chance (Doc, 31.10.2026:
// "für die Mausposition eins von x"). <div class="hover-tail" data-t="200" data-von="128.3" data-bis="169.4"><p
// class="hover-tail-box" hidden>... {G} ... {N} ...</p></div>: von and bis are the counts at the strip's two ends, t the
// words; {G} is the count at the mouse, {N} the bell curve's one in N. Hovered on the presenter's slide it shows on the
// beamer too. Only a real mouse, and never while editing.
const hoverTail = (function () {
  let cur = null;
  const UNITS = [[1e24, 'Quadrillion', 'Quadrillionen'], [1e21, 'Trilliarde', 'Trilliarden'], [1e18, 'Trillion', 'Trillionen'],
                 [1e15, 'Billiarde', 'Billiarden'], [1e12, 'Billion', 'Billionen'], [1e9, 'Milliarde', 'Milliarden'], [1e6, 'Million', 'Millionen']];
  const two = v => +v.toPrecision(2);                 // two digits are all a bell curve promises out here
  function nice(n) {                                  // 1,3 Billionen, 48.000
    for (const [u, one, many] of UNITS) if (n >= u) {
      const v = two(n / u);
      return v.toLocaleString('de-DE') + ' ' + (v === 1 ? one : many);
    }
    return two(n).toLocaleString('de-DE');
  }
  function oneIn(g, t) {                              // upper tail of the normal curve, asymptotic: fine from z = 3 on
    const z = (g - t / 2) / Math.sqrt(t / 4), i = 1 / (z * z);
    return Math.sqrt(2 * Math.PI) * z * Math.exp(z * z / 2) / (1 - i + 3 * i * i - 15 * i * i * i);
  }
  function show(el, f) {
    const box = el.querySelector('.hover-tail-box');
    if (!box.dataset.tpl) box.dataset.tpl = box.innerHTML;
    if (f === null) { box.hidden = true; return; }
    const t = +el.dataset.t, von = +el.dataset.von, bis = +el.dataset.bis;
    const g = Math.max(Math.ceil(von), Math.round(von + f * (bis - von)));   // whole words, the first one past the start
    box.innerHTML = box.dataset.tpl.replace('{G}', g).replace('{N}', nice(oneIn(g, t)));
    box.style.left = f * 100 + '%';
    box.hidden = false;
  }
  function to(el, f) {
    if (cur && cur !== el) show(cur, null);
    cur = el;
    if (el) show(el, f);
    if (PRESENTER) link.send({ t: 'tail', si: si, f: el ? f : null });
  }
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !e.target.closest) return;
    const el = e.target.closest('.hover-tail');
    if (!el || el.matches('.step:not(.on)') || document.documentElement.classList.contains('deck-edit')
      || (PRESENTER && !el.closest('.slide.live'))) { if (cur) to(null); return; }
    const r = el.getBoundingClientRect();
    to(el, Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)));
  }, true);
  document.documentElement.addEventListener('pointerleave', () => { if (cur) to(null); });
  addEventListener('keydown', e => { if (cur && /^(Arrow|Page|Home|End|Esc)/.test(e.key)) to(null); }, true);
  return { apply: m => { const el = slides[m.si] && slides[m.si].querySelector('.hover-tail'); if (el) show(el, m.f); } };   // beamer
})();
// A text cut into its tokens: the mouse on a token shows what the model really gets, as in the token lab - the piece in its
// colour, a leading space as a faint dot, its number under it (Doc, 01.12.2026, ai-wasserzeichen "Der süße Brei": "wenn man
// über den Text geht mit der Maus, soll man bitte das echte Token sehen. So wie in der Folie danach. Mit dem Hash").
// <p ... data-tok="9960" data-tok-sp="1" style="--tok-bg:...;--tok-rim:...">Es</p>: the number, the leading space, the
// colour; with data-ab="k" only from click k on (the click that colours the tokens). Any element, any deck. Hovered on the
// presenter's slide it shows on the beamer too. Only a real mouse, and never while editing.
const hoverTok = (function () {
  let cur = null;
  function show(el) {
    document.querySelectorAll('.tok-tip').forEach(b => b.remove());
    const sl = el && el.closest('.slide');
    if (!sl) return;
    const k = sl.getBoundingClientRect().width / sl.offsetWidth || 1;   // the slide is scaled: back to its 960 x 540
    const r = el.getBoundingClientRect(), s = sl.getBoundingClientRect(), cs = getComputedStyle(el);
    const tip = document.createElement('div'), piece = document.createElement('b'), no = document.createElement('small');
    tip.className = 'tok-tip';
    if (el.dataset.tokSp) { const sp = document.createElement('i'); sp.textContent = '·'; piece.appendChild(sp); }
    piece.appendChild(document.createTextNode(el.textContent));
    ['--tok-bg', '--tok-rim'].forEach(v => { const c = cs.getPropertyValue(v).trim(); if (c) piece.style.setProperty(v, c); });
    no.textContent = '#' + (+el.dataset.tok).toLocaleString('de-DE');
    tip.append(piece, no);
    tip.style.left = ((r.left + r.width / 2 - s.left) / k) + 'px';
    tip.style.top = ((r.top - s.top) / k - 6) + 'px';
    sl.appendChild(tip);
  }
  function on(t) {
    return !document.documentElement.classList.contains('deck-edit') && (!t.hasAttribute('data-ab') || t.classList.contains('ab-da'))
      && !t.closest('.ov-thumb') && (!PRESENTER || !!t.closest('.slide.live'));
  }
  function to(t) {
    if (t === cur) return;
    cur = t;
    show(t);
    if (PRESENTER) {
      const sl = t && t.closest('.slide');
      link.send({ t: 'tok', si: si, n: sl ? [...sl.querySelectorAll('[data-tok]')].indexOf(t) : -1 });
    }
  }
  addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse' || !e.target.closest) return;
    const t = e.target.closest('[data-tok]');
    to(t && on(t) ? t : null);
  }, true);
  document.documentElement.addEventListener('pointerleave', () => to(null));
  addEventListener('keydown', e => { if (cur && /^(Arrow|Page|Home|End|Esc)/.test(e.key)) to(null); }, true);
  return { apply: m => show(m && m.n >= 0 && slides[m.si] ? slides[m.si].querySelectorAll('[data-tok]')[m.n] : null) };   // beamer
})();
// On a tablet a finger steps through the slide as the arrow keys do: a tap on, a swipe to the left on, to the right back.
// The mouse click stays out (30.10.2026) - only touch and pen (Doc, 31.10.2026: "wie man auf dem Pad die Animation
// überhaupt ausführen kann. Denn dadurch, dass jetzt der Mausklick weg ist"). Never while editing, drawing or remote
// controlling, and never on a button, a link, a field, Solita's box, a lab or an open overview.
(function () {
  const NOT = '#hud, #nav, #ask, #ask-line, #ask-panel, #pres, #help, #overview, #ink-bar, #countdown, a, button, input, textarea, '
    + 'select, label, .play-big, .labframe, .ani-ctl, [contenteditable], [data-pop], .pop';
  let down = null;
  addEventListener('pointerdown', e => {
    down = null;
    if (e.pointerType === 'mouse' || !e.isPrimary || !e.target.closest) return;
    const r = document.documentElement.classList;
    if (r.contains('deck-edit') || r.contains('ink-pen') || r.contains('ink-remote') || r.contains('presenter')) return;
    if (e.target.closest(NOT) || document.querySelector('.pop:not([hidden])')) return;   // a tap beside an open box only closes it
    down = { x: e.clientX, y: e.clientY, t: e.timeStamp };
  }, true);
  addEventListener('pointercancel', () => { down = null; }, true);
  addEventListener('pointerup', e => {
    const d = down; down = null;
    if (!d || e.pointerType === 'mouse') return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    const help = document.getElementById('help');
    if (help && !help.hidden) return;                // the click handler closes the help
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) turn(dx < 0 ? next : prev);
    else if (Math.abs(dx) < 12 && Math.abs(dy) < 12 && e.timeStamp - d.t < 600) turn(next);
  }, true);
  // a finger while Solita talks skips as the arrows do: she goes on at the new point (Doc, 03.11.2026, on the phone:
  // "wenn ich da links und rechts auf die Folie tippe, dann hört Solita wieder auf zu sprechen"); during a drum roll
  // the turn waits, she too
  function turn(go) {
    const talking = narr.playing;
    if (talking && trommel.laeuft()) return;
    narr.stop(); go();
    if (talking) setTimeout(function () { if (!narr.playing) narr.toggle(); }, 0);
  }
})();
// A mouse click on a part that comes with a click - a bullet line, a column, a label, a table row, any .step - makes it
// the current step: the slide is built up to its click group and the box sits there, so single bullets can be skipped.
// A click on an earlier one takes the box back exactly as the left arrow would: the lines stay in view (they always
// are), a part that only shows with a later click goes again. The arrows go on from there; beamer and presenter follow
// through paint() like an arrow press, so Solita's "step:N", the drum roll (one step forward only) and drawn animations
// see an ordinary step (Doc, 11.11.2026: "wenn ich mit der Maus ein Bullet klicke, sollte er direkt die Box kriegen.
// Manchmal will ich einzelne Bullets überspringen, wenn ich das nur mit den Pfeiltasten kann, geht das nie.").
// Only a real mouse - a finger's tap still steps on (above). Never while editing or drawing, never in the overview or a
// preview, never on a link, button, field, ? mark, zoom picture, Solita's box or a lab, and not the click that only
// closes an open box or the help. While Solita talks it skips as the arrows do: she goes on at the new point.
(function () {
  const NOT = '#hud, #nav, #ask, #ask-line, #ask-panel, #help, #overview, #ink-bar, #countdown, a, button, input, '
    + 'textarea, select, label, .play-big, .labframe, .ani-ctl, [contenteditable], [data-pop], .pop, .pop-mark, '
    + '[data-zoom], .zoom-big, .ov-thumb, .p-thumb, .vorhang';
  let mouse = false, busy = false;                    // pressed with the mouse; a box or the help was open at the press
  addEventListener('pointerdown', e => {
    mouse = e.pointerType === 'mouse';
    const help = document.getElementById('help');
    busy = !!document.querySelector('.pop:not([hidden])') || !!(help && !help.hidden);
  }, true);
  const shown = el => getComputedStyle(el).visibility !== 'hidden';   // a part not there yet ("step kommt") is no target
  // The part under the mouse. A figure's svg often lies over the bullet lines (the 816x330 picture box of svgfig) and in
  // the presenter's copy the slide takes no pointer at all - so text parts (lines, columns, labels, rows and the parts
  // inside them) are found by their boxes, the smallest one wins (a part inside its line). A figure part only counts
  // where it is really hit. A text that lets the clicks through on the beamer (pointer-events none) is no target
  // either - in the presenter that is read off the deck's own slide, its copy takes no pointer anywhere
  const TEXT = 'p.step, li.step, tr.step, p .step, li .step, td .step';
  // A box laid over the slide (the curtain: big in the middle it takes the whole slide) is never a target, and while it
  // stands open it covers the lines under it - a click there does nothing (Marie for Doc, 11.11.2026). Shrunk to its
  // corner it lets the clicks through to the lines (pointer-events none). In the presenter's copy that is read off the
  // deck's own slide
  const OVERLAY = '.vorhang';
  const through = (sl, sel, el, i) => {               // the element lets clicks through on the beamer
    const own = sl === slides[si] ? el : slides[si].querySelectorAll(sel)[i];
    return !!own && getComputedStyle(own).pointerEvents === 'none';
  };
  function under(sl, t, x, y) {
    const hit = t.closest('.step');
    if (hit && sl.contains(hit) && shown(hit)) return hit;
    const covered = [...sl.querySelectorAll(OVERLAY)].some((o, i) => {
      const b = o.getBoundingClientRect();
      return shown(o) && b.width && x >= b.left && x <= b.right && y >= b.top && y <= b.bottom && !through(sl, OVERLAY, o, i);
    });
    if (covered) return null;
    const list = [...sl.querySelectorAll(TEXT)];
    let own = sl === slides[si] ? list : [...slides[si].querySelectorAll(TEXT)];
    if (own.length !== list.length) own = null;
    let best = null, area = Infinity;
    list.forEach((el, i) => {
      if (el instanceof SVGElement || el.closest(OVERLAY)) return;
      const b = el.getBoundingClientRect(), a = b.width * b.height;
      if (!a || x < b.left || x > b.right || y < b.top || y > b.bottom || a >= area || !shown(el)) return;
      if (own && getComputedStyle(own[i]).pointerEvents === 'none') return;
      best = el; area = a;
    });
    return best;
  }
  addEventListener('click', e => {
    if (!e.isTrusted || e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || !e.target.closest) return;
    if (!(e.pointerType ? e.pointerType === 'mouse' : mouse) || busy) return;
    const r = document.documentElement.classList;
    if (r.contains('deck-edit') || r.contains('ink-pen') || r.contains('ink-remote')) return;
    if (e.target.closest(NOT)) return;
    const marked = getSelection();                     // a drag that marked words is not a click on the line
    if (marked && !marked.isCollapsed && String(marked).trim()) return;
    // only the slide on screen: the deck's own, or the presenter's live copy (not its previews, not the strip)
    const sl = PRESENTER ? e.target.closest('.p-cur') && document.querySelector('.p-cur .slide.live')
                         : e.target.closest('.slide') === slides[si] && slides[si];
    const el = sl && under(sl, e.target, e.clientX, e.clientY);
    if (!el) return;
    const g = grp(el);
    if (isNaN(g)) return;
    const to = Math.max(1, Math.min(g + 1, groups(slides[si])));
    if (to === step && !ganz) return;                 // already the current one
    if (trommel.laeuft()) return;                     // the drum still rolls: the click waits for the crash, as next()
    const talking = narr.playing;
    narr.stop();
    ganz = false; step = to; paint();
    if (talking) setTimeout(function () { if (!narr.playing) narr.toggle(); }, 0);
  });
})();
// Chrome's own menu (save image, copy image, inspect ...) never comes up in a deck: a right click or a long press
// on the board opened it over the slide (Doc, 28.09.2026: "das dumme Menu von Chrome ... unbedingt überschreiben
// (nix)"). The deck's own menus (Solita's box, the overview's slide menu) still open; text fields keep theirs, to paste.
addEventListener('contextmenu', e => {
  if (e.target.closest && e.target.closest('input, textarea, [contenteditable]:not([contenteditable="false"])')) return;
  e.preventDefault();
});
/* The buzzer's QR on a slide (Doc, 11.11.2026: "den QR-Code machen für das Buzzer-Tool ... eine Extra-Seite"): any
   slide of any deck may hold <div class="buzzer-qr"></div> (deck.css), and this fills it with the QR of
   buzzer.html?c=<code>. The code is this computer's code of the day (Buzzer.code(), js/buzzer.js); the presenter's bar
   listens to the same one in a deck with such a QR (presBuzzer), and a code typed in there shows up here at once (the
   storage event - both windows share the code). The class always goes to the live page, so it works from localhost too. */
(function () {
  if (!document.querySelector('.slide .buzzer-qr')) return;
  const own = [].find.call(document.scripts, function (s) { return /\/deck\.js(\?|$)/.test(s.src); });
  const base = own ? own.src : location.href;
  function lade(src) {
    return new Promise(function (ok, no) {
      const s = document.createElement('script');
      s.src = new URL(src, base).href; s.onload = ok; s.onerror = no;
      document.head.appendChild(s);
    });
  }
  let shown = '';
  function draw() {
    const link = Buzzer.link();
    if (link === shown) return;
    shown = link;
    const q = qrcode(0, 'L');                        // L: bigger modules in a small field - a beamer shows it clean
    q.addData(link);
    q.make();
    const qr = q.createSvgTag({ scalable: true, margin: 0 });
    // and the code under it, just in case (Doc, 11.11.2026: "dass der Code ... drunter steht, just in case") - for a
    // phone whose camera does not open the link: buzzer.html asks for exactly this. Under the box, which keeps its
    // place and size (deck.css .buzzer-qr .bq-code)
    const code = String(Buzzer.code()).replace(/[^0-9]/g, '');
    const line = '<span class="bq-code"><small>CODE</small> ' + code + '</span>';
    // every box, the overview's copies too
    document.querySelectorAll('.buzzer-qr').forEach(function (b) { b.innerHTML = qr + line; });
  }
  (window.ladeSkript ? Promise.resolve() : lade('../js/lade-skript.js'))
    .then(function () { return window.Buzzer ? null : lade('../js/buzzer.js'); })
    .then(function () { return typeof qrcode !== 'undefined' ? null : lade('../svp/qrcode.min.js'); })
    .then(function () {
      draw();
      addEventListener('storage', function (e) { if (e.key === 'buzzer-code') draw(); });
    }, function () { /* no buzzer here (offline file copy): the box stays empty and hidden */ });
})();
/* The survey at the end of a deck (Doc, 11.11.2026: "am Ende jeder Präsentation ... eine Umfrage"): a slide with
   <div class="vote-box"></div> (vorspann/umfrage.html) gets its QR, counter and result from deck-vote.js - loaded only
   in a deck that has one. */
(function () {
  if (!document.querySelector('.slide .vote-box')) return;
  const own = [].find.call(document.scripts, function (s) { return /\/deck\.js(\?|$)/.test(s.src); });
  const s = document.createElement('script');
  s.src = new URL('deck-vote.js', own ? own.src : location.href).href;
  document.head.appendChild(s);
})();
/* "Üben & Nachlesen" at the end of a deck (Doc, 11.11.2026: "den Verweis auf die Aufgaben ..., die wir im
   Stoffverteilungsplan haben ... Und natürlich auch zu den Seiten im Mathebuch"): a slide with
   <div class="verweise-box"></div> (vorspann/verweise.html) gets the week's exercises and the book's pages from
   deck-verweise.js - loaded only in a deck that has one. */
(function () {
  if (!document.querySelector('.slide .verweise-box')) return;
  const own = [].find.call(document.scripts, function (s) { return /\/deck\.js(\?|$)/.test(s.src); });
  const s = document.createElement('script');
  s.src = new URL('deck-verweise.js', own ? own.src : location.href).href;
  document.head.appendChild(s);
})();
// the lab bar's link label is set here, one place for every deck (Doc, 12.11.2026: "Beschriftung, ja, kann sie so
// machen"): "Öffne das Lab in neuem Tab" in a deck's file shows as "Lab in neuem Tab öffnen ↗", the same pattern for
// "Öffne DOCPAD …" and "Öffne die Seite …". Any other text a bar carries stays as written.
document.querySelectorAll('.labbar a[target="_blank"]').forEach(a => {
  const m = a.textContent.trim().match(/^Öffne (?:das |die |den |der )?(.+?) in neuem Tab$/);
  if (m) a.textContent = m[1] + ' in neuem Tab öffnen ↗';
});
// the lab bar sits right on top of its lab: each slide places its lab frame itself, so read that frame's top.
// A note that runs under the bar (a long one, mathe11-nichtlinear) pushes it up above the note instead.
// A bar Doc placed himself in the deck editor (deck-label.js: it has a left of its own) stays where he put it; the
// file's own style is kept aside first, so the editor can tell the file what it held (data-file-style).
function placeLabBar(s) {
  const bar = s && s.querySelector('.labbar'), frame = s && s.querySelector('.labframe');
  const top = frame ? parseFloat(frame.style.top) : NaN;
  if (!bar || !(top > 0) || bar.style.left) return;
  if (bar.dataset.fileStyle === undefined) bar.dataset.fileStyle = bar.getAttribute('style') || '';
  bar.style.top = 'auto';
  bar.style.bottom = (540 - top + 3) + 'px';
  const note = s.querySelector('.labnote');
  if (!note || !note.textContent.trim()) return;
  const r = document.createRange();
  r.selectNodeContents(note);
  const t = r.getBoundingClientRect(), b = bar.getBoundingClientRect();
  if (t.right > b.left - 8 && t.bottom > b.top && t.top < b.bottom) bar.style.bottom = (540 - note.offsetTop + 3) + 'px';
}
painted.push(() => placeLabBar(slides[si]));
addEventListener('load', () => placeLabBar(slides[si]));   // formulas in the note are wider once KaTeX has drawn them
// a lab that stands free (.labframe.bare, deck.css): its page's ground goes, and a lab that can widen fills the frame's
// width - DOCPAD's CPWide, the call its Mac shell makes (Doc, 05.10.2026: "Zieh den ruhig breit"); it is not kept as
// DOCPAD's own width. Every page the frame loads (DOCPAD's password page first, then the app), copies in the presenter too.
function bareLab(f) {
  if (!f || f.tagName !== 'IFRAME' || !f.closest('.labframe.bare')) return;
  try {
    const d = f.contentDocument;
    if (!d || !d.body) return;
    d.documentElement.style.background = d.body.style.background = 'transparent';
    // .kompakt: DOCPAD opens as it always does, compact, and Doc pulls it wide himself (Doc, 24.11.2026: "nicht
    // ausgefahren ... die kleine Show mit den Tastaturen")
    if (f.contentWindow.CPWide && !f.closest('.labframe.kompakt')) f.contentWindow.CPWide(99);
  } catch (e) { }                                     // a lab from elsewhere keeps its ground
}
// a lab on a slide scrolls with the start page's bar (index.html: thin, dark track, muted blue-grey thumb), not the
// browser's broad white one (Doc, 29.10.2026, the book on the lab slide: "die Scrollbar ... sieht sehr unschön aus ...
// Guck mal auf Index, da haben wir schöne Scrollbars") - only inside DocPoint, the page itself keeps its own
function labBar(f) {
  if (!f || f.tagName !== 'IFRAME' || !f.closest('.labframe')) return;
  try {
    const d = f.contentDocument;
    if (!d || !d.head || d.getElementById('deck-lab-bar')) return;
    const s = d.createElement('style');
    s.id = 'deck-lab-bar';
    // the webkit rules, not scrollbar-width/-color: Chrome drops those rules as soon as the standard pair is set, and
    // "thin" cannot be made narrower (Doc, 29.10.2026: "etwas schmaler noch") - the pair only where webkit is missing
    // the track in the lab's own ground, solid: a see-through one let the frame's white page ground shine through
    // (Doc, 29.10.2026: "dahinter doch noch irgendwas Weißes")
    const clear = c => /^rgba\(.*,\s*0\)$|transparent/.test(c);   // body first, else the page's own ground
    const gb = getComputedStyle(d.body).backgroundColor, gh = getComputedStyle(d.documentElement).backgroundColor;
    const ground = !clear(gb) ? gb : !clear(gh) ? gh : 'transparent';
    s.textContent = '::-webkit-scrollbar{width:7px;height:7px;background:' + ground + '}'
      + '::-webkit-scrollbar-track{background:' + ground + '}'
      + '::-webkit-scrollbar-thumb{background:linear-gradient(180deg,rgba(78,92,118,.95) 0%,rgba(52,64,86,.92) 100%);'
      + 'border-radius:999px;border:1px solid rgba(34,42,58,.85);box-shadow:0 0 8px rgba(0,0,0,.35)}'
      + '::-webkit-scrollbar-corner{background:transparent}'
      + '@supports not selector(::-webkit-scrollbar){*{scrollbar-width:thin;scrollbar-color:rgba(72,88,112,.95) rgba(38,46,64,.88)}}';
    d.head.appendChild(s);
  } catch (e) { }                                     // a lab from elsewhere keeps its bar
}
document.addEventListener('load', e => { bareLab(e.target); labBar(e.target); }, true);   // a frame's load does not bubble: caught on the way down
document.querySelectorAll('.labframe.bare iframe').forEach(bareLab);
document.querySelectorAll('.labframe iframe').forEach(labBar);
// A lab that loaded while its slide was hidden (display:none) measured 0 x 0 and may have laid itself out at that size:
// the Tagebuch's pages stayed dark until a reload (Doc, 24.11.2026: "irgendwas fehlt da noch ein Reset, dass das Labor
// sofort sichtbar ist"; cyber-canvas.js heals itself since 28.09.2026, other pages do not). So the first time its slide
// shows, such a frame loads once more, now at its real size. In a show the beamer reloads its labs for every slide
// anyway (mirror.fresh) and the presenter makes its live copy fresh, so there nothing more happens here.
if (!PRESENTER) {
  const hiddenLoaded = new WeakSet();
  const slideOf = f => f.closest && f.closest('section.slide');
  const loadedHidden = f => {
    const s = slideOf(f);
    try { if (s && !s.classList.contains('on') && f.contentWindow.location.href !== 'about:blank') hiddenLoaded.add(f); } catch (e) { }
  };
  document.addEventListener('load', e => { if (e.target.tagName === 'IFRAME' && e.target.closest('.labframe')) loadedHidden(e.target); }, true);
  document.querySelectorAll('.labframe iframe').forEach(f => {   // loaded before this line ran
    try { if (f.contentDocument && f.contentDocument.readyState === 'complete') loadedHidden(f); } catch (e) { }
  });
  // ... and it stays out of sight until the new load has laid itself out, then fades in: the page laid out at 0 x 0 showed
  // for a moment as a squeezed strip before the reload (Doc, 25.11.2026, the Tagebuch: "Das sieht wirklich doof aus").
  // In a show the beamer's frames reload for every slide (mirror.fresh, on the presenter's word) - there, too, a frame
  // is hidden from the moment its slide shows until that load. A frame that loads nothing more shows after 3 s anyway.
  function untilLoaded(f) {
    let done = false, timer = 0;
    const show = () => {
      if (done) return;
      done = true; clearTimeout(timer); f.removeEventListener('load', show);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        f.style.visibility = '';
        try { f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' }); } catch (e) { }
      }));
    };
    f.style.visibility = 'hidden';
    f.addEventListener('load', show);
    timer = setTimeout(show, 3000);
  }
  let lastSlide = -1;
  painted.push(() => {
    const s = slides[si];
    if (!s || si === lastSlide) return;               // a click on the same slide changes nothing here
    lastSlide = si;
    const show = !!window.__deckReplica;              // a show: mirror.fresh loads them as the presenter turns
    s.querySelectorAll('.labframe iframe').forEach(f => {
      if (show) { hiddenLoaded.delete(f); untilLoaded(f); return; }
      if (!hiddenLoaded.has(f)) return;
      hiddenLoaded.delete(f);
      untilLoaded(f);
      try { f.contentWindow.location.reload(); } catch (e) { f.src = f.getAttribute('src'); }
    });
  });
}
// the footer triangles: one whole slide back or forth, shown fully built - no click steps
(function () {
  const prevB = document.getElementById('nav-prev'), nextB = document.getElementById('nav-next');
  if (!prevB || !nextB) return;
  const tri = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '" fill="currentColor" stroke="none"/></svg>';
  const PREV = 'M16 5L7 12L16 19Z', NEXT = 'M8 5L17 12L8 19Z';
  prevB.innerHTML = tri(PREV);
  nextB.innerHTML = tri(NEXT);
  prevB.onclick = () => jump(-1);
  nextB.onclick = () => jump(1);
  painted.push(() => { prevB.disabled = si === 0; nextB.disabled = si === slides.length - 1; });

  // a lab's fullscreen icon on a slide: the lab takes the whole slide, not the screen (Doc, 17.09.2026).
  // The lab asks with 'lab-slide-full' on its iframe; the lab keeps its own height (LAB_MIN_H) and rides a
  // new scale, then hears back with 'deck-lab-full' to swap its icon. Esc or turning the slide shrinks it again.
  function labFull(frame, on) {
    const f = frame.querySelector('iframe');
    if (!f || on === frame.classList.contains('full')) return;
    if (on) f.dataset.small = f.style.cssText;
    frame.classList.toggle('full', on);
    if (on) {
      const s = frame.clientHeight / parseFloat(f.style.height);
      f.style.width = frame.clientWidth / s + 'px';
      f.style.transform = 'scale(' + s + ')';
    } else f.style.cssText = f.dataset.small;
    // a lab grown to the whole presentation lies over the deck's own controls - they hide while it is (Doc, 04.11.2026:
    // "im Vollbildmodus ... oben drüber, dass man die Bedienelemente gar nicht mehr sieht"); Esc and the lab's own
    // button bring them back. deck.css html.lab-voll
    document.documentElement.classList.toggle('lab-voll', !!document.querySelector('.labframe.full'));
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event('deck-lab-full')); } catch (e) { }
    try { f.contentWindow.document.dispatchEvent(new f.contentWindow.Event('fullscreenchange')); } catch (e) { }
  }
  // A lab that goes full screen on its own - requestFullscreen on its page instead of the icon above (DOCPAD: a double
  // click on the case) - took the whole screen while every other lab took the slide (Doc, 05.10.2026: "beim Docpad wird
  // es zum ganzen Screen gemacht ... dass ich das auf die Folie beim Docpad bezieht"). So every page in a lab frame
  // has its full screen bent onto the slide: requestFullscreen grows the frame, exitFullscreen shrinks it,
  // fullscreenElement answers for the slide, and 'fullscreenchange' comes as before (labFull). At every load again:
  // DOCPAD moves on from its password page to app/.
  function labFullscreenOnSlide(f) {
    const frame = f.closest && f.closest('.labframe');
    let w = null;
    try { w = f.contentWindow; if (w) void w.document; } catch (e) { return; }   // another origin: not ours to bend
    if (!frame || !w || w.__deckFullscreen) return;
    w.__deckFullscreen = true;
    const an = () => { labFull(frame, true); return Promise.resolve(); };
    const aus = () => { labFull(frame, false); return Promise.resolve(); };
    ['requestFullscreen', 'webkitRequestFullscreen'].forEach(k => { w.Element.prototype[k] = an; });
    ['exitFullscreen', 'webkitExitFullscreen'].forEach(k => { w.Document.prototype[k] = aus; });
    ['fullscreenElement', 'webkitFullscreenElement'].forEach(k => Object.defineProperty(w.Document.prototype, k,
      { configurable: true, get() { return frame.classList.contains('full') ? this.documentElement : null; } }));
    w.addEventListener('keydown', e => { if (e.key === 'Escape') labFull(frame, false); });   // Esc as the real one
  }
  document.addEventListener('load', e => { if (e.target.tagName === 'IFRAME') labFullscreenOnSlide(e.target); }, true);
  document.querySelectorAll('.labframe iframe').forEach(labFullscreenOnSlide);
  document.addEventListener('lab-slide-full', function (e) {
    const frame = e.target.closest && e.target.closest('.labframe');
    if (frame) labFull(frame, !frame.classList.contains('full'));
  });
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('.labframe.full').forEach(fr => labFull(fr, false));
  });
  painted.push(() => slides.forEach((s, i) => {
    if (i !== si) s.querySelectorAll('.labframe.full').forEach(fr => labFull(fr, false));
  }));

  // "H" right of the triangles: all keys of the deck (Doc, 17.09.2026: "zeig darauf ein Help O - Overview etc.").
  // It carries the key that opens it - the "?" belongs to Solita's line now (Doc, 23.09.2026: "links ? -> H").
  const helpB = document.createElement('button');
  helpB.id = 'nav-help'; helpB.type = 'button'; helpB.textContent = 'H';
  helpB.title = 'Tastenkürzel (H)'; helpB.setAttribute('aria-label', 'Hilfe: Tastenkürzel');
  const help = document.createElement('div');
  help.id = 'help'; help.hidden = true;
  help.setAttribute('role', 'dialog'); help.setAttribute('aria-label', 'Tastenkürzel');
  // Cmd and Win as the symbols printed on the keys, not as words (Doc, 17.09.2026)
  const ICON = {
    Cmd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'
       + '<path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/></svg>',
    Win: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 2h8.5v8.5H2zM13.5 2H22v8.5h-8.5zM2 13.5h8.5V22H2zM13.5 13.5H22V22h-8.5z"/></svg>'
  };
  // '/' = a wider gap between alternatives, no slash drawn; '|' = a narrower one between two single keys
  const K = keys => keys.map(k => k === '/' ? '<span class="or"></span>' : k === '|' ? '<span class="or near"></span>'
    : ICON[k] ? '<kbd class="ico" title="' + k + '" aria-label="' + k + '">' + ICON[k] + '</kbd>'
    : '<kbd>' + k + '</kbd>').join('');
  const hint = word => '<span class="hint">' + word + '</span>';   // what the letter stands for
  const avatar = document.querySelector('#ask-btn img');   // her photo bottom right, shown small in the Solita row
  const pic = avatar ? ' <img class="navpic" src="' + avatar.src + '" alt="">' : '';
  // Tabs (Doc, 03.11.2026: "mindestens die drei Tabs ... die wichtigsten natürlich sofort im ersten Tab"): what a talk
  // needs, then beamer and tools; deck-edit.js adds "Bearbeiten" on Doc's machine (window.DeckHelp.tab). The help always
  // opens on the first. null = a thin line between groups (Doc, 17.09.2026)
  const tabs = [
    { name: 'Vortragen', rows: [
      [K(['→', '|', '↓']), 'Nächster Schritt – auch ein Klick auf die Folie'],
      [K(['←', '|', '↑']), 'Einen Schritt zurück'],
      [K(['A']) + hint('Alles'), 'Alles auf der Folie zeigen'],
      [K(['Shift', '→', '/', 'Shift', '←']), 'Ganze Folie vor / zurück – wie '
        + '<span class="navbtn">' + tri(PREV) + '</span><span class="navbtn">' + tri(NEXT) + '</span>'],
      [K(['Home', '|', 'End']), 'Erste / letzte Folie'],
      [K(['1', '7', 'Enter']), 'Zu Folie 17 springen'],
      [K(['O']) + hint('Overview'), 'Übersicht aller Folien'],
      [K([MAC_KEYS ? 'Cmd' : 'Strg', 'O']), 'Übersicht fürs Publikum – mit Referentenansicht nur auf dem Beamer, deine Ansicht bleibt'],
      [K(['V']) + hint('Vollbild'), 'Vollbild – mit Beamer: Präsentation + Referentenansicht'],
      ...(jeopardy.available ? [[K(['J']) + hint('Jeopardy'), 'Jeopardy-Musik, 30 s – noch einmal J beendet sie']] : []),
      null,
      [K(['Leertaste', '/', 'P']), 'Während Solita erklärt: Pause / weiter – ein Pfeil springt, sie spricht dort weiter' + pic],
      null,
      [K(['Esc']), 'Schließen – beendet auch die Präsentation'],
      [K(['H']), 'Diese Hilfe']
    ] },
    { name: 'Beamer & Werkzeuge', rows: [
      [K(['R']), 'Referentenansicht von Hand öffnen'],
      [K(['Cmd', 'F1', '/', 'Win', 'P']), 'Keine Referentenansicht? Bildschirm erweitern statt spiegeln – <b>erst dann</b> das Deck neu laden und starten'],
      ...('isExtended' in screen ? [['<span class="help-dot one"></span>',
        'Oranger Punkt am Vollbild-Knopf: nur ein Bildschirm – am Board heißt das gespiegelt'],
        ['<span class="help-dot ext"></span>', 'Grüner Punkt: Bildschirm erweitert – Präsentation kann starten']] : []),
      [K(['L']), 'Laserpointer an / aus – auch der Knopf rechts neben H'],
      [K([FREEZE_KEY]) + hint('Freeze'), 'Beamer einfrieren: das Bild an der Wand bleibt stehen, du blätterst in der Referentenansicht weiter – noch einmal ' + FREEZE_KEY + ': der Beamer springt dorthin, wo du bist'],
      [K(['T']) + hint('Tafel'), 'Rückspiegel: die Tafel live in der Referentenansicht statt der übernächsten Folie – Chrome fragt beim Start'],
      [K(['N']) + hint('Natur'), 'Naturbild hinter den Folien wechseln – nach dem letzten wieder ohne'],
      null,
      [K(['Leertaste', '/', 'P']), 'Solita zuhören lassen – die Frage sprechen' + pic]
    ] }
  ];
  let open = 0;
  // every tab's table in the same grid cell: the card keeps the size of the largest, the tab row never jumps
  function paintHelp() {
    // the title a filled pill "Hilfe": as plain caps beside the tabs it read as a tab of its own (Doc, 03.11.2026)
    help.innerHTML = '<div class="help-head"><h4 class="help-pill">Hilfe</h4><div class="help-tabs" role="tablist">'
      + tabs.map((t, i) => '<button type="button" role="tab" data-i="' + i + '" aria-selected="' + (i === open) + '">' + t.name + '</button>').join('')
      + '</div></div><div class="help-pages">'
      + tabs.map((t, i) => '<table' + (i === open ? ' class="on"' : '') + ' role="tabpanel">'
        + t.rows.map(r => r ? '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'
                            : '<tr class="sep"><td colspan="2"></td></tr>').join('') + '</table>').join('')
      + '</div>';
  }
  function pick(i) {
    open = i;
    help.querySelectorAll('.help-tabs button').forEach((b, j) => b.setAttribute('aria-selected', String(j === i)));
    help.querySelectorAll('.help-pages table').forEach((t, j) => t.classList.toggle('on', j === i));
  }
  help.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.help-tabs button');
    if (b) { e.stopPropagation(); pick(+b.dataset.i); }
  });
  const toggleHelp = () => {
    help.hidden = !help.hidden;
    if (help.hidden) return;
    pick(0);
    // it opens upwards from the footer: never higher than the room above it (a phone has the footer mid-screen);
    // measured once shown - a hidden card has no offsetParent
    const p = help.offsetParent;
    help.style.maxHeight = p ? Math.max(160, p.getBoundingClientRect().top - 18) + 'px' : '';
  };
  // while the help is open the deck gets no key at all: ← → go through the tabs, H and Esc close it, everything else
  // stops here (Doc, 03.11.2026: "sollten sich die Pfeiltasten auf die Tabs oben beziehen ... das Deck muss dann
  // vollständig außen vor sein"). Window capture, registered before the deck's other key listeners, so it comes first;
  // Cmd/Ctrl/Alt keys pass (a reload must still work), a text being typed keeps its keys
  addEventListener('keydown', e => {
    if (help.hidden || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target && e.target.closest && e.target.closest('#ask, #linkgo, input, textarea, [contenteditable]')) return;
    e.stopImmediatePropagation();
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowLeft') {
      e.preventDefault();
      pick((open + (k === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length);
    } else if (k === 'h' || k === 'H' || k === 'Escape') { e.preventDefault(); toggleHelp(); }
    else if (k === ' ' || /^Arrow|^Page|^Home$|^End$/.test(k)) e.preventDefault();
  }, true);
  // a tab of its own from another script: rows(K, hint) gives [keys, text] rows as above
  window.DeckHelp = { tab(name, rows) { tabs.push({ name, rows: rows(K, hint) }); paintHelp(); } };
  paintHelp();
  nextB.after(helpB);
  helpB.after(help);
  helpB.onclick = toggleHelp;
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target && e.target.closest && e.target.closest('#ask, #linkgo, input, textarea')) return;   // a "?" typed to Solita
    if (e.key === 'h' || e.key === 'H') { toggleHelp(); e.preventDefault(); }   // only H - the ? belongs to Solita's line (Doc, 23.09.2026)
    else if (e.key === 'Escape' && !help.hidden) help.hidden = true;
  });
})();
// a nature photo under the light slides, deeply dimmed - N cycles (Doc, 01.10.2026). The picking lives in
// js/natur-bild.js, shared with Vorrechnen; deck.css puts the picture under the slides.
(function () {
  const s = document.createElement('script');
  s.src = new URL('../js/natur-bild.js', (document.currentScript && document.currentScript.src) || location.href).href;
  document.head.appendChild(s);
})();
// type the slide number, then Enter: 1 7 Enter jumps to slide 17 (Doc, 15.09.2026) - like
// PowerPoint the slide starts unbuilt; Esc or a 2.5 s pause drops the typed number
(function () {
  let buf = '', timer = 0;
  const box = document.createElement('div');
  box.id = 'jump';
  box.hidden = true;
  document.body.appendChild(box);
  const clear = function () { buf = ''; box.hidden = true; };
  addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^[0-9]$/.test(e.key)) {
      buf = (buf + e.key).replace(/^0+/, '').slice(-3);
      box.textContent = 'Folie ' + (buf || '0');
      box.hidden = false;
      clearTimeout(timer); timer = setTimeout(clear, 2500);
      e.preventDefault();
    } else if (e.key === 'Enter' && buf) {
      const n = parseInt(buf, 10);                 // past the end: the last slide (Doc, 17.09.2026)
      clear();
      if (n >= 1) {
        if (typeof narr !== 'undefined') narr.stop();   // a jump pauses Solita like turning by hand
        si = nth(n); step = 0; paint();
      }
      e.preventDefault();
    } else if (e.key === 'Escape' && buf) { clear(); }
  });
})();
// overview of all slides: o (or the grid button bottom right) opens it, a click jumps there,
// Esc, o or a click beside the tiles closes it (Doc, 15.09.2026: "Uebersicht ueber alle Folien").
// Cmd+O opens it for the class: in the presenter view on the beamer, not here (link.audKey below).
(function () {
  const ov = document.createElement('div');
  ov.id = 'overview';
  ov.hidden = true;
  document.body.appendChild(ov);
  const btn = document.createElement('button');
  btn.id = 'ovbtn';
  btn.type = 'button';
  btn.title = 'Übersicht aller Folien (o)';
  btn.setAttribute('aria-label', 'Übersicht aller Folien');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">'
    + '<rect x="2.5" y="2.5" width="8.5" height="8.5" rx="1.2"/><rect x="13" y="2.5" width="8.5" height="8.5" rx="1.2"/>'
    + '<rect x="2.5" y="13" width="8.5" height="8.5" rx="1.2"/><rect x="13" y="13" width="8.5" height="8.5" rx="1.2"/></svg>';
  // bottom left since 30.09.2026, behind the H, the pen and the laser, with the fullscreen button after it (Doc: "die
  // auch nach links") - it stood bottom right, next to play and fullscreen
  const navBox = document.getElementById('nav'), hudBox = document.getElementById('hud');
  if (navBox) navBox.appendChild(btn); else if (hudBox) hudBox.insertBefore(btn, hudBox.firstChild); else document.body.appendChild(btn);
  let built = false;
  // In fullscreen the browser keeps Esc for itself: a press left fullscreen and ended the show, the overview still
  // open. While the overview is open, Esc is locked to the page (Keyboard Lock API, Chrome/Edge) and only closes it;
  // holding Esc still leaves fullscreen (Doc, 28.09.2026: "im overview soll ESC nur den Mode schließen").
  const kb = navigator.keyboard;
  function escLock() { escSync(); }                  // the shared lock (escWants) - the overview is one of its reasons
  escWants.push(function () { return !ov.hidden; });
  // the beamer window tells the presenter view whether its overview stands - Cmd+O there shows a pill and closes it
  function tell(on) { if (window.DeckLink && DeckLink.ov) DeckLink.ov(on); }
  function close() { ov.hidden = true; escLock(false); tell(false); }
  function build() {
    slides.forEach(function (s, i) {
      const cell = document.createElement('div');
      cell.className = 'ov-cell';
      const thumb = document.createElement('div');
      thumb.className = 'ov-thumb';
      const c = s.cloneNode(true);                     // a copy, fully built, without ids
      c.querySelectorAll('[id]').forEach(function (e) { e.removeAttribute('id'); });
      c.querySelectorAll('.flow').forEach(function (e) { e.remove(); });   // an empty canvas: the still picture shows
      if (PRESENTER) standIns(c);                      // the presenter runs its current slide live already
      c.classList.add('on');
      thumb.appendChild(c);
      const num = document.createElement('span');
      num.className = 'ov-num';
      cell.appendChild(thumb);
      cell.appendChild(num);
      cell.dataset.i = i;
      cell.addEventListener('click', function (e) {
        e.stopPropagation();
        if (typeof narr !== 'undefined') narr.stop();
        si = i; step = 0; paint(); close();
      });
      ov.appendChild(cell);
    });
    built = true;
    marks();
  }
  // hidden slides: dimmed and labelled while editing, gone from the overview for the class. Dragging is the
  // editor's business (decks/deck-edit.js) - it only ever gets the tiles when edit mode is on.
  function marks() {
    // the count is what the class sees, also while editing - there the hidden tiles are simply shown as well
    let k = 0, total = slides.filter(function (s, i) { return !hiddenSlide(i); }).length;
    [].forEach.call(ov.children, function (cell, i) {
      const off = hiddenSlide(i);                                   // the class attribute, not the edit mode
      cell.classList.toggle('off', off);
      // a hidden slide keeps its tile, in and out of edit mode (Doc, 21.09.2026: "nee lass bitte drin") -
      // the red frame and AUS say that the class does not see it, and a click still jumps there
      cell.hidden = false;
      // dragging and the right-click menu belong to the overview itself, not to edit mode - the editor that
      // wires them exists only on Doc's machine anyway (Doc, 21.09.2026: "das menu raus und unseres rein")
      cell.draggable = !!window.DeckEdit;
      const num = cell.querySelector('.ov-num');
      if (num) num.textContent = off ? 'aus' : (++k) + ' / ' + total;
    });
  }
  // the tiles as large as the window allows: try every column count, keep the one with the widest tile that
  // still fits width AND height (Doc, 17.09.2026: "im Overview den vorhandenen Platz ausnutzen"). Below
  // OV_MIN px a tile gets unreadable - then fixed columns of OV_MIN and the overview scrolls (phones).
  const OV_PAD = 28, OV_GAP = 18, OV_MIN = 200;
  function layout() {
    const n = [].filter.call(ov.children, function (c) { return !c.hidden; }).length || slides.length;
    const W = ov.clientWidth - 2 * OV_PAD, H = ov.clientHeight - 2 * OV_PAD;
    let c = 1, w = 0;
    for (let k = 1; k <= n; k++) {
      const r = Math.ceil(n / k);
      const t = Math.min((W - OV_GAP * (k - 1)) / k, (H - OV_GAP * (r - 1)) / r * 16 / 9);
      if (t > w) { w = t; c = k; }
    }
    if (w < OV_MIN) { c = Math.max(1, Math.floor((W + OV_GAP) / (OV_MIN + OV_GAP))); w = (W - OV_GAP * (c - 1)) / c; }
    ov.style.gridTemplateColumns = 'repeat(' + c + ',' + Math.floor(w) + 'px)';
  }
  function scale() {
    layout();
    ov.querySelectorAll('.ov-thumb').forEach(function (t) {
      t.firstChild.style.transform = 'scale(' + (t.clientWidth / 960) + ')';
    });
  }
  function open() {
    if (typeof narr !== 'undefined') narr.stop();
    if (!built) build();
    ov.hidden = false;
    escLock(true);
    // a lab that had the keys gives them back: Esc and o must reach the overview (Cmd+O also comes from inside a lab)
    const a = document.activeElement;
    if (a && a.tagName === 'IFRAME') a.blur();
    marks();
    curMark();
    scale();
    if (ov.children[si]) ov.children[si].scrollIntoView({ block: 'center' });
    tell(true);
  }
  function curMark() { [].forEach.call(ov.children, function (c, i) { c.classList.toggle('cur', i === si); }); }
  // the frame follows the deck while the overview stands: with Cmd+O the class sees the overview on the beamer and
  // the presenter's arrows move the highlighted slide there (Doc, 17.11.2026)
  painted.push(function () {
    if (ov.hidden || !built) return;
    curMark();
    if (ov.children[si]) ov.children[si].scrollIntoView({ block: 'nearest' });
  });
  // Hiding and showing runs through here, so the deck window and the presenter stay in step
  // (deck-slidemenu lives in decks/deck-edit.js and calls this; `quiet` = the other window told us).
  window.DeckSlides = {
    isHidden: hiddenSlide,
    setHidden: function (i, off, quiet) {
      if (!slides[i]) return;
      slides[i].classList.toggle('skip', !!off);
      const tile = ov.children[i] && ov.children[i].querySelector('.ov-thumb > .slide');
      if (tile) tile.classList.toggle('skip', !!off);
      if (skipped(si)) { const j = seek(si, 1); si = j >= 0 ? j : Math.max(0, seek(si, -1)); step = 0; }
      window.DeckOverview.refresh();
      if (window.DeckStrip) window.DeckStrip.refresh();
      if (!quiet && window.DeckLink) window.DeckLink.skip(i, !!off);
    },
  };
  // the editor (decks/deck-edit.js) opens and refreshes the overview through this
  window.DeckOverview = {
    open: open, close: close, isOpen: function () { return !ov.hidden; }, el: ov,
    refresh: function () { renumber(); if (built) { marks(); if (!ov.hidden) scale(); } paint(); },
  };
  // edit mode shows the hidden slides and takes them away again - and never leaves the deck standing on one
  ['deck-edit-on', 'deck-edit-off'].forEach(function (ev) {
    document.addEventListener(ev, function () {
      if (skipped(si)) { const j = seek(si, 1); si = j >= 0 ? j : Math.max(0, seek(si, -1)); step = 0; }
      window.DeckOverview.refresh();
    });
  });
  btn.addEventListener('click', function (e) { e.stopPropagation(); if (ov.hidden) open(); else close(); });
  ov.addEventListener('click', function (e) { e.stopPropagation(); close(); });
  addEventListener('resize', function () { if (!ov.hidden) scale(); });
  addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    // this one listens in the capture phase, so a question typed to Solita would reach it first:
    // 'o' would open the overview mid-sentence. Nothing from inside #ask belongs to the deck.
    // the start card too, and a text being edited on Doc's machine (decks/deck-edit.js)
    if (e.target && e.target.closest && e.target.closest('#ask, #linkgo, [contenteditable]')) return;
    if (e.key === 'o' || e.key === 'O') {
      if (ov.hidden) open(); else close();
      e.preventDefault(); e.stopImmediatePropagation(); return;
    }
    if (!ov.hidden) {                                  // nothing underneath moves meanwhile
      if (e.key === 'Escape') close();
      // E is the one key that still gets through: edit mode switches on with the overview open, which is
      // exactly where slides are moved and hidden (Doc, 21.09.2026: "kann ich E auch im OV drücken?").
      // F too: freezing the beamer is what one wants before looking for a slide here
      if (e.key === 'e' || e.key === 'E' || freezeKey(e)) return;
      e.preventDefault(); e.stopImmediatePropagation();
    }
  }, true);
})();
// fullscreen toggle - the same corner-bracket icon as the SVP pill, in and out
const ICON_ENTER = '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M16 3h3a2 2 0 0 1 2 2v3"/>'
  + '<path d="M8 21H5a2 2 0 0 1-2-2v-3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>';
const ICON_EXIT = '<path d="M3 8h3a2 2 0 0 0 2-2V3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/>'
  + '<path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/>';
const fullBtn = document.getElementById('full');
// with the overview on the left (Doc, 30.09.2026: "die auch nach links") - the deck pages still put it in the HUD
{ const ov = document.getElementById('ovbtn'); if (fullBtn && ov && ov.parentNode.id === 'nav') ov.after(fullBtn); }
// In the frame of js/deck-fullscreen.js ("The Making of" opens in fullscreen at once, Doc, 03.11.2026) the page around the
// deck holds the fullscreen: it counts as ours, and leaving it ends it there (the frame closes with it)
const fsHost = (function () {
  try { return window.frameElement && window.frameElement.closest('.deck-fullscreen') ? parent.document : null; } catch (e) { return null; }
})();
const fsIn = d => !!(d && (d.fullscreenElement || d.webkitFullscreenElement));
const fsOn = () => fsIn(document) || fsIn(fsHost);
const fsExit = () => { const d = fsIn(document) ? document : fsHost; (d.exitFullscreen || d.webkitExitFullscreen).call(d); };
// screen.isExtended only exists where the browser can tell (Chrome). The dot on the button says what the
// screen is doing: orange = not extended, at the board that means mirrored -> Cmd F1 / Win P (mirroring and
// "no beamer" look the same to the browser, so it also shows on the laptop alone), green = extended and ready
// to present (Doc, 21.09.2026).
const SCREEN_KNOWN = 'isExtended' in screen;
// presenting, the talk's title stands at the left end of the footer line (deck.css shows it only then)
(function () {
  const name = document.createElement('div');
  name.className = 'deck-name';
  name.textContent = document.title;
  deck.appendChild(name);
})();
function paintFull(){
  document.documentElement.classList.toggle('fs-on', fsOn());   // presenting: deck.css hides the buttons
  const ext = !!screen.isExtended;
  fullBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" '
    + 'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + (fsOn() ? ICON_EXIT : ICON_ENTER) + '</svg>'
    + (SCREEN_KNOWN && !PRESENTER ? '<span class="scr-dot ' + (ext ? 'ext' : 'one') + '" title="Bildschirme prüfen"></span>' : '');
  fullBtn.title = fsOn() ? 'Vollbild verlassen (Esc)'
    : !PRESENTER && ext ? 'Bildschirm erweitert – Präsentieren: Beamer + Referentenansicht (v)'
    : SCREEN_KNOWN ? 'Nur ein Bildschirm – gespiegelt? Cmd F1 / Win P erweitert – Vollbild (v)' : 'Vollbild (v)';
}
// Cmd F1 flips isExtended while the page is open: repaint at once ('change' on screen), with a slow poll
// as a net where the event does not fire
if (SCREEN_KNOWN) {
  let lastExt = !!screen.isExtended;
  const recheck = () => { if (!!screen.isExtended !== lastExt) { lastExt = !!screen.isExtended; paintFull(); } };
  if (screen.addEventListener) screen.addEventListener('change', recheck);
  setInterval(recheck, 2000);
}
// A click on the badge asks the screen again and says what to do. The page cannot switch mirroring itself - that
// is the Mac's own setting (Cmd F1), no browser may touch it (Doc, 23.09.2026: "könnten wir bei click schalten?").
fullBtn.addEventListener('click', function (e) {
  if (!e.target || !e.target.classList || !e.target.classList.contains('scr-dot')) return;
  e.preventDefault(); e.stopPropagation();          // the dot does not send the deck into fullscreen
  paintFull();
  const say = screen.isExtended
    ? 'Bildschirm ist erweitert – v startet Beamer und Referentenansicht'
    : 'Nur ein Bildschirm. Am Mac Cmd F1, an Windows Win P – dann v';
  if (window.DeckNote) DeckNote(say);
  // the measuring box (screenProbe: "Messwerte", copied to the clipboard) is off - Doc, 23.11.2026: "Bitte wegmachen"
}, true);
// Measuring for a three-colour dot (Doc, 27.09.2026: red = no second screen, yellow = there but mirrored, green =
// extended). Mirrored and alone both look like ONE screen to the browser - maybe the resolution or the screen's
// name gives it away. A click on the dot shows what this machine reports and copies it: once alone, once mirrored
// at the board, then compare. getScreenDetails may ask "Fenster verwalten" once - the click is the user's gesture.
async function screenProbe(){
  const r = n => Math.round(n * 100) / 100;
  const out = ['Messwerte',
    'Bildschirm: ' + screen.width + '×' + screen.height + ' · DPR ' + r(devicePixelRatio)
      + ' · frei ' + screen.availWidth + '×' + screen.availHeight,
    'erweitert: ' + (screen.isExtended ? 'ja' : 'nein')];
  let sd = null;
  if (window.getScreenDetails) { try { sd = await window.getScreenDetails(); } catch (e) { } }
  if (sd) sd.screens.forEach(function (s, i) {
    out.push((i + 1) + ': „' + (s.label || '?') + '“ · intern ' + (s.isInternal ? 'ja' : 'nein')
      + ' · primär ' + (s.isPrimary ? 'ja' : 'nein') + ' · ' + s.width + '×' + s.height + ' · DPR ' + r(s.devicePixelRatio));
  });
  else out.push('Bildschirmliste: nicht erlaubt');
  const ua = navigator.userAgentData;
  out.push('System: ' + ((ua && ua.platform) || navigator.platform) + ' · '
    + (ua && ua.brands ? ua.brands.filter(b => b.brand.indexOf('Not') < 0).map(b => b.brand + ' ' + b.version).join(', ')
                       : navigator.userAgent));
  return out.join('\n');
}
function full(){
  const el = document.documentElement;
  if (fsOn()) fsExit();
  // a second screen (Chrome knows): fullscreen goes to the beamer, the presenter view to the laptop
  else if (!PRESENTER && screen.isExtended && window.getScreenDetails) link.present();
  else {
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) Promise.resolve(req.call(el)).catch(() => {});
  }
}
fullBtn.onclick = full;
document.addEventListener('fullscreenchange', paintFull);
document.addEventListener('webkitfullscreenchange', paintFull);
if (fsHost) ['fullscreenchange', 'webkitfullscreenchange'].forEach(t => fsHost.addEventListener(t, paintFull));
if (screen.addEventListener) screen.addEventListener('change', paintFull);   // beamer plugged in or out
if (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen) paintFull();
else fullBtn.hidden = true;   // no fullscreen API (iPhone Safari) - nothing to press
// On a phone or tablet the fullscreen has no Esc and the footer buttons are small: a round x in the top right corner
// leaves it (Doc, 03.11.2026: "ein Icon, wo man tippen kann, dass der Fullscreen-Modus verlassen wird ... der blockiert
// mein Telefon, ich komme hier nicht mehr raus"), and outside the fullscreen the same button with the corner brackets
// goes in (Doc: "genauso wie das Kreuz, es in den Fullscreen-Modus zu bringen"). That corner lies beside the slide on a
// phone - the bars at the sides across, the room above it upright. deck.css shows it only on a touch screen; in the
// frame of "The Making of" the x closes the frame, and Solita with it.
(function () {
  const b = document.createElement('button');
  b.id = 'fs-touch';
  b.type = 'button';
  const el = document.documentElement;
  b.hidden = !(el.requestFullscreen || el.webkitRequestFullscreen);   // iPhone Safari: no fullscreen to go into
  const X = '<path d="M6 6l12 12M18 6L6 18"/>';
  function paint() {
    const on = fsOn(), t = on ? 'Vollbild verlassen' : 'Vollbild';
    b.title = t;
    b.setAttribute('aria-label', t);
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" '
      + 'stroke-linejoin="round" aria-hidden="true">' + (on ? X : ICON_ENTER) + '</svg>';
  }
  b.addEventListener('click', function (e) { e.stopPropagation(); if (fsOn()) fsExit(); else full(); });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(t => {
    document.addEventListener(t, paint);
    if (fsHost) fsHost.addEventListener(t, paint);
  });
  paint();
  document.body.appendChild(b);
})();

// #7 in the URL opens slide 7 fully built - handy for linking a single slide
function fromHash(){
  const n = parseInt(location.hash.slice(1), 10);
  if (n >= 1 && n <= slides.length) { si = nth(n); step = groups(slides[si]); paint(); }
}
addEventListener('hashchange', fromHash);

// A line whose first letters carry a type size of their own (deck.css .z1-.z9, the editor's A buttons): its square
// rides at their middle, not at the line's own size - data-lead names that size (Doc, 05.10.2026: "Wenn man es größer
// macht, dann ist der Bullet nicht mehr ganz in der Mitte"). Before any copy of a slide is made (overview, presenter),
// so the copies carry it too; the deck editor calls window.deckLead for a line it just wrote.
function deckLead(p) {
  const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
  let n = w.nextNode();
  while (n && !n.nodeValue.trim()) n = w.nextNode();
  let z = '';
  for (let e = n && n.parentNode; e && e !== p && !z; e = e.parentNode) z = [...e.classList].find(c => /^z[1-9]$/.test(c)) || '';
  if (z) p.dataset.lead = z; else delete p.dataset.lead;
}
window.deckLead = deckLead;
document.querySelectorAll('p.line').forEach(deckLead);

// Digits wear the LaTeX font in the slide text (deck.css 'Deck Ziffern') - but only where they are mathematics. A number
// that names or counts something - Beweis 1, Kapitel 2, Aufgabe 3, Klasse 9 - is part of the words and wears the text's
// font (Doc, 06.10.2026: "LaTeX eigentlich nur für mathematische Sachen ... wenn da steht Beweis 1, dann ... so wie die
// Schrift"). Such a number follows one of these words and gets <span class="nr"> (deck.css); formulas (.tex) and texts
// in another font (the Orbitron headings) are left alone. Before any copy of a slide is made; the deck editor calls
// window.deckNr for a text it just wrote.
const NR_WORT = new RegExp('(\\b(?:Beweise?|Kapitel|Folien?|Aufgaben?|Teil|Schritt|Klassen?|Klassenstufe|Stufe|Seiten?|' +
  'Woche|KW|Lektion|Stunde|Runde|Level|Band|Buch|Satz|Nr\\.|Nummer|Version|Phase|Station|Gruppe|Beispiel|Lösung|Frage|' +
  'Abschnitt|Zeile|Spalte|Tabelle|Abbildung|Abb\\.|Bild|LB|Lernbereich|Proof|Chapter|Step|Part|Task|Exercise|Lesson|' +
  'Week|Grade|Page|Round|Example|Question|Section|Figure|Table)\\s+)(\\d+[a-z]?(?:\\s*(?:,|und|oder|bis|and|or|to|–)\\s*' +
  '\\d+[a-z]?)*)', 'g');
function deckNr(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const hits = [];
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    NR_WORT.lastIndex = 0;
    const e = n.parentElement;
    if (!e || !NR_WORT.test(n.nodeValue) || e.closest('.tex,.katex,.nr,[contenteditable]')) continue;
    if (getComputedStyle(e).fontFamily.indexOf('Deck Ziffern') < 0) continue;
    hits.push(n);
  }
  hits.forEach(function (n) {
    const t = n.nodeValue, f = document.createDocumentFragment();
    let at = 0;
    t.replace(NR_WORT, function (m, wort, nr, i) {
      f.append(t.slice(at, i + wort.length));
      const s = document.createElement('span');
      s.className = 'nr'; s.textContent = nr; f.append(s);
      at = i + m.length;
    });
    f.append(t.slice(at));
    n.replaceWith(f);
  });
}
window.deckNr = deckNr;
document.querySelectorAll('section.slide').forEach(deckNr);

// Emojis as Apple draws them, on the Windows beamer too (js/apple-emoji.js; Doc: "Emoji IMMER Apple") - the deck editor
// types the Fahrplan's smileys into slides (05.10.2026). An open text is contenteditable: apple-emoji leaves it alone.
if (!window.AppleEmoji) {
  const ae = document.createElement('script');
  ae.src = '/js/apple-emoji.js';
  document.head.appendChild(ae);
}

// formulas: KaTeX renders every $...$ the build script wrote
addEventListener('load', () => {
  if (!window.katex) return;
  document.querySelectorAll('.tex').forEach(el => {
    try { katex.render(el.dataset.tex, el, { throwOnError: false, displayMode: false }); }
    catch (err) { el.textContent = el.dataset.tex; }
  });
  gluePairs(document);
});
// A short formula, "und" / "oder" / "bis" and a short formula stay on one line (Doc, 12.11.2026, mathe11-pq-herleitung
// slide 11: the red "−" of "+ und −" broke into the next line - "Das sieht doof aus"; a no-break space does not help,
// Chrome breaks between a formula and a space anyway). Only short ones: at most 6 visible characters each (a sign, a
// number, x², -3, \sqrt{2}), so the pair never gets wider than a few words and a long formula keeps its own breaks.
// The deck files stay as they are; an edited line (deck-edit.js) loses the glue until the page loads again.
function gluePairs(root) {
  const plain = s => (s || '').replace(/\\textcolor\{[^}]*\}/g, '')
    .replace(/\\(?:mathbin|mathord|mathrel|mathbf|boldsymbol|mathrm|mathit)\b/g, '').replace(/\\[,;! ]/g, '').replace(/[{}\s]/g, '');
  const short = el => el && el.nodeType === 1 && el.classList.contains('tex') && plain(el.dataset.tex).length <= 6;
  root.querySelectorAll('.tex').forEach(a => {
    const t = a.nextSibling, b = t && t.nextSibling;
    if (!short(a) || !short(b) || a.parentNode.classList.contains('tex-paar')) return;
    if (t.nodeType !== 3 || !/^[  ]+(und|oder|bis)[  ]+$/.test(t.data)) return;
    const w = document.createElement('span');
    w.className = 'tex-paar';
    a.before(w);
    w.append(a, t, b);
  });
}
// Solita reads the deck (Doc, 15.09.2026: "NIEMALS Browserstimme! So wie beim DocPad!") - the
// clips come from tools/pptx/deck_audio.mjs with her DocPad voice, nothing is synthesised here.
// Part 0 of a slide is spoken when it appears, part k while click group k comes in, then on.
// Her words sit in the slides themselves, her clips are named after them (SOLITA, clipFile at the top).
const narr = (function () {
  const api = { playing: false, stop: function () {} };
  const data = SOLITA;
  if (!data) return api;
  const btn = document.getElementById('play');
  const PLAY = '<path d="M6.5 5v14l11-7z" fill="currentColor"/>';
  const PAUSE = '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/>';
  const parts = s => (data.slides[s] || []).length;
  // her pace (Doc, 11.11.2026: "dass Solita da insgesamt sehr schnell spricht"): her clips play a little slower, the pitch
  // kept, in every deck at once; "demo" counts the place in her clip, so her clicks move along. ?tempo=0.9 tries another
  // pace on this page (0.5 .. 1.5), a deck may set its own with narration "tempo"
  const TEMPO_ALLE = 0.92;                             // Doc picked sample 33 by ear (11.11.2026)
  const tempoUrl = parseFloat(new URLSearchParams(location.search).get('tempo'));
  const TEMPO = tempoUrl >= 0.5 && tempoUrl <= 1.5 ? tempoUrl : data.tempo > 0 ? data.tempo : TEMPO_ALLE;
  window.deckTempo = TEMPO;                           // her short lines on a step (data-ton) keep the same pace
  let audio = null, aSlide = -1, part = 0;
  let left = null;                                    // the clip a turn by hand cut off: {a, s, p}
  let wait = 0;                                       // pending pause after a clip or before the next slide
  const holds = data.hold || [];
  let held = -1;                                      // slide where Solita waits for a click
  let halt = false;                                   // paused by Space or p, even between two clips
  const big = document.createElement('button');
  big.type = 'button';
  big.className = 'play-big';
  const label = document.createElement('div');
  label.className = 'play-big-label';
  label.textContent = 'Solita erklärt';
  // how long she talks, under the label (Doc, 06.11.2026, the Making-of: "Solita soll am Anfang sagen wie lange sie spricht
  // (auch per Zahl auf die Folie)") - narration "minutes", measured from a full play-through, only where a deck has it
  if (data.minutes > 0) {
    const min = document.createElement('span');
    min.className = 'play-min';
    const mins = Math.round(data.minutes / TEMPO);      // measured at her own pace
    min.textContent = mins + (mins === 1 ? ' Minute' : ' Minuten');
    label.appendChild(min);
  }
  const face = document.createElement('button');      // no <img>: the deck editor counts a slide's pictures against its file
  face.type = 'button';
  face.className = 'play-big play-face';
  const home = document.querySelector('.slide.title') || slides[0];   // title slide, in the orbit ring
  home.appendChild(face);
  home.appendChild(label);
  home.appendChild(big);
  btn.hidden = false;
  function show() {
    const icon = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (api.playing ? PAUSE : PLAY) + '</svg>';
    const t = api.playing ? 'Pause (p)' : held >= 0 ? 'Weiter mit Pfeiltaste (p)' : 'Solita erklärt (p)';
    [btn, big].forEach(b => { b.innerHTML = icon; });
    [btn, big, face].forEach(b => { b.title = t; b.setAttribute('aria-label', t); });
    big.classList.toggle('playing', api.playing);     // its rings rest while she talks (deck.css)
  }
  // A slide without words of hers can still have its clicks (Doc, 11.11.2026, the token slide of ai-wasserzeichen: "Egal,
  // ob Solita da spricht oder nicht: Wenn das erscheint, soll sie sagen 'Tokens rock!'"): narration "demo" for a slide
  // without parts runs on a quiet clock instead of a clip - the same actions as in a clip (step:N, buttons, labs), so its
  // clicks come one by one and a step's own sound (data-ton) plays; after its last entry the slide stands its usual moment.
  // A sound still playing then is let finish first, and the slide stands as after her last word (Doc, 12.11.2026, picked
  // a 2.3 s "Tokens… rock!" for the stamp - turning the page would have cut its "rock").
  let stillSi = -1, stillTick = 0;
  function still(n) {
    const list = data.demo[n], clock = { currentTime: 0, ontimeupdate: null };
    let end = list[list.length - 1][0] + 1500;
    const t0 = performance.now();
    stillSi = n;
    demo(n, clock, 0);
    clearInterval(stillTick);
    stillTick = setInterval(function () {
      // paused or turned away: the clock stops, and starts again from its top when she goes on here (its clicks only add)
      if (!api.playing || si !== n) { clearInterval(stillTick); stillSi = -1; return; }
      clock.currentTime = (performance.now() - t0) / 1000;
      if (clock.ontimeupdate) clock.ontimeupdate();
      if (window.deckTon && window.deckTon.laeuft()) end = Math.max(end, clock.currentTime * 1000 + 100);
      if (clock.currentTime * 1000 >= end) { clearInterval(stillTick); stillSi = -1; part = 1; run(); }   // done: on
    }, 100);
  }
  function run() {
    if (!api.playing) return;
    if (!parts(si) && part === 0 && stillSi !== si && ((data.demo || {})[si] || []).length) { still(si); return; }
    if (!parts(si) && part === 0 && stillSi === si) return;   // its quiet clock still runs
    if (part >= parts(si)) {                          // slide done: everything in, then on
      step = groups(slides[si]); paint();
      if (si >= slides.length - 1) { api.playing = false; audio = null; show(); return; }
      // say(hold=True): e.g. before a solution - the next slide comes only on a click
      if (holds.indexOf(si) >= 0) { api.playing = false; audio = null; held = si; show(); return; }
      // Doc 16.09.2026 "zu schnell, ein wenig mehr Pausen": the finished slide stands a moment longer - and a drawn
      // animation she started runs to its end first (12.11.2026: the perceptron learns on after her last word)
      const running = aniOf(slides[si]).reduce(function (ms, v) {
        return v.aniEnd < Infinity && !v.animationsPaused() ? Math.max(ms, (v.aniEnd - v.getCurrentTime()) * 1000) : ms;
      }, 0);
      wait = setTimeout(function () { if (!api.playing) return; si++; step = 0; part = 0; paint(); run(); }, Math.max(1600, running + 1200));
      return;
    }
    // clip k speaks about group k - 1 of the file: the mark goes to its first click, sub-points are in view
    // - but a page already standing on a later sub-point of that group stays there: an arrow onto a sub-point while she
    // talks must not be pulled back (Doc, 08.11.2026, mathe11-lehrbuch slide 4: "nicht über den ersten Punkt weg")
    if (part > 0) {
      const sl = slides[si], a = Math.min(clickOf(sl, part - 1) + 1, groups(sl)), z = Math.min(clickOf(sl, part), groups(sl));
      if (!(step > a && step <= z)) step = a;
      paint();
    }
    // a line copied in the deck editor has an empty part (Doc, 17.09.2026: "erst mal nix"): it comes in, a pause, on
    if (!String(data.slides[si][part] || '').trim()) { wait = setTimeout(function () { part++; run(); }, 1200); return; }
    aSlide = si; left = null;
    audio = new Audio(clipFile(data.slides[si][part]));
    audio.preservesPitch = true; audio.defaultPlaybackRate = audio.playbackRate = TEMPO;
    demo(si, audio, part);
    const began = Date.now(), drawn = drawing(si);
    audio.onended = function () { part++; wait = setTimeout(run, Math.max(part < parts(si) ? 900 : 0, drawn - (Date.now() - began))); };
    audio.onerror = function () { part++; run(); };   // a missing clip must not hang the talk
    // only the clip that still speaks may stop her: a turn while a clip still loads (a phone on the net) pauses it, its
    // play() then fails - after the next clip has begun, and she fell silent there (03.11.2026)
    const a = audio;
    audio.play().catch(function () { if (audio !== a) return; api.playing = false; show(); });
  }
  // she shows what she explains (Doc, 01.11.2026: "sie soll das Ding auch vorführen", "alle Tools"): narration "demo"
  // {slide: [[ms, what], ...]}, ms = the place in her first clip, so a pause holds the demo too (Doc, 02.11.2026: "die scheint
  // den Button nicht zu drücken"), what = a selector on the slide, or "lab:..." inside its iframe, "lab:space" for its key,
// "step:N" her own click: the slide stands on at least N click groups (Doc, 12.11.2026, the perceptron: "einen, wo es
// automatisch läuft, wenn Solita das ganze Ding vorführt, und einen per Klick, wenn ich es vorführe") - "at least", so a
// click Doc made by hand ahead of her is never taken back. paint() tells the other window of a show, as a real click.
  // A later clip of the slide has its own list under "slide.part" ("13.8": clip 8 of slide 13), its ms counted in that clip -
  // a widget that comes with a later click (Doc, 02.11.2026: the DocPoint slide of mathe11-lehrbuch)
  function demo(n, clip, k) {
    const todo = ((data.demo || {})[k ? n + '.' + k : n] || []).slice();
    clip.ontimeupdate = function () {
      while (todo.length && clip.currentTime * 1000 >= todo[0][0]) {
        const f = slides[n].querySelector('iframe'), what = todo.shift()[1];
        if (/^step:\d+$/.test(what)) {
          const to = Math.min(+what.slice(5), groups(slides[n]));
          if (n === si && step < to) { step = to; paint(); }
          continue;
        }
        if (what === 'lab:space') { if (f) f.contentWindow.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true })); continue; }
        // she shows a page, not only a button (Doc, 02.11.2026, the book on mathe11-lehrbuch: "mal runterscrollen,
        // Inhaltsverzeichnis, dann eins aufmachen und die interaktiven Widgets zeigen"): "lab:reset" brings the frame back to
        // its own page, "lab:scroll:sel" scrolls the frame (only the frame, not the deck) to sel, "lab:slide:v:sel" draws
        // the slider sel to v, so the widget moves while she talks
        if (what === 'lab:reset') { if (f && f.contentWindow.location.href !== new URL(f.getAttribute('src'), location.href).href) f.src = f.getAttribute('src'); continue; }
        if (/^lab:scroll:/.test(what)) {
          const w = f && f.contentWindow, el = w && w.document.querySelector(what.slice(11));
          // below a page's fixed top bar (the book's), not under it
          const bar = [...w.document.body.querySelectorAll('*')].find(e => /^(fixed|sticky)$/.test(w.getComputedStyle(e).position) && e.getBoundingClientRect().top <= 0 && e.offsetHeight < w.innerHeight / 3);
          if (el) w.scrollTo({ top: el.getBoundingClientRect().top + w.scrollY - 12 - (bar ? bar.offsetHeight : 0), behavior: 'smooth' });
          continue;
        }
        if (/^lab:slide:/.test(what)) {
          const rest = what.slice(10), i = rest.indexOf(':'), to = +rest.slice(0, i), el = f && f.contentDocument.querySelector(rest.slice(i + 1));
          if (el) { const from = +el.value, t0 = performance.now(); (function zug(t) { const q = Math.min(1, (t - t0) / 1600); el.value = from + (to - from) * q; el.dispatchEvent(new Event('input', { bubbles: true })); if (q < 1) requestAnimationFrame(zug); })(t0); }
          continue;
        }
        const el = /^lab:/.test(what) ? f && f.contentDocument.querySelector(what.slice(4)) : slides[n].querySelector(what);
        if (el) el.click();
      }
    };
  }
  // a group that draws itself piece by piece (inline transition-delay) gets its time, neither the next group nor the next
  // slide cuts it off (Doc, 02.11.2026: "die Folie 20 wird zu schnell abgebrochen")
  function drawing(n) {
    let ms = 0;
    slides[n].querySelectorAll('.step').forEach(function (e) {
      if (grp(e) === step - 1) ms = Math.max(ms, (parseFloat(e.style.transitionDelay) || 0) * 1000 + 600);
    });
    return ms;
  }
  function ownClicks(n, k) {                          // the clip k of slide n makes the slide's clicks (demo "step:N")
    return ((data.demo || {})[k ? n + '.' + k : n] || []).some(function (d) { return /^step:/.test(d[1]); });
  }
  function resume(n) {                                // go on talking from the top of slide n
    clearTimeout(wait);
    held = -1; api.playing = true; si = n; step = 0; part = 0; audio = null; left = null; show(); paint(); run();
  }
  function toggle() {
    if (PRESENTER) { link.send({ t: 'play' }); return; }   // her voice comes from the beamer window
    clearTimeout(wait);
    if (!api.playing && held >= 0 && si === held && si < slides.length - 1) { resume(si + 1); return; }
    held = -1;
    if (api.playing) { api.playing = false; if (audio) audio.pause(); show(); return; }
    api.playing = true; show();
    if (audio && aSlide === si && audio.paused && !audio.ended && audio.currentTime > 0) { audio.play(); return; }
    // start where the page stands - on a sub-point, with the clip of its group
    const here = [...slides[si].querySelectorAll('.step')].find(e => grp(e) === step - 1);
    const p = here ? +here.dataset.g + 1 : step, l = left;
    left = null;
    // a slide whose clicks she makes herself (demo "step:N"): Doc's click by hand stays, and she goes on in her clip -
    // counted by groups she would start a later clip, and with one clip for the slide that means its end
    if (l && l.s === si && !l.a.ended && l.a.currentTime > 0 && ownClicks(si, l.p)) {
      part = l.p; aSlide = si; audio = l.a;
      const a = audio;
      audio.play().catch(function () { if (audio !== a) return; api.playing = false; show(); });
      return;
    }
    // an arrow onto a sub-point of the group she is telling: the box moves on, her clip goes on where it was - it does
    // not start again with every sub-point (Doc, 08.11.2026)
    if (l && l.s === si && l.p === p && p > 0 && !l.a.ended && l.a.currentTime > 0) {
      part = p; aSlide = si; audio = l.a;
      const a = audio;
      audio.play().catch(function () { if (audio !== a) return; api.playing = false; show(); });
      return;
    }
    part = p; audio = null; run();
  }
  api.stop = function () {
    clearTimeout(wait);
    halt = false;
    if (held >= 0) {
      // waiting at a hold: the click that turns to the next slide lets Solita go on there
      // (stop runs before the page handler's next(), so look once that has happened)
      const h = held; held = -1; show();
      setTimeout(function () { if (!api.playing && si === h + 1) resume(si); }, 0);
      return;
    }
    if (!api.playing) return;
    api.playing = false; if (audio) audio.pause();
    left = audio && { a: audio, s: aSlide, p: part };   // toggle() may go on with it, if the page stays in its group
    audio = null; show();
  };
  api.toggle = toggle;                                // 'p' pressed in the presenter window
  api.from = resume;                                  // Shift+arrow while she talks: on with that slide
  api.pause = function () { if (api.playing) { halt = true; toggle(); } };   // she stops while Doc comments (deck-kritik.js)
  api.weiter = function () { if (halt) { halt = false; toggle(); } };
  api.clip = function () { return part; };
  // while she talks or stands paused, Space and p pause and go on - they would open Frag Solita, and that is not what is
  // wanted in the middle of her talk (Doc, 01.11.2026). Before the question box's own listener: this one is registered first
  addEventListener('keydown', function (e) {
    if (e.key !== ' ' && e.key !== 'p' && e.key !== 'P') return;
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    if (!api.playing && !halt) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (api.kommentar && api.kommentar(e.key)) return;   // on Doc's Mac Space takes a spoken remark instead
    halt = api.playing;
    toggle();
  }, true);
  // stop the click here: toggle redraws the icon, and the page's click handler would then no
  // longer see the (detached) target inside #hud - it turned the page and paused Solita again
  btn.onclick = function (e) { e.stopPropagation(); toggle(); };
  // the big button on the title slide starts her talk in fullscreen (Doc, 03.11.2026: "wenn man Solita erklärt Play
  // drückt bitte in den Fullscreen schalten") - only when it starts her, never on a pause; the presenter view stays a window
  big.onclick = face.onclick = function (e) {
    e.stopPropagation();
    if (!api.playing && !PRESENTER && !fsOn()) {
      const el = document.documentElement, req = el.requestFullscreen || el.webkitRequestFullscreen;
      if (req) Promise.resolve(req.call(el)).catch(() => {});
    }
    toggle();
  };
  // P belongs to Solita's mic since 23.09.2026 ("shift space und P sollen das Mic starten") - the talk starts
  // and pauses with its button in the HUD and the big one on the slide.
  show();
  // A film countdown, then she starts by herself (Doc, 08.11.2026, the Making-of: "so wie im Film, runterzählen, so von
  // 5, 4, 3 ... und dann automatisch starten. Vielleicht kommen manche Leute gar nicht drauf, den Play-Button zu
  // drücken"). Only in a deck whose narration asks for it ("countdown": 5), only when the page opens on the title slide,
  // never in the presenter view or a scripted browser (slide shots, the link preview). A browser lets a voice start by
  // itself only after a click on the site - the Making-of card gives one; without it the leader ends in a big play
  // button, and one click anywhere starts her. Click or Space during the count: at once; Esc or any other key: no start.
  let cd = null;                                      // the running countdown: its key handler
  addEventListener('keydown', function (e) { if (cd) cd(e); }, true);   // before Frag Solita's Space, like the one above
  function full() {                                   // fullscreen as with the big button - only inside a click or key
    if (PRESENTER || fsOn()) return;
    const el = document.documentElement, req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) Promise.resolve(req.call(el)).catch(() => {});
  }
  function canPlay() {                                // may her voice start without a click? A silent blip asks
    try { if (navigator.getAutoplayPolicy) return Promise.resolve(navigator.getAutoplayPolicy('mediaelement') === 'allowed'); } catch (e) { }
    const n = 400, v = new DataView(new ArrayBuffer(44 + n));   // 50 ms of silence, 8 kHz 8 bit mono WAV
    const s = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    s(0, 'RIFF'); v.setUint32(4, 36 + n, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true);
    v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true);
    v.setUint16(34, 8, true); s(36, 'data'); v.setUint32(40, n, true);
    for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
    const url = URL.createObjectURL(new Blob([v.buffer], { type: 'audio/wav' })), a = new Audio(url);
    const asked = a.play().then(() => true, () => false);
    const late = new Promise(ok => setTimeout(() => ok(false), 1500));   // a browser that never answers: no
    return Promise.race([asked, late]).then(ok => { a.pause(); URL.revokeObjectURL(url); return ok; });
  }
  function countdown(n) {
    const box = document.createElement('div');
    box.id = 'countdown';
    box.setAttribute('role', 'dialog');
    const dot = ' <span class="cd-dot">·</span> ';   // the round middle dot, not Orbitron's square
    const touch = matchMedia('(pointer: coarse)').matches;   // a finger has no Esc
    const hint = (touch ? 'Tippen: ' : 'Klick: ') + '%s' + (touch ? '' : dot + 'Esc: ohne Solita');
    const mz = Math.round(data.minutes / TEMPO), len = data.minutes > 0 ? ' (' + mz + (mz === 1 ? ' Minute)' : ' Minuten)') : '';
    box.setAttribute('aria-label', 'Countdown: Solita erklärt gleich' + len);
    box.innerHTML = '<div class="cd-leader"><div class="cd-sweep"></div><i class="cd-x"></i><i class="cd-y"></i>'
      + '<div class="cd-num">' + n + '</div><div class="cd-play"><svg viewBox="0 0 24 24" aria-hidden="true">' + PLAY + '</svg></div></div>'
      + '<div class="cd-hint">' + hint.replace('%s', 'sofort los') + '</div>';   // name and length: the slide's own ring
    document.body.appendChild(box);
    const num = box.querySelector('.cd-num'), sweep = box.querySelector('.cd-sweep');
    let t0 = 0, raf = 0;
    // the count runs on animation frames: in a tab opened behind the others it waits until the tab is looked at
    function frame(t) {
      if (!t0) t0 = t;
      const sec = (t - t0) / 1000;
      // the last turn ends full, then she starts (Doc, 08.11.2026: "bei der 1 geht der Kuchen nicht ganz bis hoch") -
      // the last frame before the end came a few degrees short, and the leader faded with that gap in it
      if (sec >= n) { sweep.style.setProperty('--a', '360deg'); setTimeout(end, 250); return; }
      const k = String(n - Math.floor(sec));
      if (num.textContent !== k) num.textContent = k;
      sweep.style.setProperty('--a', (sec % 1 * 360).toFixed(1) + 'deg');   // the hand goes round once a second
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    function close() {
      cd = null; cancelAnimationFrame(raf);
      box.classList.add('cd-out');
      setTimeout(() => box.remove(), 500);
    }
    // her clip first, then the fullscreen: a strict browser lets the fullscreen use up the click, and the clip came too late
    function go() { close(); if (api.playing) return; toggle(); full(); }
    box.addEventListener('click', function (e) { e.stopPropagation(); go(); });   // not on to the page's next slide
    cd = function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopImmediatePropagation(); go(); return; }
      close();                                        // Esc or an arrow: no start, the key does what it always does
    };
    function end() {
      canPlay().then(function (ok) {
        if (!cd) return;                              // closed meanwhile by a click or a key
        if (ok) { close(); if (!api.playing && slides[si] === home) toggle(); return; }
        box.classList.add('cd-wait');                 // the browser wants a click first: the big play button
        box.querySelector('.cd-hint').innerHTML = hint.replace('%s', 'Solita startet');
      });
    }
  }
  if (data.countdown > 0 && !PRESENTER && !navigator.webdriver)
    setTimeout(function () { if (slides[si] === home && !api.playing) countdown(data.countdown); }, 0);   // after fromHash()
  return api;
})();

if (!location.hash) {
  let kept = '';
  try { kept = sessionStorage.getItem(KEEP) || ''; } catch (e) { }
  // slide:step:groups - a slide that was fully in stays fully in, even when a line was added meanwhile
  // (Doc, 17.09.2026: the copied line was missing after a reload, the page kept click 4 of now 5)
  const m = /^([0-9]+):([0-9]+)(?::([0-9]+))?$/.exec(kept);
  if (m && +m[1] < slides.length) {
    si = +m[1];
    step = m[3] !== undefined && +m[2] >= +m[3] ? groups(slides[si]) : Math.min(+m[2], groups(slides[si]));
  }
}
// A drawn animation (SMIL inside a figure's svg) gets three quiet buttons on its picture: Start / Pause / Weiter and
// Stop, which goes back to the beginning (Doc, 28.10.2026: "lass mich die ani start/stop/break"). It waits paused
// until Start; paint() puts it back to the beginning whenever its slide comes up. deck.css .ani-ctl
// the three icons drawn, one size for all - text glyphs came from different fallback fonts, the square far too small
// (Doc, 28.10.2026: "die icons der butts gleich groß")
const ANI_ICON = {
  play: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1 9 5 2 9Z"/></svg>',
  pause: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1h2.6v8H1.5zM5.9 1h2.6v8H5.9z"/></svg>',
  stop: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5h7v7h-7z"/></svg>'
};
// i: the slide's index - the presenter view works on a copy of the slide, so the svg cannot tell it itself
function aniCtl(svg, i) {
  const bar = document.createElement('div');
  bar.className = 'ani-ctl';
  bar.innerHTML = '<button type="button"></button><button type="button">' + ANI_ICON.stop + 'Stop</button>';
  // a figure may name the place of its buttons: a <rect class="ani-ort"> in its svg, in picture-box px like its labels;
  // the bar then stands there, as wide as the rect, the two buttons sharing it (Doc, 04.11.2026, the perceptron:
  // "Start-Stop über Durchlauf oben, in Gruppe zentriert, so breit wie Durchlauf")
  const ort = svg.querySelector('rect.ani-ort');
  if (ort) {
    bar.classList.add('am-ort');
    bar.style.left = ort.getAttribute('x') + 'px';
    bar.style.top = ort.getAttribute('y') + 'px';
    bar.style.width = ort.getAttribute('width') + 'px';
  }
  // a figure that builds up in clicks shows its buttons with its last click, not before (Doc, 11.11.2026, the
  // perceptron: "die Simulationsknöpfe ... erst erscheinen lassen, wenn es dann wirklich losgehen soll"): data-mit = the
  // figure's last click group (file numbers), stepMarks sets .mit-da once it is on (deck.css); a figure without click
  // groups shows them at once. The presenter's copy is marked already when its buttons come: take its state.
  const pic = svg.closest('.pic') || svg.parentNode;
  const gs = [...pic.querySelectorAll('.step[data-g]')].map(e => +e.dataset.g).filter(g => !isNaN(g));
  if (gs.length) {
    bar.dataset.mit = Math.max(...gs);
    bar.classList.toggle('mit-da', !!pic.querySelector('.step.on[data-g="' + bar.dataset.mit + '"]'));
  }
  const [play, stop] = bar.children;
  // an animation that runs once (none of its parts repeats "indefinite") stands at its end, frozen, and offers Start
  // again instead of Pause (Doc, 04.11.2026, the perceptron: "soll enden, wenn der Fehler 0 ist")
  const parts = [...svg.querySelectorAll('animate, animateTransform, animateMotion, set')];
  const end = parts.some(a => a.getAttribute('repeatCount') === 'indefinite' || a.getAttribute('repeatDur'))
    ? Infinity : Math.max(...parts.map(a => parseFloat(a.getAttribute('dur')) || 0));
  const ended = () => svg.getCurrentTime() >= end - 0.02;
  svg.aniEnd = end;                                  // narr waits for a running one before the next slide
  const label = () => {
    play.innerHTML = !svg.animationsPaused() && !ended() ? ANI_ICON.pause + 'Pause'
      : ANI_ICON.play + (svg.getCurrentTime() > 0.05 && !ended() ? 'Weiter' : 'Start');
    // waiting at its beginning, Start breathes softly (Doc, 04.11.2026: "den Startknopf bitte so leicht wabernd, leicht")
    play.classList.toggle('lockt', svg.animationsPaused() && svg.getCurrentTime() <= 0.05);
  };
  if (end < Infinity) {
    const last = parts.find(a => (parseFloat(a.getAttribute('dur')) || 0) === end);
    last.addEventListener('endEvent', () => { if (ended()) { svg.pauseAnimations(); label(); } });
  }
  // act: 'play' | 'pause' | 'stop'; at: the clock to stand on, so both windows of a show show the same frame
  svg.aniDo = (act, at) => {
    if (act !== 'play') svg.pauseAnimations();
    if (act === 'stop') at = 0;
    if (at !== undefined) svg.setCurrentTime(at);
    if (act === 'play') svg.unpauseAnimations();
    label();
  };
  svg.aniReset = () => svg.aniDo('stop');
  // a press goes to the other window of a show too - beamer and laptop are two windows, and the beamer's copy only
  // moved on the laptop (Doc, 28.10.2026: "war im Präsimode bei mir auf dem Mac zu sehen aber auf der Promethean nicht")
  const press = act => {
    const at = act === 'stop' || (act === 'play' && ended()) ? 0 : svg.getCurrentTime();   // Start at the end: again
    svg.aniDo(act, at);
    const s = svg.closest('.slide'), n = slides.indexOf(s);   // a slide of the deck asks the deck (slides can be moved)
    link.ani(n >= 0 ? n : i, aniOf(s).indexOf(svg), act, at);
  };
  svg.aniToggle = () => press(svg.animationsPaused() || ended() ? 'play' : 'pause');   // the button, and Space (below)
  play.addEventListener('click', svg.aniToggle);
  stop.addEventListener('click', () => press('stop'));
  // the buttons are not the board: a click here never turns the page, a press never starts the pen
  ['click', 'pointerdown', 'mousedown'].forEach(t => bar.addEventListener(t, e => e.stopPropagation()));
  bar.addEventListener('mousedown', e => e.preventDefault());   // no focus: Space must not press the button a second time
  (svg.closest('.pic') || svg.parentNode).appendChild(bar);
  svg.aniReset();
}
const aniOf = s => s ? [...s.querySelectorAll('svg')].filter(v => v.aniDo) : [];
// every drawn animation of a slide (or of the presenter's live copy of slide i) gets its buttons
function aniAll(s, i) {
  s.querySelectorAll('svg').forEach(v => { if (v.pauseAnimations && v.querySelector('animate')) aniCtl(v, i); });
}
// a press in the other window of a show: the same animation of the same slide - in the presenter view the live copy
function aniApply(m) {
  const s = !PRESENTER ? slides[m.si] : m.si === si ? document.querySelector('#pres .p-cur .slide.live') : null;
  const v = aniOf(s)[m.k | 0];
  if (v) v.aniDo(m.act, m.at);
}
// Space starts and pauses the drawn animation of the slide on show, like its button (Doc, 04.11.2026: "Spacebar should
// start. And stop."). On such a slide Space is no longer the mic's key - P still is. Registered before js/solita-frage.js
// (loaded later) takes Space; Solita's own Space while she talks (narration, registered earlier) still comes first.
addEventListener('keydown', e => {
  if (e.key !== ' ' || e.metaKey || e.ctrlKey || e.altKey) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
  if (document.documentElement.classList.contains('deck-edit')) return;
  const v = aniOf(!PRESENTER ? slides[si] : document.querySelector('#pres .p-cur .slide.live'))[0];
  if (!v) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (!e.repeat) v.aniToggle();
}, true);
slides.forEach((s, i) => { if (s.closest('#deck')) aniAll(s, i); });
// the slide that was kept (or slide 1) may have been hidden meanwhile: start on the next one that is shown
if (skipped(si)) { const j = seek(si, 1); si = j >= 0 ? j : Math.max(0, seek(si, -1)); step = 0; }
paint();
fromHash();
gestartet = true;

// Ask Solita about the slide on screen: Claude Haiku answers from the deck's own text, her DocPad
// voice reads it out (Doc, 16.09.2026: "bau mal mit Haiku (solita nur voice)"). The API keys live in
// the Supabase edge functions, never here (Rule 21) - the shared password gates the proxy and is
// remembered per device in localStorage 'dev_access', the same key solita.html uses.
// Since 30.09.2026 the box itself - password (with the eye), question, her voice and the karaoke, DeepSeek, the cost,
// the right-click menu, the mic - is the labs' box, js/solita-frage.js (Doc: "ist das SolitaDoc Modul
// zentralisiert????", then "ran an den Speck"): one place, so what changes there reaches decks and labs alike. What
// stays here is the deck's own: the slides as her context, her picture and the panel above it, the question line in
// the footer, folding at a page turn, the grip that makes the panel taller, the keys, and the presenter view.
(function () {
  const DECK_JS = (document.currentScript && document.currentScript.src) || location.href;
  const box = document.getElementById('ask');
  if (!box) return;
  const panel = document.getElementById('ask-panel');
  // The box's files come from here, so no deck page needs a new line. The version rides along: a browser still holding
  // an older copy of the box (from a lab - Pages keeps files 10 minutes) takes this one.
  const SF_VERSION = '2026-11-24b';             // raise it with every change of the box or deck-solita.css
  function load(src, then) {
    const s = document.createElement('script');
    s.src = new URL(src, DECK_JS).href;
    if (then) s.onload = then;
    document.head.appendChild(s);
  }
  // the box's own look, then the decks' look for it (decks/deck-solita.css) after deck.css - both versioned: with an older
  // deck.css from a cache the box wore the labs' look and showed her picture twice (Doc, 30.09.: "eine Solita reicht")
  function css(href, before) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = new URL(href + '?v=' + SF_VERSION, DECK_JS).href;
    document.head.insertBefore(l, before || null);
  }
  if (!document.querySelector('link[href*="solita-frage.css"]')) css('../js/solita-frage.css', document.querySelector('link[href*="deck.css"]'));
  if (!document.querySelector('link[href*="deck-solita.css"]')) css('deck-solita.css');
  // the words of her formulas and the light on the word she says (js/solita-karaoke.js) - the box uses them
  if (!window.SolitaKaraoke && !document.querySelector('script[src*="solita-karaoke.js"]')) load('../js/solita-karaoke.js?v=' + SF_VERSION);
  load('../js/solita-frage.js?v=' + SF_VERSION, start);

  // Her instructions for the decks; who she is (Solita, or Doc with his voice) the box puts in front
  const SYS = 'Du hilfst Schülerinnen und '
    + 'Schülern der Klassen 11 bis 13 am Beruflichen Gymnasium und an der Fachoberschule. '
    + 'Du bekommst eine Übersicht der Präsentation und die Folie, auf der die Klasse gerade steht. '
    + 'Antworte auf Deutsch, kurz und klar: höchstens vier Sätze, gesprochene Sprache - die Antwort wird '
    + 'vorgelesen. Formeln in LaTeX zwischen Dollarzeichen. Stütze dich zuerst auf die Folien. '
    + 'Hintergrundwissen zum Thema - Personen, Geschichte, Anwendungen, verwandte Begriffe - darfst du '
    + 'ergänzen, wenn du dir sicher bist; sonst sag kurz, dass du es nicht genau weißt. Kurze Nachfragen '
    + 'wie "und woher kam der?" beziehen sich auf das bisherige Gespräch. Sprich nie über deinen Kontext, '
    + 'die Präsentation als Quelle oder darüber, ob eine Frage zum Thema passt - antworte einfach. '
    + 'JEDE Frage wissenschaftlicher Natur beantwortest du: Mathematik, Physik, Informatik, Chemie, Biologie, '
    + 'Technik, Medizin, Geschichte der Wissenschaft - auch wenn sie mit dieser Folie und diesem Deck nichts zu '
    + 'tun hat. Sätze wie "das hat nichts mit dieser Folie zu tun" oder "das gehört nicht zum Thema" sagst du nie. '
    + 'Nur bei etwas, das mit Wissenschaft und Unterricht gar nichts zu tun hat, lenk in einem Satz freundlich zurück. '
    + 'Lob die Frage nicht ("Das ist eine gute Frage!" und Ähnliches) - nur wenn sie wirklich '
    + 'außergewöhnlich klug ist, darfst du das einmal kurz sagen. Keine Emojis, keine Aufzählungen.';

  // the deck is its own source: slide text with the TeX put back in - minus the footer and page
  // number, which every slide repeats (13 % of the old context was "Nicht verzagen, ..." 24 times)
  function slideText(s) {
    const c = s.cloneNode(true);
    c.querySelectorAll('.foot, .pageno, script').forEach(function (e) { e.remove(); });   // script: Solita's words (SOLITA)
    c.querySelectorAll('[data-tex]').forEach(function (e) { e.textContent = '$' + e.dataset.tex + '$'; });
    return (c.textContent || '').replace(/\s+/g, ' ').trim();
  }
  let SUMMARY = {}, NARR = null;
  try { SUMMARY = JSON.parse(document.getElementById('summary').textContent || '{}') || {}; } catch (e) { }
  NARR = SOLITA;                                   // her words, gathered from the slides (top of this file)
  function overviewLine(i) {                        // a deck built without summaries still gets a line
    if (SUMMARY[String(i)]) return SUMMARY[String(i)];
    const h = slides[i].querySelector('h1, h2, h3');
    return h ? h.textContent.replace(/\s+/g, ' ').trim() : slideText(slides[i]).slice(0, 90);
  }

  // Compact context (Doc, 16.09.2026): one summary line per slide, the slide on screen in full, and
  // any slide the question names ("Folie 15", "F15", "Seite 15") in full too. Measured before: the
  // whole deck in full was ~3,500 tokens a question.
  // Slides behind a hold - a solution - stay OUT until the class has reached them, and Claude is told
  // not to work the task out: otherwise it hands over the answer while the class is still on it.
  function context(q) {
    const ahead = ((NARR && NARR.hold) || []).filter(function (h) { return h >= si; });
    const last = ahead.length ? Math.min.apply(null, ahead) : slides.length - 1;
    // A deck whose overview is a small book - every task of Vorrechnen: 931 slides, 107,000 characters with EVERY
    // question, 6.8 ct each (Doc, 30.09.2026: "brutal viel. Was ist denn da passiert?") - sends only the slides
    // around the class's, 15 before and after; she is told so. Any other deck goes whole, as before.
    const UEBERSICHT_MAX = 20000, NAH = 15;
    let zeilen = [];
    for (let i = 0; i <= last; i++) zeilen.push('F' + (i + 1) + ': ' + overviewLine(i));
    let kopf = 'Übersicht, eine Zeile je Folie:';
    if (zeilen.join('\n').length > UEBERSICHT_MAX) {
      const von = Math.max(0, si - NAH), bis = Math.min(last, si + NAH);
      zeilen = zeilen.slice(von, bis + 1);
      kopf = 'Das Deck hat ' + slides.length + ' Folien. Übersicht der Folien ' + (von + 1) + ' bis ' + (bis + 1)
        + ', rund um die Folie der Klasse, eine Zeile je Folie:';
    }
    const lines = ['Deck: ' + document.title, kopf].concat(zeilen);
    const full = [si];
    String(q).replace(/\b(?:folie|seite|slide|f)\s*(\d{1,3})\b/gi, function (m, n) {
      const i = +n - 1;
      if (i >= 0 && i <= last && full.indexOf(i) < 0) full.push(i);
      return m;
    });
    full.forEach(function (i) {
      lines.push('', (i === si ? 'Die Klasse steht auf Folie ' + (i + 1)
                               : 'Folie ' + (i + 1) + ', nach der gefragt wird') + ' - voller Inhalt:');
      lines.push(slideText(slides[i]));
      // a lab on the slide describes itself (<meta name="solita-about"> in the lab) - the slide's short note alone
      // made her tell the class to tap the 3D die for a new number (Doc, 17.09.2026)
      slides[i].querySelectorAll('.labframe iframe').forEach(function (f) {
        try {
          const about = f.contentDocument && f.contentDocument.querySelector('meta[name="solita-about"]');
          if (about && about.content) lines.push('So funktioniert das Lab auf dieser Folie: ' + about.content);
        } catch (e) { }                               // a lab from elsewhere: nothing to read
      });
      const spoken = NARR && NARR.slides && NARR.slides[String(i)];
      // [0.7s]: her pause, [the]: a word she says English (deck_audio.mjs) - marks for the voice, not words
      if (spoken && spoken.length) lines.push('Solita erklärt dazu: ' + spoken.join(' ').replace(/\[(?:[\d.]+s|the)\]/g, ''));
    });
    if (ahead.length) {
      lines.push('', 'Wichtig: Die Lösung zu Folie ' + (last + 1) + ' hat die Klasse noch nicht gesehen. '
        + 'Rechne diese Aufgabe nicht vor und nenne kein Ergebnis - gib höchstens einen Tipp.');
    }
    return lines.join('\n');
  }
  window.askSolitaContext = context;   // debug: askSolitaContext('F15?') shows exactly what goes out

  function start() {
    if (!window.SolitaFrage) return;                 // the box did not come: her picture stays, nothing else happens
    // the deck pages carry the old box (html_deck.py): the box brings its own answers, field and buttons
    ['ask-out', 'ask-row'].forEach(function (id) { const e = document.getElementById(id); if (e) e.remove(); });
    panel.querySelectorAll(':scope > label').forEach(function (e) { e.remove(); });

    // the face goes with the voice: Brain = Solita shows her photo, Doc his own (Doc, 25.09.2026: "Solita selected aber
    // mein Bild"). A deck that set its own picture for Doc (set_avatar) keeps that one for him. The box says who it is.
    const faceImg = document.querySelector('#ask-btn img');
    const SOLITA_PIC = '../resources/solita-avatar.png';
    const DOC_PIC = faceImg && document.body.dataset.voice === 'doc' ? faceImg.getAttribute('src') : '../resources/team/alvers_avatar.jpg';
    document.addEventListener('solita-wer', function (e) {
      if (!faceImg) return;
      const doc = !!(e.detail && e.detail.name === 'Doc');
      faceImg.setAttribute('src', doc ? DOC_PIC : SOLITA_PIC);
      faceImg.alt = doc ? 'Doc Alvers' : 'Solita';
    });

    const sf = window.SolitaFrage.mount(panel, {
      kontext: context, kontextKopf: '', frageWort: 'Frage der Klasse', system: SYS, maxTokens: 600,
      // Solita's voice, or Doc's where the deck was built for it (<body data-voice="doc">, html_deck set_voice) - the
      // right-click menu switches it, remembered per deck on this device (Doc, 25.09.2026)
      stimme: document.body && document.body.dataset.voice === 'doc' ? 'doc' : '',
      // the invitation in the field, as long as it fits - never a cut sentence (Doc, 23.09.2026: "oder zum gesamten Deck")
      hinweise: ['Frag {name} zur Folie oder zum gesamten Deck', 'Frag {name} zur Folie oder zum Deck', 'Frag {name}'],
      // 2 s quiet ends a spoken question and sends it (Doc, 25.09.2026: 3 s "zu lang"); while it is spoken it already
      // stands in the answers (23.09.2026: "lass den Text auch schon oben erscheinen")
      mic: { stille: 2000, selbst: true }, liveZeile: true,
      menueAuf: box,                                  // panel, footer line or her picture
      // presenter view: the beamer window asks, shows and speaks, this one sends (Doc, 23.09.2026)
      senden: function (v) { if (!PRESENTER) return false; link.send({ t: 'ask', q: v }); return true; },
      diktat: function (v) { if (!PRESENTER) return false; link.send({ t: 'ask-live', q: v }); return true; },
      beimMikro: function () { if (PRESENTER) link.send({ t: 'ask-hush' }); },   // on the beamer too, where she really speaks
      beiEscape: function () { close(); },
    });
    const out = sf.out, row = sf.row, sfRoot = row.parentNode, rowHome = row.nextSibling;

    // Drag the header up and the answers get more room; the height stays on this device (Doc, 17.09.2026: "lass mich
    // das Fenster nach oben größer ziehen ... persist"). The panel hangs from its bottom edge, so it grows upwards.
    const H_KEY = 'solita_ask_h', H_MIN = 90, TOP_GAP = 48;   // 48: clear of the edit pencil and the LOCAL badge
    const head = document.getElementById('ask-head');
    (function slimHead() {                           // no header: title and × are hidden by .slim, only the grip above the panel remains
      const span = head.querySelector('span');
      if (span && span.firstChild && span.firstChild.nodeType === 3) span.firstChild.remove();
      head.classList.add('slim');
    })();
    function rest() {                                  // everything but the answers, plus the gap to the screen top
      const r = panel.getBoundingClientRect();
      const gap = out.offsetHeight ? 0 : parseFloat(getComputedStyle(out).marginBottom) || 0;   // hidden: its margin comes along
      const px = r.height - out.offsetHeight + gap + (innerHeight - r.bottom) + TOP_GAP;
      panel.style.setProperty('--askrest', Math.round(px) + 'px');
      return px;
    }
    function setHeight(h) {
      panel.style.setProperty('--askh', Math.round(h) + 'px');
      panel.classList.add('sized');
    }
    try { const h = +localStorage.getItem(H_KEY); if (h >= H_MIN) setHeight(h); } catch (e) { }
    head.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.target.closest('button')) return;   // no answer yet is fine: the empty panel grows too (Doc, 17.09.2026)
      e.preventDefault();
      const y0 = e.clientY, h0 = out.offsetHeight, max = innerHeight - rest();
      head.setPointerCapture(e.pointerId);
      panel.classList.add('drag'); setHeight(h0);      // follows the hand without easing; a folded box starts from zero
      function move(ev) { setHeight(Math.max(H_MIN, Math.min(max, h0 + y0 - ev.clientY))); }
      function up() {
        head.removeEventListener('pointermove', move);
        head.removeEventListener('pointerup', up);
        head.removeEventListener('pointercancel', up);
        try { localStorage.setItem(H_KEY, String(out.offsetHeight)); } catch (err) { }
        panel.classList.remove('drag');                // empty or folded: it eases shut again now
      }
      head.addEventListener('pointermove', move);
      head.addEventListener('pointerup', up);
      head.addEventListener('pointercancel', up);
    });
    addEventListener('resize', function () { if (!panel.hidden) rest(); });

    // Keys and clicks inside the panel stay there: typing a question must not turn pages, open the
    // overview ('o') or pause Solita ('p'). Measured 16.09.2026: a capture listener on window is the
    // wrong tool - it kills the event before the button's own handler sees it, yet window's own bubble
    // listeners (page keys, slide jump, overview) still fire. Stopping on the way up from #ask does
    // both right: handlers inside #ask run, nothing reaches the deck.
    box.addEventListener('keydown', function (e) { e.stopPropagation(); });
    box.addEventListener('click', function (e) { e.stopPropagation(); });

    // The presenter view mirrors this box (Doc, 23.09.2026: "Solita AI kann ich im Präsi Mode nicht bedienen ... WICHTIG"):
    // every change and every scroll goes out as HTML, at most every 16 ms, and the presenter shows the same, scrolled the same.
    // Her voice and the karaoke run here on the beamer only - what the class hears and sees.
    out.addEventListener('scroll', function () { syncSoon(); });
    new MutationObserver(function () { bare(); syncSoon(); })   // text came or went, or the box folded (sf-zu)
      .observe(out, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] });
    let syncTimer = 0;                                 // a timer, not rAF: a window hidden behind the presenter gets no frames
    function syncSoon() { if (!PRESENTER && !syncTimer) syncTimer = setTimeout(sync, 16); }
    function sync() {
      syncTimer = 0;
      if (PRESENTER || !window.DeckLink) return;
      window.DeckLink.send({ t: 'ask-out', html: panel.hidden ? '' : out.innerHTML, shut: out.classList.contains('sf-zu'),
                             busy: sf.beschaeftigt(), st: out.scrollTop });
    }
    function shown(m) { sf.spiegel({ html: m.html, zu: m.shut, busy: m.busy, st: m.st }); }   // presenter: the beamer's box, word for word
    // The panel above Solita shows only when it has something to show. Empty, or folded away by a page turn, it fades
    // out and only the question line in the footer remains (Doc, 23.09.2026). Opacity, not display: the box underneath
    // still slides open from zero when the next text arrives.
    function bare() { panel.classList.toggle('bare', !out.children.length || out.classList.contains('sf-zu')); escHold(); }

    // An answer that came by mistake must go without ending the show (Doc, 09.11.2026, mid-talk: "kleines X oben oder ein
    // Escape in die Zeile von Solita - wenn ich Escape drücke, wird die Präsentation beendet"). While her answers stand
    // there (or her line is open, or has the cursor in the presenter) Esc is hers: it closes them and the show goes on.
    // In fullscreen the browser keeps Esc for itself, so for that time it is locked to the page (Keyboard Lock API, as the
    // overview does); holding Esc still leaves fullscreen. The x in the answers' corner does the same with a click.
    function answersUp() { return !panel.hidden && !panel.classList.contains('bare'); }
    function wantsEsc() {
      if (box.classList.contains('greet')) return false;
      return answersUp() || (!PRESENTER && !panel.hidden) || box.contains(document.activeElement);
    }
    function escHold() { escSync(); }                // the shared lock in fullscreen (escWants, top of this file)
    escWants.push(wantsEsc);
    function dismiss() {                               // the x and Esc: her answers go, the show stays
      sf.stop();
      const a = document.activeElement;
      if (a && a !== document.body && box.contains(a) && a.blur) a.blur();   // the keys go back to the slides
      if (PRESENTER) {                                 // the answers stand on the beamer: that window closes them
        out.classList.add('sf-zu'); bare();
        if (window.DeckLink) window.DeckLink.send({ t: 'ask-close' });
      } else close();
      escHold();
    }
    function escKey() { if (!wantsEsc()) return false; dismiss(); return true; }
    box.addEventListener('focusin', escHold);
    box.addEventListener('focusout', function () { setTimeout(escHold, 0); });
    // the ordinary window and the beamer; the presenter asks escKey() from its own Esc (DeckLink below)
    if (!PRESENTER) addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('.pop:not([hidden])')) return;     // a box on the slide closes first (its own handler)
      if (window.DeckOverview && DeckOverview.isOpen()) return;
      if (escKey()) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);

    // While the panel is open, the question line (mic, field) stands in the footer: behind "... Doc Alvers fragen!"
    // and in front of the page number, centred on that text line; the answers stay above Solita (Doc, 23.09.2026:
    // "nicht dauerhaft, nur wenn Solita clicked wie jetzt"). Too little room (a phone, a short footer text) and the
    // line stays in the panel as before.
    const btn = document.getElementById('ask-btn'), btnHome = btn.nextSibling;   // her picture: bottom right, or leading the footer line
    const line = document.createElement('div');
    line.id = 'ask-line';
    panel.parentNode.insertBefore(line, panel.nextSibling);   // inside #ask, so the line inherits its font and colours
    const LINE_GAP = 14, LINE_MIN = 220;
    const edge = window.ResizeObserver && new ResizeObserver(function () { placeRow(); });   // the page number's width jumps when its font arrives
    let edgeOn = null;                                  // the page number the observer watches - re-observing it in its own callback would fire every frame
    let again = false;                                  // one re-measure after the corner emptied or filled, never a loop
    function placeRow() {
      if (PRESENTER) { placePres(); return; }
      const s = slides[si], foot = s && s.querySelector('.foot'), pn = s && s.querySelector('.pageno');
      let fits = false;
      // her greeting page shows her large already: nothing of her below the slide, no picture, no corner - and the
      // corner is not reserved either (Doc, 23.09.2026: "auf der 1. Seite nicht bitte", then "nimm sie ganz raus")
      const greet = !!s && s.matches('.greet, .ende');   // the closing slide too: no bubble, no question line, nothing of her (Doc, 02.11.2026: "alles weg")
      if (greet !== box.classList.contains('greet')) { box.classList.toggle('greet', greet); if (typeof dock === 'function') dock(); }
      if (greet) return;
      if (edge && pn !== edgeOn) { edge.disconnect(); if (pn) edge.observe(pn); edgeOn = pn; }
      if (foot && pn && foot.textContent.trim()) {
        const rg = document.createRange();
        rg.selectNodeContents(foot);                    // the text itself - .foot spans the whole slide
        const t = rg.getBoundingClientRect(), p = pn.getBoundingClientRect();
        // no wider than about before the overview and fullscreen went left (Doc, 30.09.2026: "zu breit"): the field
        // at most 11 buttons wide, beside her picture and the mic
        const b = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hudbtn')) || 22;
        const left = t.right + LINE_GAP, width = Math.min(p.left - LINE_GAP - left, 13 * b + 12);
        if (width >= LINE_MIN) {
          // on the same middle as the buttons on the right, not on the footer text's own box - that sat 1.5 px higher
          // (Doc, 23.09.2026: "bitte alles so hoch wie die butt rechts")
          // the right group may stand empty now that the overview and fullscreen went left (30.09.2026): then the left one
          const h = ['hud', 'nav'].map(function (id) { const e = document.getElementById(id); return e && !e.hidden && e.getBoundingClientRect(); })
            .find(function (b) { return b && b.height; });
          const mid = h && h.height ? h.top + h.height / 2 : t.top + t.height / 2;
          line.style.left = left + 'px'; line.style.width = width + 'px'; line.style.top = mid + 'px';
          fits = true;
        }
      }
      // Her picture always stands behind "... fragen!", the corner stays empty; the row (mic, field) joins her while the
      // panel is open (Doc, 23.09.2026: "Solita pille rechts weg und immer nach fragen!"). No room: everything in the corner.
      const was = btn.parentNode === line;
      if (fits) {
        line.classList.add('on'); lead();
        if (panel.hidden) move(sfRoot, home()); else move(line, null);
        // the answers hang right above the line like a speech bubble, centred over the field itself and never beyond the
        // line's ends (Doc, 23.09.2026: "die Box kommt an der falschen Stelle" in the corner, then "über der Suchzeile")
        const h = line.offsetHeight || parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hudbtn')) || 22;
        // exactly the width of the field it belongs to, flush with it (Doc, 23.09.2026: "Box zu breit", then "so breit
        // wie die Eingabe"). While the panel is closed the field sits inside it and has no width - then the line's.
        const f = sf.feld().getBoundingClientRect();
        if (!sliding && f.width) { fieldW = f.width; fieldL = f.left; }   // its real size, kept for the moments it has none
        const good = !sliding && f.width;                // a clipped field says nothing about its real size
        const w = fieldW || (good ? f.width : parseFloat(line.style.width));
        panel.style.left = Math.round(fieldW ? fieldL : good ? f.left : parseFloat(line.style.left)) + 'px';
        panel.style.width = Math.round(w) + 'px';
        sf.auffrischen();                              // the field just changed width: the invitation that fits
        panel.style.bottom = Math.round(innerHeight - (parseFloat(line.style.top) - h / 2) + 8) + 'px';
      }
      else rowBack();
      box.classList.toggle('inline', fits);            // the panel is then placed from here, not from the corner ('foot' is the slide's footer class - never that)
      if (was !== fits && !again && typeof dock === 'function') {   // the HUD and the page number move with the corner - measure once more
        again = true; dock(); placeRow(); again = false;
      }
    }
    function lead() { if (btn.parentNode !== line) line.insertBefore(btn, line.firstChild); }
    function home() { return rowHome && rowHome.parentNode === sfRoot ? rowHome : null; }
    function move(to, before) {                        // moving a focused field blurs it - Doc keeps typing
      if (row.parentNode === to) return;
      const typing = document.activeElement === sf.feld();
      to.insertBefore(row, before);
      if (typing) sf.feld().focus();
    }
    function rowBack() {                               // everything back to the corner: the line off, the row in the panel, her picture under it
      line.classList.remove('on');
      panel.style.left = panel.style.width = panel.style.bottom = '';   // the panel hangs from the corner again (deck.css)
      move(sfRoot, home());
      if (btn.parentNode === line) box.insertBefore(btn, btnHome && btnHome.parentNode === box ? btnHome : null);
    }
    // Presenter view (Doc, 23.09.2026: "Solita AI kann ich im Präsi Mode nicht bedienen ... WICHTIG"): the line rides on the
    // .p-ask slot under the page turner, her picture in front; the answers hang over the live slide's corner, where the
    // class sees them on the beamer. The beamer window asks, shows and speaks - this one sends and mirrors (DeckAsk below).
    function placePres() {
      const slot = document.querySelector('#pres .p-ask'), frame = document.querySelector('#pres .p-cur .p-frame');
      if (!slot || !frame) return;                     // the presenter view is not built yet
      const r = slot.getBoundingClientRect(), f = frame.getBoundingClientRect();
      line.style.left = r.left + 'px'; line.style.width = r.width + 'px'; line.style.top = (r.top + r.height / 2) + 'px';
      move(line, null); line.classList.add('on'); lead();
      box.style.right = Math.round(innerWidth - f.right + 8) + 'px';
      box.style.top = 'auto';                          // dock() hangs it from the top of the (hidden) footer band
      box.style.bottom = Math.round(innerHeight - f.bottom + 8) + 'px';
    }
    painted.push(placeRow);                             // the footer moves with the slide scale and the page
    addEventListener('resize', placeRow);
    // On a tablet the pad's keyboard covered the line in the footer, and its small field was hard to hit (Doc, 31.10.2026:
    // "das Passwort für Solita einzugeben, ist schier unmöglich ... wird auch teilweise überdeckt"): while the keyboard is
    // up and the field has the cursor, the line stands big in the middle right above the keyboard, the answers over it.
    // The keyboard is what the visual viewport loses at the bottom; Chrome on the pad keeps the layout viewport as it is.
    function lift() {
      const vv = window.visualViewport, f = sf.feld();
      const kb = vv ? innerHeight - (vv.height + vv.offsetTop) : 0;
      const up = kb > 120 && document.activeElement === f && line.contains(f) && line.classList.contains('on')
        && !document.documentElement.classList.contains('presenter');
      if (!up) {
        if (line.classList.contains('hoch')) { line.classList.remove('hoch'); placeRow(); }
        return;
      }
      line.classList.add('hoch');
      const w = Math.min(560, innerWidth - 24), h = line.offsetHeight, foot = vv.offsetTop + vv.height - 12;
      line.style.left = Math.round((innerWidth - w) / 2) + 'px'; line.style.width = w + 'px';
      line.style.top = Math.round(foot - h / 2) + 'px';
      const r = f.getBoundingClientRect();
      panel.style.left = Math.round(r.left) + 'px'; panel.style.width = Math.round(r.width) + 'px';
      panel.style.bottom = Math.round(innerHeight - (foot - h) + 8) + 'px';
    }
    painted.push(lift);
    addEventListener('resize', lift);
    if (window.visualViewport) { visualViewport.addEventListener('resize', lift); visualViewport.addEventListener('scroll', lift); }
    line.addEventListener('focusin', function () { setTimeout(lift, 350); });   // the keyboard slides in first
    line.addEventListener('focusout', function () { setTimeout(lift, 50); });
    if (document.fonts) {                               // Orbitron arrives late: the page number's edge moves with it
      document.fonts.ready.then(placeRow);
      document.fonts.addEventListener('loadingdone', placeRow);
    }

    function open() {
      if (typeof narr !== 'undefined') narr.stop();   // asking pauses the talk, like turning a page
      // decide "empty" BEFORE it shows: on the first open the panel had no .bare yet, stood there at full opacity
      // and faded out over 250 ms (Doc, 25.09.2026: "flashed ... beim ersten Mal")
      bare();
      panel.hidden = false;
      sf.auffrischen();                               // the password once, then the question
      bare();
      placeRow();
      requestAnimationFrame(function () { requestAnimationFrame(placeRow); });   // once the footer has settled after the click
      rest();                                           // the stored height never pushes the panel off the top
      sf.feld().focus();
      sf.aufwaermen();
    }
    function close() { if (PRESENTER) return; panel.hidden = true; placeRow(); sf.stop(); escHold(); syncSoon(); }   // the row goes home, her picture stays in the footer; the presenter's line stays

    // Her picture: a click or tap opens the line, and with the line open switches between Solita and Doc - the box does
    // it (Doc, 30.09.2026: "click auf Avatar switch Doc Solita (zentral bitte)"). Esc closes. The presenter's line is
    // always open.
    btn.addEventListener('click', function () { btn.classList.remove('invite'); });   // found her - no more inviting on this page
    sf.bild(btn, { offen: function () { return PRESENTER || !panel.hidden; }, oeffnen: open });
    document.getElementById('ask-close').onclick = function (e) { e.preventDefault(); dismiss(); };
    // Space and P start the mic from anywhere on the slide, not only inside her panel; a closed line slides open
    // first (Doc, 23.09.2026: "shift space und P sollen das Mic starten auf der ganzen Folie wenn eingeklappt,
    // animiert ausklappen"; 30.09.2026: Space alone). The key itself is the box's, for the labs too ("zentral bitte
    // wie im Deck") - it also sends on Space while she listens; here only how the line opens, and P.
    sf.sprechtaste({
      offen: function () { return !panel.hidden; },
      oeffnen: function () { open(); slideRow(); },    // out of her picture, then listen
      innen: box,                                      // panel, footer line or her picture
      tasten: ['p', 'P'],
      wenn: function () { return !box.classList.contains('greet'); },   // where she is hidden (greeting, closing slide) no key asks her (Doc, 02.11.2026: "alles weg")
    });
    // the mic line grows out of her picture instead of jumping there. While it grows the field is clipped, so its
    // width says nothing - the box above would become a pencil (Doc, 23.09.2026, screenshot).
    let sliding = false, fieldW = 0, fieldL = 0;
    function slideRow() {
      if (!line.classList.contains('on') || row.parentNode !== line) return;
      const w = row.getBoundingClientRect().width;
      if (!w) return;
      sliding = true;
      row.style.transition = 'none'; row.style.maxWidth = '0px'; row.style.opacity = '0';
      requestAnimationFrame(function () {
        row.style.transition = 'max-width .3s ease, opacity .3s ease';
        row.style.maxWidth = Math.ceil(w) + 'px'; row.style.opacity = '1';
        setTimeout(function () {
          row.style.transition = row.style.maxWidth = row.style.opacity = '';
          sliding = false; placeRow();                 // now the field has its real width again
        }, 360);
      });
    }
    // a page turn folds the answers away, down to the mic line; the next text opens the box again (Doc, 23.09.2026:
    // "beim Seitenwechsel bis auf die Mic Zeile einfahren (animiert)") - clicks through the steps of one slide leave it
    let foldedAt = si;
    painted.push(function () { if (si !== foldedAt) { foldedAt = si; out.classList.add('sf-zu'); } });
    // the two windows of a show talk through DeckLink (link.receive): the presenter sends ask, ask-live and ask-hush,
    // the beamer sends its box back as ask-out
    window.DeckAsk = {
      // the field is emptied as by Enter; the dictated line standing there becomes the question
      ask: function (q) { if (PRESENTER || !q) return; if (panel.hidden) open(); sf.feld().value = ''; sf.frage(q); },
      live: function (q) { if (PRESENTER) return; if (panel.hidden) open(); sf.live(q); },
      hush: function () { sf.stop(); }, shown: shown, sync: sync, place: placeRow,
      dismiss: dismiss, escKey: escKey,
      words: function (tex) { return window.SolitaKaraoke ? window.SolitaKaraoke.texWords(tex) : String(tex); }
    };
    // the line is always there; the answers come from the beamer. Empty is decided before it shows, as in open() -
    // otherwise the bare panel stood white over the live slide's corner until the first answer (Doc, 06.10.2026)
    if (PRESENTER) { bare(); panel.hidden = false; }
    // The ordinary window starts with her picture alone behind "... fragen!" - password stored or not - and the line (mic,
    // field) comes with the click on her (Doc, 23.09.2026: "default: nur Solita"; before that day the stored password
    // opened the line at load). No focus and no warm-up here: the keys stay with the deck until Doc clicks into the field.
    placeRow();
    if (document.readyState !== 'complete') addEventListener('load', placeRow);   // dock() moves the page number at load
  }
})();

// Presenter view (Doc, 16.09.2026: "im Präsimode (full screen) auf einen ggf. ersten Monitor ... Vorschau
// der kommenden Slides", then "der Fullscreen butt ist schon der Start"). With a second screen the
// fullscreen button puts the deck on the beamer and opens the same deck again as ?presenter on the laptop:
// the slide the class sees, what the next click brings, the click after that (centred, a bit smaller),
// timer, clock and the slide strip. No notes for now (Doc: "lass erstmal leer").
// The windows talk over a BroadcastChannel; opener and popup also by postMessage, which works where a
// channel may not (a deck opened as a file). Only a window that has heard from a presenter follows, so two
// ordinary tabs of the same deck never steer each other. Without a second screen r opens the presenter
// window by hand - to try it out next to the deck.
const link = (function () {
  const me = Math.random().toString(36).slice(2);
  const seen = new Set();                            // a message may arrive twice: channel and postMessage
  let chan = null, peer = null, seq = 0, tt = 0;
  let linked = PRESENTER, applying = false, sentSi = -1, sentStep = -1;
  let mine = false;                                  // this window opened the presenter
  let showing = false, showAt = 0;                   // this window is on the beamer for a show, since when
  let presFull = false;                              // presenter: has been fullscreen in this show
  let best = -1;                                     // presenter: rank of the best answer to its hello
  let audOn = false, audWait = 0;                    // presenter: the beamer shows the overview (Cmd+O), waiting for its answer
  let frozen = false;                                // B: the beamer keeps its picture, the presenter goes on alone
  try { chan = new BroadcastChannel('deck:' + location.pathname); } catch (e) { }
  // Solita in a module answers once in a show (Doc, 24.11.2026; js/solita-frage.js: echoKopie, fuehrung). The beamer's
  // copies of the labs only replay: while a presenter view steers this window they ask nobody and stay silent. The
  // presenter's live copy asks and speaks, and every change of its box goes over as lab-sf into the same box here.
  if (PRESENTER) window.__deckSolitaLead = function (w, box) {
    const frames = document.querySelectorAll('#pres .p-cur .slide.live iframe');
    for (let k = 0; k < frames.length; k++) {
      const path = framePath(frames[k].contentWindow, w);
      if (path) { send({ t: 'lab-sf', si: si, k: k, path: path, html: box.html, zu: !!box.zu, busy: !!box.busy, st: box.st | 0 }); return; }
    }
  };
  // __deckReplica: the general mark of the beamer's copies - any module may read it to stay silent (music, voices)
  else Object.defineProperty(window, '__deckReplica', { configurable: true, get: function () { return linked; } });
  function framePath(root, w) {                      // frame indices from a lab's window down to w (a deck as a module), or null
    try {
      if (root === w) return [];
      for (let i = 0; i < root.frames.length; i++) { const p = framePath(root.frames[i], w); if (p) return [i].concat(p); }
    } catch (e) { }
    return null;
  }
  function labSf(m) {                                // beamer: the presenter's box into the same box of the same lab here
    const f = slides[m.si] && slides[m.si].querySelectorAll('iframe')[m.k];
    let w = f && f.contentWindow;
    try { (m.path || []).forEach(function (i) { w = w && w.frames[i]; }); if (w && w.__sfEcho) w.__sfEcho(m); } catch (e) { }
  }

  function send(m) {
    m.from = me; m.id = me + '.' + (++seq); m.p = PRESENTER;
    if (chan) try { chan.postMessage(m); } catch (e) { }
    const to = location.origin === 'null' ? '*' : location.origin;
    (PRESENTER ? [window.opener, peer] : [peer]).forEach(function (w) {
      if (w && w !== window && !w.closed) try { w.postMessage({ deckLink: m }, to); } catch (e) { }
    });
  }
  function apply(m, force) {                         // force: paint even where it stands (ink held back while frozen)
    const n = Math.max(0, Math.min(slides.length - 1, m.si | 0));
    const st = Math.max(0, Math.min(groups(slides[n]), m.step | 0));
    if (n === si && st === step && !force) return;
    if (!PRESENTER) narr.stop();                     // turned on the laptop = turned by hand
    applying = true; sentSi = n; sentStep = st;
    si = n; step = st; paint();
    applying = false;
  }
  function receive(m, src) {
    if (!m || m.from === me || seen.has(m.id)) return;
    if (seen.size > 4000) seen.clear();              // mirrored pointer moves are many
    seen.add(m.id);
    if (src) peer = src;
    if (PRESENTER) {
      if (m.p) return;                               // another presenter window: not ours to follow
      if (m.t === 'end') { window.close(); return; }   // Esc on the beamer ended the show
      if (m.t === 'laser-on') { toast(m.on ? 'Laser an (l)' : 'Laser aus (l)'); laser.mirrorOn(m.on); return; }
      if (m.t === 'jeopardy-on') { toast(m.on ? 'Jeopardy-Musik an (J)' : 'Jeopardy-Musik aus (J)'); return; }
      if (m.t === 'skip') { window.DeckSlides.setHidden(m.i | 0, !!m.on, true); return; }
      if (m.t === 'ask-out') { if (window.DeckAsk) DeckAsk.shown(m); return; }   // the beamer's answer box, mirrored
      if (m.t === 'ani') { aniApply(m); return; }    // Start / Pause / Stop pressed on the board
      if (m.t === 'ov-on') { audShow(!!m.on); return; }   // the beamer's overview opened or closed
      // B pressed on the beamer: the badge here follows; let go there, it asks where we stand
      if (m.t === 'freeze') { freezeSet(!!m.on); if (!m.on) send(thaw()); return; }
      if (m.t === 'nav') {                           // an arrow on the frozen beamer: it turns here
        const d = /Right|Down/.test(m.key) ? 1 : -1;
        if (m.sh && /^Arrow(Left|Right)$/.test(m.key)) jump(d); else if (d > 0) next(); else prev();
        return;
      }
      if (m.t === 'here') {                          // the beamer window reloaded: its new page follows again
        if (frozen) freezeToggle();
        send({ t: 'go', si: si, step: step, to: m.from });
      }
      else if (m.t === 'go') {
        // answers to our hello: the window that opened us beats a fullscreen one beats any other tab
        if (m.rank !== undefined) { if (m.rank < best) return; best = m.rank; }
        apply(m);
      }
      return;
    }
    if (!m.p) return;                                // ordinary tabs never steer each other
    if (m.t === 'hello') {                           // a presenter (re)opened: tell it where we stand
      if (!mine && document.visibilityState !== 'visible') return;   // a tab in the background stays out
      linked = true;
      freezeSet(false);                              // a new presenter view knows nothing of a freeze: it starts here
      send({ t: 'go', si: si, step: step, rank: (mine ? 2 : 0) + (fsOn() ? 1 : 0) });
      if (window.DeckAsk) DeckAsk.sync();            // and the answer box as it stands
      if (window.DeckOverview && DeckOverview.isOpen()) send({ t: 'ov-on', on: true });   // and an overview the class sees
      return;
    }
    if (m.t === 'skip') { window.DeckSlides.setHidden(m.i | 0, !!m.on, true); return; }   // hidden in the presenter
    if (m.t === 'go' && m.to === me) linked = true;  // the presenter answered our 'here'
    if (!linked) return;
    if (m.t === 'freeze') { freezeSet(!!m.on); if (!m.on && m.si !== undefined) catchUp(m); return; }
    // The freeze gate: while frozen nothing the presenter sends reaches the picture - no turn, no click, no laser, no
    // box, no lab, no music, no Solita. Only the presenter leaving (bye: closed or reloaded) and the end of the show
    // still count; both let go of the freeze.
    if (frozen && m.t !== 'bye' && m.t !== 'end') return;
    if (m.t === 'bye') { freezeSet(false); if (!mine) linked = false; laser.show(m); }
    else if (m.t === 'end') {                        // Esc in the presenter window ended the show
      freezeSet(false);
      showing = false; linked = false; mine = false; laser.show(m);
      if (fsOn()) fsExit();
    }
    else if (m.t === 'play') { if (narr.toggle) narr.toggle(); }
    else if (m.t === 'jeopardy') jeopardy.toggle();                          // J in the presenter: the music plays here
    else if (m.t === 'ani') aniApply(m);                                     // a drawn animation started there
    else if (m.t === 'ask') { if (window.DeckAsk) DeckAsk.ask(m.q); }          // asked in the presenter: answered here
    else if (m.t === 'ask-live') { if (window.DeckAsk) DeckAsk.live(m.q); }    // dictated there, already on screen here
    else if (m.t === 'ask-hush') { if (window.DeckAsk) DeckAsk.hush(); }       // the presenter's mic is on: her voice off
    else if (m.t === 'ask-close') { if (window.DeckAsk) DeckAsk.dismiss(); }   // x or Esc on her answers in the presenter
    else if (m.t === 'go') apply(m);
    else if (m.t === 'aud-ov') audApply(m.on);                                 // Cmd+O in the presenter: the overview here
    else if (m.t === 'pop') popApply(m);                                       // a box opened in the presenter
    else if (m.t === 'tail') hoverTail.apply(m);                               // the presenter's mouse on a strip
    else if (m.t === 'jubel') feuerwerk(0.12, 0.12, 0.88, 0.5);                // the class cheered: the firework
    else if (m.t === 'zoom') hoverZoom.apply(m);                               // a picture under the presenter's mouse
    else if (m.t === 'tok') hoverTok.apply(m);                                 // a token under the presenter's mouse
    else if (m.t === 'ev') mirror.replay(m);
    else if (m.t === 'lab-sf') labSf(m);                                     // Solita's box in a module, from the presenter
    else if (m.t === 'lab-fresh') mirror.fresh(m.si);                         // the presenter's labs of that slide are new
    else if (m.t === 'laser') laser.show(m);
    else if (m.t === 'laser-on') { toast(m.on ? 'Laser an (l)' : 'Laser aus (l)'); laser.mirrorOn(m.on); }   // L over there
    else if (m.t === 'laser-toggle') laser.toggle();     // a presenter window from before 23.09.2026
  }
  if (chan) chan.onmessage = function (e) { receive(e.data, null); };
  addEventListener('message', function (e) {
    if (!e.data || !e.data.deckLink || e.origin !== location.origin) return;
    receive(e.data.deckLink, e.source);
  });

  // Cmd+O (Ctrl+O): the overview for the class, not for Doc (Doc, 17.11.2026: "wenn ich Command O drücke ... dass dann
  // nicht ich den Überblick sehe, sondern dass die Zuschauer den Überblick über die Folien sehen"). In the presenter view
  // it opens and closes the overview in the beamer window - Doc's view stays, a pill in its bar says the overview stands
  // there and closes it with a click; Esc closes it too before it ends the show. A click on a tile on the beamer jumps
  // there and the presenter follows, the presenter's arrows move the frame over there. Without a presenter view (one
  // screen, mirrored) the one window shows it, as o does. Cmd+O is Chrome's "Datei öffnen" - not one of the keys a
  // browser keeps for itself (as Cmd+T/W/N/Q are), so preventDefault on the keydown takes it, as Google Docs does.
  function audKey(e) {
    if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey || (e.key !== 'o' && e.key !== 'O')) return false;
    e.preventDefault(); e.stopImmediatePropagation();   // no file dialog, and no other listener reads it as an o
    // pressed inside a lab: the keys back to the deck, so the Esc that closes it lands here, not in the lab
    const a = document.activeElement;
    if (a && a.tagName === 'IFRAME') a.blur();
    if (!e.repeat) audToggle();
    return true;
  }
  function audToggle() {
    const O = window.DeckOverview;
    if (!O) return;
    // the frozen beamer shows nothing new, the class's overview neither - said here, the wall stays clean
    if (frozen) { if (PRESENTER) toast('Beamer eingefroren – erst ' + FREEZE_KEY + ' gibt ihn frei'); return; }
    if (!PRESENTER) { if (O.isOpen()) O.close(); else O.open(); return; }
    const want = !audOn;
    send({ t: 'aud-ov', on: want });
    audMark(want);                                   // at once: a second Cmd+O before the answer closes it again
    // the beamer answers with ov-on at once; no answer = no deck window left: the pill goes and a line says so.
    // Never Doc's own overview instead - on a busy Mac the answer came late (seconds, measured head-less 17.11.2026)
    // and he would have seen it for nothing; a late answer simply brings the pill back.
    clearTimeout(audWait);
    audWait = setTimeout(function () {
      audMark(false);
      if (want) toast('Kein Zuschauerfenster offen – die Übersicht fürs Publikum braucht das Beamer-Fenster');
    }, 1500);
  }
  function audApply(on) {                            // beamer: as the presenter asked - and answer, also if nothing changes
    const O = window.DeckOverview;
    if (!O) return;
    send({ t: 'ov-on', on: !!on });                  // the answer first: building the overview the first time takes a while
    if (on) O.open(); else O.close();
  }
  function audShow(on) {                             // presenter: the beamer says its overview stands or not
    clearTimeout(audWait);
    audMark(on);
  }
  function audMark(on) {                             // presenter: the pill, and Esc for the page while it stands
    audOn = on;
    const pill = document.querySelector('#pres .p-aud');
    if (pill) pill.hidden = !on;
    escSync();                                       // in fullscreen Esc stays with the page while it stands
  }
  escWants.push(function () { return PRESENTER && audOn; });
  addEventListener('keydown', audKey, true);         // capture: before every other key listener of the deck
  // a lab on the slide has the keys once it was clicked: its page gets the same Cmd+O. Only real presses - the
  // beamer's copy of a lab gets the presenter's keys again (mirror), and that one must not toggle a second time.
  function audFrame(f) {
    let w = null;
    try { w = f.contentWindow; if (w) void w.document; } catch (err) { return; }   // another origin: not ours
    if (!w || w.__deckAudKey) return;
    w.__deckAudKey = true;                           // a reload brings a new window, which gets it again
    w.addEventListener('keydown', function (k) { if (k.isTrusted) audKey(k); }, true);
  }
  document.addEventListener('load', function (e) { if (e.target.tagName === 'IFRAME') audFrame(e.target); }, true);
  document.querySelectorAll('iframe').forEach(audFrame);

  // "Beamer eingefroren" (Doc, 23.11.2026, at the Epson: its Freeze holds the wall, but the Mac goes on sending, so
  // "Tafel live" showed what the wall did not): B in either window of a show. The beamer window keeps its picture - the
  // freeze gate in receive() drops what the presenter sends, the key gate at the top of this file its own keys - while
  // Doc goes on in the presenter view, whose bar says so in λ orange (the beamer itself shows nothing). B again: the
  // beamer jumps to where the presenter stands, as if it had followed all along. The real picture now freezes, so the
  // mirror (deck-spiegel.js) shows what the wall shows.
  function freezeSet(on) {
    frozen = on;
    if (PRESENTER) {
      const r = document.getElementById('pres'), b = r && r.querySelector('.p-freeze');
      if (r) r.classList.toggle('frozen', on);
      if (b) b.hidden = !on;
    } else if (on && narr.playing) narr.stop();     // her voice turns the slides on: it pauses with the picture
  }
  function freezeToggle() {
    // a deck window without a presenter view has nobody to go on in
    if (!PRESENTER && !frozen && (!linked || (mine && (!peer || peer.closed)))) {
      toast('Einfrieren (' + FREEZE_KEY + ') gibt es nur mit Referentenansicht – Vollbild und Präsentieren jetzt mit V');
      return;
    }
    freezeSet(!frozen);
    // let go in the presenter: where it stands goes along; on the beamer the presenter answers with it (receive)
    send(frozen || !PRESENTER ? { t: 'freeze', on: frozen } : thaw());
  }
  function thaw() {                                  // presenter: what the beamer needs to catch up
    const box = document.querySelector('#pres .p-cur .pop:not([hidden])'), lz = laser.state();
    return { t: 'freeze', on: false, si: si, step: step, box: box ? box.dataset.popId || '' : '', lz: lz.on, at: lz.at };
  }
  function catchUp(m) {                              // beamer: as if it had followed all along
    hoverZoom.apply({});                             // what the presenter's mouse showed back then is long gone
    hoverTail.apply({ si: si, f: null });
    hoverTok.apply(null);
    apply(m, true);                                 // painted even on the same slide: the ink written meanwhile shows
    popApply(m);
    if (m.at) laser.show({ x: +m.at.x, y: +m.at.y });
    laser.mirrorOn(!!m.lz);
  }
  addEventListener('keydown', function (e) {
    if (!freezeKey(e) || e.repeat) return;
    if (e.target && e.target.closest && e.target.closest('#ask, #linkgo, input, textarea, select, [contenteditable]')) return;
    e.preventDefault(); freezeToggle();
  });

  // Labs and 3D dice mirrored (Doc, 16.09.2026: "ideal wäre ich bediene die und LG auch ... same for Lab").
  // The same lab runs in both windows; everything done in the presenter's live slide - pointer, mouse, wheel,
  // keys, sliders, text, scrolling - is played again in the beamer's copy, on the element at the same place
  // in the same DOM. Chance stays in step: every press re-seeds Math.random in both copies with one number,
  // so a roll shows the same pips on both screens. Limits: a lab that runs on its own clock can drift, and
  // nothing done on the beamer before the show is carried over.
  const mirror = (function () {
    const TYPES = ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'mousedown', 'mousemove', 'mouseup',
                   'click', 'dblclick', 'wheel', 'keydown', 'keyup', 'input', 'change', 'scroll'];
    function prng(seed) {                             // mulberry32: small, fast, the same on both sides
      let a = seed >>> 0;
      return function () {
        a = (a + 0x6D2B79F5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function pathOf(el, doc) {                        // child indices from <html> down to the element
      const path = [];
      if (!el || el.nodeType !== 1) return null;
      while (el && el !== doc.documentElement) {
        const up = el.parentElement;
        if (!up) return null;
        path.unshift([].indexOf.call(up.children, el));
        el = up;
      }
      return el ? path : null;
    }
    function byPath(doc, path) {
      let el = doc.documentElement;
      for (let i = 0; el && i < path.length; i++) el = el.children[path[i]];
      return el || null;
    }
    // presenter: listen to one live iframe of the current slide (capture phase, before the lab itself).
    // own: the deck window's own lab (no presenter view) - what a hand does there goes to the tablet alone
    // (Doc, 28.09.2026: "wenn auch auf dem gespiegelten Lenovo die Labs live zu sehen wären")
    function watch(f, slide, k, gesture, own) {
      let w;
      try { w = f.contentWindow; if (!w.document) return; } catch (e) { return; }   // another origin: no mirror
      if (own) { if (w.__deckTap) return; w.__deckTap = true; }   // one watch per lab window
      TYPES.forEach(function (type) {
        w.addEventListener(type, function (e) {
          if (!e.isTrusted) return;
          const doc = w.document;
          const m = { t: 'ev', si: slide, k: k, type: type, ts: e.timeStamp,
                      mods: [e.altKey, e.ctrlKey, e.metaKey, e.shiftKey] };
          let tgt = e.target;
          if (type === 'scroll' && tgt && tgt.nodeType === 9) tgt = doc.scrollingElement;
          m.path = pathOf(tgt, doc);
          if (tgt && tgt.nodeType === 1) { m.tag = tgt.tagName; m.eid = tgt.id || ''; }
          if (type === 'pointerdown' || type === 'keydown') {
            m.seed = Math.floor(Math.random() * 4294967296);
            w.Math.random = prng(m.seed);
            gesture();                                // a press in a lab counts for the presenter's fullscreen too
          }
          if (e.clientX !== undefined) {
            m.x = e.clientX; m.y = e.clientY; m.b = e.button; m.bs = e.buttons;
            m.mx = e.movementX; m.my = e.movementY; m.det = e.detail;
          }
          if (e.pointerId !== undefined) {
            m.pid = e.pointerId; m.pt = e.pointerType; m.prim = e.isPrimary; m.pr = e.pressure; m.pw = e.width; m.ph = e.height;
          }
          if (type === 'wheel') { m.dx = e.deltaX; m.dy = e.deltaY; m.dz = e.deltaZ; m.dm = e.deltaMode; }
          if (e.key !== undefined) { m.key = e.key; m.code = e.code; m.rep = e.repeat; m.kc = e.keyCode; }
          if (type === 'input' || type === 'change') { m.val = tgt && tgt.value; m.chk = tgt && tgt.checked; }
          if (type === 'scroll' && tgt) { m.st = tgt.scrollTop; m.sl = tgt.scrollLeft; }
          if (!own) send(m);                          // to the beamer window
          if (window.DeckLabTap) window.DeckLabTap(m);  // and to the tablet, when one is linked (deck-ink.js)
        }, true);
      });
      if (own) return;                                // the laser below belongs to the presenter view
      // the laser follows the mouse over a lab as well - its moves never reach this document
      w.addEventListener('pointermove', function (e) {
        const r = f.getBoundingClientRect(), k = r.width / (f.offsetWidth || 1);
        laser.move(r.left + (f.clientLeft + e.clientX) * k, r.top + (f.clientTop + e.clientY) * k);
      }, true);
    }
    // beamer: the same event, on the same element of its copy
    function guard(w) {
      // a replayed pointer has no real pointer behind it: capturing it throws and would stop the lab's handler
      if (w.__deckMirror) return;
      w.__deckMirror = true;
      ['setPointerCapture', 'releasePointerCapture'].forEach(function (n) {
        const orig = w.Element.prototype[n];
        if (orig) w.Element.prototype[n] = function () { try { return orig.apply(this, arguments); } catch (e) { } };
      });
    }
    function replay(m) {
      const slide = slides[m.si];
      const f = slide && slide.querySelectorAll('iframe')[m.k];
      if (!f) return;
      let w, doc;
      try { w = f.contentWindow; doc = w.document; } catch (e) { return; }
      if (!doc || !doc.documentElement) return;
      guard(w);
      if (m.seed !== undefined) w.Math.random = prng(m.seed);
      // Which element: for a pointer what lies at that spot (the beamer's copy has the same size, so the same
      // layout) - measured on Doc's two screens 16.09.2026, the DOM path alone missed: the two copies had
      // grown their injected extras in a different order. A press remembers its element for the moves and the
      // release that follow, like a real pointer does. Keys, inputs and scrolling go by id, then by path.
      const byId = m.eid ? doc.getElementById(m.eid) : null;
      const byP = m.path ? byPath(doc, m.path) : null;
      const onPath = byP && (!m.tag || byP.tagName === m.tag) ? byP : null;
      let t = null;
      if (m.x !== undefined) {
        const here = doc.elementFromPoint(m.x, m.y);
        if (m.type === 'pointerdown' || m.type === 'mousedown') w.__deckDown = here;
        const up = m.type === 'pointerup' || m.type === 'pointercancel' || m.type === 'mouseup';
        t = ((m.bs || up) && w.__deckDown) || here || byId || onPath;
        if (m.type === 'mouseup') w.__deckDown = null;
      } else {
        t = byId || onPath || doc.activeElement || doc.body;
      }
      if (!t) return;
      // instant, not with the lab's own smooth scrolling (the book: js/buch.css scroll-behavior:smooth) - every mirrored
      // step started a glide of its own and cut off the one before, the beamer only moved a bit (Doc, 29.10.2026:
      // "im Zuschauermodus springt es ein ganz kleines Stück und erst wenn ich ein zweites Mal klicke ...")
      if (m.type === 'scroll') {
        try { t.scrollTo({ left: m.sl, top: m.st, behavior: 'instant' }); } catch (e) { t.scrollTop = m.st; t.scrollLeft = m.sl; }
        return;
      }
      const mods = m.mods || [];
      const base = { bubbles: true, cancelable: true, composed: true, view: w,
                     altKey: !!mods[0], ctrlKey: !!mods[1], metaKey: !!mods[2], shiftKey: !!mods[3] };
      let ev;
      if (m.type === 'input' || m.type === 'change') {
        if (t.type === 'checkbox' || t.type === 'radio') t.checked = !!m.chk;
        else if ('value' in t && t.value !== m.val) t.value = m.val;
        ev = new w.Event(m.type, { bubbles: true });
      } else if (m.key !== undefined) {
        ev = new w.KeyboardEvent(m.type, Object.assign(base, { key: m.key, code: m.code, repeat: !!m.rep }));
        Object.defineProperty(ev, 'keyCode', { get: function () { return m.kc; } });
        Object.defineProperty(ev, 'which', { get: function () { return m.kc; } });
      } else {
        const mouse = Object.assign(base, { clientX: m.x, clientY: m.y, screenX: m.x, screenY: m.y, button: m.b,
                                            buttons: m.bs, detail: m.det, movementX: m.mx, movementY: m.my });
        if (m.type === 'wheel') {
          ev = new w.WheelEvent('wheel', Object.assign(mouse, { deltaX: m.dx, deltaY: m.dy, deltaZ: m.dz, deltaMode: m.dm }));
        } else if (m.pid !== undefined) {
          ev = new w.PointerEvent(m.type, Object.assign(mouse, { pointerId: m.pid, pointerType: m.pt, isPrimary: m.prim,
                                                                pressure: m.pr, width: m.pw, height: m.ph }));
        } else {
          ev = new w.MouseEvent(m.type, mouse);
        }
      }
      // The lab sees the presenter's clock, shifted once per press: a trackball throw takes its speed from the
      // times of the last moves, and those arrive here with a jitter that made the die land elsewhere.
      if (m.seed !== undefined || w.__deckOff === undefined) w.__deckOff = w.performance.now() - m.ts;
      const at = m.ts + w.__deckOff;
      let shifted = false;
      try { w.performance.now = function () { return at; }; shifted = true; } catch (e) { }
      try { t.dispatchEvent(ev); } catch (e) { }
      if (shifted) delete w.performance.now;
    }
    // beamer: the presenter loaded the labs of slide n afresh (it does on every arrival), so its own copies start over
    // too - only presses travel, not a lab's state, and a lab that had run before took them from another place on
    // (Doc, 02.11.2026: on the laptop all went with his clicks, on the beamer the Wortvorhersage ran on to the end)
    function fresh(n) {
      const slide = slides[n];
      if (!slide) return;
      slide.querySelectorAll('iframe').forEach(function (f) {
        try {
          if (f.contentWindow.location.href === 'about:blank') return;   // still on its way: it comes fresh anyway
          f.contentWindow.location.reload();
        } catch (e) { }                               // a frame from elsewhere is not mirrored: left alone
      });
    }
    return { watch: watch, replay: replay, fresh: fresh };
  })();
  window.DeckLabMirror = mirror;                      // the tablet replays with it (deck-ink.js)
  // The deck window watches its own labs as well: only input that really comes from a hand counts (isTrusted),
  // so the beamer's copy, which only replays, never sends anything on. Without a linked tablet nothing leaves.
  if (!PRESENTER) {
    slides.forEach(function (s, i) {
      s.querySelectorAll('iframe').forEach(function (f, k) {
        if (!f.closest('.labframe')) return;
        const hook = function () {
          // not the frame's first empty page: Chrome may keep that window for the lab, and the mark would stick
          try { if (!f.contentWindow || f.contentWindow.location.href === 'about:blank') return; } catch (e) { return; }
          mirror.watch(f, i, k, function () { }, true);
        };
        f.addEventListener('load', hook);
        hook();                                       // loaded already (a lab from the cache)
      });
    });
  }

  // Laser pointer (Doc, 16.09.2026: "wenn ich die Maus auf presenter bewege, könnte da ein Laser im Show sein?",
  // then "lass mal immer kommen" and "l schalten ihn!"). The mouse over the presenter's current slide shows as a
  // red dot at the same place on the beamer, over labs and dice too, and in the presenter view itself.
  // On at the start; l in either window switches it and the other follows - the dot stays where it was put
  // (a window that was opened before today still understands the old laser-toggle).
  const laser = (function () {
    // It stays where he left it until L puts it out (Doc, 23.09.2026: "lass ihn an bis l" - until that day it faded
    // after two seconds without a move, and leaving the slide took it away too).
    const SIZE = 19;                                 // edge of the square pattern in slide pixels
    let on = true, dot = null;                       // beamer
    // The dot as a laser through a crossed grating - a subtle grid of points around the beam (Doc, 16.09.2026:
    // "in der Mitte zu weiß", then "eher so wie ein grid. Wenn man Doppelspalt in 2D macht ... so punkte aber
    // sehr subtil"). Far field of a 2D grating in a beam: one beam spot per order (m, n), weighted by the single
    // slit, I = sinc²(π m a/d) · sinc²(π n a/d), with a/d = 1/8 (so the 8th orders are missing). The side orders
    // are dimmed by SIDE to stay subtle, and the light is exposed like a photo, α = 1 − e^(−E·I): the centre
    // saturates into the dot, the faint orders stay small points. Doc's photo of a real grid laser (16.09.2026,
    // "in this dir"): crisp points, the centre with a GLOW. Then "viel zu groß und Kreis": half the size, and no
    // haze with a round edge - the sinc² envelope alone lets the grid fade out, square as in the photo.
    // "Viel enger und heller" showed nothing on Doc's screens; back to that look, 50 % smaller, and full red
    // ("last 4 today 50% kleiner", "und volles rot"). Then "doppelt so dicht": the grating period doubled - half
    // the pitch, a/d halved so the envelope keeps its width, twice the orders - out to the 7th, the 8th is missing.
    function grating() {
      const N = 240, K = 7, PITCH = 1.125, SIGMA = 0.3, AD = 0.125, SIDE = 0.2, E = 5; // lengths in slide pixels
      const GLOW = [0.3, 0.75];                      // [intensity, radius] around the centre
      const px2 = N / SIZE;                          // canvas pixels per slide pixel
      const sinc2 = function (m) { const u = Math.PI * m * AD; return m ? Math.pow(Math.sin(u) / u, 2) : 1; };
      const spots = [];
      for (let m = -K; m <= K; m++) for (let n = -K; n <= K; n++) {
        spots.push([N / 2 + m * PITCH * px2, N / 2 + n * PITCH * px2, (m || n ? SIDE : 1) * sinc2(m) * sinc2(n)]);
      }
      const s2 = 2 * Math.pow(SIGMA * px2, 2);
      const c = document.createElement('canvas');
      c.width = c.height = N;
      const g = c.getContext('2d'), img = g.createImageData(N, N), px = img.data;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const r2 = Math.pow(x + 0.5 - N / 2, 2) + Math.pow(y + 0.5 - N / 2, 2);
        let I = GLOW[0] * Math.exp(-r2 / (2 * Math.pow(GLOW[1] * px2, 2)));
        for (let k = 0; k < spots.length; k++) {
          const dx = x + 0.5 - spots[k][0], dy = y + 0.5 - spots[k][1];
          I += spots[k][2] * Math.exp(-(dx * dx + dy * dy) / s2);
        }
        const v = 1 - Math.exp(-E * I), o = 4 * (y * N + x);
        px[o] = 255; px[o + 1] = 0; px[o + 2] = 0; px[o + 3] = 255 * v;
      }
      g.putImageData(img, 0, 0);
      return 'url(' + c.toDataURL() + ')';
    }
    let want = null, sent = null, raf = 0, at = null;   // presenter; at = the dot's last place in this window
    // presenter: a mouse position in this window - on the current slide it goes out as a fraction of the slide
    function move(x, y) {
      const f = document.querySelector('#pres .p-cur .p-frame');
      const r = f && f.getBoundingClientRect();
      if (!r || !r.width) return;
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) return;   // off the slide: it stays where it is
      want = { x: (x - r.left) / r.width, y: (y - r.top) / r.height };
      if (!raf) raf = requestAnimationFrame(flush);   // one message per frame at most
    }
    function flush() {
      raf = 0;
      if (!want && !sent) return;                    // off, and the beamer knows
      sent = want;
      const m = want ? { t: 'laser', x: +want.x.toFixed(4), y: +want.y.toFixed(4) } : { t: 'laser' };
      send(m);
      show(m);                                       // and it stands on his own preview too
    }
    // Beamer AND presenter view: a position shows the dot, a message without one puts it out. Doc needs to see
    // where he is pointing while he talks, on his own screen too (Doc, 23.09.2026: "ich muss im PräsiAnsicht den
    // Laser sehen (parallel)") - there it rides on the preview of the current slide.
    function stage() {
      if (!PRESENTER) return deck.getBoundingClientRect();
      const f = document.querySelector('#pres .p-cur .p-frame');
      return f && f.getBoundingClientRect();
    }
    // The mouse only disappears while a dot really stands in its place - after loading there is none yet, and an
    // invisible pointer over nothing is what Doc saw (23.09.2026: "beim einschalten ... check mal genau").
    function cursor() {
      document.documentElement.classList.toggle('laser-on', !!(on && dot && dot.classList.contains('on')));
    }
    function show(m) {
      if (m.x !== undefined) at = { x: m.x, y: m.y };   // follow the hand even while the dot is out, so L lights it where he points now
      if (!on || m.x === undefined) { if (dot) dot.classList.remove('on'); cursor(); return; }
      if (!place(m)) return;                         // the preview is not built yet
      cursor();
    }
    // the dot at a fraction of the stage - the slide on the beamer, the preview in the presenter view
    function place(m) {
      const r = stage();
      if (!r || !r.width) return false;
      if (!dot) {
        dot = document.createElement('div');
        dot.id = 'laser'; dot.setAttribute('aria-hidden', 'true');
        dot.style.backgroundImage = grating();
        document.body.appendChild(dot);
      }
      dot.style.setProperty('--lz', (SIZE * r.width / 960).toFixed(1) + 'px');
      dot.style.transform = 'translate(' + (r.left + m.x * r.width).toFixed(1) + 'px,'
                                         + (r.top + m.y * r.height).toFixed(1) + 'px)';
      dot.classList.add('on');
      return true;
    }
    // Laser by hand (Doc, 28.09.2026: "mach mir da ein kleines Laser icon wenn an roter strahl"): the button right of
    // the H - or L in a window without a presenter view - makes the mouse itself the red dot on the slide, for one
    // screen at the board. Off at the start; over the buttons, Solita or the pen the arrow comes back.
    let hand = false, handBtn = null;
    function handAt(x, y, away) {
      if (!hand) return;
      const r = deck.getBoundingClientRect();
      if (away || !r.width || x < r.left || x > r.right || y < r.top || y > r.bottom) { handOff(); return; }
      place({ x: (x - r.left) / r.width, y: (y - r.top) / r.height });
      document.documentElement.classList.add('laser-hand');   // the dot stands there: the mouse shows nothing
    }
    function handOff() {
      if (dot) dot.classList.remove('on');
      document.documentElement.classList.remove('laser-hand');
    }
    // a lab's moves never reach this document - listen inside it, as the presenter does (a reloaded lab is a new window)
    function hookLabs() {
      deck.querySelectorAll('iframe').forEach(function (f) {
        if (!f.__laserLoad) { f.__laserLoad = true; f.addEventListener('load', hookLabs); }
        let w;
        try { w = f.contentWindow; if (!w || !w.document || w.__laserHand) return; } catch (e) { return; }   // another origin
        w.__laserHand = true;
        w.addEventListener('pointermove', function (e) {
          const r = f.getBoundingClientRect(), k = r.width / (f.offsetWidth || 1);
          handAt(r.left + (f.clientLeft + e.clientX) * k, r.top + (f.clientTop + e.clientY) * k, false);
        }, true);
      });
    }
    function handToggle() {
      hand = !hand;
      if (handBtn) handBtn.setAttribute('aria-pressed', String(hand));
      // a finger or pen on the board drags the dot - without this the browser takes the drag for panning and
      // cancels the pointer after a few pixels (deck.css: touch-action)
      document.documentElement.classList.toggle('laser-armed', hand);
      if (hand) hookLabs(); else handOff();
      toast(hand ? 'Laser an (l)' : 'Laser aus (l)');
    }
    const helpBtn = document.getElementById('nav-help');
    if (!PRESENTER && helpBtn) {
      handBtn = document.createElement('button');
      handBtn.id = 'nav-laser'; handBtn.type = 'button'; handBtn.title = 'Laserpointer (L)';
      handBtn.setAttribute('aria-label', 'Laserpointer'); handBtn.setAttribute('aria-pressed', 'false');
      // a pointer held aslant, its beam goes red while it is on (deck.css)
      handBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round"'
        + ' stroke-linejoin="round" aria-hidden="true"><path d="M2.6 18.6l8.5-8.5 2.8 2.8-8.5 8.5z"/>'
        + '<path d="M6.3 16.3l1.4 1.4"/><g class="beam"><path d="M14.6 9.4L20 4"/>'
        + '<circle cx="20.6" cy="3.4" r="1.3" fill="currentColor" stroke="none"/></g></svg>';
      handBtn.addEventListener('click', function (e) { e.stopPropagation(); handToggle(); });
      helpBtn.after(handBtn);
    }
    if (!PRESENTER) {
      // pointerdown too: a finger or pen puts the dot where it lands, not only once it moves (Doc, 29.09.2026:
      // "auf dem HP bewegt sich der Laser nicht mit dem stift/Finger?")
      function handEv(e) { handAt(e.clientX, e.clientY, !(e.target && e.target.closest && e.target.closest('#deck'))); }
      addEventListener('pointerdown', handEv, true);
      addEventListener('pointermove', handEv, true);
      // pointing with a finger or pen is a drag - lifting it must not turn the page
      let down = null, dragged = false;
      addEventListener('pointerdown', function (e) {
        down = hand && e.pointerType !== 'mouse' ? { x: e.clientX, y: e.clientY } : null;
        dragged = false;
      }, true);
      addEventListener('pointermove', function (e) {
        if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 12) dragged = true;
      }, true);
      addEventListener('click', function (e) {
        if (dragged) { dragged = false; e.stopImmediatePropagation(); e.preventDefault(); }
      }, true);
      document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) handOff(); });   // out of the window
      painted.push(function () { if (hand) hookLabs(); });
    }
    // L puts the dot back where it stood, at once - waiting for the next mouse move looked broken (Doc, 23.09.2026:
    // "l bringt nicht den Punkt sofort! Man muss erst bewegen!")
    function light() {
      // Switched on it must be SEEN, even if the mouse has never been over the slide yet - then it starts in the
      // middle (Doc, 23.09.2026: "L -> laser an aber kein laser zu sehen")
      if (on) show(at || { x: 0.5, y: 0.5 }); else show({});
    }
    function toggle() {
      on = !on;
      light();
      if (window.DeckNote) DeckNote(on ? 'Laser an (l)' : 'Laser aus (l)');   // said in the window he pressed it in
      send({ t: 'laser-on', on: on });
    }
    function mirrorOn(v) { on = !!v; light(); }      // the other window switched it
    if (PRESENTER) {
      addEventListener('pointermove', function (e) { move(e.clientX, e.clientY); });
    }
    addEventListener('keydown', function (e) {
      if ((e.key !== 'l' && e.key !== 'L') || e.metaKey || e.ctrlKey || e.altKey) return;
      // L works on both screens, whichever window has the focus, linked or not (Doc, 23.09.2026: "lass l auf
      // beiden screens zu") - whoever presses it sets the state and the other window mirrors it (laser-on).
      // Without a presenter view there is nobody to point from: L is the button right of the H.
      if (!PRESENTER && !linked) { handToggle(); return; }
      toggle();
    });
    cursor();                                        // no dot yet: the arrow stays
    window.DeckLaser = function () { return { on: on, want: want, sent: sent, raf: raf, dot: !!dot }; };   // debug
    return { move: move, show: show, toggle: toggle, mirrorOn: mirrorOn,
             state: function () { return { on: on, at: at }; } };   // for a beamer that was frozen (thaw)
  })();

  window.DeckNote = toast;                            // the deck's one message box, also for the screen badge
  function toast(t, ms, cls) {                        // ms and cls: the screen probe stays longer, in Arial
    let b = document.getElementById('linkmsg');
    if (!b) {
      b = document.createElement('div'); b.id = 'linkmsg'; b.setAttribute('role', 'status');
      b.addEventListener('click', function () { b.hidden = true; });   // a tap closes it
      document.body.appendChild(b);
    }
    b.textContent = t; b.className = cls || ''; b.hidden = false;
    clearTimeout(tt); tt = setTimeout(function () { b.hidden = true; }, ms || 4500);
  }
  function openPresenter(scr) {
    // the page's own parameters stay: the board (decks/tafel.html?id=... or ?aufgaben) lost them and its presenter said
    // "Keine Tafel angegeben." (Doc, 30.09.2026: "???")
    const base = location.href.split('#')[0];
    const url = base + (base.indexOf('?') >= 0 ? '&' : '?') + 'presenter';
    const where = scr ? ',left=' + scr.availLeft + ',top=' + scr.availTop
                        + ',width=' + scr.availWidth + ',height=' + scr.availHeight
                      : ',width=1280,height=800';
    const w = window.open(url, 'deck-presenter', 'popup' + where);
    if (!w) { toast('Referentenansicht blockiert – bitte Pop-ups für diese Seite erlauben'); return; }
    peer = w; linked = true; mine = true;
  }
  // One click, two windows: Chrome lets a page that may place windows ("Fenster verwalten", asked once)
  // go fullscreen on one screen and open a popup on another from the same click - fullscreen first.
  async function present() {
    // the board's picture first (deck-spiegel.js): asked in the show, Chrome's question would take the beamer's
    // fullscreen. It uses up the click, so the card takes the fresh one, as after "Fenster verwalten" (Doc, 03.11.2026:
    // "ich habe nur Angst, dass ich vergesse T zu drücken")
    if (window.DeckSpiegel && DeckSpiegel.wanted()) { await DeckSpiegel.ask(); offer(true); return; }
    const el = document.documentElement;
    let sd = null;
    try { sd = await window.getScreenDetails(); } catch (e) { }   // refused: plain fullscreen as before
    const screens = sd ? sd.screens : [];
    const lap = screens.filter(function (s) { return s.isInternal; })[0] || (sd && sd.currentScreen);
    const beamer = screens.filter(function (s) { return s !== lap; })[0];
    try { await el.requestFullscreen(beamer ? { screen: beamer } : undefined); }
    catch (e) { offer(!!beamer); return; }
    if (beamer) { showing = true; showAt = Date.now(); openPresenter(lap); }
  }
  // Chrome's question "Fenster verwalten" uses up the click that asked it (measured 16.09.2026 on Doc's two
  // screens: after "Allow" no fullscreen, no popup). The answer is remembered per site, so this happens
  // once - and then a big button in the middle takes the fresh click that starting needs.
  function offer(two) {
    let card = document.getElementById('linkgo');
    if (!card) {
      card = document.createElement('div');
      card.id = 'linkgo';
      card.setAttribute('role', 'dialog');
      card.setAttribute('aria-label', 'Präsentation starten');
      card.innerHTML = '<div class="lg-box"><div class="lg-title">Präsentieren</div>'
        + '<p></p>'
        + '<button type="button" class="lg-go">Präsentation starten</button>'
        + '<button type="button" class="lg-no">Abbrechen</button></div>';
      document.body.appendChild(card);
      card.addEventListener('keydown', function (e) {  // Enter and Esc belong to the card, not to the deck
        e.stopPropagation();
        if (e.key === 'Escape') card.hidden = true;
      });
      card.addEventListener('click', function (e) {
        e.stopPropagation();
        if (e.target.closest('.lg-go')) { card.hidden = true; present(); }
        else if (e.target.closest('.lg-no') || e.target === card) card.hidden = true;
      });
    }
    card.querySelector('p').textContent = two ? 'Beamer und Laptop sind bereit.' : 'Das Vollbild ist bereit.';
    card.hidden = false;
    card.querySelector('.lg-go').focus();
  }
  addEventListener('keydown', function (e) {
    if (PRESENTER || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'r' || e.key === 'R') openPresenter(null);
  });

  const view = PRESENTER ? presenterView() : null;
  painted.push(function () {
    if (view) view.render();
    if (applying || !linked || (si === sentSi && step === sentStep)) return;
    if (frozen && !PRESENTER) return;                // a frozen beamer pulls nobody along
    sentSi = si; sentStep = step;
    send({ t: 'go', si: si, step: step });
  });
  send({ t: PRESENTER ? 'hello' : 'here' });
  addEventListener('pagehide', function () { if (PRESENTER) send({ t: 'bye' }); });
  // Esc ends the show from either window (Doc, 16.09.2026: "ESC beendet Show" - "einfach nur auch schließen"):
  // on the beamer the browser leaves fullscreen itself and the presenter window closes; in the presenter
  // window the beamer leaves fullscreen and the presenter window closes.
  // In fullscreen the browser keeps Esc for itself, so leaving fullscreen IS the Esc. A drop right at the
  // start (a browser leaving fullscreen as the popup opens) is not Doc's Esc and ends nothing.
  document.addEventListener('fullscreenchange', function () {
    if (PRESENTER) {
      if (fsOn()) { presFull = true; return; }
      if (!presFull) return;
      presFull = false;
      // Chrome drops fullscreen for its question what the mirror (t) shall show - not Doc's Esc: the show goes on and
      // the next key or tap goes fullscreen again (Doc, 03.11.2026: "T schließt das Fenster")
      if (window.DeckSpiegel && DeckSpiegel.dropped()) { document.dispatchEvent(new Event('deck-refull')); return; }
      endShow();
      return;
    }
    if (fsOn() || !showing) return;
    // Chrome drops the beamer's fullscreen for its question what the mirror (t in the presenter view) shall show -
    // not Doc's Esc: the show goes on, the presenter's next key gives the fullscreen back (deck-spiegel.js)
    if (window.DeckSpiegel && DeckSpiegel.dropped()) return;
    if (Date.now() - showAt < 1500) return;
    showing = false;
    freezeSet(false);
    send({ t: 'end' });
    linked = false; mine = false; peer = null;
  });
  function endShow() {                               // presenter: Esc, leaving fullscreen or the end button in the bar
    send({ t: 'end' });
    setTimeout(function () { window.close(); }, 80);   // let the message leave first
  }
  if (PRESENTER) addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || e.metaKey || e.ctrlKey || e.altKey) return;
    const j = document.getElementById('jump');
    if (j && !j.hidden) return;                      // Esc first drops a typed slide number
    // her answers open (or her line has the cursor): Esc closes them, the show goes on (Doc, 09.11.2026)
    if (window.DeckAsk && DeckAsk.escKey && DeckAsk.escKey()) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    // the class's overview on the beamer (Cmd+O): Esc closes it, the show goes on
    if (audOn) { e.preventDefault(); e.stopImmediatePropagation(); audToggle(); return; }
    endShow();
  }, true);   // capture: before the slide-number handler clears its box; an open overview still gets Esc first

  /* A mini firework when the class cheers (Doc, 11.11.2026: "wenn das gedrückt wird ... bei mir in der Präsentation,
     also wenn ich gerade am Präsentieren bin, ein kleines Feuerwerk ... so ein Mini-Feuerwerk"). The phone's
     "EUPHORIE" is a row of buzzer_tempo (Buzzer.jubel, js/buzzer.js); the presenter view hears it (presBuzzer), bursts
     over the top right of its current slide and tells the beamer window, which bursts in its own top right corner.
     Three small round bursts in Doc's colours, about 1.5 s; cheers within 2 s of a firework join it. canvas-confetti
     (MIT, one fixed version) draws it on a canvas of its own over everything, pointer-events none - it is loaded on
     the first cheer only, and offline there is simply no firework. Never while editing; without a presenter view
     nothing happens, since only the presenter listens. */
  const FEUER_JS = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js';
  const FEUER_FARBEN = ['#F5C242', '#D4960F', '#B02418', '#799E31', '#00D2FF'];   // no white: the slides are light
  let feuerLib = null, feuerBis = 0;
  function feuerLaden() {
    if (!feuerLib) feuerLib = window.confetti ? Promise.resolve(window.confetti) : new Promise(function (ok, no) {
      const s = document.createElement('script');
      s.src = FEUER_JS; s.async = true;
      s.onload = function () { if (window.confetti) ok(window.confetti); else no(); };
      s.onerror = function () { feuerLib = null; no(); };          // the next cheer tries again
      document.head.appendChild(s);
    });
    return feuerLib;
  }
  /* x0, y0, x1, y1: the area the bursts go into, 0..1 of the window (the upper part of the slide).
     Doc, 11.11.2026 at the board: "der Effekt müsste noch ein bisschen doller sein. Man sieht es ganz wenig nur ...
     nicht so richtig, dass es Feuerwerk ist" - so six big bursts spread over the upper half of the slide, about 2.5 s,
     each one colour with gold stars inside, like rockets bursting in the sky (was three small mixed ones in a corner).
     The burst size follows the width of the area, so beamer and presenter frame look alike. */
  function feuerwerk(x0, y0, x1, y1) {
    if (EDITING()) return;
    const jetzt = Date.now();
    if (jetzt < feuerBis) return;                                   // one firework for a handful of cheers
    feuerBis = jetzt + 3000;
    feuerLaden().then(function (confetti) {
      const w = x1 - x0, h = y1 - y0;
      const v = Math.min(42, Math.max(14, w * innerWidth * 0.017));   // start speed: radius about 0.2 of the area
      const s = Math.min(1.8, Math.max(0.9, w * innerWidth / 1100));  // particle size
      for (let i = 0; i < 6; i++) {
        const farbe = FEUER_FARBEN[i % FEUER_FARBEN.length];
        const o = { x: x0 + w * ((i * 0.618 + 0.12) % 1), y: y0 + h * Math.random() };   // golden ratio: spread out
        setTimeout(function () {
          confetti({ particleCount: 90, spread: 360, startVelocity: v, ticks: 120, gravity: 0.75, decay: 0.92,
            scalar: s, shapes: ['circle'], colors: [farbe], zIndex: 70000, origin: o });
          confetti({ particleCount: 24, spread: 360, startVelocity: v * 0.7, ticks: 140, gravity: 0.6, decay: 0.92,
            scalar: s * 0.9, shapes: ['star'], colors: ['#F5C242', '#D4960F'], zIndex: 70000, origin: o });
        }, i * 380 + Math.random() * 120);
      }
    }, function () { /* offline: no firework */ });
  }
  // the presenter: over the upper half of its current slide, and the beamer gets told
  function feuerHier() {
    const f = document.querySelector('#pres .p-frame');
    const r = f && f.getBoundingClientRect();
    if (r && r.width) feuerwerk((r.left + r.width * 0.12) / innerWidth, (r.top + r.height * 0.12) / innerHeight,
                                (r.right - r.width * 0.12) / innerWidth, (r.top + r.height * 0.5) / innerHeight);
    else feuerwerk(0.15, 0.12, 0.85, 0.5);
    send({ t: 'jubel' });
  }

  /* The buzzer in the presenter's bar (Doc, 10.11.2026: "das Feedback vom Buzzer gerne in der Präsentation im
     Präsentationsview" - the phone beside him gets too few looks while he presents). Between the running time and
     the clock: the open "nicht verstanden" (a click: seen, back to 0) and "zu langsam" / "zu schnell" of the last two
     minutes, in the colours of the teacher's side (js/buzzer.js, which does the listening). The code is the phone's -
     rueckmeldung.html keeps it in ITS storage - so the tables name it: the code a class is tapping (Buzzer.klassenCode),
     asked until one turns up; counted from the moment the presenter opens. A click on the quiet label types another. */
  function presBuzzer(el) {
    if (!el) return;
    const APPLE = 'https://cdn.jsdelivr.net/gh/iamcal/emoji-data@master/img-apple-160/';
    const own = [].find.call(document.scripts, function (s) { return /\/deck\.js(\?|$)/.test(s.src); });
    const base = own ? own.src : location.href;
    function lade(src) {
      return new Promise(function (ok, no) {
        const s = document.createElement('script');
        s.src = new URL(src, base).href; s.onload = ok; s.onerror = no;
        document.head.appendChild(s);
      });
    }
    const pill = function (art, cls, img, wort, title) {
      return '<' + cls + ' class="pb ' + art + '" hidden title="' + title + '"' + (cls === 'button' ? ' type="button"' : '') + '>'
        + '<img alt="" draggable="false" src="' + APPLE + img + '.png"><span>' + wort + '</span><b></b></' + cls + '>';
    };
    el.innerHTML = '<button type="button" class="pb-ruhe" title="Buzzer-Code der Klasse – Klick: anderen Code eingeben"></button>'
      + pill('frage', 'button', '1f914', 'NICHT VERSTANDEN', 'Nicht verstanden, noch offen – Klick: gesehen')
      + pill('langsam', 'span', '1f40c', 'ZU LANGSAM', 'Zu langsam (letzte 2 Minuten)')
      + pill('schnell', 'span', '1f3c3', 'ZU SCHNELL', 'Zu schnell (letzte 2 Minuten)')
      // how often the phones pressed "Feuerwerk" since this presenter view opened - every press, also those that join a
      // firework already in the air (Doc, 13.11.2026: "einen Zähler ..., wie viel Mal Feuerwerk gedrückt wurde")
      + pill('feuer', 'span', '1f386', 'FEUERWERK', 'So oft wurde in dieser Präsentation Feuerwerk gedrückt');
    const ruhe = el.querySelector('.pb-ruhe');
    const pills = { frage: el.querySelector('.frage'), langsam: el.querySelector('.langsam'), schnell: el.querySelector('.schnell'),
      feuer: el.querySelector('.feuer') };
    const stand = { frage: 0, langsam: 0, schnell: 0, feuer: 0 };
    let code = null;
    function setze(art, n) {
      const p = pills[art], vorher = stand[art];
      n = n > 0 ? n : 0;
      stand[art] = n;
      p.hidden = !n;
      p.querySelector('b').textContent = n > 99 ? '99+' : String(n);
      if (n > vorher && p.animate) p.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }],
        { duration: 600, iterations: 2, easing: 'ease-out' });
      ruhe.hidden = stand.frage + stand.langsam + stand.schnell + stand.feuer > 0;
    }
    function nimm(c, ab) {
      code = Buzzer.nimmCode(c, ab);
      if (!code) return;
      ruhe.textContent = 'FEEDBACK ' + code;
      el.hidden = false;
      Buzzer.start(function (n) { setze('frage', n); });
      Buzzer.tempo(function (s) { setze('langsam', s.langsam); setze('schnell', s.schnell); });
      // the phones' Feuerwerk key: a mini firework (buzzer.js from 11.11.2026), and one more on the counter
      if (Buzzer.jubel) Buzzer.jubel(function () { setze('feuer', stand.feuer + 1); feuerHier(); });
    }
    pills.frage.onclick = function () { Buzzer.gesehen(); };
    ruhe.onclick = function () {
      const c = (prompt('Buzzer-Code der Klasse (4 Ziffern):', code || '') || '').replace(/\D/g, '');
      if (/^\d{4}$/.test(c) && c !== code) nimm(c, 0);
    };
    let tries = 0;
    async function suche() {
      if (code) return;
      let z = null;
      try { z = await Buzzer.klassenCode(); } catch (e) { /* offline for a moment */ }
      if (code) return;                              // typed in meanwhile
      // the deck shows its own QR (.buzzer-qr): the class taps this computer's code - the bar takes that one, not the
      // busiest of the school (Doc, 11.11.2026), counted from the moment the presenter opens
      if (document.querySelector('.slide .buzzer-qr')) return nimm(Buzzer.code(), z ? z.maxId : 0);
      if (z) nimm(z.code, z.maxId);
      else if (++tries < 360) setTimeout(suche, 20000);   // nothing tapped today yet: ask again (two hours)
    }
    (window.ladeSkript ? Promise.resolve() : lade('../js/lade-skript.js'))
      .then(function () { return window.Buzzer ? null : lade('../js/buzzer.js'); })
      .then(suche, function () { /* no buzzer here (offline file copy): the bar stays as it was */ });
  }

  /* The buzzer without a presenter view (Doc, 13.11.2026: at the Mac without a second screen the deck showed nothing of
     the class's taps - no firework, nowhere what was pressed; "Die Idee zum Buzzer ist gut, machen."). The deck window
     listens itself when it shows the buzzer's QR (.buzzer-qr: the class taps this computer's code, as in presBuzzer) and
     runs on Doc's own machine (localhost, or signed in to the SVP) - never on a student's screen. A cheer bursts the
     firework over the slide; a small pill beside the buttons bottom left says what came, with its count since the deck
     opened: "nicht verstanden" (still open, a click: seen), "zu langsam" / "zu schnell" (last 2 minutes), "Feuerwerk"
     (every press). Each pill goes again 6 s after its last rise and never covers the slide's body. While a presenter view
     is linked this stays quiet: that one shows it all and sends the firework here, so nothing comes twice. Nothing is
     written to the buzzer's storage (a reload of this window must not reset the presenter's count). */
  function soloBuzzer() {
    if (PRESENTER || !document.querySelector('.slide .buzzer-qr')) return;
    let s = null;
    try { s = JSON.parse(localStorage.getItem('svp-session')); } catch (e) { }
    if (!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !(s && s.refresh_token)) return;
    const APPLE = 'https://cdn.jsdelivr.net/gh/iamcal/emoji-data@master/img-apple-160/';
    const ART = {
      frage: ['button', '1f914', 'NICHT VERSTANDEN', 'Nicht verstanden, noch offen – Klick: gesehen'],
      langsam: ['span', '1f40c', 'ZU LANGSAM', 'Zu langsam (letzte 2 Minuten)'],
      schnell: ['span', '1f3c3', 'ZU SCHNELL', 'Zu schnell (letzte 2 Minuten)'],
      feuer: ['span', '1f386', 'FEUERWERK', 'So oft wurde Feuerwerk gedrückt, seit das Deck offen ist']
    };
    const box = document.createElement('div');
    box.id = 'buzz-solo'; box.className = 'p-buzz'; box.setAttribute('role', 'status');
    box.innerHTML = Object.keys(ART).map(function (art) {
      const a = ART[art];
      return '<' + a[0] + ' class="pb ' + art + '" hidden title="' + a[3] + '"' + (a[0] === 'button' ? ' type="button"' : '') + '>'
        + '<img alt="" draggable="false" src="' + APPLE + a[1] + '.png"><span>' + a[2] + '</span><b></b></' + a[0] + '>';
    }).join('');
    document.body.appendChild(box);
    const stand = { frage: 0, langsam: 0, schnell: 0, feuer: 0 }, uhr = {};
    let frageBasis = null, tempoErst = true;
    // a presenter view of this deck is up (a closed popup this window opened does not count)
    const presenterDa = function () { return linked && !(mine && (!peer || peer.closed)); };
    function zeige(art, n) {
      n = n > 0 ? n : 0;
      const vorher = stand[art], p = box.querySelector('.' + art);
      stand[art] = n;
      p.querySelector('b').textContent = n > 99 ? '99+' : String(n);
      if (!n) { clearTimeout(uhr[art]); p.classList.remove('an'); p.hidden = true; return; }
      if (n <= vorher || presenterDa() || EDITING()) return;          // only a rise shows
      const nav = document.getElementById('nav'), r = nav && nav.getBoundingClientRect();
      box.style.left = (r && r.width ? Math.round(r.right + 10) : 10) + 'px';
      p.hidden = false;
      requestAnimationFrame(function () { p.classList.add('an'); });
      if (p.animate) p.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }],
        { duration: 600, iterations: 2, easing: 'ease-out' });
      clearTimeout(uhr[art]);
      uhr[art] = setTimeout(function () {
        p.classList.remove('an');
        uhr[art] = setTimeout(function () { p.hidden = true; }, 800);  // after the fade (deck.css #buzz-solo .pb)
      }, 6000);
    }
    box.querySelector('.frage').addEventListener('click', function (e) {
      e.stopPropagation();                                             // not a click on the slide (next step)
      if (window.Buzzer) Buzzer.gesehen();
    });
    const own = [].find.call(document.scripts, function (x) { return /\/deck\.js(\?|$)/.test(x.src); });
    const base = own ? own.src : location.href;
    function lade(src) {
      return new Promise(function (ok, no) {
        const x = document.createElement('script');
        x.src = new URL(src, base).href; x.onload = ok; x.onerror = no;
        document.head.appendChild(x);
      });
    }
    (window.ladeSkript ? Promise.resolve() : lade('../js/lade-skript.js'))
      .then(function () { return window.Buzzer ? null : lade('../js/buzzer.js'); })
      .then(function () {
        // "nicht verstanden": what was open when the deck opened is the base, a "seen" (lower count) moves it down
        Buzzer.start(function (n) {
          if (frageBasis === null || n < frageBasis) frageBasis = n;
          zeige('frage', n - frageBasis);
        });
        // the first tempo count is what came before the deck opened: taken, not shown
        Buzzer.tempo(function (t) {
          if (tempoErst) { tempoErst = false; stand.langsam = t.langsam; stand.schnell = t.schnell; return; }
          zeige('langsam', t.langsam); zeige('schnell', t.schnell);
        });
        if (Buzzer.jubel) Buzzer.jubel(function () {
          if (presenterDa()) return;                                   // the presenter bursts it here itself
          zeige('feuer', stand.feuer + 1);
          feuerwerk(0.12, 0.12, 0.88, 0.5);
        });
      }, function () { /* no buzzer here (offline file copy): nothing to show */ });
  }

  function presenterView() {
    const svg = function (d) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" '
        + 'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
    };
    const PAUSE = '<path d="M9 5v14M15 5v14"/>', PLAY = '<path d="M7 5v14l12-7z"/>';
    const RESET = '<path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v5h-5"/>';
    const root = document.createElement('div');
    root.id = 'pres';
    root.innerHTML =
        '<div class="p-bar"><span class="p-timer" title="Laufzeit"></span>'
      + '<button type="button" class="p-pause"></button>'
      + '<button type="button" class="p-reset" title="Timer neu starten" aria-label="Timer neu starten">' + svg(RESET) + '</button>'
      + '<button type="button" class="p-ov" title="Übersicht aller Folien (o) – für das Publikum: ' + AUD_KEY + '" aria-label="Übersicht aller Folien"></button>'
      // Cmd+O: the overview stands on the beamer - this says so, a click closes it there (audToggle)
      + '<button type="button" class="p-aud" hidden title="Übersicht beim Publikum schließen (' + AUD_KEY + ' / Esc)">'
      + '<span class="p-aud-ico"></span><span class="p-aud-txt">Übersicht beim Publikum</span></button>'
      // B: the beamer is frozen - never forgotten, a click gives it free (freezeToggle)
      + '<button type="button" class="p-freeze" hidden title="Beamer eingefroren – Klick oder ' + FREEZE_KEY + ' gibt ihn frei">'
      + svg('<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9.5 3.5 2.5 2.5 2.5-2.5M9.5 20.5l2.5-2.5 2.5 2.5"/>')
      + '<span class="p-freeze-txt">Beamer eingefroren</span></button>'
      + '<span class="p-buzz" hidden></span>'       // the class's buzzer feedback (presBuzzer)
      + '<span class="p-clock" title="Uhrzeit"></span>'
      + '<button type="button" class="p-end-btn" title="Präsentation beenden (Esc)" aria-label="Präsentation beenden">'
      + svg('<path d="M18 6 6 18M6 6l12 12"/>') + '</button></div>'
      + '<div class="p-cur"><div class="p-fit"><div class="p-frame"></div></div>'
      + '<div class="p-nav"><button type="button" class="p-prev" title="Zurück" aria-label="Zurück">' + svg('<path d="m15 5-7 7 7 7"/>') + '</button>'
      + '<div class="p-pos"><span class="p-count"></span><div class="p-prog"><i></i></div></div>'
      + '<button type="button" class="p-next" title="Weiter" aria-label="Weiter">' + svg('<path d="m9 5 7 7-7 7"/>') + '</button></div>'
      + '<div class="p-ask"></div></div>'          // the room for the Frag-Solita line (#ask-line rides on it)
      + '<div class="p-side">'
      + '<div class="p-slot"><div class="p-fit"><div class="p-frame"></div></div><div class="p-cap"></div></div>'
      + '<div class="p-slot p-after"><div class="p-fit"><div class="p-frame"></div></div><div class="p-cap"></div></div>'
      + '</div>'
      + '<div class="p-strip" role="list" aria-label="Alle Folien"></div>';
    document.body.appendChild(root);
    document.title = 'Referent · ' + document.title;
    const q = function (s) { return root.querySelector(s); };
    const fits = [].slice.call(root.querySelectorAll('.p-fit'));
    const frames = fits.map(function (f) { return f.firstChild; });   // now, next click, the click after
    const AFTER = 0.8;                               // the click after: centred, a bit smaller (Doc)
    const cur = q('.p-cur'), side = q('.p-side'), nav = q('.p-nav'), askSlot = q('.p-ask');
    const caps = root.querySelectorAll('.p-cap');
    const strip = q('.p-strip'), count = q('.p-count'), prog = q('.p-prog i');
    const timerEl = q('.p-timer'), clockEl = q('.p-clock'), pauseBtn = q('.p-pause');
    let ready = document.readyState === 'complete', cells = [];
    let liveSi = -1, liveNode = null;                // the current slide, kept alive across its steps

    function scaleIn(box) {
      const s = box.firstChild;
      if (s && s.classList && s.classList.contains('slide')) s.style.transform = 'scale(' + box.clientWidth / 960 + ')';
    }
    function size(i, w) {
      w = Math.max(0, w);
      frames[i].style.width = w + 'px'; frames[i].style.height = w * 540 / 960 + 'px';
      scaleIn(frames[i]);
    }
    // the largest slides the places allow, stacked without holes: page turner right under the slide,
    // the two previews stacked beside it (upright screen: side by side under it)
    function fitAll() {
      const r = 540 / 960;
      const under = nav.offsetHeight + askSlot.offsetHeight + (parseFloat(getComputedStyle(askSlot).marginTop) || 0);
      size(0, Math.min(cur.clientWidth, (cur.clientHeight - under) / r));
      const lab = caps[0].offsetHeight + 6;           // a caption with its margin
      const gap = parseFloat(getComputedStyle(side).rowGap) || 0;
      const row = getComputedStyle(side).flexDirection === 'row';
      const slots = side.children;
      slots[0].style.marginTop = slots[1].style.marginTop = '';
      // side by side (Doc, 16.09.2026: "Vorschaubild top aligned mit links, das bottom down aligned"): the next
      // preview starts level with the current slide, the one after ends level with it; the first caption sits
      // between them, the second one on the line of the page turner
      const w1 = row
        ? Math.min((side.clientWidth - gap) / 2, (side.clientHeight - lab) / r)
        : Math.min(side.clientWidth, (frames[0].offsetHeight - lab - gap) / (r * (1 + AFTER)));
      size(1, w1); size(2, w1 * AFTER);
      if (!row) {
        const now = frames[0].getBoundingClientRect();
        slots[0].style.marginTop = now.top - frames[1].getBoundingClientRect().top + 'px';
        slots[1].style.marginTop = now.bottom - frames[2].getBoundingClientRect().bottom + 'px';
      }
      cells.forEach(function (c) { scaleIn(c.firstChild); });
      roomForDock();
      if (window.DeckAsk) DeckAsk.place();          // the question line under the page turner, the answers over the slide
    }
    function shot(i, st, live) {                     // slide i as it stands after st clicks
      const c = slides[i].cloneNode(true);
      c.querySelectorAll('.pop[id]').forEach(function (p) { p.dataset.popId = p.id; });
      c.querySelectorAll('[id]').forEach(function (e) { e.removeAttribute('id'); });
      c.querySelectorAll('.play-big, .play-big-label, .ani-ctl').forEach(function (e) { e.remove(); });   // copied buttons are dead
      if (live) {                                    // the current slide: real labs and dice, mirrored to the beamer
        c.classList.add('live');
        c.querySelectorAll('iframe').forEach(function (f, k) {
          f.addEventListener('load', function () { mirror.watch(f, i, k, goFull); });
        });
      } else standIns(c);                            // previews and strip: pictures, not live labs
      c.classList.add('on');
      stepMarks(c, st);
      return c;
    }
    function put(box, node) { if (node) box.replaceChildren(node); else box.replaceChildren(); scaleIn(box); }
    function theEnd() { const d = document.createElement('div'); d.className = 'p-end'; d.textContent = 'Ende'; return d; }
    function ahead(p) {
      if (!p) return null;
      if (p.step < groups(slides[p.si])) return { si: p.si, step: p.step + 1 };
      const j = seek(p.si + 1, 1);
      return j >= 0 ? { si: j, step: 0 } : null;
    }
    // Dock magnification on the strip (Doc, 16.09.2026: "Dock in Mac macht die icons größer über der die Maus
    // ist ... mach das mit den slides unten so"). The slides near the mouse grow upward and push their
    // neighbours aside, like the macOS Dock. Sizes and shifts come from the UNMAGNIFIED places, so nothing
    // wobbles under the mouse: scale s(u) = 1 + k cos²(πu/2R) within R of the mouse, and each slide moves by
    // k·F(u), F being the integral of that bump - the space the bigger slides between it and the mouse need.
    // The room to grow into is the free space above the strip, lent by a negative margin: the current slide
    // keeps its size.
    const DOCK_MAX = 2.6;                            // the slide under the mouse, at most (Doc: "krasser", then "'n Tick zuviel")
    let dockX = null, dockK = 0, dockRaf = 0;
    function roomForDock() {
      strip.style.marginTop = strip.style.paddingTop = '';
      const cellH = cells.length ? cells[0].offsetHeight : 0;
      if (!cellH) { dockK = 0; return; }
      let lowest = askSlot.getBoundingClientRect().bottom;
      [].forEach.call(caps, function (c) { lowest = Math.max(lowest, c.getBoundingClientRect().bottom); });
      const free = strip.getBoundingClientRect().top - lowest - 6;
      // the ring around a cell grows with it: 3px outline × 2.6 did not fit the 4px padding and the strip cut it
      // off at the top (Doc, 17.09.2026: "manchmal ist der grüne Rand oben abgeschnitten") - lend that room too
      const ring = parseFloat(getComputedStyle(cells[0]).outlineWidth) || 0;
      const head = Math.max(0, Math.min(free - ring * DOCK_MAX, (DOCK_MAX - 1) * cellH));
      dockK = head / cellH;
      const extra = Math.ceil(ring * dockK);
      strip.style.marginTop = -(head + extra) + 'px';
      strip.style.paddingTop = 4 + head + extra + 'px';
      magnify();
    }
    function magnify() {
      dockRaf = 0;
      if (dockX === null || dockK < 0.02) {
        cells.forEach(function (c) { c.style.transform = ''; c.style.zIndex = ''; });
        return;
      }
      const r = strip.getBoundingClientRect();
      const mx = dockX - r.left - strip.clientLeft + strip.scrollLeft;
      const R = 2.6 * cells[0].offsetWidth;
      cells.forEach(function (c) {
        const u = c.offsetLeft + c.offsetWidth / 2 - mx;
        const near = Math.abs(u) < R;
        const bump = near ? Math.pow(Math.cos(Math.PI * u / (2 * R)), 2) : 0;
        const F = near ? u / 2 + R / (2 * Math.PI) * Math.sin(Math.PI * u / R) : Math.sign(u) * R / 2;
        c.style.transform = 'translateX(' + (dockK * F).toFixed(1) + 'px) scale(' + (1 + dockK * bump).toFixed(3) + ')';
        c.style.zIndex = near ? String(1 + Math.round(bump * 100)) : '';
      });
    }
    function dockSoon() { if (!dockRaf) dockRaf = requestAnimationFrame(magnify); }
    strip.addEventListener('mousemove', function (e) { dockX = e.clientX; dockSoon(); });
    strip.addEventListener('mouseleave', function () { dockX = null; dockSoon(); });
    strip.addEventListener('scroll', dockSoon, { passive: true });
    // the strip, the previews and the counter leave out hidden slides - the presenter shows what the class sees
    const rank = i => slides.filter(function (s, k) { return k <= i && !skipped(k); }).length;
    function buildStrip() {
      cells = slides.map(function (s, i) {
        const cell = document.createElement('button');
        cell.type = 'button'; cell.className = 'p-cell'; cell.setAttribute('role', 'listitem');
        cell.dataset.i = i;
        cell.draggable = !!window.DeckEdit;          // only where the editor is loaded (Doc's machine)
        cell.classList.toggle('off', hiddenSlide(i));
        cell.title = 'Folie ' + rank(i); cell.setAttribute('aria-label', 'Folie ' + rank(i));
        const box = document.createElement('div');
        box.className = 'p-thumb';
        box.appendChild(shot(i, groups(s)));
        const num = document.createElement('span');
        num.className = 'p-num'; num.textContent = hiddenSlide(i) ? 'aus' : rank(i);
        cell.appendChild(box); cell.appendChild(num);
        cell.addEventListener('click', function () { si = i; step = 0; paint(); });
        strip.appendChild(cell);
        return cell;
      });
    }
    function stripMarks() {
      cells.forEach(function (c, i) {
        c.classList.toggle('off', hiddenSlide(i));
        const n = c.querySelector('.p-num');
        if (n) n.textContent = hiddenSlide(i) ? 'aus' : rank(i);
        c.title = c.getAttribute('aria-label') === null ? c.title : 'Folie ' + rank(i);
      });
    }
    window.DeckStrip = { refresh: function () { if (cells.length) { stripMarks(); render(); } } };
    function render() {
      if (!ready) return;
      if (!cells.length) buildStrip();
      const n1 = ahead({ si: si, step: step }), n2 = ahead(n1);
      if (si !== liveSi || !liveNode) {
        liveSi = si; liveNode = shot(si, step, true); put(frames[0], liveNode);
        aniAll(liveNode, si);                        // in the page: a drawn animation waits at its start, as on the beamer
        if (liveNode.querySelector('iframe')) send({ t: 'lab-fresh', si: si });   // its labs load anew: the beamer's too
      }
      else stepMarks(liveNode, step);
      put(frames[1], n1 ? shot(n1.si, n1.step) : theEnd());
      put(frames[2], n2 ? shot(n2.si, n2.step) : n1 ? theEnd() : null);
      caps[0].textContent = n1 ? 'Nächste Folie: ' + rank(n1.si) : '';
      caps[1].textContent = n2 ? 'Übernächste Folie: ' + rank(n2.si) : '';
      fitAll();
      const shown = slides.filter(function (s, i) { return !skipped(i); }).length;
      count.textContent = 'Folie ' + rank(si) + ' von ' + shown;
      prog.style.width = rank(si) / (shown || 1) * 100 + '%';
      cells.forEach(function (c, i) { c.classList.toggle('cur', i === si); });
      const c = cells[si];
      if (c) strip.scrollTo({ left: c.offsetLeft - (strip.clientWidth - c.offsetWidth) / 2, behavior: 'smooth' });
    }

    let t0 = Date.now(), acc = 0, running = true;
    const two = function (n) { return String(n).padStart(2, '0'); };
    // timer and clock in THE digits widget (Doc, 17.09.2026: "die Zahlen springen -> Zahlenwidget bitte verwenden"):
    // Orbitron's 1 is half as wide as its 0. Loaded here only, the decks' pages stay as they are; until it is
    // there the plain text stands in.
    ['../js/cyber-clock.css', '../js/cyber-clock.js'].forEach(function (src) {
      const css = /\.css$/.test(src), el = document.createElement(css ? 'link' : 'script');
      if (css) { el.rel = 'stylesheet'; el.href = src; } else { el.src = src; el.onload = tick; }
      document.head.appendChild(el);
    });
    function show(el, text) {
      const key = (window.CyberClock ? 'w' : 't') + text;   // once the widget is there, redraw even the same text
      if (el.dataset.shown === key) return;
      el.dataset.shown = key;
      if (window.CyberClock) CyberClock.digits(el, text); else el.textContent = text;
    }
    function tick() {
      const s = Math.floor((running ? acc + Date.now() - t0 : acc) / 1000);
      show(timerEl, (s >= 3600 ? Math.floor(s / 3600) + ':' : '') + two(Math.floor(s / 60) % 60) + ':' + two(s % 60));
      const d = new Date();
      show(clockEl, two(d.getHours()) + ':' + two(d.getMinutes()));
    }
    function showPause() {
      pauseBtn.innerHTML = svg(running ? PAUSE : PLAY);
      const t = running ? 'Timer anhalten' : 'Timer weiter';
      pauseBtn.title = t; pauseBtn.setAttribute('aria-label', t);
    }
    pauseBtn.onclick = function () {
      if (running) { acc += Date.now() - t0; running = false; } else { t0 = Date.now(); running = true; }
      showPause(); tick();
    };
    q('.p-reset').onclick = function () { acc = 0; t0 = Date.now(); tick(); };
    // Esc without a keyboard (Doc, 29.09.2026: "im Presentermode brauch ich noch einen ESC bzw. beenden button")
    q('.p-end-btn').onclick = endShow;
    // the overview over everything, here too (Doc, 17.09.2026: "auch im Presenter den Overview possible") - the
    // deck's own grid button sits in the hidden HUD, this one borrows its icon and its click
    const ovBtn = document.getElementById('ovbtn');
    if (ovBtn) { q('.p-ov').innerHTML = ovBtn.innerHTML; q('.p-ov').onclick = function () { ovBtn.click(); }; }
    else q('.p-ov').remove();
    if (ovBtn) q('.p-aud-ico').innerHTML = ovBtn.innerHTML;   // the same grid icon in the pill
    q('.p-aud').onclick = function () { audToggle(); };
    if (audOn) q('.p-aud').hidden = false;
    q('.p-freeze').onclick = function () { freezeToggle(); };
    q('.p-prev').onclick = function () { prev(); };
    q('.p-next').onclick = function () { next(); };
    // a click on the slide no longer goes on, as on the beamer (Doc, 30.10.2026) - the buttons and arrow keys do
    // a click on a preview goes there - one click ahead, or two (Doc, 28.09.2026: "die großen rechts ... bitte da auch")
    [1, 2].forEach(function (k) {
      fits[k].title = k === 1 ? 'Klick: zur nächsten Folie' : 'Klick: zur übernächsten Folie';
      fits[k].addEventListener('click', function () {
        let p = { si: si, step: step };
        for (let n = 0; n < k && p; n++) p = ahead(p);
        if (!p) return;                              // "Ende" or empty: nothing ahead
        si = p.si; step = p.step; paint();
      });
    });
    // a clicked button must not keep the focus: the space bar would press it again on top of turning the page
    root.addEventListener('mousedown', function (e) { if (e.target.closest('button')) e.preventDefault(); });
    setInterval(tick, 500); tick(); showPause();
    presBuzzer(q('.p-buzz'));
    // Fullscreen here too (Doc, 16.09.2026: "kannst Du das auch Fullscreen machen?"). Chrome allows it only
    // after a click or key IN this window - handing the right over from the beamer window is not shipped
    // (chromestatus: Fullscreen Capability Delegation, proposed) and gesture-free fullscreen needs an admin
    // policy. So the first click or key in the presenter window takes it fullscreen, and does its job as well.
    // Measured on Doc's Mac (16.09.2026): the very first click into the presenter window only activates it and
    // never reaches the page, the second one goes fullscreen - the beamer window stays fullscreen meanwhile.
    // Handing the focus over by script (popup.focus()) makes Chrome drop the beamer's fullscreen - never do that.
    let wentFull = false;
    // t (the mirror) never: Chrome's question right after would drop the fullscreen again
    function goFull(e) {
      if (wentFull || fsOn() || (e && (e.key === 'Escape' || e.key === 't' || e.key === 'T'))) return;
      // the board waits for its own fullscreen: this key hands it over first (deck-spiegel.js), the next one is ours
      if (window.DeckSpiegel && DeckSpiegel.boardWaits()) return;
      wentFull = true;
      const el = document.documentElement, req = el.requestFullscreen || el.webkitRequestFullscreen;
      // a refusal is shown, not swallowed - Chrome's reason is the only clue on a real two-screen setup
      if (req) Promise.resolve(req.call(el)).catch(function (err) {
        wentFull = false;
        toast('Vollbild abgelehnt: ' + (err && err.message ? err.message : err));
      });
    }
    addEventListener('pointerdown', goFull, true);
    addEventListener('keydown', goFull, true);
    document.addEventListener('deck-refull', function () { wentFull = false; });
    if (window.ResizeObserver) new ResizeObserver(fitAll).observe(root);
    else addEventListener('resize', fitAll);
    addEventListener('load', function () { ready = true; render(); });   // after KaTeX has set the formulas
    if (ready) render();
    return { render: render };
  }
  soloBuzzer();                                      // the class's taps in the plain deck window (no presenter view)
  return { present: present, send: send,
           held: function () { return frozen && !PRESENTER; },   // this is the beamer window and it is frozen (B)
           nav: function (key, sh) { send({ t: 'nav', key: key, sh: !!sh }); },   // its arrows, for the presenter
           music: function (on) { if (linked) send({ t: 'jeopardy-on', on: !!on }); },   // the beamer's J music, for the presenter
           // the overview opened or closed in this window: the presenter view hears it if this is its beamer
           ov: function (on) { if (!PRESENTER && linked) send({ t: 'ov-on', on: !!on }); },
           skip: function (i, on) { send({ t: 'skip', i: i, on: !!on }); },
           // Start / Pause / Stop of a drawn animation (aniCtl), only within a show
           ani: function (i, k, act, at) { if (linked) send({ t: 'ani', si: i, k: k, act: act, at: at }); } };
})();
window.DeckLink = link;

/* ————— The footer line speaks, in Doc's own voice ——————————————————————————
 * Click "Nicht verzagen, Doc Alvers fragen!" and it says itself - a voice replica of Doc
 * (Google Voice Replication, built 24.09.2026 from his own recordings).
 *
 * Two traps this walks around:
 *   .foot spans the WHOLE slide, so a plain handler would fire on every click anywhere.
 *   We measure the text's own box with a Range, exactly as placeRow() does next door.
 *   And the Audio object is kept in a variable: a bare new Audio().play() can be collected
 *   mid-play (that bit us in the recording booth on 22.09.).
 *
 * The mp3 is LOCAL ONLY for now (Doc, 24.09.2026: "ersmal nur lokal") - it is listed in
 * .git/info/exclude, so a missing file must stay harmless: no error, nothing in the console.
 */
(function () {
  var spruch = null;
  document.addEventListener('click', function (e) {
    var foot = e.target && e.target.closest && e.target.closest('.foot');
    if (!foot || !foot.textContent.trim()) return;
    var rg = document.createRange();
    rg.selectNodeContents(foot);
    var t = rg.getBoundingClientRect();
    if (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) return;
    if (!spruch) { spruch = new Audio('../resources/doc-spruch.mp3'); spruch.preload = 'none'; }
    spruch.currentTime = 0;
    spruch.play().then(function () {
      foot.style.transition = 'opacity .18s';        // a short blink, so the click has an answer
      foot.style.opacity = '.45';
      setTimeout(function () { foot.style.opacity = ''; }, 260);
    }).catch(function () { /* file not there locally - stay silent, this is a local extra */ });
  });
})();

// Live there is no editor: serve.py puts decks/deck-edit.js into the decks on Doc's Mac only. Logged in on docalvers.de
// (the SVP session, same origin) on a Mac, the pencil in the footer and E open this slide in the local copy, where editing
// works (Doc, 27.10.2026: "da geht Edit nie. Ich bin eingeloggt.") - nothing for the class, the HP or a tablet.
(function () {
  if (PRESENTER || !/(^|\.)docalvers\.de$/.test(location.hostname)) return;
  let s = null;
  try { s = JSON.parse(localStorage.getItem('svp-session')); } catch (e) { }
  if (!s || !s.refresh_token || !/Mac/.test(navigator.platform) || navigator.maxTouchPoints > 1) return;
  const nav = document.getElementById('nav');
  const anchor = document.getElementById('nav-laser') || document.getElementById('nav-help') || document.getElementById('nav-next');
  if (!nav || !anchor) return;
  function toLocal() {
    const n = slides.filter((x, i) => i <= si && !skipped(i)).length || 1;   // what #n counts: the slides the class sees
    location.href = 'http://localhost:8765' + location.pathname + '#' + n;
  }
  const b = document.createElement('button');
  b.id = 'nav-edit'; b.type = 'button';
  b.title = 'Bearbeiten in der lokalen Fassung (E)'; b.setAttribute('aria-label', b.title);
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"'
    + ' stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>';
  b.addEventListener('click', function (e) { e.stopPropagation(); toLocal(); });
  anchor.after(b);
  addEventListener('keydown', function (e) {
    if ((e.key !== 'e' && e.key !== 'E') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target && e.target.closest && e.target.closest('#ask, #linkgo, input, textarea, [contenteditable]')) return;
    e.preventDefault(); toLocal();
  });
})();
