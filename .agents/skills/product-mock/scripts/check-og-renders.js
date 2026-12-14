// Share-card render gate (the invisible-scrim class): for each route, the
// og:image must exist, load at card size, and carry a LEGIBLE text band —
// Satori drops whole layers silently (JSX fragments render nothing), so the
// only honest check samples the pixels where the copy sits.
//
// Config: { "base": "http://localhost:3100", "routes": ["/", "/uses"],
//           "band"?: {x0:0.04,x1:0.55,y0:0.15,y1:0.85},  // where copy sits
//           "mode"?: "light",      // light = paper scrim under dark ink
//           "minMean"?: 0.52,      // band mean luminance floor (light mode)
//           "maxStd"?: 0.24,       // raw photo under text = high variance
//           "expectRotation"?: true } // warn when every card shares pixels
const CFG = JSON.parse(await readFile("og-renders-config.json"));
const BAND = CFG.band || { x0: 0.04, x1: 0.55, y0: 0.15, y1: 0.85 };
const MODE = CFG.mode || "light";
const MIN_MEAN = CFG.minMean ?? 0.52;
const MAX_STD = CFG.maxStd ?? 0.24;

const page = await browser.getPage("ogrender");
await page.goto(CFG.base, { waitUntil: "load" });
await page.waitForTimeout(1000);

let fails = 0;
const hashes = [];

for (const route of CFG.routes) {
  const routeUrl = CFG.base.replace(/\/$/, "") + route;
  await page.goto(routeUrl, { waitUntil: "load" });
  await page.waitForTimeout(800);
  const res = await page.evaluate(async ({ BAND, MODE, MIN_MEAN, MAX_STD }) => {
    const meta = document.querySelector('meta[property="og:image"]');
    if (!meta) return { err: "no og:image meta" };
    // metadataBase makes the meta an absolute PRODUCTION url; against a dev
    // server that cross-origin taints the canvas, so measure the same card
    // from this origin instead
    let u = new URL(meta.content, location.href);
    if (u.origin !== location.origin) u = new URL(u.pathname + u.search, location.origin);
    const src = u.href;
    const img = new Image();
    img.src = src;
    try { await new Promise((ok, no) => { img.onload = ok; img.onerror = no; }); }
    catch { return { err: "og:image failed to load: " + src }; }
    const W = img.naturalWidth, H = img.naturalHeight;
    if (W < 600 || H < 300) return { err: `og:image is ${W}x${H} — not a card` };
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    let d;
    try { d = ctx.getImageData(0, 0, W, H).data; }
    catch { return { err: "canvas tainted — serve the og image same-origin to measure it" }; }
    // luminance stats over the text band
    const xs = Math.floor(W * BAND.x0), xe = Math.floor(W * BAND.x1);
    const ys = Math.floor(H * BAND.y0), ye = Math.floor(H * BAND.y1);
    let n = 0, sum = 0, sum2 = 0;
    for (let y = ys; y < ye; y += 4) {
      for (let x = xs; x < xe; x += 4) {
        const i = (y * W + x) * 4;
        const lum = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
        n++; sum += lum; sum2 += lum * lum;
      }
    }
    const mean = sum / n;
    const std = Math.sqrt(Math.max(0, sum2 / n - mean * mean));
    // coarse pixel hash for the rotation warn
    let h = 0;
    for (let y = 0; y < H; y += Math.floor(H / 8)) {
      for (let x = 0; x < W; x += Math.floor(W / 8)) {
        const i = (y * W + x) * 4;
        h = ((h * 31 + d[i]) * 31 + d[i + 1]) >>> 0;
      }
    }
    const meanOk = MODE === "light" ? mean >= MIN_MEAN : mean <= 1 - MIN_MEAN;
    return { src, W, H, mean: +mean.toFixed(3), std: +std.toFixed(3), meanOk, stdOk: std <= MAX_STD, hash: h };
  }, { BAND, MODE, MIN_MEAN, MAX_STD });

  if (res.err) { fails++; console.log(`FAIL  ${route} — ${res.err}`); continue; }
  hashes.push(res.hash);
  if (res.meanOk && res.stdOk) {
    console.log(`ok    ${route} — ${res.W}x${res.H}, text band mean ${res.mean} std ${res.std}`);
  } else {
    fails++;
    const why = !res.meanOk
      ? `band mean ${res.mean} (${MODE} floor ${MIN_MEAN}) — the scrim is missing or too thin; copy sits on raw photo`
      : `band std ${res.std} > ${MAX_STD} — high-frequency ground under the copy`;
    console.log(`FAIL  ${route} — ${why}`);
  }
}

if (CFG.expectRotation && CFG.routes.length > 2 && new Set(hashes).size === 1) {
  console.log("warn  every route's card renders identical pixels — ground rotation is not happening");
}

console.log(`checked ${CFG.routes.length} route(s); ${fails} failing card(s)`);
// Zero routes printed PASS. Found by preflight-build.sh's first run, 14 Dec
// 2026, against a config whose `routes` had not been filled in yet: "checked 0
// route(s); 0 failing card(s) — VERDICT: PASS". A gate must fail when it
// measured nothing, or an unfilled config certifies the page.
if (CFG.routes.length === 0) {
  console.log("\n  FAIL  no routes to check — an empty route list proves nothing about this site");
  console.log("VERDICT: FAIL");
} else {
  console.log("VERDICT: " + (fails === 0 ? "PASS" : "FAIL"));
}
