# Style vocabulary — words for the direction, not values for the build

This file exists for one job: **give a non-designer a way to point.**

The hardest part of a design brief is not taste — the founder usually has that.
It is vocabulary. "Make it feel nice" is unactionable; "Wabi Sabi meets Light
Academia" lands in one phrase. That is what this list is for.

**It is the top half of a two-layer system. It is never the build spec.**

| Layer | What it holds | Who produces it |
|---|---|---|
| This file | ~50 named directions, 2 lines each | asked of **the human**, at intake |
| `dissections/` | real hexes, type scales, spacing units, ratios | measured by the **agent**, from real sites |

A style name picks the neighbourhood. `scripts/dissect-site.sh` gets the street
address. Skipping the second layer is how every client ends up with the same page.

> **Sources.** (1) Himanshu Bhardwaj, "50 Design Styles Every Designer Should
> Know for Better Prompting", UX Planet, Aug 2025 — the 50 names and their Core
> Elements. (2) **Electroforma, "EF // visual cores"** (Pinterest, 174 sections,
> 4,352 pins) — the niche list below, harvested 2026-12-02. Only about seven names
> appear in both, so they are complementary.
>
> The hard rule and the tier hierarchy below are **not** from either source. The
> article's own advice is to open your prompt with a style name, which works for
> an image model and fails for an agent writing CSS.

## Three tiers, and they are not equal

The single most useful thing in the Electroforma board is that most of its names
are **techniques**, not moods. That distinction decides how much a name is worth:

| Tier | Example | Why |
|---|---|---|
| **Technique** — how it was physically made | Risograph, Mezzotint, Cyanotype, Xerox, Dot Matrix | **Best.** Names a production method, so it is reproducible. "Risograph" means visible misregistration and a limited spot-ink set. You can implement that. |
| **Reference** — one specific body of work | The Grand Budapest, Gzhel, Suprematic, Satriale's Pork Store | **Sharpest.** Points at real artifacts you can go and measure, instead of a category whose average you'd guess. |
| **Mood / core** — a feeling | Hopecore, Dreamcore, Cozy Blanket, Ethereal | **Weakest alone.** This is where the model substitutes its average. Only useful paired with one of the above. |

**Prefer a technique or a reference. If the human gives you only a mood, your job
is to convert it into one of the other two before you build anything.**

## The hard rule

**A style name is an input to measurement, never a substitute for it.**

The article gives zero numbers across all fifty styles, and that is not a flaw in
the article — categories are the right altitude for naming a direction. But an
agent that reads "beige/gray palettes, clean sans-serif" and then *invents* the
beige has produced the model's average of Japandi, which is what every other
agent reading the same words will also produce.

So the sequence is:

1. The human names a direction from this list (or two — see mixing).
2. The agent finds **three real sites** in that direction and dissects them.
3. The style guide is written from the measurements, not from the style's prose.
4. `scripts/verify-build.sh` gates the result.

If a named style has no dissection behind it yet, step 2 is the work. Do not fill
the gap from memory.

## Mixing is the mechanism, not a flourish

This is the article's most useful idea and it deserves the emphasis.

A single style name resolves to the model's **average** of that style, because an
average is exactly what a model has. An *intersection* of two has no average to
fall back on — "Bauhaus × Wabi Sabi" is not a thing anyone has pre-digested, so
it forces an actual decision at every token.

Ask the human for **two**, and make them pull in different directions. The
strongest pairing is not two moods — it is:

- one **technique or reference** (what it is made of: Risograph, Cyanotype, Mezzotint, Suprematic, Bauhaus, Letterpress)
- one **mood** (what it should feel like: Hopecore, Wabi Sabi, Dark Academia, Cozy Blanket)

The technique constrains the execution; the mood aims it. A mood on its own has
nothing holding it to the page.

kuote, named after the fact, is roughly **Wabi Sabi × Utilitarian** — a treated
photographic ground and warm paper, carrying a dense table of broker mechanics.
Neither name alone would have produced it.

## The list

Marked for use as a **product site's** visual language:
**●** works as a whole site · **◐** works as an accent or one section · **○** decorative, for illustration only.

### Structural — pick one of these
| | Style | Core elements (article's words, compressed) |
|---|---|---|
| ● | **Bauhaus** | grids, sans-serif, red/blue/yellow, circle-triangle-square, minimal text |
| ● | **Modular Typography** | type as the layout system |
| ● | **Utilitarian** | function first, no ornament |
| ● | **Bento Box** | compartmented cards, equal weight |
| ● | **Brutalism** | raw, bold, purposefully unrefined |
| ● | **Neo-Brutalism** | bold colour, large type, stark layouts, purposeful asymmetry |
| ● | **Mid-Century** | restrained palette, confident geometry |
| ◐ | **Pixel Art** | deliberate low resolution |
| ◐ | **Rebus** | picture-as-word substitution |

### Atmospheric — pick one of these
| | Style | Core elements (article's words, compressed) |
|---|---|---|
| ● | **Japandi** | light woods, beige/grey, clean sans-serif, minimal icons, natural materials |
| ● | **Wabi Sabi** | earthy tones, rough texture, natural light, organic form, asymmetry |
| ● | **Light Academia** | warm paper, scholarly restraint |
| ● | **Glassmorphism** | frosted translucency, layered depth |
| ● | **Luxury Typography** | type carries the whole impression |
| ◐ | **Ethereal** | soft, diffuse, weightless |
| ◐ | **Aurora** | luminous gradient fields |
| ◐ | **Cottagecore / Farmhouse** | pastoral warmth, worn surfaces |
| ◐ | **Dark Magic Academia** | low key, candlelit, serious |
| ◐ | **Nautical** | maritime palette, rope and chart motifs |
| ◐ | **South West / Wild West** | desert warmth, rugged heritage |
| ◐ | **Synthwave** | neon on dark, horizon lines |
| ◐ | **Tenebrism** | extreme light-dark contrast, one lit subject |
| ◐ | **Mystical Western** | desert heritage with an occult edge |
| ◐ | **Gothic** | vertical drama, dark weight |
| ◐ | **Y2K** | chrome, bubble forms, early-web optimism |
| ◐ | **Vaporwave** | pastel decay, retro-digital nostalgia |
| ◐ | **Neo Frutiger Aero** | glossy nature-tech optimism |

### Decorative — illustration and ornament, not a site's language
Neoclassical ○ · Baroque ○ · Filigree ○ · Acanthus ○ · Anthropomorphic ○ ·
Conceptual Sketch ○ · Memphis ○ · Bohemian ○ · Shabby Chic ○ · Victorian ○ ·
Art Deco ◐ · Art Nouveau ○ · Kitsch ○ · Cybercore ○ · Pop Art ○ · Graffiti ○ ·
Pointillism ○ · Mixed Media ○ · Steampunk ○ · Kawaii ○ · Coquette ○ ·
Surrealism ○ · Scrapbook ○

Art Deco is marked ◐ rather than ○ because its geometry survives translation to
a product site where the others' ornament does not.

## The Electroforma list — 174 niche cores

From Jaz's own board, which is worth more than the article because the names are
sharper and many are techniques. Grouped by tier; **bold** = measurable as-is.

### Technique — how it was made (prefer these)
**Mezzotint** · **Cyanotype** · **Scanography** · **Risograph** · **Lettrism** ·
**Embossing** · **ASCII** · **DOT MATRIX** · **XEROX BRUTALISM** · **Low Poly** ·
**Pixel Lace** · **8-Bit** · **Spray** · **Cutting Out** · **Mosaic** ·
**Magazine Collage** · **Mail Art** · **Zine** · **Newspaper** · **Vintage Stamps** ·
**Vinyl Stickers** · **Bumper Stickers** · **Handmade** · **Pottery** · **VHS** ·
**Analog** · **Photo-first** · **INK DRIFT** · **PAPER TRAIL** · **GLUE THEORY** ·
**Confetti** · **Heatmap** · **Infographic** · **Numbers** · **Color Spaces** ·
**CHROMATIC ORDER** · **COLOUR BLOCK** · **Holographic Iridescence**

### Reference — one specific body of work (sharpest)
**Suprematic** · **Sots Art** · **Gzhel** · **Tropicália** · **Bauhaus** ·
**Art Deco** · **Googie** · **Soviet Union Books** · **The Grand Budapest** ·
**Satriale's Pork Store** · **Renaissance Revival** · **Slavic Folk** ·
**Partisan** · **Afrofuturism** · **Memento Mori** · **Pop Art** ·
**EC Horror Comics** · **Visual Kei** · **Acid House** · **Beatnik** ·
**Feminism 2nd Wave** · **Ivy League** · **McBling** · **FIFA** · **Arial Rebirth** ·
**Frutiger Metro** · **Cassette Futurism** · **70s Sci-Fi** · **Adventure Pulp** ·
**Catholic Kitsch** · **Disco Deco** · **Indie Sleaze** · **Skate Culture** ·
**Wabi-Sabi** · **Industrial** · **Utilitarian** · **Scandi Functional** ·
**Geometric Hard-Edge** · **Naive** · **High Fashion** · **Sports Car** · **Biker** ·
**Ancient** · **Acubi** · **Gilded Folk** · **MODERN FOLK** · **Kawaii** · **2000s Web**

### Mood / core — needs pairing with one of the above
Hopecore · Horrorcore · Dreamcore · Angelcore · Webcore · Kidcore · Liminal ·
Cozy Blanket · Fairy Tale · Witchcraft · Xpiritualism · Techno Magic ·
Dark Academia · Utopian Scholastic · Whimsigothic · Decadence · Body Horror ·
Asian Horror · Low Poly Fear · Leopard Grunge · Corporate Grunge ·
Clean Girl Brutalism · Corporate Hippie · Gen X Soft Club · Hipness Purgatory ·
Internet Awesomesauce · Avant Basic · New Genericana · Factory Pomo · Suburbia ·
2000s Preppy · Curly Girly · Girlhood · Chrome Heart · Neon Ooze · New Liquid ·
Blob World · Hyper Bloom · Flower Mist · Soft Future · Solarpunk · Organic Tech ·
Electro Biomorph · Abstract Tech · Cyberdelia · Neo Y2K · Y2K Outline ·
Pacific Punk Wave · Airbrush Surrealism · Midnight Sun · The Riviera ·
Pastel Southwestern · Arabian · Asian Chic · DORFic · Wildstyle · Claymorphism ·
Urban Void · 2026 Austurbane · Retro Gorpcore · Good Food · FOOD POP ·
Sense of Science · Microbiology · CELL CULTURE · Faces · Pix Bug ·
New Paperback Chic · DISCO ROMANCE · DREAM MACHINE · SPEC MODE · DOODLE CLUB ·
FUN FACTORY · OBJECT OBSESSION · STICKER RIOT · MARKET MAYHEM · CURIO INDEX ·
EDITORIAL PUZZLE · DESKTOP DAYDREAM · OFF-DUTY MODERN · UTILITY CORE ·
FLORA CLUB · VELVET FREQUENCY · PRISM WEATHER · TYPE RIOT · FIELD THEORY ·
Anti AI · Pre-K

The ALL-CAPS entries look like the board author's own coinages rather than
established names — treat them as a mood that needs a reference attached, and
expect the model to have no prior for them at all. That is a feature: nothing to
average means nothing to default to.

## The credibility floor, and the character budget

Two rules that override every style name in this file. They came from the
founder, and they are the difference between a design that is interesting and
one that gets used.

### 1. Clear the floor before you add character

Every industry sets a floor: what a reader must see before they will believe
this is a legitimate business. For B2B insurance, finance, healthcare and most
SaaS the floor is roughly — clean, legible, dense where density is honest, no
visual jokes, no ornament competing with the content.

**A style that cannot clear the floor is wrong for that client regardless of how
good it looks.** Neo Y2K, McBling, Kidcore, Horrorcore, Asian Chic and most of
the Mood tier fail it for a B2B product — not because they are bad, but because
they *spend credibility the buyer has none to spare*. Brutalism is not a bad
style; it is a bad style for a product whose buyer carries the E&O policy, and a
very good one for a design studio.

Ask of any candidate: **does this reader have credibility to spend?** A studio,
a games company, a fashion label does. An insurance product does not.

### 2. Spend the character in exactly one place

Once the floor is cleared, distinctiveness comes from **one** unconventional
element, with everything else deliberately ordinary. That is the whole trick.

kuote: clean, quiet, dense, conventional type — and then a treated pastoral
photograph behind the frames. One deviation. It reads as professional *because*
the rest is plain, and as memorable *because* of the one thing that is not.

The failure mode is spending it everywhere: an unusual ground AND an unusual
typeface AND an unusual grid AND loud colour. That is not four times as
characterful, it is illegible, and it fails the floor.

> **Do not follow the category.** kuote defies both its competitors and its
> industry's conventions, and that is why it works. The floor is a constraint on
> *credibility*, not a licence to copy what everyone else does. Meet the floor,
> then import character from outside the category entirely.

## Three scans, not one

Replacing the old "find references" step, which leaned too narrow. Each scan has
a different job and you need all three:

| Scan | Where | What it gives you |
|---|---|---|
| **Broad industry** | the sector, not the competitor — SaaS, insurance, healthcare, fintech | The **credibility floor**. What this reader already expects, the density they tolerate, what signals a real business. |
| **Direct competitor** | the two or three named rivals | The **anti-reference** only. What to avoid, and what the category default looks like. Never a model to copy. |
| **Outside the category** | anywhere — the dissection library, a reference the founder loves | The **character**. kuote's pastoral photography came from here, not from insurance. |

Scan one is the one most often skipped, and skipping it is how a beautiful design
gets rejected as "not serious enough". Scan three is the one that makes two
clients in the same industry look different.

## How to guide a human to a direction

**The human never picks from this list.** 224 names is worse than asking "what do
you want" — most of these names mean nothing to a founder, and a menu that long
produces a shrug or a random stab. This file is *your* palette. They choose from
pictures.

Five steps. Do not skip to step 3.

### 1. Ask about the business, not the design

**Usually you do not ask these — you derive them.** The user drops an org brief
and a product bible, and all four answers are in there. Read it and write the
four answers down explicitly before shortlisting, so the direction is traceable
to something they said rather than to your taste. Ask only for what the bible
genuinely does not cover.

A non-designer cannot answer "serif or sans", but answers all of these easily,
and each one constrains the direction without naming it:

| Ask | What it decides |
|---|---|
| "Who signs the cheque, and what are they afraid of?" | Restraint vs. energy. A buyer who fears looking foolish needs sobriety; one who fears being boring needs the opposite. |
| "What does the product actually *do* to earn its money?" | Density. A page carrying a table of broker mechanics cannot use the same grammar as one carrying a single photograph. |
| "Name a competitor whose site you do NOT want to resemble." | The category default — the thing to avoid. Usually sharper than anything they admire. |
| "Premium, or accessible?" | Ornament budget, and how much white space reads as confidence vs. as emptiness. |

Nothing here is a design question. That is deliberate.

### 2. *You* shortlist three directions from this file

Three. Not two — a binary feels rigged. Not five — that is a menu again. Each one
a **technique-or-reference × mood** pair, with one line tying it to what they
said in step 1:

> "Your buyer is a broker who fears looking unserious, and the page carries a lot
> of numbers. So: **Risograph × Utilitarian** — printed-ledger texture over a
> dense table. **Cyanotype × Wabi-Sabi** — same density, cooler and quieter.
> **Suprematic × Utility Core** — hard geometry, no texture at all."

Say *why* each is on the list. A shortlist without reasons is still a shrug.

### 3. Build all three. Same content, three treatments

This is the step that actually works, and the only one that cannot be skipped.
Show **real page sections with their real copy** in each direction — never
swatches, never a moodboard, never a style name on its own. A founder who cannot
tell you what they want will tell you instantly which of three pages is wrong.

kuote went this way: five arms, same content, built and served side by side. The
pick took seconds once there was something to look at, after weeks of adjectives
going nowhere.

### 4. Ask what is WRONG, not what is right

"Which is wrong?" is a far easier question than "which is right", and the answers
are more useful. Kill one, then ask what is wrong with the two survivors. The
complaints are the brief: *"too cold", "feels like a bank", "the photo is doing
nothing"* are all actionable in a way "I like the second one" is not.

Expect the winner to be a hybrid. kuote's was.

### 5. Only now measure

A direction has won. It is still only words. Go find **three real sites** in it
and run `scripts/dissect-site.sh` on each, then write the style guide from what
came back. Every hex, every tracking value, every spacing unit comes from a
measurement — none from the style's prose and none from this file.

Then `scripts/verify-build.sh` gates the result.

### The failure mode to watch for

If you find yourself asking the human to choose between *words*, you have skipped
step 3 and you are about to build the model's average of whichever word they
picked. Go build the three pages.

## What never transfers

Repeating the law from SKILL.md, because this file is where it is most likely to
be broken: the **style name** transfers between clients. The **values** you
measured for the last client never do. Two projects may both be named
"Japandi × Bento Box" and must still not share a single hex.
