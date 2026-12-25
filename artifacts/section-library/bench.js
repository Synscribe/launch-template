(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rate() { return parseFloat(root.style.getPropertyValue('--speed')) || 1; }
  var speed = document.getElementById('speed'), out = document.getElementById('speedOut');
  speed.addEventListener('input', function () { root.style.setProperty('--speed', speed.value); out.textContent = speed.value + '×'; });
  document.addEventListener('click', function (e) { if (e.target.closest('.stage a[href="#"]')) e.preventDefault(); });

  /* 03 — split the headline into letters, keeping whole words together so a line never breaks mid-word */
  document.querySelectorAll('[data-split]').forEach(function (h) {
    var words = h.textContent.trim().split(/\s+/), total = h.textContent.replace(/\s+/g, '').length, k = 0;
    h.setAttribute('aria-label', h.textContent.trim());
    h.textContent = '';
    words.forEach(function (w, wi) {
      var wd = document.createElement('span'); wd.className = 'wd'; wd.setAttribute('aria-hidden', 'true');
      w.split('').forEach(function (c) {
        var s = document.createElement('span'); s.className = 'ch'; s.textContent = c;
        s.style.setProperty('--t', (total > 1 ? k / (total - 1) : 0).toFixed(4)); k++;
        wd.appendChild(s);
      });
      h.appendChild(wd);
      if (wi < words.length - 1) h.appendChild(document.createTextNode(' '));
    });
  });

  /* stat band — the count is the one thing CSS cannot do */
  function count(spec) {
    spec.querySelectorAll('[data-count]').forEach(function (el) {
      var target = +el.getAttribute('data-count'), t0 = null, dur = 2000 * rate();
      cancelAnimationFrame(el.__raf);
      if (reduce) { el.textContent = target; return; }
      el.textContent = '0';
      el.__raf = requestAnimationFrame(function step(t) {
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) el.__raf = requestAnimationFrame(step);
      });
    });
  }
  /* reserve each figure's final width before it ever counts */
  document.querySelectorAll('[data-count]').forEach(function (el) { el.style.minWidth = el.getAttribute('data-count').length + 'ch'; });

  /* entrances: arm, then play once when the stage is in view */
  var players = [].slice.call(document.querySelectorAll('[data-hero="blur"], [data-hero="lines"], [data-hero="chars"], [data-stat], [data-logos="line"], [data-logos="rule"], [data-cards="trust"], [data-faq="dense"]'));
  function play(spec) {
    spec.removeAttribute('data-play');
    void spec.offsetWidth;                       // let the armed state paint before it is released
    requestAnimationFrame(function () { spec.setAttribute('data-play', ''); if (spec.hasAttribute('data-stat')) count(spec); });
  }
  players.forEach(function (spec) {
    spec.setAttribute('data-armed', '');
    var once = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { play(spec); once.disconnect(); } });
    }, { threshold: 0.5 });
    once.observe(spec.querySelector('.stage'));
    var b = spec.querySelector('[data-replay]');
    if (b) b.addEventListener('click', function () { play(spec); });
  });
  document.getElementById('replayAll').addEventListener('click', function () { players.forEach(play); });

  /* 04 — the product panel follows the scroll, half a second behind */
  document.querySelectorAll('[data-hero="grow"]').forEach(function (spec) {
    var sc = spec.querySelector('.gr-scroll'), win = spec.querySelector('.pg-win'), cur = 0, want = 0, last = 0, raf = 0;
    function tick(t) {
      var dt = Math.min(64, t - (last || t)); last = t;
      // an exponential follow that closes ~95% of the gap in 0.5s
      cur += (want - cur) * (reduce ? 1 : 1 - Math.exp(-dt / (167 * rate())));
      if (Math.abs(want - cur) < 0.0005) cur = want;
      win.style.setProperty('--g', (0.5 + 0.5 * cur).toFixed(4));
      raf = cur === want ? 0 : requestAnimationFrame(tick);
    }
    sc.addEventListener('scroll', function () {
      want = Math.max(0, Math.min(1, sc.scrollTop / (sc.scrollHeight - sc.clientHeight)));
      if (!raf) { last = 0; raf = requestAnimationFrame(tick); }
    }, { passive: true });
  });

  /* 05 · 06 — one driver. Each kind turns the same scroll position into something different. */
  var PAL = [[247,246,243], [23,23,26], [217,210,197]];   // each section's background
  function mix(a, b, t) { return 'rgb(' + a.map(function (v, k) { return Math.round(v + (b[k] - v) * t); }).join(',') + ')'; }
  document.querySelectorAll('[data-tr]').forEach(function (spec) {
    var kind = spec.getAttribute('data-tr'), sc = spec.querySelector('.tr-scroll'), pinEl = spec.querySelector('.tr-pin');
    var secs = [].slice.call(spec.querySelectorAll('.tr-sec')), stage = spec.querySelector('.stage');
    var edges = [];
    if (kind === 'pixel') {
      // a fixed scatter, so the seam looks the same on every visit and in every screenshot
      var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      secs.slice(1).forEach(function (sec, n) {
        var el = document.createElement('div'), cells = [];
        el.className = 'tr-edge'; el.setAttribute('aria-hidden', 'true');
        el.style.setProperty('--px', 'rgb(' + PAL[n + 1].join(',') + ')');
        for (var row = 3; row >= 0; row--) for (var col = 0; col < 20; col++) {      // grid order is top row first
          var cell = document.createElement('i'); el.appendChild(cell); cells.push({ el: cell, row: row, r: rnd() });
        }
        pinEl.appendChild(el); edges.push({ el: el, cells: cells });
      });
    }
    function draw() {
      var pos = sc.scrollTop / sc.clientHeight, u = stage.clientWidth / 1440;      // pos runs 0 … 2
      secs.forEach(function (s, i) {
        var pin = Math.max(0, Math.min(1, pos - (i - 1)));    // this section arriving: 0 → 1
        var out = Math.max(0, Math.min(1, pos - i));          // this section being left: 0 → 1
        var tf = '', dim = 0, clip = '', radius = '';
        if (kind === 'columns' && i > 0) {
          // five columns rise from the bottom, each a tenth of the hand-over behind the last
          var pts = ['0% 100%'];
          for (var k = 0; k < 5; k++) {
            var h = Math.max(0, Math.min(1, (pin * 1.4 - k * 0.1)));
            h = 1 - Math.pow(1 - h, 3);
            pts.push((k * 20) + '% ' + ((1 - h) * 100).toFixed(2) + '%', ((k + 1) * 20) + '% ' + ((1 - h) * 100).toFixed(2) + '%');
          }
          pts.push('100% 100%');
          clip = 'polygon(' + pts.join(',') + ')';
        } else if (kind === 'pixel') {
          tf = 'translateY(' + ((i - pos) * 100).toFixed(3) + '%)';          // plain scrolling
          if (i > 0) {
            var edge = edges[i - 1], H = sc.clientHeight, bandH = edge.el.offsetHeight;
            edge.el.style.transform = 'translateY(' + ((i - pos) * H - bandH).toFixed(1) + 'px)';
            // row 0 touches the seam and is solid by 45% of the rise; each row above lags and the top one never fills
            edge.cells.forEach(function (cell) {
              var cover = Math.max(0, Math.min(1, pin * 2.2 - cell.row * 0.45));
              cell.el.style.opacity = reduce ? 0 : Math.max(0, Math.min(1, (cover - cell.r) * 6)).toFixed(2);
            });
          }
        }
        s.style.transform = tf; s.style.clipPath = clip; s.style.borderRadius = radius;
        s.style.setProperty('--dim', dim.toFixed(3));
      });
    }
    sc.addEventListener('scroll', function () { requestAnimationFrame(draw); }, { passive: true });
    window.addEventListener('resize', draw);
    draw();
    /* Play: scroll it for the reader, two seconds a hand-over, so the four can be compared without a mouse */
    var run = 0;
    spec.querySelector('[data-autoplay]').addEventListener('click', function () {
      var id = ++run, max = sc.scrollHeight - sc.clientHeight, t0 = null, dur = 4400 * rate();
      sc.scrollTop = 0;
      requestAnimationFrame(function step(t) {
        if (id !== run) return;
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / dur), leg = Math.min(1, Math.floor(p * 2)), q = p * 2 - leg;
        q = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;       // ease in and out of each hand-over
        sc.scrollTop = max * (leg + q) / 2;
        if (p < 1) requestAnimationFrame(step);
      });
    });
    sc.addEventListener('wheel', function () { run++; }, { passive: true });     // the reader's hand takes over
  });

  /* 08 — stacked step panels. The scroll is the clock for everything: the card being
     left shrinks and fades, and each panel's own animation runs across 1.4 screens. */
  document.querySelectorAll('[data-how="stack"]').forEach(function (spec) {
    var sc = spec.querySelector('.hw-scroll'), cards = [].slice.call(spec.querySelectorAll('.hw-card'));
    function clamp(v) { return Math.max(0, Math.min(1, v)); }
    function draw() {
      var H = sc.clientHeight, y = sc.scrollTop, phone = window.innerWidth < 1024;
      cards.forEach(function (card, i) {
        var unit = 2.2 * H, t = y / unit - i;                              // this step's own timeline, in steps
        var u = clamp((t - 0.6) / 0.8), e = 1 - Math.cos(u * Math.PI / 2);   // sine-in
        var last = i === cards.length - 1;
        card.style.transform = last ? '' : 'scale(' + (1 - (phone ? 0.3 : 0.1) * e).toFixed(4) + ')';
        card.style.opacity = last || reduce ? '' : (1 - e).toFixed(3);
        var v = reduce ? 1 : clamp((y - (i * unit - 0.25 * H)) / (1.4 * H));  // the panel's own progress
        var vis = card.querySelector('[data-vis]'), kind = vis.getAttribute('data-vis');
        if (kind === 'rows') {
          var rs = vis.querySelectorAll('.hv__row'), n = 0;
          rs.forEach(function (r, k) { var o = clamp(v * 7 - (k + 0.6)); r.style.setProperty('--o', o.toFixed(2)); if (o > 0.5) n++; });
          vis.querySelector('[data-rows]').textContent = n + (n === 1 ? ' row' : ' rows');
        } else if (kind === 'map') {
          vis.querySelectorAll('path').forEach(function (p, k) { p.style.setProperty('--d', (1 - clamp(v * 2.2 - k * 0.3)).toFixed(3)); });
        } else {
          vis.querySelector('[data-clip]').setAttribute('width', (700 * v).toFixed(1));
          vis.querySelector('[data-num]').textContent = (12.4 * v).toFixed(1);
          vis.querySelector('[data-mark]').setAttribute('opacity', clamp((v - 0.45) / 0.25).toFixed(2));
          vis.querySelector('[data-second]').setAttribute('opacity', (0.3 * clamp((v - 0.55) / 0.35)).toFixed(2));
        }
      });
    }
    sc.addEventListener('scroll', function () { requestAnimationFrame(draw); }, { passive: true });
    window.addEventListener('resize', draw);
    draw();
    var run = 0;
    spec.querySelector('[data-autoplay]').addEventListener('click', function () {
      var id = ++run, max = sc.scrollHeight - sc.clientHeight, t0 = null, dur = 11000 * rate();
      sc.scrollTop = 0;
      requestAnimationFrame(function step(t) {
        if (id !== run) return;
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / dur);
        sc.scrollTop = max * p;                                             // a steady hand, so the scrubbed panels read as scrubbed
        if (p < 1) requestAnimationFrame(step);
      });
    });
    sc.addEventListener('wheel', function () { run++; }, { passive: true });
  });

  /* 09 — step panels with a running label. Three things watch the scroll: the panel's
     one-time entrance, the label for the step under the 96px line, and the scene, which
     runs while the panel is in the middle of the screen and loops after a rest. */
  document.querySelectorAll('[data-how="label"]').forEach(function (spec) {
    var sc = spec.querySelector('.hw-scroll'), stage = spec.querySelector('.stage');
    var panels = [].slice.call(spec.querySelectorAll('.sp-panel')), labels = spec.querySelectorAll('.sp-side span');
    var SCENE = 3000, REST = 3000;
    spec.setAttribute('data-armed', '');
    panels.forEach(function (p) {
      p.__timer = 0; p.__paused = false;
      p.querySelector('[data-pause]').addEventListener('click', function () {
        p.__paused = !p.__paused;
        p.classList.toggle('is-paused', p.__paused);
        this.textContent = p.__paused ? 'Play' : 'Pause';
        clearTimeout(p.__timer);
        if (!p.__paused && p.classList.contains('is-live')) loop(p);
      });
    });
    function loop(p) {
      clearTimeout(p.__timer);
      p.__timer = setTimeout(function () {
        if (p.__paused || !p.__mid) return;
        p.classList.remove('is-live'); void p.offsetWidth; p.classList.add('is-live');     // restart every CSS animation in the scene
        loop(p);
      }, (SCENE + REST) * rate());
    }
    function check() {
      var r0 = sc.getBoundingClientRect(), H = r0.height, u = stage.clientWidth / 1440, line = 96 * u, active = 0;
      panels.forEach(function (p, i) {
        var r = p.getBoundingClientRect(), top = r.top - r0.top, bottom = r.bottom - r0.top;
        if (top < H * 0.96) p.classList.add('is-in');                         // one-time entrance
        if (top <= line + 1) active = i;                                      // the label follows the 96px line
        var mid = top < H * 0.65 && bottom > H * 0.35;                         // the middle 30% of the screen
        if (mid && !p.__mid) { p.__mid = true; if (!reduce && !p.__paused) { p.classList.add('is-live'); loop(p); } else p.classList.add('is-live'); }
        if (!mid && p.__mid) { p.__mid = false; clearTimeout(p.__timer); }
      });
      labels.forEach(function (l, i) { l.classList.toggle('on', i === active); });
    }
    sc.addEventListener('scroll', function () { requestAnimationFrame(check); }, { passive: true });
    window.addEventListener('resize', check);
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) check(); }, { threshold: 0.2 }).observe(stage);
  });

  /* 10 — pinned sideways steps, ported from Folkfold's page script: the scroll through the
     pinned section becomes sideways travel, and a step's panel plays when it is centred. */
  document.querySelectorAll('[data-how="side"]').forEach(function (spec) {
    var sc = spec.querySelector('.hw-scroll'), pin = spec.querySelector('.hs-pin'), track = spec.querySelector('.hs-track');
    var progs = [].slice.call(spec.querySelectorAll('.hs-prog i')), steps = [].slice.call(spec.querySelectorAll('.hs-step')), lastActive = -1;
    function countTo(el, target, o) {
      var dur = (o.dur || 850) * rate(), s0 = null;
      requestAnimationFrame(function st(ts) {
        if (s0 === null) s0 = ts;
        var p = Math.min(1, (ts - s0) / dur), v = target * (1 - Math.pow(1 - p, 3));
        var str = o.dec ? v.toFixed(o.dec) : String(Math.round(v));
        if (o.comma) str = str.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        el.textContent = (o.pre || '') + str + (o.suf || '');
        if (p < 1) requestAnimationFrame(st);
      });
    }
    function reveal(els, d0, dstep, rise) {
      els.forEach(function (el) { el.style.transition = 'none'; el.style.opacity = '0'; if (rise) el.style.transform = 'translateY(7px)'; });
      els.forEach(function (el, k) { setTimeout(function () { el.style.transition = 'opacity .42s ease, transform .42s ease'; el.style.opacity = '1'; el.style.transform = 'none'; }, (d0 + k * dstep) * rate()); });
    }
    function playStep(i) {
      if (reduce) return;
      var m = steps[i], n = m.querySelector('[data-n]'), st = m.querySelector('[data-status]');
      if (i === 0) {
        st.textContent = '● uploading…';
        reveal([].slice.call(m.querySelectorAll('.hs-lv')), 180, 160, true);
        countTo(n, 1284, { comma: true, dur: 1100 });
        setTimeout(function () { st.textContent = '● parsed · 1,284 rows'; }, 1150 * rate());
      } else if (i === 1) {
        reveal([].slice.call(m.querySelectorAll('.map')), 220, 240, false);
        countTo(n, 50000, { comma: true, dur: 1100 });
      } else {
        [].slice.call(m.querySelectorAll('.hs-lv b')).forEach(function (b, k) {
          var v = parseFloat(b.getAttribute('data-v') || (b.setAttribute('data-v', b.textContent.replace(/[^\d.]/g, '')), b.getAttribute('data-v'))) || 0;
          setTimeout(function () { countTo(b, v, { dec: 2, pre: '+ $', suf: 'M', dur: 600 }); }, k * 90 * rate());
        });
        setTimeout(function () { countTo(n, 2.7, { dec: 1, pre: '$', suf: 'M', dur: 900 }); }, 560 * rate());
      }
    }
    function onScroll() {
      var vh = sc.clientHeight, total = Math.max(1, pin.offsetHeight - vh), prog = Math.min(1, Math.max(0, sc.scrollTop / total));
      track.style.transform = 'translate3d(' + (-prog * (track.scrollWidth - sc.clientWidth)).toFixed(1) + 'px,0,0)';
      var n = progs.length, centred = Math.round(prog * (n - 1)), d = Math.abs(prog - centred / (n - 1));
      progs.forEach(function (el, i) { el.classList.toggle('on', i <= centred); });
      if (d < 0.1 && centred !== lastActive) { lastActive = centred; playStep(centred); }
      else if (d > 0.22 && lastActive !== -1) lastActive = -1;
    }
    sc.addEventListener('scroll', function () { requestAnimationFrame(onScroll); }, { passive: true });
    window.addEventListener('resize', onScroll);
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) { lastActive = -1; onScroll(); } }, { threshold: 0.5 }).observe(spec.querySelector('.stage'));
    var run = 0;
    spec.querySelector('[data-autoplay]').addEventListener('click', function () {
      var id = ++run, max = sc.scrollHeight - sc.clientHeight, t0 = null, legs = 2, hold = 1900, move = 1500;
      sc.scrollTop = 0; lastActive = -1; onScroll();
      requestAnimationFrame(function step(t) {
        if (id !== run) return;
        if (t0 === null) t0 = t;
        var el = (t - t0) / rate(), leg = Math.floor(el / (hold + move)), within = el - leg * (hold + move);
        if (leg >= legs) { sc.scrollTop = max; return; }
        var q = Math.max(0, Math.min(1, (within - hold) / move)); q = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
        sc.scrollTop = max * (leg + q) / legs;                    // rest on each step long enough for its panel to play
        requestAnimationFrame(step);
      });
    });
    sc.addEventListener('wheel', function () { run++; }, { passive: true });
  });

  /* 11 — the middle card builds a graph on a ten-state clock, only while it is in view */
  document.querySelectorAll('[data-cards="graph"]').forEach(function (spec) {
    var stage = spec.querySelector('.stage'), gr = spec.querySelector('.gr'), dot = gr.querySelector('.dot');
    var chips = [].slice.call(gr.querySelectorAll('[data-node]')), spokes = [].slice.call(gr.querySelectorAll('[data-spoke]')), links = [].slice.call(gr.querySelectorAll('[data-link]'));
    var DELAY = [300, 420, 420, 420, 420, 420, 420, 700, 2400, 350], state = 0, timer = 0, inView = false;
    spec.setAttribute('data-armed', '');
    function render() {
      chips.forEach(function (c, i) { c.classList.toggle('on', state > i && state < 10); });
      spokes.forEach(function (l, i) { l.classList.toggle('on', state > i); });
      links.forEach(function (l) { l.classList.toggle('on', state >= 7 && state <= 9); });
      gr.classList.toggle('linked', state >= 7 && state <= 9);
      gr.style.opacity = state === 9 ? '0' : '1';
      if (state >= 1 && state <= 6 && !reduce) {              // the dot runs from the new label to the hub
        var c = chips[state - 1];
        dot.animate([{ left: c.style.left, top: c.style.top, opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.8 }, { left: '50%', top: '50%', opacity: 0 }],
          { duration: 380 * rate(), delay: 50 * rate(), easing: 'ease-in' });
      }
    }
    function tick() {
      clearTimeout(timer);
      if (!inView || reduce) return;
      timer = setTimeout(function () { state = (state + 1) % 10; render(); tick(); }, DELAY[state] * rate());
    }
    if (reduce) { state = 8; render(); }
    new IntersectionObserver(function (es) {
      inView = es[0].isIntersecting;
      if (inView) { spec.setAttribute('data-play', ''); tick(); } else clearTimeout(timer);    // leaving keeps the state; coming back resumes it
    }, { threshold: 0.4 }).observe(stage);
    spec.querySelector('[data-replay]').addEventListener('click', function () {
      spec.removeAttribute('data-play'); void spec.offsetWidth; requestAnimationFrame(function () { spec.setAttribute('data-play', ''); });
      state = 0; render(); tick();
    });
  });

  /* 12 — the carousel: arrows move one card, a drag moves the row, both land on a card */
  document.querySelectorAll('[data-cards="carousel"]').forEach(function (spec) {
    var view = spec.querySelector('.cd-view'), track = spec.querySelector('.cd-track'), cards = track.children;
    var prev = spec.querySelector('[data-prev]'), next = spec.querySelector('[data-next]'), index = 0, x = 0;
    function step() { return cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left; }
    function last() { return Math.max(0, Math.ceil((track.scrollWidth - view.clientWidth) / step())); }
    function go(i, animate) {
      index = Math.max(0, Math.min(last(), i)); x = -index * step();
      track.classList.toggle('go', animate !== false);
      track.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
      prev.disabled = index === 0; next.disabled = index === last();
    }
    prev.addEventListener('click', function () { go(index - 1); });
    next.addEventListener('click', function () { go(index + 1); });
    var down = null;
    view.addEventListener('pointerdown', function (e) { down = { x: e.clientX, start: x, moved: false }; });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var d = e.clientX - down.x;
      if (!down.moved && Math.abs(d) < 10) return;                       // a click is not a drag until it has travelled 10px
      down.moved = true; view.classList.add('drag'); track.classList.remove('go');
      track.style.transform = 'translate3d(' + (down.start + d).toFixed(1) + 'px,0,0)';
    });
    window.addEventListener('pointerup', function (e) {
      if (!down) return;
      if (down.moved) go(Math.round(-(down.start + e.clientX - down.x) / step()));
      view.classList.remove('drag'); down = null;
    });
    window.addEventListener('resize', function () { go(index, false); });
    new IntersectionObserver(function (es) { spec.classList.toggle('is-off', !es[0].isIntersecting); }, { threshold: 0.05 }).observe(view);
    go(0, false);
  });

  /* 13 — each card plays its short demo when a third of it is on screen, rests, and plays again */
  document.querySelectorAll('[data-cards="play"]').forEach(function (spec) {
    var arts = [].slice.call(spec.querySelectorAll('.cd-art')), REST = 2400;
    function play(a) {
      clearTimeout(a.__t);
      a.classList.remove('is-live'); void a.offsetWidth; a.classList.add('is-live');
      if (!reduce) a.__t = setTimeout(function () { if (a.__in) play(a); }, (1670 + REST) * rate());
    }
    arts.forEach(function (a) {
      new IntersectionObserver(function (es) {
        a.__in = es[0].isIntersecting;
        if (a.__in) play(a); else clearTimeout(a.__t);
      }, { threshold: 0.35 }).observe(a);
    });
    spec.querySelector('[data-replay]').addEventListener('click', function () { arts.forEach(play); });
  });

  /* 14 — the three cards open in turn by themselves; the pointer does nothing */
  document.querySelectorAll('[data-cards="reveal"]').forEach(function (spec) {
    var stage = spec.querySelector('.stage'), arts = [].slice.call(spec.querySelectorAll('.rv-art'));
    var TURN = 3400, at = -1, timer = 0, inView = false;
    function show(i) { arts.forEach(function (a, k) { a.classList.toggle('is-open', k === i); }); }
    function tick(wait) {
      clearTimeout(timer);
      if (!inView || reduce) return;
      timer = setTimeout(function () { at = (at + 1) % arts.length; show(at); tick(TURN); }, wait * rate());
    }
    if (reduce) arts.forEach(function (a) { a.classList.add('is-open'); });
    new IntersectionObserver(function (es) {
      inView = es[0].isIntersecting; spec.classList.toggle('is-off', !inView);
      if (inView) tick(500); else clearTimeout(timer);
    }, { threshold: 0.4 }).observe(stage);
    spec.querySelector('[data-replay]').addEventListener('click', function () { at = -1; show(-1); tick(300); });
  });

  /* 15 — the diagrams only run while the grid is on screen */
  document.querySelectorAll('[data-cards="grid"]').forEach(function (spec) {
    new IntersectionObserver(function (es) { spec.classList.toggle('is-off', !es[0].isIntersecting); }, { threshold: 0.05 }).observe(spec.querySelector('.stage'));
  });

  /* 16 — the arc lies flat at the foot of the hero and stands up over the first 700 design pixels of scroll */
  document.querySelectorAll('[data-arc]').forEach(function (spec) {
    var sc = spec.querySelector('.ar-scroll'), box = spec.querySelector('.ar-box'), stage = spec.querySelector('.stage');
    var cur = 0, raf = 0, run = 0;
    function target() { return Math.max(0, Math.min(1, sc.scrollTop / (700 * stage.clientWidth / 1440))); }
    function paint() { box.style.transform = 'rotateX(' + (72 * (1 - cur)).toFixed(2) + 'deg) scaleY(' + (1 + 0.15 * cur).toFixed(4) + ')'; }
    function frame() {
      var t = target();
      cur = reduce || Math.abs(t - cur) < 0.001 ? t : cur + (t - cur) * 0.16;      // catches up with the scroll, as the source's spring does
      paint();
      raf = cur === t ? 0 : requestAnimationFrame(frame);
    }
    sc.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(frame); }, { passive: true });
    window.addEventListener('resize', function () { if (!raf) raf = requestAnimationFrame(frame); });
    paint();
    spec.querySelector('[data-autoplay]').addEventListener('click', function () {
      var id = ++run, max = sc.scrollHeight - sc.clientHeight, t0 = null, dur = 4200 * rate();
      sc.scrollTop = 0;
      requestAnimationFrame(function step(t) {
        if (id !== run) return;
        if (t0 === null) t0 = t;
        var q = Math.min(1, (t - t0) / dur);
        sc.scrollTop = max * q;
        if (q < 1) requestAnimationFrame(step);
      });
    });
    sc.addEventListener('wheel', function () { run++; }, { passive: true });
  });

  /* 17 — figures roll and stems rise once, when half the block is in view */
  document.querySelectorAll('[data-roll]').forEach(function (spec) {
    if (reduce) return;                                    // the page is already in its finished state
    spec.setAttribute('data-armed', '');
    function play() { spec.removeAttribute('data-play'); void spec.offsetWidth; requestAnimationFrame(function () { spec.setAttribute('data-play', ''); }); }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(spec.querySelector('.stage'));
    spec.querySelector('[data-replay]').addEventListener('click', play);
  });

  /* 16 — the glow takes its colours from the hero picture: the bottom edge gives the outer one */
  document.querySelectorAll('[data-arc]').forEach(function (spec) {
    var cv = spec.querySelector('.ar-art'), ctx = cv.getContext('2d', { willReadFrequently: true });
    var ART = { meadow: ['#8a6a52', '#56648a', '#2f4a2a', '#25401f'], shore: ['#3f5f95', '#7f9fc0', '#c9a56a', '#1f6f80'], dusk: ['#2b2350', '#7a3f7a', '#c8643c', '#7a2f3a'] };
    function hsl(r, g, b) { r /= 255; g /= 255; b /= 255; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, h = 0, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
      if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(h * 60 + 360) % 360, s, l]; }
    function hex(h, s) { var c = s * 0.5 * 2 * 0.5, a = s * 0.5, f = function (n) { var k = (n + h / 30) % 12, v = 0.5 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return ('0' + Math.round(v * 255).toString(16)).slice(-2); }; return '#' + f(0) + f(8) + f(4); }
    function band(y0, y1) {                                      // average colour of a horizontal slice of the art
      var d = ctx.getImageData(0, Math.floor(cv.height * y0), cv.width, Math.max(1, Math.floor(cv.height * (y1 - y0)))).data, r = 0, g = 0, b = 0, n = d.length / 4;
      for (var i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
      return hsl(r / n, g / n, b / n);
    }
    function sat(s) { return Math.max(0.32, Math.min(0.45, s)); }
    function read() {
      var foot = band(0.9, 1), best = null;
      for (var k = 0; k < 9; k++) { var c = band(k / 10, (k + 1) / 10), away = Math.abs(((c[0] - foot[0] + 540) % 360) - 180); if (away >= 40 && c[1] > 0.12 && (!best || c[1] > best[1])) best = c; }
      var g1 = hex(foot[0], sat(foot[1])), g2 = best ? hex(best[0], sat(best[1])) : hex((foot[0] + 290) % 360, sat(foot[1]));
      spec.style.setProperty('--g1', g1); spec.style.setProperty('--g2', g2);
      [g1, g2].forEach(function (c, i) { spec.querySelector('[data-sw="' + (i + 1) + '"]').style.background = c; spec.querySelector('[data-hex="' + (i + 1) + '"]').textContent = c; });
    }
    function flat(name) {
      var st = ART[name], gr = ctx.createLinearGradient(0, 0, 0, cv.height);
      gr.addColorStop(0, st[0]); gr.addColorStop(0.36, st[1]); gr.addColorStop(0.52, st[2]); gr.addColorStop(0.6, st[2]); gr.addColorStop(0.72, st[3]); gr.addColorStop(1, st[3]);
      ctx.fillStyle = gr; ctx.fillRect(0, 0, cv.width, cv.height); read();
      spec.querySelectorAll('[data-art]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-art') === name)); });
      spec.querySelector('.ar-ph').hidden = false;
    }
    spec.querySelectorAll('[data-art]').forEach(function (b) { b.addEventListener('click', function () { flat(b.getAttribute('data-art')); }); });
    spec.querySelector('[data-art-file]').addEventListener('change', function (e) {
      var file = e.target.files[0]; if (!file) return;
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {                                 // drawn to cover the hero, as background-size: cover would
        var k = Math.max(cv.width / img.width, cv.height / img.height), w = img.width * k, h = img.height * k;
        ctx.drawImage(img, (cv.width - w) / 2, cv.height - h, w, h); URL.revokeObjectURL(url); read();
        spec.querySelectorAll('[data-art]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        spec.querySelector('.ar-ph').hidden = true;
      };
      img.src = url;
    });
    flat('meadow');
  });

  /* 18–20 — hero-to-next handovers: the scroll inside the stage, in design pixels, drives everything */
  function handover(kind, draw) {
    document.querySelectorAll('[data-h2n="' + kind + '"]').forEach(function (spec) {
      var sc = spec.querySelector('.hn-scroll'), stage = spec.querySelector('.stage'), raf = 0, run = 0;
      function frame() { raf = 0; draw(spec, sc.scrollTop / (stage.clientWidth / 1440)); }
      sc.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(frame); }, { passive: true });
      window.addEventListener('resize', frame);
      frame();
      spec.querySelector('[data-autoplay]').addEventListener('click', function () {
        var id = ++run, max = sc.scrollHeight - sc.clientHeight, t0 = null, dur = 5200 * rate();
        sc.scrollTop = 0;
        requestAnimationFrame(function step(t) {
          if (id !== run) return;
          if (t0 === null) t0 = t;
          var q = Math.min(1, (t - t0) / dur);
          sc.scrollTop = max * q;
          if (q < 1) requestAnimationFrame(step);
        });
      });
      sc.addEventListener('wheel', function () { run++; }, { passive: true });
    });
  }
  function c01(v) { return Math.max(0, Math.min(1, v)); }
  function inOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function px(v) { return 'calc(' + v.toFixed(2) + ' * var(--u))'; }

  handover('panel', function (spec, y) {
    var p = c01(y / 470), panel = spec.querySelector('.pn-panel'), k = 1 - 0.9 * c01(y / 335);
    panel.style.left = px(432 * (1 - p)); panel.style.top = px(670 * (1 - p));
    panel.style.width = px(576 + 864 * p); panel.style.height = px(360 + 540 * p);
    spec.querySelector('.pn-mark').style.transform = 'scale(' + k.toFixed(4) + ')';
    spec.querySelector('.pn-tiles').style.transform = 'translateY(' + (-22 * c01((y - 470) / 430)).toFixed(2) + '%)';
  });
  document.querySelectorAll('[data-mark-file]').forEach(function (input) {
    input.addEventListener('change', function () {
      var file = input.files[0], img = input.closest('.spec').querySelector('.mk-dots'); if (!file) return;
      var url = URL.createObjectURL(file); img.onload = function () { URL.revokeObjectURL(url); }; img.src = url;   // stays in this browser
    });
  });
  handover('mark', function (spec, y) {
    spec.querySelector('.mk-dots').style.transform = 'scale(' + (1 + 12.28 * c01((y - 180) / 540)).toFixed(3) + ')';
    spec.querySelector('.mk-cover').style.opacity = c01((y - 557) / 163).toFixed(3);
  });
  handover('melt', function (spec, y) {
    var e = inOut(c01(y / 800));
    spec.querySelector('.ml-fade').style.opacity = e.toFixed(3);
    var g = spec.querySelector('.ml-grad'); g.style.height = px(106 + 794 * e); g.style.opacity = c01(y / 256).toFixed(3);
    spec.querySelector('.ml-art').style.transform = 'scale(' + (1.15 - 0.15 * inOut(c01(y / 1000))).toFixed(4) + ')';
    spec.querySelector('.ml-h').style.opacity = (1 - c01((y - 760) / 40)).toFixed(3);
  });


  /* 22 — the list is pinned; each block's own scroll plays its picture and fills its ring */
  document.querySelectorAll('[data-story]').forEach(function (spec) {
    var sc = spec.querySelector('.sy-scroll'), blocks = [].slice.call(spec.querySelectorAll('.sy-block'));
    var items = spec.querySelectorAll('.sy-list li'), dots = spec.querySelectorAll('.sy-dots div'), raf = 0, run = 0;
    function draw() {
      raf = 0;
      var y = sc.scrollTop, H = sc.clientHeight, on = 0;
      blocks.forEach(function (b, i) {
        var q = Math.max(0, Math.min(1, (y - b.offsetTop) / (b.offsetHeight - H))), rows = b.querySelectorAll('u');
        if (y >= b.offsetTop - 1) on = i;
        rows.forEach(function (r, k) { r.style.setProperty('--o', Math.max(0, Math.min(1, q * (rows.length + 1) - k)).toFixed(2)); });
        b.querySelector('em').style.setProperty('--p', q.toFixed(3));
        dots[i].querySelector('i').style.setProperty('--p', q.toFixed(3));
      });
      for (var i = 0; i < items.length; i++) { items[i].classList.toggle('is-on', i === on); dots[i].classList.toggle('is-on', i === on); }
    }
    sc.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(draw); }, { passive: true });
    window.addEventListener('resize', draw); draw();
    spec.querySelector('[data-autoplay]').addEventListener('click', function () {
      var id = ++run, max = sc.scrollHeight - sc.clientHeight, t0 = null, dur = 12000 * rate();
      sc.scrollTop = 0;
      requestAnimationFrame(function step(t) { if (id !== run) return; if (t0 === null) t0 = t; var q = Math.min(1, (t - t0) / dur); sc.scrollTop = max * q; if (q < 1) requestAnimationFrame(step); });
    });
    sc.addEventListener('wheel', function () { run++; }, { passive: true });
  });

  /* 23–25 — one helper: the stage's own scroll, in design pixels, drives a draw function */
  function scrolled(kind, draw, secs) {
    document.querySelectorAll('[data-hw2="' + kind + '"]').forEach(function (spec) {
      var sc = spec.querySelector('.h2-scroll'), stage = spec.querySelector('.stage'), raf = 0, run = 0;
      function frame() { raf = 0; draw(spec, sc.scrollTop / (stage.clientWidth / 1440), sc); }
      sc.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(frame); }, { passive: true });
      window.addEventListener('resize', frame); frame();
      new IntersectionObserver(function (es) { spec.classList.toggle('is-off', !es[0].isIntersecting); }, { threshold: 0.05 }).observe(stage);
      spec.querySelector('[data-autoplay]').addEventListener('click', function () {
        var id = ++run, max = sc.scrollHeight - sc.clientHeight, t0 = null, dur = secs * 1000 * rate();
        sc.scrollTop = 0;
        requestAnimationFrame(function step(t) { if (id !== run) return; if (t0 === null) t0 = t; var q = Math.min(1, (t - t0) / dur); sc.scrollTop = max * q; if (q < 1) requestAnimationFrame(step); });
      });
      sc.addEventListener('wheel', function () { run++; }, { passive: true });
    });
  }
  function seg(p, a, b) { return Math.max(0, Math.min(1, (p - a) / (b - a))); }
  function bez(x1, y1, x2, y2) {                       // a CSS cubic-bezier as a function of time
    return function (x) {
      var t = x, i, cx;
      for (i = 0; i < 8; i++) { cx = 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t - x; t -= cx / (3 * (1 - t) * (1 - t) * x1 + 6 * (1 - t) * t * (x2 - x1) + 3 * t * t * (1 - x2) || 1e-6); t = Math.max(0, Math.min(1, t)); }
      return 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t;
    };
  }
  var numa = bez(0.785, 0.135, 0.15, 0.86);

  scrolled('phone', function (spec, y) {
    var p = seg(y, 0, 3000), inn = numa(seg(p, 0, 0.2)), out = numa(seg(p, 0.8, 1));
    spec.querySelector('.ph2-h').style.transform = 'translateX(' + (-110 * (1 - inn)).toFixed(2) + '%)';
    spec.querySelector('.ph2-cards').style.transform = 'translateX(' + (110 * (1 - inn) + 110 * out).toFixed(2) + '%)';
    spec.querySelector('.ph2-phone').style.transform = 'translateY(' + (100 * (1 - numa(seg(p, 0, 0.2)))).toFixed(2) + 'vh)';
    var sw = [numa(seg(p, 0.3, 0.5)), numa(seg(p, 0.5, 0.7))], screens = spec.querySelectorAll('.ph2-screen'), cards = spec.querySelectorAll('.ph2-card');
    for (var i = 0; i < 3; i++) {
      var arrive = i ? sw[i - 1] : 1, leave = i < 2 ? sw[i] : 0;
      screens[i].style.transform = 'translateY(' + (100 * (1 - arrive)).toFixed(2) + '%) scale(' + (1 - 0.1 * leave).toFixed(3) + ')';
      screens[i].style.opacity = (1 - leave).toFixed(3);
      cards[i].style.transform = 'translateY(' + (110 * (1 - arrive)).toFixed(2) + '%)';
    }
  }, 9);

  scrolled('line', function (spec, y) {
    var t = seg(y, 0, 1350) * 1.4;                      // the source's timeline: three steps 0.5 apart, each 0.4 long
    spec.querySelectorAll('.ln-step').forEach(function (st, i) {
      var k = t - i * 0.5;
      st.style.setProperty('--l', (reduce ? 1 : seg(k, 0, 0.4)).toFixed(3)); st.style.setProperty('--on', reduce || k > 0 ? 1 : 0);
      st.style.setProperty('--a', (reduce ? 1 : seg(k, 0, 0.2)).toFixed(3)); st.style.setProperty('--b', (reduce ? 1 : seg(k, 0.1, 0.3)).toFixed(3));
      st.style.setProperty('--c', (reduce ? 1 : seg(k, 0.15, 0.4)).toFixed(3));
    });
  }, 6);

  scrolled('rows', function (spec, y, sc) {
    var H = sc.clientHeight, top = sc.getBoundingClientRect().top;
    spec.querySelectorAll('.rw-row').forEach(function (r) {
      var b = r.getBoundingClientRect(), q = seg(H - (b.top - top), 0, H + b.height);   // 0 as the row's top meets the bottom edge, 1 as its bottom leaves the top
      r.style.setProperty('--o', (reduce ? 1 : 0.16 + 0.84 * (q < 0.35 ? q / 0.35 : q < 0.7 ? 1 : 1 - (q - 0.7) / 0.3)).toFixed(3));
    });
    var h = spec.querySelector('.rw-h'), ht = (h.getBoundingClientRect().top - top) / H, q2 = reduce ? 1 : seg(0.92 - ht, 0, 0.52), cs = h.children;
    for (var i = 0; i < cs.length; i++) cs[i].style.setProperty('--ink', (0.4 + 0.6 * seg(q2 * 1.25 - 0.25 * i / cs.length, 0, 1)).toFixed(2));
  }, 8);

  /* 26-33 — a picture slot takes the client's own file; it stays in this browser */
  document.querySelectorAll('[data-slot-file]').forEach(function (input) {
    input.addEventListener('change', function () {
      var file = input.files[0]; if (!file) return;
      input.closest('.spec').style.setProperty('--pic' + input.getAttribute('data-slot-file'), 'url("' + URL.createObjectURL(file) + '")');
    });
  });
  handover('glow', function () {});
  handover('seam', function () {});
  handover('lift', function (spec, y) {
    var w = spec.querySelector('.lf-words'), l = spec.querySelector('.lf-logos'), t = spec.querySelector('.lf-t'), k = c01((y - 70) / 235);
    w.style.transform = 'translateY(' + px(-Math.min(80, 0.14 * y)) + ')'; w.style.opacity = (1 - c01((y - 85) / 400)).toFixed(3);
    l.style.transform = 'translateY(' + px(-Math.min(56, 0.1 * y)) + ')'; l.style.opacity = (1 - c01((y - 130) / 440)).toFixed(3);
    t.style.opacity = k.toFixed(3); t.style.transform = 'translateY(' + px(24 * (1 - k)) + ')';
    spec.querySelector('.phone').style.transform = 'translateY(' + px(-48 * c01((y - 250) / 310)) + ')';
  });
  /* 29 — the ring is centred on twelve o'clock and opens both ways to the figure's share of a full turn */
  function ring(svg, q) {
    var half = Math.PI * parseFloat(svg.getAttribute('data-share')) * q, dots = svg.querySelectorAll('.pt-dot'), arc = svg.querySelector('.pt-arc');
    arc.setAttribute('stroke-dasharray', (half / Math.PI * 100).toFixed(2) + ' 100');
    arc.setAttribute('transform', 'rotate(' + (-90 - half * 180 / Math.PI).toFixed(2) + ' 224.5 339.5)');
    [-1, 1].forEach(function (d, i) { dots[i].setAttribute('cx', (224.5 + 168 * Math.sin(d * half)).toFixed(1)); dots[i].setAttribute('cy', (339.5 - 168 * Math.cos(d * half)).toFixed(1)); dots[i].setAttribute('opacity', q > 0.02 ? 1 : 0); });
    svg.querySelector('.pt-pill').setAttribute('opacity', c01(q * 6).toFixed(2));
  }
  handover('portrait', function (spec, y) {
    var k = c01((y - 450) / 2250), w = c01((y - 900) / 900), imgs = spec.querySelectorAll('.pt-img'), charts = spec.querySelectorAll('.pt-chart');
    imgs[0].style.transform = 'translateY(' + px(67.9 - 271.7 * k) + ') scale(' + (1.2 + 0.1 * k).toFixed(4) + ')';
    imgs[1].style.transform = 'translateY(' + px(203.8 - 271.7 * k) + ') scale(' + (1.2 + 0.1 * k).toFixed(4) + ')';
    spec.querySelector('.pt-win').style.transform = 'translateY(' + px(679.4 * (1 - w)) + ')';
    spec.querySelector('.pt-in').style.transform = 'translateY(' + px(-679.4 * (1 - w)) + ')';
    spec.querySelector('.pt-cap1').style.opacity = y < 1350 ? 1 : 0; spec.querySelector('.pt-cap2').style.opacity = y < 1350 ? 0 : 1;
    ring(charts[0], c01((y - 150) / 600)); ring(charts[1], c01((y - 1800) / 600));
  });
  /* 34 — the wave edge: a hump in the next section's colour that rises in the middle, then spreads flat */
  handover('wave', function (spec, y) {
    var k = spec.querySelector('.stage').clientWidth / 1440;
    spec.querySelectorAll('.wv-edge').forEach(function (edge) {
      var top = edge.parentElement.offsetTop / k - y, v = reduce ? 1 : c01((900 - top) / (900 * 0.72));
      var n = 1 - Math.pow(1 - v, 2.2), w = 12 + 310 * Math.pow(v, 4), r = Math.asinh(50 / Math.max(0.6 * w, 1)), pts = [];
      for (var e = 0; e <= 120; e++) {
        var t = e / 60 - 1, x = 50 + Math.sinh(r * t) / Math.sinh(r) * 50, s = (x - 50) / w;
        pts.push(x.toFixed(2) + '% ' + (100 - 100 * n / Math.pow(1 + s * s, 1.5)).toFixed(2) + '%');
      }
      edge.style.clipPath = 'polygon(' + pts.join(',') + ',100% 100%,0% 100%)';
    });
  });

  /* 35 — the sentence that lights up: one unit of scroll per character, with a soft edge ten characters wide */
  document.querySelectorAll('[data-h2n="lit"] .lt-box p').forEach(function (p) {
    var words = p.textContent.trim().split(/\s+/); p.setAttribute('aria-label', p.textContent.trim()); p.textContent = '';
    words.forEach(function (w, wi) {
      var wd = document.createElement('span'); wd.className = 'wd'; wd.setAttribute('aria-hidden', 'true');
      (wi < words.length - 1 ? w + ' ' : w).split('').forEach(function (c) { var s = document.createElement('span'); s.className = 'ch'; s.textContent = c; wd.appendChild(s); });
      if (wi < words.length - 1) wd.lastChild.style.whiteSpace = 'pre';
      p.appendChild(wd); p.appendChild(document.createTextNode('​'));
    });
  });
  handover('lit', function (spec, y) {
    var k = spec.querySelector('.stage').clientWidth / 1440, ps = spec.querySelectorAll('.lt-box p');
    var sets = [], total = 0;
    ps.forEach(function (p) { var ch = p.querySelectorAll('.ch'); sets.push(ch); total += 40 + ch.length + 10; });
    var y0 = ps[0].offsetTop / k - 720, last = ps[ps.length - 1], y1 = (last.offsetTop + last.offsetHeight) / k - 720;   // offsetTop is from the scroller
    var d = reduce ? total : c01((y - y0) / (y1 - y0)) * total;
    ps.forEach(function (p, i) {
      var f = c01(d / 40); p.style.opacity = (f * f * f * (f * (f * 6 - 15) + 10)).toFixed(3);
      for (var c = 0; c < sets[i].length; c++) sets[i][c].style.opacity = (0.2 + 0.8 * c01((d - 40 - c) / 10)).toFixed(3);
      d -= 40 + sets[i].length + 10;
    });
  });

  /* 36 — a drawn cursor ticks the rows that differ between one option and the next */
  document.querySelectorAll('[data-cards="tick"]').forEach(function (spec) {
    var stage = spec.querySelector('.stage'), opts = spec.querySelectorAll('.tk-opts b'), rows = spec.querySelectorAll('.tk-rows span'), cur = spec.querySelector('.tk-cur');
    var SETS = [[0, 1, 2, 3, 4, 5, 6, 7, 9, 10], [0, 1, 2, 8, 9, 10], [0, 8, 10]], gen = 0, at = [0, 0], shown = false;
    rows.forEach(function (r) { r.insertAdjacentHTML('afterbegin', '<i><svg viewBox="0 0 20 20" aria-hidden="true"><path pathLength="1" d="M5.6 10.4l3 3 5.8-6.4"/></svg></i>'); });
    function set(o, now) { opts.forEach(function (b, i) { b.classList.toggle('is-on', i === o); }); if (now) rows.forEach(function (r, i) { r.classList.toggle('is-on', SETS[o].indexOf(i) > -1); }); }
    function wait(ms, id, fn) { setTimeout(function () { if (id === gen) fn(); }, ms * rate()); }
    function run(o, id) {
      set(o, false);
      var todo = []; rows.forEach(function (r, i) { if (r.classList.contains('is-on') !== (SETS[o].indexOf(i) > -1)) todo.push(r); });
      (function next() {
        if (id !== gen) return;
        var r = todo.shift(); if (!r) { wait(1700, id, function () { run((o + 1) % SETS.length, id); }); return; }
        var a = r.querySelector('i').getBoundingClientRect(), s = stage.getBoundingClientRect(), x = a.left - s.left + a.width * 0.45, yy = a.top - s.top + a.height * 0.45;
        var ms = Math.min(320, 140 + Math.hypot(x - at[0], yy - at[1]) / (s.width / 1440) * 0.28); at = [x, yy];
        cur.style.transitionDuration = ms * rate() + 'ms'; cur.style.transform = 'translate(' + x.toFixed(1) + 'px,' + yy.toFixed(1) + 'px)';
        wait(ms, id, function () { cur.classList.add('is-down'); wait(115, id, function () { r.classList.toggle('is-on'); wait(115, id, function () { cur.classList.remove('is-down'); wait(120, id, next); }); }); });
      })();
    }
    set(0, true);
    if (reduce) return;
    new IntersectionObserver(function (es) { gen++; if (es[0].isIntersecting) { var id = gen; wait(shown ? 300 : 900, id, function () { run(1, id); }); shown = true; } }, { threshold: 0.35 }).observe(stage);
  });
  /* 37 — every piece flies in from its own place in depth, on one progress number for the section */
  handover('assemble', function (spec, y) {
    var k = spec.querySelector('.stage').clientWidth / 1440, view = spec.querySelector('.as-view');
    var top = (view.offsetTop + view.offsetParent.offsetTop) / k - y, p = reduce ? 1 : c01((876 - top) / 843);
    spec.querySelectorAll('[data-a]').forEach(function (el) {
      var a = el.getAttribute('data-a').split(',').map(Number), t = c01((p - a[0]) / (a[1] - a[0])), q = 1 - t * t * t * (t * (6 * t - 15) + 10);
      el.style.transform = 'translate3d(' + px(q * a[2]) + ',' + px(q * a[3]) + ',' + px(q * a[4]) + ') rotateX(' + (q * a[5]).toFixed(2) + 'deg) rotateY(' + (q * a[6]).toFixed(2) + 'deg) rotateZ(' + (q * a[7]).toFixed(2) + 'deg)' + (a[8] ? ' scale(' + (1 + 0.08 * t * t * t * Math.sin(Math.PI * t)).toFixed(4) + ')' : '');
    });
  });

  /* 38 — the desktop frame is cut down to a phone by a clip, and the two screens cross-fade inside it */
  handover('morph', function (spec, y) {
    var k = spec.querySelector('.stage').clientWidth / 1440, track = spec.querySelector('.mp-track'), frame = spec.querySelector('.mp-frame');
    var p = reduce ? 1 : c01((y - track.offsetTop / k + 50) / 1090), m = p * p * (3 - 2 * p), side = (1040 - 257) / 2 * m, cut = (620 - 558) * m;
    frame.style.clipPath = 'inset(0 ' + px(side) + ' ' + px(cut) + ' ' + px(side) + ' round ' + px(41 * m) + ')';
    var desk = spec.querySelector('.mp-desk'), ph = spec.querySelector('.mp-phone'), x = c01((m - 0.42) / 0.2);
    desk.style.transform = 'scale(' + (1 - 0.22 * m).toFixed(4) + ')'; desk.style.opacity = (1 - x).toFixed(3);
    ph.style.transform = 'translateY(' + px(-31 * m) + ') scale(' + (0.92 + 0.08 * m).toFixed(4) + ')'; ph.style.opacity = x.toFixed(3);
    ph.firstElementChild.firstElementChild.style.transform = 'translateY(' + px(28 * (1 - c01((p - 0.5) / 0.4))) + ')';
  });

  /* 39 — the film scales up from its top edge; the picture inside scales down by the same share, so it does not zoom */
  handover('filmgrow', function (spec, y) {
    var p = reduce ? 1 : c01(y / 720), e = 1 - Math.pow(1 - p, 3), film = spec.querySelector('.fgw-film');
    film.style.transform = 'scale(' + (1 + 0.25 * e).toFixed(4) + ')'; film.style.borderRadius = px(8 * (1 - e) / (1 + 0.25 * e));
    film.firstElementChild.style.transform = 'scale(' + (1.13 - 0.13 * e).toFixed(4) + ')';
  });

  /* 40 — ten birds, each with its own path, pace and wing beat; started part-way so the sky is never empty */
  document.querySelectorAll('[data-lay="alive"]').forEach(function (spec) {
    var frame = spec.querySelector('.al-frame'), seed = 7;
    function rnd(a, b) { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed / 2147483647); }
    for (var i = 0; i < 10; i++) {
      var b = document.createElement('div'); b.className = 'al-bird'; b.setAttribute('aria-hidden', 'true');
      b.style.cssText = '--w:' + rnd(19, 44).toFixed(0) + ';--d:' + rnd(16, 29).toFixed(1) + ';--dl:' + (-rnd(2, 20)).toFixed(1) + ';--x:' + rnd(1008, 1267).toFixed(0) + ';--y:' + (-rnd(378, 720)).toFixed(0) + ';--b:' + rnd(2.8, 5).toFixed(2) + ';--k:' + rnd(6, 10).toFixed(1) + ';--f:' + rnd(0.4, 0.66).toFixed(2) + ';left:calc(' + rnd(-60, 420).toFixed(0) + ' * var(--u));top:' + rnd(70, 96).toFixed(0) + '%';
      b.innerHTML = '<i><svg viewBox="0 0 40 20"><path d="M20 10Q11 2 2 8"/><path d="M20 10Q29 2 38 8"/></svg></i>';
      frame.appendChild(b);
    }
    new IntersectionObserver(function (es) { spec.classList.toggle('is-off', !es[0].isIntersecting); }, { threshold: 0.05 }).observe(frame);
  });

  /* 41 — five short conversations on one clock; the tab rail slides to keep the live one in the middle */
  document.querySelectorAll('[data-cards="phonetabs"]').forEach(function (spec) {
    var tabs = spec.querySelectorAll('.ph-rail span'), rail = spec.querySelector('.ph-rail div'), scenes = spec.querySelectorAll('.ph-scene'), n = 0, timer = 0;
    function show(i) {
      n = i;
      tabs.forEach(function (t, k) { t.classList.toggle('is-on', k === i); });
      scenes.forEach(function (s, k) { s.classList.remove('is-on'); if (k === i) { void s.offsetWidth; s.classList.add('is-on'); } });
      rail.style.transform = 'translateX(' + (-(tabs[i].offsetLeft + tabs[i].offsetWidth / 2)).toFixed(1) + 'px)';
    }
    function tick() { timer = setTimeout(function () { show((n + 1) % tabs.length); tick(); }, 4200 * rate()); }
    show(0); window.addEventListener('resize', function () { show(n); });
    if (reduce) return;
    new IntersectionObserver(function (es) { clearTimeout(timer); spec.classList.toggle('is-off', !es[0].isIntersecting); if (es[0].isIntersecting) { show(n); tick(); } }, { threshold: 0.3 }).observe(spec.querySelector('.stage'));
  });

  /* 42 — one line of the headline is replaced in place: the old one leaves upward into a blur, the new one comes up out of one */
  document.querySelectorAll('[data-swapline]').forEach(function (spec) {
    var line = spec.querySelector('.sw-line'), words = line.getAttribute('data-lines').split('|'), n = 0, timer = 0;
    function step() {
      timer = setTimeout(function () {
        line.classList.add('is-out');
        timer = setTimeout(function () {
          n = (n + 1) % words.length; line.textContent = words[n];
          line.classList.remove('is-out'); line.classList.add('is-pre'); void line.offsetWidth; line.classList.remove('is-pre');
          step();
        }, 400 * rate());
      }, 2200 * rate());
    }
    if (reduce) return;
    new IntersectionObserver(function (es) { clearTimeout(timer); line.classList.remove('is-out'); if (es[0].isIntersecting) step(); }, { threshold: 0.4 }).observe(spec.querySelector('.stage'));
  });
  /* ---- surfaces: small noise kit and one loop that runs only while the stage is on screen ---- */
  function h2(x, y) { var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); }
  function vn(x, y) { var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), a = h2(xi, yi), b = h2(xi + 1, yi), c = h2(xi, yi + 1), d = h2(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
  function fbm(x, y) { return vn(x, y) * 0.5 + vn(x * 2.03 + 5.2, y * 2.03 + 1.3) * 0.3 + vn(x * 4.1 + 9.1, y * 4.1 + 7.7) * 0.2; }
  function sm(a, b, x) { var t = c01((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  function surface(kind, W, H, draw) {
    document.querySelectorAll('[data-surf="' + kind + '"]').forEach(function (spec) {
      var stage = spec.querySelector('.stage'), cv = spec.querySelector('canvas'), ctx = cv && cv.getContext('2d'), on = false, raf = 0, t0 = 0, st = {};
      var ptr = { x: 0.5, y: 0.5, t: -1e9 };
      if (cv) { cv.width = W; cv.height = H; }
      stage.addEventListener('pointermove', function (e) { var r = stage.getBoundingClientRect(); ptr.x = (e.clientX - r.left) / r.width; ptr.y = (e.clientY - r.top) / r.height; ptr.t = performance.now(); });
      stage.addEventListener('pointerleave', function () { ptr.t = -1e9; });
      function frame(now) { raf = 0; draw(ctx, (now - t0) / 1000 / rate(), ptr, st, now, spec); if (on) raf = requestAnimationFrame(frame); }
      if (reduce) { draw(ctx, 8, ptr, st, 0, spec); return; }
      new IntersectionObserver(function (es) { on = es[0].isIntersecting; spec.classList.toggle('is-off', !on); if (on && !raf) { t0 = performance.now(); st = {}; raf = requestAnimationFrame(frame); } }, { threshold: 0.05 }).observe(stage);
    });
  }

  /* 43 — nothing to draw: the field is CSS. The loop only exists so it pauses off screen. */
  surface('orbs', 0, 0, function () {});

  /* 44 — dappled light: a few very large soft patches (about 1.3 cells to the stage height, each three heights long),
     lying in a space turned 33° and stretched 4×, under a slow canopy that also lights the ground between them */
  function fr(n) { return n - Math.floor(n); }
  function gd(ix, iy, fx, fy) { return (fr(Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453) * 2 - 1) * fx + (fr(Math.sin(ix * 269.5 + iy * 183.3) * 43758.5453) * 2 - 1) * fy; }
  function gn(x, y) { var ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), a = gd(ix, iy, fx, fy), b = gd(ix + 1, iy, fx - 1, fy), c = gd(ix, iy + 1, fx, fy - 1), d = gd(ix + 1, iy + 1, fx - 1, fy - 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
  function gfbm(x, y) { var s = 0, am = 0.5; for (var o = 0; o < 3; o++) { s += am * gn(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 17.1; am *= 0.5; } return s; }
  function patches(sx, sy, T, seed) {
    var ix = Math.floor(sx), iy = Math.floor(sy), fx = sx - ix, fy = sy - iy, val = 0, rip = 0.066 * gn(sx * 3.2 + seed + T * 0.15, sy * 3.2 + seed - T * 0.1);
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
      var cx = ix + dx + seed, cy = iy + dy + seed, th = h2(cx + 41.3, cy + 41.3), gate = sm(th - 0.08, th + 0.08, 0.75); if (gate <= 0) continue;
      var ox = dx + h2(cx, cy) - fx, oy = dy + fr(Math.sin(cx * 269.5 + cy * 183.3) * 43758.5453) - fy; if (ox * ox + oy * oy > 1.35) continue;
      var ro = 6.283 * h2(cx + 3.3, cy + 3.3), co = Math.cos(ro), si = Math.sin(ro), px2 = (co * ox + si * oy) / (1 + 0.45 * h2(cx + 5.9, cy + 5.9)), py2 = co * oy - si * ox;
      var an = Math.atan2(py2, px2), ph = 6.283 * h2(cx + 7.1, cy + 7.1);
      var lobe = 0.55 * Math.sin(2 * an + ph + T * 0.35) + 0.3 * Math.sin(3 * an + ph * 2.3 - T * 0.27) + 0.15 * Math.sin(5 * an + ph * 3.7 + T * 0.2);
      var rad = (0.22 + 0.2 * h2(cx + 19.7, cy + 19.7)) * (1 + 0.3 * lobe), s = (1 - sm(0, rad * 1.35, Math.sqrt(px2 * px2 + py2 * py2) + rip)) * gate;
      val = Math.max(val, s) + val * s * 0.25;
    }
    return val;
  }
  /* 44 runs as a shader where WebGL exists: crisp bands, and a speckle that flickers only where light meets shadow.
     The 2D drawing further down is the fallback, and is what a browser without WebGL shows. */
  var DAPPLE_FS = [
    'precision highp float;',
    'uniform vec2 R; uniform float T; uniform float K; uniform vec3 P[12];',
    'float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'vec2 hh(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }',
    'float gn(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);',
    '  float a = dot(hh(i) * 2.0 - 1.0, f), b = dot(hh(i + vec2(1.0, 0.0)) * 2.0 - 1.0, f - vec2(1.0, 0.0));',
    '  float c = dot(hh(i + vec2(0.0, 1.0)) * 2.0 - 1.0, f - vec2(0.0, 1.0)), d = dot(hh(i + 1.0) * 2.0 - 1.0, f - 1.0);',
    '  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y); }',
    'float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int o = 0; o < 3; o++) { s += a * gn(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }',
    'float patches(vec2 s, float t, float seed) {',
    '  vec2 i = floor(s), f = fract(s); float val = 0.0, rip = 0.066 * gn(s * 3.2 + seed + vec2(t * 0.15, -t * 0.1));',
    '  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {',
    '    vec2 c = vec2(float(x), float(y)), id = i + c + seed, o = c + hh(id) - f;',
    '    float th = h(id + 41.3), ro = 6.283 * h(id + 3.3), co = cos(ro), si = sin(ro);',
    '    vec2 q = vec2((co * o.x + si * o.y) / (1.0 + 0.45 * h(id + 5.9)), co * o.y - si * o.x);',
    '    float an = atan(q.y, q.x), ph = 6.283 * h(id + 7.1);',
    '    float lobe = 0.55 * sin(2.0 * an + ph + t * 0.35) + 0.3 * sin(3.0 * an + ph * 2.3 - t * 0.27) + 0.15 * sin(5.0 * an + ph * 3.7 + t * 0.2);',
    '    float rad = mix(0.22, 0.42, h(id + 19.7)) * (1.0 + 0.3 * lobe);',
    '    float sp = (1.0 - smoothstep(0.0, rad * 1.35, length(q) + rip)) * smoothstep(th - 0.08, th + 0.08, 0.75);',
    '    val = max(val, sp) + val * sp * 0.25; }',
    '  return val; }',
    'void main() {',
    '  vec2 uv = gl_FragCoord.xy / R; float as = R.x / R.y, co = cos(-0.576), si = sin(-0.576); vec2 p = vec2(uv.x * as, uv.y);',
    '  vec2 s = vec2((co * p.x + si * p.y) / 4.0, co * p.y - si * p.x);',
    '  vec2 cp = s * 1.6 + vec2(T * 0.03, -T * 0.02) + vec2(6.39, 19.4);',
    '  float mask = 0.124 + 0.6 * smoothstep(0.2595, 0.4795, fbm(cp) + 0.6 * fbm(cp * 0.5 + 3.1) + 0.3), hov = 0.0;',
    '  for (int n = 0; n < 12; n++) { vec2 e = p - vec2(P[n].x * as, P[n].y), r = vec2((co * e.x + si * e.y) / 2.5, co * e.y - si * e.x);',
    '    float rr = 0.16 * (1.0 + 0.4 * float(n) / 12.0); hov += exp(-dot(r, r) / (rr * rr)) * P[n].z; }',
    '  mask = min(1.2, mask + (1.0 - exp(-hov * 1.6)) * 0.2);',
    '  float fq = 8.5 / 6.5, big = patches(s * fq + vec2(14.697, 44.62), T, 0.0), lit = patches(s * fq * 1.9 + vec2(3.7, 1.3), T * 1.2, 11.0) * 0.5;',
    '  float L = clamp(((1.0 - (1.0 - big) * (1.0 - lit * 0.85)) * mask + mask * 0.6) * 1.14, 0.0, 1.0) * K;',
    '  vec2 tx = gl_FragCoord.xy / 1.5; float edge = pow(4.0 * L * (1.0 - L), 2.5);',
    '  L = clamp(L + 0.0736 * edge * (h(floor(tx) + fract(T * 3.1) * 91.0) - 0.5 + 0.35 * gn(tx * 0.33 + vec2(T * 1.3, -T * 0.9))), 0.0, 1.0);',
    '  vec3 col = mix(vec3(0.451, 0.545, 0.612), vec3(0.847, 0.682, 0.486), smoothstep(0.04, 0.3926, L));',
    '  col = mix(col, vec3(0.894, 0.816, 0.576), smoothstep(0.35, 0.78, L));',
    '  gl_FragColor = vec4(col * (1.0 - 0.035 * length(uv - 0.5)), 1.0); }'
  ].join('\n');
  function dappleGL(spec) {
    if (spec._gl !== undefined) return spec._gl;
    spec._gl = null;
    var cv = spec.querySelector('.sf-gl'), gl = cv && cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) return null;
    var pr = gl.createProgram(), ok = true;
    [[gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }'], [gl.FRAGMENT_SHADER, DAPPLE_FS]].forEach(function (d) {
      var sh = gl.createShader(d[0]); gl.shaderSource(sh, d[1]); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) ok = false; gl.attachShader(pr, sh);
    });
    gl.linkProgram(pr); if (!ok || !gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    spec.classList.add('is-gl');
    return (spec._gl = { gl: gl, cv: cv, R: gl.getUniformLocation(pr, 'R'), T: gl.getUniformLocation(pr, 'T'), K: gl.getUniformLocation(pr, 'K'), P: gl.getUniformLocation(pr, 'P'), buf: new Float32Array(36) });
  }
  surface('dapple', 144, 90, function (ctx, t, ptr, st, now, spec) {
    var W = 144, H = 90, AS = 1.6, img = st.img || (st.img = ctx.createImageData(W, H)), d = img.data, T = t * 0.8, co = Math.cos(-0.576), si = Math.sin(-0.576), F = 8.5 / 6.5;
    var tr = st.tr || (st.tr = Array.apply(null, Array(12)).map(function () { return [0.5, 0.45, 0]; })), dt = Math.max(0, Math.min(0.05, t - (st.t === undefined ? t : st.t))); st.t = t;
    var near = now - ptr.t < 4000; st.pr = (st.pr || 0) + ((near ? 1 : 0) - (st.pr || 0)) * (1 - Math.exp(-dt * 2.5));
    var wx = 0.5 + 0.2 * Math.sin(T * 0.13) + 0.07 * Math.sin(T * 0.31), wy = 0.5 + 0.16 * Math.cos(T * 0.11), gx = wx + (ptr.x - wx) * st.pr, gy = wy + (1 - ptr.y - wy) * st.pr;
    var k = 1 - Math.exp(-dt * 8), k2 = 1 - Math.exp(-dt * 22), hx = tr[0][0], hy = tr[0][1];
    tr[0][0] += (gx - hx) * k; tr[0][1] += (gy - hy) * k;
    for (var i = 1; i < 12; i++) { tr[i][0] += (tr[i - 1][0] - tr[i][0]) * k2; tr[i][1] += (tr[i - 1][1] - tr[i][1]) * k2; }
    var sp = Math.hypot(tr[0][0] - hx, tr[0][1] - hy) / Math.max(dt, 0.001), en = st.en || 0; st.en = en += (Math.min(sp * 0.9, 1.4) - en) * (1 - Math.exp(-dt * (sp > en ? 6 : 1.2)));
    for (i = 0; i < 12; i++) { var q = 1 - i / 12; tr[i][2] = ((0.25 + 0.4 * st.pr) * (i ? 0.55 : 1.4) + en * 0.45) * q * q / 3; }
    var fade = c01(t / 0.7), g = dappleGL(spec);
    if (g) {
      var sc = Math.min(Math.min(window.devicePixelRatio || 1, 2) * 0.75, Math.sqrt(4.5e6 / (g.cv.clientWidth * g.cv.clientHeight || 1))), gw = Math.max(1, Math.round(g.cv.clientWidth * sc)), gh = Math.max(1, Math.round(g.cv.clientHeight * sc));
      if (g.cv.width !== gw || g.cv.height !== gh) { g.cv.width = gw; g.cv.height = gh; }
      for (i = 0; i < 12; i++) { g.buf[i * 3] = tr[i][0]; g.buf[i * 3 + 1] = tr[i][1]; g.buf[i * 3 + 2] = tr[i][2]; }
      g.gl.viewport(0, 0, gw, gh); g.gl.uniform2f(g.R, gw, gh); g.gl.uniform1f(g.T, T); g.gl.uniform1f(g.K, fade); g.gl.uniform3fv(g.P, g.buf); g.gl.drawArrays(g.gl.TRIANGLES, 0, 6);
      return;
    }
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var px1 = (x + 0.5) / W * AS, py1 = 1 - (y + 0.5) / H, sx = (co * px1 + si * py1) / 4, sy = co * py1 - si * px1;
      var cpx = sx * 1.6 + T * 0.03 + 6.39, cpy = sy * 1.6 - T * 0.02 + 19.4, can = gfbm(cpx, cpy) + 0.6 * gfbm(cpx * 0.5 + 3.1, cpy * 0.5 + 3.1);
      var mask = 0.124 + 0.6 * sm(0.2595, 0.4795, can + 0.3), hov = 0;
      for (var p = 0; p < 12; p++) { var ex = px1 - tr[p][0] * AS, ey = py1 - tr[p][1], rx = (co * ex + si * ey) / 2.5, ry = co * ey - si * ex, rr = 0.16 * (1 + 0.4 * p / 12); hov += Math.exp(-(rx * rx + ry * ry) / (rr * rr)) * tr[p][2]; }
      mask = Math.min(1.2, mask + (1 - Math.exp(-hov * 1.6)) * 0.2);
      var big = patches(sx * F + 14.697, sy * F + 44.62, T, 0), lit = patches(sx * F * 1.9 + 3.7, sy * F * 1.9 + 1.3, T * 1.2, 11) * 0.5;
      var L = c01(((1 - (1 - big) * (1 - lit * 0.85)) * mask + mask * 0.6) * 1.14) * fade;
      var a = sm(0.04, 0.3926, L), b = sm(0.35, 0.78, L), o = (y * W + x) * 4, vg = 1 - 0.035 * Math.hypot((x + 0.5) / W - 0.5, (y + 0.5) / H - 0.5);
      d[o] = ((115 + 101 * a) * (1 - b) + 228 * b) * vg; d[o + 1] = ((139 + 35 * a) * (1 - b) + 208 * b) * vg; d[o + 2] = ((156 - 32 * a) * (1 - b) + 147 * b) * vg; d[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  });

  /* 45 — mosaic: a mostly dark ground cut to big cells; a faint cloud, a few lone lit cells, and a bright spot under the pointer */
  surface('mosaic', 1160, 720, function (ctx, t, ptr, st, now) {
    var rows = 18, cols = 29, s = 40, A = [6, 18, 23], B = [81, 219, 119], TH = [0.1, 0.25, 0.45, 0.65, 0.85], ST = [0, 0.1, 0.2, 0.38, 0.62, 0.875, 1];
    var wx = t * 0.11 + Math.sin(t * 0.07) * 0.8, wy = Math.cos(t * 0.05) * 0.9 - t * 0.04, idle = now - ptr.t > 3000;
    var gx = idle ? 0.58 + 0.22 * Math.sin(t * 0.21) + 0.08 * Math.sin(t * 0.53) : ptr.x, gy = idle ? 0.5 + 0.2 * Math.cos(t * 0.17) : ptr.y;
    st.x = st.x === undefined ? gx : st.x + (gx - st.x) * 0.12; st.y = st.y === undefined ? gy : st.y + (gy - st.y) * 0.12;
    ctx.fillStyle = 'rgb(6,18,23)'; ctx.fillRect(0, 0, 1160, 720);
    for (var r = 0; r < rows; r++) {
      var yy = (r + 0.5) / rows, shift = 0.004 * 1160 * (0.05 * Math.sin(50 * yy + 3 * t) + 0.5 * Math.sin(8 * yy + 1.5 * t));
      for (var c = 0; c < cols; c++) {
        var u = (c + 0.5) / rows, v = (fbm(u * 1.8 + wx, yy * 1.8 + wy) - 0.47) * 1.5;
        if (h2(c * 3.1 + Math.floor(t * 0.5 + h2(c, r) * 7), r * 5.7) > 0.975) v += 0.55;
        var dx = u - st.x * cols / rows, dy = yy - st.y; v += 0.95 * (1 - c01((Math.sqrt(dx * dx + dy * dy) - 0.06) / 0.2));
        var lv = 0; for (var i = 0; i < 5; i++) if (v > TH[i]) lv++;
        if (!lv) continue;
        var q = ST[lv + (lv === 5 ? 1 : 0)], pale = lv === 5 ? 0.65 : 0;
        ctx.fillStyle = 'rgb(' + Math.round((A[0] + (B[0] - A[0]) * q) * (1 - pale) + 214 * pale) + ',' + Math.round((A[1] + (B[1] - A[1]) * q) * (1 - pale) + 236 * pale) + ',' + Math.round((A[2] + (B[2] - A[2]) * q) * (1 - pale) + 222 * pale) + ')';
        ctx.fillRect(c * s + shift, r * s, s, s);
      }
    }
  });

  /* 46 — liquid ground: a still colour field, bent by noise of noise, that blooms in from the top-left corner */
  function tex(u, v, out) {
    var P = [[0.18, 0.8, 229, 138, 60], [0.5, 0.42, 240, 214, 176], [0.92, 0.08, 30, 38, 58], [0.85, 0.75, 61, 78, 110], [0.1, 0.1, 86, 96, 120]], r = 0, g = 0, b = 0, w = 0;
    for (var i = 0; i < 5; i++) { var dx = u - P[i][0], dy = v - P[i][1], k = 1 / Math.pow(dx * dx + dy * dy + 0.012, 1.6); r += P[i][2] * k; g += P[i][3] * k; b += P[i][4] * k; w += k; }
    out[0] = r / w; out[1] = g / w; out[2] = b / w;
  }
  surface('liquid', 162, 83, function (ctx, t, ptr, st) {
    var W = 162, H = 83, img = st.img || (st.img = ctx.createImageData(W, H)), d = img.data, c = [0, 0, 0];
    var k = 1 - Math.pow(1 - c01(t / 2.5), 3), z = 0.5 + 0.5 * (1 - Math.pow(1 - c01(t / 3), 3)), ph = t * 0.2 * 0.5;
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var u = x / W, v = y / H, f = 0.4 * (u + v) / 2 + 0.6 * Math.sqrt(u * u + v * v) / 1.414 + (vn(u * 2.4, v * 2.4) - 0.5) * 0.04, vis = 1 - sm(k * 1.2 - 0.17, k * 1.2, f);
      var w1 = vn(u * 2 + ph, v * 2 - ph * 0.6), wa = vn(u * 2.2 + w1 * 2.4, v * 2.2 + ph) - 0.5, wb = vn(u * 2.2 - ph, v * 2.2 + w1 * 2.4 + 4) - 0.5;
      var an = 6.283 * (vn(u * 1.3, v * 1.3) + ph * 0.52), e = c01(Math.min(u, 1 - u, v, 1 - v) / 0.22);
      var dx = (wa * 0.5 - 0.05 * Math.cos(an)) * e, dy = (wb * 0.5 - 0.035 * Math.sin(an)) * e; dx /= 1 + 1.2 * Math.abs(dx); dy /= 1 + 1.2 * Math.abs(dy);
      tex((u + dx) * z, (v + dy) * z, c);
      var o = (y * W + x) * 4; d[o] = 242 + (c[0] - 242) * vis; d[o + 1] = 240 + (c[1] - 240) * vis; d[o + 2] = 235 + (c[2] - 235) * vis; d[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  });

  /* 47 — a spot of the lit name follows the pointer half a second behind; left alone, it walks the word by itself */
  surface('spot', 0, 0, function (ctx, t, ptr, st, now, spec) {
    var idle = now - ptr.t > 2500, gx = idle ? 0.5 + 0.42 * Math.sin(t * 0.5) : ptr.x, gy = idle ? 0.6 : ptr.y, w = spec.querySelector('.sp-word'), s = spec.querySelector('.stage');
    st.x = (st.x === undefined ? 0.2 : st.x) + (gx - (st.x === undefined ? 0.2 : st.x)) * 0.09; st.y = (st.y === undefined ? 0.6 : st.y) + (gy - (st.y === undefined ? 0.6 : st.y)) * 0.09;
    var a = s.getBoundingClientRect(), b = w.getBoundingClientRect();
    w.style.setProperty('--mx', (a.left + st.x * a.width - b.left).toFixed(1) + 'px'); w.style.setProperty('--my', (a.top + st.y * a.height - b.top).toFixed(1) + 'px');
  });
  /* 48 — six cards wait off screen, turned and blurred, and fly to a grid on a bowed path; the heading gives way */
  handover('flyin', function (spec, y) {
    var h = spec.querySelector('.fy-h'), a = reduce ? 1 : c01(y / 860), ORDER = [1, 4, 0, 2, 3, 5];
    h.style.opacity = (1 - a).toFixed(3); h.style.filter = 'blur(' + px(6 * a) + ')'; h.style.transform = 'scale(' + (1 - 0.18 * a).toFixed(4) + ')';
    spec.querySelectorAll('.fy-card').forEach(function (c, i) {
      var f = c.getAttribute('data-from').split(',').map(Number), p = reduce ? 1 : c01((y - 300) / 1500 * 1.3 - 0.06 * ORDER.indexOf(i)), e = 1 - Math.pow(1 - p, 4), q = 1 - e, bow = 0.16 * Math.sin(Math.PI * e);
      c.style.transform = 'translate3d(' + px(q * f[0] - bow * f[1]) + ',' + px(q * f[1] + bow * f[0]) + ',' + px(-160 * q) + ') rotateX(' + (14 * q).toFixed(2) + 'deg) rotateY(' + (16 * q).toFixed(2) + 'deg) rotateZ(' + (9 * q).toFixed(2) + 'deg) scale(' + (1 - 0.1 * q).toFixed(4) + ')';
      c.style.opacity = (1 - 0.7 * q).toFixed(3); c.style.filter = q > 0.01 ? 'blur(' + px(3 * q) + ')' : 'none';
    });
  });

  /* 49 — the list steps by itself when the bar is full; the row, its text and its picture each change on their own time */
  document.querySelectorAll('[data-cards="stepper"]').forEach(function (spec) {
    var rows = spec.querySelectorAll('.sp-row'), pics = spec.querySelectorAll('.sp-pics div'), n = -1, timer = 0, live = false;
    function show(i) {
      if (i === n) return; n = i;
      rows.forEach(function (r, k) { r.classList.toggle('is-on', k === i); });
      pics.forEach(function (p, k) { if (k === i) { p.classList.add('is-pre'); void p.offsetWidth; p.classList.remove('is-pre'); p.classList.add('is-on'); } else p.classList.remove('is-on'); });
      clearTimeout(timer); if (live) timer = setTimeout(function () { show((n + 1) % rows.length); }, 7000 * rate());
    }
    rows.forEach(function (r, k) { r.addEventListener('click', function () { show(k); }); });
    show(0);
    if (reduce) return;
    new IntersectionObserver(function (es) { live = es[0].isIntersecting; spec.classList.toggle('is-off', !live); clearTimeout(timer); if (live) { var k = n; n = -1; show(k); } }, { threshold: 0.3 }).observe(spec.querySelector('.stage'));
  });

  /* 50 — every four seconds the quote is cut and the next one arrives a word at a time */
  document.querySelectorAll('[data-cards="quote"]').forEach(function (spec) {
    var Q = JSON.parse(spec.querySelector('script').textContent), logos = spec.querySelectorAll('.qt-logos span'), bq = spec.querySelector('blockquote'), cite = spec.querySelector('cite'), face = spec.querySelector('.qt-face'), n = 0, timer = 0;
    function show(i) {
      n = i; logos.forEach(function (l, k) { l.classList.toggle('is-on', k === i); });
      bq.innerHTML = Q[i][0].split(' ').map(function (w, k) { return '<span style="--i:' + k + '">' + w + '</span>'; }).join(' ');
      cite.textContent = Q[i][1]; face.style.setProperty('--t', Q[i][2]); face.style.animation = 'none'; void face.offsetWidth; face.style.animation = '';
    }
    show(0);
    if (reduce) return;
    new IntersectionObserver(function (es) { clearInterval(timer); if (es[0].isIntersecting) timer = setInterval(function () { show((n + 1) % Q.length); }, 4000 * rate()); }, { threshold: 0.3 }).observe(spec.querySelector('.stage'));
  });

  /* 51 — ball: leans 8% / 5% toward the pointer and springs back; drum: twelve figures on a wheel that rolls once; count: 12 ticks from 80% */
  document.querySelectorAll('[data-statb]').forEach(function (spec) {
    var stage = spec.querySelector('.stage'), card = spec.querySelector('.sb-a'), ball = spec.querySelector('.sb-ball'), figs = spec.querySelectorAll('.sb-drum b'), cnt = spec.querySelector('.sb-c b');
    var tx = 0, ty = 0, cx = 0, cy = 0, vx = 0, vy = 0, inside = false, on = false, raf = 0, t0 = 0, SC = [1, 0.93, 0.8, 0.63], target = +cnt.getAttribute('data-to');
    card.addEventListener('pointermove', function (e) { var r = card.getBoundingClientRect(); tx = (e.clientX - r.left - r.width / 2) * 0.08; ty = (e.clientY - r.top - r.height / 2) * 0.05; inside = true; });
    card.addEventListener('pointerleave', function () { inside = false; });
    function drum(pos) {
      figs.forEach(function (b, i) { var d = i - pos, a = Math.abs(d), s = a >= 3 ? 0.63 : SC[Math.floor(a)] + (SC[Math.floor(a) + 1] - SC[Math.floor(a)]) * (a - Math.floor(a));
        b.style.transform = 'translateY(' + px(d * 112) + ') rotateX(' + (-12 * d).toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')'; b.style.opacity = Math.max(0, 1 - a * 0.42).toFixed(3); });
    }
    function frame(now) {
      raf = 0; var t = (now - t0) / 1000 / rate(), k = stage.clientWidth / 1440;
      if (!inside) { tx = Math.sin(t * 0.7) * 9 * k; ty = Math.cos(t * 0.5) * 6 * k; }
      if (inside) { cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12; vx = vy = 0; } else { vx += (tx - cx) * 0.035; vy += (ty - cy) * 0.035; vx *= 0.9; vy *= 0.9; cx += vx; cy += vy; }
      ball.style.transform = 'translate(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px)';
      var p = c01((t - 0.3) / 2.4); drum((figs.length - 1) * (1 - Math.pow(1 - p, 4)));
      cnt.textContent = Math.round(target * (0.8 + 0.2 * Math.floor(c01(t / 1.5) * 12) / 12)) + cnt.getAttribute('data-unit');
      if (on) raf = requestAnimationFrame(frame);
    }
    drum(figs.length - 1); cnt.textContent = target + cnt.getAttribute('data-unit');
    if (reduce) return;
    new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on && !raf) { t0 = performance.now(); raf = requestAnimationFrame(frame); } }, { threshold: 0.4 }).observe(stage);
  });

  /* 52 — on each change the letters become random characters five times, faster each round, and the frame resizes to the new words */
  document.querySelectorAll('[data-h2n="scramble"]').forEach(function (spec) {
    var LINES = spec.querySelector('.sc-text').getAttribute('data-lines').split('|'), text = spec.querySelector('.sc-text'), frame = spec.querySelector('.sc-frame'), count = spec.querySelector('.sc-count'), marks = frame.querySelectorAll('i');
    var state = -1, gen = 0, turn = 0, GL = 'ABCDEFGHKLMNPRSTUVXYZ0123456789#%&/<>';
    function size() { var k = spec.querySelector('.stage').clientWidth / 1440, r = text.getBoundingClientRect(); frame.style.width = (r.width + 230 * k).toFixed(1) + 'px'; frame.style.height = (r.height + 150 * k).toFixed(1) + 'px'; }
    function set(i) {
      if (i === state) return; state = i; var id = ++gen, to = LINES[i].replace(/\//g, '\n'), round = 0, gap = 40;
      count.textContent = '0' + (i + 1) + ' / 0' + LINES.length;
      frame.style.setProperty('--k', i === 1 ? '#de2d3b' : '#5eff88'); turn += 180; marks[0].style.transform = marks[2].style.transform = 'rotate(' + turn + 'deg)';
      if (reduce) { text.textContent = to; size(); return; }
      (function step() {
        if (id !== gen) return;
        if (round === 5) { text.textContent = to; size(); return; }
        text.textContent = to.split('').map(function (c) { return c === '\n' || c === ' ' ? c : Math.random() < 0.2 ? ' ' : GL[Math.floor(Math.random() * GL.length)]; }).join('');
        if (!round) size(); round++; gap /= 0.9; setTimeout(step, gap * rate());
      })();
    }
    spec.__set = function (y) { set(Math.min(LINES.length - 1, Math.floor(y / 600))); };
    window.addEventListener('resize', size);
  });
  handover('scramble', function (spec, y) { if (spec.__set) spec.__set(y); });

  /* 53 — eight tiles rise, slide to the middle, and the pile turns over to show one mark */
  handover('gather', function (spec, y) {
    var p = reduce ? 1 : c01(y / 765), tiles = spec.querySelectorAll('.ga-pile i'), pile = spec.querySelector('.ga-pile'), mark = spec.querySelector('.ga-mark');
    var g = sm(0.18, 0.66, p), turn = 180 * c01((p - 0.45) / 0.35);
    tiles.forEach(function (t, i) {
      var a = c01((p - 0.04 * i) / 0.1), x = (i - 3.5) * 139 * (1 - g);
      t.style.transform = 'translate3d(' + px(x) + ',' + px(22 * (1 - a)) + ',' + px(-i * 2) + ')'; t.style.opacity = turn > 90 ? 0 : a.toFixed(3);
    });
    pile.style.transform = 'rotateY(' + turn.toFixed(2) + 'deg)';
    mark.style.transform = 'rotateY(' + (turn - 180).toFixed(2) + 'deg)'; mark.style.opacity = turn > 90 ? 1 : 0;
  });

  /* 54 — letters light from the middle of each line outward: first to full strength in the accent, then to the text colour */
  document.querySelectorAll('[data-midlit]').forEach(function (spec) {
    spec.querySelectorAll('.ml-line').forEach(function (line, li) {
      var t = line.textContent, mid = (t.length - 1) / 2; line.setAttribute('aria-label', t); line.textContent = '';
      t.split('').forEach(function (c, i) { var s = document.createElement('span'); s.className = 'ch'; s.setAttribute('aria-hidden', 'true'); s.textContent = c; s.style.setProperty('--d', (li * 0.1 + Math.abs(i - mid) * 0.04).toFixed(3)); line.appendChild(s); });
    });
    function play() { spec.classList.remove('is-in'); void spec.offsetWidth; spec.classList.add('is-in'); }
    spec.querySelector('[data-autoplay]').addEventListener('click', play);
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) play(); else spec.classList.remove('is-in'); }, { threshold: 0.5 }).observe(spec.querySelector('.stage'));
  });

  /* 55 — each card that arrives pushes the ones under it back by 5.5% */
  handover('stackq', function (spec) {
    var cards = spec.querySelectorAll('.sq-card'), sc = spec.querySelector('.hn-scroll').getBoundingClientRect(), k = spec.querySelector('.stage').clientWidth / 1440;
    var tops = [].map.call(cards, function (c) { c.style.transform = 'none'; return (c.getBoundingClientRect().top - sc.top) / k; });
    cards.forEach(function (c, i) {
      var cover = 0;
      for (var j = i + 1; j < cards.length; j++) cover += c01(1 - (tops[j] - parseFloat(cards[j].style.getPropertyValue('--top'))) / 459);
      c.style.transform = 'scale(' + Math.max(0.8, 1 - 0.055 * (reduce ? cards.length - 1 - i : cover)).toFixed(4) + ')';
    });
  });

  /* 56 — the full-bleed hero pulls in from three sides and rounds its corners, by measured steps */
  handover('inset', function (spec, y) {
    var X = [0, 100, 250, 400, 600], V = [0, 7, 30, 49, 51], v = 51, i;
    for (i = 1; i < X.length; i++) if (y <= X[i]) { v = V[i - 1] + (V[i] - V[i - 1]) * (y - X[i - 1]) / (X[i] - X[i - 1]); break; }
    if (reduce) v = 51;
    spec.querySelector('.in-hero').style.clipPath = 'inset(0 ' + px(v) + ' ' + px(64 * v / 51) + ' ' + px(v) + ' round ' + px(11.8 * v / 51) + ')';
  });

  /* ---- CTA bench (58-60) ---- */
  /* each stage shows one of two sizes: the mid-page banner or the closing one */
  document.querySelectorAll('[data-cta]').forEach(function (spec) {
    var stage = spec.querySelector('.stage'), bs = [].slice.call(spec.querySelectorAll('[data-size-set]'));
    bs.forEach(function (b) { b.addEventListener('click', function () {
      stage.setAttribute('data-size', b.getAttribute('data-size-set'));
      bs.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
    }); });
  });

  /* 59 — the wheel. Slot 0 is the front, straight right of the mark. Negative slots wind up and away, positive ones wait below. */
  var CW_UP = [[0, 213, 1, 1], [47, 238, .8, .95], [76, 293, .67, .9], [100, 354, .58, .6], [119, 399, .48, .45], [137, 442, .42, .25], [152, 480, .38, 0]];
  var CW_DN = [[0, 213, 1, 1], [47, 238, .8, .6], [76, 293, .67, .3], [100, 354, .58, .08], [119, 399, .48, 0], [137, 442, .42, 0]];
  document.querySelectorAll('[data-cta="wheel"]').forEach(function (spec) {
    var stage = spec.querySelector('.stage'), wheel = spec.querySelector('.cw-wheel'), hub = spec.querySelector('.cw-hub'), cap = spec.querySelector('.cw-cap');
    var discs = [].slice.call(wheel.querySelectorAll('.cw-disc')), n = discs.length, front = 0, timer = 0, on = false;
    function place(first) {
      var s = parseFloat(getComputedStyle(spec.querySelector('.cw')).getPropertyValue('--s')) || .5;
      discs.forEach(function (d, i) {
        var k = ((i - front) % n + n) % n; if (k > 5) k -= n;            // slots -6 … 5
        var up = k <= 0, row = (up ? CW_UP : CW_DN)[Math.abs(k)], a = (up ? -1 : 1) * row[0] * Math.PI / 180, was = d.__k;
        d.classList.toggle('is-wrap', first || (was !== undefined && Math.abs(was - k) > 1));
        d.style.transform = 'translate(' + px(Math.cos(a) * row[1] * s) + ',' + px(Math.sin(a) * row[1] * s) + ') scale(' + row[2] + ')';
        d.style.opacity = row[3]; d.__k = k;
      });
    }
    function step() {
      front = (front + 1) % n; place(false);
      var d = discs[front];
      hub.classList.add('is-lit'); setTimeout(function () { hub.classList.remove('is-lit'); }, 350 * rate());
      cap.classList.add('is-out');
      setTimeout(function () {
        cap.querySelector('span').textContent = 'Connected ' + d.getAttribute('data-tool');
        cap.querySelector('i').style.backgroundColor = d.style.getPropertyValue('--hue');
        cap.classList.remove('is-out'); cap.classList.add('is-in'); void cap.offsetWidth; cap.classList.remove('is-in');
      }, 300 * rate());
      timer = setTimeout(step, 2200 * rate());
    }
    place(true);
    spec.querySelectorAll('[data-size-set]').forEach(function (b) { b.addEventListener('click', function () { requestAnimationFrame(function () { place(true); }); }); });
    if (reduce) return;
    new IntersectionObserver(function (es) {
      on = es[0].isIntersecting; clearTimeout(timer);
      if (on) timer = setTimeout(step, 2200 * rate());
    }, { threshold: 0.3 }).observe(stage);
  });

  /* 60 — the crowd. Each side is the visible edge of a wheel of cards centred outside the panel: a card at angle a sits at
     RX·cos a, RY·sin a from the centre (the path is taller than it is wide) and is turned by a, so the one passing the middle is level. Scroll turns both wheels. */
  var CC_RIDE = { ui: [225, 143, 30], pages: [158, 204, 40], logos: [140, 140, 30], photos: [170, 200, 40] };   // width, height, degrees between pieces
  document.querySelectorAll('[data-cta="crowd"]').forEach(function (spec) {
    var stage = spec.querySelector('.stage'), panel = spec.querySelector('.cc'), cards = [].slice.call(spec.querySelectorAll('.cc-card')), raf = 0, on = false, t0 = performance.now();
    function frame(now) {
      raf = 0;
      var r = stage.getBoundingClientRect(), vh = window.innerHeight, d = (vh / 2 - r.top - r.height / 2) / (r.width / 1440);   // design pixels scrolled past the middle of the window
      var cs = getComputedStyle(panel), k = parseFloat(cs.getPropertyValue('--k')) || 1, W = parseFloat(cs.getPropertyValue('--w')), H = parseFloat(cs.getPropertyValue('--h'));
      var RX = 248 * k, RY = 330 * k, turn = d * 1.17 / RY * 180 / Math.PI + (reduce ? 0 : (now - t0) / 1000 / rate() * 2);
      var ride = CC_RIDE[panel.getAttribute('data-ride')] || CC_RIDE.ui, n = 360 / ride[2];                              // pieces a wheel: the step keeps the gap along the chain near 30px
      cards.forEach(function (c) {
        var i = +c.style.getPropertyValue('--i'), right = c.getAttribute('data-side') === 'r';
        var a = ((i * ride[2] + turn + (right ? ride[2] / 2 : 0)) % 360 + 540) % 360 - 180, rad = a * Math.PI / 180;      // -180 … 180, 0 is level
        if (i >= n || Math.abs(a) > 100) { c.style.opacity = 0; return; }
        var x = -73 * k + RX * Math.cos(rad), y = H / 2 + RY * Math.sin(rad);
        if (right) x = W - x;
        c.style.opacity = 1;
        c.style.transform = 'translate(' + px(x - ride[0] / 2 * k) + ',' + px(y - ride[1] / 2 * k) + ') rotate(' + (right ? -a : a).toFixed(2) + 'deg)';
      });
      if (on && !reduce) raf = requestAnimationFrame(frame);
    }
    frame(performance.now());
    spec.querySelectorAll('[data-ride-set]').forEach(function (b) { b.addEventListener('click', function () {
      panel.setAttribute('data-ride', b.getAttribute('data-ride-set'));
      spec.querySelectorAll('[data-ride-set]').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
      if (!raf) frame(performance.now());
    }); });
    spec.querySelectorAll('[data-size-set]').forEach(function (b) { b.addEventListener('click', function () { requestAnimationFrame(frame); }); });
    if (reduce) return;
    new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(frame); }, { threshold: 0.02 }).observe(stage);
  });

  /* ---- GIF set (61-64) ---- */
  /* 61 — the wave of light. For each join: the band's top edge rides 3.2× the scroll; under it the band's colours, then the next section's colour down to that section's real top. */
  var AU_DL = [[10,8,6],[19,12,30],[29,16,59],[43,22,101],[60,30,148],[80,48,185],[103,70,219],[132,101,239],[164,139,253],[192,174,254],[217,204,253],[251,251,252]];
  handover('aurora', function (spec, y) { spec.__y = y; if (spec.__draw) spec.__draw(performance.now()); });
  document.querySelectorAll('[data-h2n="aurora"]').forEach(function (spec) {
    var stage = spec.querySelector('.stage'), cv = spec.querySelector('.au-cv'), ctx = cv.getContext('2d'), W = 240, H = 150, on = false, raf = 0, k = 900 / H;
    cv.width = W; cv.height = H;
    function draw(now) {
      var y = spec.__y || 0, t = reduce ? 0 : now / 1000 / rate();
      ctx.clearRect(0, 0, W, H);
      [900, 1800].forEach(function (S, n) {
        var top = S - y; if (top >= 900) return;                       // the next section has not reached the screen
        var q = 900 - top, edge = 900 - 3.2 * q, amp = 216 - 166 * Math.pow(c01(3.2 * q / 1100), 2), ramp = n % 2 ? AU_DL.slice().reverse() : AU_DL, last = ramp[ramp.length - 1];
        for (var x = 0; x < W; x += 2) {
          var u = x / W, f = 0.32 * Math.sin(6.283 * (0.9 * u - 0.07 * t) + 0.6 + n) + 0.2 * Math.sin(6.283 * (1.9 * u + 0.05 * t) + 2.1) + 0.5 * (u - 0.5);
          var y0 = (edge + amp * f) / k, y1 = y0 + 264 / k, end = Math.min(H, top / k + 1);
          if (end > y1 - 1) { ctx.fillStyle = 'rgb(' + last.join(',') + ')'; ctx.fillRect(x, Math.max(0, Math.floor(y1) - 1), 2, end - Math.max(0, Math.floor(y1) - 1)); }
          if (y1 > 0 && y0 < H) {
            var g = ctx.createLinearGradient(0, y0, 0, y1);
            ramp.forEach(function (c, i) { g.addColorStop(i / (ramp.length - 1), 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (i ? 1 : 0) + ')'); });
            ctx.fillStyle = g; ctx.fillRect(x, Math.max(0, y0), 2, Math.min(y1, end) - Math.max(0, y0));
          }
        }
      });
    }
    spec.__draw = draw; draw(0);
    if (reduce) return;
    function loop(now) { raf = 0; draw(now); if (on) raf = requestAnimationFrame(loop); }
    new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }, { threshold: 0.05 }).observe(stage);
  });

  /* 62 — the lift-off: the scene under the card rises at 0.68 of the scroll, the card shrinks to 97% as it goes */
  handover('liftoff', function (spec, y) {
    var F = 700, p = c01(y / F);
    spec.querySelector('.lo-foot').style.transform = reduce ? '' : 'translateY(' + px(-(1 - 0.68) * (F - y)) + ')';
    spec.querySelector('.lo-card').style.transform = reduce ? '' : 'scale(' + (1 - 0.03 * p).toFixed(4) + ')';
  });
  document.querySelectorAll('[data-h2n="liftoff"]').forEach(function (spec) {
    var stage = spec.querySelector('.stage'), run = spec.querySelector('.lo-run'), on = false, raf = 0;
    if (reduce) return;
    function loop(now) {
      raf = 0;
      var unit = run.scrollWidth / 6 / (stage.clientWidth / 1440);            // one "words + picture" in design pixels
      run.style.transform = 'translateX(' + px(-((now / 1000 / rate() * 60) % unit)) + ')';
      if (on) raf = requestAnimationFrame(loop);
    }
    new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }, { threshold: 0.05 }).observe(stage);
  });

  /* 63 — the stream: an item's place on screen follows the scroll; its size follows its distance from the middle */
  handover('stream', function (spec, y) {
    spec.querySelectorAll('.qs-it').forEach(function (it) {
      var i = +it.style.getPropertyValue('--k'), cy = 1150 - (y - i * 400), d = Math.min(1.25, Math.abs(cy - 450) / 450);
      var s = reduce ? 1 : Math.max(0.3, 1 - 0.45 * Math.pow(d, 1.5));
      it.style.transform = 'translate(' + px(i % 2 ? 100 : -100) + ',' + px(cy - 198) + ') scale(' + s.toFixed(4) + ')';
      it.style.visibility = cy < -260 || cy > 1160 ? 'hidden' : '';
    });
  });

  /* 64 — the curtain: one thin line every 5 design pixels, each as long as the fold it belongs to */
  surface('curtain', 576, 320, function (ctx, t, ptr, st, now, spec) {
    var copy = spec.querySelector('.cu-copy'), W = 576, H = 320, x, u, fold, len, g;
    if (spec.__replay) { spec.__replay = 0; st.off = t; st.go = 0; }
    t -= st.off || 0;
    if (!st.go) { st.go = 1; copy.classList.add('is-armed'); void copy.offsetWidth; copy.classList.remove('is-armed'); }
    var fall = reduce ? 1 : 1 - Math.pow(1 - c01((t - 0.75) / 0.95), 3);
    ctx.clearRect(0, 0, W, H);
    if (fall <= 0) return;
    for (x = 0; x < W; x += 2) {
      u = x / W;
      fold = c01((fbm(u * 4.5 + 3.1, t * 0.04) - 0.36) * 3.4) * (1 - 0.9 * Math.exp(-Math.pow((u - 0.53) / 0.075, 2)));   // broad folds, with a gap behind the words
      len = H * 0.92 * fold * (0.9 + 0.1 * h2(x, 7)) * fall; if (len < 2) continue;
      g = ctx.createLinearGradient(0, 0, 0, len);
      g.addColorStop(0, 'rgba(146,58,88,' + (0.3 + 0.65 * fold).toFixed(2) + ')'); g.addColorStop(0.6, 'rgba(146,58,88,' + (0.2 + 0.45 * fold).toFixed(2) + ')'); g.addColorStop(1, 'rgba(146,58,88,0)');
      ctx.fillStyle = g; ctx.fillRect(x, 0, 1, len);
    }
  });
  document.querySelectorAll('[data-curtain-replay]').forEach(function (b) {
    b.addEventListener('click', function () { b.closest('.spec').__replay = 1; });
  });
  /* 65 — one logo at a time comes to full strength, so a row of two or three is never dead */
  document.querySelectorAll('[data-logos="line"]').forEach(function (spec) {
    var stage = spec.querySelector('.stage'), at = -1, timer = 0;
    function step() {
      var ls = [].filter.call(spec.querySelectorAll('.lg'), function (l) { return l.offsetParent; });
      ls.forEach(function (l) { l.classList.remove('is-lit'); });
      at = (at + 1) % ls.length; ls[at].classList.add('is-lit');
      setTimeout(function () { ls[at] && ls[at].classList.remove('is-lit'); }, 1200 * rate());
      timer = setTimeout(step, 2500 * rate());
    }
    if (reduce) return;
    new IntersectionObserver(function (es) { clearTimeout(timer); if (es[0].isIntersecting) timer = setTimeout(step, 1800 * rate()); }, { threshold: 0.5 }).observe(stage);
  });
  /* 67 — sets of logos change in place: the set on show leaves upward while the next comes up, one logo after another */
  document.querySelectorAll('[data-logos="swap"]').forEach(function (spec) {
    var stage = spec.querySelector('.stage'), row = spec.querySelector('.ls-row'), ls = [].slice.call(row.querySelectorAll('.lg')), at = 0, timer = 0, on = false;
    function per() { return +stage.getAttribute('data-n') || 3; }
    function lay() {                                   // centre each set of n in the 720px row, 40px apart
      var n = per();
      ls.forEach(function (l, i) {
        var g = Math.floor(i / n), k = i % n, size = Math.min(n, ls.length - g * n), w = size * 116 + (size - 1) * 40;
        l.style.left = px((720 - w) / 2 + k * 156); l.style.setProperty('--k', k); l.__g = g;
        l.classList.remove('is-in', 'is-out');
      });
      at = 0; ls.forEach(function (l) { if (l.__g === 0) l.classList.add('is-in'); });
    }
    function step() {
      var groups = Math.ceil(ls.length / per()), next = (at + 1) % groups;
      ls.forEach(function (l) {
        l.classList.remove('is-in', 'is-out'); void l.offsetWidth;
        if (l.__g === at) l.classList.add('is-out'); else if (l.__g === next) l.classList.add('is-in');
      });
      at = next; timer = setTimeout(step, 2500 * rate());
    }
    lay();
    spec.querySelectorAll('[data-n-set]').forEach(function (b) { b.addEventListener('click', function () { clearTimeout(timer); requestAnimationFrame(function () { lay(); if (on && !reduce) timer = setTimeout(step, 2500 * rate()); }); }); });
    if (reduce) return;
    new IntersectionObserver(function (es) { on = es[0].isIntersecting; clearTimeout(timer); if (on) timer = setTimeout(step, 2500 * rate()); }, { threshold: 0.5 }).observe(stage);
  });
  /* ---- FAQ 69: one answer open at a time (opening one closes the other; clicking the open one closes it) ---- */
  document.querySelectorAll('[data-faq="one"] .fq-i button').forEach(function (b) {
    b.addEventListener('click', function () {
      var item = b.closest('.fq-i'), was = item.classList.contains('is-open');
      item.parentElement.querySelectorAll('.fq-i').forEach(function (o) { o.classList.remove('is-open'); o.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (!was) { item.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
  /* ---- FAQ 71-74: any number open ---- */
  document.querySelectorAll('.fx-i button').forEach(function (b) {
    b.addEventListener('click', function () {
      var item = b.closest('.fx-i'), open = !item.classList.contains('is-open');
      // 76: opening one panel closes the open one, as on the source
      if (open && b.closest('[data-faq="tint"]')) item.parentElement.querySelectorAll('.fx-i.is-open').forEach(function (o) { o.classList.remove('is-open'); o.querySelector('button').setAttribute('aria-expanded', 'false'); });
      item.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open);
    });
  });
  /* ---- FAQ 77: one category open at a time ---- */
  document.querySelectorAll('.fc-b').forEach(function (b) {
    b.addEventListener('click', function () {
      var cat = b.parentElement, open = !cat.classList.contains('is-open');
      cat.parentElement.querySelectorAll('.fc-c').forEach(function (o) { o.classList.remove('is-open'); o.querySelector('.fc-b').setAttribute('aria-expanded', 'false'); });
      cat.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open);
    });
  });
  /* ---- Pictures: desktop / phone view, and how a ground leaves ---- */
  ['view', 'seam'].forEach(function (k) {
    document.querySelectorAll('[data-' + k + '-set]').forEach(function (b) {
      b.addEventListener('click', function () {
        var spec = b.closest('.spec');
        spec.querySelector('.stage').setAttribute('data-' + k, b.getAttribute('data-' + k + '-set'));
        spec.querySelectorAll('[data-' + k + '-set]').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
      });
    });
  });
  document.querySelectorAll('[data-p-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      var spec = b.closest('.spec');
      spec.querySelector('.stage').setAttribute('data-photo', b.getAttribute('data-p-set'));
      spec.querySelectorAll('[data-p-set]').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
    });
  });
  document.querySelectorAll('[data-c-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      var spec = b.closest('.spec');
      spec.querySelector('.stage').setAttribute('data-c', b.getAttribute('data-c-set'));
      spec.querySelectorAll('[data-c-set]').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
    });
  });
  /* ---- Logos (65-66): how many logos the client really has ---- */
  document.querySelectorAll('[data-n-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      var spec = b.closest('.spec');
      spec.querySelector('.stage').setAttribute('data-n', b.getAttribute('data-n-set'));
      spec.querySelectorAll('[data-n-set]').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
    });
  });
})();
