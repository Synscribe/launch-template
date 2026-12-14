// Measures a live site's NAVIGATION choreography: what the menu button does to
// the page, frame by frame. The build probe cannot see this (it never clicks)
// and the choreography probe cannot see it either (it only scrolls).
//
// Method: two loads of the page. Pass A opens the menu once — to inventory what
// the open state contains, read the CSS it declares about itself, and shoot the
// opening as stills. Pass B reloads to a clean closed state, tags a universe of
// elements, starts a rAF recorder, and clicks: 2.4s of per-frame transform,
// opacity and box numbers. Reloading is what makes it reliable — an open menu
// hides or covers its own trigger on four of the ten sites measured.
//
// Everything reported is measured: travel in px, scale as a ratio, duration
// between first and last change, and the easing read back as the progress curve.
// Driven by dissect-nav.sh, which writes nav-target.json for it to read.
const cfg = JSON.parse(await readFile("nav-target.json"));
const page = await browser.getPage("nav");
await page.setViewportSize({ width: cfg.width || 1440, height: cfg.height || 900 });

const settle = async () => {
  await page.waitForTimeout(cfg.settle || 5000);
  // cookie walls eat the click; clear them first
  await page.evaluate(() => {
    const want = /^(accept|accept all|allow all|accept cookies|allow cookies|agree|i agree|got it|ok|alles akzeptieren|aceptar|aceptar todo|entendido)$/i;
    for (const b of document.querySelectorAll('button, a, [role=button]')) {
      const t = (b.innerText || '').trim();
      if (want.test(t)) { b.click(); return t; }
    }
  });
  await page.waitForTimeout(1200);
  if (cfg.pre) for (const sel of cfg.pre) {
    try { await page.click(sel, { timeout: 4000, force: true }); await page.waitForTimeout(800); } catch (e) {}
  }
};

// --- the helpers both passes use -------------------------------------------
const inject = async () => page.evaluate(() => {
  window.__np = {};
  window.__np.path = el => {
    if (el === document.documentElement) return 'html';
    if (el === document.body) return 'body';
    const parts = [];
    for (let n = el; n && n.nodeType === 1 && n !== document.documentElement; n = n.parentElement) {
      const p = n.parentElement; if (!p) break;
      parts.unshift(n.tagName.toLowerCase() + ':nth-child(' + ([...p.children].indexOf(n) + 1) + ')');
      if (parts.length > 9) break;
    }
    return parts.join('>');
  };
  window.__np.read = el => {
    const c = getComputedStyle(el), r = el.getBoundingClientRect();
    let tx = 0, ty = 0, sx = 1, sy = 1, rot = 0;
    const m = c.transform;
    if (m && m !== 'none') {
      const n = m.match(/matrix(3d)?\(([^)]+)\)/);
      if (n) { const v = n[2].split(',').map(parseFloat);
        if (n[1]) { tx = v[12]; ty = v[13]; sx = Math.hypot(v[0], v[1]); sy = Math.hypot(v[4], v[5]); rot = Math.atan2(v[1], v[0]) * 180 / Math.PI; }
        else { tx = v[4]; ty = v[5]; sx = Math.hypot(v[0], v[1]); sy = Math.hypot(v[2], v[3]); rot = Math.atan2(v[1], v[0]) * 180 / Math.PI; } }
    }
    return [ +tx.toFixed(2), +ty.toFixed(2), +sx.toFixed(4), +sy.toFixed(4), +rot.toFixed(2),
             +parseFloat(c.opacity).toFixed(3), Math.round(r.width), Math.round(r.height),
             Math.round(r.top), Math.round(r.left) ];
  };
  // Numbers miss the reveal entirely on a drawer that wipes with clip-path, and
  // a page that blurs behind its menu. These are strings, so they are recorded
  // sparsely: one entry per element per change, not one per frame.
  window.__np.last = {};
  window.__np.readStr = (el, i) => {
    const c = getComputedStyle(el);
    const v = [c.clipPath, c.filter, c.backdropFilter, c.visibility, c.backgroundColor, c.borderRadius].join(' ~ ');
    if (window.__np.last[i] === v) return null;
    window.__np.last[i] = v; return v;
  };
  window.__np.inventory = () => {
    const out = [];
    document.querySelectorAll('*').forEach(el => {
      const c = getComputedStyle(el); if (c.position !== 'fixed' && c.position !== 'absolute') return;
      const r = el.getBoundingClientRect(); if (r.width * r.height < 6000) return;
      out.push({ p: window.__np.path(el), cls: String(el.className || '').slice(0, 60), v: window.__np.read(el),
        vis: c.visibility, disp: c.display, pe: c.pointerEvents, z: c.zIndex });
    });
    return out;
  };
  // the open state's own CSS is free ground truth — read it before touching anything
  window.__np.declared = () => {
    const t = {}, a = {};
    document.querySelectorAll('*').forEach(el => {
      const c = getComputedStyle(el), r = el.getBoundingClientRect();
      if (r.width * r.height < 2000) return;
      const bump = (o, k) => o[k] = (o[k] || 0) + 1;
      if (c.transitionDuration && c.transitionDuration !== '0s')
        bump(t, c.transitionProperty + ' | ' + c.transitionDuration + ' | ' + c.transitionTimingFunction + ' | ' + c.transitionDelay);
      if (c.animationName && c.animationName !== 'none')
        bump(a, c.animationName + ' ' + c.animationDuration + ' ' + c.animationTimingFunction + ' x' + c.animationIterationCount);
    });
    const srt = o => Object.entries(o).sort((x, y) => y[1] - x[1]).slice(0, 14);
    return { transitions: srt(t), animations: srt(a) };
  };
  window.__np.tag = forced => {
    const vis = el => { const r = el.getBoundingClientRect(), c = getComputedStyle(el);
      return r.width > 4 && r.height > 4 && c.visibility !== 'hidden' && c.display !== 'none' && parseFloat(c.opacity) > .05; };
    document.querySelectorAll('[data-np-trigger]').forEach(e => e.removeAttribute('data-np-trigger'));
    if (forced) {
      const el = forced.startsWith('js:') ? (0, eval)(forced.slice(3)) : document.querySelector(forced);
      if (el) { el.setAttribute('data-np-trigger', ''); const r = el.getBoundingClientRect();
        return { how: 'forced', sel: forced, text: (el.innerText || '').trim().slice(0, 40),
          x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; }
      return null;
    }
    const cands = [...document.querySelectorAll('button, [role=button], [class*=burger i], [class*=hamburger i], [class*=menu-toggle i], [aria-expanded]')];
    let best = null, bestScore = 0;
    for (const el of cands) {
      if (!vis(el)) continue;
      const r = el.getBoundingClientRect(), text = (el.innerText || '').trim();
      if (r.top > innerHeight * 0.22 || r.width > 340 || r.height > 140) continue;
      const label = (el.getAttribute('aria-label') || '') + ' ' + String(el.className || '') + ' ' + (el.id || '');
      let s = 0;
      if (/^(menu|menú|☰|≡)$/i.test(text)) s += 60;
      if (/menu|burger|hamburger|nav-?toggle/i.test(label)) s += 45;
      if (el.hasAttribute('aria-expanded')) s += 35;
      const bars = [...el.querySelectorAll('div,span,line,rect,path')].filter(k => {
        const kr = k.getBoundingClientRect(); return kr.height > 0 && kr.height <= 4 && kr.width >= 10; });
      if (bars.length >= 2) s += 40;
      if (r.right > innerWidth * 0.75) s += 12;
      if (text.length > 24) s -= 30;
      if (/cookie|accept|close|skip|play|mute|search|cart|login|language/i.test(text + label)) s -= 60;
      if (s > bestScore) { bestScore = s; best = el; }
    }
    if (!best) return null;
    best.setAttribute('data-np-trigger', '');
    const r = best.getBoundingClientRect();
    return { how: 'found', score: bestScore, tag: best.tagName, text: (best.innerText || '').trim().slice(0, 40),
      cls: String(best.className || '').slice(0, 80), label: best.getAttribute('aria-label') || '',
      x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
  };
});

// Some navigations open on hover rather than on click (flowty's bottom bar).
const hit = async () => cfg.hover
  ? page.hover('[data-np-trigger]', { timeout: 12000, force: true })
  : page.click('[data-np-trigger]', { timeout: 12000, force: true });

// ====== PASS A: open once — inventory, declared CSS, and the stills =========
await page.goto(cfg.url, { waitUntil: "load", timeout: 90000 });
await settle();
await inject();
const trig = await page.evaluate(f => window.__np.tag(f), cfg.trigger || null);
if (!trig) {
  await writeFile("nav-out.json", JSON.stringify({ url: cfg.url, error: "no trigger found" }));
  console.log("NO TRIGGER FOUND");
} else {
const closedInv = await page.evaluate(() => window.__np.inventory());
const shots = [await saveScreenshot(await page.screenshot(), cfg.slug + "-0-closed.png")];
await hit();
for (let i = 1; i <= 4; i++) {
  shots.push(await saveScreenshot(await page.screenshot(), cfg.slug + "-" + i + ".png"));
  await page.waitForTimeout(80);
}
await page.waitForTimeout(2000);
shots.push(await saveScreenshot(await page.screenshot(), cfg.slug + "-5-settled.png"));
const openInv = await page.evaluate(() => window.__np.inventory());
const declared = await page.evaluate(() => window.__np.declared());
const openText = await page.evaluate(() => document.body.innerText.replace(/\s*\n\s*/g, ' | ').slice(0, 600));

// ====== PASS B: reload to a clean closed state, then record every frame =====
await page.reload({ waitUntil: "load", timeout: 90000 });
await settle();
await inject();
const trigB = await page.evaluate(f => window.__np.tag(f), cfg.trigger || null);
const universe = await page.evaluate((openPaths) => {
  const uni = [], seen = new Set();
  const add = el => { if (!el || el.nodeType !== 1) return; const p = window.__np.path(el);
    if (seen.has(p)) return; seen.add(p); uni.push(el); };
  add(document.documentElement); add(document.body);
  [...document.body.children].forEach(add);
  document.querySelectorAll('header, nav, main, [class*=header i], [class*=nav i], [class*=menu i], [class*=drawer i], [class*=overlay i], [class*=panel i], [id*=menu i], [id*=nav i]').forEach(add);
  openPaths.forEach(p => { try { const el = document.querySelector(p); if (el) add(el); } catch (e) {} });
  const pos = [];
  document.querySelectorAll('*').forEach(el => { const c = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (c.position === 'fixed' || c.position === 'absolute') {
      if (r.width * r.height > 8000) pos.push([r.width * r.height, el]); }
    // a page wrapper that slides or blurs is usually static-positioned, so
    // position cannot be the filter: take anything that declares the move
    if (r.width * r.height > 20000 && c.transitionDuration !== '0s' &&
        /transform|opacity|filter|clip-path|all/.test(c.transitionProperty))
      pos.push([r.width * r.height, el]);
  });
  pos.sort((a, b) => b[0] - a[0]).slice(0, 55).forEach(x => add(x[1]));
  window.__np.els = uni.slice(0, 130);
  return window.__np.els.map((el, i) => { el.setAttribute('data-np', i);
    return { i, tag: el.tagName, cls: String(el.className || '').slice(0, 70), id: el.id || '', path: window.__np.path(el) }; });
}, openInv.map(o => o.p));

// Record a baseline BEFORE the click. Three of the ten sites run ambient motion
// — a marquee, a looping cylinder of text — that otherwise swamps the gesture.
// The real click time comes from a capture-phase pointerdown, not from the host.
await page.evaluate(() => {
  const w = window.__np; w.samples = []; w.t0 = performance.now(); w.stop = false; w.clickMark = null;
  const mark = () => { if (w.clickMark == null) w.clickMark = performance.now() - w.t0; };
  document.addEventListener('pointerdown', mark, true);
  document.addEventListener('pointerover', mark, true);   // some bars open on hover, not click
  w.strs = [];
  const tick = () => { if (w.stop || w.samples.length > 260) return;
    const t = +(performance.now() - w.t0).toFixed(1);
    w.samples.push([t, w.els.map(e => w.read(e))]);
    w.els.forEach((e, i) => { const v = w.readStr(e, i); if (v !== null) w.strs.push([t, i, v]); });
    requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
});
await page.waitForTimeout(700);
await hit();
await page.waitForTimeout(2400);
const rec = await page.evaluate(() => { window.__np.stop = true;
  return { samples: window.__np.samples, strs: window.__np.strs, clickMark: window.__np.clickMark,
           scrollLock: { htmlOverflow: getComputedStyle(document.documentElement).overflow,
                         bodyOverflow: getComputedStyle(document.body).overflow,
                         bodyPosition: getComputedStyle(document.body).position,
                         bodyTop: getComputedStyle(document.body).top } }; });

await writeFile("nav-out.json", JSON.stringify({
  url: cfg.url, slug: cfg.slug, viewport: [cfg.width || 1440, cfg.height || 900],
  trigger: trig, triggerPassB: trigB, declared, openText,
  closedCount: closedInv.length, openCount: openInv.length,
  appeared: openInv.filter(o => !closedInv.some(c => c.p === o.p)).slice(0, 40),
  universe, samples: rec.samples, strs: rec.strs, clickMark: rec.clickMark, scrollLock: rec.scrollLock, shots,
}));
console.log("TRIGGER:", JSON.stringify(trig));
console.log("frames:", rec.samples.length, " click at", rec.clickMark, "ms  universe:", universe.length,
            " surfaces added by the open:", openInv.length - closedInv.length);
}
