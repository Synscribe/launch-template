// Render a diff image for every live/clone screenshot pair, so a person can
// LOOK at what differs instead of reading a percentage.
//
// Every real bug in this pipeline was found by looking: the inline-SVG wordmark
// rendering at full size, baseten parsing 6 of 87 rules, every Tailwind `lg:`
// variant being dropped, and cooldock's 44% turning out to be one canvas. The
// numbers said PASS or gave a figure with no cause attached. The picture said
// what was wrong in seconds.
//
// Config: { port, pairs: [{slug, width}] }
const cfg = JSON.parse(await readFile("fidelity-report-config.json"));
const page = await browser.getPage("report");
await page.setViewportSize({ width: 900, height: 1000 });

const stats = [];
for (const { slug, width } of cfg.pairs) {
  await page.goto(`http://127.0.0.1:${cfg.port}/_verify/_diff.html`, { waitUntil: "load", timeout: 30000 });
  const r = await page.evaluate(async ([a, b]) => {
    const load = (s) => new Promise((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = () => rej(new Error("could not load " + s));
      i.src = s;
    });
    let ia, ib;
    try { ia = await load(a); ib = await load(b); } catch (e) { return { err: e.message }; }
    const W = Math.max(ia.width, ib.width), H = Math.max(ia.height, ib.height);
    const grab = (img) => {
      const c = document.createElement("canvas"); c.width = W; c.height = H;
      const x = c.getContext("2d", { willReadFrequently: true });
      x.drawImage(img, 0, 0);
      return x.getImageData(0, 0, W, H).data;
    };
    const da = grab(ia), db = grab(ib);
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    const out = ctx.createImageData(W, H);
    let diff = 0;
    const bands = {};
    for (let i = 0; i < da.length; i += 4) {
      const bad = Math.abs(da[i] - db[i]) > 12 || Math.abs(da[i + 1] - db[i + 1]) > 12
               || Math.abs(da[i + 2] - db[i + 2]) > 12;
      if (bad) {
        diff++;
        const y = Math.floor((i / 4) / W);
        const band = Math.floor(y / 100) * 100;
        bands[band] = (bands[band] || 0) + 1;
      }
      // The matching pixels stay as a washed-out ghost of the live capture so
      // the red marks can be located on the actual design.
      const g = Math.round(((da[i] + da[i + 1] + da[i + 2]) / 3) * 0.3 + 150);
      out.data[i] = bad ? 230 : g;
      out.data[i + 1] = bad ? 20 : g;
      out.data[i + 2] = bad ? 40 : g;
      out.data[i + 3] = 255;
    }
    ctx.putImageData(out, 0, 0);
    document.body.style.margin = "0";
    const im = document.createElement("img");
    im.id = "D"; im.src = c.toDataURL("image/png");
    document.body.appendChild(im);
    await new Promise((res) => { im.onload = res; });
    const worst = Object.entries(bands).sort((x, y) => y[1] - x[1])[0];
    return { pct: (diff / (W * H)) * 100, W, H,
             worstBand: worst ? Number(worst[0]) : null,
             worstShare: worst ? (worst[1] / diff) * 100 : 0 };
  }, [`/_verify/shots/fid-${slug}-${width}-live.png`,
      `/_verify/shots/fid-${slug}-${width}-clone.png`]);

  if (r.err) { console.log(`  FAIL  ${slug} ${width} — ${r.err}`); stats.push({ slug, width, err: r.err }); continue; }
  const el = await page.$("#D");
  await el.screenshot({ path: `fid-${slug}-${width}-diff.png` });
  stats.push({ slug, width, ...r });
  console.log(`  ok    ${slug.padEnd(16)} ${String(width).padStart(4)}px  ${r.pct.toFixed(2)}%  ` +
              `worst band y=${r.worstBand} (${r.worstShare.toFixed(0)}% of the difference)`);
}

console.log("STATS_JSON_START");
console.log(JSON.stringify(stats));
console.log("STATS_JSON_END");
if (stats.length === 0) {
  console.log("\nVERDICT: FAIL — no pairs to diff");
} else if (stats.every((s) => s.err)) {
  console.log("\nVERDICT: FAIL — every pair failed to load");
} else {
  console.log(`\nVERDICT: PASS — ${stats.filter((s) => !s.err).length} diff image(s)`);
}
