// Probe: provoke every component in a manifest and prove it actually moves.
// Written by check-components.sh with __MANIFEST__ substituted in, because
// `dev-browser run` takes no script arguments.
const manifest = __MANIFEST__;
const base = manifest.baseUrl.replace(/\/$/, "");
const results = [];

for (const c of manifest.components) {
  const page = await browser.getPage("cc_" + c.name);
  const errs = [];
  page.on("pageerror", (e) => errs.push("pageerror: " + String(e).slice(0, 140)));
  page.on("console", (m) => {
    // a missing font is a real defect but not an animation failure; keep it separate
    if (m.type() === "error") errs.push(m.text().slice(0, 140));
  });
  const r = { name: c.name, skip: c.skip || null, why: c.why || null, peakTweens: 0, errs };
  try {
    await page.setViewportSize({ width: manifest.width || 1200, height: manifest.height || 800 });
    await page.goto(base + "/" + c.page, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(manifest.settle || 1800);
    r.gsap = await page.evaluate(() => (typeof gsap !== "undefined" ? gsap.version : null));
    console.log(await saveScreenshot(await page.screenshot(), "cc-" + c.name + "-before.png"));

    const p = c.provoke || { type: "scroll" };
    if (p.type === "click") {
      r.target = await page.evaluate((s) => !!document.querySelector(s), p.selector);
      if (r.target) await page.click(p.selector, { force: true, timeout: 8000 });
    } else if (p.type === "key") {
      if (p.focus) await page.evaluate((s) => { const e = document.querySelector(s); if (e) e.focus(); }, p.focus);
      r.target = true;
      await page.keyboard.press(p.key);
    } else if (p.type === "hover") {
      r.target = await page.evaluate((s) => !!document.querySelector(s), p.selector);
      if (r.target) await page.hover(p.selector, { timeout: 8000 });
    } else if (p.type === "drag") {
      // a real pointer drag: Draggable and InertiaPlugin listen for pointer events,
      // so dispatching a synthetic one proves nothing
      const box = await page.evaluate((s) => {
        const e = document.querySelector(s);
        if (!e) return null;
        const b = e.getBoundingClientRect();
        return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
      }, p.selector);
      r.target = !!box;
      if (box) {
        await page.mouse.move(box.x, box.y);
        await page.mouse.down();
        for (let i = 1; i <= 6; i++) {
          await page.mouse.move(box.x + (p.dx || 120) * i / 6, box.y + (p.dy || 0) * i / 6);
          await page.waitForTimeout(30);
        }
        await page.mouse.up();
      }
    } else {
      r.target = true;
      await page.evaluate((y) => window.scrollTo(0, y), p.to || 700);
      if (p.then) { await page.waitForTimeout(500); await page.evaluate((y) => window.scrollTo(0, y), p.then); }
    }

    // sample while the transition should be in flight
    const samples = p.type === "scroll" ? 16 : 12;
    let shotDuring = false;
    for (let i = 0; i < samples; i++) {
      if (!shotDuring && i === 1) {
        shotDuring = true;
        console.log(await saveScreenshot(await page.screenshot(), "cc-" + c.name + "-during.png"));
      }
      const t = await page.evaluate(() =>
        typeof gsap !== "undefined" ? gsap.globalTimeline.getChildren(true, true, true).length : -1
      );
      if (t > r.peakTweens) r.peakTweens = t;
      await page.waitForTimeout(70);
    }
    await page.waitForTimeout(manifest.settle || 1200);
    console.log(await saveScreenshot(await page.screenshot(), "cc-" + c.name + "-after.png"));
  } catch (e) {
    r.fatal = String(e).slice(0, 180);
  }
  results.push(r);
  await page.close();
}
console.log("COMPONENTS_JSON " + JSON.stringify(results));
