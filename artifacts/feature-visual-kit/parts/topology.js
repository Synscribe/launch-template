// Topology parts. Content is always an argument; the measured numbers live in
// topology.css and are read back here only where the geometry needs them.

const VB_W = 440, VB_H = 240;          // telli's measured viewBox
const HUB = { x: VB_W / 2, y: VB_H / 2 }; // and its hub, at the exact centre

/* WIRED HUB. `nodes` is [{ label, at: [xFrac, yFrac], icon }] in 0..1 of the
   box. `leadFrac` is the share of the hub->node distance the FIRST control
   handle sits at — telli's 20-50px on a 440-wide box is ~0.07-0.17, which is
   what makes the wire leave straight and bend late. */
export function wiredHub(host, nodes, { hub, leadFrac = 0.12, jointGap = 8, draw = true } = {}) {
  host.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'wired-hub';

  let paths = '', joints = '';
  nodes.forEach(n => {
    const x = n.at[0] * VB_W, y = n.at[1] * VB_H;
    const dx = x - HUB.x, dy = y - HUB.y;
    const len = Math.hypot(dx, dy) || 1;
    // Stop short of the pill so the joint dot can sit in the gap.
    const ex = x - (dx / len) * jointGap, ey = y - (dy / len) * jointGap;
    // c1 close to the hub => straight departure. c2 near the end on the
    // END's axis => the bend happens late, against the node.
    const c1x = HUB.x + dx * leadFrac, c1y = HUB.y + dy * leadFrac;
    const c2x = ex - (dx / len) * (len * 0.28), c2y = ey;
    paths += `<path class="wired-hub__wire" pathLength="1" d="M${HUB.x} ${HUB.y} C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}"/>`;
    joints += `<circle class="wired-hub__joint" cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="2.6"/>`;
  });

  el.innerHTML =
    `<svg class="wired-hub__svg" viewBox="0 0 ${VB_W} ${VB_H}" preserveAspectRatio="none">${paths}${joints}</svg>` +
    `<div class="wired-hub__hub">${hub || ''}</div>`;

  nodes.forEach(n => {
    const d = document.createElement('div');
    d.className = 'wired-hub__node';
    d.style.left = (n.at[0] * 100) + '%';
    d.style.top = (n.at[1] * 100) + '%';
    d.innerHTML = (n.icon || '') + `<span>${n.label}</span>`;
    el.appendChild(d);
  });
  host.appendChild(el);

  // All wires draw in unison because pathLength normalises them to 1.
  if (draw) {
    el.querySelectorAll('.wired-hub__wire').forEach(p => p.style.setProperty('--draw', '1'));
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.querySelectorAll('.wired-hub__wire').forEach(p => p.style.setProperty('--draw', '0'));
    }));
  }
  return { el, count: nodes.length };
}

/* ARC POINTS. Builds the WHOLE circle and lets the window crop it, because
   biograph's "arc" is a cropped circle. `cycle` is the diameter cycle; its
   length is the period (biograph: 6 values over 24 tiles = four times round). */
export function arcPoints(host, items, {
  r, step = 15, first = 2.3, cycle = [26, 32, 35, 36, 34, 30], centreY
} = {}) {
  host.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'arc-points';
  // Only set what the caller actually passed. A default here as WELL as in the
  // CSS gives the value two homes, and the JS one wins silently — editing the
  // stylesheet then does nothing, which is exactly what happened: the CSS said
  // 6% while this still said -32%, and the ring stayed off the top of the box.
  if (centreY !== undefined) el.style.setProperty('--centre-y', centreY);
  const ring = document.createElement('div');
  ring.className = 'arc-points__ring';
  if (r !== undefined) ring.style.setProperty('--r', r + 'px');

  items.forEach((src, i) => {
    const slot = document.createElement('div');
    slot.className = 'arc-points__slot';
    slot.style.setProperty('--a', (first + i * step) + 'deg');
    const d = cycle[i % cycle.length];
    slot.innerHTML = `<div class="arc-points__tile" style="--d:${d}px">` +
      (src ? `<img src="${src}" alt="">` : '') + '</div>';
    ring.appendChild(slot);
  });
  el.appendChild(ring);
  host.appendChild(el);
  return { el, count: items.length, step,
           radius: parseFloat(getComputedStyle(ring).getPropertyValue('--r')) };
}

/* SEQUENCE. Stacks any blocks with cal.com's 1x20px rule between them. */
export function sequence(host, blocks, { gap = 20 } = {}) {
  host.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'sequence';
  el.style.setProperty('--gap', gap + 'px');
  blocks.forEach((b, i) => {
    const w = document.createElement('div');
    w.style.width = '100%';
    w.innerHTML = b;
    el.appendChild(w);
    if (i < blocks.length - 1) {
      const s = document.createElement('span');
      s.className = 'sequence__link';
      el.appendChild(s);
    }
  });
  host.appendChild(el);
  return { el, links: blocks.length - 1 };
}

/* MARK CLUSTER. Avatars around a central mark, at one radius with a bounded
   jitter so it reads as a crowd rather than a dial. */
export function markCluster(host, items, { mark, r = 120, jitter = 16, size = 34 } = {}) {
  host.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'mark-cluster';
  el.innerHTML = `<div class="mark-cluster__mark">${mark || ''}</div>`;
  const stepA = 360 / items.length;
  items.forEach((src, i) => {
    const a = document.createElement('div');
    a.className = 'mark-cluster__a';
    // deterministic jitter: same input always gives the same cluster
    const j = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
    a.style.setProperty('--a', (i * stepA + (j - 0.5) * stepA * 0.5).toFixed(2) + 'deg');
    a.style.setProperty('--r', (r + (j - 0.5) * 2 * jitter).toFixed(1) + 'px');
    a.style.setProperty('--d', size + 'px');
    a.innerHTML = src ? `<img src="${src}" style="width:100%;height:100%;object-fit:cover" alt="">` : '';
    el.appendChild(a);
  });
  host.appendChild(el);
  return { el, count: items.length };
}

/* STAT. The number is the visual. */
export function stat(host, { n, unit, caption, size = 92, align = 'start' }) {
  host.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'stat';
  el.style.setProperty('--size', size + 'px');
  el.style.setProperty('--align', align);
  el.innerHTML =
    `<div class="stat__n">${n}${unit ? `<span class="stat__u">${unit}</span>` : ''}</div>` +
    (caption ? `<div class="stat__c">${caption}</div>` : '');
  host.appendChild(el);
  return { el };
}
