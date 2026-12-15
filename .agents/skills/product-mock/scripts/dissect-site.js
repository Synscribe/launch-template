// Measures a live site's build: type inventory, section rhythm, surface and
// shadow construction, the full motion vocabulary, and what actually moves on
// scroll. Computed styles only — never impressions.
// Driven by dissect-site.sh, which writes the target URL for it to read.
const url = (await readFile("dissect-target.txt")).trim();
const page = await browser.getPage("dissect");
// The library had no phone-width measurement until a mobile layer got
// INVENTED instead of measured. Width is a parameter now.
const VW = +(await readFile("dissect-width.txt").catch(() => "")) || 1440;
const VH = +(await readFile("dissect-height.txt").catch(() => "")) || 900;
await page.setViewportSize({ width: VW, height: VH });
await page.goto(url, { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(4000);

const base = await page.evaluate(() => {
  const T = ['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','color'];
  const pick = el => { if (!el) return null; const c = getComputedStyle(el), o = {}; T.forEach(k => o[k] = c[k]); return o; };
  const top = o => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 12);
  const r = {
    url: location.href,
    ground: getComputedStyle(document.body).backgroundColor,
    h1: pick(document.querySelector('h1')),
    h1text: (document.querySelector('h1') || {}).innerText,
    h2: pick(document.querySelector('h2')),
  };

  // --- type inventory: only elements that actually render text ---
  const fams = {}, weights = {}, colors = {}, sizes = {};
  document.querySelectorAll('*').forEach(el => {
    if (!el.innerText || !el.innerText.trim()) return;
    const c = getComputedStyle(el), f = c.fontFamily.split(',')[0].replace(/["']/g, '');
    fams[f] = (fams[f] || 0) + 1;
    weights[c.fontWeight] = (weights[c.fontWeight] || 0) + 1;
    colors[c.color] = (colors[c.color] || 0) + 1;
    sizes[c.fontSize] = (sizes[c.fontSize] || 0) + 1;
  });
  r.families = top(fams); r.weights = top(weights); r.colors = top(colors); r.sizes = top(sizes);

  // --- keyframes + @font-face from readable sheets ---
  const kf = [], ff = [];
  for (const s of document.styleSheets) {
    let q; try { q = s.cssRules } catch (e) { continue }
    for (const x of q || []) {
      if (x.constructor.name === 'CSSKeyframesRule')
        kf.push(x.name + ' { ' + [...x.cssRules].map(k => k.keyText + ' ' + k.style.cssText).join(' | ').slice(0, 300) + ' }');
      if (x.constructor.name === 'CSSFontFaceRule')
        ff.push(x.style.getPropertyValue('font-family') + ' w' + x.style.getPropertyValue('font-weight'));
    }
  }
  r.keyframes = [...new Set(kf)]; r.fontfaces = [...new Set(ff)];

  // --- live animation + transition vocabulary, by frequency ---
  const anim = [], trans = [];
  document.querySelectorAll('*').forEach(el => {
    const c = getComputedStyle(el);
    if (c.animationName && c.animationName !== 'none')
      anim.push(c.animationName + ' ' + c.animationDuration + ' ' + c.animationTimingFunction + ' x' + c.animationIterationCount);
    if (c.transitionDuration && c.transitionDuration !== '0s')
      trans.push(c.transitionProperty + ' | ' + c.transitionDuration + ' | ' + c.transitionTimingFunction);
  });
  const tally = a => Object.entries(a.reduce((m, t) => (m[t] = (m[t] || 0) + 1, m), {})).sort((x, y) => y[1] - x[1]).slice(0, 12);
  r.animations = tally(anim); r.transitions = tally(trans);
  r.looping = [...new Set(anim.filter(a => a.endsWith('xinfinite')))];
  r.willChange = [...document.querySelectorAll('*')].filter(e => getComputedStyle(e).willChange !== 'auto').length;
  r.sticky = [...document.querySelectorAll('*')].filter(e => getComputedStyle(e).position === 'sticky').length;

  // --- section rhythm ---
  r.sections = [...document.querySelectorAll('section')].map(s => {
    const c = getComputedStyle(s); return c.paddingTop + '/' + c.paddingBottom;
  }).slice(0, 20);

  // --- floating surfaces: radius, fill, border, frost, and shadow construction ---
  r.surfaces = [...document.querySelectorAll('div')].map(e => ({ e, c: getComputedStyle(e) }))
    .filter(x => x.c.boxShadow !== 'none' && parseFloat(x.c.borderRadius) > 8)
    .sort((a, b) => b.e.getBoundingClientRect().width - a.e.getBoundingClientRect().width)
    .slice(0, 8)
    .map(x => ({
      cls: [...x.e.classList].slice(0, 3).join('.'),
      w: Math.round(x.e.getBoundingClientRect().width),
      radius: x.c.borderRadius, bg: x.c.backgroundColor,
      shadow: x.c.boxShadow.slice(0, 220), border: x.c.border, backdrop: x.c.backdropFilter,
    }));
  r.docHeight = document.documentElement.scrollHeight;
  return r;
});

// --- what actually moves on scroll: probe below the fold, scroll, re-measure ---
const probes = await page.evaluate(() => {
  let n = 0;
  document.querySelectorAll('section > *, section * > div').forEach(el => {
    const b = el.getBoundingClientRect();
    if (b.height < 40 || b.width < 80 || b.top < 1200) return;
    el.setAttribute('data-probe', String(n++));
  });
  return n;
});
const snap = () => page.evaluate(() => [...document.querySelectorAll('[data-probe]')].map(el => {
  const c = getComputedStyle(el);
  return { p: el.dataset.probe, o: c.opacity, t: c.transform, f: c.filter, cls: [...el.classList].slice(0, 2).join('.') };
}));
const before = await snap();
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(2500);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(800);
const after = await snap();

base.probed = probes;
base.revealed = before
  .filter((b, i) => after[i] && (b.o !== after[i].o || b.t !== after[i].t || b.f !== after[i].f))
  .map(b => ({ cls: b.cls, fromOpacity: b.o, fromTransform: b.t, fromFilter: b.f }))
  .slice(0, 20);
base.revealedCount = before.filter((b, i) => after[i] && (b.o !== after[i].o || b.t !== after[i].t || b.f !== after[i].f)).length;

await writeFile("dissect-out.json", JSON.stringify(base, null, 1));
console.log("probed " + probes + " below-fold elements; " + base.revealedCount + " changed on scroll");
