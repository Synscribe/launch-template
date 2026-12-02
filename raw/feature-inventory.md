# RemoteOperative — `/uses` Feature Inventory (12 IDs)

**Created:** 2 Dec 2026 · **Account:** `flywheel` (RemoteOperative) · **Scope:** excavators only
**Purpose:** The canonical feature list for the `/uses` landing page pillar. This file is the source of truth for the `features[].id` enum in the pillar schema and the Feature List block in the pillar prompt. Do not add, rename or re-scope an ID here without updating the pillar schema, the prompt, and any generated pages.

**Derived from:** `/memory/remoteoperative-product-bible.md` (19-feature table) → reduced to 12 for horizontal use. **9 of 12 are frontend asset slots** — each ID maps to a pre-built image/icon.

---

## Why 12 and not the bible's 19

A horizontal pillar mixes-and-matches per keyword. At 19 features most never get selected and the ones that do get chosen for the wrong page. 12 is the point where selection stays meaningful across the six `/uses` pages and every ID carries a *distinct* buyer argument.

**Deliberately excluded from the inventory (and why):**

| Bible feature | Why it is out of `/uses` |
|---|---|
| 13 · Observation + action data capture | Investor/ML story. Must never appear on contractor-facing pages — leaving it out of the enum is the cheapest enforcement |
| 18 · Workflow autonomy (roadmap, NOT shipped) | Not real. Reads as "it digs for you" to a contractor and contaminates the whole pillar. Belongs on `/features` for a technical/investor audience, or nowhere |
| 19 · Open teleop dataset | ML audience only, not a contractor buying signal |
| 12 · Operator performance monitoring | Real, but weak as a standalone buyer argument at this stage; folds into `supervisor-takeover-safety` copy if needed |
| Operator station (laptop + joysticks) | Real and important — but it is a **fixed/hardcoded block** on every page alongside "how it works," not a selectable feature |

---

## The 12

Format per entry: **ID** · what it is · when the AI should select it · comparative claim allowed?

Comparative claim = may this feature be framed as better than a competitor? Four IDs may. The rest describe capability without a superiority claim.

---

### 1. `mechanical-actuation`
**What it is:** The kit sits in the cab and physically moves the machine's own joysticks and pedals. It does not intercept or spoof the machine's electronic control bus.
**The argument:** Most excavators have no electronic control layer to access — the joystick drives a pilot hydraulic circuit which proportionally moves the main hydraulic cylinders. By moving the control the machine was designed around, the kit works where CAN-bus retrofits structurally cannot.
**When to select:** `retrofit-autonomy`, `aftermarket-kit`, `teleoperation-system`, anything technical or comparison-led.
**Comparative claim:** ✅ YES — this is the wedge.

### 2. `machine-agnostic-fitment`
**What it is:** One kit class fits across make, model and year within excavators — mixed-brand fleets, 20-year-old iron, auction-bought machines.
**The argument:** Every CAN-intercepting retrofit is limited to electronic-control machines (a few brands, recent vintages); every OEM option is new-machine and single-brand. A contractor with 14 mixed-brand excavators has no path today.
**When to select:** `teleoperation-system` (lead), `heavy-equipment`, `aftermarket-kit`, `retrofit-autonomy`, any multi-machine or mixed-fleet context.
**Comparative claim:** ✅ YES — the #1 contractor differentiator.

### 3. `two-hour-install`
**What it is:** Installed in roughly two hours, on site, by the crew already there. Removable and reversible — the machine returns to stock condition.
**The argument:** Versus dealer-scheduled OEM field kits (weeks) and integration projects (months). This is what makes a pilot safe to say yes to: a contractor can trial one machine without betting it.
**When to select:** `aftermarket-kit` (lead), `teleoperation-system`, `retrofit-autonomy`.
**Comparative claim:** ✅ YES.

### 4. `manual-operation-preserved`
**What it is:** The machine stays fully manually operable at all times. No lock-out, no conversion, nothing to undo after a shift.
**The argument:** Removes the "you've taken my machine hostage" objection — the fear that a retrofit makes a machine unusable by anyone who isn't a teleoperator.
**When to select:** `retrofit-autonomy` (lead), `unmanned`, `heavy-equipment`, anywhere the buyer worries about losing native use of the machine.
**Comparative claim:** ✅ YES.

### 5. `force-feedback-hydraulic-feel`
**What it is:** Bilateral haptic force feedback — resistance and torque from the machine return to the operator's joysticks over the internet, plus the machine's native hydraulic feel is preserved rather than synthesised.
**The argument:** Because the actuator moves the actual hydraulic control, the machine's native resistance returns through it. Drive-by-wire retrofits give this up — the operator is isolated from feedback and can't tell when the machine is struggling. *(Merged from the bible's separate "haptic force feedback" and "native hydraulic feel" — they argue the same point from two angles and always co-selected.)*
**When to select:** `haptic-feedback` (lead), `teleoperation-system`, `heavy-equipment`.
**Comparative claim:** ✅ YES — the only unique technical claim on the account.
**⚠ Bench-test dependency:** force feedback has never been demonstrated publicly (bible market challenge #4). Copy must describe the mechanism, not assert a measured outcome.

### 6. `engine-audio`
**What it is:** Streamed machine audio to the operator station, so they hear engine load and track slip.
**The argument:** Completes the sensory picture alongside vision and force feedback — operators hear a machine loading up before they see it.
**When to select:** `haptic-feedback`, `unmanned`, any sensory-completeness or operator-acceptance page.
**Comparative claim:** ❌ NO.

### 7. `remote-start-stop`
**What it is:** Remote start and stop of the machine — no walking to the cab to turn it on or shut it down.
**The argument:** Matters in multi-machine operation and where the machine sits in a restricted or unsafe area.
**When to select:** `unmanned`, remote-supervision and multi-site contexts.
**Comparative claim:** ❌ NO.

### 8. `multi-machine-multi-site`
**What it is:** One operator runs several machines, and machines on several jobsites, from the same station.
**The argument:** A fixed crew covers more iron and more sites. This is the utilisation story: one seat, many machines.
**When to select:** `heavy-equipment` (lead), `teleoperation-system`, GC / rental / multi-site contexts.
**Comparative claim:** ❌ NO — ARAV already markets "one terminal, multiple OEMs."

### 9. `supervisor-takeover-safety`
**What it is:** A supervisor can seize control of a machine mid-operation at any time, with object and human detection layered over remote control as a safety net.
**The argument:** Remote operation that a supervisor can override is deployable on a site with a formal safety programme; remote operation nobody can override is not.
**When to select:** `unmanned` (lead), `retrofit-autonomy`, `heavy-equipment`, safety-led and procurement-led pages.
**Comparative claim:** ❌ NO.
**⚠ Claims discipline:** no certification, standard or compliance claim may be made here. Detection is a safety layer, not a certified safety system.

### 10. `camera-sensor-stack`
**What it is:** The camera and sensor array that gives the operator their view — the subject of 25–30 placement iterations during YC.
**The argument:** The operator's visibility, positioned to give depth cues a single forward-facing camera cannot.
**When to select:** `unmanned`, `teleoperation-system`, `haptic-feedback` (as the vision half of the sensory picture).
**Comparative claim:** ❌ NO — every competitor has cameras. **Must never be framed as an advantage.**

### 11. `low-latency-link`
**What it is:** The transport layer carrying video, control and force feedback together, with link quality reported to the operator before they start.
**The argument:** Delayed feedback makes controls feel wrong; feedback arriving late is worse than none. Keeping control and feedback on one link keeps the feel consistent as absolute latency moves during a shift.
**When to select:** `haptic-feedback`, `teleoperation-system`, anywhere latency or "will there be lag" is the objection.
**Comparative claim:** ❌ NO.
**🔴 HARD RULE — no millisecond figures.** No latency number, range or benchmark may appear on any generated page. ARAV publishes 338/115 ms long range and 261/87 ms short; our own homepage copy still carries `[HOLD — needs a verified latency number]`. Describe *why the architecture keeps feedback stable*, never a measured spec.

### 12. `los-and-nlos`
**What it is:** Operation from over-the-shoulder within sight of the machine (LOS), or from a control room anywhere (non-line-of-sight).
**The argument:** LOS is the near end of the latency spectrum and keeps an operator on site. NLOS is the one that actually fills the empty seat — the operator in a trailer, an office, or another state, running a machine nobody could staff.
**When to select:** `unmanned`, `teleoperation-system`, multi-site and remote-supervision contexts.
**Comparative claim:** ❌ NO.

---

## Selection matrix — how the six `/uses` pages mix these

Numbers = rank order within the page. **Bold** = leading feature.

| Feature ID | haptic-feedback | teleoperation-system | unmanned | aftermarket-kit | retrofit-autonomy | heavy-equipment |
|---|:--:|:--:|:--:|:--:|:--:|:--:|
| `mechanical-actuation` | 2 | **1** | | 2 | 2 | |
| `machine-agnostic-fitment` | | 2 | | 3 | 3 | **1** |
| `two-hour-install` | | 3 | | **1** | 4 | |
| `manual-operation-preserved` | | 4 | 2 | 4 | **1** | 3 |
| `force-feedback-hydraulic-feel` | **1** | 5 | | 5 | | 4 |
| `engine-audio` | 3 | | 3 | | | |
| `remote-start-stop` | | | 4 | | | |
| `multi-machine-multi-site` | | | | | | 2 |
| `supervisor-takeover-safety` | | | **1** | | 5 | 5 |
| `camera-sensor-stack` | 4 | | **1** | | | |
| `low-latency-link` | 5 | 5 | | | | |
| `los-and-nlos` | | 5 | 3 | | | |

**Six pages, twelve features, no two pages identical.** Each page leads with a genuinely different argument: haptics for the operator, fitment for the fleet owner, safety/visibility for the procurement buyer, install speed for the kit shopper.

---

## Hard rules that travel with this inventory

1. **No page may imply the machine works by itself.** Workflow autonomy is not in the inventory and must not be described. If the keyword contains "autonomous"/"autonomy" (`retrofit-autonomy`, `aftermarket-kit`), the page must explicitly state that a human remains in control.
2. **Only four IDs may carry a comparative claim:** `mechanical-actuation`, `machine-agnostic-fitment`, `two-hour-install`, `force-feedback-hydraulic-feel`. Everything else describes capability without superiority — competitors have cameras, links and start/stop too.
3. **Never a bare `remote control excavator` framing.** ~65% of that SERP is toys. Always carry a B2B qualifier.
4. **No invented latency numbers, certification claims, customer names, or metrics.** The bible marks the "$100K ARR per machine" and "$150K savings" figures as marketing claims — they do not appear on these pages.
5. **Excavators only.** No loader, dozer, telehandler, skid-steer or backhoe machine-class claim, even where the keyword hints at "heavy equipment."
6. **Tone:** contractor talking to contractor. Short sentences. No engineering vocabulary on contractor-facing pages.

---

## Change log

| Date | Change |
|---|---|
| 2 Dec 2026 | Created. 19 bible features → 12 IDs. Merged `haptic-force-feedback` + `native-hydraulic-feel` → `force-feedback-hydraulic-feel`. Added `camera-sensor-stack`, `low-latency-link`, `los-and-nlos`. Excluded data capture, workflow autonomy (roadmap), dataset, operator performance monitoring. |
