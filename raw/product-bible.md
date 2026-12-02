# RemoteOperative — Product & Positioning Bible

**Last updated:** 30 November 2026
**Scope decision:** **EXCAVATORS ONLY.** This bible is written for selling remote operation of hydraulic excavators, and nothing else is in primary positioning. Other hydraulic machine classes are **parked** — documented in one section at the end so they are ready if a customer asks, and excluded from positioning, landing pages and ICP definitions. A product sold as "works on anything" sells nothing to anyone.

**Sources, in priority order:**
1. Launch HN thread, 78 comments — richest source of founder verbatim and operator objections (Nov 2025)
2. YC S25 company profile + YC launch post ("Waymo for excavators")
3. AngelsRound investment memo (funding, unit economics, bull/bear case)
4. Pre-rebrand site archive (`useflywheel.ai`) — a 3-URL one-pager
5. `/memory/remoteoperative-company-research.md` (step 1), `/memory/remoteoperative-competitive-landscape.md` (step 2), `/memory/remoteoperative-machine-class-expansion.md` (step 3), `/memory/remoteoperative-top-25-keywords.md`
6. Industry sources: International Mining, Equipment World, Construction Equipment, Cat / Komatsu / Teleo / RCT / BuilderX product pages, AGC 2026 Workforce Survey

**⚠️ Confidence note.** RemoteOperative's own site (`remoteoperative.com`) **does not resolve** as of this date. There is no live product page, pricing page, case study or customer logo to work from. Every product claim below traces to the **pre-rebrand** company (Flywheel AI), which is the same team and same product per your confirmation. Treat this bible as accurate about the product and provisional about the brand presentation.

---

## Identity

| Field | Detail |
|---|---|
| **Company** | RemoteOperative (rebranded from Flywheel AI, 30 Nov 2026) |
| **URL** | https://www.remoteoperative.com/ *(does not resolve — placeholder)* |
| **Product** | Retrofit hardware + low-latency teleoperation software that makes an existing hydraulic excavator remotely operable |
| **Category we are creating** | Excavator teleoperation retrofit |
| **Backed by** | Y Combinator S25 · Pioneer Fund · ~$500K pre-seed raised, **$3M seed in progress (YC lead)** |
| **Founders** | Jash Mota (CEO) — ex-CEO Centauri Robotics; built India's first hot-food robotic kiosk; **sold robots to ISRO and Accenture**; built a teleop tool with Accenture as end user. Mahimana Bhatt (CTO) — ex-Motional senior robotics engineer; owned ML data + eval pipeline running **50K simulations/day** |
| **Team** | 2 (per YC) / 2–10 (per LinkedIn). No sales, no marketing, no support function |
| **Stage** | Seed. **3 paying customers.** "Growing multimillion-dollar pipeline." |
| **Location** | San Francisco (2051 Third Street). YC lists Singapore for the entity. Treat HQ as SF Bay Area |
| **Notable** | Finalist, **Hitachi Construction Machinery LANDCROS Innovation Studios Challenge Europe 2026** (pitching Amsterdam, 3 Dec 2026). Open-sourced a 100-hour excavator teleop dataset on HuggingFace (`FlywheelAI/excavator-dataset`, Volvo EC380, 4 cameras @25fps, 25Hz expert actions, LeRobot format) |
| **Competitors in our lane** | **Flywheel AI** (our former identity, now a direct rival), Gravis Robotics, TerraFirma, Steer, Remoquip, ARAV, OEDO, BuilderX, GESAR, NeuralMiles |

---

## What RemoteOperative Is

RemoteOperative sells a **retrofit kit that turns an excavator you already own into a remotely operated machine**, plus the software to run it from a laptop and a pair of joysticks. It installs in roughly two hours, it is removable, and manual operation keeps working the whole time. An operator sits somewhere else — a site trailer, an office, another state — and runs the machine with the same hydraulic feel they'd have in the cab.

**One-liner (pre-rebrand, founder's words):** *"Waymo for excavators."*

**The one we should actually use** — because it sells what we can ship today, not what we can't:
> **"Your machine, your operator, a different room."**

### X-Factor / Wedge

> RemoteOperative **mechanically actuates the machine's own joysticks and pedals**, while every competing retrofit **intercepts the machine's electronic control bus (CAN-bus spoofing)** or **replaces the machine entirely**.

This is the most important thing in this document, because it is not a feature — it is an architectural choice, and competitors cannot copy it without abandoning their product.

Why it's a wedge, mechanically: most excavators **have no electronic control layer to intercept**. The joystick drives a *pilot hydraulic circuit*, which proportionally moves the cylinders in the *main hydraulic circuit*. There is nothing digital in the loop. A CAN-spoofing retrofit therefore only works on the subset of machines with electronic controls — and those are **single-brand, single-generation**. As the founder put it: *"CAN spoofing really limits compatibility to a few machines/brands."*

Three things fall out of the mechanical choice, and each is a commercial consequence:

1. **Machine-agnostic.** Any make, model, year. Mixed fleets, 20-year-old iron. A CAN-interception competitor structurally cannot claim this.
2. **Real force feedback.** Because the actuator moves the *actual* hydraulic control, the machine's native resistance returns through it. This is what makes **bilateral haptic force feedback** possible — the thing every drive-by-wire retrofit gives up. The founder: *"we are able to achieve bilateral telepresence, which essentially gives the torque (haptic) feedback over the internet!"*
3. **Two-hour, reversible install that doesn't block manual operation.** Beats OEM dealer-scheduled field kits (weeks) and integration projects (months). A contractor can trial it without betting a machine.

**What is NOT the wedge:** autonomy. We sell teleoperation today. The data/autonomy story is an investor narrative and a long-term option — and it is now a $1B+ arms race we cannot win.

---

## Core Workflow Gaps RemoteOperative Fills

Five specific jobs, each with no good answer short of "put a person in the cab."

1. **Filling the operator seat when there is no operator.** Not "operators are expensive" — **operators do not exist**. 87–91% of firms report open hourly craft positions; 41% have turned down work. The gap isn't filled by a cheaper machine; it's filled by letting the operator you *do* have run a second machine from somewhere else.

2. **Running a second shift without a second crew.** Earthworks is often shift-limited by staffing, not machine availability. One teleoperator covering two machines across two shifts is the utilisation story.

3. **Keeping a skilled operator productive when they can't climb into a cab.** A 58-year-old with a back injury, a medical restriction, or a retirement date is currently a **lost operator**. Cat markets remote control for exactly this reason ("operators who have had medical concerns … return to work").

4. **Working where a person cannot go, using the machine you already own.** Demolition, unstable ground, contaminated soil, high walls, blast zones. Today the answers are: buy a purpose-built demolition robot (single-task, expensive), buy an OEM teleremote field kit (new machine, single brand), or don't bid.

5. **Getting capacity out of iron sitting idle.** Contractors routinely own machines whose bottleneck is the seat, not the machine. Each idle excavator is a fixed cost earning nothing.

### Why Adjacent Tools Don't Solve This

| Tool Category | What It Does | Why It Falls Short |
|---|---|---|
| **A human in the cab** (the real competitor) | The status quo. ~$28.78/hr median, **$65–95K/yr fully loaded**, union prevailing wage $80–105/hr. Machine + operator bills **$140–205/hr** on a 20–30t machine | There is nobody to hire — 41% of contractors have turned work down for this reason. And it puts a person inside the swing radius every day |
| **OEM teleremote field kit** (Cat Command, Komatsu, Hitachi, Liebherr LiReCon, Volvo) | Dealer-installed remote control; LOS (≤400 m) and/or NLOS command station | **Single brand. New-machine era. Dealer-scheduled.** Nothing for a mixed fleet or older iron — which is most fleets |
| **CAN-bus / drive-by-wire retrofit** (Teleo/Havoc, Gravis, Steer, NeuralMiles) | Intercepts the machine's electronic controls | Requires electronic controls to exist. A few brands and vintages only, and **loses the hydraulic feel** the operator relies on |
| **Purpose-built remote machines** (Brokk, Husqvarna DXR) | Machines designed to be remote from the ground up | Single-task, single-purpose, high CAPEX. You buy a machine to solve one problem |
| **Safety tech only** (blind-spot cameras, proximity warning, spotters/banksmen) | Makes the cab operator safer, or pays a person to watch | Addresses the symptom. Still a human in the seat, still headcount. The most common objection we'll face, put plainly on HN: *"if you just built the blind spot detection for the rig … it probably would be enough product"* |
| **Machine control / grade control** (Trimble Earthworks, Topcon, Leica) | Automates blade/bucket to a design surface | Not remote operation at all. The most-confused adjacency — buyers conflate "tech on my excavator" with teleoperation |
| **Renting an operator / subcontracting** | Staffing agency or sub | You still can't find them, and you hand margin to someone else |

---

## Feature Inventory

Sources are thin (a 3-URL site), so this draws on the YC post, the founder's HN answers and the AngelsRound memo. **If a capability isn't listed here it may still exist** — the founder repeatedly mentioned features in passing that never reached a page.

| # | Feature | What It Does | ICP1 Excav. sub | ICP2 GC / civil | ICP3 Demolition | ICP4 Quarry | ICP5 Rental |
|---|---|---|---|---|---|---|---|
| 1 | **Mechanical joystick & pedal actuation** | Physically moves the machine's own joysticks and pedals from inside the cab; needs no electronic access | ★★★ | ★★★ | ★★★ | ★★★ | ★★★ |
| 2 | **Machine-agnostic fitment** | One kit class works across make, model and year, including mixed fleets and older iron | ★★★ | ★★★ | ★★★ | ★★★ | ★★★ |
| 3 | **~2-hour install, reversible** | Installed in about two hours; removable; returns the machine to stock condition | ★★★ | ★★ | ★★★ | ★★ | ★★★ |
| 4 | **Manual operation preserved** | Machine stays fully manually operable at all times — no lock-out, no conversion | ★★★ | ★★★ | ★★★ | ★★★ | ★★★ |
| 5 | **Bilateral haptic force feedback** | Returns the machine's resistance/torque to the operator's joysticks over the internet | ★★ | ★ | ★★ | ★★ | ★ |
| 6 | **Streamed engine audio** | Machine audio to the operator station, so they can hear load and slip | ★★ | ★ | ★★ | ★★ | ★ |
| 7 | **Remote start / stop** | Turns machines on and off remotely | ★★ | ★★ | ★★ | ★★ | ★★★ |
| 8 | **Multi-machine control from one interface** | One operator controls several machines from the same station | ★★ | ★★ | ★ | ★★ | ★★ |
| 9 | **Multi-site control from one interface** | Same station, machines on different jobsites | ★ | ★★★ | ★ | ★★★ | ★★ |
| 10 | **Supervisor take-over at any time** | A supervisor can seize control of a machine mid-operation | ★★ | ★★★ | ★★ | ★★★ | ★★ |
| 11 | **Laptop + joysticks minimum setup** | The floor spec for an operator station is a laptop and a pair of joysticks | ★★★ | ★★ | ★★★ | ★★ | ★★★ |
| 12 | **Operator performance monitoring** | Telemetry on how the remote operator is performing | ★★ | ★★★ | ★ | ★★★ | ★★★ |
| 13 | **Observation + action data capture** | Records what the operator saw and did alongside the control stream | ★ | ★ | ★ | ★ | ★ |
| 14 | **Autonomous safety layer** | Object/human detection layered over remote control as a safety net | ★★ | ★★★ | ★★★ | ★★ | ★★ |
| 15 | **Camera / sensor stack** | The array that gives the operator their view — subject of 25–30 placement iterations during YC | ★★★ | ★★★ | ★★★ | ★★★ | ★★★ |
| 16 | **Low-latency remote link** | The transport layer carrying video and control | ★★★ | ★★★ | ★★★ | ★★★ | ★★★ |
| 17 | **LOS and NLOS operation** | From over-the-shoulder within sight of the machine, or from a control room anywhere | ★★ | ★★★ | ★★ | ★★★ | ★★ |
| 18 | **Workflow autonomy (roadmap — NOT shipped)** | Automating a *slice* of a task. Chosen first slice is **swing** (~40% of dig-and-dump by time), not digging | ★ | ★ | ★ | ★ | ★ |
| 19 | **Open teleop dataset** | 100 hours of excavator teleop data on HuggingFace in LeRobot format | — | — | — | — | — |

**Reading this table:** features 1–4 and 16 are the sell. Features 5–6 are the differentiator competitors cannot match. Features 7–12 make it a *platform* rather than a gadget. **Feature 18 is not real yet and must never appear on a contractor-facing page.**

---

## ICPs (Current Priority Order)

**All five ICPs are excavator owners, and that is the scope.** Not "primarily" — exclusively. Mining-specific machine fleets (LHDs, jumbos, rope shovels) and offshore/marine are out; quarry and demolition are in **because they run excavators**.

### ICP 1: Excavation / site-prep subcontractor — **PRIMARY — validated, 3 paying customers, pipeline active**
- **Profile:** US excavating, grading, land-clearing and utility subcontractors. 25–500 employees. Owns **5–100 excavators, mixed brand and mixed vintage, 10–40 tonne class**. Buys iron at auction and runs it for a decade. Decision-maker is the **owner/president**, often a second-generation family firm.
- **Pain points:** can't fill operator seats; has turned work down; senior operator retiring, injured or medically restricted; machines idle because there's no seat for them; insurance/EMR pressure after a struck-by near miss.
- **Buying trigger(s):**
  - **"I turned down a job last month because I couldn't staff it."** — backed by the AGC 2026 Workforce Survey (87–91% report open hourly craft positions; 41% have turned down work)
  - **"My best operator is 58 and there's nobody behind him."**
  - **"He's got a bad back — he can run a machine, he can't climb into one."**
  - **"We lost the bid on labour, not price."**
  - **"That machine's been sitting since March."**
  - Founder's framing of the generational problem: **"No way Gen Z is going to do these jobs when you can make money being delivery partner/influencer."**
- **Real sell:** "You don't have to hire anyone to run this machine next week." Not efficiency, not autonomy, not data — **capacity without headcount**. The 2-hour reversible install is what gets them to say yes to a pilot at all.
- **Sales cycle:** Short and physical. Site visit, hardware install. Pilot 1–3 machines, prove it, expand the fleet. Industry benchmark: BuilderX reports a **>80% repurchase rate** — buyers "buy one system, then after six months to a year … move to buying another four or five."
- **Key metric:** operator cost avoided. $65–95K/yr fully loaded per seat vs **$100K+ ARR potential per machine** claimed — roughly **1-year payback**. A strong story we currently tell nowhere.
- **Margin/business impact:** turns a fixed-cost idle machine into a revenue-earning one; lets a fixed crew cover more iron; removes the most dangerous body from the swing radius.

### ICP 2: General contractor / heavy-civil & infrastructure — **SECONDARY — larger deals, longer cycle**
- **Profile:** GCs on highway, data-centre, industrial and renewables build-outs. Large mixed fleets, formal safety programmes, procurement departments, CFO scrutiny on utilisation.
- **Pain points:** schedule certainty; utilisation reporting; safety record for prequalification and insurance; scarce operators spread across too many machines.
- **Buying trigger:** owner-mandated safety programme; **IIJA-funded work at prevailing wage**; a data-centre earthworks package with an immovable schedule; a repeatable scope where the same motion happens for months.
- **Real sell:** **safety and schedule, not headcount.** Union prevailing wage ($80–105/hr) weakens labour-arbitrage maths here — lead with keeping operators out of the swing radius and holding schedule with the operators they have.
- **Sales cycle:** 3–9 months. Will demand telematics integration, a cybersecurity review, and a named reference.
- **Key metric:** EMR/TRIR improvement; schedule variance; utilisation per machine.
- **Margin/business impact:** safety procurement budget rather than an operations line item — bigger, stickier, slower.

### ICP 3: Demolition / environmental remediation — **HIGH-FIT, SMALL DEALS — best proof-point segment**
- **Profile:** Specialist demolition, remediation, asbestos, contaminated-soil and post-disaster contractors. Small firms, older iron. Already familiar with purpose-built demolition robots.
- **Pain points:** structure-collapse risk, contaminated ground, confined spaces, post-fire/landslide recovery. The machines that can safely work these sites are purpose-built, single-task and expensive.
- **Buying trigger:** *"I can't put a guy in there."* Plus a job they want to bid but can't protect people on.
- **Real sell:** **method statement and regulatory position**, not ROI. This buyer signs on "here's how the person stays out of the hazard."
- **Sales cycle:** Fast (weeks) — safety method statements compress cycles.
- **Key metric:** zero persons in the exclusion zone.
- **Margin/business impact:** wins jobs competitors can't bid. Best segment for a public case study — Steer's flagship example is a teleoperated Cat 323 on the Nesvatnet quick-clay slide.

### ICP 4: Quarry / aggregates / mining contractor — **HARD — requires different vocabulary**
- **Profile:** quarry operators and mid-tier mining contractors. Already sophisticated; speaks **teleremote**, **operator stations**, **benches**, **high walls**, LOS/NLOS.
- **Pain points:** operator on the bench edge, in dust, in the blast zone. OEM teleoperation is dealer-scheduled, new-machine-only, single-brand — a mixed older fleet has no path.
- **Buying trigger:** *"I can't get an OEM slot"* / *"my fleet is three brands and ten years old."*
- **Real sell:** the **cheap retrofit for the operation the OEM won't serve.**
- **Sales cycle:** 6–12 months, tender- and dealer-influenced.
- **⚠️ Caveat:** do not attack head-on. BuilderX has 300+ systems and ~80% of the China market; Sandvik, Epiroc and Cat own underground. And International Mining's read is blunt: *"the major mining houses are just not yet convinced of the technology's productivity or economic upside — at the end of the day it isn't full autonomy so it isn't saving on manpower."*
- **Key metric:** operator hours removed from the hazard zone.

### ICP 5: Equipment rental houses / dealers — **CHANNEL, not end user — currently a gap**
- **Profile:** regional rental fleets and dealers, 200–2,000 machines, already selling machine control and attachments.
- **Pain points:** every competitor can rent the same machine; utilisation is the only lever; customers keep asking for machines *with* an operator.
- **Buying trigger:** *"I want to rent to a customer who doesn't have an operator."*
- **Real sell:** a differentiated catalogue line and a price premium on "remote-capable."
- **⚠️ Real weakness today:** Teleo built a dealer network (RDO, SMS Equipment, Dobbs); Stanley sells ROC through Epiroc's global attachments channel; BuilderX has Sumitomo exclusive in Japan and PJC in Poland. **RemoteOperative has no channel announced** — the biggest structural gap versus competitors, and a legitimate GTM/SEO angle ("become a RemoteOperative dealer").

> **Excluded by decision:** offshore / marine / dredging / port. There is no public evidence RemoteOperative sells there, and the evidence base for "offshore teleoperation" is subsea ROV dredging — not excavator teleop. Including it would make the bible untrustworthy.

---

## Pricing

**There is no public pricing.** This is a genuine gap, not an omission — the pre-rebrand site had no pricing page, and no competitor in the retrofit tier does either. Figures below are third-party modelled or the company's own claims, labelled as such.

### Cost structure (modelled, not published)

| Element | Detail | Source |
|---|---|---|
| **Hardware** | High-margin retrofit kit, charged upfront per machine | AngelsRound model |
| **Software** | Recurring teleoperation + autonomy subscription | AngelsRound model |
| **Claimed unit economics** | **"$100K+ ARR potential per machine"** | Company pitch via AngelsRound — **claim, not verified** |
| **Claimed customer saving** | **"~$150K annual operator savings plus $500K in avoided safety costs per machine"** | Company pitch via AngelsRound — **claim, not verified** |

### The benchmark that actually matters

| Comparison | Number |
|---|---|
| Excavator operator, BLS median | **$28.78/hr** |
| Fully loaded operator cost | **$65,000–$95,000/yr** |
| Union prevailing wage | **$80–105/hr** |
| **Machine + operator, 20–30t class, billed** | **$140–$205/hr** |

**The pricing story we should be telling:** against a $65–95K loaded operator seat, a retrofit at ~$100K ARR per machine is roughly **one-year payback**, and the machine then runs a second shift at marginal cost. No retrofit-tier competitor publishes a price or an ROI calculator — an open goal.

### Open pricing question
Whether we sell **per machine (CAPEX)**, **per machine per month (subscription)**, or **per teleoperated hour**. The ICP 1 buyer thinks in machine-hours and monthly payments; the ICP 2 buyer thinks in capital budget. These may need different commercial models, and that decision should land before we publish a pricing page.

---

## Key Differentiators (vs. Competitors)

In the order a contractor would care about them.

1. **It works on the excavator you already own.** Every CAN-intercepting retrofit is limited to electronic-control machines — a few brands, recent vintages. Every OEM option is new-machine, single-brand. RemoteOperative fits a 2008 Komatsu and a 2021 Cat with the same kit class. *This matters most to a contractor with a mixed fleet of excavators, which is almost all of them.* Note this is machine-agnostic **within excavators** — it is not a claim about other machine types.

2. **You can feel the machine.** Bilateral haptic force feedback over the internet. Every drive-by-wire retrofit gives this up, and it is the #1 technical objection experienced operators raise: *"the operators are isolated from this feedback and have a harder time telling when the machine is struggling."* **No competitor in the retrofit tier markets force feedback as a headline** — and it currently appears nowhere a buyer would look.

3. **Two hours, reversible, never blocks manual operation.** Versus months-long integration cycles and dealer-scheduled OEM field kits. This is what makes a pilot safe to say yes to, and it gets us the first machine on site.

4. **Not locked to an OEM's ecosystem.** Cat Command only runs Cat machines from a Cat command station; LiReCon runs Liebherr. Our operator station runs a mixed fleet — which is why the multi-machine, multi-site story is credible for us and not for them.

5. **We are not selling autonomy.** Where TerraFirma ($115M), Gravis ($200M) and Bedrock ($600M) all lead with autonomy, being the vendor that says *"keep your operator, just move them out of the cab"* is an advantage with a contractor who doesn't want a robot — and per International Mining, it's what buyers still actually want.

---

## Impact Claims

Every number tagged with its source. **Marketing claims are marked** — do not present them as measured results.

| Claim | Source | Strength |
|---|---|---|
| Remote operation with **~2 hour install** | Company / YC launch post | **Product spec** |
| **25–30 iterations** of sensor stack and placement during YC | Founder, Launch HN | Product history |
| **100 hours** of excavator teleop data open-sourced (Volvo EC380, 4 cameras @25 fps, 25 Hz expert actions) | HuggingFace `FlywheelAI/excavator-dataset` | **Verifiable** |
| **3 paying customers** | AngelsRound, Nov 2025 | Company-reported |
| **"$100K+ ARR potential per machine"** | Company pitch via AngelsRound | ⚠️ **Marketing claim** |
| **"~$150K annual operator savings plus $500K avoided safety costs per machine"** | Company pitch via AngelsRound | ⚠️ **Marketing claim — never repeat as fact** |
| **87–91%** of contractors report open hourly craft positions | AGC 2026 Workforce Survey | **Industry data** |
| **41%** turned down work due to labour shortage | Equipment Insider / AGC data | Industry data |
| **~1 million** US construction worker shortage | Company / industry | Industry data |
| **$100B** annual cost of the skilled-operator gap in delays | Company claim | ⚠️ Marketing claim |
| **1,000+** construction deaths annually | Company / industry | Industry data |
| **~16%** of construction fatalities are struck-by | CPWR / OSHA Fatal Four | **Industry data** |
| **40%** operational downtime due to blind spots | Company claim | ⚠️ Marketing claim, unverified |
| **~6 million** excavators installed globally; **100K** machines targeted in NA + Europe | Startup Intros / company | Market sizing claim |
| Claimed **$180B retrofit opportunity** | Company | ⚠️ Marketing claim |
| Mining teleop/autonomy at **4.2%** of key mobile equipment (2025), up from <1% in 2020 | McKinsey via Mining Technology / GlobalData | Industry data |
| **>80% repurchase rate** for retrofit teleremote systems | BuilderX, International Mining | Competitor benchmark |

---

## Pain Point Language Bank

Verbatim, grouped by theme. **[F]** = founder's words, **[I]** = industry / operator.

**On the labour reality** — the strongest material we have:
- "No way Gen Z is going to do these jobs when you can make money being delivery partner/influencer." — **[F]**
- "The high-certified, high-skilled workforce is going to shockingly shrink in some years." — **[F]**
- "1 million worker shortage in the US alone." — **[F]**
- "The skilled operator gap costs the U.S. $100B annually in delays." — **[F]**

**On why the work is bad** — emotional, and true:
- "It's Dull, Dirty, Dangerous, dialed to the max!" — **[F]**
- "Would you rather have a functioning back because you operate these remotely or go to site and sit in one of these and have a broken back by 50s?" — **[F]**
- "1000+ deaths annually from safety incidents (and rising)." — **[F]**
- "Hundreds of thousands in penalties + multi-week shutdowns per incident." — **[F]**

**On the safety problem the product actually removes:**
- "Never enter the swing radius of heavy equipment … without direct eye contact with the operator." — **[I]** (NIOSH guidance)
- "the workers who are hired to stand around (banksmen, spotters, signalmen) and signal to the operator." — **[I]**
- "Struck-by incidents account for approximately 16% of construction fatalities." — **[I]**

**On the operator objection we must overcome** — the most useful section for copy, because it's what the buyer is thinking:
- "the operators are isolated from this feedback and have a harder time telling when the machine is struggling." — **[I]** (experienced operator, HN)
- "perceived issues with depth perception, visibility in poor weather and night conditions, plus a lack of real feel when it comes to weight of material in the bucket." — **[I]**
- "if you just built the blind spot detection for the rig … it probably would be enough product." — **[I]** (HN — **the "80% of the value, cheaper" objection**)
- "remote operation still requires an operator." — **[I]** (r/heavyequipment — the "so what does it actually save" objection)

**On the machine:**
- "you move boom, arm, bucket much more than swing/tracks." — **[I]**
- "The joysticks are connected to a pilot hydraulic circuit, which proportionally moves the cylinders in the main hydraulic circuit." — **[I]**
- "dig and dump, trenching, grading." — **[I]**
- "40% operational downtime due to blind spots and inefficiencies." — **[F]**

**Vocabulary we must adopt vs avoid** (from the step-2 language map — this is where the category has no shared word):
- **Adopt:** remote operated excavator · remote control excavator (qualified) · excavator teleoperation retrofit · **force feedback** · retrofit kit · machine-agnostic · **teleremote** (for quarry/mining only) · **operator station** · **teleoperator** · swing radius / struck-by / banksman (problem vocabulary)
- **Cautiously:** teleoperation (category root — never the *only* word on a buyer page) · bilateral telepresence (technical page only, never a headline) · supervised autonomy (investor/careers only)
- **Avoid:** AHS-adjacent · Level 1–5 autonomy · remote assist · swarm · digital twin · drive-by-wire (mention only to contrast) · any mention of "data flywheel" to a contractor

---

## Website & Narrative Problems

The most actionable section here, because the site does not exist yet.

| # | Problem | Consequence | Proposed fix |
|---|---|---|---|
| 1 | **No pricing page, no ROI calculator, no case study** | The best story we have — ~1-year payback against a $65–95K operator seat — is told nowhere. Contractors can't self-qualify | A `/pricing` page and an "operator cost vs retrofit" calculator. **No retrofit competitor has either** |
| 2 | **No mention of force feedback on any surface** | Our only genuinely unique claim is invisible, buried in an HN comment thread | A dedicated page answering the buyer's exact question: **"do remote controlled excavators have force feedback?"** Zero competition |
| 3 | **The mechanism is described in engineering terms, not buyer terms** | Technical phrasing means nothing to a contractor. "Works on any make, model or year" means everything | Lead with machine-agnostic and force feedback in plain language; keep the hydraulics explanation for a technical page |
| 4 | **Autonomy positioned as the endgame** | Reads as "the machine won't need you soon" to an operator, and as naïve to an investor now that Bedrock is at $4.1B | Remove from contractor-facing pages entirely. Keep the data story for investors and recruiting only |
| 5 | **One page, three URLs, no blog, no comparison pages** | Zero organic footprint in a category with a 3,000/mo head term | See §11 — full page architecture ready |
| 6 | **Old brand collision gone, new one different** | The old name collided with Flywheel Digital / Sports / energy storage / dozer parts. New name is clean, but `remoteoperative` sits beside the generic phrase cluster (`remote operation`, `remote operator`) | Always write **"RemoteOperative"** as one capitalised token. Never split or hyphenate. Own the exact-phrase entity deliberately |
| 7 | **No channel and no partner page** | Every competitor is dealer-distributed | A `/dealers` page aimed at the RDO / SMS / Dobbs tier. Also the honest path to scale for a 2-person team |
| 8 | **The best proof asset is unpublished** | 3 paying customers exist but no story is told | One demolition or earthworks case study with a number in it would outperform every blog post we could write |

---

## Tech Stack

Relevant only as far as it constrains content and SEO execution.

- **Current website:** WordPress.com hosted one-pager (pre-rebrand). **3 URLs in the sitemap** — homepage, a 2024 "hello-world" post, a news sitemap. No CMS pipeline worth using.
- **New domain:** `remoteoperative.com` — **does not resolve.** No DNS, no indexed pages, no domain authority. Everything in the keyword plan starts from zero.
- **Data assets:** HuggingFace dataset in LeRobot format (Volvo EC380, 4 cameras @25 fps, 25 Hz actions) — genuine authority for technical/ML content, irrelevant to contractor content.
- **Recommendation:** build the new site as a proper multi-page site from day one. The architecture in §11 assumes it.

---

## Excavator SEO & Content Architecture

Excavator-first page plan. Full ranking data in `/memory/remoteoperative-top-25-keywords.md`.

**Scope rule:** excavator pages only. There is deliberately **no `/remote-control/[machine]` programmatic grid** for loaders, dozers, telehandlers etc. — those are parked. The programmatic surface we do build is excavator **brand/model** variants, which is where a machine-agnostic excavator product genuinely wins.

**The rule:** never target a bare `remote control [machine]` term. Roughly 60–70% of `remote control excavator` (3,000/mo) is **toys** — Huina, Kolegend, Double E, "for adults", Lego. Judge on CPC and traffic potential, never volume alone.

| Page | Keywords | Why |
|---|---|---|
| `/remote-operated-excavator` **(pillar)** | remote operated excavator (**$45 CPC**), remote controlled excavator (250/mo, **TP 800**), remote control excavator full size ($35 CPC), remote control hydraulic excavator (**TP 1,100**), excavator remote control (TP 1,100) | Highest CPC × highest TP in the excavator set — the homepage-equivalent page |
| `/remote-control/compact-excavator` | remote control mini excavator (100/mo, TP 600) | Stanley ROC owns it, but isn't machine-agnostic |
| `/remote-control-excavator/[brand]` | volvo / cat / komatsu / john deere + remote control excavator | **The programmatic wedge** — ~14 OEM brand combinations. Only a machine-agnostic product can credibly build this |
| `/compare/[competitor]` | bedrock robotics (**3,000/mo, $200 CPC, TP 600**), built robotics (800/mo, TP 700), gravis robotics (500/mo, $200 CPC, KD 4), teleo ai, **flywheel ai** | ~4,400 combined volume, ~1,600 TP — **the highest-traffic cluster available.** Fund the pillar with these |
| `/pricing` + ROI calculator | remote operated excavator cost, excavator teleoperation cost per machine | Nobody in the category ranks for pricing |
| `/blog/do-remote-controlled-excavators-have-force-feedback` | the exact question operators ask | **Only we can answer it.** Highest-value AI-answer target in the category |
| `/blog/can-excavators-be-remote-controlled` | can excavators be remote controlled | ChatGPT answers this citing **only cat.com and komatsu.jp** — open GEO gap |
| `/careers/remote-excavator-operator` | how to become a remote excavator operator (10/mo), remote heavy equipment operator jobs (40/mo) | Zero competition; builds the "teleoperator is a real job now" narrative and the future-operator funnel |

---

## Competitive Positioning (excavator lane)

Five competitors actually matter to an excavator sale. Everything else is context.

| Competitor | What they are | Why they win | Where we beat them |
|---|---|---|---|
| **A human in the cab** | The status quo, and the real opponent | Zero switching cost, zero risk, works today. This is what the sale is actually against | There is nobody to hire (41% turned work down). And they're already paying $65–95K/yr for a seat they can't fill |
| **Flywheel AI** (our former identity) | Direct rival on the identical thesis: mechanical actuation, machine-agnostic, haptics, ~2h install. YC S25, ~$500K raised, raising $3M, **3 paying customers**, no channel | Same architecture as us. Clean technical story | Very little on product. We win on **brand clarity** (their name is polluted by Flywheel Digital / Sports / energy storage) and on being unencumbered by their autonomy narrative. Treat as a content fight, not a product fight — see the `/compare/flywheel-ai` page |
| **Gravis Robotics** | ETH spinout, **$200M from SoftBank at ~$1B**. "Gravis Rack" retrofit selling "advanced teleoperation, semi-autonomy, and full autonomy" in 7 countries | Capital, R&D depth, sells teleop as an entry SKU to an autonomy contract | Their product is a platform programme, not a kit. We win the contractor who wants a kit in two hours, not a deployment |
| **TerraFirma** | Austin, ex-SpaceX, **$115M incl. $100M Kleiner Perkins**. Vertically integrated — it **bids and performs the excavation itself** | Best-capitalised, and sells the finished job rather than a kit | They compete *with* the contractor. We sell *to* the contractor. That is the whole pitch: "they want your work; we want to give you a machine" |
| **Steer / Remoquip / ARAV / OEDO / NeuralMiles** | Smaller retrofit players, geographically concentrated (Norway, Europe, Japan, India) | Regional depth; some regulatory alignment (ARAV: i-Construction, MLIT) | Machine-agnostic plus haptics at our price. Steer publicly runs "vs Cat Command / vs Komatsu" comparison copy — the play we haven't written yet |
| **OEM kits** (Cat Command, Komatsu, Hitachi, Liebherr LiReCon, Volvo, Kobelco K-DIVE) | Factory teleremote, dealer-installed | Brand trust, dealer relationship, warranty | **Single brand, new machine, dealer schedule.** Not a competitor for a contractor with mixed, older iron — which is almost all of them |

**The position to hold:** *the retrofit that works on the excavator you already own, gives your operator back the feel of the machine, and installs in an afternoon.*

---

## Market Challenges (be honest about these)

1. **A two-person team is selling hardware into construction.** The sales motion is site visits and installs. That does not scale on content alone, and there is no channel. The LANDCROS finalist slot suggests an OEM partnership may be a more realistic path to distribution than going it alone.

2. **The autonomy narrative we inherited is now a liability.** Bedrock ($600M at $4.1B), Gravis ($200M), TerraFirma ($115M), Built ($75M Blattner contract). A seed company claiming a data-to-autonomy roadmap reads as naive to investors in late 2026. The defensible claim is the boring one: a cheap, immediate-ROI teleop retrofit for the long tail of contractors who will never buy a Bedrock machine.

3. **The "electronic joystick" question is unresolved.** Our machine-class research assumed mechanical actuation works regardless of whether the joystick's output is hydraulic pressure or a hall-effect signal. **That is an inference, not a bench-tested fact.** If actuator fidelity cannot match the machine's own sensor, a large part of the addressable fleet disappears. Test it before it reaches a sales deck.

4. **Force feedback has never been demonstrated publicly.** It is our only unique claim and it is currently unproven in the market. One side-by-side video — operator in the cab versus operator remote, feeling the bucket hit rock — is worth more than the rest of the content plan combined.

5. **The category has no shared language.** Seven English dialect clusters (construction says "remote control", mining says "teleremote", autonomy says "supervised autonomy") plus six non-English families. We currently speak only the academic one, which is the smallest. This is a content risk before it is an SEO problem.

6. **Toy pollution in the SERPs.** The head terms we most want are dominated by RC models. Any content strategy that chases volume will chase children's toys.

---

---

## Expansion Surface (other machinery — PARKED, not current scope)

**Decision: excavators only, for now.** Everything below is documented so it is ready, and deliberately excluded from positioning, landing pages and ICP definitions. Full detail in `/memory/remoteoperative-machine-class-expansion.md` (67 classes graded against our actuation approach).

**The rule:** "works on any hydraulic equipment" is a **capability**, not a position. We sell remote operation for the excavator a contractor already owns. That is the founder's own stated focus — *"it works on any hydraulic equipment, and not just excavators, although **we are focussed on excavators for now**."*

**Why excavators, and only excavators:** it is the only machine class where we have the buyer, the vocabulary and a working reference customer at the same time. A second class gets added when an existing excavator customer asks for it — not because a keyword has volume.

**The two most likely first asks, both already scoped:**

| Class | Demand signal | Feasibility | Status |
|---|---|---|---|
| **Compact / mini excavator** | `remote control mini excavator` — 100/mo, **TP 600** | 🟢 GREEN — same architecture | **Effectively in scope already** as an excavator variant; deserves its own page, not a new product line |
| **Wheel loader** | `remote control loader for sale` — 100/mo at **$90 CPC** | 🟢 GREEN — one joystick plus F/N/R switch | Same site, same crew, same buyer. Add only on customer pull |

Everything else — backhoes, dozers, telehandlers, rollers, material handlers, forestry, rail — is documented and parked.

**Traps we already ruled out, and should not revisit without new evidence.** Every one already has factory remote as standard or the wrong control architecture:

- **Cranes** — radio remote is a certified commodity. Highest CPC in the category ($35–$350) and the worst possible target.
- **Concrete boom pumps** — the operator's primary control already *is* a radio remote held at the pour.
- **MEWPs / boom and scissor lifts** — the operator belongs in the platform by design.
- **Trench rollers** — remote since 1991, standard across every OEM.
- **All underground mining** (LHD, jumbo, roof bolter, continuous miner, longwall) — Sandvik, Cat and Epiroc are the vast majority; machines ship tele-remote-ready.
- **Motor graders** — 8–14 proportional axes. Grading *is* the multi-axis coordination, so a partial kit is a broken product.
- **Motor scrapers, rope shovels, draglines, TBMs, pipelayers** — too many degrees of freedom, or liability profiles where latency is a fatality.
- **Forestry harvesters** — GREEN architecture, but demand is effectively zero and the market is five OEMs with dealer lock-in.
- **Hydrovac** — radio remote already standard.

**Also out of scope, and previously wrongly included:** offshore / marine / dredging / port. There is no public evidence we sell there, and the evidence base for "offshore teleoperation" is subsea ROV dredging — not excavator teleop.

---

## Open Questions

- [ ] **Is RemoteOperative the same company rebranded from Flywheel AI, or a different one?** Never confirmed. This bible assumes a rebrand — same product, same team. If it is a different company, the product offers, wedge and ICPs need re-deriving rather than relabelling. **Highest-priority unknown.**
- [ ] **When does `remoteoperative.com` go live, and what is on it?** Every content and pricing recommendation assumes a site that does not exist yet.
- [ ] **What is the actual price?** Per machine CAPEX, subscription, or per hour? Three claimed unit-economics figures exist and none is verified.
- [ ] **Does mechanical actuation work on an electronic (electro-hydraulic) joystick?** Load-bearing assumption across the whole machine-class expansion. Bench-test before it reaches a sales deck.
- [ ] **Can we publish one case study?** Three paying customers exist. Names, machine types and a single before/after number would be the highest-ROI content asset available.
- [ ] **What is the distribution plan?** No channel, no dealer network, two people. What does the LANDCROS finalist slot actually mean for an OEM partnership?
- [ ] **Is "swing autonomy" real enough to mention anywhere?** Currently not live on any customer site. Keep it off contractor pages until it is.
- [ ] **When does the scope reopen?** The stated trigger is customer pull, not market size. Is there a named customer asking for a loader or a second machine type yet? If yes, that changes the roadmap; if no, the answer is "not yet" and the parked research stays parked.
- [ ] **Who are the three customers?** Not publicly confirmed — do not assert names in any content until verified.
