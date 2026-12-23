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
  var players = [].slice.call(document.querySelectorAll('[data-hero="blur"], [data-hero="lines"], [data-hero="chars"], [data-stat]'));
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
})();
