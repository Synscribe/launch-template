#!/usr/bin/env bash
# Pick this client's homepage sections from the section bench.
#
#   ./pick-sections.sh <client-dir> [--hero photo|illustration|product|words|plain]
#                                   [--logo solid|detailed] [--figures N]
#                                   [--steps N] [--step-art photos|screens|phone|none]
#                                   [--features N] [--logos N] [--quotes N]
#                                   [--integrations N] [--again]
#
# WHY THIS EXISTS
# The section bench is a library. Left to choose from it, an agent takes what it
# built last, so two builds of one client differ and every client gets the same
# three specimens. This script makes the choice once and writes it down.
#
# Unlike the navigation, most of this pick is NOT random. What the client has
# decides it: a full picture in the hero, figures they supplied, how many steps
# and features there are. Chance only breaks a tie between specimens that fit
# equally. The facts come from the product bible at intake and are passed as
# flags. A fact that is not passed is never guessed: the line is written
# "NOT DECIDED" with the rule to apply, as pick-nav.sh does for the fold shape.
#
# The pick is written to <client-dir>/brand/sections.md and is made ONCE.
# --again is for when the founder rejects it.
#
# Page rules the picks obey (founder, 22 Dec 2026): the homepage is the page
# that scrolls like a story; it gets one hero handover and one pinned section,
# never two; other pages get entrances and looping cards only.
set -euo pipefail
CLIENT="${1:?usage: pick-sections.sh <client-dir> [flags] — see the head of this file}"; shift
HERO=""; LOGO=""; FIGURES=""; STEPS=""; STEPART=""; FEATURES=""; LOGOS=""; QUOTES=""; INTEG=""; AGAIN=""
while [ $# -gt 0 ]; do
  case "$1" in
    --hero) HERO="$2"; shift 2 ;;
    --logo) LOGO="$2"; shift 2 ;;
    --figures) FIGURES="$2"; shift 2 ;;
    --steps) STEPS="$2"; shift 2 ;;
    --step-art) STEPART="$2"; shift 2 ;;
    --features) FEATURES="$2"; shift 2 ;;
    --logos) LOGOS="$2"; shift 2 ;;
    --quotes) QUOTES="$2"; shift 2 ;;
    --integrations) INTEG="$2"; shift 2 ;;
    --again) AGAIN="--again"; shift ;;
    *) echo "FAIL  unknown flag $1" >&2; exit 1 ;;
  esac
done
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# The hero kind is decided by the founder's pick, not by the product bible. On an
# earlier dry run this script was run at stage 2, before the pick, with --hero product.
# The founder then picked a painting-led direction, the pick was never re-run, and
# the page lost every artwork footer and both picture handovers ("Rising arc",
# "Hero melts") without anyone choosing that. So: no pick, no picker.
if ! grep -q 'PICKED' "$CLIENT/brand/direction.md" 2>/dev/null; then
  echo "FAIL  no PICKED row in $CLIENT/brand/direction.md. The hero kind (--hero) comes from the" >&2
  echo "      picked direction's ground, so the sections cannot be picked before the founder picks." >&2
  echo "      At stage 2 take each direction's hero from the bench by hand; run this after the pick." >&2
  exit 1
fi
[ -n "$HERO" ] || { echo "FAIL  pass --hero. Read it off the picked direction in brand/vocab-map.md §2b: a painting or drawn ground is illustration, a photograph is photo, the product screen alone is product, no picture is words." >&2; exit 1; }
# One page per part of the page: hero, seams, stats, how, features. index.html is the hub.
BENCH="$HERE/../../../../artifacts/section-library"
FBENCH="$HERE/../../../../artifacts/footer-library/index.html"
OUT="$CLIENT/brand/sections.md"

# Names are the specimen titles on the bench. The check below fails the run if
# the bench no longer has one, so the rules cannot drift from the page.
E_BLUR="Blur-rise"; E_LINE="Line-rise, then the product lifts"; E_LETTER="Letter slide-up, the rest still"; E_GROW="The product grows as you scroll"
T_COL="Column wipe"; T_PIX="Pixel transition"
H_ARC="Rising arc"; H_PANEL="Panel grows to take over"; H_MARK="Mark floods the screen"; H_MELT="Hero melts into the next colour"
S_COUNT="Count-up stat band"; S_ROLL="Rolling figures with a stem chart"
W_STACK="Stacked step panels"; W_PHONE="Phone with stacking cards"; W_LINE="Steps along a line"; W_ROWS="Numbered rows that light up"; W_LABEL="Step panels with a running label"; W_SIDE="Pinned sideways steps"; W_LIST="Pinned list with a changing picture"; W_PHOTO="Picture cards that open in turn"
F_ALIVE="Three steps, one of them alive"; F_CAROUSEL="Step carousel"; F_PLAY="Cards that play on arrival"; F_GRID="Ruled grid of small diagrams"
C_ARC="Hanging arc into an illustrated close"
FT_EDGE="The name from edge to edge"; FT_CUT="The name cut by the page edge, under a scene"; FT_GHOST="The ghost name"; FT_SCENE="The name above an illustrated foot"; FT_FRAME="The ruled frame"; FT_INDEX="The index"; FT_SLAB="The colour slab"; FT_CARDS="Two cards"
FOOTERS=("$C_ARC" "$FT_EDGE" "$FT_CUT" "$FT_GHOST" "$FT_SCENE" "$FT_FRAME" "$FT_INDEX" "$FT_SLAB" "$FT_CARDS")
L_PHOTO="Product sinking into a photo"; L_WORDS="Words only"; L_SPLIT="Words left, the explanation right"
# The solution is a heading, never a section with its own picture (eight live sites, 24 Dec 2026:
# homepage-spine.md, 05 + 06). These two are the bench's words-only reveals.
M_MID="A heading lit from the middle out"; M_READ="A sentence that lights up as it is read"
# Logos, the problem section and the FAQ (benches added 24 Dec 2026).
G_LINE="One quiet line of logos"; G_RULE="Logos under a rule, beside a heading"; G_SWAP="A few logos that change in place"; G_ROW="The endless row"
P_CARDS="Picture cards that open in turn"; P_LIST="A list that steps by itself, with a bar and a changing picture"
Q_ONE="One answer open at a time"; Q_PLUS="A plus that becomes a minus"; Q_DOTS="Five dots that fold into a line"; Q_ROWS="Grey rows with a plus that turns"; Q_SPLIT="Heading left, ruled questions right"; Q_PHOTO="Big questions beside a photo"; Q_TINT="Tinted panels, one open"
# Wired 24 Dec 2026 so every finished specimen can be reached.
L_STILL="A still picture kept alive"; H_CARD="The hero pulls in to a card"
T_WAVE="Wave edge"; T_LIGHT="A soft wave of light between two colours"
S_BENTO="A stat bento: a ball, a drum and a ticking count"
U_MARKS="A ruled grid of marks"; R_WORDS="A testimonial that arrives word by word"; R_STACK="Stacking quote cards"
A_EDGE="The button is the bottom edge"; A_WHEEL="A wheel of tools steps round beside the copy"; A_CROWD="Pieces of the product crowd in from both edges"
FIT=("One headline line that changes" "Phone across the seam" "Words lift away, the phone climbs" "The film grows to the full width" "Glowing horizon seam" "Pinned portrait with a drawn figure" "A desktop screen that becomes a phone" "Pinned statements that scramble into each other" "Tiles gather and flip into one mark" "Conversation over a painted picture" "A checklist that ticks itself" "A product screen that assembles in depth" "A phone demo with tabs on one clock" "Cards fly in around a heading" "A heading ringed by placed pills on a painted band" "Quotes stream past a pinned heading" "Soft-focus light field with passing highlights" "Dappled light with a pointer trail" "Mosaic screen with a pointer spot" "Liquid colour ground with a bloom reveal" "A pointer spotlight on the big name" "A curtain of light falls behind the headline" "The page lifts off the closing scene" "Categories that open their questions" "Dense full-width questions")
EXTRA=("$U_MARKS" "$L_STILL" "$H_CARD" "$T_WAVE" "$T_LIGHT" "$S_BENTO" "$R_WORDS" "$R_STACK" "$A_EDGE" "$A_WHEEL" "$A_CROWD" "${FIT[@]}" "$G_LINE" "$G_RULE" "$G_SWAP" "$G_ROW" "$P_CARDS" "$P_LIST" "$Q_ONE" "$Q_PLUS" "$Q_DOTS" "$Q_ROWS" "$Q_SPLIT" "$Q_PHOTO" "$Q_TINT")
ALL=("$E_BLUR" "$E_LINE" "$E_LETTER" "$E_GROW" "$T_COL" "$T_PIX" "$H_ARC" "$H_PANEL" "$H_MARK" "$H_MELT" "$S_COUNT" "$S_ROLL" "$W_STACK" "$W_LABEL" "$W_SIDE" "$W_LIST" "$W_PHOTO" "$W_PHONE" "$W_LINE" "$W_ROWS" "$F_ALIVE" "$F_CAROUSEL" "$F_PLAY" "$F_GRID" "$L_PHOTO" "$L_WORDS" "$L_SPLIT" "$M_MID" "$M_READ")

[ -d "$CLIENT/brand" ] || { echo "FAIL  $CLIENT/brand does not exist — run init-client.sh first" >&2; exit 1; }
[ -f "$BENCH/hero.html" ] || { echo "FAIL  section benches not found at $BENCH" >&2; exit 1; }
[ -f "$FBENCH" ] || { echo "FAIL  footer bench not found at $FBENCH" >&2; exit 1; }
for name in "${FOOTERS[@]}"; do
  grep -qF "spec__name\">$name<" "$FBENCH" || { echo "FAIL  the footer bench has no specimen named \"$name\" — update the names in $0" >&2; exit 1; }
done
for name in "${ALL[@]}" "${EXTRA[@]}"; do
  grep -qF "spec__name\">$name<" "$BENCH"/hero.html "$BENCH"/seams.html "$BENCH"/stats.html "$BENCH"/how.html "$BENCH"/features.html "$BENCH"/faq.html "$BENCH"/surfaces.html "$BENCH"/cta.html || { echo "FAIL  no section bench has a specimen named \"$name\" — update the names in $0" >&2; exit 1; }
done
case "$HERO" in ""|photo|illustration|product|words|plain) ;; *) echo "FAIL  --hero must be photo, illustration, product, words or plain" >&2; exit 1 ;; esac
case "$LOGO" in ""|solid|detailed) ;; *) echo "FAIL  --logo must be solid or detailed" >&2; exit 1 ;; esac
case "$STEPART" in ""|photos|screens|phone|none) ;; *) echo "FAIL  --step-art must be photos, screens, phone or none" >&2; exit 1 ;; esac
for n in "$FIGURES" "$STEPS" "$FEATURES" "$LOGOS" "$QUOTES" "$INTEG"; do
  case "$n" in ""|*[!0-9]*) [ -z "$n" ] || { echo "FAIL  --figures, --steps, --features, --logos, --quotes and --integrations take a whole number" >&2; exit 1; } ;; esac
done

if [ -f "$OUT" ] && [ "$AGAIN" != "--again" ]; then
  echo "Already picked (pass --again only if the founder rejected it):"; echo; cat "$OUT"; exit 0
fi

# /dev/urandom, not $RANDOM: see pick-nav.sh.
roll() { echo $(( $(od -An -N2 -tu2 /dev/urandom | tr -d ' ') % $1 )); }
one_of() { local n=$#; local i; i=$(roll "$n"); shift "$i"; echo "$1"; }

# Hero entrance. The product-grows entrance needs a real product shot to grow.
if [ "$HERO" = "product" ]; then entrance="$(one_of "$E_BLUR" "$E_LINE" "$E_LETTER" "$E_GROW")"
else entrance="$(one_of "$E_BLUR" "$E_LINE" "$E_LETTER")"; fi

# Hero layout: only two hero kinds have a measured layout on the bench.
case "$HERO" in
  photo) layout="$L_PHOTO when the product screen stands on the photo; \"$L_STILL\" when the photo stands alone" ;;
  illustration) layout="$L_STILL" ;;
  words|plain) layout="$L_WORDS" ;;
  "") layout="NOT DECIDED. Pass --hero. A photo with the product screen takes \"$L_PHOTO\"; a hero with no picture takes \"$L_WORDS\"" ;;
  *) layout="none measured for this hero kind; follow the entrance specimen's own layout" ;;
esac

# Hero handover: what the hero is made of decides the pool.
case "$HERO" in
  photo|illustration) handover="$(one_of "$H_ARC" "$H_MELT" "$H_CARD")"; why="the hero is one full picture" ;;
  product)
    # A product that already grows on scroll must not grow again as a panel.
    if [ "$entrance" = "$E_GROW" ]; then handover="$T_PIX"; why="the hero is a product shot that already grows on scroll"
    else handover="$(one_of "$H_PANEL" "$T_PIX")"; why="the hero is a product shot"; fi ;;
  words|plain)
    if [ "$LOGO" = "solid" ]; then handover="$(one_of "$H_PANEL" "$T_PIX" "$H_MARK")"; why="the hero has no picture and the logo is a solid shape"
    else handover="$(one_of "$H_PANEL" "$T_PIX")"; why="the hero has no picture"; fi ;;
  *) handover="NOT DECIDED"; why="pass --hero. A full photo or illustration takes \"$H_ARC\" or \"$H_MELT\"; a product shot or a words-only hero takes \"$H_PANEL\" or \"$T_PIX\"; \"$H_MARK\" only when the logo is a solid shape" ;;
esac

# Seams further down: one kind per page, so a pixel handover fixes the kind.
if [ "$handover" = "$T_PIX" ]; then seams="$T_PIX"; else seams="$(one_of "$T_COL" "$T_PIX" "$T_WAVE" "$T_LIGHT" "none")"; fi

# Stats: only figures the client supplied. One figure that carries the page rolls; a row counts.
if [ -z "$FIGURES" ]; then stats="NOT DECIDED. Pass --figures with the number of figures the client supplied. None means no stat section; one takes \"$S_ROLL\"; two or more take \"$S_COUNT\""
elif [ "$FIGURES" -eq 0 ]; then stats="none (the client supplied no figures, and none may be invented)"
elif [ "$FIGURES" -eq 1 ]; then stats="$S_ROLL"
elif [ "$FIGURES" -eq 3 ]; then stats="$(one_of "$S_COUNT" "$S_BENTO")"
else stats="$S_COUNT"; fi

# How it works: the one pinned section on the page.
if [ -z "$STEPS" ] || [ -z "$STEPART" ]; then how="NOT DECIDED. Pass --steps and --step-art. A phone app takes \"$W_PHONE\"; steps with no picture of their own take \"$W_LINE\"; three steps with photos take \"$W_PHOTO\"; steps shown as product screens take \"$W_LIST\", \"$W_STACK\" or \"$W_LABEL\" for three, and \"$W_LIST\" or \"$W_SIDE\" for four or more"
elif [ "$STEPART" = "photos" ] && [ "$STEPS" -le 3 ]; then how="$W_PHOTO"
elif [ "$STEPART" = "phone" ]; then how="$W_PHONE"
elif [ "$STEPART" = "none" ]; then how="$W_LINE"
elif [ "$STEPS" -ge 4 ]; then how="$(one_of "$W_LIST" "$W_SIDE")"
else how="$(one_of "$W_LIST" "$W_STACK" "$W_LABEL")"; fi

# Features: the count decides.
if [ -z "$FEATURES" ]; then feats="NOT DECIDED. Pass --features. Three take \"$F_ALIVE\" or \"$F_PLAY\"; four or five take \"$F_CAROUSEL\"; six or more take \"$F_GRID\""
elif [ "$FEATURES" -le 3 ]; then feats="$(one_of "$F_ALIVE" "$F_PLAY")"
elif [ "$FEATURES" -le 5 ]; then feats="$F_CAROUSEL"
else feats="$F_GRID"; fi

# Logos: only logos the client really has. A few stand still or change in place; a row slides only when it can fill itself.
if [ -z "$LOGOS" ]; then logos="NOT DECIDED. Pass --logos with the number of customer logos the client may show. None means no logo row; one to three take \"$G_LINE\" or \"$G_RULE\"; four to seven take \"$G_SWAP\" or \"$G_RULE\"; eight or more take \"$G_ROW\""
elif [ "$LOGOS" -eq 0 ]; then logos="none (the client has no logos to show, and none may be invented)"
elif [ "$LOGOS" -le 3 ]; then logos="$(one_of "$G_LINE" "$G_RULE")"
elif [ "$LOGOS" -le 7 ]; then logos="$(one_of "$G_SWAP" "$G_RULE")"
else logos="$(one_of "$G_ROW" "$G_RULE")"; fi

# Problem: a features-type section with three pictures of the old way going wrong. It comes from the same
# bench as the features but must never be the same specimen, so the pain does not look like the product.
ppool=(); for c in "$F_ALIVE" "$F_PLAY" "$P_CARDS" "$P_LIST"; do [ "$c" = "$feats" ] || ppool+=("$c"); done
problem="$(one_of "${ppool[@]}")"

# Use cases may be the same type as the features, but never the problem specimen.
upool=(); for c in "$feats" "$P_CARDS" "$P_LIST"; do [ "$c" = "$problem" ] || upool+=("$c"); done
uses="$(one_of "${upool[@]}")"

# Trust (control, security, data handling): small points in a quiet grid, as on trykuote.com and folkfold.com.
if [ "$feats" = "$F_GRID" ]; then trust="a plain two-column list of four points, each a short title and one sentence (as on trykuote.com); no specimen, because the features already use \"$F_GRID\""
else trust="$(one_of "$F_GRID" "$U_MARKS"), with four to six points and a small mark each, no large picture. \"$U_MARKS\" only for standards the client really holds"; fi

# Customer quotes: only real ones.
if [ -z "$QUOTES" ]; then quotes="NOT DECIDED. Pass --quotes with the number of customer quotes the client may publish. None means no quote section; one or two take \"$R_WORDS\"; three or more take \"$R_WORDS\" or \"$R_STACK\""
elif [ "$QUOTES" -eq 0 ]; then quotes="none (the client has no quotes to publish, and none may be invented)"
elif [ "$QUOTES" -le 2 ]; then quotes="$R_WORDS"
else quotes="$(one_of "$R_WORDS" "$R_STACK")"; fi

# Closing banner. The wheel of tools only when the client really connects to six tools or more.
if [ -n "$INTEG" ] && [ "$INTEG" -ge 6 ]; then cta="$(one_of "$A_EDGE" "$A_CROWD" "$A_WHEEL")"; else cta="$(one_of "$A_EDGE" "$A_CROWD")"; fi

# FAQ. "$Q_PHOTO" is left out of the draw because it needs a client photo.
faq="$(one_of "$Q_ONE" "$Q_PLUS" "$Q_DOTS" "$Q_ROWS" "$Q_SPLIT" "$Q_TINT")"

# Footer, from the footer bench. The hanging arc is the rising arc's pair. Two more need the
# client's own artwork, so they are only in the pool when the hero already proves there is some.
if [ "$handover" = "$H_ARC" ]; then close="$C_ARC (the pair of the hero's arc; it needs its own full picture)"
else
  case "$HERO" in
    photo|illustration) close="$(one_of "$FT_EDGE" "$FT_GHOST" "$FT_FRAME" "$FT_INDEX" "$FT_SLAB" "$FT_CARDS" "$FT_CUT" "$FT_SCENE")" ;;
    "") close="NOT DECIDED. Pass --hero. \"$FT_CUT\" and \"$FT_SCENE\" need the client's own artwork; the other six footers do not" ;;
    *) close="$(one_of "$FT_EDGE" "$FT_GHOST" "$FT_FRAME" "$FT_INDEX" "$FT_SLAB" "$FT_CARDS")" ;;
  esac
fi

{
  echo "# Homepage sections"
  echo
  echo "Picked from the section benches (\`artifacts/section-library/\`: hero, seams, stats, how, features, surfaces, cta, faq) and the footer bench (\`artifacts/footer-library/index.html\`) on $(date +%Y-%m-%d)."
  echo "What the client has decided each line; chance only chose between specimens that fit equally."
  echo "Take the mechanism and timings from the bench; take every colour, face and radius from \`brand/style-guide.md\`."
  echo "Every picture or logo slot on a specimen is replaced with the client's real file."
  echo "Problem, features, use cases and trust may share a layout type; their micro UI and images are what differ. What each must show: \`references/section-visuals.md\`."
  echo
  echo "- Hero layout: $layout"
  echo "- Hero entrance: $entrance"
  echo "- Hero to first section: $handover ($why)"
  echo "- Seams further down: $seams"
  echo "- Logos: $logos"
  echo "- Problem: $problem (three problems, each picture showing the old way going wrong; not the features specimen)"
  echo "- Stats: $stats"
  echo "- Solution: the heading of How it works, with \"$M_MID\" (words only: one heading and at most one sentence, no picture; the product is first shown in How it works). Only if the solution needs two or three short paragraphs, take \"$M_READ\" in its place"
  echo "- How it works: $how"
  echo "- Features: $feats (use cases may take the same type)"
  echo "- Use cases: $uses"
  echo "- Customer quotes: $quotes"
  echo "- Trust: $trust"
  echo "- FAQ: $faq (with a client photo, \"$Q_PHOTO\" may replace it)"
  echo "- Closing banner: $cta (the house rounded Book-a-demo banner; the whole banner is the link)"
  echo "- Footer: $close"
  echo
  echo "Pictures (picture-led sites): give every section one holder from \`artifacts/section-library/pictures.html\`: none, ground, frame, thumb, banner or edge. At most three grounds, never two in a row; none behind the FAQ, quotes, stats, logos or short lists. Each ground leaves by a fade, a sideways wash or a seams specimen, never a hard cut."
  echo "Limits: this page has one hero handover and one pinned section (How it works). Do not pin anything else."
  echo "Other pages (features, use cases, pricing) use the entrances and the looping feature cards only: no handover, no pinning. If one of them needs a How it works, it takes \"$W_ROWS\". A features or use-case page takes the hero layout \"$L_SPLIT\"."
  echo
  echo "Not drawn by chance, because each needs a fact about the product. Swap one in only when its opening line on the bench fits this client, and keep to one pinned section:"
  for name in "${FIT[@]}"; do echo "  - $name"; done
  echo
  echo "Given: hero=${HERO:-not given}, logo=${LOGO:-not given}, figures=${FIGURES:-not given}, steps=${STEPS:-not given}, step art=${STEPART:-not given}, features=${FEATURES:-not given}, logos=${LOGOS:-not given}, quotes=${QUOTES:-not given}, integrations=${INTEG:-not given}."
} > "$OUT"

echo "Picked:"; echo; cat "$OUT"
