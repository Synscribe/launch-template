# Home page plan and copy

Status: build order steps 1 and 2 are done (full page with static frames, and the hero loop). The scroll sequence and the interactive controls are not built yet.

This is the plan and draft copy for `/`. Checklist status still lives only in `docs/launch/checklist.json`. Composition rules live in `docs/recipes/homepage.md`.

## Decisions already made

- **Scope:** hydraulic excavators only. No other machine types on the page.
- **Primary keyword:** `remote operated excavator`. "Retrofit kit" is the qualifier that keeps toy searches out. The home page owns this term. A separate `/remote-operated-excavator` pillar waits.
- **Primary action:** "Book a demo", going to `/contact`. Same label and destination in the header, hero, mid-page and close.
- **Flywheel AI is a competitor.** Nothing of theirs is used: no backers, founders, customer count, awards, quotes, dataset or testimonials.
- **No proof strip.** There is no approved proof yet. The animation and the interactive controls do the convincing.
- **Product claims confirmed by the owner (2 Dec 2026):** installs in about two hours, fits any make, model or year, gives the operator force feedback, never blocks manual operation, streams engine sound to the operator, and shows how each operator is performing.
- **Logo:** the "signal stick" joystick mark, chosen 2 Dec 2026. Concepts are kept on `/brand#logo`.
- **Section 3 ("What RemoteOperative is") removed** on 2 Dec 2026 because it repeated the hero. "Teleoperation" is introduced in the How it works intro and the first FAQ answer instead.
- **Pricing** moved from section 8 into the FAQ.
- **Two operator options:** a laptop with desktop joysticks, and a wearable control unit that straps around the operator.
- **Look:** "Yellow iron", chosen by the owner on 2 December 2026. The page is machine yellow (`canvas`) with near-black text, pale yellow cards (`paper`), black `night` sections edged with a hazard stripe, and Archivo Black headings over Archivo text. Everything the kit adds is drawn in the `signal` orange, which is also the main button. Force feedback is yellow on a dark stage. The stock machine stays neutral.

## Never on this page

Autonomy, "data flywheel", "Waymo for excavators", other machine types, competitor names, unverified savings figures ($150K, $500K, $100K ARR, 40% downtime, $100B), invented latency or range numbers, and any customer name or logo.

## The visitor's questions, in order

| Visitor's question                                  | Section                                   |
| --------------------------------------------------- | ----------------------------------------- |
| Is this what I searched for?                        | 1. Hero                                   |
| Do they understand my problem?                      | 2. Problem                                |
| What exactly is it?                                 | 3. What RemoteOperative is                |
| Is this real, and how does it work?                 | 4. How it works (scroll sequence)         |
| Will my operator accept it?                         | 4. Try the controls (end of the sequence) |
| Will it fit my machine?                             | 5. Fit                                    |
| What would I use it for?                            | 6. Uses                                   |
| Is it safe, and who is in control?                  | 7. Safety and control                     |
| What does it take to try it, and what does it cost? | 8. Start with one excavator               |
| Remaining objections                                | 9. Questions                              |
| What do I do now?                                   | 10. Closing action                        |

Ten sections, which is the top of the recipe's budget. Do not add an eleventh without merging two.

## Metadata

- **Title:** `Remote Operated Excavator Retrofit Kit` (rendered with the brand suffix: 56 characters)
- **Description, positioning lead sentence and `siteConfig.description` (identical, 144 characters):**
  `RemoteOperative is a remote operated excavator retrofit kit for contractors that fits any make, model or year and installs in about two hours.`
- **Structured data:** Organization, WebSite and FAQ, all built in `src/lib/seo.ts`.

## Section copy

### 1. Hero

- **Eyebrow:** Retrofit kit for hydraulic excavators
- **H1:** Remote operated excavator retrofit kit for your fleet
- **Paragraph:** RemoteOperative lets your operator run the hydraulic excavator you already own from a site trailer, an office, or another state. The kit fits any make, model or year, installs in about two hours, and the machine still works by hand. (Text sits left, the stacked operator-and-machine animation sits right.)
- **Primary button:** Book a demo → `/contact`
- **Secondary link:** See how it works → `#how-it-works`
- **Visual:** the "Empty seat" hero loop (see Animation).

### 2. Problem

- **H2:** You have the excavators. You can't fill the seats.
- **Paragraph:** Skilled operators are hard to find and harder to replace. A machine with nobody to run it earns nothing. RemoteOperative lets the operators you already have run more of your fleet, from wherever they are.
- **Three short cards:**
  - A job you turned down because you couldn't staff it.
  - A senior operator who can run a machine but can't climb into one.
  - An excavator that has sat idle for months.
- **Optional stat line, only after the source is checked:** `TODO_CLIENT_STAT_AGC` (share of contractors with open craft positions, and share that turned down work. The research cites the AGC 2026 Workforce Survey through secondary sources. Confirm against the survey itself before publishing.)

### 3. What RemoteOperative is

- **Eyebrow:** What RemoteOperative is
- **Display paragraph (no links inside):** RemoteOperative is a remote operated excavator retrofit kit for contractors that fits any make, model or year and installs in about two hours. The kit moves the machine's own joysticks and pedals. Your operator works from a laptop and joysticks, feels the machine push back, and hears the engine.

### 4. How it works (scroll sequence, id `how-it-works`)

- **H2:** How remote excavator operation works
- **Intro:** The kit works the controls the way a hand does. Here is what happens in the cab.

| Step | H3                                           | Text                                                                                                                                                                           |
| ---- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1    | Your cab stays stock                         | The joysticks, pedals and hydraulics stay as the manufacturer built them. Nothing is cut, spliced or reprogrammed.                                                             |
| 2    | The kit goes on in about two hours           | Actuators clamp over the joysticks and pedals. Cameras mount on the machine. The kit comes off again the same way.                                                             |
| 3    | Your operator's hand moves the real joystick | Each movement at the operator station travels to the cab, where the actuator moves the machine's own joystick. The load on the machine travels back, so the operator feels it. |
| 4    | Climb in and run it by hand any time         | The kit never locks the controls. Anyone can get in the seat and operate the machine the usual way.                                                                            |

- **Real footage slot under the sequence:** `TODO_CLIENT_FOOTAGE`. Omit the block until footage exists.

**Try the controls** (the end of this section)

- **H3:** Try the controls
- **Text:** Drag the joysticks, or use the W A S D and arrow keys. The actuators in the cab follow your hands. The stick pushes back when the bucket meets the ground.
- **Two operator options, as a short pair:**
  - **Laptop and joysticks.** Set up on any desk, in a site trailer or an office.
  - **Wearable control unit.** Strap it on and operate standing up, within sight of the machine.
- **Line above the button:** Now try it on your own excavator.
- **Button:** Book a demo → `/contact`

### 5. Fit

- **H2:** Works on the excavator you already own
- **Paragraph:** The kit moves the joysticks and pedals directly, so it does not depend on the machine's electronics. One kit fits a mixed fleet: any make, any model, any year.
- **Three points:**
  - **Mixed fleets.** Run machines from different manufacturers from the same operator station.
  - **Older machines.** A machine with no electronic controls works the same as a new one.
  - **Nothing permanent.** Take the kit off and the machine is back to stock.
- **"Check your excavator" form:** fields Make, Model, Year. Button: `Check my excavator`. It opens `/contact` with those three values filled in. Supporting line: We reply with what an install on your machine involves.

### 6. Uses

- **H2:** What contractors use remote operation for

| Card title                         | Text                                                                       | Links to                           |
| ---------------------------------- | -------------------------------------------------------------------------- | ---------------------------------- |
| Fill a seat without hiring         | An operator you already have runs a second machine from somewhere else.    | `/uses/fill-operator-seats`        |
| Run a second shift                 | Add hours on the machine without sending a second crew to site.            | `/uses/second-shift`               |
| Keep experienced operators working | An operator who can no longer climb into a cab can still run the machine.  | `/uses/keep-experienced-operators` |
| Work where a person can't go       | Demolition, unstable ground and contaminated soil, with nobody in the cab. | `/uses/hazardous-sites`            |

The four `/uses` slugs are proposals. Choose each page's primary keyword before writing it.

### 7. Safety and control

- **H2:** Keep people out of the swing radius
- **Paragraph:** Remote operation takes the operator out of the cab and away from the machine. One station can also run more than one excavator, on one site or several.
- **Four points:**
  - **Supervisor take-over.** A supervisor can take control of a machine at any time.
  - **Remote start and stop.** Turn a machine on or off from the operator station.
  - **Person and object detection.** A safety layer watches the area around the machine during remote operation. (`TODO_CLIENT_SAFETY_LAYER`: confirm the exact behaviour before publishing.)
  - **Several machines, one station.** Switch between excavators and sites without driving between jobs, and see how each operator is performing.
- **Optional stat line, only after the source is checked:** `TODO_CLIENT_STAT_STRUCK_BY` (struck-by share of construction deaths, CPWR or OSHA).

### 8. Start with one excavator

- **H2:** Start with one excavator
- **Steps:**
  1. **Book a demo.** We show you the kit and the operator station, and ask about your fleet.
  2. **We look at your machine.** We confirm fit and check the connection on your site. (`TODO_CLIENT_PILOT_STEPS`: confirm the real process.)
  3. **Install in an afternoon.** About two hours per machine.
  4. **Operate remotely.** Your operator runs the machine. Add more machines when you are ready.
- **H3:** What does it cost?
- **Text:** `TODO_CLIENT_PRICING`. Until the pricing model is decided, say: Pricing depends on how many machines you fit. Book a demo and we will quote for your fleet.
- **Button:** Book a demo → `/contact`

### 9. Questions

- **H2:** Questions contractors ask

| Question                                         | Answer                                                                                                                                                                                      |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Can excavators be remote controlled?             | Yes. Some manufacturers sell remote control for their own newer machines. RemoteOperative is a retrofit kit that adds remote operation to a hydraulic excavator of any make, model or year. |
| Will it work on my make and model?               | The kit moves the joysticks and pedals directly, so it does not depend on the brand or the machine's electronics. Send us the make, model and year and we will confirm.                     |
| How long does installation take?                 | About two hours per machine. The kit is removable and leaves the machine as it was.                                                                                                         |
| Can the machine still be operated by hand?       | Yes. The kit never blocks the controls. An operator can climb in and run the machine normally at any time.                                                                                  |
| Does the operator feel the machine?              | Yes. Force feedback returns the machine's resistance to the operator's joysticks, and engine sound is streamed to the operator station.                                                     |
| What does the operator need?                     | Either a laptop and a pair of joysticks on a desk, or the wearable control unit for operating within sight of the machine.                                                                  |
| How far away can the operator be?                | `TODO_CLIENT_RANGE` (connection requirements and any distance limit).                                                                                                                       |
| What happens if the connection drops?            | `TODO_CLIENT_CONNECTION_LOSS`                                                                                                                                                               |
| Does the kit affect the manufacturer's warranty? | `TODO_CLIENT_WARRANTY`                                                                                                                                                                      |
| How much does it cost?                           | `TODO_CLIENT_PRICING`                                                                                                                                                                       |

Publish a question only when its answer is real. Remove the row, and its FAQ structured data entry, while the answer is still a `TODO_CLIENT_*` value.

### 10. Closing action

- **H2:** Try it on one excavator
- **Text:** Book a demo and we will show you the kit, the operator station, and what an install on your machine involves.
- **Button:** Book a demo → `/contact`

## Animation: "Empty seat"

The central image is an ordinary, older excavator digging with nobody in the cab, the joysticks moving on their own. Three parts, all drawn with the illustration set documented on `/brand`.

1. **Hero loop.** The excavator digs with an empty cab and the joysticks move by themselves. The view widens to an operator station, where the operator's joysticks make the same movements. The H1, paragraph and button are plain text beside it, visible from the first frame.
2. **Scroll sequence (section 4).** The cab cutaway stays fixed while the four steps scroll past: stock cab, kit clamps on with an install clock, a signal travels from the operator's joystick to the actuator and a feedback pulse travels back, then someone climbs in and runs it by hand.
3. **Try the controls.** Two on-screen joysticks the visitor drags or drives with the keyboard. The actuators push the machine's joysticks, and the boom, arm and bucket respond with correct geometry. When the bucket meets the ground the stick pushes back, and phones that support vibration vibrate.

**Keeping it present-day:** a worn, generic machine, a site trailer, a laptop. No holograms, robots, or invented readouts.

### Rules that protect search and speed

- Every heading and paragraph is server-rendered HTML beside the animation, never inside it.
- The sequence is a fixed visual next to normally scrolling text, about three screens long. No scroll hijacking.
- Without JavaScript, or with reduced motion on, each step shows a composed static frame with its full text.
- The largest first-paint element is the H1 text. The animation reserves its space, loads after it, and pauses off screen.
- `framer-motion` is the only animation dependency. No 3D engine.
- On a phone the visual sits on top, the text below, with touch joysticks.

## Build order

1. Full page with final copy and static frames. It must be complete for search on its own.
2. Hero loop. Stop for approval.
3. Scroll sequence.
4. Interactive controls.
5. `pnpm check`, `pnpm build`, and `pnpm launch:audit --url http://localhost:3000 --mode template`.

Also needed at step 1: `siteConfig` name, description and navigation, the header button label, `public/llms.txt`, the logo in `public/brand`, and the four `/uses` pages replacing the template examples.

## Still needed from the client

1. Real photos or video of the kit, the cab install, and both operator options.
2. Contact details: email, phone, booking link, social profiles. Omit any that do not exist.
3. Pricing model.
4. Connection requirements, range, and what happens when the connection drops.
5. Warranty position.
6. Exact behaviour of the person and object detection layer.
7. The real pilot process.
8. Primary sources for the two industry statistics.

## Site at launch

`raw/site-ia.md` (added by the owner on 2 December 2026) is the page list to build from: home, use-case pages named after search terms, feature pages, comparison pages and a blog, with "Book a demo" as the action. Reconcile two points with the owner before building those pages:

- It replaces the four `/uses` slugs proposed in section 6 with keyword-named pages such as "excavator teleoperation system".
- It lists autonomy terms, drive-by-wire and "Workflow autonomy" as page topics. This plan keeps autonomy off the home page. Decide whether that still holds for the home page once those pages exist.

Earlier proposal, kept for reference:

Home, `/contact`, four `/uses` pages, two blog posts ("Can excavators be remote controlled?" and "Do remote controlled excavators have force feedback?"), privacy and terms. Pricing, brand and model pages, and comparison pages come later.
