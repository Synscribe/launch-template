#!/usr/bin/env bash
# Prove the gates work, by handing them pages that are definitely broken.
#
# WHY THIS EXISTS
# Every failure in the 10 Dec 2026 review had one shape: a check said "fine"
# without looking. The preflight reported ok over 19 anti-patterns because a
# shell fallback appended a second value and the integer test errored. The
# token check passed on zero input. The composition gate would have excused a
# flat candidate against a master that never rendered. Each was found by
# pointing a gate at something already known to be dirty — by luck, once, and
# never again afterwards.
#
# A gate nobody has tested is a gate nobody should trust. This runs every
# gate against fixtures whose verdict is known in advance, checks the REASON
# and not only the exit code (failing for the wrong reason is a coincidence,
# not a working gate), and lists gates with no fixture as UNPROVEN rather
# than silently counting them as fine.
set -uo pipefail
cd "$(dirname "$0")"
HERE="$PWD"; FIX="$HERE/selftest/fixtures"
# Overridable so the test's own assertions can be probed with deliberately
# wrong rows — "is this file capable of reporting BROKEN?" is a question that
# needs answering, not assuming.
EXPECT="${SELFTEST_EXPECT:-$HERE/selftest/expect.tsv}"
IMP="${IMPECCABLE:-$HOME/.claude/skills/impeccable/scripts/impeccable}"
PORT="${SELFTEST_PORT:-3099}"; PASS=0; FAILED=0; SKIP=0; FLAKY=0

# The fixture server has to be OURS. If anything is already bound to the port —
# another selftest, a leftover from a killed run — python's http.server fails to
# bind, exits, and the readiness check below succeeds against the foreign
# server instead. The suite then grades fixtures it does not own, and its
# results depend on an unrelated process's lifetime. That happened on
# 10 Dec 2026: four rows reported BROKEN while the gates were fine, and one
# reported BROKEN while serving another run's directory. A sentinel with known
# content is the only thing that distinguishes "my server" from "a server".
SENTINEL="__selftest-sentinel.txt"
printf 'product-mock selftest fixtures %s\n' "$$" > "$FIX/$SENTINEL"
( cd "$FIX" && exec python3 -m http.server "$PORT" ) >/dev/null 2>&1 &
SRV=$!
# `wait` after the kill, or the shell prints "Terminated: 15" to stderr on the
# way out. Noise in a gate's output is how a real finding gets walked past.
trap '{ kill $SRV; wait $SRV; } 2>/dev/null; rm -f "$FIX/$SENTINEL"' EXIT
ready=no
for _ in $(seq 1 60); do
  if ! kill -0 "$SRV" 2>/dev/null; then
    echo "  the fixture server died on startup — port $PORT is probably already in use." >&2
    echo "  Another selftest may be running. Set SELFTEST_PORT to use a different one." >&2
    exit 1
  fi
  if curl -sf "http://127.0.0.1:$PORT/$SENTINEL" 2>/dev/null | grep -q "selftest fixtures $$"; then
    ready=yes; break
  fi
  sleep 0.2
done
if [ "$ready" != yes ]; then
  echo "  port $PORT is serving something that is not this run's fixtures." >&2
  echo "  Refusing to grade gates against a directory we do not own." >&2
  exit 1
fi

# Run one gate against one fixture; print its output. Each arm maps the gate's
# own reporting style onto a single convention: any line matching VERDICT_RE
# means the gate rejected the page.
run_gate() {  # $1 gate  $2 fixture
  local url="http://127.0.0.1:$PORT/$2.html"
  case "$1" in
    composition)
      local cfg; cfg="$(mktemp -t comp).json"
      printf '{"candidates":[{"name":"%s","url":"%s","masters":[]}],"minGroundSpread":0,"minGroundGap":0}\n' "$2" "$url" > "$cfg"
      ./check-composition.sh "$cfg" 2>&1; rm -f "$cfg" ;;
    # Two gates read one run. `measurable` must pass before `quantised` means
    # anything — that is the whole lesson of the empty-gap-list bug, so the
    # test asks them separately rather than trusting one line.
    rhythm)      ./verify-build.sh "$url" 2>&1 | grep "Section rhythm quantised" ;;
    measurable)  ./verify-build.sh "$url" 2>&1 | grep "Section rhythm measurable" ;;
    # One tell out of check-ai-tells, asked by itself: a bare fixture trips the
    # other tells (too few sections, one shape), so the verdict line says nothing
    # about this one.
    zebra)
      local zl; zl="$(./check-ai-tells.sh "$url" 2>&1 | grep "flips between two colours" || true)"
      if [ -n "$zl" ]; then echo "  FAIL  $zl"; else echo "PASS  no four sections alternate between two colours"; fi ;;
    ground-carry)
      local gl; gl="$(./check-ai-tells.sh "$url" 2>&1 | grep "the ground stopped there" || true)"
      if [ -n "$gl" ]; then echo "  FAIL  $gl"; else echo "PASS  the product stands on the picture in more than one section"; fi ;;
    # The LIGHT all-type page: type-only AND metronomic rhythm together are the
    # hard combo (dry-run hole D). Asked by itself — a hero version trips neither.
    alltype)
      local al; al="$(./check-ai-tells.sh "$url" 2>&1 | grep "even stack is the generated look" || true)"
      if [ -n "$al" ]; then echo "  FAIL  $al"; else echo "PASS  no all-type-and-metronomic combination"; fi ;;
    # Text on a picture (an <img>, a CSS background) used to pass unread as
    # "no readable ground". Read from a screenshot now; these two prove it.
    pictures)    ./verify-build.sh "$url" 2>&1 | grep "Text over pictures" ;;
    # A rounded card the colour of its backdrop, no border, no shadow, is
    # invisible though its text reads fine. bone-clean is the same geometry with
    # a visible fill (and a shadowed same-colour card), so it must pass.
    surfaces)    ./verify-build.sh "$url" 2>&1 | grep "Surfaces visible" ;;
    # The ledger gate reads a directory, not a URL: its fixtures are whole
    # miniature client trees under selftest/ledgers/.
    ledger)      ./check-ledger.sh "$HERE/selftest/ledgers/$2" 2>&1 ;;
    # The static gates take a config whose relative paths resolve against the
    # CONFIG FILE's own directory, so each case is a self-contained little tree.
    tokens|single-ground|scoped-styles)
      ./"check-$1.sh" "$HERE/selftest/static/$1/$2/gate.json" 2>&1 ;;
    # The loop gate watches a scene run, so its fixtures are animated pages and
    # the sampling window has to cover one whole 4s loop — slow on purpose.
    loop-frames)
      local lf; lf="$(mktemp -t loopf).json"
      printf '{"url":"%s","cellSelector":"[id^=\\"fv-\\"]","idPrefix":"fv-"}\n' "$url" > "$lf"
      ./check-loop-frames.sh "$lf" 2>&1; rm -f "$lf" ;;
    # One route per fixture. The palette, families and the shared banned-copy
    # list are the same for every case, so a fixture differs only in the one
    # defect it carries.
    conformance)
      local cf; cf="$(mktemp -t conf).json"
      cat > "$cf" <<JSON
{"base":"http://127.0.0.1:$PORT","routes":["/$2.html"],
 "tokens":{"242,241,233":"paper","44,38,35":"ink","255,255,255":"white"},
 "fontFamily":"Work Sans","maxWeight":500,"emphasisRGB":[42,68,48],
 "tokenScope":".pk-scope","scopeVar":"--pk-ink",
 "families":["Work Sans","Instrument Serif"],
 "bannedCopyFile":"banned-template-copy.txt"}
JSON
      ./check-conformance.sh "$cf" 2>&1; rm -f "$cf" ;;
    # Each fixture carries its own plan beside it, because the plan is the
    # thing under test as much as the page is — a stale plan and a wrong shape
    # are the two ways this gate earns its keep.
    page-plan)
      local pp; pp="$(mktemp -t plan).json"
      # Absolute dissectionsDir: the config is a temp file, so a relative path
      # would resolve against /tmp and every row's source would read as missing.
      python3 -I -c 'import json,sys
d = json.load(open(sys.argv[1])); d["url"] = sys.argv[2]; d["dissectionsDir"] = sys.argv[4]
json.dump(d, open(sys.argv[3], "w"))' "$HERE/selftest/plans/$2.json" "$url" "$pp" \
        "$HERE/selftest/dissections"
      ./check-page-plan.sh "$pp" 2>&1; rm -f "$pp" ;;
    # One forbid list for every fixture, so a fixture differs only in the one
    # thing it breaks. `empty` is the list with nothing in it — the zero-input
    # case, which must fail rather than pass quietly.
    forbids)
      local fb list; fb="$(mktemp -t forb).json"
      list="shared"; [ "$2" = "forb-emptylist" ] && list="empty"
      python3 -I -c 'import json,sys
d = json.load(open(sys.argv[1])); d["url"] = sys.argv[2]
json.dump(d, open(sys.argv[3], "w"))' "$HERE/selftest/forbids/$list.json" "$url" "$fb"
      ./check-forbids.sh "$fb" 2>&1; rm -f "$fb" ;;
    # Both of these printed PASS over zero subjects until 14 Dec 2026, found by
    # preflight-build.sh's first run against unfilled configs. The empty cases
    # here are what stop that coming back.
    floating-text)
      local ft; ft="$(mktemp -t ftext).json"
      printf '{"url":"%s","cellSelector":"[id^=\\"ft-\\"]","idPrefix":"ft-","scopeSelector":".ftscope"}\n' "$url" > "$ft"
      ./check-floating-text.sh "$ft" 2>&1; rm -f "$ft" ;;
    # The pages differ in one defect each; the book is the same for all of
    # them. Two cases never reach a page: a book with no numbers in it, and a
    # config that names a different pulse from the book's — the move that
    # would let the gate be cleared by editing the config.
    section-spacing)
      local ss book extra=""; ss="$(mktemp -t sspace).json"
      book="$HERE/selftest/spacing/style-guide.md"
      case "$2" in
        space-nobook) book="$HERE/../templates/style-guide.md" ;;
        space-lied)   extra=',"pulse":{"desktop":80,"mobile":64}' ;;
      esac
      printf '{"base":"http://127.0.0.1:%s","routes":["/%s.html"],"styleGuide":"%s"%s}\n' "$PORT" "$2" "$book" "$extra" > "$ss"
      ./check-section-spacing.sh "$ss" 2>&1; rm -f "$ss" ;;
    og-renders)
      local og; og="$(mktemp -t ogr).json"
      printf '{"base":"http://127.0.0.1:%s","routes":[]}\n' "$PORT" > "$og"
      ./check-og-renders.sh "$og" 2>&1; rm -f "$og" ;;
    # Miniature client trees. Each is asked whether stage 5 may start, because
    # "may the build begin" is the question the ordering exists to answer. The
    # template-only case is the regression: this script's own first run called
    # a tree of untouched templates DONE at stages 0, 2 and 3.
    stage-gate)
      ./stage-gate.sh "$HERE/selftest/stagegate/$2" 5 2>&1 ;;
    # A grader, not a browser gate: each case is a key and an answers file, so
    # it proves the grading without needing a reader.
    section-read)
      ./check-section-read.sh "$HERE/selftest/sectionread/$2" "$HERE/selftest/sectionread/$2/answers.tsv" 2>&1 ;;
    blind-read)
      ./check-blind-read.sh "$HERE/selftest/blindread/$2" "$HERE/selftest/blindread/$2/answers.tsv" 2>&1 ;;
    # The picker writes brand/sections.md from its flags; a case is a flag set
    # and the deciding line it must produce. Run on a throwaway copy of a PICKED
    # fixture client so the committed one stays clean.
    picker)
      local pc; pc="$(mktemp -d -t picker)"
      cp -R "$HERE/selftest/picker-client/." "$pc/"
      local pf
      case "$2" in
        picker-logos0)  pf=(--hero words --logos 0) ;;
        picker-nologos) pf=(--hero words) ;;
        picker-quotes0) pf=(--hero words --quotes 0) ;;
        picker-nohero)  pf=(--logos 2) ;;
        *)              pf=(--hero words) ;;
      esac
      ./pick-sections.sh "$pc" "${pf[@]}" 2>&1; cat "$pc/brand/sections.md" 2>/dev/null
      rm -rf "$pc" ;;
    # pick-nav drops the pictures phone menu when the design book bans
    # photography (nav-nophoto), the same shape as the section picker keeping
    # art-dependent specimens out of the draw. nav-photo proves it does NOT
    # over-exclude. Run on a throwaway copy; the guard turns a wrong pick into
    # a FAIL line the expect file can catch, since the pick itself is random.
    picker-nav)
      local nc out2; nc="$(mktemp -d -t pnav)"
      cp -R "$HERE/selftest/picker-nav/$2/." "$nc/"
      out2="$(./pick-nav.sh "$nc" 2>&1)"
      printf '%s\n' "$out2"
      if printf '%s\n' "$out2" | grep -q "is excluded" && printf '%s\n' "$out2" | grep -q "^- Phone: Phone menu with pictures"; then
        echo "  FAIL  picked the pictures phone menu though it was excluded from the pool"
      fi
      rm -rf "$nc" ;;
    # Both take the same one-URL config shape.
    duplicate-links|cover-ratio)
      local cfg2; cfg2="$(mktemp -t gate).json"
      printf '{"urls":["%s"]}\n' "$url" > "$cfg2"
      ./"check-$1.sh" "$cfg2" 2>&1; rm -f "$cfg2" ;;
    # The falsification gate refuses a record older than an hour, and a fixture
    # committed to git carries whatever mtime the checkout gave it — so these
    # would start failing tomorrow for the wrong reason. Stamp the record here,
    # and back-date the one fixture whose whole job is to be stale.
    falsifications)
      local d="$HERE/selftest/falsify/$2"
      if [ "$2" = stale ]; then touch -t 202001010000 "$d/brand/.detect-record.txt"
      else touch "$d/brand/.detect-record.txt"; fi
      ./check-falsifications.sh "$d" 2>&1 ;;
    # The reference-sheet gate grades a config before any page load. --check-only
    # stops there, which is the part a fixture can prove without a browser; the
    # crops themselves need the live sites and are not fixture-able.
    build-reference-sheet)
      ./build-reference-sheet.sh --check-only "$HERE/selftest/refsheet/$2.json" 2>&1 ;;
    # Self-contained: it builds its own throwaway repos, so there is no fixture
    # directory to name. Enters the aggregate as one case; its own run prints
    # the nine assertions behind it.
    skill-sync)
      ./selftest/skillsync/run.sh 2>&1 ;;
    detect)
      local td; td="$(mktemp -d -t detect)"
      ./detect.sh "$td" "$FIX/$2.html" 2>&1; rm -rf "$td" ;;
    impeccable)
      [ -x "$IMP" ] || { echo "__GATE_ABSENT__"; return; }
      local o rc
      o="$("$IMP" detect "$FIX/$2.html" 2>&1)"; rc=$?
      printf '%s\n' "$o"
      # impeccable is SILENT on a clean file and exits 0. On a path it cannot
      # read it exits 1 and prints only "Warning: cannot access". Neither
      # produces a finding line, so a text-only assertion scores a typo'd
      # fixture path as a clean pass — which is what this file did until
      # 10 Dec 2026. The exit code is the only thing separating the two, so
      # turn it into a line the expect file can assert on.
      case "$rc" in
        0) echo "impeccable: clean, exit 0" ;;
        1) echo "__GATE_ERROR__ impeccable could not read $FIX/$2.html" ;;
      esac ;;
    *) echo "__NO_RUNNER__" ;;
  esac
}
# A gate rejected the page if it said so in any of its dialects.
VERDICT_RE='VERDICT: FAIL|^FAIL|^  FAIL|anti-pattern|✗'

# Grade one run. Sets $verdict (ok|BROKEN) and $detail.
grade() {  # $1 output  $2 expect  $3 reason
  local out="$1" expect="$2" reason="$3" rejected=no
  printf '%s\n' "$out" | grep -qE "$VERDICT_RE" && rejected=yes
  verdict=ok; detail=""
  # The gate never ran at all. Not a skip and certainly not a pass — the test
  # setup is wrong, and a silent gate is the thing this file exists to catch.
  case "$out" in
    *__GATE_ERROR__*) verdict=BROKEN; detail="the gate could not run — fixture path or install is wrong, so this row proves nothing"; return ;;
  esac
  if [ "$expect" = fail ]; then
    if [ "$rejected" = no ]; then
      verdict=BROKEN; detail="gate ACCEPTED a page known to be bad"
    elif [ -n "$reason" ] && ! printf '%s\n' "$out" | grep -qiF -- "$reason"; then
      verdict=BROKEN; detail="rejected, but never said '$reason' — wrong reason is not a working gate"
    fi
  else
    # A pass row needs a reason too. Without one, "the gate printed nothing"
    # and "the gate looked and approved" are the same result — and that is
    # exactly how the zero-input false PASS survives. The reason must be
    # something only a gate that really measured could have printed.
    if [ "$rejected" = yes ]; then
      verdict=BROKEN; detail="gate REJECTED a page known to be good"
    elif [ -z "$reason" ]; then
      verdict=BROKEN; detail="pass row has no reason — cannot tell 'approved' from 'measured nothing'"
    elif ! printf '%s\n' "$out" | grep -qiF -- "$reason"; then
      verdict=BROKEN; detail="accepted, but never said '$reason' — nothing proves it measured anything"
    fi
  fi
}

printf '\n  %-18s %-21s %-6s %s\n' fixture gate expect result
printf '  %s\n' "------------------------------------------------------------"
while IFS=$'\t' read -r fixture gate expect reason; do
  case "$fixture" in ''|'#'*) continue ;; esac
  out="$(run_gate "$gate" "$fixture")"
  case "$out" in
    *__GATE_ABSENT__*) printf '  %-18s %-21s %-6s SKIP  (not installed)\n' "$fixture" "$gate" "$expect"; SKIP=$((SKIP+1)); continue ;;
    *__NO_RUNNER__*)   printf '  %-18s %-21s %-6s SKIP  (no runner)\n'     "$fixture" "$gate" "$expect"; SKIP=$((SKIP+1)); continue ;;
  esac
  grade "$out" "$expect" "$reason"
  # A gate that answers differently on identical input is broken in its own
  # way, and the tempting response is to re-run until green — the same habit as
  # loosening a threshold. So the retry happens HERE, once, and a row that
  # changes its answer is reported as FLAKY rather than quietly counted as a
  # pass. Two transient failures on 10 Dec 2026: one was a port collision (now
  # guarded by the sentinel), the other was never diagnosed.
  if [ "$verdict" = BROKEN ]; then
    first="$detail"
    out="$(run_gate "$gate" "$fixture")"
    grade "$out" "$expect" "$reason"
    if [ "$verdict" = ok ]; then
      printf '  %-18s %-21s %-6s FLAKY   passed on retry; first run said: %s\n' "$fixture" "$gate" "$expect" "$first"
      FLAKY=$((FLAKY+1)); continue
    fi
    detail="$first"
  fi
  if [ "$verdict" = ok ]; then
    printf '  %-18s %-21s %-6s ok\n' "$fixture" "$gate" "$expect"; PASS=$((PASS+1))
  else
    printf '  %-18s %-21s %-6s BROKEN  %s\n' "$fixture" "$gate" "$expect" "$detail"; FAILED=$((FAILED+1))
  fi
done < "$EXPECT"

# An untested gate is reported, not assumed fine.
echo; echo "  gates with no fixture (UNPROVEN — nothing here says they work):"
tested="$(awk -F'\t' '!/^#/ && NF>1 {print $2}' "$EXPECT" | sort -u)"
for g in check-*.sh verify-build.sh stage-floor.sh audit-visual-family.sh detect.sh build-reference-sheet.sh; do
  [ -e "$g" ] || continue
  n="${g%.sh}"; n="${n#check-}"
  printf '%s\n' "$tested" | grep -qx "$n" && continue
  case "$n" in composition|verify-build) continue ;; esac
  printf '    %s\n' "$g"
done

echo
echo "  $PASS proven · $FAILED broken · $FLAKY flaky · $SKIP skipped"
[ "$FLAKY" -eq 0 ] || echo "  A FLAKY gate answers differently on identical input — a defect to fix, not a pass."
[ "$FAILED" -eq 0 ] || { echo "  SELFTEST FAILED — a gate does not do what it claims"; exit 1; }
# A flaky row keeps the suite red on purpose. If it went green, the lesson
# learned would be "run it again", which is a bypass wearing a pass.
[ "$FLAKY" -eq 0 ] || { echo "  SELFTEST FAILED — a gate is not deterministic"; exit 1; }
