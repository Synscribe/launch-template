#!/usr/bin/env python3
"""Fit a cubic-bezier to a measured progress curve.

analyse-nav.py prints the progress at each tenth of a run. This turns that back
into a CSS easing, so a rebuild uses the curve the site actually produced instead
of whichever named ease looks about right. Prints the best fit, its RMS error in
progress units, and the closest named CSS keyword for comparison.

    fit-ease.py 0.24 0.48 0.74 0.84 0.93 0.99 1.01 1.03 1.03
"""
import sys


def bez(p1x, p1y, p2x, p2y, t):
    """y of a cubic-bezier at parameter x = t, by bisection on x."""
    lo, hi = 0.0, 1.0
    for _ in range(40):
        u = (lo + hi) / 2
        v = 1 - u
        x = 3 * v * v * u * p1x + 3 * v * u * u * p2x + u ** 3
        if x < t:
            lo = u
        else:
            hi = u
    u = (lo + hi) / 2
    v = 1 - u
    return 3 * v * v * u * p1y + 3 * v * u * u * p2y + u ** 3


NAMED = {
    'ease': (.25, .1, .25, 1), 'ease-in': (.42, 0, 1, 1), 'ease-out': (0, 0, .58, 1),
    'ease-in-out': (.42, 0, .58, 1), 'linear': (0, 0, 1, 1),
    'easeOutCubic (0.33,1,0.68,1)': (.33, 1, .68, 1),
    'easeInOutCubic (0.65,0,0.35,1)': (.65, 0, .35, 1),
    'easeOutExpo (0.16,1,0.3,1)': (.16, 1, .3, 1),
    'easeOutQuart (0.25,1,0.5,1)': (.25, 1, .5, 1),
    'material (0.4,0,0.2,1)': (.4, 0, .2, 1),
}


def rms(p, want):
    ts = [(i + 1) / 10 for i in range(len(want))]
    return (sum((bez(*p, t) - w) ** 2 for t, w in zip(ts, want)) / len(want)) ** .5


def main():
    want = [float(a) for a in sys.argv[1:]]
    if not want:
        print(__doc__); return
    best, bestE = None, 9e9
    # p1y and p2y range past 1 so a measured overshoot can actually be fitted
    grid = [i / 20 for i in range(0, 21)]
    ygrid = [i / 20 for i in range(-6, 29)]
    for p1x in grid:
        for p1y in ygrid:
            for p2x in grid:
                for p2y in ygrid:
                    e = rms((p1x, p1y, p2x, p2y), want)
                    if e < bestE:
                        bestE, best = e, (p1x, p1y, p2x, p2y)
    # refine around the winner
    for _ in range(3):
        step = .02
        b = best
        for dx1 in (-step, 0, step):
            for dy1 in (-step, 0, step):
                for dx2 in (-step, 0, step):
                    for dy2 in (-step, 0, step):
                        p = (min(1, max(0, b[0] + dx1)), b[1] + dy1,
                             min(1, max(0, b[2] + dx2)), b[3] + dy2)
                        e = rms(p, want)
                        if e < bestE:
                            bestE, best = e, p
    print('measured : ' + ' '.join(f'{w:.2f}' for w in want))
    print('fitted   : ' + ' '.join(f'{bez(*best, (i+1)/10):.2f}' for i in range(len(want))))
    print(f'\ncubic-bezier({best[0]:.3g}, {best[1]:.3g}, {best[2]:.3g}, {best[3]:.3g})'
          f'   rms {bestE:.4f}')
    named = sorted(((rms(v, want), k, v) for k, v in NAMED.items()))[:3]
    print('\nclosest named:')
    for e, k, v in named:
        print(f'  rms {e:.4f}  {k}')


main()
