#!/usr/bin/env bash
# Is every FRAME of a looping visual presentable, not just its resting pose?
#
# WHY THIS EXISTS
# On 12 Dec 2026 a founder reviewed a 26-scene gallery by screenshot and caught
# the same class of defect six times: a ticket pill parked on top of another
# ticket, a phone thread caught nearly empty with its last line clipped, a
# receipt caught mid-print with rows missing, a menu chip hidden for most of its
# loop, a waveform that never moved, dots that followed nothing. Every one of
# those scenes was "working" — it animated, it had been screenshotted once, and
# the build reported it fixed. The founder became the frame sampler, because
# nothing else was sampling.
#
# check-components.sh answers a different question: provoke a component and
# prove it MOVED. That is about the trigger. This is about the loop — an
# always-running scene has no resting pose, so a single screenshot certifies
# one frame out of hundreds and says nothing about the rest.
#
# The four rules, each one a defect the founder found by eye:
#   clipped      content crossing outside its own stage
#   overlap      two labelled things colliding
#   ghost        an element visible in only a sliver of the loop
#   assembling   a stage that spends most of its loop not yet whole
#
#   ./check-loop-frames.sh <config.json | '{"url":...}'>
#
# Config fields (defaults in brackets):
#   url                 the page holding the visuals
#   cellSelector        one element per visual          ["[id^='fv-']"]
#   stageSelector       the frame inside a cell that content must stay in  [".stage"]
#   idPrefix            stripped from cell ids in the report
#   loopMs              the longest loop on the page    [4000]
#   samples             frames to sample across it      [16]
#   clipTolerance       px of overhang allowed          [2]
#   minOverlapFraction  of the smaller element's area   [0.35]
#   minVisibleFraction  of samples an element must appear in  [0.25]
#   fullAt              share of peak content = "whole" [0.8]
#   minFullFraction     of samples that must be whole   [0.5]
#   ignoreSelector      elements exempt from every rule
#   allowOverlap        selectors allowed to collide
#
# Reduced motion is deliberately NOT emulated. check-floating-text.sh parks the
# animations because it measures a settled page; this one exists to watch the
# thing run, so parking it would measure nothing and report PASS.
#
# Exits non-zero on any finding, and on finding no visual to sample at all —
# gate on the exit code, not on reading the printout.
set -euo pipefail
CONFIG="${1:?usage: check-loop-frames.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/loop-frames-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/loop-frames-config.json; fi

out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 420 run "$HERE/check-loop-frames.js" | tee "$out"
# the exit code IS the gate: non-zero unless the sweep ended in PASS
grep -q '^VERDICT: PASS' "$out"
