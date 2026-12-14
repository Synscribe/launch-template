"""Reads the frames check-nav-states.js just wrote and prints the verdict table."""
from PIL import Image, ImageChops
import glob, os, re, sys

d = os.path.expanduser("~/.dev-browser/tmp")

def diff(a, b):
    A, B = Image.open(a).convert("RGB"), Image.open(b).convert("RGB")
    if A.size != B.size:
        return None, None
    df = ImageChops.difference(A, B)
    n = sum(1 for p in df.getdata() if p[0] > 8 or p[1] > 8 or p[2] > 8)
    return 100 * n / (A.size[0] * A.size[1]), df.getbbox()

navs = sorted({re.match(r"navstate-(.+)-closed\.png", os.path.basename(p)).group(1)
               for p in glob.glob(d + "/navstate-*-closed.png")})
if not navs:
    sys.exit("no frames found — did check-nav-states.js run?")

print(f"{'specimen':<16}{'closed ink':>11}{'opens by':>10}  closed-ink box")
bad = 0
for n in navs:
    ink, box = diff(f"{d}/navstate-{n}-closed.png", f"{d}/navstate-{n}-nopanel.png")
    move, _ = diff(f"{d}/navstate-{n}-closed.png", f"{d}/navstate-{n}-open.png")
    notes = []
    if move is not None and move < 3:
        notes.append("DOES NOT OPEN")
        bad += 1
    print(f"{n:<16}{ink:10.2f}%{move:9.1f}%  {box}  {' '.join(notes)}")
print()
print("Judge 'closed ink' by its BOX, not its percentage: a box the size of the")
print("collapsed pill is intended chrome; a box the size of the stage is a")
print("stacking bug. 'opens by' under 3% means the click did nothing — or the")
print("panel is the same colour as the page behind it, which reads as broken too.")
sys.exit(1 if bad else 0)
