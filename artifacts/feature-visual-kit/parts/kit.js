/* The feature-visual kit. Every builder takes CONTENT as an argument — no part
   assumes what it is showing. Measured defaults come from the dissections; see
   references/feature-visual-language.md for which site each number came from. */

/* ring — one primitive, any payload. skydive uses it three times:
     ring(el, portraits)                                   // hero
     ring(el, toolLogos, {centre: agent, guide: 'dashed'})  // integrations
     ring(el, [...agents, ...tools], {centre: mark, overflow: '+300'})  // team */
export function ring(host, items, opts = {}) {
  const extra = opts.overflow ? 1 : 0;
  const n = items.length + extra;
  const el = document.createElement('div');
  el.className = 'ring';
  el.dataset.guide = opts.guide === 'dashed' ? 'dashed' : 'none';
  el.dataset.shape = opts.shape || 'rounded';
  if (opts.spin === false) el.dataset.spin = 'off';
  el.style.setProperty('--n', n);
  if (opts.r) el.style.setProperty('--r', opts.r);
  if (opts.tile) el.style.setProperty('--tile', opts.tile);
  if (opts.spinSeconds) el.style.setProperty('--spin', opts.spinSeconds + 's');

  const guide = document.createElement('div');
  guide.className = 'ring__guide';
  el.appendChild(guide);

  const track = document.createElement('div');
  track.className = 'ring__track';
  const slot = (i, inner) => {
    const s = document.createElement('div');
    s.className = 'ring__slot';
    s.style.setProperty('--i', i);
    const f = document.createElement('div');
    f.className = 'ring__face';
    if (typeof inner === 'string' && /^(https?:|data:|\/)/.test(inner)) {
      f.style.backgroundImage = `url("${inner}")`;
    } else if (inner instanceof Node) {
      f.appendChild(inner);
    } else {
      f.innerHTML = inner;
    }
    s.appendChild(f);
    return s;
  };
  items.forEach((it, i) => track.appendChild(slot(i, it)));
  if (opts.overflow) {
    const s = slot(items.length, `<span class="ring__overflow">${opts.overflow}</span>`);
    s.querySelector('.ring__face').style.boxShadow = 'none';
    track.appendChild(s);
  }
  el.appendChild(track);

  if (opts.centre) {
    const c = document.createElement('div');
    c.className = 'ring__centre';
    if (opts.centre instanceof Node) c.appendChild(opts.centre);
    else c.innerHTML = opts.centre;
    el.appendChild(c);
  }
  host.appendChild(el);
  return el;
}

/* heldFrame — one frame, payload cycles, chips name the cycle.
   states: [{label, icon, node|html}] */
export function heldFrame(host, states, opts = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'held-frame';
  if (opts.swap) wrap.style.setProperty('--swap', opts.swap);

  const chips = document.createElement('div');
  chips.className = 'held-frame__chips';
  const stage = document.createElement('div');
  stage.className = 'held-frame__stage';
  if (opts.height) stage.style.height = opts.height;

  const payloads = states.map((st, i) => {
    const p = document.createElement('div');
    p.className = 'held-frame__payload';
    if (st.node instanceof Node) p.appendChild(st.node); else p.innerHTML = st.html || '';
    p.dataset.active = String(i === 0);
    stage.appendChild(p);
    return p;
  });

  const buttons = states.map((st, i) => {
    const b = document.createElement('button');
    b.className = 'held-frame__chip';
    b.type = 'button';
    b.setAttribute('aria-selected', String(i === 0));
    b.innerHTML = (st.icon || '') + '<span>' + (st.label || '') + '</span>';
    b.addEventListener('click', () => show(i));
    chips.appendChild(b);
    return b;
  });

  function show(i) {
    payloads.forEach((p, k) => { p.dataset.active = String(k === i); });
    buttons.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
  }

  wrap.append(chips, stage);
  host.appendChild(wrap);
  // auto-cycle only if asked; skydive drives it from scroll position
  if (opts.cycleMs) {
    let i = 0;
    setInterval(() => { i = (i + 1) % states.length; show(i); }, opts.cycleMs);
  }
  return { el: wrap, show };
}

/* accretion — a base surface that gains satellites, newest in focus.
   layers: [{corner:'br', node|html, w, h}] in arrival order */
export function accretion(host, base, layers, opts = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'accretion';
  if (opts.height) wrap.style.height = opts.height;

  const b = document.createElement('div');
  b.className = 'accretion__layer';
  b.dataset.base = 'true';
  if (base instanceof Node) b.appendChild(base); else b.innerHTML = base;
  wrap.appendChild(b);

  const els = layers.map(l => {
    const d = document.createElement('div');
    d.className = 'accretion__layer';
    d.dataset.corner = l.corner || 'br';
    if (l.w) d.style.width = l.w;
    if (l.h) d.style.height = l.h;
    if (l.node instanceof Node) d.appendChild(l.node); else d.innerHTML = l.html || '';
    wrap.appendChild(d);
    return d;
  });

  // step(k) shows layers 0..k and recedes all but the newest, which is what makes
  // the latest arrival read as the subject
  function step(k) {
    els.forEach((d, i) => {
      d.dataset.in = String(i <= k);
      d.dataset.recede = String(i < k);
    });
    b.dataset.recede = String(k >= 0);
  }
  step(-1);
  host.appendChild(wrap);
  return { el: wrap, step, count: els.length };
}
