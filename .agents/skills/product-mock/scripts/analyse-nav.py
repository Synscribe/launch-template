#!/usr/bin/env python3
"""Turn a nav recording into the numbers you rebuild from.

Reads <slug>.nav.json (written by dissect-nav.js) and reports, per element that
actually moved: which channel changed, when it started and stopped relative to
the click, the start and end values, and the easing read back as the measured
progress at each tenth of the duration. Nothing here is inferred from a name.
"""
import json, sys

CH = ['tx', 'ty', 'scaleX', 'scaleY', 'rot', 'opacity', 'w', 'h', 'top', 'left']
# a channel is only interesting past this much change
EPS = {'tx': 1.5, 'ty': 1.5, 'scaleX': .01, 'scaleY': .01, 'rot': .5,
       'opacity': .05, 'w': 3, 'h': 3, 'top': 3, 'left': 3}

d = json.load(open(sys.argv[1]))
if d.get('error'):
    print('ERROR:', d['error']); sys.exit(0)

samples, uni = d['samples'], d['universe']
# Everything is reported relative to the real pointerdown. Frames before it are
# the baseline: a channel that already moved there is the site's ambient motion,
# not the menu, and is reported separately rather than mixed in.
CLICK = d.get('clickMark') or 0
BASE = [s for s in samples if s[0] < CLICK - 50]
samples = [[s[0] - CLICK, s[1]] for s in samples if s[0] >= CLICK - 16]
print('URL:', d['url'])
print('TRIGGER:', json.dumps(d['trigger']))
print('SCROLL LOCK:', json.dumps(d.get('scrollLock')))
print('FRAMES:', len(samples), 'over', (samples[-1][0] if samples else 0), 'ms',
      '| elements probed:', len(uni),
      '| fixed/absolute surfaces added by the open:', d['openCount'] - d['closedCount'])

print('\nDECLARED MOTION IN THE OPEN STATE (CSS the page itself admits to)')
for k, n in d['declared']['transitions']:
    print(f'  x{n:<4} transition  {k}')
for k, n in d['declared']['animations']:
    print(f'  x{n:<4} animation   {k}')

ambient = set()
for idx, el in enumerate(uni):
    ser = [s[1][idx] for s in BASE if idx < len(s[1])]
    if len(ser) < 4:
        continue
    for c, ch in enumerate(CH):
        vals = [v[c] for v in ser if v[c] is not None]
        if len(vals) > 2 and max(vals) - min(vals) >= EPS[ch]:
            ambient.add((idx, ch))
print(f'\nBASELINE: {len(BASE)} frames over {CLICK:.0f}ms before the click; '
      f'{len(ambient)} channel(s) already moving — reported as ambient, not as the menu')

print('\nWHAT MOVED  (t = ms after the click; → is start → end)')
rows = []
for idx, el in enumerate(uni):
    series = [(s[0], s[1][idx]) for s in samples if idx < len(s[1])]
    if len(series) < 3:
        continue
    for c, ch in enumerate(CH):
        # a detached element has no computed style: opacity reads NaN, arrives null
        ser = [v for v in series if v[1][c] is not None]
        if len(ser) < 3:
            continue
        vals = [v[1][c] for v in ser]
        lo, hi = min(vals), max(vals)
        if hi - lo < EPS[ch]:
            continue
        series_c = ser
        v0, v1 = vals[0], vals[-1]
        if abs(v1 - v0) < EPS[ch]:          # moved and came back: a bounce or a settle
            v1 = max(vals, key=lambda x: abs(x - v0))
        span = v1 - v0
        # first and last frame that is not within 2% of its end-points
        t_start = next((t for t, v in series_c if abs(v[c] - v0) > abs(span) * .02), series_c[0][0])
        t_end = next((t for t, v in reversed(series_c) if abs(v[c] - v1) > abs(span) * .02), series_c[-1][0])
        dur = t_end - t_start
        if dur < 16:
            continue
        curve = []
        for frac in (.1, .2, .3, .4, .5, .6, .7, .8, .9):
            t_want = t_start + dur * frac
            v = min(series_c, key=lambda s: abs(s[0] - t_want))[1][c]
            curve.append(round((v - v0) / span, 2) if span else 0)
        over = round((max(vals, key=lambda x: abs(x - v0)) - v0) / span, 3) if span else 0
        if (idx, ch) in ambient:
            continue
        rows.append(dict(i=idx, ch=ch, t0=t_start, t1=t_end, dur=round(dur),
                         v0=v0, v1=v1, curve=curve, over=over,
                         tag=el['tag'], cls=el['cls'], path=el['path'], id=el['id']))

# One moving group is one row. Elements that start together, run for the same
# time and travel the same distance are the same gesture, however many nodes the
# site uses to draw it — 25 rows for one sliding page is noise, not evidence.
groups = {}
for r in rows:
    k = (r['ch'], round(r['t0'] / 33), round(r['dur'] / 33), round((r['v1'] - r['v0']) / 2) * 2)
    groups.setdefault(k, []).append(r)
out = []
for k, g in groups.items():
    g.sort(key=lambda r: -abs(r['v1'] - r['v0']))
    h = dict(g[0]); h['n'] = len(g)
    h['names'] = [(x['cls'] or x['id'] or x['path'])[:34] for x in g[:3]]
    out.append(h)
out.sort(key=lambda r: (r['t0'], -abs(r['v1'] - r['v0'])))
for r in out:
    mult = f"  ×{r['n']} nodes" if r['n'] > 1 else ''
    print(f"  [{r['t0']:>6.0f}→{r['t1']:>6.0f}ms  {r['dur']:>4}ms]  {r['ch']:<8} "
          f"{r['v0']:>9} → {r['v1']:<9}  overshoot {r['over']:<6} {r['tag'].lower():<6}{mult}")
    print(f"           curve @10..90%: {r['curve']}   {' / '.join(r['names'])}")

print('\nSTAGGER (first movement per element, in order)')
seen = {}
for r in rows:
    seen.setdefault(r['i'], r)
order = sorted(seen.values(), key=lambda r: r['t0'])
prev = None
for r in order[:24]:
    gap = '' if prev is None else f'  (+{r["t0"] - prev:.0f}ms)'
    print(f"  {r['t0']:>6.0f}ms  {r['ch']:<8} {(r['cls'] or r['path'])[:54]}{gap}")
    prev = r['t0']

strs = d.get('strs') or []
by_el = {}
for tms, i, v in strs:
    by_el.setdefault(i, []).append((tms - CLICK, v))
changed = {i: h for i, h in by_el.items() if len(h) > 1}
if changed:
    print('\nCLIP-PATH / FILTER / VISIBILITY  (first value is the state at t=0)')
    for i, h in sorted(changed.items(), key=lambda kv: kv[1][1][0])[:12]:
        el = uni[i] if i < len(uni) else {'tag': '?', 'cls': '', 'path': ''}
        print(f"  {el['tag'].lower()} {(el['cls'] or el['path'])[:44]}")
        for tms, v in h[:7]:
            clip, filt, bd, vis, bg, rad = (v.split(' ~ ') + [''] * 6)[:6]
            bits = []
            if clip != 'none': bits.append('clip ' + clip[:60])
            if filt != 'none': bits.append('filter ' + filt[:30])
            if bd != 'none': bits.append('backdrop ' + bd[:30])
            if vis != 'visible': bits.append('visibility ' + vis)
            bits.append('bg ' + bg[:26]); bits.append('r ' + rad[:18])
            print(f"      {tms:>7.0f}ms  " + '  |  '.join(bits))
        if len(h) > 7: print(f"      ... {len(h) - 7} more changes")

print('\nSURFACES THE OPEN ADDED')
for a in d['appeared'][:14]:
    print('  ', json.dumps(a))
print('\nSHOTS:'); [print('  ', s) for s in d.get('shots', [])]
