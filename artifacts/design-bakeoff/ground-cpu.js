/*
  ground-cpu.js — the SAME pipeline as ground-shader.js, on Canvas2D.

  Two reasons it exists:
    1. Fallback. Where WebGL is absent the page must still show a treated
       ground, not a raw over-saturated photograph next to the treated ones.
    2. Verification. Headless Chromium has no WebGL at all, so the GLSL path
       cannot be screenshotted in CI. This path can, and it is the same maths,
       so looking at it tells you whether the preset is right.

  Equivalence note for the blur offset. The shader adds `dir * f * blur * 0.5`
  in TEXTURE uv, after the cover inset s:
      uv  = (vUv - .5) * s + .5
      uv' = uv + d   =>   vUv' = vUv + d / s
  so in canvas pixels the same tap is at  x + (d.x / s.x) * w. That division by
  the cover scale is the whole trick; without it the blur length drifts with the
  container's aspect ratio.
*/

export function cpuGround(canvas, src, preset, done) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  let img = null;
  let p = { ...preset };

  function render() {
    if (!img) return;
    // 24 taps per pixel in JS, so this path is resolution-bound: cap the buffer
    // at MAXW and let the browser scale it up. The treatment is a blur and a
    // grain, both of which survive the upscale; a full-res CPU pass does not
    // finish fast enough to be worth it.
    const MAXW = 900;
    const cw = Math.max(1, canvas.clientWidth);
    const ch = Math.max(1, canvas.clientHeight);
    const scale = Math.min(1, MAXW / cw);
    const w = Math.max(1, Math.round(cw * scale));
    const h = Math.max(1, Math.round(ch * scale));
    canvas.width = w;
    canvas.height = h;

    // 1. cover-fit. Same comparison the shader makes, expressed as a source rect.
    const canvasAspect = w / h;
    const texAspect = img.naturalWidth / img.naturalHeight;
    const sx = canvasAspect > texAspect ? 1 : canvasAspect / texAspect;
    const sy = canvasAspect > texAspect ? texAspect / canvasAspect : 1;
    const srcW = img.naturalWidth * sx;
    const srcH = img.naturalHeight * sy;
    ctx.drawImage(
      img,
      (img.naturalWidth - srcW) / 2, (img.naturalHeight - srcH) / 2, srcW, srcH,
      0, 0, w, h
    );

    const src0 = ctx.getImageData(0, 0, w, h);
    const a = src0.data;
    const out = ctx.createImageData(w, h);
    const b = out.data;

    // Precompute the 24 taps, in canvas pixels, with the triangular weight.
    const rad = (p.angle * Math.PI) / 180;
    const dx = Math.cos(rad), dy = Math.sin(rad);
    const taps = [];
    let wsum = 0;
    for (let i = 0; i < 24; i++) {
      const f = (i / 23) * 2 - 1;
      const wt = 1 - Math.abs(f) * 0.7;
      taps.push([
        Math.round((dx * f * p.blur * 0.5 / sx) * w),
        Math.round((dy * f * p.blur * 0.5 / sy) * h),
        wt,
      ]);
      wsum += wt;
    }

    const LR = 0.2126, LG = 0.7152, LB = 0.0722;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let r = 0, g = 0, bl = 0;
        for (let t = 0; t < taps.length; t++) {
          const tp = taps[t];
          // CLAMP_TO_EDGE, exactly as the texture is set up.
          let sxp = x + tp[0]; if (sxp < 0) sxp = 0; else if (sxp >= w) sxp = w - 1;
          let syp = y + tp[1]; if (syp < 0) syp = 0; else if (syp >= h) syp = h - 1;
          const k = (syp * w + sxp) * 4;
          r += a[k] * tp[2]; g += a[k + 1] * tp[2]; bl += a[k + 2] * tp[2];
        }
        r /= wsum * 255; g /= wsum * 255; bl /= wsum * 255;

        const l = r * LR + g * LG + bl * LB;
        r = l + (r - l) * p.sat;
        g = l + (g - l) * p.sat;
        bl = l + (bl - l) * p.sat;

        r = r * (1 - p.lift) + p.lift;
        g = g * (1 - p.lift) + p.lift;
        bl = bl * (1 - p.lift) + p.lift;

        const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
        const n = (s - Math.floor(s) - 0.5) * p.grain;

        const k = (y * w + x) * 4;
        b[k]     = Math.max(0, Math.min(255, (r + n) * 255));
        b[k + 1] = Math.max(0, Math.min(255, (g + n) * 255));
        b[k + 2] = Math.max(0, Math.min(255, (bl + n) * 255));
        b[k + 3] = 255;
      }
    }
    ctx.putImageData(out, 0, 0);
    canvas.dataset.groundReady = "cpu";
    if (done) done();
  }

  img = new Image();
  img.decoding = "async";
  img.onload = render;
  img.onerror = () => console.warn("[ground-cpu] could not load " + src);
  img.src = src;

  let raf = 0;
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(render); };

  return {
    setPreset(next) { p = { ...p, ...next }; schedule(); },
    setSource(nextSrc) { canvas.dataset.groundReady = ""; img.src = nextSrc; },
    redraw: schedule,
    destroy() { cancelAnimationFrame(raf); },
  };
}
