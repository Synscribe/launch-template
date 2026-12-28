import type { CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import "./tokens.css";
import "./bench.css";
import CardSwapClone, { type SwapCard } from "../../bencho-clones/components/CardSwapClone";
import ChecklistClone from "../../bencho-clones/components/ChecklistClone";
import TodoTowerClone from "../../bencho-clones/components/TodoTowerClone";
import AssigneesClone from "../../bencho-clones/components/AssigneesClone";
import ActionNodeClone from "../../bencho-clones/components/ActionNodeClone";
import CreateMenuClone from "../../bencho-clones/components/CreateMenuClone";
import SearchClone from "../../bencho-clones/components/SearchClone";
import MagnifyingDockClone from "../../bencho-clones/components/MagnifyingDockClone";
import LiquidToggleClone from "../../bencho-clones/components/LiquidToggleClone";
import CarouselClone from "../../bencho-clones/components/CarouselClone";
import MagneticSelectClone from "../../bencho-clones/components/MagneticSelectClone";
import OneTimeCodeClone from "../../bencho-clones/components/OneTimeCodeClone";
import LikeClone from "../../bencho-clones/components/LikeClone";
import EmojiReactionsClone from "../../bencho-clones/components/EmojiReactionsClone";
import VoiceNoteClone from "../../bencho-clones/components/VoiceNoteClone";
import SignatureClone from "../../bencho-clones/components/SignatureClone";
import TiltCardClone from "../../bencho-clones/components/TiltCardClone";
import ImageCompareClone from "../../bencho-clones/components/ImageCompareClone";
import StackedBarsClone from "../../bencho-clones/components/StackedBarsClone";
import GlassBubbleClone from "../../bencho-clones/components/GlassBubbleClone";
import LabelInputClone from "../../bencho-clones/components/LabelInputClone";
import NowPlayingClone from "../../bencho-clones/components/NowPlayingClone";

// The REAL skill example components (verifying what's on disk, not a copy).
// Vite needs literal paths; these point up to the skill's examples dir.
import ToastStackC from "../../../.agents/skills/micro-ui/references/examples/ToastStack";
import OdometerC from "../../../.agents/skills/micro-ui/references/examples/Odometer";
import GaugeC from "../../../.agents/skills/micro-ui/references/examples/Gauge";
import SlideConfirmC from "../../../.agents/skills/micro-ui/references/examples/SlideConfirm";
import CompareWipeC from "../../../.agents/skills/micro-ui/references/examples/CompareWipe";
import CardSwapC from "../../../.agents/skills/micro-ui/references/examples/CardSwap";

const VISUALS: Array<{ label: string; Component: () => JSX.Element }> = [
  { label: "Stacking toasts — ToastStack", Component: ToastStackC },
  { label: "Odometer roll — Odometer", Component: OdometerC },
  { label: "Sweeping gauge — Gauge", Component: GaugeC },
  { label: "Auto-confirm slide — SlideConfirm", Component: SlideConfirmC },
  { label: "Before/after wipe — CompareWipe", Component: CompareWipeC },
  { label: "Cycling card stack — CardSwap", Component: CardSwapC },
];

// A different brand, expressed only as token overrides + its own content —
// no change to CardSwapClone. This is the "agentic" swap an agent does per brief.
const BRAND_THEME: CSSProperties = {
  "--cs-radius": "9px",
  "--cs-matte": "#0b0b0c",
  "--cs-label-bg": "#0b0b0c",
  "--cs-label-fg": "#ffffff",
  "--cs-font": 'Georgia, "Times New Roman", serif',
  "--cs-shadow": "0 22px 42px -22px rgba(0,0,0,.55)",
} as CSSProperties;

const CK_BRAND: CSSProperties = {
  "--ck-surface": "#14151a",
  "--ck-ink": "#eef0f3",
  "--ck-muted": "#7b818a",
  "--ck-line": "#363842",
  "--ck-accent": "#8b5cf6",
  "--ck-radius": "12px",
  "--ck-font": 'Georgia, "Times New Roman", serif',
} as CSSProperties;

const BRAND_CARDS: SwapCard[] = [
  { label: "Spring", media: "linear-gradient(168deg,#1f3d2b 0%,#5a8f6b 58%,#cfe3d2 100%)" },
  { label: "Summer", media: "linear-gradient(168deg,#7a3b12 0%,#d08a3a 55%,#f3dca6 100%)" },
  { label: "Autumn", media: "linear-gradient(168deg,#5b1f12 0%,#a8492a 55%,#e7b48a 100%)" },
  { label: "Winter", media: "linear-gradient(168deg,#1f2a3d 0%,#43607f 55%,#c3d4e3 100%)" },
];

function Bench() {
  return (
    <>
      <div className="bench-head">
        <h1>Bencho Bench</h1>
        <p>
          Six Bencho mechanics rebuilt as non-operable micro-ui loops on the real _kit. Each loops
          on its own; set prefers-reduced-motion to see the resolved states.
        </p>
      </div>
      <div className="bench-grid">
        {VISUALS.map(({ label, Component }) => (
          <div className="bench-card" key={label}>
            <span className="label">{label}</span>
            <div className="bench-slot">
              <Component />
            </div>
          </div>
        ))}
      </div>

      <div className="bench-head" style={{ marginTop: 28 }}>
        <h1>Faithful clone · token-driven</h1>
        <p>
          Bencho's Card swap, cloned from the live demo — every surface value is a token. Same
          component twice: the right one only overrides tokens + content, which is the reskin an
          agent does from a project's brand guide.
        </p>
      </div>
      <div className="bench-grid">
        <div className="bench-card">
          <span className="label">Card swap — Bencho default</span>
          <div className="bench-slot">
            <CardSwapClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Card swap — reskinned (brand tokens)</span>
          <div className="bench-slot">
            <div style={BRAND_THEME}>
              <CardSwapClone cards={BRAND_CARDS} fanX={26} fanY={-18} tiltY={-12} />
            </div>
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Checklist — Bencho default (click a row)</span>
          <div className="bench-slot">
            <ChecklistClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Checklist — reskinned (brand tokens)</span>
          <div className="bench-slot">
            <div style={CK_BRAND}>
              <ChecklistClone />
            </div>
          </div>
        </div>
      </div>

      <div className="bench-head" style={{ marginTop: 28 }}>
        <h1>Bencho UI blocks · faithful clones</h1>
        <p>
          Cloned from the live demos — each interactive and fully token-driven (so any brand
          reskins by overriding tokens). Click them to try.
        </p>
      </div>
      <div className="bench-grid">
        <div className="bench-card">
          <span className="label">Todo tower</span>
          <div className="bench-slot">
            <TodoTowerClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Assignees</span>
          <div className="bench-slot">
            <AssigneesClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Action node</span>
          <div className="bench-slot">
            <ActionNodeClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Create menu</span>
          <div className="bench-slot">
            <CreateMenuClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Search</span>
          <div className="bench-slot">
            <SearchClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Magnifying dock (hover it)</span>
          <div className="bench-slot">
            <MagnifyingDockClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Liquid toggle (click it)</span>
          <div className="bench-slot">
            <LiquidToggleClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Magnetic select (hover / click)</span>
          <div className="bench-slot">
            <MagneticSelectClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Carousel (drag / tap)</span>
          <div className="bench-slot">
            <CarouselClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">One-time code (type / paste)</span>
          <div className="bench-slot">
            <OneTimeCodeClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Like (click it)</span>
          <div className="bench-slot">
            <LikeClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Emoji reactions (press +)</span>
          <div className="bench-slot">
            <EmojiReactionsClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Voice note (hold to record)</span>
          <div className="bench-slot">
            <VoiceNoteClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Signature pad (draw)</span>
          <div className="bench-slot">
            <SignatureClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Tilt card (hover)</span>
          <div className="bench-slot">
            <TiltCardClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Image compare (drag the seam)</span>
          <div className="bench-slot">
            <ImageCompareClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Stacked bars (hover / toggle)</span>
          <div className="bench-slot">
            <StackedBarsClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Glass bubble (drag it)</span>
          <div className="bench-slot">
            <GlassBubbleClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Label input (focus it)</span>
          <div className="bench-slot">
            <LabelInputClone />
          </div>
        </div>
        <div className="bench-card">
          <span className="label">Now playing (play / scrub)</span>
          <div className="bench-slot">
            <NowPlayingClone />
          </div>
        </div>
      </div>
    </>
  );
}

// No StrictMode: its dev double-invoke double-fires the loop timers and makes
// the cadence read as jittery. These loops are deterministic without it.
createRoot(document.getElementById("root")!).render(<Bench />);
