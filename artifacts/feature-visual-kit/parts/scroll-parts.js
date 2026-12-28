// Scroll-driven parts. Every one takes its content as an argument and its
// numbers from the CSS, so the measured values stay in one place.

// One shared rAF-throttled scroll loop. Four separate scroll listeners each
// calling getBoundingClientRect is how a page starts dropping frames.
const subs = new Set();
let queued = false;
function pump() {
  queued = false;
  for (const fn of subs) fn();
}
function onScroll() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(pump);
}
function subscribe(fn) {
  subs.add(fn);
  if (subs.size === 1) {
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll, { passive: true });
  }
  fn();
  return () => {
    subs.delete(fn);
    if (!subs.size) { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); }
  };
}
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;

/* PULL-BACK. `glassRatio` is the ONLY scale input — the start scale is derived
   from it, because on savvia the two were locked to each other at every sample.
   `near` and `far` are the two payloads; `handoverAt` is the progress where the
   set type gives way to the degraded version. */
export function pullBack(host, { room, near, far, hint,
                                 glassRatio = 0.2043, handoverAt = 0.45,
                                 glassLeft = '39%', glassTop = '38%',
                                 glassAspect = '348 / 189', track } = {}) {
  host.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'pull-back';
  el.style.setProperty('--glass-ratio', glassRatio);
  el.style.setProperty('--glass-left', glassLeft);
  el.style.setProperty('--glass-top', glassTop);
  el.style.setProperty('--glass-aspect', glassAspect);
  // The transform origin must be the glass's own centre, or the room slides
  // sideways as it scales instead of the camera pulling straight back.
  el.style.setProperty('--glass-x', `calc(${glassLeft} + ${glassRatio * 50}%)`);
  el.style.setProperty('--glass-y', `calc(${glassTop} + ${(glassRatio * 100) / (348 / 189) / 2}%)`);
  el.innerHTML =
    '<div class="pull-back__scene">' +
      '<div class="pull-back__room"></div>' +
      '<div class="pull-back__glass">' +
        '<div class="pull-back__payload pull-back__payload--near"></div>' +
        '<div class="pull-back__payload pull-back__payload--far"></div>' +
      '</div>' +
      (hint ? '<div class="pull-back__hint"></div>' : '') +
    '</div>';
  el.querySelector('.pull-back__room').innerHTML = room || '';
  el.querySelector('.pull-back__payload--near').innerHTML = near || '';
  el.querySelector('.pull-back__payload--far').innerHTML = far || '';
  if (hint) el.querySelector('.pull-back__hint').textContent = hint;
  host.appendChild(el);

  const scrub = track || host;
  const stop = subscribe(() => {
    const r = scrub.getBoundingClientRect();
    // 0 when the element's top reaches the viewport top, 1 one viewport later.
    const p = clamp01(-r.top / Math.max(1, r.height - innerHeight || innerHeight));
    el.style.setProperty('--p', p.toFixed(4));
    el.style.setProperty('--handover', clamp01((p - handoverAt) / 0.18).toFixed(3));
  });
  return { el, stop };
}

/* WORD-CORRIDOR. Any text, any number of words. The lit front is `--lit` words
   wide and each word behind it falls by `--step` to the `--dim` floor. */
export function wordCorridor(host, text, { track } = {}) {
  host.innerHTML = '';
  const box = document.createElement('div');
  box.className = 'word-corridor';
  const words = String(text).trim().split(/\s+/);
  box.innerHTML = words
    .map(w => `<span class="word-corridor__w">${w}</span>`)
    .join(' ');
  host.appendChild(box);

  const spans = [...box.querySelectorAll('.word-corridor__w')];
  const cs = getComputedStyle(box);
  const dim = parseFloat(cs.getPropertyValue('--dim'));
  const lit = parseFloat(cs.getPropertyValue('--lit'));
  const step = parseFloat(cs.getPropertyValue('--step'));
  const scrub = track || host;

  const stop = subscribe(() => {
    const r = scrub.getBoundingClientRect();
    const p = clamp01(-r.top / Math.max(1, r.height - innerHeight || innerHeight));
    // The front advances across the words plus the lit width, so the last word
    // still gets its full moment before the section releases.
    const front = p * (spans.length + lit);
    spans.forEach((s, i) => {
      // distance behind the lit front, in words
      const d = front - i;
      let o;
      if (d <= 0) o = dim;                       // not reached yet
      else if (d <= lit) o = 1;                  // inside the lit front
      else o = Math.max(dim, 1 - (d - lit) * step); // trailing off behind it
      s.style.setProperty('--o', o.toFixed(3));
    });
  });
  return { el: box, words: spans.length, stop };
}

/* READING-SPOTLIGHT. A bell on viewport position, with a floor. `rows` is
   [{ index, text }] or plain strings. */
export function readingSpotlight(host, rows, { track } = {}) {
  host.innerHTML = '';
  const box = document.createElement('div');
  box.className = 'reading-spotlight';
  box.innerHTML = rows.map((r, i) => {
    const idx = typeof r === 'string' ? String(i + 1).padStart(2, '0') : r.index;
    const txt = typeof r === 'string' ? r : r.text;
    return '<div class="reading-spotlight__row">' +
             `<span class="reading-spotlight__i">${idx}</span>` +
             `<span class="reading-spotlight__t">${txt}</span></div>`;
  }).join('');
  host.appendChild(box);

  const cs = getComputedStyle(box);
  const floor = parseFloat(cs.getPropertyValue('--floor'));
  const top = parseFloat(cs.getPropertyValue('--peak-top'));
  const bottom = parseFloat(cs.getPropertyValue('--peak-bottom'));
  const falloff = parseFloat(cs.getPropertyValue('--falloff'));
  const texts = [...box.querySelectorAll('.reading-spotlight__t')];

  const stop = subscribe(() => {
    texts.forEach(t => {
      const r = t.getBoundingClientRect();
      const y = r.top + r.height / 2;
      let d = 0;
      if (y < top) d = top - y;
      else if (y > bottom) d = y - bottom;
      const o = floor + (1 - floor) * clamp01(1 - d / falloff);
      t.style.setProperty('--o', o.toFixed(3));
    });
  });
  return { el: box, stop };
}

/* DEPTH-LADDER. Give it a base duration and a depth per layer; the durations
   are computed, never authored. `layers` is [{ depth, html }]. */
export function depthLadder(host, layers, { baseSeconds = 70, height = '320px' } = {}) {
  host.innerHTML = '';
  const box = document.createElement('div');
  box.className = 'depth-ladder';
  box.style.height = height;
  layers.forEach(l => {
    const row = document.createElement('div');
    row.className = 'depth-ladder__layer';
    // duration = base * 100 / depth — grida's 70s base at depth 8 is 875s.
    row.style.setProperty('--dur', (baseSeconds * 100 / l.depth).toFixed(4) + 's');
    row.style.opacity = l.opacity ?? 1;
    row.style.zIndex = Math.round(l.depth);
    // doubled so the -50% translate loops seamlessly
    row.innerHTML = (l.html || '') + (l.html || '');
    box.appendChild(row);
  });
  host.appendChild(box);
  return {
    el: box,
    durations: layers.map(l => +(baseSeconds * 100 / l.depth).toFixed(4))
  };
}
