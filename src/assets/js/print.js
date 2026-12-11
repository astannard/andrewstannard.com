/* Screenprint engine: every <canvas data-art> is printed as three ink pulls
   (pink halftone, blue halftone, solid black key) slightly out of register. */
{
const probe = document.createElement('span');
probe.style.display = 'none';
document.body.append(probe);
const ink = v => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
const blendMode = () => getComputedStyle(document.documentElement).getPropertyValue('--blend').trim() || 'multiply';

/* seeded random so each card keeps its print */
const rng = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

/* ---------- artwork, drawn as greyscale (black = full ink) ---------- */
const arts = {
  mic(c, w, h, ch) {
    const s = Math.min(w, h * 0.8);
    if (ch === 'pink') {
      const g = c.createRadialGradient(w * .55, h * .36, 0, w * .55, h * .36, s * .62);
      g.addColorStop(0, '#000'); g.addColorStop(.55, '#555'); g.addColorStop(1, '#fff');
      c.fillStyle = g; c.beginPath(); c.arc(w * .55, h * .36, s * .62, 0, 7); c.fill();
      return;
    }
    c.translate(w * .5, h * .42); c.rotate(-.38); c.scale(s, s);
    const head = () => { c.beginPath(); c.roundRect(-.19, -.44, .38, .48, .19); };
    const body = () => { c.beginPath(); c.moveTo(-.165, .1); c.lineTo(.165, .1); c.lineTo(.085, .66); c.quadraticCurveTo(0, .7, -.085, .66); c.closePath(); };
    if (ch === 'blue') {
      let g = c.createRadialGradient(-.08, -.3, .02, 0, -.2, .3);
      g.addColorStop(0, '#fff'); g.addColorStop(.5, '#777'); g.addColorStop(1, '#000');
      c.fillStyle = g; head(); c.fill();
      g = c.createLinearGradient(-.17, 0, .17, 0);
      g.addColorStop(0, '#999'); g.addColorStop(.3, '#eee'); g.addColorStop(1, '#000');
      c.fillStyle = g; body(); c.fill();
      c.fillStyle = '#222'; c.fillRect(-.2, .03, .4, .08);
      c.lineWidth = .05; c.strokeStyle = '#111'; c.beginPath(); c.moveTo(0, .68); c.bezierCurveTo(.02, .95, -.35, .9, -.3, 1.4); c.stroke();
      return;
    }
    /* key: solid line art */
    c.lineWidth = .018; c.lineJoin = 'round';
    head(); c.stroke();
    c.save(); head(); c.clip(); c.lineWidth = .007;
    for (let i = -.7; i < .7; i += .045) { c.beginPath(); c.moveTo(i, -.5); c.lineTo(i + .5, .1); c.moveTo(i + .5, -.5); c.lineTo(i, .1); c.stroke(); }
    c.restore();
    c.strokeRect(-.2, .03, .4, .08);
    body(); c.stroke();
    c.beginPath(); c.moveTo(.11, .14); c.lineTo(.06, .6); c.stroke();
  },

  head(c, w, h, ch) {
    if (ch === 'pink') {
      const g = c.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#fff'); g.addColorStop(1, '#000');
      c.fillStyle = g; c.fillRect(0, 0, w, h); return;
    }
    const s = w;
    c.translate(w / 2, h * .42);
    const shape = () => {
      c.beginPath(); c.ellipse(0, -.06 * s, .2 * s, .26 * s, 0, 0, 7);
      c.moveTo(-.48 * s, h); c.bezierCurveTo(-.46 * s, .3 * s, -.2 * s, .26 * s, -.09 * s, .2 * s);
      c.lineTo(-.08 * s, .12 * s); c.lineTo(.08 * s, .12 * s); c.lineTo(.09 * s, .2 * s);
      c.bezierCurveTo(.2 * s, .26 * s, .46 * s, .3 * s, .48 * s, h); c.closePath();
    };
    if (ch === 'blue') {
      const g = c.createRadialGradient(-.1 * s, -.15 * s, 0, 0, 0, .7 * s);
      g.addColorStop(0, '#fff'); g.addColorStop(.6, '#666'); g.addColorStop(1, '#000');
      c.fillStyle = g; shape(); c.fill(); return;
    }
    c.lineWidth = s * .012; shape(); c.stroke();
    c.font = `${s * .09}px 'Permanent Marker', cursive`; c.textAlign = 'center';
    c.fillText('?', 0, -.02 * s);
  },

  chart(c, w, h, ch) {
    const L = w * .08, B = h * .86, R = w * .96, T = h * .1;
    const curve = (f, fill) => {
      c.beginPath(); c.moveTo(L, B);
      for (let x = 0; x <= 1.0001; x += .01) c.lineTo(L + x * (R - L), B - f(x) * (B - T));
      if (fill) { c.lineTo(R, B); c.closePath(); }
    };
    const learn = x => 1 - Math.exp(-x * 5);
    const polish = x => x ** 3;
    if (ch === 'blue') { const g = c.createLinearGradient(0, T, 0, B); g.addColorStop(0, '#000'); g.addColorStop(1, '#bbb'); c.fillStyle = g; curve(learn, 1); c.fill(); return; }
    if (ch === 'pink') { c.fillStyle = '#111'; curve(polish, 1); c.fill(); return; }
    c.lineWidth = Math.max(3, w * .005);
    c.beginPath(); c.moveTo(L, T); c.lineTo(L, B); c.lineTo(R, B); c.stroke();
    curve(learn); c.stroke(); curve(polish); c.stroke();
    const f = Math.max(14, w * .028);
    c.font = `${f}px 'Permanent Marker', cursive`;
    c.fillText('what you learn', L + (R - L) * .18, B - .97 * (B - T) + f * .2);
    c.fillText('how shiny it is', L + (R - L) * .66, B - .08 * (B - T));
    c.fillText('ship here', L + (R - L) * .2, B + f * 1.15);
    c.beginPath(); c.moveTo(L + (R - L) * .3, B - 4); c.lineTo(L + (R - L) * .3, B - (B - T) * .7); c.setLineDash([8, 8]); c.stroke(); c.setLineDash([]);
  },

  /* any photo: <canvas data-art="photo" data-src="/assets/img/me.jpg"> */
  photo(c, w, h, ch, seed, img) {
    if (!img) return;
    const k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const iw = img.naturalWidth * k, ih = img.naturalHeight * k;
    c.filter = ch === 'pink' ? 'grayscale(1) brightness(1.25) contrast(1.4)'
             : ch === 'blue' ? 'grayscale(1) contrast(1.25)'
             : 'grayscale(1) brightness(.75) contrast(6)';
    c.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih);
    c.filter = 'none';
  },

  gen(c, w, h, ch, seed) {
    const r = rng(seed * 9301 + 7);
    const kind = seed % 4;
    if (ch === 'pink') {
      const g = c.createRadialGradient(w * r(), h * r(), 0, w / 2, h / 2, w * .7);
      g.addColorStop(0, '#000'); g.addColorStop(1, '#fff');
      c.fillStyle = g;
      if (kind === 0) { c.beginPath(); c.arc(w * .62, h * .45, h * .42, 0, 7); c.fill(); }
      else if (kind === 1) { for (let i = 0; i < 5; i++) c.fillRect(w * (.1 + i * .17), h * (.15 + r() * .5), w * .12, h); }
      else if (kind === 2) { c.beginPath(); c.moveTo(w * .1, h * .95); c.lineTo(w * .55, h * .05); c.lineTo(w * .98, h * .95); c.fill(); }
      else { c.fillRect(0, 0, w, h); }
      return;
    }
    if (ch === 'blue') {
      const g = c.createLinearGradient(0, h, w, 0);
      g.addColorStop(0, '#000'); g.addColorStop(1, '#fff');
      c.fillStyle = g;
      if (kind === 3) { for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(w * .3, h * .55, h * (.1 + i * .09), 0, 7); c.lineWidth = h * .04; c.strokeStyle = g; c.stroke(); } }
      else { c.beginPath(); c.ellipse(w * (.2 + r() * .4), h * (.3 + r() * .4), w * .32, h * .3, r() * 3, 0, 7); c.fill(); }
      return;
    }
    c.lineWidth = Math.max(3, w * .008);
    const n = 3 + Math.floor(r() * 4);
    c.beginPath();
    for (let i = 0; i < n; i++) { const y = h * (.2 + i * .6 / n); c.moveTo(w * .06, y); c.lineTo(w * (.2 + r() * .3), y); }
    c.stroke();
    c.font = `${h * .2}px Anton, Impact, sans-serif`;
    c.fillText(String(seed).padStart(2, '0'), w * .06, h * .93);
  }
};

/* ---------- one ink pull ---------- */
function pull(out, src, color, angle, cell, dx, dy) {
  const { width: w, height: h } = src.canvas;
  const px = src.getImageData(0, 0, w, h).data;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const n = Math.ceil(Math.hypot(w, h) / cell / 2) + 1;
  out.fillStyle = color;
  out.beginPath();
  for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
    const x = w / 2 + (i * cos - j * sin) * cell, y = h / 2 + (i * sin + j * cos) * cell;
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const k = ((y | 0) * w + (x | 0)) * 4;
    const d = 1 - (px[k] * .3 + px[k + 1] * .59 + px[k + 2] * .11) / 255;
    if (d < .06) continue;
    const rad = cell * .74 * Math.sqrt(d);
    out.moveTo(x + dx + rad, y + dy);
    out.arc(x + dx, y + dy, rad, 0, 6.2832);
  }
  out.fill();
}

function print(cv) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
  if (!w || !h) return;
  cv.width = w; cv.height = h;
  const out = cv.getContext('2d');
  out.globalCompositeOperation = blendMode();
  const [name, seed] = cv.dataset.art.split(':');
  const art = arts[name];
  if (!art) return;
  if (name === 'photo' && !cv._img) {
    const img = new Image();
    img.onload = () => { cv._img = img; print(cv); };
    img.src = cv.dataset.src;
    return;
  }
  const cell = Math.max(5 * dpr, w / (+cv.dataset.cell || 70));
  const mis = Math.max(2, w * .006);
  const layer = ch => {
    const s = document.createElement('canvas'); s.width = w; s.height = h;
    const c = s.getContext('2d', { willReadFrequently: true });
    c.fillStyle = '#fff'; c.fillRect(0, 0, w, h);
    c.fillStyle = c.strokeStyle = '#000';
    art(c, w, h, ch, +seed || 1, cv._img);
    return c;
  };
  pull(out, layer('pink'), ink('--pink'), .26, cell, -mis, mis * .6);
  pull(out, layer('blue'), ink('--blue'), 1.31, cell * .9, mis * .7, -mis * .4);
  /* key goes down solid, with ink colour swapped in */
  const k = layer('key');
  const kc = document.createElement('canvas'); kc.width = w; kc.height = h;
  const kx = kc.getContext('2d');
  const id = k.getImageData(0, 0, w, h), p = id.data, [r, g, b] = ink('--ink').match(/\d+/g).map(Number);
  for (let i = 0; i < p.length; i += 4) { const a = 255 - p[i]; p[i] = r; p[i + 1] = g; p[i + 2] = b; p[i + 3] = a; }
  kx.putImageData(id, 0, 0);
  out.globalCompositeOperation = 'source-over';
  out.drawImage(kc, 0, 0);
}

const canvases = [...document.querySelectorAll('canvas[data-art]')];
const printAll = () => canvases.forEach(print);
let t;
const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(printAll, 120); });
canvases.forEach(cv => ro.observe(cv));
(document.fonts ? document.fonts.ready : Promise.resolve()).then(printAll);
const themeObs = new MutationObserver(printAll);
themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', printAll);

/* misregistered headings: copy text into the pink/blue ghost layers */
document.querySelectorAll('.mis').forEach(el => { el.dataset.t = el.textContent; });

/* project filters */
const fb = document.querySelectorAll('.filters button');
fb.forEach(b => b.addEventListener('click', () => {
  fb.forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.card').forEach(c => { c.hidden = b.dataset.f !== 'all' && c.dataset.s !== b.dataset.f; });
}));

/* every code block in a post gets a copy button */
document.querySelectorAll('.art pre').forEach((pre, i) => {
  const code = pre.querySelector('code') || pre;
  code.id ||= 'code-' + i;
  if (pre.querySelector('.copy')) return;
  const b = document.createElement('button');
  b.className = 'copy'; b.textContent = 'Copy'; b.dataset.copy = code.id;
  pre.prepend(b);
});

/* copy buttons */
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const src = document.getElementById(b.dataset.copy);
  const label = b.textContent;
  try { await navigator.clipboard.writeText(src.innerText.trim()); b.textContent = 'Copied'; }
  catch { const r = document.createRange(); r.selectNodeContents(src); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected, press copy'; }
  setTimeout(() => { b.textContent = label; }, 1800);
}));
}
