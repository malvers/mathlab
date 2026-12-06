/* Dec 6, St Nicholas: a red Nikolaus boot with a white cuff stands on the book, filled overnight with nuts, an apple and
   walnuts beside it - and little gold stars drift down and twinkle round it, a few flakes of snow in the dark. Endless,
   from the time since the start (sondertage.js).
   layer: on a Sunday of Advent the wreath keeps the middle - then only a smaller boot beside it, on the right page. */
import { util } from '../sondertage.js';
const { TAU, clamp, smooth, hash, canvas, softDot, snowfall } = util;

/* a five-pointed star path */
function star5(c, x, y, r, rot) {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  c.closePath();
}

/* the boot and what is in it: a real photo, cut out (img/nikolaus-stiefel-foto.webp - Doc, 04.12.2026: "Echte Foto ...
   das würde besser zu dem Teller in der Mitte passen. Mit den Kerzen" ... "Das muss schon irgendwie ein Stiefel sein"): a
   tall red Nikolaus boot with a white cuff, filled with nuts, walnuts, hazelnuts, a pine cone and an apple in front of it;
   mirrored, so its toe points to the left (Doc, 03.12.2026: "andersrum und irgendwie rot und schön"); its light warmed
   towards the Advent wreath's photo, the snow taken away, a soft shadow on the page. Photo: "Nicholas Boots" by
   Myriams-Fotos, Pixabay (image 3009717), Pixabay Content License. The painted boot (img/nikolaus-stiefel.webp) stays as
   the fallback, should the photo not load.
   Anchor: the floor under the boot at (ox, oy) of each picture, bs px to one boot height - so either covers the stretch of
   page the boot covered before. Scaled once per size into a canvas (step by step, so it stays sharp). */
const BOOTS = [{ src: new URL('../img/nikolaus-stiefel-foto.webp', import.meta.url).href, ox: 480, oy: 650, bs: 520 },
  { src: new URL('../img/nikolaus-stiefel.webp', import.meta.url).href, ox: 546, oy: 956, bs: 700 }];
let bootImg = null, BOOT = BOOTS[0];
function bootPicture() {
  if (!bootImg) {
    bootImg = new Image(); bootImg.decoding = 'async';
    bootImg.addEventListener('error', () => { const i = BOOTS.indexOf(BOOT); if (i < BOOTS.length - 1) { BOOT = BOOTS[i + 1]; bootImg.src = BOOT.src; } });
    bootImg.src = BOOT.src;
  }
  return bootImg.complete && bootImg.naturalWidth ? bootImg : null;
}
function bootSprite(img, s) {
  const k = s / BOOT.bs, w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
  let src = img, sw = img.naturalWidth, sh = img.naturalHeight;
  while (sw / 2 > w) {   /* halve until the last step is less than 2:1 */
    const c = canvas(sw / 2, sh / 2), x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
    x.drawImage(src, 0, 0, sw, sh, 0, 0, c.width, c.height); src = c; sw = c.width; sh = c.height;
  }
  const c = canvas(w, h), x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
  x.drawImage(src, 0, 0, sw, sh, 0, 0, w, h);
  return { c, ox: BOOT.ox * k, oy: BOOT.oy * k };
}

export function create({ box, seed, layer, veil }) {
  let B = box, spr = null, sprKey = '';
  const snow = snowfall(seed, layer ? 0 : 40, { speed: .6, alpha: .7 }), glow = softDot('255,214,120', 48, .15);
  const veilMax = veil == null ? .5 : veil;
  const dpr = () => Math.min(2, window.devicePixelRatio || 1);

  function draw(ctx, t, alpha) {
    const A = clamp(alpha == null ? 1 : alpha, 0, 1), W = B.W, H = B.H, wide = B.w > B.h;
    const s = layer ? Math.min(B.h * .2, B.w * (wide ? .1 : .2)) : Math.min(B.h * .42, B.w * (wide ? .3 : .55));
    /* the boot's toe points to the left now: it stands .28 of its height further right, so it covers the same stretch of the
       page as before (and keeps clear of the wreath on the phone) - the pictures' anchors are set for that */
    const bx = B.x + B.w * (layer ? (wide ? .8 : .82) : (wide ? .5 : .46)) + s * .28, by = B.y + B.h * (layer ? .95 : .93);
    const key = Math.round(s * dpr());
    const pic = bootPicture();
    if (pic && key !== sprKey) { spr = bootSprite(pic, s * dpr()); sprKey = key; }
    ctx.save(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    if (!layer) {
      const v = A * veilMax * smooth(0, 2, t), g = ctx.createRadialGradient(bx, by - s * .6, s * .3, bx, by - s * .6, Math.max(W, H) * .8);
      g.addColorStop(0, `rgba(30,14,6,${(v * .45).toFixed(3)})`); g.addColorStop(.4, `rgba(14,8,6,${(v * .9).toFixed(3)})`); g.addColorStop(1, `rgba(8,6,10,${v.toFixed(3)})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    /* the boot comes up softly */
    const inA = A * smooth(.4, 1.8, t), d = dpr();
    ctx.globalAlpha = inA;
    if (spr) ctx.drawImage(spr.c, bx - spr.ox / d, by - spr.oy / d + (1 - smooth(.4, 1.8, t)) * s * .08, spr.c.width / d, spr.c.height / d);
    ctx.globalAlpha = 1;
    /* little gold stars: they drift down round the boot and twinkle, some come to rest in the opening */
    const n = layer ? 7 : 16, u = s / 400;
    for (let i = 0; i < n; i++) {
      const P = 6 + hash(seed, 20, i) * 5, q = t - 1 - hash(seed, 21, i) * P;
      if (q < 0) continue;
      const k = Math.floor(q / P), a = q - k * P, uu = a / P, h1 = hash(seed + k, 22, i), h2 = hash(seed + k, 23, i);
      const x0 = bx + (h1 - .5) * s * (layer ? 1.4 : 2.2), y0 = by - s * (layer ? 2.2 : 2.6), x1 = bx + (h2 - .5) * s * .35, y1 = by - s * 1.02;
      const e = uu * uu * (3 - 2 * uu), x = x0 + (x1 - x0) * e + Math.sin(a * 1.4 + i) * s * .05, y = y0 + (y1 - y0) * e;
      const r = s * (.025 + .02 * h2), tw = .6 + .4 * Math.sin(t * 3 + i * 1.7), fade = Math.min(1, uu * 8) * (uu > .85 ? (1 - uu) / .15 : 1);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = A * fade * .55 * tw; ctx.drawImage(glow, x - r * 3, y - r * 3, r * 6, r * 6);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = A * fade;
      const g = ctx.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, '#fff3b0'); g.addColorStop(.5, '#e2b23c'); g.addColorStop(1, '#9a6c12');
      ctx.fillStyle = g; star5(ctx, x, y, r, a * .6 + h1 * 3); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!layer) snow(ctx, t, B, A * smooth(1, 4, t), Math.max(.6, u * 2));
    ctx.restore();
  }
  return { draw, resize(b) { B = b; }, destroy() { spr = null; } };
}
