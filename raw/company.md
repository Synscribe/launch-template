**Status:** LIVE DOCUMENT — rebranded from Flywheel AI on 30 Nov 2026. See §9 changelog at the foot of this file.
**Domain:** https://www.remoteoperative.com/ · **Account slug:** `remoteoperative`
**Brand note:** This file describes **RemoteOperative**. **Flywheel AI is now documented as a competitor** in §4.2. All product/positioning content below is RemoteOperative's; it carries over unchanged from the pre-rebrand research because it describes the same product and team.
**Research date:** 30 November 2026 · **Steps:** 1 of 3 · **Scope: EXCAVATOR-FIRST** — see §7 scope decision

> **Scope note / confidence.** RemoteOperative's own website is **not yet live** — `remoteoperative.com` does not resolve (no DNS) and has no indexed pages or search footprint as of 30 Nov 2026. There is therefore *no* on-site product, pricing, blog, customer-story or careers content. Everything below is derived from the **pre-rebrand company research** (YC, Launch HN, AngelsRound, LinkedIn, third-party press). Any asset written against this file should be re-verified once the live site ships. Where a number is stated, the source is named. Verbatims are quoted and attributed in §3.

> ⚠️ **Brand-SERP note (changed by the rebrand).** The old name collided with Flywheel Digital, Flywheel Sports, flywheel energy storage and dozer flywheel parts; the new name is a clean near-unclaimed string — a real **upgrade**. The new risk is inverse: **`remoteoperative` is generic-phrase-adjacent**, competing in search against `remote operation`, `remote operator`, `remote operative`. Claim it deliberately (exact-match brand assets, consistent "RemoteOperative" capitalisation, a brand entity page).

---

<!-- FILE: remoteoperative-company-research.md | Step 1 of 3 | rebranded 30 Nov 2026 -->

## Company Research — product, ICPs, vocabulary, competitors

**Domain:** https://www.remoteoperative.com/ · **Account slug:** `remoteoperative`

---

## 0. TL;DR — the 10-second version

RemoteOperative is a **YC S25 (Summer 2025) seed-stage robotics startup in San Francisco** that sells a **retrofit kit + low-latency teleoperation software that turns existing hydraulic excavators into remotely operated machines**, installed in **~2 hours**, **brand-agnostic**, **without blocking manual operation**. The stated endgame is autonomy: every teleoperated hour generates **egocentric (PoV) observation + expert action data** used to train imitation-learning policies — hence the **product** name ("our mission is to solve data flywheel problem in robotics" — Jash Mota). Note: this is Flywheel AI's own explanation of its old brand name, retained as verbatim context.

- **Wedge:** *mechanical actuation of the joysticks/pedals*, not CAN-bus spoofing and not a purpose-built robot. This is why they claim any make/model/year works, **and** why they get **bilateral/haptic force feedback** — the thing experienced operators in the HN thread say drive-by-wire machines lose.
- **x-factor 2:** **customers pay to build the moat.** Teleop revenue funds the autonomy dataset.
- **Positioning line:** "Waymo for excavators."
- **Stage:** ~$500K pre-seed (AngelsRound, Nov 2025); **raising $3M seed**, YC lead; Pioneer Fund listed as a later investor (Preqin, Sep 2025). Team size 2 (YC) / 2–10 (LinkedIn). 3 paying customers, "growing multimillion-dollar pipeline."
- **The big problem:** **Bedrock Robotics raised $600M at $4.1B in Oct 2026** for autonomous excavators. Flywheel AI is 2 people with a retrofit kit. The "data flywheel → autonomy" thesis is now a very crowded, very well-capitalised race. RemoteOperative’s defensible position is the **cheap, immediate-ROI teleop retrofit for the long tail of contractors who will never buy a Bedrock machine** — not autonomy.

---

## 1. PRODUCT — what it actually is, the wedge, the x-factor

### 1.1 Product architecture (three layers, from the YC launch post)

**(1) Retrofit hardware — "machine-agnostic"**
> "We engineered a new way to retrofit heavy equipment, which is machine-agnostic and compatible with pretty much any hydraulic equipment. These can be installed in few hours and don't block manual operations."

> **Scope decision (30 Nov 2026).** The machine-agnostic capability is **real and strategically important, but it is not the current commercial focus.** RemoteOperative **leads with excavators**. Every other hydraulic machine class is documented as a secondary expansion surface only (see `/memory/remoteoperative-machine-class-expansion.md`), and the founder's own words support this: *"it works on any hydraulic equipment, and not just excavators, although **we are focussed on excavators for now**."* Downstream content, ICP and keyword work should be excavator-first; other machinery should not appear in primary positioning.

The technical insight, in the founder's own words (Launch HN):
> "Unlike cars which use drive-by-wire technology, most of the millions of excavators are fully hydraulic machines. The joysticks are connected to a pilot hydraulic circuit, which proportionally moves the cylinders in the main hydraulic circuit which ultimately moves the excavator joints. This means excavators mostly do not have an electronic component to control the joints. **We solve this by mechanically actuating the joysticks and pedals inside the excavators.**"

- Install time: **"retrofits excavators with remote operation technology in two hours"**; AngelsRound also frames it as *"Two-hour install versus months-long integration cycles."* Market sizing: ~**6 million excavators globally**, **100K machines** targeted across NA + Europe (Startup Intros), a claimed **$180B retrofit opportunity**.
- Retrofit stack iterations: *"25-30 iterations of sensor stack and placement permutations/combinations"* during YC — they call this **"evolution of the physical form of our retrofit."**

**(2) Remote teleop software**
> "We built a low-latency remote teleop + dataset collection platform with the ability to remotely turn on/off the machines and let supervisors take over at any time. This enables controlling the fleet even from a minimal setup of laptop and joysticks."

Capabilities marketed on the homepage:
- "REMOTELY OPERATE YOUR eXCAVATORS"
- "REMOTELY control MULTIPLE MACHINES OR SITES"
- "INCREASED SAFETY AND PREDICTABLE COSTS"
- "MONITOR OPERATOR PERFORMANCE"

**(3) Workflow autonomy (roadmap, mostly not deployed)**
> "We use data from actual operations and robot learning to train models which does various tasks like dig and dump, trenching, grading and more. This will enable a single operator to manage more machines and sites at the same time."

- **Autonomy is NOT live on customer sites.** Founder, Sept 2025: *"we haven't deployed autonomy on real sites yet."*
- Only demonstrated: a *"small autonomy model for bucket pick and place on Kubota U17 from just 6–7 hours of data."*
- Their chosen first autonomy slice is **swing**, not dig: *"I think swinging (which is about 40% of dig and dump workflow by time spent) should not be manual … dump and dig … should be manual."*

### 1.2 The wedge / x-factor — stated explicitly

| # | Wedge | Why it matters | Evidence |
|---|---|---|---|
| **1** | **Mechanical joystick actuation (not CAN-bus spoofing)** | OEM/machine-agnostic; works on 20-year-old iron. Founder vs. Komatsu: *"1. We're OEM/machine-agnostic 2. Full compatibility with any existing model and not just specific recent models."* Founder on CAN: *"CAN spoofing really limits compatibility to a few machines/brands."* | Launch HN, YC |
| **2** | **Bilateral telepresence / haptic force feedback** | Mechanical actuation preserves the hydraulic feel that drive-by-wire kills. This is RemoteOperative’s most **defensible product claim** vs. every retrofit competitor. *"we are able to achieve bilateral telepresence, which essentially gives the torque (haptic) feedback over the internet! So on small excavators, you can absolutely feel the resistance. We also stream the engine audio."* | Founder reply to ex-operator on HN |
| **3** | **~2-hour install, reversible, doesn't block manual operation** | Contractor can trial it without betting the machine. Beats "months-long integration cycles" and OEM field-kit dealer scheduling. | AngelsRound, YC |
| **4** | **Customer-funded data flywheel** | *"Flywheel's Edge: A retrofit model that delivers immediate value while collecting proprietary data to train autonomy—customers pay to build the company's moat."* | AngelsRound |
| **5** | **One operator → multiple machines / multiple sites** | The core ROI story ("do more with less operators"). Also the labour-shortage answer. | Homepage + YC |
| **6** | **Open-sourced 100 hrs of excavator teleop dataset** (with Frodobots.ai / BitRobot.ai) | Developer/community/recruiting play; positions them as the *data* company in heavy equipment. HuggingFace: `RemoteOperativeAI/excavator-dataset`. Volvo EC380, 4 cameras @25fps, 25Hz expert action data, LeRobot format. | Launch HN |

### 1.3 What they do NOT stand out on (be honest — these matter for positioning)
- **No published autonomy in production.** Competitors do: Built Robotics ships autonomous trenching; Bedrock ships autonomous excavators at scale.
- **No scale.** Teleo, Bedrock, SafeAI, BuilderX all have hundreds of machines / dozens of customers. RemoteOperative has **3**.
- **No dealer/rental channel.** Teleo has RDO, SMS Equipment, Dobbs. BuilderX has Sumitomo (Japan exclusive). RemoteOperative has none announced.
- **No marketing surface.** One-page site, no blog, no comparison pages, no case studies → near-zero organic footprint. **This is the SEO opportunity.**

### 1.4 Pricing / GTM motion
- **Pricing is not public.** AnglesRound models it as: **hardware (high-margin retrofit, upfront) + software (recurring teleoperation & autonomy subscription)**.
- Stated unit economics (AngelsRound, RemoteOperative's own pitch numbers, treat as claims): **"$100K+ ARR potential per machine"**; **"~$150K annual operator savings plus $500K in avoided safety costs per machine."**
- GTM = **founder-led direct sales**. Book-a-demo Calendly (`calendly.com/jash-mota/RemoteOperative-sales`), phone (+1 415 714 7580), email, "Contact us" form. No self-serve, no PLG, no pricing page.
- Motion is **pilot → expand fleet**: install on one machine, prove it, then retrofit more. (This is the industry-standard motion — BuilderX reports *">80% repurchase rate"* where "mines will buy one system, then after six months to a year … move to buying another four or five".)
- Sales motion is very much **site-visit + hardware install** — high-touch, not scalable by content alone.

### 1.5 Company background
| Field | Detail | Source |
|---|---|---|
| Founded | 2023 (YC, PitchBook, Crunchbase) / 2024 (LinkedIn) | YC / LinkedIn |
| Founders | **Jash Mota** (CEO) — ex-CEO of **Centauri Robotics**; built India's first hot-food robotic kiosk; **sold robots to ISRO and Accenture**; built a remote teleop tool with Accenture as user. **Mahimana Bhatt** (CTO) — ex-**Motional** senior robotics engineer; built/owned ML data + eval pipeline running **50K simulations/day**. | YC, AngelsRound |
| Batch / partner | **YC S25**, primary partner **Ankit Gupta** | YC |
| HQ | Homepage: **2051 Third Street, San Francisco, CA**. YC lists **Singapore** (entity/incorporation). Jash's LinkedIn: Mountain View. **Treat HQ as SF Bay Area.** | YC / site |
| Team size | 2 (YC) · 2–10 (LinkedIn) · "View 1 employee" on LinkedIn | YC / LinkedIn |
| Funding | **~$500K pre-seed** (AngelsRound); **Pioneer Fund** seed investment Sep 2025 (Preqin); **currently raising $3M seed** with YC as lead. Total raised ~$500K–$1M. | AngelsRound / Preqin / Crunchbase |
| Revenue | "Early revenue from **three companies**"; "growing multimillion-dollar pipeline" (Nov 2025) | AngelsRound |
| Customers / logos | Homepage "Trusted by" shows 4 unlabeled logos (unreadable image files). AngelsRound says 3 companies. Names **not publicly confirmed** — do not assert specific customers. | site |
| Accelerators / awards | YC S25; **finalist, Hitachi Construction Machinery LANDCROS Innovation Studios Challenge Europe 2026** — pitching Amsterdam 3 Dec 2026 | LinkedIn |
| Contact | contact@remoteoperative.com · +1 415 714 7580 | site |
| Social | LinkedIn `/company/flywheel-company` (590 followers — pre-rebrand), X `@flywheel_inc` | site / YC |

> ⚠️ **Brand note.** The old name (Flywheel) was polluted — Flywheel Digital, Flywheel Sports, flywheel energy storage, dozer flywheel parts. The new name is a clean near-unclaimed string, which is a real upgrade. The residual exposure is **generic-phrase adjacency**: `remoteoperative` competes in search with `remote operation`, `remote operator` and `remote operative`, so own the exact-phrase entity deliberately.

---

## 2. ICPs — with buying triggers

RemoteOperative’s own site says "construction projects" and "contractors"; YC says "construction contractor/sub-contractor". Here's the decomposition.

### ICP 1 — **Excavation / site-prep subcontractor (US, 25–500 employees)** ⭐ PRIMARY
- **Who:** Excavating, grading, land-clearing, utility, demolition subcontractors. Owns 5–100 excavators (mixed brands, mixed vintages, 10–40 ton class).
- **Jobs to be done:** hit schedule with fewer operators; run two shifts without two crews; get iron working that sits idle.
- **Buying triggers:**
  - **Can't fill operator seats** — AGC 2026 Workforce Survey: **87–91% of firms report open hourly craft positions**; **41% of contractors turned down work due to labour shortages.**
  - **Lost a bid** because they couldn't staff it.
  - A **senior operator is retiring / got injured / has a medical restriction** (Cat explicitly markets remote control as letting "operators who have had medical concerns … return to work").
  - **Insurance premium / EMR pressure** after a struck-by near-miss.
  - **Idle machine** (AngelsRound/Teleo framing: "reviving machines that were otherwise sitting idle").
- **Buyer roles:** Owner/President (owner-operator firms — the actual decision maker), VP Operations, Equipment Manager, Fleet Manager, Safety Director/EHS Manager, sometimes a CFO on ROI.
- **Deal size:** 1–3 machines pilot; $100K+ ARR/machine claimed. Time-to-value 2 hours.

### ICP 2 — **General contractor / large civil & infrastructure (heavy-highway)** 
- **Who:** GCs on highway, data-centre, industrial, renewables build-outs. Big fleets, big safety programs.
- **Triggers:** Owner-mandated safety programs; **IIJA-funded projects with prevailing-wage operator rates**; data-centre schedule pressure; repeatable earthworks.
- **Note:** these are also Bedrock/Teleo's ICP. Wage math is worse here (they already pay ~$80–105/hr union rates, so ROI is safety/schedule not headcount).

### ICP 3 — **Quarry / aggregates / mining contractor**
- **Triggers:** Operator working in **hazardous position** (high-wall, unstable ground, blasting zone), **dust** exposure, remote site with no local labour pool, MSHA/regulatory pressure.
- **Scope note (30 Nov 2026):** quarry/aggregates is in scope **as an excavator use case** (plant managers buying excavators). Mining-specific teleop — LHDs, jumbos, rope shovels — is **out of current scope**; it is a different machine set and a different vocabulary. See §7.
- **Caveat:** hard ICP for RemoteOperative *today* — mining is dominated by Komatsu, Cat, Hitachi, Liebherr OEM teleremote and by **BuilderX (300+ systems, 80% China share)**, RCT (Epiroc) and Hexagon/HARD-LINE. And International Mining's read is blunt: *"the major mining houses are just not yet convinced of the technology's productivity or economic upside — at the end of the day it isn't full autonomy so it isn't saving on manpower."*

### ICP 4 — **Demolition / environmental remediation / hazardous-site contractor**
- **Triggers:** Structure collapse risk, contaminated soil, asbestos, post-fire/landslide/quick-clay recovery. This is where teleop has the cleanest "you cannot put a human there" story.
- **Evidence this ICP is real:** Steer's flagship case is *"Rapid deployment of a teleoperated CAT 323 excavator at the **Nesvatnet quick-clay slide**"*; Cat markets remote control for demolition explicitly.
- **Good fit for RemoteOperative’s low-cost retrofit** — small firms, old machines, infrequent use, can't justify an OEM system.

### ICP 5 — **Equipment rental houses / dealers** (channel, not end user)
- **Why:** renting remote-operated iron is a differentiator and lets them rent to customers without an operator. Teleo built a dealer network (RDO, SMS, Dobbs); Stanley sells ROC through dealers. **RemoteOperative has no channel today** — a real gap and an SEO/GTM angle ("become a RemoteOperative dealer/partner").

### ICP 6 — **Offshore / marine / dredging / port** (from the brief — partially supported)
- **Verification:** I did **not** find public evidence of RemoteOperative selling into offshore or marine. The brief's premise is only partly right. What *is* supported: the retrofit is *"compatible with pretty much any hydraulic equipment"* and founder says *"it works on any hydraulic equipment, and not just excavators, although we are focussed on excavators for now."* Industry commentary lists **"port clean up, recycling, forestry and dredging"** as real teleremote excavator markets (BuilderX). **Dropped as an ICP on 30 Nov 2026.** There is no public evidence RemoteOperative sells there, and the evidence base for "offshore teleoperation" is subsea ROV dredging — not excavator teleop. It is **not** part of the current company scope. See §7.

---

## 3. GLOSSARY OF VERBATIMS & JARGON

Format: **term** — definition — *verbatim* — who owns the language.
`[F]` = RemoteOperative’s own language · `[I]` = industry language · `[C]` = competitor language

### (a) Product / service terms

| Term | Meaning | Verbatim | Origin |
|---|---|---|---|
| **Teleoperation / teleop** | Operating a machine remotely. Core category term. | "enable remote control for excavators on construction sites. We do this by enabling remote teleoperation." | [F] & [I] |
| **Bilateral telepresence** | Two-way force feedback over the network — you *feel* the resistance remotely. **RemoteOperative’s sharpest jargon.** | "we are able to achieve bilateral telepresence, which essentially gives the torque (haptic) feedback over the internet!" | [F] ★ |
| **Retrofit / retrofit kit** | Aftermarket hardware that converts an existing machine. | "We engineered a new way to retrofit heavy equipment, which is machine-agnostic" | [F] & [I] |
| **Machine-agnostic / OEM-agnostic / brand-agnostic** | Works on any make. | "We're OEM/machine-agnostic … Full compatibility with any existing model" | [F] |
| **Workflow autonomy** | Automating *a slice* of a task, not the whole machine. | "We use data from actual operations and robot learning to train models which does various tasks like dig and dump, trenching, grading" | [F] ★ |
| **Remote teleop + dataset collection platform** | Their actual software description. | "We built a low-latency remote teleop + dataset collection platform … let supervisors take over at any time." | [F] ★ |
| **Remote command center / command station** | The operator's desk. | "from a minimal setup of laptop and joysticks" | [F] / [C] (Teleo "remote command center", Cat "Command Station") |
| **Teleoperator** (new job title) | A remote operator — a *new profession*. | "creating a new profession in Europe – the teleoperator" | [I] (PJC/BuilderX) |
| **Line-of-sight (LOS) / Non-line-of-sight (NLOS)** | Remote control within visual range (≤400 m) vs. from a control room miles away. **Critical qualifier.** | "Offering line-of-sight (LOS) and non-line-of-sight (NLOS) operating options" | [I] (Cat, industry standard phrasing) |
| **Supervised autonomy** | Human supervises N semi-autonomous machines. | "Teleo Supervised Autonomy" | [C] Teleo |
| **Egocentric (PoV) observation and action data** | The ML framing of why their data is valuable. | "egocentric (PoV) observation and action data is extremely scarce, and it is this scarcity that is holding back scaling robot learning policies" | [F] ★ |
| **Imitation learning** | Training policy from expert demonstrations. | "can be used to train imitation learning models to run an excavator autonomously" | [F] / [I] |
| **LeRobot format** | HuggingFace robotics dataset standard. | "converting to lerobot format soon" | [I] |
| **Evolution of the physical form** | Their internal name for hardware iteration. | "We called this 'evolution of the physical form of our retrofit'" | [F] ★ |
| **Data flywheel** | The old brand name *and* the strategy. | "We call it flywheel because our mission is to solve data flywheel problem in robotics" *(verbatim, pre-rebrand)* | [F] ★ |
| **Waymo for excavators** | The one-line pitch. | "Waymo for excavators" | [F] ★★ |

### (b) ICP / industry terms

| Term | Meaning | Verbatim | Origin |
|---|---|---|---|
| **Yellow iron** | Earthmoving machines, generically. | "the 'yellow iron' customers see on typical jobsites" | [I] (Cat) |
| **Machine class / ton class** | Size banding, e.g. 20–40 t. | "Six Cat excavators spanning the 20 to 40 metric ton class sizes" | [I] |
| **Compact excavator / mini excavator (<10 t)** | Small machines; a distinct segment. | "can be installed on excavators under 10 tons in roughly five hours" | [I] (Stanley) |
| **Boom, arm (stick), bucket, swing, tracks** | Excavator anatomy. | "you move boom, arm, bucket much more than swing/tracks" | [I] ★ |
| **Pilot hydraulic circuit / main hydraulic circuit** | The control vs. power hydraulics. | "The joysticks are connected to a pilot hydraulic circuit, which proportionally moves the cylinders in the main hydraulic circuit" | [I] ★ |
| **Dig and dump** | The canonical excavator workflow. | "dig and dump, trenching, grading" | [I] ★ |
| **Trenching / grading / mass excavation / cut and fill** | Earthworks task types. | "autonomous trenching, loading, and grading" | [I] |
| **Haul truck / ADT (articulated dump truck) / ADTs** | The machine being loaded. | "dozers, excavators, pile drivers, and ADTs" | [I] |
| **Banksman / spotter / signalman** | The person on the ground whose job is to fix the operator's blind spots. | "the workers who are hired to stand around (banksmen, spotters, signalmen) and signal to the operator" | [I] ★★ |
| **Swing radius** | The arc swept by the rotating house/boom. Death zone. | "Never enter the swing radius of heavy equipment … without direct eye contact with the operator" | [I] ★★ |
| **Struck-by** | OSHA "Fatal Four" hazard class; ~16% of construction fatalities. | "Struck-by incidents account for approximately 16% of construction fatalities" | [I] ★★ |
| **Blind spots** | The productivity & safety problem. | "40% operational downtime due to blind spots and inefficiencies" | [F] & [I] |
| **Owner-operator vs. contractor fleet** | Who owns the iron. | "Xinjiang mining is dominated by contractors, whereas Inner Mongolia also has many owner-operator fleets" | [I] |
| **Fleet utilisation / idle time** | The financial lever. | "reviving machines that were otherwise sitting idle" | [C] (Teleo) |
| **Rental house / dealer network** | Channel to market. | "global expansion with new dealer partner network" | [I] |

### (c) Pain points

| Term | Verbatim | Origin |
|---|---|---|
| **"Dull, Dirty, Dangerous"** | "It's Dull, Dirty, Dangerous, dialed to the max!" | [F] ★ |
| **Worker / operator shortage** | "1 million worker shortage in the US alone" · "The skilled operator gap costs the U.S. $100B annually in delays" | [F] (AngelsRound) |
| **Safety crisis / fatalities** | "1000+ deaths annually from safety incidents (and rising)" · "Over 1,000 construction deaths occur each year" | [F] |
| **Penalties + shutdowns** | "Hundreds of thousands in penalties + multi-week shutdowns per incident" | [F] |
| **40% operational downtime** | "40% operational downtime due to blind spots and inefficiencies" | [F] ★ |
| **Stagnant productivity** | "Construction output has flatlined for 50 years" | [F] |
| **Aging workforce / Gen Z won't do it** | "No way Gen Z is going to do these jobs when you can make money being delivery partner/influencer" | [F] ★★ (great quote) |
| **Broken backs / operator health** | "Would you rather have a functioning back because you operate these remotely or go to site and sit in one of these and have a broken back by 50s?" | [F] ★ |
| **Recruitment collapse** | "The high-certified, high-skilled workforce is going to shockingly shrink in some years." | [F] |
| **Losing the feel of the machine** | "the operators are isolated from this feedback and have a harder time telling when the machine is struggling" | [I] (operator on HN) |
| **Depth perception in teleop** | "perceived issues with depth perception, visibility in poor weather and night conditions, plus a lack of real feel when it comes to weight of material in the bucket" | [I] ★ |

### (d) Standards / compliance / process terms

| Term | Verbatim / note | Origin |
|---|---|---|
| **OSHA 1926.600–602 (Equipment), 1926.651 (Excavations), 1926 Subpart CC (Cranes)** | The standards that govern the work. | [I] |
| **OSHA Fatal Four** | Caught-in/between, struck-by, falls, electrocution. | [I] |
| **Struck-by / caught-between** | The two hazard classes teleop most directly addresses. | [I] |
| **NIOSH** | "workers must never stand within the swing radius of an operating excavator" | [I] |
| **CPWR** | Construction safety research body, struck-by resources. | [I] |
| **MSHA** | US mining safety regulator (for ICP 3). | [I] |
| **ISO 17757** | Standard for autonomous & semi-autonomous earthmoving machinery. **The standard RemoteOperative will eventually be asked about and currently never mentions.** | [I] (Steer cites it) |
| **i-Construction** | Japan MLIT's construction productivity programme; overseas builders expect to see this vocabulary. | [I] (ARAV) |
| **"FY2024 Field Verification of Automation and Teleoperation Technology for Construction Machinery"** (MLIT) | Japanese government certification pathway for teleop equipment. | [I] (ARAV) |
| **Voluntary inspections / periodic inspection** | Japan-specific machine inspection regime; retrofits must not jeopardise it. | [I] (ARAV: "Please check with the manufacturer regarding the impact on periodic voluntary inspections") |
| **EMR / experience modification rate, TRIR** | Insurance metrics that safety buyers care about. | [I] (general construction) |
| **Prevailing wage / Davis-Bacon / IUOE union rates** | Wage floor on public works — changes the ROI math. | [I] |
| **AGC Workforce Survey** | The annual industry stat source everyone cites. | [I] |
| **Autonomous haulage (AHS)** | Mining's existing autonomy layer; excavator is the last manual step. | [I] |
| **Functional safety / autonomous safety layer** | "we have some autonomous safety layers (comprised of object/human detection …) even for remote teleop" | [F] & [I] |
| **Liability & warranty** | The biggest procurement objection. AngelsRound bears case: "Maintains manual operation and equipment warranty" is listed *as a benefit*; industry bears case: "Regulatory and liability uncertainties." | [I] |
| **CAN bus / CAN spoofing / drive-by-wire** | The *other* retrofit approach; RemoteOperative’s contrast. | [F] & [I] |

---

## 4. COMPETITORS

### 4.1 Which keywords competitors own (SERP evidence)

| Query | Who ranks / gets cited | Volume | Notes for RemoteOperative |
|---|---|---|---|
| `excavator teleoperation` / `remote control excavator` | **Teleo**, Equipment World, Cat | 3,000 (US) / 5,500 global, **CPC $20**, traffic potential 1,100 | The money term. RemoteOperative ranks for **none** of it. |
| `teleremote` / `teleremote excavator` | **RCT Global (Epiroc)**, **Hexagon/HARD-LINE**, **Komatsu**, BuilderX | 10–40 | Mining language. Note RCT/HARD-LINE are legacy "tele**remote**" — a term RemoteOperative never uses. |
| `autonomous excavator` | **Built Robotics**, Bedrock, Hyundai, Komatsu, Cat | 80, CPC **$170** | Terrifyingly high CPC → real commercial value. |
| `built robotics` | Built Robotics | 800, KD 15, TP 700 | Brand-defensive term RemoteOperative should write *against* ("Built Robotics alternatives"). |
| `teleo` | Teleo | 600, TP 20, KD 41 | Small. |
| `autonomous construction equipment` | Cat, Built, Bedrock, SafeAI | — | Bedrock's $600M round created a wave of these articles. |
| `can excavators be remote controlled?` (AI answer) | **ChatGPT cites cat.com, komatsu.jp only** — no retrofit player | ~18 | **Open GEO gap.** RemoteOperative should own the answer. |
| `what is teleoperation` / `teleoperation meaning` | Generic robotics content | 30 | Definitional — easy entry point. |
| `remote excavator operator` / `remote heavy equipment operator jobs` | Job boards | 90 / 40 | **Job-seeker intent** — but a warm top-of-funnel for "this is a real career now." |
| `how to become a remote excavator operator` | — | 10 | **Zero competition, perfect ICP (teleoperators) + PR story.** |

### 4.2 DIRECT competitors — retrofit teleop for existing heavy equipment

| Company | What they do | Why they compete | Notable facts |
| **Flywheel AI** ⚠️ *subject of steps 1–2* | YC S25. Retrofit kit + teleop software for hydraulic excavators. Mechanically actuates joysticks/pedals rather than CAN spoofing → machine-agnostic, bilateral haptic force feedback, ~2h reversible install. | **Now a direct competitor** on the exact same product thesis and the exact same US excavation ICP. | ~$500K pre-seed raising $3M seed; 2 founders (ex-Centauri Robotics, ex-Motional); **3 paying customers**; no dealer channel; autonomy not live on customer sites; open-sourced a 100-hour excavator teleop dataset (HuggingFace `FlywheelAI/excavator-dataset`); 2026 finalist in Hitachi LANDCROS. Brand SERP polluted by Flywheel Digital / Flywheel Sports / flywheel energy storage / dozer flywheel parts — RemoteOperative has the cleaner brand. |
|---|---|---|---|
| **RemoteOperative** (San Francisco, CA — *formerly remoteoperative.com*) ⚑ | YC S25, seed-stage. Retrofit kit + low-latency teleop software for hydraulic excavators; ~2-hour install, machine-agnostic, does not block manual operation. "Waymo for excavators." Two founders (Jash Mota, Mahimana Bhatt). | **The direct name-collision hazard and a genuine head-to-head competitor.** Same architectural bet (mechanical actuation → machine-agnostic + bilateral force feedback), same ICP (US construction excavation subcontractors), same pitch. | ~$500K pre-seed raising $3M seed (YC lead); 2 people; **3 paying customers**; no dealer channel; open-sourced a 100-hr excavator teleop dataset (HuggingFace `FlywheelAI/excavator-dataset`); autonomy NOT live on customer sites (only Kubota U17 bucket pick-and-place); 2026 finalist, Hitachi Construction Machinery LANDCROS Challenge Europe. **Pre-rebrand site was a 3-URL WordPress one-pager — i.e. it has almost no organic footprint either.** |
| **Teleo** (Palo Alto, CA) | "Supervised Autonomy" retrofit for dozers, loaders, dump trucks, excavators. Remote command centre + mesh network. | **Closest analog.** Same retrofit thesis, broader machine mix, same labour-shortage pitch. | `$16.2M` Series A extension (Nov 2024). Dealer network: RDO Equipment, SMS Equipment, Dobbs, SR-O. Customers: Teichert, John Aarts Group, Tomahawk. John Deere Startup Collaborator 2021. **⚠️ Teleo has joined HAVOC (acquired) — May 2026 press release.** This is the closest thing to a roadmap RemoteOperative is walking. |
| **BuilderX Robotics** (Beijing) | Teleremote retrofit for hydraulic excavators + rope shovels; 300+ systems, 100,000+ hrs; mining-led. | Right now the **global benchmark** for teleremote excavators. | 80%+ China market share; 1.5-day install; >80% repurchase rate; expanding to Europe via PJC Machinery (Poland); Sumitomo exclusive distributor in Japan. Not really a US construction competitor — yet. |
| **Built Robotics** (SF) | "Exosystem" autonomous upgrade for excavators; **now exclusively utility-scale solar trenching** via Blattner. | Same retrofit hardware wedge, but autonomy-first, one vertical. | Exosystem, Everest command centre; 15–50 t machines; 130–180 ft/hr digging. Pivoted away from general construction (2023→2025). Shows the "general construction" path is hard. |
| **SafeAI** | Autonomous retrofit for construction & mining haulage. | Adjacent autonomy retrofit. | `$38M` Series B (2025). Caterpillar-adjacent. |
| **ARAV** (Tokyo, U. Tokyo spinout) | "Model V" / "Model E" retrofit — actuates **hydraulic control levers**, any make/model, any internet-connected laptop. | **The single most conceptually identical competitor to RemoteOperative.** | Operated excavators 1,000 km away via internet (2020); NTT Com resells it; MLIT field verification; i-Construction. |
| **Steer (Steer Remote)** (Norway) | Retrofit teleop for wheel loaders/CT excavators in Nordic/UK hazardous sites. | Same wedge, narrower geography, strong safety story. | Cites **ISO 17757**; multi-channel connectivity (5G/Starlink/fibre/mesh); quick-clay slide deployment. |
| **Remoquip** | Retrofit remote control for excavators, loaders, skid steers, dozers in hazardous environments. | Low-cost direct retrofit alternative. | Long-established. |
| **HIVE Autonomy** (Norway) | "One AI brain" for wheel loaders/forklifts; fleet supervised from one control room. | Adjacent platform play; same "one operator, many machines" value prop. | LANDCROS 2026 finalist alongside RemoteOperative. |
| **Soliton Systems "Zao"** | Low-latency video/remote operation transport layer for excavators, haul trucks, drill rigs. | Sell into the same project, compete on the network layer. | LTE/5G/Wi-Fi/satellite. |

### 4.3 INCUMBENT — how the ICP solves this today *without* RemoteOperative

**Be precise here — the incumbent is mostly "do nothing, hire a guy."**

1. **Put a human in the cab.** ~$28.78/hr BLS median; $18–46/hr typical wage; **$65K–$95K/yr fully loaded**; union prevailing wage **$80–105/hr**. On a 20–30 t machine, *machine + operator* bills **$140–205/hr**. This is the real alternative and the ROI benchmark.
2. **Hire a spotter / banksman / signalman** to call blind spots. Costs headcount; is the actual process the product replaces.
3. **Buy an OEM field kit on a new machine** — **Cat Command for Excavating**: dealer-installed, LOS (≤400 m) and NLOS command station options, Cat 320/323/326/330/336/340 and 374/395. **But: Cat only. Dealer scheduling. New-gen machines.** Same for **Komatsu** (PC7000 teleremote, 650 km demo), **Hitachi** (870 km demo; RBT Core Connect), **Liebherr**, **Volvo**. **OEMs own the "trusted brand" position and the existing dealer relationship** — RemoteOperative’s own HN thread shows buyers defaulting to "what about Komatsu's system?"
4. **Buy a purpose-built remote/demolition machine** (Brokk, Husqvarna DXR, Remoquip-class). CAPEX-heavy, single-purpose.
5. **Turn down the work.** **41% of contractors report turning down work due to labour shortages** — this is the status quo RemoteOperative is really selling against.
6. **Rent an operator / subcontract it out.** Labour brokers, staffing agencies (K2 Staffing etc.).
7. **Accept the risk.** 16% of construction fatalities are struck-by; ~1,000 deaths/yr; penalties + multi-week shutdowns.

### 4.4 ADJACENT — overlapping use cases, integration partners, or confusable

| Category | Players | Why adjacent / confusable |
|---|---|---|
| **Autonomy-first construction robotics** | **Bedrock Robotics** ($600M Series C Oct 2026 @ $4.1B; ~$1B total; CapitalG + Emergence co-lead), **SafeAI**, **Built Robotics**, **Caterpillar's 5 autonomous machines previewed at CES 2026** | They are "the same endgame, different on-ramp." Bedrock's valuation is the single biggest narrative risk to RemoteOperative’s fundraise and its SEO (journalists write "autonomous excavators" and cite Bedrock). |
| **OEM teleremote programmes** | Cat Command, Komatsu, Hitachi (RBT Core Connect), Liebherr, Volvo | Simultaneously RemoteOperative’s biggest *competitive* threat and its most probable *acquisition/channel* outcome. Hitachi's LANDCROS Challenge finalist slot suggests RemoteOperative is already courting OEMs. |
| **Mining teleremote specialists** | RCT Global (Epiroc) "ControlMaster Teleremote", Hexagon "TeleOp" (from HARD-LINE), CiDi (Meta Cockpit / Tele-Block) | Own the mining-excavator language ("teleremote", "operator station", "air-conditioned cabin outside the open pit"). RemoteOperative never uses this vocabulary → invisible to that buyer. |
| **Autonomous haulage (AHS)** | EACON (3,700+ trucks), Caterpillar Command for hauling, Komatsu FrontRunner, CiDi | In mines, the excavator is the last manual link in an otherwise autonomous fleet. Integration partner *and* threat — BuilderX's success is explicitly tied to AHS being bought first. |
| **Machine control / grade guidance** | Trimble Earthworks, Topcon, Leica | **The most confusable adjacency for a contractor.** "GPS machine control" on an excavator ≠ teleoperation, but buyers conflate "tech on my excavator." Big SEO term overlap (`excavator gps`, `machine control excavator`). RemoteOperative has zero content against these queries. |
| **Telematics / fleet management** | Trackunit, Cat VisionLink, JD JDLink, EquipmentShare | Sell to the same Equipment Manager. **No integration story published by RemoteOperative** — "monitor operator performance" overlaps with telematics dashboards. |
| **Construction safety tech** | Spot-r / Triax, Newmetrix, SiteDocs, drone/scan providers | Share the Safety Director budget. Struck-by proximity-warning systems are a cheaper "80% of the value" alternative (one HN commenter made exactly this point: "if you just built the blind spot detection for the rig … it probably would be enough product"). |
| **AI simulation / synthetic data** | NVIDIA Isaac / Isaac GR00T, LeRobot (HuggingFace), Frodobots.ai, BitRobot.ai | RemoteOperative’s dataset play is built on this stack. Partners, not competitors — but they compete for the "robot learning data" narrative. |
| **Autonomy infra / teleop software** | HAVOC (now owns Teleo), Soliton Zao, Ottopia, Designated Driver | Sell teleop transport/remote-assist as software. RemoteOperative bundles it. |

---

## 5. KEYWORD OPPORTUNITIES

> **Scope rule (30 Nov 2026).** Excavator terms only. Non-excavator machine-class terms (loader, dozer, telehandler, backhoe, roller, material handler, forestry) are **parked** — they are real opportunities but they are not part of the current positioning. Machine-class keyword data is retained in `/memory/remoteoperative-machine-class-kw-1..4.json` for when the scope reopens. Note also that most non-excavator demand is toy-polluted, which is a second reason to stay narrow.

**Ground truth first:** RemoteOperative has **3 URLs**. It ranks for nothing meaningful. This is a build-from-zero situation — every term below is a net-new opportunity. **Also note the intent trap:** `remote control excavator` and friends are **60–70% toy/RC intent** (`huina`, `kabolix`, `double e`, `vevor`, `remote control excavator for adults`, `rc excavator`). Do not chase head terms without a B2B qualifier.

### GROUP 1 — Long-tail / purchase-intent (START HERE) ⭐
*These are the terms where a contractor with budget is 2 clicks from a demo.*

| Keyword | Vol (US) | CPC | Why |
|---|---|---|---|
| remote operated excavator | 20 | **$45** | Highest-CPC long-tail in the set — pure B2B intent. RemoteOperative’s exact product noun. |
| remote excavator operator | 90 | $30 | Buyer + job-seeker double intent. |
| how to become a remote excavator operator | 10 | — | Zero competition. Builds the "new profession" narrative + brings future buyers/operators. |
| remote equipment operator jobs | 50 | — | Top-funnel for the labour story. |
| remote heavy equipment operator jobs | 40 | $10 | Same. |
| remote control excavator full size | 60 | $35 | **Explicitly disambiguates from toys.** Great supporting page. |
| best remote control excavator (B2B framing) | 60 | $30 | Comparison/listicle intent. |
| remote control excavator hydraulic | 20 | $20 | Matches RemoteOperative’s mechanical-actuation wedge precisely. |
| remote control hydraulic excavator | 20 | $25 | TP 1,100 — traffic potential far exceeds volume. |
| hydraulic remote control excavator | 20 | — | — |
| excavator teleoperation retrofit | ~0 | — | **Own the phrase.** Zero volume today, but it's the category-defining term. |
| teleoperation retrofit kit | ~0 | — | Same. |
| teleremote excavator | 10 | — | Mining language RemoteOperative doesn't speak. |
| teleoperation in mining | 40 | — | ICP 3 entry. |
| remote control mini excavator for contractors / compact excavator remote control retrofit | 100 / 60 | $20–25 | Stanley ROC + RemoteOperative both play here; small firms. |
| volvo remote control excavator / cat remote control excavator / komatsu remote control excavator | 60 / 50 / — | — | **"[Brand] remote control excavator"** — high-intent, machine-specific. RemoteOperative is brand-agnostic → perfect programmatic SEO pillar. |
| remote operated excavator cost / remote control excavator price | — | — | **No one ranks for pricing.** RemoteOperative has no pricing page. Massive gap. |
| excavator teleoperation cost per machine | ~0 | — | Same. |
| excavator retrofit kit install time | ~0 | — | "Two hours" is the wedge — write it. |
| telehandler teleoperation / remote control telehandler | — | — | Adjacent machine; "any hydraulic equipment" thesis. Semrush/Ahrefs suggest `construction telehandler` 300, `telehandler` cluster. |
| remote control bulldozer / remotely operated dozer | — | — | Teleo/Built's home turf; RemoteOperative can expand. |
| RemoteOperative pricing / RemoteOperative vs Teleo / RemoteOperative vs Built Robotics / Teleo alternatives / Built Robotics alternatives | — | — | **Brand-competitive.** Mandatory for BOFU. |
| **Question queries (GEO targets)** | | | |
| can excavators be remote controlled | ~18 (AI vol) | — | **ChatGPT currently answers this citing only cat.com + komatsu.jp.** RemoteOperative is invisible. Highest-value AI-answer target in the category. |
| can excavators be operated remotely | ~5 (AI vol) | — | Same. |
| how does excavator teleoperation work | — | — | Explain pilot hydraulic circuit vs mechanical actuation — RemoteOperative’s genuine authority. |
| how much does it cost to retrofit an excavator for remote control | — | — | — |
| what is a remote excavator operator / what is teleoperation in construction | 30 | — | Definitional entry. |
| is teleoperation safe / is remote excavator operation safe | — | — | Safety objection → content opportunity. Answers ISO 17757, swing radius, struck-by. |
| how long does it take to install a teleoperation retrofit | ~0 | — | Directly answers the wedge. |
| do remote controlled excavators have force feedback / haptic feedback | ~0 | — | **Only RemoteOperative can answer this well** (bilateral telepresence). Unique defendable content. |

### GROUP 2 — Problem / pain-led (mid-funnel)
*Traffic here is high and intent is early — but this is where the labour-shortage narrative lives, and it's how contractors actually start searching.*

| Keyword | Vol | Notes |
|---|---|---|
| construction labor shortage 2026 / construction worker shortage | 500+ / high | Very competitive, but a huge adjacent audience. |
| heavy equipment operator shortage | — | The precise pain. AGC 87–91% stat. |
| excavator operator shortage | — | — |
| equipment operator shortage 2026 | — | Multiple 2026 articles ranking — RemoteOperative absent. |
| excavator operator salary / heavy equipment operator pay 2026 / excavator operator hourly rate | 100s | ~$28.78/hr BLS, $65–95K loaded. **This is the ROI calculator content.** |
| excavator operator near me | 10 | $110 CPC — hire intent. Show RemoteOperative as the alternative to hiring. |
| construction productivity stagnant / construction productivity decline | — | "flatlined for 50 years" |
| struck-by hazards construction / excavator swing radius safety / excavator blind spots | — | **16% of fatalities.** Safety Director entry point. RemoteOperative has no safety content at all. |
| banksman / spotter safety / signal person requirements | — | The manual process they replace. |
| excavator accidents 2026 / excavator fatality | — | News-adjacent; PR opportunity. |
| construction insurance EMR safety | — | CFO/risk-buyer angle. |

### GROUP 3 — Broader / category (build authority, long horizon)
| Keyword | Vol | Notes |
|---|---|---|
| teleoperation | 200 | CPC **$80**. KD 10 — winnable. |
| what is teleoperation / teleoperation meaning | 30 | Definitional. |
| teleoperation robotics / robot teleoperation | 100 / 60 | — |
| teleoperation systems / teleoperation hardware / teleoperation services | 40 / 40 / 20 | Commercial intent. |
| robot teleoperation data | 600 | TP high — **RemoteOperative’s dataset play lives here.** |
| teleoperation data collection | 150 | — |
| bilateral teleoperation / haptic teleoperation | — | Long-tail, zero competition, on-brand. |
| autonomous excavator | 80 | CPC **$170**; KD 20. Owned by Built/Bedrock. |
| autonomous excavators | 30 | — |
| autonomous earthmoving equipment | 20 | — |
| autonomous construction equipment / construction robotics | — | Bedrock's $600M round flooded this. |
| heavy equipment autonomy / heavy equipment automation | — | — |
| construction automation 2026 | — | — |
| excavator | 127,000 | Do not chase. Informational only. |
| hydraulic excavator | 900 | KD 27 — technical depth. |
| excavator operation / how to operate an excavator | 40 | Operator-audience top-funnel. |

### GROUP 4 — Competitor-owned terms RemoteOperative should rank for
| Term | Vol | Who owns it | RemoteOperative’s angle |
|---|---|---|---|
| **remote control excavator** | **3,000 / 5,500 global** | Teleo, Cat, Equipment World | The category head term with $20 CPC and 1,100 TP. Must be in the pillar. |
| **excavator remote control** | 150 | Cat | TP 1,100. |
| **teleremote** | 10 / 30 global | RCT, Hexagon, Komatsu | Adopt the word for mining content. |
| **teleremote excavator / teleremote shovel** | — | Komatsu, RCT, BuilderX | Mining pillar. |
| **supervised autonomy** | — | Teleo | Build "what is supervised autonomy" content. |
| **built robotics** | 800 (KD 15) | Built | "Built Robotics alternatives", "Built Robotics vs RemoteOperative". |
| **teleo** / **teleo ai** / **teleo robotics** | 600 / 20 / 20 | Teleo | "Teleo alternatives", "Teleo acquisition HAVOC". |
| **safeai** | — | SafeAI | — |
| **bedrock robotics** | — | Bedrock | **Highest-volume brand in category since the $600M round.** Must have comparison content. |
| **arav teleoperation** | — | ARAV | — |
| **builderx / builderx teleremote** | — | BuilderX | — |
| **cat command / cat command remote control** | — | Cat | "Cat Command vs retrofit". |
| **komatsu autonomous excavator / hyundai autonomous excavator / caterpillar autonomous excavator** | 10–20 | OEMs | **[OEM] autonomous excavator** is a clean programmatic pillar. |
| **isuzu/volvo/cat remote control excavator** | 50–60 | — | Brand × product matrix. |

### GROUP 5 — AVOID
`remote control excavator toy`, `rc excavator`, `huina`, `kabolite`, `double e`, `vevor remote control excavator`, `remote control excavator for kids`, `remote control excavator and dump truck`, `flywheel` (energy storage / Flywheel Digital / dozer flywheel parts — historic, not our name any more), `teleo coffee` / `teleo toulouse` / `porter teleo` (brand collision), `excavator onion link` (spam).

---

## 6. STRATEGIC READ — what actually matters here

**1. The product is real and the wedge is sharp.** Mechanical joystick actuation is a genuine, defensible technical insight: it buys machine-agnosticism *and* force feedback in one move, and the HN thread proves buyers care about exactly that. Gyro not to over-rotate on "AI autonomy" — the thing they can sell today is "your machine, your operator, different room."

**2. The autonomy narrative is now a liability, not an asset.** Bedrock at $4.1B, Built already shipping autonomous trenching, Caterpillar previewing five autonomous machines at CES 2026. A 2-person team saying "data flywheel → autonomy" reads as naive to an investor in Nov 2026. **Reframe: win the retrofit teleop market for the long tail. Autonomy is upside, not the pitch.**

**3. The real competitor is "put a guy in the cab."** ROI is proven by $65–95K loaded operator cost vs $100K+ ARR/machine — that's roughly **1-year payback**, which is a *strong* story that RemoteOperative does not tell anywhere on its website. No pricing page, no ROI calculator, no case study. That's the single biggest content gap.

**4. The SEO situation is a blank slate — and that's the good news.** One page, three URLs, no blog, no comparison pages, no programmatic surface. Meanwhile the category has: a $3,000/mo head term with $20 CPC, a $170 CPC "autonomous excavator" term, 14 OEM brand × product combinations, and ~20 competitor brand terms. **A retrofit-teleop company with a machine-agnostic product has a textbook programmatic SEO wedge**: `/remote-control-excavator/[brand]-[model]` (Cat 320/336/395, Volvo EC380/EC220, Komatsu PC210, Kubota U17, Takeuchi…), `/teleoperation/[machine-type]`, `/teleoperation/[industry]` (quarry, demolition, mining, utilities, renewables), `/compare/remoteoperative-vs-[competitor]`.

**5. GEO is winnable right now.** ChatGPT answers "can excavators be remote controlled?" citing only Cat and Komatsu — and describes only OEM systems. A definitive, well-structured explainer on **how retrofit teleoperation works, with and without force feedback**, could own that answer. Nobody in the retrofit tier is trying.

**6. Two risks to flag to the client:**
- **Naming — resolved, and improved.** The rebrand to RemoteOperative removes the old brand-SERP pollution (Flywheel Digital / Flywheel Sports / flywheel energy storage / dozer flywheel parts). The remaining naming task is different: **claim `remoteoperative` against the generic phrase cluster** (`remote operation`, `remote operator`) and **write against RemoteOperative as a competitor**, not as an ambiguity.
- **The offshore/marine premise in the brief is not publicly evidenced.** Don't build positioning on it. Supported expansions are demolition, quarry, forestry, dredging and port cleanup — all "any hydraulic equipment."

---

## 7. SCOPE DECISION — EXCAVATOR-FIRST (30 November 2026)

**Decision:** RemoteOperative is positioned, sold and marketed as a **remote operation system for hydraulic excavators**. Nothing else is in primary positioning.

This is a deliberate narrowing, and it matches the founder's own stated focus (*"we are focussed on excavators for now"*). It reverses the earlier widening in this engagement, where steps 2 and 3 extended the research into 13 industry segments and 67 machine classes. That research is not wrong — it is simply **not current scope**.

### What is in scope

| Dimension | In scope |
|---|---|
| **Machine** | Hydraulic excavators — standard excavator, wheeled excavator, compact/mini excavator. 1.5–90 t, core 20–40 t |
| **Function** | Remote operation (teleoperation) — keep the operator, move them out of the cab |
| **Attachments on an excavator** | Breakers/hammers, shears, crushers, grapples, tiltrotators — because they are excavator attachments, so they are in scope via the carrier |
| **Segments** | Construction earthworks (primary) · demolition & remediation · quarry & aggregates · utilities · waste/scrap yards where they run excavators |
| **Geography** | US first, English-language |

### What is out of scope

| Out of scope | Why |
|---|---|
| **Non-excavator machine classes** | Loaders, dozers, backhoes, telehandlers, rollers, graders, scrapers, material handlers, forestry, cranes, MEWPs, pumps, mining LHDs, piling rigs, TBMs. Documented in `/memory/remoteoperative-machine-class-expansion.md` as a **dormant expansion surface** — not to be used in positioning, landing pages, or ICP definitions |
| **Offshore / marine / dredging / port** | No public evidence we sell there; the real teleop evidence in that space is subsea ROV dredging, which is a different product |
| **Mining-specific teleop** | LHDs, jumbos, roof bolters, rope shovels, draglines. Different machines, different buyers, different vocabulary (teleremote / operator station), and owned by Sandvik, Epiroc, Cat and BuilderX |
| **Autonomy** | Not shipped on any customer site. Investor narrative only; never in contractor-facing positioning |

### Why narrow — the argument

The machine-agnostic capability is genuinely ours and competitors cannot claim it. But **"works on anything" is a capability, not a position.** A seed company with 3 customers and 2 staff selling remote operation for every hydraulic machine on earth has no defensible message and no achievable proof point.

The excavator market is the only one that has all three things at once: a buyer with a live problem (the operator shortage), a vocabulary that already exists, and a working reference customer. That is why the company chose it, and it is why the expansion should wait.

**When to reconsider:** the trigger for reopening a machine class is not "the category looks big" — it is when an **existing excavator customer asks for it**. The two most likely first asks are a **wheel loader** (same site, same crew, $90 CPC on "remote control loader for sale") and a **compact excavator** (already in scope as an excavator variant). Both are documented and ready in the expansion file; neither should be mentioned until a customer pulls it.

### What this changes downstream

1. **Positioning:** one sentence, one machine. "Remote operation for the excavator you already own."
2. **ICP list:** 5 ICPs, all excavator owners. The offshore ICP is dropped.
3. **Keyword plan:** excavator terms only. Non-excavator machine-class terms parked.
4. **Site architecture:** a single excavator pillar plus brand/model variants, not a `/remote-control/[machine]` programmatic grid.
5. **Sales collateral:** needs one excavator demo, one excavator case study. Not a machine-type matrix.

---

## 8. SOURCES CONSULTED

> **Provenance.** Step 1 was researched on the **pre-rebrand** company (Flywheel AI, useflywheel.ai) in November 2026. Sources below are the original ones — first-party URLs point at the old site and the old brand handles, because that is where the evidence actually is. The company is now **RemoteOperative**, whose site (`remoteoperative.com`) does not yet resolve. Do not treat the old URLs as our current site.

**Primary (Flywheel AI — first-party, pre-rebrand)**
- https://useflywheel.ai/ — homepage (one-pager) — pre-rebrand archive; does NOT reflect the live site
- https://useflywheel.ai/sitemap.xml — 3 URLs total
- https://useflywheel.ai/robots.txt — WordPress.com hosted
- https://www.ycombinator.com/companies/flywheel-ai — company profile, founders, batch, location
- https://www.ycombinator.com/launches/O8i-flywheel-ai-waymo-for-excavators — YC launch post (problem/solution/product layers)
- https://www.linkedin.com/company/flywheel-company — LinkedIn company page (industry, size, LANDCROS finalist)
- https://huggingface.co/datasets/FlywheelAI/excavator-dataset — open dataset (referenced, not downloaded)

**Founder voice**
- https://news.ycombinator.com/item?id=45362914 — **Launch HN, 78 comments** (richest verbatim source: bilateral telepresence, pilot hydraulics, swing autonomy, vs Komatsu, banksmen, data flywheel naming)
- https://jashmota.com/ and https://jashmota.wordpress.com/ — founder background (Centauri Robotics)
- https://x.com/flywheel_inc · https://x.com/jash_mota — (referenced)

**Third-party company coverage**
- https://www.angelsround.com/p/flywheel — AngelsRound deep-dive (funding, revenue model, unit economics, bear/bull, "Playing Field")
- https://runtimewire.com/article/flywheel-ai-remote-excavators-founder-spotlight — Oct 2026 spotlight (paywalled; headline/summary only)
- https://pitchbook.com/profiles/company/531352-72 — profile
- https://www.crunchbase.com/organization/flywheel-ai — profile / financial details
- https://www.preqin.com/data/profile/asset/flywheel-ai/770912 — Pioneer Fund seed, Sept 2025
- https://startupintros.com/orgs/flywheel-ai — 100K machine target, dataset details
- https://tracxn.com/d/companies/flywheel — profile
- https://fondo.com/blog/flywheel-ai-launches — launch write-up
- https://fyicombinator.com/company/flywheel-ai — summary (fetch timed out; snippet used)
- https://genzentrepreneurship.com/2025/10/12/mahimana-bhatt-and-the-waymo-for-excavators/ — founder profile

**Industry / competitor / standards**
- https://im-mining.com/2026/10/21/feedback-future-builderx-and-the-rise-of-remote-control-excavation-in-mining/ — **best industry jargon source** (teleremote, operator station, depth perception, repurchase rate, OEM programmes)
- https://im-mining.com/2024/01/22/builder-x-the-brains-behind-chinas-remote-control-mining-shovel-revolution/
- https://www.constructionequipment.com/technology/construction-technology-software/article/33036712/remote-control-and-autonomous-machine-use-grows
- https://www.equipmentworld.com/technology/article/14970837/new-stanley-retrofit-kit-turns-compact-excavators-into-remote-control-diggers-with-xbox-like-controller — Stanley ROC
- https://www.equipmentworld.com/the-dirt/video/15352360/video-teleo-ceo-on-retrofitting-equipment-for-remote-control
- https://www.therobotreport.com/teleo-raises-16-2-million-to-scale-supervised-autonomy-for-heavy-equipment/
- https://www.prnewswire.com/news-releases/havoc-advances-all-domain-collaborative-autonomy-through-acquisitions-of-mavrik-and-teleo-302711100.html
- https://www.teleo.ai/ — product, customers, dealer network
- https://www.builtrobotics.com/technology · https://www.builtrobotics.com/solutions/trenching
- https://techcrunch.com/2026/10/26/this-startups-self-driving-excavators-help-dig-up-600m-in-new-funding/ — Bedrock $600M @ $4.1B
- https://www.prnewswire.com/news-releases/bedrock-robotics-raises-270-million-in-series-b-funding-to-accelerate-the-future-of-autonomous-construction-302679014.html
- https://arav.jp/en/strength/ · https://arav.jp/en/technology/hydraulic-excavator_r/ · https://arav.jp/en/news/20200603/ — ARAV
- https://www.steer.no/steer-remote — Steer Remote, ISO 17757
- https://remoquip.com/ — Remoquip
- https://www.cat.com/en_US/by-industry/construction-industry-resources/technology/command.html · https://www.cat.com/en_US/news/machine-press-releases/cat-command-remote-control-operation-expands-to-cat-374-and-395-excavators.html — Cat Command LOS/NLOS
- https://www.komatsu.com/en-us/blog/2026/how-teleoperation-is-changing-work-in-heavy-industry
- https://www.rct-global.com/technology/automation-control-obs/remote/ — RCT teleremote
- https://solitonsystems.com/low-latency-video/remote-operation-old/remote-operation-of-machinery/ — Zao
- https://www.caterpillar.com/en/news/corporate-press-releases/h/ai-powered-future.html — CES 2026 autonomy

**Market / pain data**
- https://www.bfcfinance.us/post/agc-s-2026-workforce-survey-what-the-labor-shortage-means-for-your-fleet — AGC 2026: 87%
- https://stealthagents.com/research/excavation-industry-staffing-costs-2026 — AGC 91%, IUOE $80–105/hr
- https://www.equipmentinsiderhq.com/posts/2026-02-02-operator-shortage-crisis-construction-adapting/ — 41% turned down work
- https://globalcybers.com/career-guide/excavator-operator/salary/ — BLS $28.78/hr
- https://solvpro.com/feeds/blog/excavating-contractor-labor-cost-breakdown
- https://spoilstack.com/tools/equipment-hourly-rate-calculator — $140–205/hr with operator
- https://skillit.com/blog/heavy-equipment-operator-pay-in-2026-what-operators-earn-by-machine
- https://www.smarterrisk.com/toolbox-talks/excavator-and-heavy-equipment-spotter-safety/ — struck-by 16%
- https://visionaryss.com/safety/2026/excavator-safety-blind-spots-swing-radius-ground-crew/
- https://www.safetyevolution.com/blog/heavy-equipment-safety-toolbox-talk — OSHA 1926.600-602 / 1926.651

**Keyword data (tools run)**
- `kw_explore_ideas` seeds: remote operated excavator, excavator teleoperation, teleoperated excavator, remote control excavator retrofit → `/memory/remoteoperative-kw-ideas-1.json`
- `kw_explore_matching` seeds: remote excavator, teleoperation, excavator retrofit → `/memory/remoteoperative-kw-matching-1.json`
- `kw_explore_matching` seeds: teleremote, remote excavator operator, autonomous excavator, construction labor shortage operators, built robotics, teleo → `/memory/remoteoperative-kw-matching-2.json`
- `kw_explore_related_terms` (also_talk_about) → `/memory/remoteoperative-kw-related-1.json`
- `kw_explore_suggestions` → `/memory/remoteoperative-kw-sugg-1.json`
- `kw_explore_llm_mentions` (keyword: remote operated excavator teleoperation) → `/memory/remoteoperative-llm-1.json`

---

## 9. CHANGELOG — rebrand to RemoteOperative (30 Nov 2026)

| What changed | Detail |
|---|---|
| **Company name** | Flywheel AI → **RemoteOperative** throughout. All `flywheel-*` memory filenames rewritten to `remoteoperative-*`. |
| **Domain** | remoteoperative.com → **https://www.remoteoperative.com/** (does not resolve as of this date). |
| **RemoteOperative's status** | Moved from *subject* to **competitor**. New row added at the top of §4.2 DIRECT competitors with full funding/customer/product detail retained. |
| **Naming-collision warning** | Retired (it was about the old name). Replaced with a brand-SERP note about the *new* name's generic-phrase adjacency. |
| **Research basis** | All product/ICP/wedge content is unchanged and still valid — it describes the same product and team. Only the label changed. |
| **Scope narrowed (later decision, same day)** | Survey expanded to 13 segments and 67 machine classes, then deliberately **narrowed back to excavator-first**. See §7. Non-excavator research is retained as a dormant expansion surface, not current positioning. |
| **Source URLs left intact** | Third-party and first-party source URLs still point at the **pre-rebrand** company (useflywheel.ai, ycombinator/companies/flywheel-ai, crunchbase, huggingface FlywheelAI, @flywheel_inc). These are provenance, not navigation — rewriting them would have created dead links to things that never existed. |
| **Caveat** | This file was machine-rebranded. Where any sentence reads oddly in the new name, treat §4.2's **Flywheel AI** row and this changelog as authoritative. |

---

