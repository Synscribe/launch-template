#!/usr/bin/env bash
# Pick this client's navigation from the bench: one desktop, one phone, at random.
#
#   ./pick-nav.sh <client-dir> [--again] [--no-photos]
#
# --no-photos drops the one phone menu that features content in photo-sized
# cards. The picker also reads the design book and drops it on its own when the
# book bans photography — the flag is the certain route when you would rather
# not rely on how the book is worded.
#
# WHY THIS EXISTS
# Asked to choose a navigation, an agent takes the first specimen on the page or
# the one it built last, so every site ends up with the same header. The founder's
# rule (22 Dec 2026) is that the pick is random. A shell picks at random; an
# agent asked to "pick randomly" does not.
#
# The pick is written to <client-dir>/brand/nav.md and is made ONCE. A second run
# prints the existing pick instead of rolling again, or a header would change
# every session. --again is for when the founder rejects the pick.
#
# One thing is NOT random: the scroll-fold header comes as a pill (01) or a
# square bar (02), and that follows the button in the client's design book.
set -euo pipefail
CLIENT="${1:?usage: pick-nav.sh <client-dir> [--again] [--no-photos]}"
shift
AGAIN=""; NOPHOTO=""
for a in "$@"; do
  case "$a" in
    --again)                 AGAIN="--again" ;;
    --no-photos|--no-photography) NOPHOTO="flag" ;;
    *) echo "FAIL  unknown argument: $a (expected --again or --no-photos)" >&2; exit 1 ;;
  esac
done
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BENCH="$HERE/../../../../artifacts/nav-library/index.html"
OUT="$CLIENT/brand/nav.md"
GUIDE="$CLIENT/brand/style-guide.md"

# Names are the specimen titles on the bench. The check below fails the run if
# the bench no longer has one, so the pools cannot drift from the page.
DESKTOP=(
  "Scroll-fold"
  "Hover mega menu, split trigger"
  "Hover mega menu, single trigger"
  "Hover mega menu, grow-in"
  "Hide on scroll down, return on scroll up"
)
PHONE=(
  "Phone menu, accordion"
  "Phone menu with pictures"
  "Phone menu, staggered"
)

[ -d "$CLIENT/brand" ] || { echo "FAIL  $CLIENT/brand does not exist — run init-client.sh first" >&2; exit 1; }
if [ -f "$BENCH" ]; then
  for name in "${DESKTOP[@]}" "${PHONE[@]}"; do
    grep -q "spec__name\">$name" "$BENCH" || { echo "FAIL  the bench has no specimen named \"$name\" — update the pools in $0" >&2; exit 1; }
  done
else
  echo "FAIL  navigation bench not found at $BENCH" >&2; exit 1
fi

if [ -f "$OUT" ] && [ "$AGAIN" != "--again" ]; then
  echo "Already picked (pass --again only if the founder rejected it):"; echo; cat "$OUT"; exit 0
fi

# The pictures phone menu features content in photo-sized cards. A brand whose
# design book bans photography should not be handed it at random, the same way
# pick-sections.sh keeps the artwork footers and the photo FAQ out of the draw
# unless the brand has art. --no-photos forces this; otherwise read the book.
if [ -z "$NOPHOTO" ]; then
  for book in "$GUIDE" "$CLIENT/brand/direction.md" "$CLIENT/brand/brand-book.html"; do
    [ -f "$book" ] || continue
    if grep -Eiq 'no (photo|photograph|photography|photographs|imagery)|without (any )?photograph|never (use )?photo|illustrations? only' "$book"; then
      NOPHOTO="book:$(basename "$book")"; break
    fi
  done
fi

PHONE_POOL=("${PHONE[@]}")
phone_note="all three phone menus were eligible (accordion, with pictures, staggered)"
if [ -n "$NOPHOTO" ]; then
  PHONE_POOL=()
  for name in "${PHONE[@]}"; do [ "$name" = "Phone menu with pictures" ] || PHONE_POOL+=("$name"); done
  if [ "$NOPHOTO" = flag ]; then why="you passed --no-photos"; else why="the design book (${NOPHOTO#book:}) bans photography"; fi
  phone_note="the pictures menu is excluded because $why; picked from accordion and staggered"
fi

# /dev/urandom, not $RANDOM: bash seeds $RANDOM from the process id, so runs a
# few seconds apart landed on the same specimen far more often than one in five.
roll() { echo $(( $(od -An -N2 -tu2 /dev/urandom | tr -d ' ') % $1 )); }
d="${DESKTOP[$(roll ${#DESKTOP[@]})]}"
p="${PHONE_POOL[$(roll ${#PHONE_POOL[@]})]}"

shape=""
if [ "$d" = "Scroll-fold" ]; then
  # Best effort: a design book that states the button radius in px on a line
  # that names the button. Anything else is left for the reader to resolve,
  # rather than guessed.
  r=""
  if [ -f "$GUIDE" ]; then
    r="$(grep -i 'button' "$GUIDE" | grep -io 'radius[^0-9]\{0,12\}[0-9]\{1,3\}px' | grep -o '[0-9]\{1,3\}' | head -1 || true)"
  fi
  if [ -n "$r" ]; then
    if [ "$r" -lt 6 ]; then d="Scroll-fold bar, square"; shape="square, because the design book gives the button a ${r}px radius";
    else d="Scroll-fold pill"; shape="pill, because the design book gives the button a ${r}px radius"; fi
  else
    d="Scroll-fold header"
    shape="NOT DECIDED. Read the button in brand/style-guide.md: corners under 6px take the square bar (02), rounded or pill buttons take the pill (01). Then write the answer on this line"
  fi
fi

{
  echo "# Navigation"
  echo
  echo "Picked at random from the navigation bench (\`artifacts/nav-library/index.html\`) on $(date +%Y-%m-%d)."
  echo "Build these two. Take the mechanism and timings from the bench; take every colour, face and radius from \`brand/style-guide.md\`."
  echo
  echo "- Desktop: $d"
  [ -n "$shape" ] && echo "- Fold shape: $shape"
  echo "- Phone: $p"
  echo "- Phone pool: $phone_note."
  echo "- Links: Features, Use cases, Blog, and one call to action. Features and Use cases open a mega menu on hover."
} > "$OUT"

echo "Picked:"; echo; cat "$OUT"
