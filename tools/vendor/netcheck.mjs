// netcheck.mjs - every network request of a list of pages, in the browser: nothing may go to cdn.jsdelivr.net any more for
// KaTeX 0.16.9, three.js 0.160.0 and Paged.js 0.4.3 (Doc/Marie, 30.12.2026, DSGVO; the files are in HTML/vendor/, see
// tools/vendor/selfhost.py). Per page also: answers of the own server with 4xx/5xx, the vendor files and their status,
// KaTeX errors, raw $…$ left in the text, JS errors, and the three.js canvases with their picture (not one flat colour).
//
// usage: PORT=8773 node tools/vendor/netcheck.mjs [--sample] [--druck] [page …]     (needs the local server: python3 serve.py)
//   page      a path under HTML/, e.g. buch/mathe12/lb5-1.html (query strings allowed)
//   --sample  a built-in sample: every book language (de en es fr it nl pt tr uk prs sw) with a start page, a chapter with
//             formulas and the chapters with 3D widgets (Vektoren, GY 7, GY 12 LK), labs and pages one and two levels deep
//   --druck   with it, two print editions (Paged.js; each lays out a whole book, a minute or more)
//
// Fails (exit 1) when a page
//   - asks cdn.jsdelivr.net for katex@0.16.9 or pagedjs@0.4.3 (any page),
//   - is a book page (buch/) and asks cdn.jsdelivr.net for anything else (three@0.160.0 above all) - except the named
//     exception below,
//   - gets a /vendor/ file not with 200, or - a book page - any 4xx/5xx from the own server,
//   - shows .katex-error, raw $…$ in the book text (.b-main), throws a JS error,
//   - is a book page with a 3D widget whose three.js canvas stays one flat colour, or whose three.js did not come from vendor/.
// Named exception, counted apart: js/apple-emoji.js draws emoji and flags as Apple's pictures from
// cdn.jsdelivr.net/gh/iamcal/emoji-data (Apple's artwork: whether to host it is Doc's decision, not part of this).
// Out of scope, listed without failing (as in selfhost.py --check): on pages outside buch/ other libraries and versions on
// CDNs (the decks' deck-flow.js with jsDelivr's three.js 0.160.0 +esm bundles, MathJax, Leaflet …; the labs' KaTeX, three.js
// and their other libraries come from vendor/ since 31.12.2026, see selfhost.py SOURCES),
// other third-party hosts, and 4xx of the own server for files that only exist on Doc's machine.
import pw from '../../videopipeline/node_modules/playwright/index.js';
import fs from 'fs';

const PORT = process.env.PORT || 8765;
const BASE = 'http://localhost:' + PORT + '/';
const HTML = new URL('../../HTML/', import.meta.url);
const args = process.argv.slice(2);
const pages = args.filter(a => !a.startsWith('--'));

const IN_SCOPE = /^https?:\/\/cdn\.jsdelivr\.net\/npm\/(katex@0\.16\.9|pagedjs@0\.4\.3)\//;
const EMOJI = /^https:\/\/cdn\.jsdelivr\.net\/gh\/iamcal\/emoji-data@/;
const W3D = 'raum-hero raum3d skalarprodukt viereck3d gerade3d geradenlage ebene3d pyramide kreuzprodukt lot3d winkel3d faltnetz7 drittel7 rotation'.split(' ');
const THREE_WIDGETS = new RegExp('data-widget="(' + W3D.join('|') + ')"');
const SEL3D = W3D.map(w => '[data-widget="' + w + '"]').join(',');

const exists = p => fs.existsSync(new URL(p, HTML));
const read = p => fs.readFileSync(new URL(p, HTML), 'utf8');
const list = dir => exists(dir) ? fs.readdirSync(new URL(dir, HTML)).filter(f => f.endsWith('.html')).sort() : [];

function sample() {
  const out = [];
  const firstWith = (dir, re) => list(dir).find(f => f !== 'druck.html' && re.test(read(dir + f)));
  for (const lang of ['de', 'en', 'es', 'fr', 'it', 'nl', 'pt', 'tr', 'uk', 'prs', 'sw']) {
    const s = lang === 'de' ? '' : '-' + lang;
    if (exists('buch/mathe12' + s + '/index.html')) out.push('buch/mathe12' + s + '/index.html');
    for (const b of ['mathe12', 'mathegy7', 'mathegy12lk']) {
      const f = firstWith('buch/' + b + s + '/', THREE_WIDGETS);
      if (f) out.push('buch/' + b + s + '/' + f);
    }
    // a chapter with plenty of formulas and no 3D: the first chapter of the book Klasse 11
    const f11 = list('buch/mathe11' + s + '/').find(f => /^lb/.test(f));
    if (f11) out.push('buch/mathe11' + s + '/' + f11);
  }
  // other pages with KaTeX 0.16.9: labs at the root, one and two levels deep, the generated quiz pages, a deck
  for (const p of ['formelsammlung.html', 'differentiallabor.html', 'vektoren.html', 'vorrechnen.html', 'inf11test-kryptologie.html',
    'buch/zweite-pruefung.html', 'buch/meldungen.html', 'imaginarynumbers/index.html', 'buch/pruefung/index.html',
    'svp/leistungstest.html', 'svp/mathe/mathe13.html', 'decks/ai-begriffe.html']) if (exists(p)) out.push(p);
  return out;
}

const todo = [...(args.includes('--sample') ? sample() : []), ...pages,
  ...(args.includes('--druck') ? ['buch/mathegy7/druck.html', 'buch/mathe12-en/druck.html'] : [])];
if (!todo.length) { console.error('no pages - give paths under HTML/ or --sample'); process.exit(2); }

const browser = await pw.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
let failed = 0;
const total = { pages: 0, requests: 0, vendor: 0, emoji: 0, emojiPages: 0, jsd: 0, other: new Map(), emojiFiles: new Set() };

for (const p of todo) {
  const book = p.startsWith('buch/');
  const druck = /druck\.html/.test(p);
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const reqs = [], errors = [], consoleErr = [];
  // serve.py's own endpoints (/__live/ reload polling, badges) exist only on this machine: live reload off, not counted
  await ctx.route(u => new URL(u).pathname.startsWith('/__live/'), r => r.abort());
  ctx.on('request', r => { if (!r.url().startsWith(BASE + '__')) reqs.push({ url: r.url(), status: null, failure: null, r }); });
  ctx.on('requestfailed', r => { const q = reqs.find(x => x.r === r); if (q) q.failure = (r.failure() || {}).errorText || 'failed'; });
  ctx.on('response', resp => { const q = reqs.find(x => x.r === resp.request()); if (q) q.status = resp.status(); });
  page.on('pageerror', e => errors.push(String(e.message || e).slice(0, 200)));
  page.on('console', m => { if (m.type() === 'error' && !/\/__live\//.test((m.location() || {}).url || '')) consoleErr.push(m.text().slice(0, 200)); });
  let loadErr = '';
  try {
    await page.goto(BASE + p, { waitUntil: 'load', timeout: druck ? 180000 : 60000 });
    // scroll through the page: widgets start when they come into view
    await page.evaluate(async () => {
      const h = () => document.documentElement.scrollHeight;
      for (let y = 0; y < h() && y < 60000; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
      window.scrollTo(0, 0);
    });
    if (druck) await page.waitForSelector('body.d-ready', { timeout: 600000 }).catch(() => { loadErr = 'druck.html never got body.d-ready'; });
    // quiet: no new request for 1.5 s (at most 20 s)
    let n = -1;
    for (let i = 0; i < 40 && n !== reqs.length; i++) { n = reqs.length; await page.waitForTimeout(1500); }
  } catch (e) { loadErr = String(e.message || e).split('\n')[0]; }

  const info = await page.evaluate(async ([book, SEL3D]) => {
    const main = document.querySelector('.b-main') || document.body;
    const text = main ? main.innerText : '';
    const canv = [...document.querySelectorAll('canvas[data-engine^="three.js"]')].map(c => ({ w: c.width, h: c.height }));
    return {
      katex: document.querySelectorAll('.katex').length,
      kerr: document.querySelectorAll('.katex-error').length,
      raw: book ? (text.match(/\$[^$\n]{1,40}\$/g) || []).slice(0, 3) : [],
      three: canv.length,
      ready: document.body ? document.body.className : '',
      fontMain: document.fonts ? document.fonts.check('16px KaTeX_Main') : null,
      threeScript: [...document.scripts].some(s => /buch-(vektoren|gy7|gy12lk)\.js/.test(s.src)),
      threeWidget: !!document.querySelector(SEL3D),
      // the print edition (js/buch-druck.js) turns every canvas into a picture: the 3D ones, with their number of colours
      frozen3d: await Promise.all([...document.querySelectorAll(SEL3D.split(',').map(x => x + ' img.d-frozen').join(','))].map(async img => {
        try {
          await img.decode();
          const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
          const x = c.getContext('2d'); x.drawImage(img, 0, 0);
          const d = x.getImageData(0, 0, c.width, c.height).data, s = new Set();
          for (let k = 0; k < d.length; k += 4 * 7) s.add((d[k] >> 3) << 10 | (d[k + 1] >> 3) << 5 | (d[k + 2] >> 3));
          return s.size;
        } catch (e) { return 0; }
      })),
    };
  }, [book, SEL3D]).catch(e => ({ katex: 0, kerr: 0, raw: [], three: 0, evalErr: String(e.message || e) }));

  // the three.js pictures: one screenshot per canvas (WebGL keeps no buffer to read), then the number of colours in it
  const flat = [];
  if (info.three && book) {
    const els = await page.$$('canvas[data-engine^="three.js"]');
    for (const [i, el] of els.entries()) {
      try {
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(400);
        const png = await el.screenshot();
        const colours = await page.evaluate(async b64 => {
          const img = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob());
          const c = new OffscreenCanvas(img.width, img.height), x = c.getContext('2d');
          x.drawImage(img, 0, 0);
          const d = x.getImageData(0, 0, img.width, img.height).data, s = new Set();
          for (let k = 0; k < d.length; k += 4 * 7) s.add((d[k] >> 3) << 10 | (d[k + 1] >> 3) << 5 | (d[k + 2] >> 3));
          return s.size;
        }, png.toString('base64'));
        if (colours < 4) flat.push('canvas ' + i + ': ' + colours + ' colours');
      } catch (e) { flat.push('canvas ' + i + ': ' + String(e.message || e).split('\n')[0]); }
    }
  }

  const own = reqs.filter(q => q.url.startsWith(BASE));
  const vendor = own.filter(q => q.url.startsWith(BASE + 'vendor/'));
  const bad = own.filter(q => (q.status && q.status >= 400) || (q.failure && !/ERR_ABORTED/.test(q.failure)));
  const badHere = book ? bad : [];
  const vendorBad = vendor.filter(q => q.status !== 200 && !(q.failure && /ERR_ABORTED/.test(q.failure)));
  const third = reqs.filter(q => !q.url.startsWith(BASE) && /^https?:/.test(q.url));
  const scope = third.filter(q => IN_SCOPE.test(q.url));
  const emoji = third.filter(q => EMOJI.test(q.url));
  const jsd = third.filter(q => /^https?:\/\/cdn\.jsdelivr\.net\//.test(q.url) && !EMOJI.test(q.url) && !IN_SCOPE.test(q.url));
  const rest = third.filter(q => !IN_SCOPE.test(q.url) && !EMOJI.test(q.url) && !jsd.includes(q));
  const fonts = vendor.filter(q => /\/fonts\//.test(q.url) && q.status === 200).length;
  const threeOk = vendor.some(q => /three\.module\.js$/.test(q.url) && q.status === 200);

  const why = [];
  if (loadErr) why.push('load: ' + loadErr);
  if (scope.length) why.push(scope.length + ' in-scope CDN request(s): ' + scope.slice(0, 2).map(q => q.url).join(' '));
  if (book && jsd.length) why.push(jsd.length + ' other jsDelivr request(s) on a book page: ' + jsd.slice(0, 2).map(q => q.url).join(' '));
  if (badHere.length) why.push(badHere.length + ' own request(s) with an error: ' + bad.slice(0, 3).map(q => (q.status || q.failure) + ' ' + q.url.slice(BASE.length)).join(', '));
  if (vendorBad.length) why.push('vendor not 200: ' + vendorBad.map(q => (q.status || q.failure) + ' ' + q.url.slice(BASE.length)).join(', '));
  if (info.kerr) why.push(info.kerr + ' .katex-error');
  if (info.raw && info.raw.length) why.push('raw $: ' + info.raw.join(' | '));
  if (errors.length) why.push('JS error: ' + errors.slice(0, 2).join(' | '));
  if (flat.length) why.push('3D: ' + flat.join(', '));
  if (book && info.threeScript && info.threeWidget) {
    if (!threeOk) why.push('3D widget, but three.js not loaded from vendor/');
    else if (druck) { if (!(info.frozen3d || []).length || info.frozen3d.some(n => n < 4)) why.push('3D pictures of the print edition: ' + JSON.stringify(info.frozen3d) + ' colours'); }
    else if (!info.three) why.push('3D widget, but no three.js canvas');
  }
  if (info.evalErr) why.push('evaluate: ' + info.evalErr.split('\n')[0]);

  total.pages++; total.requests += reqs.length; total.vendor += vendor.length; total.emoji += emoji.length; total.jsd += jsd.length;
  if (emoji.length) total.emojiPages++;
  for (const q of emoji) total.emojiFiles.add(q.url.split('/').pop());
  for (const q of rest.concat(book ? [] : jsd)) { const h = new URL(q.url).host; total.other.set(h, (total.other.get(h) || 0) + 1); }
  if (why.length) failed++;
  console.log((why.length ? 'FAIL ' : 'ok   ') + p + '  [' + reqs.length + ' requests, vendor ' + vendor.length + ' (fonts ' + fonts + '), katex ' + info.katex +
    (info.three ? ', three canvases ' + info.three : '') + ((info.frozen3d || []).length ? ', frozen 3D pictures ' + info.frozen3d.length : '') + (emoji.length ? ', emoji exception ' + emoji.length : '') +
    (!book && jsd.length ? ', other jsDelivr (out of scope) ' + jsd.length : '') + (rest.length ? ', other hosts ' + [...new Set(rest.map(q => new URL(q.url).host))].join(' ') : '') + ']');
  for (const w of why) console.log('       ' + w);
  if (!book && bad.length) console.log('       note (out of scope): ' + bad.length + ' own request(s) with an error: ' + bad.slice(0, 3).map(q => (q.status || q.failure) + ' ' + q.url.slice(BASE.length)).join(', '));
  if (consoleErr.length) console.log('       console errors (' + consoleErr.length + '): ' + [...new Set(consoleErr)].slice(0, 3).join(' | '));
  await ctx.close();
}
await browser.close();
console.log('\n' + total.pages + ' pages, ' + total.requests + ' requests, ' + total.vendor + ' from /vendor/, ' + failed + ' failed');
console.log('named exception apple-emoji (cdn.jsdelivr.net/gh/iamcal/emoji-data): ' + total.emoji + ' requests on ' + total.emojiPages + ' pages' +
  (total.emojiFiles.size ? ' (' + [...total.emojiFiles].sort().join(' ') + ')' : ''));
if (total.other.size) console.log('out of scope, other third-party hosts: ' + [...total.other].map(([h, n]) => h + ' ' + n).join(', '));
process.exit(failed ? 1 : 0);
