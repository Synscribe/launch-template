/* Build a cast ring from any list of items. Items may be image URLs, or
   {src, alt} / {html}. n comes from the list — the measured geometry holds for
   any n because skydive's angles are exactly 360/n apart. */
export function castRing(host, items, opts = {}) {
  const n = items.length;
  const ring = document.createElement('div');
  ring.className = 'cast-ring';
  if (opts.dir === 'reverse') ring.dataset.dir = 'reverse';
  ring.style.setProperty('--n', n);
  // Keep the measured 260px radius unless the caller overrides it. Scaling it
  // with n keeps the gap between tiles constant as n changes.
  if (opts.radius) ring.style.setProperty('--r', opts.radius);
  if (opts.tileW) ring.style.setProperty('--tile-w', opts.tileW);
  if (opts.tileH) ring.style.setProperty('--tile-h', opts.tileH);
  if (opts.spin) ring.style.setProperty('--spin', opts.spin);
  if (opts.size) { ring.style.width = opts.size[0] + 'px'; ring.style.height = opts.size[1] + 'px'; }

  const track = document.createElement('div');
  track.className = 'cast-ring__track';

  items.forEach((item, i) => {
    const tile = document.createElement('div');
    tile.className = 'cast-ring__tile';
    tile.style.setProperty('--i', i);
    const face = document.createElement('div');
    face.className = 'cast-ring__face';
    if (typeof item === 'string') {
      face.style.backgroundImage = `url("${item}")`;
      face.style.backgroundSize = 'cover';
      face.style.backgroundPosition = 'center';
    } else if (item.src) {
      const img = document.createElement('img');
      img.src = item.src; img.alt = item.alt || '';
      face.appendChild(img);
    } else if (item.html) {
      face.innerHTML = item.html;
    }
    tile.appendChild(face);
    track.appendChild(tile);
  });

  ring.appendChild(track);
  host.appendChild(ring);
  return ring;
}
