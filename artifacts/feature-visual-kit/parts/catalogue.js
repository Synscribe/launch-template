// Builders for the multiplicity and surface grammars.

const h = (cls, html, style) => {
  const d = document.createElement('div');
  d.className = cls || '';
  if (style) d.setAttribute('style', style);
  if (html != null) d.innerHTML = html;
  return d;
};

/* SCATTER DECK with grail's shear. `rake` is +1 / 0 / -1; drive it from scroll
   to pass through square exactly when the block is centred. */
export function scatterDeck(host, rows, { rake = 0, perRow = -17 } = {}) {
  host.innerHTML = '';
  const el = h('scatter-deck');
  el.style.setProperty('--per-row', perRow + 'px');
  el.style.setProperty('--rake', rake);
  rows.forEach((r, i) => {
    const row = h('scatter-deck__row', r);
    // offset measured from the MIDDLE row, so the centre row never moves and
    // the block shears around its own axis instead of sliding bodily
    row.style.setProperty('--i', i - (rows.length - 1) / 2);
    el.appendChild(row);
  });
  host.appendChild(el);
  return {
    el,
    setRake(v) { el.style.setProperty('--rake', v); },
    offsets: () => [...el.children].map(c => +getComputedStyle(c).transform.split(',')[4] || 0)
  };
}

/* GRADED ROW — a scale field. Pass the scales, or a count and let it fall off
   geometrically the way grida's does. */
export function gradedRow(host, items, {
  scales, w = 400, hgt = 580, gap = 14, labelIndex = 0
} = {}) {
  host.innerHTML = '';
  const el = h('graded-row');
  el.style.setProperty('--w', w + 'px');
  el.style.setProperty('--h', hgt + 'px');
  el.style.setProperty('--gap', gap + 'px');
  const S = scales || [0.6557, 0.4175, 0.2982, 0.2092, 0.1945];
  items.forEach((it, i) => {
    const s = S[Math.min(i, S.length - 1)];
    const card = h('graded-row__item', it.html || it);
    card.style.setProperty('--s', s);
    // Only the focus card is labelled; the rest are shapes. That is what makes
    // it read as depth rather than as a list you are failing to read.
    if (i === labelIndex && it.label) {
      const lab = h('graded-row__label', it.label,
        'position:absolute;left:0;bottom:-26px;font-size:13px;color:#6f6d66');
      lab.style.setProperty('--labelled', 1);
      card.style.position = 'relative';
      card.appendChild(lab);
    }
    el.appendChild(card);
  });
  host.appendChild(el);
  return { el, scales: S.slice(0, items.length) };
}

export function cascade(host, items, { dx = 38, dy = 26, w = 230, hgt = 150 } = {}) {
  host.innerHTML = '';
  const el = h('cascade');
  el.style.setProperty('--dx', dx + 'px');
  el.style.setProperty('--dy', dy + 'px');
  el.style.height = (hgt + dy * (items.length - 1)) + 'px';
  items.forEach((it, i) => {
    const c = h('cascade__item', it, `width:${w}px;height:${hgt}px`);
    c.style.setProperty('--i', i);
    el.appendChild(c);
  });
  host.appendChild(el);
  return { el, count: items.length };
}

export function mediumTiles(host, items, { cols = 3, ar = '4 / 5', gap = 10 } = {}) {
  host.innerHTML = '';
  const el = h('medium-tiles');
  el.style.setProperty('--cols', cols);
  el.style.setProperty('--gap', gap + 'px');
  items.forEach(it => {
    const wrap = h('');
    const t = h('medium-tiles__t', it.html || it);
    t.style.setProperty('--ar', ar);
    wrap.appendChild(t);
    if (it.caption) wrap.appendChild(h('medium-tiles__cap', it.caption));
    el.appendChild(wrap);
  });
  host.appendChild(el);
  return { el, count: items.length };
}

/* DEVICE with floating chips over skeleton content. `labels` are the only
   legible strings; everything else is a bar. */
export function deviceShot(host, { labels = [], chips = [], rows = 6, width = '100%', hgt = 230 }) {
  host.innerHTML = '';
  const outer = h('', '', 'position:relative;padding:22px 30px');
  const dev = h('device');
  dev.style.width = width;
  dev.style.height = hgt + 'px';
  let body = '<div style="padding:16px 18px;display:grid;gap:11px">';
  for (let i = 0; i < rows; i++) {
    const label = labels[i];
    const w = [92, 74, 86, 61, 80, 68][i % 6];
    body += '<div style="display:flex;gap:10px;align-items:center">' +
      (label ? `<span style="font-size:12px;color:#17181a;white-space:nowrap">${label}</span>` : '') +
      `<div class="skeleton" style="--w:${w}%"></div></div>`;
  }
  body += '</div>';
  dev.innerHTML = '<div class="device__bar">' +
    '<span class="device__dot"></span><span class="device__dot"></span><span class="device__dot"></span>' +
    '</div>' + body;
  outer.appendChild(dev);
  chips.forEach(c => {
    const chip = h('chip', c.text, `left:${c.at[0]}%;top:${c.at[1]}%`);
    outer.appendChild(chip);
  });
  host.appendChild(outer);
  return { el: outer, chips: chips.length };
}

/* TONE-ON-TONE. `cards` is [{ html, recede }] — recede 0..1 mixes the card
   INTO the ground rather than fading it. */
export function toneOnTone(host, { ground = '#ff5924', query, cards = [] }) {
  host.innerHTML = '';
  const el = h('tone-on-tone', '', 'padding:26px 28px;border-radius:14px');
  el.style.setProperty('--ground', ground);
  if (query !== undefined) {
    el.innerHTML =
      '<div class="hairline-field">' +
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2">' +
      '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg>' +
      `<span>${query}</span></div>`;
  }
  const grid = h('', '', 'display:grid;grid-template-columns:repeat(3,1fr);gap:11px;margin-top:22px');
  cards.forEach(c => {
    const card = h('tone-on-tone__card', c.html || c);
    card.style.setProperty('--recede', c.recede ?? 0);
    grid.appendChild(card);
  });
  el.appendChild(grid);
  host.appendChild(el);
  return { el, cards: cards.length };
}

/* FADED CROP — voiceflow's asymmetric mask on the CHILD, not the panel. */
export function fadedCrop(host, inner, { height = 300, pad = 0, bg = '#F6F6F6', radius = 16 } = {}) {
  host.innerHTML = '';
  const panel = h('faded-crop', '',
    `height:${height}px;background:${bg};border-radius:${radius}px;padding:${pad}px`);
  const frag = h('faded-crop__inner', inner, 'height:100%');
  panel.appendChild(frag);
  host.appendChild(panel);
  return { el: panel, inner: frag };
}

export function photoRow(host, items, { cols = 3 } = {}) {
  host.innerHTML = '';
  const el = h('photo-row');
  el.style.setProperty('--cols', cols);
  items.forEach(it => {
    const w = h('');
    w.appendChild(h('photo-row__p', it.html || it));
    if (it.caption) w.appendChild(h('photo-row__c', it.caption));
    el.appendChild(w);
  });
  host.appendChild(el);
  return { el, count: items.length };
}

export function atmosphere(host, content, { a, b, c, height = 240 } = {}) {
  host.innerHTML = '';
  const el = h('atmosphere', content, `min-height:${height}px;border-radius:14px;padding:26px`);
  if (a) el.style.setProperty('--a', a);
  if (b) el.style.setProperty('--b', b);
  if (c) el.style.setProperty('--c', c);
  host.appendChild(el);
  return { el };
}

/* BLEED CIRCLES — deliberately overflows both edges, so the row reads as a
   continuing band rather than a counted set. */
export function bleedCircles(host, items, { d = 180, gap = 22, offset = -60 } = {}) {
  host.innerHTML = '';
  const el = h('bleed-circles', '', `margin-left:${offset}px;margin-right:${offset}px`);
  el.style.setProperty('--d', d + 'px');
  el.style.setProperty('--gap', gap + 'px');
  items.forEach(it => el.appendChild(h('bleed-circles__c', it)));
  host.appendChild(el);
  return { el, count: items.length };
}
