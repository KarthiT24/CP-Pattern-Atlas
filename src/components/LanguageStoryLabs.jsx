import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  Unlock,
  Zap,
  Rocket,
  KeyRound,
  Eye,
  Wrench,
  AlertTriangle,
  RotateCcw,
  ArrowUpDown,
  Sparkles,
  Play,
} from 'lucide-react';
import { IsoCubeSVG, StageCanvas, FlowBeam } from './AlgoLabVisualPrimitives';

/* ============================================================================
   12 VISUAL-FIRST ALGO-LAB ANIMATED STORY LABS
   Every episode uses animated 2.5D isometric SVG cubes, laser/flow beams, and
   tactile state transitions so concepts click visually—not from walls of text.
   ============================================================================ */
export default function LanguageStoryLab({ labId }) {
  switch (labId) {
    case 'rust-syntax':
      return <RustThrusterLab />;
    case 'rust-ownership':
      return <RustOwnershipLab />;
    case 'rust-option':
      return <RustOptionRadarLab />;
    case 'rust-collections':
      return <RustCollectionsRaceLab />;
    case 'java-syntax':
      return <JavaBillboardLab />;
    case 'java-oop':
      return <JavaOopFactoryLab />;
    case 'java-generics':
      return <JavaCargoCraneLab />;
    case 'java-collections':
      return <JavaCollectionsRaceLab />;
    case 'python-syntax':
      return <PythonConveyorTrapLab />;
    case 'python-paradigm':
      return <PythonLruCacheLab />;
    case 'python-types':
      return <PythonVaultHashLab />;
    case 'python-collections':
      return <PythonDequeCounterLab />;
    case 'cpp-syntax':
      return <CppSyntaxOverflowLab />;
    case 'cpp-memory':
      return <CppReferencePassLab />;
    case 'cpp-templates':
      return <CppOptionalCacheLab />;
    case 'cpp-stl':
      return <CppStlHeapLab />;
    default:
      return null;
  }
}

/* ============================================================================
   RUST 1.1 — ANIMATED SVG MARS LANDER & COMPILER SHIELD (let vs let mut & match)
   ============================================================================ */
function RustThrusterLab() {
  const [rustLock, setRustLock] = useState(true);
  const [maxThrust, setMaxThrust] = useState(500);
  const [fuel, setFuel] = useState(80);
  const [laserFire, setLaserFire] = useState(0); // increments to replay laser animation
  const [phase, setPhase] = useState('Landing');

  const overheated = maxThrust > 500;

  const fireGlitch = () => {
    setLaserFire((c) => c + 1);
    if (!rustLock) {
      setMaxThrust(9999);
    }
  };

  const phases = {
    Launch: { y: 40, flame: 28, cmd: 'boost(100%)' },
    Orbit: { y: 58, flame: 8, cmd: 'align_solar()' },
    Landing: { y: 78, flame: 18, cmd: 'retro_burn()' },
    Abort: { y: 26, flame: 36, cmd: 'eject_pod()' },
  };

  return (
    <div className="space-y-3.5">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-1 rounded-xl ux-inset">
          <button
            onClick={() => {
              setRustLock(true);
              setMaxThrust(500);
              setLaserFire(0);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition ${
              rustLock ? 'ux-btn-primary' : 'ux-text-muted'
            }`}
          >
            <Lock className="w-3.5 h-3.5" /> <span><code className="ux-inline-code">let</code> Locked</span>
          </button>
          <button
            onClick={() => {
              setRustLock(false);
              setMaxThrust(500);
              setLaserFire(0);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition ${
              !rustLock ? 'ux-callout-danger font-bold' : 'ux-text-muted'
            }`}
          >
            <Unlock className="w-3.5 h-3.5" /> Unlocked (<code className="ux-inline-code">let mut</code>)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={fireGlitch}
            className="px-3 py-1.5 rounded-lg ux-callout-danger text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90"
          >
            <Zap className="w-3.5 h-3.5" /> Fire Glitch (<code className="ux-inline-code">max = 9999</code>)
          </button>
          <button
            onClick={() => setFuel((f) => (f <= 20 ? 90 : f - 20))}
            className="px-3 py-1.5 rounded-lg ux-inset-interactive text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Rocket className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} /> Burn <code className="ux-inline-code">mut fuel</code>
          </button>
        </div>
      </div>

      {/* Animated SVG Isometric Stage */}
      <StageCanvas
        badge="Mars Lander Flight Bus"
        telemetry={
          overheated
            ? '🔥 OVERHEAT: max_thrust = 9999!'
            : laserFire > 0 && rustLock
            ? '🛡 rustc SHIELD BLOCKED MUTATION!'
            : `fuel = ${fuel}% · phase = ${phase}`
        }
      >
        <svg viewBox="0 0 560 190" className="w-full h-auto select-none">
          {/* Glitch Emitter on Left */}
          <g transform="translate(24, 62)">
            <rect
              x="0"
              y="0"
              width="86"
              height="44"
              rx="10"
              fill="var(--danger-bg)"
              stroke="var(--danger-badge)"
              strokeWidth="1.5"
            />
            <text
              x="43"
              y="19"
              textAnchor="middle"
              fill="var(--danger-badge)"
              fontSize="9.5"
              fontWeight="800"
              fontFamily="JetBrains Mono, monospace"
            >
              STRAY BUG
            </text>
            <text
              x="43"
              y="33"
              textAnchor="middle"
              fill="var(--danger-text)"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              max = 9999
            </text>
          </g>

          {/* Animated Glitch Laser Bolt */}
          {laserFire > 0 && (
            <motion.g key={laserFire}>
              {rustLock ? (
                <>
                  <motion.line
                    x1="112"
                    y1="84"
                    x2="188"
                    y2="84"
                    stroke="var(--danger-badge)"
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.25 }}
                  />
                  {/* Ricochet upward off shield! */}
                  <motion.line
                    x1="188"
                    y1="84"
                    x2="150"
                    y2="20"
                    stroke="var(--danger-badge)"
                    strokeWidth="2.5"
                    strokeDasharray="4 4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0.4] }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  />
                </>
              ) : (
                <FlowBeam d="M 112 84 L 210 84" color="var(--danger-badge)" width={3.2} />
              )}
            </motion.g>
          )}

          {/* Rust Compiler Hex Shield around `let max_thrust` */}
          {rustLock && (
            <motion.path
              d="M 192 46 Q 178 84 192 122"
              fill="none"
              stroke="var(--positive-badge)"
              strokeWidth="3.5"
              strokeLinecap="round"
              className={laserFire > 0 ? 'ux-pulse-ring' : ''}
            />
          )}

          {/* Isometric Cube 1: let max_thrust */}
          <IsoCubeSVG
            cx={240}
            cy={76}
            w={34}
            h={18}
            depth={24}
            state={overheated ? 'danger' : rustLock ? 'positive' : 'warn'}
            label={String(maxThrust)}
            sublabel={rustLock ? 'let max_thrust' : 'let mut max_thrust'}
          />

          {/* Isometric Cube 2: let mut fuel */}
          <IsoCubeSVG
            cx={348}
            cy={76}
            w={34}
            h={18}
            depth={Math.max(8, Math.round((fuel / 100) * 28))}
            state="active"
            label={`${fuel}%`}
            sublabel="let mut fuel"
          />

          {/* Right: Animated Mars Lander driven by `match phase` */}
          <motion.g
            animate={{
              y: phases[phase].y - 52,
              x: overheated ? [0, -4, 4, -3, 3, 0] : 0,
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          >
            {/* Thruster Exhaust Flame */}
            <motion.polygon
              animate={{
                scaleY: overheated ? [1.3, 1.9, 1.4] : [0.85, 1.15, 0.9],
              }}
              transition={{ repeat: Infinity, duration: 0.35 }}
              points={`476,100 494,100 485,${100 + (overheated ? 42 : phases[phase].flame)}`}
              fill={overheated ? 'var(--danger-badge)' : '#F59E0B'}
              style={{ transformOrigin: '485px 100px' }}
            />
            {/* Lander Hull */}
            <polygon
              points="485,48 506,74 500,100 470,100 464,74"
              fill="var(--bg-card)"
              stroke={overheated ? 'var(--danger-badge)' : 'var(--accent-primary)'}
              strokeWidth="2"
            />
            <circle cx="485" cy="74" r="6" fill="var(--accent-primary)" />
            {/* Landing legs */}
            <line x1="470" y1="98" x2="458" y2="112" stroke="var(--text-muted)" strokeWidth="2" />
            <line x1="500" y1="98" x2="512" y2="112" stroke="var(--text-muted)" strokeWidth="2" />
          </motion.g>

          {/* Martian Ground Line */}
          <line x1="425" y1="162" x2="545" y2="162" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="5 4" />
        </svg>

        {/* Compact Exhaustive Match Phase Buttons */}
        <div className="mt-2 pt-2.5 border-t flex flex-wrap items-center justify-between gap-2" style={{ borderColor: 'var(--border-card)' }}>
          <div className="flex flex-wrap items-center gap-1">
            {Object.keys(phases).map((ph) => (
              <button
                key={ph}
                onClick={() => setPhase(ph)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition ${
                  phase === ph ? 'ux-btn-primary' : 'ux-card'
                }`}
              >
                {ph}
              </button>
            ))}
          </div>
          <span className="px-2.5 py-1 rounded-md ux-code-block font-mono text-[11px] border-0">
            match phase {'{'} {phase} =&gt; {phases[phase].cmd} {'}'}
          </span>
        </div>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   RUST 1.2 — ANIMATED KEYCARD & BORROW CHECKER SVG BLUEPRINT
   ============================================================================ */
function RustOwnershipLab() {
  const [mode, setMode] = useState('owner'); // 'owner' | 'move' | 'read' | 'mut' | 'conflict'

  const meta = {
    owner: { code: 'let tank = vec![100]; // main() holds the Heap keycard', keyX: 98 },
    move: { code: 'let crew2 = tank; // Keycard MOVED -> main() handle invalidated!', keyX: 462 },
    read: { code: 'scan(&tank); hud(&tank); // Multiple read-only beams OK!', keyX: 98 },
    mut: { code: 'refill(&mut tank); // Exclusive write conduit -> 120% O2', keyX: 98 },
    conflict: { code: 'let r = &tank; let w = &mut tank; // 🛡 COMPILE ERROR!', keyX: 98 },
  }[mode];

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'owner', label: '1. Own', icon: KeyRound },
          { id: 'move', label: '2. Move →', icon: Rocket },
          { id: 'read', label: '3. Borrow &T', icon: Eye },
          { id: 'mut', label: '4. Borrow &mut', icon: Wrench },
          { id: 'conflict', label: '5. Race Conflict!', icon: AlertTriangle },
        ].map((b) => {
          const Icon = b.icon;
          const active = mode === b.id;
          return (
            <button
              key={b.id}
              onClick={() => setMode(b.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition ${
                active
                  ? b.id === 'conflict'
                    ? 'ux-callout-danger ring-1'
                    : 'ux-btn-primary'
                  : 'ux-inset-interactive'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{b.label}</span>
            </button>
          );
        })}
      </div>

      <StageCanvas
        badge="Rust Memory Ownership Stage (Zero GC)"
        telemetry={
          mode === 'conflict'
            ? '🛡 BORROW CHECKER BLOCKED DATA RACE'
            : mode === 'move'
            ? '🔑 OWNERSHIP MOVED TO crew2'
            : mode === 'read'
            ? '👁 2× SHARED READ BORROWS'
            : mode === 'mut'
            ? '🔧 1× EXCLUSIVE WRITE BORROW'
            : '🔑 OWNED BY main()'
        }
      >
        <svg viewBox="0 0 560 185" className="w-full h-auto select-none">
          {/* Left Stack Frame: main() */}
          <rect
            x="24"
            y="48"
            width="126"
            height="86"
            rx="14"
            fill="var(--bg-card)"
            stroke={mode === 'move' ? 'var(--border-card)' : 'var(--accent-primary)'}
            strokeWidth={mode === 'move' ? 1.2 : 2}
            strokeDasharray={mode === 'move' ? '5 4' : undefined}
            opacity={mode === 'move' ? 0.5 : 1}
          />
          <text x="87" y="72" textAnchor="middle" fill="var(--text-main)" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            fn main()
          </text>
          <text
            x="87"
            y="92"
            textAnchor="middle"
            fill={mode === 'move' ? 'var(--danger-badge)' : 'var(--text-muted)'}
            fontSize="9.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            {mode === 'move' ? 'tank: MOVED ✗' : 'tank: Owner'}
          </text>

          {/* Right Stack Frame: crew2 / helper() */}
          <rect
            x="410"
            y="48"
            width="126"
            height="86"
            rx="14"
            fill="var(--bg-card)"
            stroke={mode === 'owner' ? 'var(--border-card)' : mode === 'conflict' ? 'var(--danger-badge)' : 'var(--positive-badge)'}
            strokeWidth={mode === 'owner' ? 1.2 : 2}
            opacity={mode === 'owner' ? 0.5 : 1}
          />
          <text x="473" y="72" textAnchor="middle" fill="var(--text-main)" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            {mode === 'move' ? 'crew2' : 'helper()'}
          </text>
          <text x="473" y="92" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            {mode === 'move'
              ? 'New Owner ✓'
              : mode === 'read'
              ? '&tank (Read)'
              : mode === 'mut'
              ? '&mut tank'
              : mode === 'conflict'
              ? '&mut + &tank 💥'
              : 'Idle'}
          </text>

          {/* Animated Beams Connecting Frames to Center Heap Isometric Cube */}
          {mode !== 'move' && (
            <FlowBeam
              d="M 150 90 L 242 90"
              color={mode === 'conflict' ? 'var(--danger-badge)' : 'var(--accent-primary)'}
              active={mode === 'owner' || mode === 'conflict'}
            />
          )}

          {mode === 'move' && (
            <FlowBeam d="M 410 90 L 318 90" color="var(--positive-badge)" width={2.8} />
          )}

          {mode === 'read' && (
            <>
              <FlowBeam d="M 410 74 Q 365 52 318 82" color="var(--positive-badge)" width={2.2} />
              <FlowBeam d="M 410 108 Q 365 130 318 98" color="var(--positive-badge)" width={2.2} />
            </>
          )}

          {mode === 'mut' && (
            <FlowBeam d="M 410 90 L 318 90" color="#F59E0B" width={3.6} />
          )}

          {mode === 'conflict' && (
            <>
              <FlowBeam d="M 410 90 L 352 90" color="var(--danger-badge)" width={3.2} />
              {/* Slammed-down Borrow Checker Red Wall */}
              <motion.rect
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                x="344"
                y="40"
                width="10"
                height="100"
                rx="4"
                fill="var(--danger-badge)"
              />
            </>
          )}

          {/* Center Isometric Heap Oxygen Cube */}
          <IsoCubeSVG
            cx={280}
            cy={80}
            w={38}
            h={20}
            depth={28}
            state={
              mode === 'conflict'
                ? 'danger'
                : mode === 'mut'
                ? 'warn'
                : mode === 'read' || mode === 'move'
                ? 'positive'
                : 'active'
            }
            label={mode === 'mut' ? 'O₂ 120%' : 'O₂ 100%'}
            sublabel="Heap 0x7F01"
          />

          {/* Flying Golden Keycard Token */}
          <motion.g
            animate={{ x: meta.keyX }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          >
            <rect
              x="-24"
              y="108"
              width="48"
              height="20"
              rx="6"
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="1.2"
            />
            <text
              x="0"
              y="121"
              textAnchor="middle"
              fill="#141210"
              fontSize="9"
              fontWeight="800"
              fontFamily="JetBrains Mono, monospace"
            >
              🔑 KEY
            </text>
          </motion.g>
        </svg>

        <pre className="mt-2 ux-code-block p-2.5 rounded-lg font-mono text-[11px] overflow-x-auto border-0">
          {meta.code}
        </pre>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   RUST 1.3 — ANIMATED SVG RADAR SWEEP & OPTION<T> SEALED CAPSULE
   ============================================================================ */
function RustOptionRadarLab() {
  const [storm, setStorm] = useState(true);
  const [safeMode, setSafeMode] = useState(true);
  const crashed = storm && !safeMode;

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-1 rounded-xl ux-inset">
          <button
            onClick={() => setStorm(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              !storm ? 'ux-btn-primary' : 'ux-text-muted'
            }`}
          >
            ☀ Clear (<code className="ux-inline-code">Some(420)</code>)
          </button>
          <button
            onClick={() => setStorm(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              storm ? 'ux-callout-warn font-bold' : 'ux-text-muted'
            }`}
          >
            🌪 Dust Storm (<code className="ux-inline-code">None</code>)
          </button>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl ux-inset">
          <button
            onClick={() => setSafeMode(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              safeMode ? 'ux-callout-positive font-bold' : 'ux-text-muted'
            }`}
          >
            Rust <code className="ux-inline-code">Option&lt;i32&gt;</code>
          </button>
          <button
            onClick={() => setSafeMode(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              !safeMode ? 'ux-callout-danger font-bold' : 'ux-text-muted'
            }`}
          >
            Raw <code className="ux-inline-code">null</code>
          </button>
        </div>
      </div>

      <StageCanvas
        badge="Mars Altitude Sensor Pipeline"
        telemetry={
          crashed
            ? '💥 NullPointerException CRASH!'
            : storm
            ? '✅ None -> Safe Hover Track'
            : '✅ Some(420m) -> Landing Burn'
        }
      >
        <svg viewBox="0 0 560 165" className="w-full h-auto select-none">
          {/* Left: Radar Dish */}
          <circle cx="64" cy="82" r="34" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <circle cx="64" cy="82" r="20" fill="none" stroke="var(--accent-primary)" strokeWidth="1.2" opacity="0.4" className="ux-pulse-ring" />
          <text x="64" y="85" textAnchor="middle" fill="var(--text-main)" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            {storm ? 'STORM' : '420m'}
          </text>

          {/* Beam into Capsule */}
          <FlowBeam
            d="M 98 82 L 194 82"
            color={storm ? '#D97706' : 'var(--positive-badge)'}
          />

          {/* Center: Sealed Glass Option<i32> Capsule */}
          <rect
            x="194"
            y="40"
            width="132"
            height="84"
            rx="16"
            fill={safeMode ? 'var(--info-bg)' : 'var(--danger-bg)'}
            stroke={safeMode ? 'var(--accent-primary)' : 'var(--danger-badge)'}
            strokeWidth="2"
            strokeDasharray={safeMode ? undefined : '5 4'}
          />
          <text
            x="260"
            y="56"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9"
            fontWeight="800"
            fontFamily="JetBrains Mono, monospace"
          >
            {safeMode ? 'Option<i32> Capsule' : 'Unchecked Pointer'}
          </text>
          <IsoCubeSVG
            cx={260}
            cy={80}
            w={28}
            h={14}
            depth={16}
            state={crashed ? 'danger' : storm ? 'ghost' : 'positive'}
            label={storm ? (safeMode ? 'None' : 'null') : '420'}
          />

          {/* Switch Rails to Outcomes */}
          {/* Top track: Some(420) -> Landing Burn */}
          <FlowBeam
            d="M 326 70 Q 375 44 416 44"
            color="var(--positive-badge)"
            active={!storm}
          />
          <rect
            x="418"
            y="24"
            width="120"
            height="40"
            rx="10"
            fill={!storm ? 'var(--positive-bg)' : 'var(--bg-card)'}
            stroke={!storm ? 'var(--positive-badge)' : 'var(--border-card)'}
            strokeWidth="1.6"
            opacity={!storm ? 1 : 0.45}
          />
          <text x="478" y="48" textAnchor="middle" fill="var(--text-main)" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Fire Burn(420)
          </text>

          {/* Bottom track: None -> Safe Hover (or Crash!) */}
          <FlowBeam
            d="M 326 96 Q 375 122 416 122"
            color={crashed ? 'var(--danger-badge)' : 'var(--positive-badge)'}
            active={storm}
          />
          <motion.g
            animate={crashed ? { x: [0, -4, 4, -3, 3, 0] } : {}}
            transition={{ duration: 0.35 }}
          >
            <rect
              x="418"
              y="102"
              width="120"
              height="40"
              rx="10"
              fill={
                crashed
                  ? 'var(--danger-bg)'
                  : storm
                  ? 'var(--positive-bg)'
                  : 'var(--bg-card)'
              }
              stroke={
                crashed
                  ? 'var(--danger-badge)'
                  : storm
                  ? 'var(--positive-badge)'
                  : 'var(--border-card)'
              }
              strokeWidth="1.6"
              opacity={storm ? 1 : 0.45}
            />
            <text
              x="478"
              y="126"
              textAnchor="middle"
              fill={crashed ? 'var(--danger-badge)' : 'var(--text-main)'}
              fontSize="10"
              fontWeight="800"
              fontFamily="JetBrains Mono, monospace"
            >
              {crashed ? '💥 NULL CRASH' : '🛡 Safe Hover'}
            </text>
          </motion.g>
        </svg>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   RUST 1.4 — ISOMETRIC HEAP PYRAMID (Reverse Flip) & BufWriter PIPE RACE
   ============================================================================ */
function RustCollectionsRaceLab() {
  const [useReverse, setUseReverse] = useState(true);
  const [raced, setRaced] = useState(false);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      <StageCanvas
        badge="BinaryHeap Isometric Pyramid"
        telemetry={useReverse ? 'MIN-Heap (Reverse)' : 'MAX-Heap (Default)'}
      >
        <div className="flex justify-center mb-2">
          <button
            onClick={() => setUseReverse((v) => !v)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
              useReverse ? 'ux-callout-positive' : 'ux-callout-danger'
            }`}
          >
            Flip: {useReverse ? 'Reverse(prio) ✓' : 'No Reverse ✗'}
          </button>
        </div>

        <svg viewBox="0 0 280 155" className="w-full h-auto select-none">
          <line x1="140" y1="54" x2="78" y2="108" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="140" y1="54" x2="202" y2="108" stroke="var(--border-strong)" strokeWidth="2" />

          {/* Apex Cube (pops first!) */}
          <IsoCubeSVG
            cx={140}
            cy={42}
            w={28}
            h={14}
            depth={16}
            state={useReverse ? 'positive' : 'danger'}
            label={useReverse ? 'P1' : 'P9'}
            sublabel="pq.pop() 1st"
          />
          <IsoCubeSVG
            cx={78}
            cy={106}
            w={24}
            h={12}
            depth={14}
            state="idle"
            label="P4"
            sublabel="Fuel"
          />
          <IsoCubeSVG
            cx={202}
            cy={106}
            w={24}
            h={12}
            depth={14}
            state="idle"
            label={useReverse ? 'P9' : 'P1'}
            sublabel={useReverse ? 'Lamp' : 'Fire!'}
          />
        </svg>
      </StageCanvas>

      <StageCanvas badge="100k Telemetry Flush Race" telemetry={raced ? '100× Speedup' : 'Click Race'}>
        <div className="space-y-4 py-2">
          <button
            onClick={() => setRaced((r) => !r)}
            className="w-full py-2 rounded-lg ux-btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" /> {raced ? 'Reset Race' : 'Launch 100k Packet Race'}
          </button>

          <div className="space-y-3 font-mono text-xs">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>println!() × 100k</span>
                <span style={{ color: 'var(--danger-badge)' }}>{raced ? '1,420 ms · TLE' : '100k syscalls'}</span>
              </div>
              <div className="h-3 rounded-full ux-card overflow-hidden">
                <motion.div
                  animate={{ width: raced ? '95%' : '10%' }}
                  transition={{ duration: 0.9 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: 'var(--danger-badge)' }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between">
                <span>BufWriter (1 flush)</span>
                <span style={{ color: 'var(--positive-badge)' }}>{raced ? '14 ms · AC ⚡' : 'Batched RAM'}</span>
              </div>
              <div className="h-3 rounded-full ux-card overflow-hidden">
                <motion.div
                  animate={{ width: raced ? '16%' : '10%' }}
                  transition={{ duration: 0.25 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: 'var(--positive-badge)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   JAVA 1.1 — ANIMATED JVM HEAP CONVEYOR (String += Trash vs StringBuilder)
   ============================================================================ */
function JavaBillboardLab() {
  const words = ['HI', 'SMART', 'CITY', 'JAVA', 'FAST'];
  const [builderMode, setBuilderMode] = useState(false);
  const [count, setCount] = useState(3);

  const copies = builderMode ? 1 : (count * (count + 1)) / 2;

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-1 rounded-xl ux-inset">
          <button
            onClick={() => setBuilderMode(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              !builderMode ? 'ux-callout-danger font-bold' : 'ux-text-muted'
            }`}
          >
            String += (O(N²))
          </button>
          <button
            onClick={() => setBuilderMode(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              builderMode ? 'ux-callout-positive font-bold' : 'ux-text-muted'
            }`}
          >
            StringBuilder (O(N))
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCount((c) => Math.min(words.length, c + 1))}
            disabled={count >= words.length}
            className="px-3 py-1.5 rounded-lg ux-btn-primary text-xs font-bold disabled:opacity-40"
          >
            + Append ({count}/5)
          </button>
          <button
            onClick={() => setCount(1)}
            className="p-1.5 rounded-lg ux-inset-interactive"
            title="Reset"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <StageCanvas
        badge="JVM Heap Allocation Visualizer"
        telemetry={builderMode ? '1 Buffer · 0 Garbage' : `${count} Objects · ${copies} Copies`}
      >
        <svg viewBox="0 0 560 155" className="w-full h-auto select-none">
          {builderMode ? (
            /* Single Expanding Mutable Buffer */
            <g>
              <motion.rect
                animate={{ width: 64 + count * 78 }}
                x="44"
                y="34"
                height="86"
                rx="14"
                fill="var(--positive-bg)"
                stroke="var(--positive-badge)"
                strokeWidth="2"
              />
              {words.slice(0, count).map((w, i) => (
                <IsoCubeSVG
                  key={w}
                  cx={92 + i * 76}
                  cy={74}
                  w={28}
                  h={14}
                  depth={15}
                  state="positive"
                  label={w}
                  sublabel={`[${i}]`}
                />
              ))}
            </g>
          ) : (
            /* Immutable String += Spawning Discarded Heap Cubes */
            <g>
              {words.slice(0, count).map((w, i) => {
                const isLatest = i === count - 1;
                return (
                  <g key={w}>
                    {i > 0 && (
                      <FlowBeam
                        d={`M ${72 + (i - 1) * 96} 76 L ${42 + i * 96} 76`}
                        color="var(--danger-badge)"
                        active={isLatest}
                      />
                    )}
                    <IsoCubeSVG
                      cx={76 + i * 96}
                      cy={74}
                      w={30}
                      h={15}
                      depth={16}
                      state={isLatest ? 'warn' : 'ghost'}
                      label={w}
                      sublabel={isLatest ? 'Active' : 'GC Trash'}
                    />
                  </g>
                );
              })}
            </g>
          )}
        </svg>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   JAVA 1.2 — ANIMATED OOP ENCAPSULATION VAULT & POLYMORPHISM TRACK
   ============================================================================ */
function JavaOopFactoryLab() {
  const [battery, setBattery] = useState(60);
  const [hackAttempt, setHackAttempt] = useState(0);
  const [vehicle, setVehicle] = useState('car');
  const [runCount, setRunCount] = useState(0);

  const trackConfig = {
    car: { y: 112, label: 'ElectricCar.move()', color: 'var(--positive-badge)', emoji: '🚗' },
    drone: { y: 42, label: 'CargoDrone.move()', color: '#0EA5E9', emoji: '🛸' },
    train: { y: 78, label: 'MetroTrain.move()', color: 'var(--accent-primary)', emoji: '🚄' },
  };
  const activeV = trackConfig[vehicle];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
      {/* Encapsulation Vault SVG */}
      <StageCanvas badge="1. Encapsulation (`private`)" telemetry={`battery = ${battery}%`}>
        <div className="flex flex-wrap gap-1.5 mb-2">
          <button
            onClick={() => setHackAttempt((h) => h + 1)}
            className="px-2.5 py-1 rounded-lg ux-callout-danger text-[11px] font-mono font-bold"
          >
            v.battery = -50;
          </button>
          <button
            onClick={() => setBattery((b) => (b >= 100 ? 40 : b + 20))}
            className="px-2.5 py-1 rounded-lg ux-btn-primary text-[11px] font-mono font-bold"
          >
            v.charge(+20);
          </button>
        </div>

        <svg viewBox="0 0 280 140" className="w-full h-auto select-none">
          {/* Private Outer Ring */}
          <circle
            cx="155"
            cy="72"
            r="52"
            fill="none"
            stroke={hackAttempt > 0 ? 'var(--positive-badge)' : 'var(--border-strong)'}
            strokeWidth="3"
            strokeDasharray="6 3"
          />
          {hackAttempt > 0 && (
            <motion.line
              key={hackAttempt}
              x1="18"
              y1="72"
              x2="98"
              y2="72"
              stroke="var(--danger-badge)"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1, 0.2] }}
              transition={{ duration: 0.45 }}
            />
          )}
          <IsoCubeSVG
            cx={155}
            cy={66}
            w={30}
            h={15}
            depth={18}
            state="positive"
            label={`${battery}%`}
            sublabel="private field"
          />
        </svg>
      </StageCanvas>

      {/* Polymorphism Dispatch Track SVG */}
      <StageCanvas badge="2. Polymorphism (`v.move()`)" telemetry={activeV.label}>
        <div className="flex flex-wrap gap-1.5 mb-2">
          {['car', 'drone', 'train'].map((id) => (
            <button
              key={id}
              onClick={() => {
                setVehicle(id);
                setRunCount((c) => c + 1);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                vehicle === id ? 'ux-btn-primary' : 'ux-card'
              }`}
            >
              {id === 'car' ? 'ElectricCar' : id === 'drone' ? 'CargoDrone' : 'MetroTrain'}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 280 140" className="w-full h-auto select-none">
          {/* 3 Lanes: Sky / Rail / Road */}
          <line x1="20" y1="42" x2="260" y2="42" stroke="var(--border-card)" strokeDasharray="4 4" />
          <line x1="20" y1="78" x2="260" y2="78" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="20" y1="114" x2="260" y2="114" stroke="var(--border-strong)" strokeWidth="2" />

          {/* Moving Polymorphic Vehicle */}
          <motion.g
            key={`${vehicle}-${runCount}`}
            initial={{ x: 24 }}
            animate={{ x: 215 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          >
            <circle cx="0" cy={activeV.y - 4} r="16" fill={activeV.color} opacity="0.2" />
            <text x="0" y={activeV.y + 3} textAnchor="middle" fontSize="20">
              {activeV.emoji}
            </text>
          </motion.g>
        </svg>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   JAVA 1.3 — ISOMETRIC SHIPPING DOCK WITH ANIMATED LAMBDA SORT
   ============================================================================ */
const CRATES = [
  { id: 'A1', deadline: 5, weight: 40, prio: 2 },
  { id: 'B2', deadline: 2, weight: 90, prio: 1 },
  { id: 'C3', deadline: 8, weight: 15, prio: 3 },
  { id: 'D4', deadline: 3, weight: 60, prio: 1 },
];

function JavaCargoCraneLab() {
  const [sortBy, setSortBy] = useState('deadline');
  const sorted = [...CRATES].sort((a, b) =>
    sortBy === 'deadline'
      ? a.deadline - b.deadline
      : sortBy === 'weight'
      ? b.weight - a.weight
      : a.prio - b.prio || a.deadline - b.deadline
  );

  const lambdaLine =
    sortBy === 'deadline'
      ? 'crates.sort(Comparator.comparingInt(c -> c.deadline));'
      : sortBy === 'weight'
      ? 'crates.sort((a, b) -> Integer.compare(b.weight, a.weight));'
      : 'crates.sort(Comparator.comparingInt((Crate c) -> c.prio).thenComparingInt(c -> c.deadline));';

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <ArrowUpDown className="w-3.5 h-3.5 ux-text-muted" />
        {[
          { id: 'deadline', label: 'Deadline ↑' },
          { id: 'weight', label: 'Weight ↓' },
          { id: 'prio', label: 'Priority ↑' },
        ].map((o) => (
          <button
            key={o.id}
            onClick={() => setSortBy(o.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              sortBy === o.id ? 'ux-btn-primary' : 'ux-inset-interactive'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>

      <StageCanvas badge="Lambda Comparator Isometric Dock" telemetry={`Order: ${sorted.map((c) => c.id).join(' → ')}`}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2">
          {sorted.map((c, idx) => (
            <motion.div
              key={c.id}
              layout
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="p-3 rounded-xl ux-card text-center space-y-1.5 border"
            >
              <svg viewBox="0 0 90 74" className="w-20 h-16 mx-auto">
                <IsoCubeSVG
                  cx={45}
                  cy={32}
                  w={24}
                  h={12}
                  depth={Math.max(10, Math.round(c.weight / 3.5))}
                  state={idx === 0 ? 'active' : 'idle'}
                  label={c.id}
                />
              </svg>
              <div className="font-mono text-[11px] font-bold ux-text-main">
                Due D{c.deadline} · {c.weight}kg · P{c.prio}
              </div>
            </motion.div>
          ))}
        </div>
        <pre className="mt-2 ux-code-block p-2.5 rounded-lg font-mono text-[11px] overflow-x-auto border-0">
          {lambdaLine}
        </pre>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   JAVA 1.4 — ARRAYDEQUE DOUBLE-ENDED STAGE + Scanner vs BufferedReader RACE
   ============================================================================ */
function JavaCollectionsRaceLab() {
  const [mode, setMode] = useState('queue');
  const [items, setItems] = useState([10, 20, 30]);
  const [raced, setRaced] = useState(false);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      <StageCanvas badge="ArrayDeque Isometric Track" telemetry={mode === 'queue' ? 'FIFO Queue' : 'LIFO Stack'}>
        <div className="flex flex-wrap justify-between gap-1.5 mb-2">
          <div className="flex gap-1">
            {['queue', 'stack'].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                  mode === m ? 'ux-btn-primary' : 'ux-card'
                }`}
              >
                {m === 'queue' ? 'FIFO Queue' : 'LIFO Stack'}
              </button>
            ))}
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => items.length < 5 && setItems((p) => [...p, (p[p.length - 1] || 0) + 10])}
              className="px-2.5 py-1 rounded ux-btn-primary text-[11px] font-bold"
            >
              + Push
            </button>
            <button
              onClick={() =>
                items.length > 0 &&
                setItems((p) => (mode === 'queue' ? p.slice(1) : p.slice(0, -1)))
              }
              className="px-2.5 py-1 rounded ux-card text-[11px] font-bold"
            >
              - Pop
            </button>
          </div>
        </div>

        <svg viewBox="0 0 280 115" className="w-full h-auto select-none">
          {items.map((x, idx) => {
            const isNextPop =
              (mode === 'queue' && idx === 0) || (mode === 'stack' && idx === items.length - 1);
            return (
              <IsoCubeSVG
                key={x}
                cx={42 + idx * 50}
                cy={56}
                w={20}
                h={11}
                depth={14}
                state={isNextPop ? 'active' : 'idle'}
                label={String(x)}
                sublabel={isNextPop ? 'NEXT' : ''}
              />
            );
          })}
        </svg>
      </StageCanvas>

      <StageCanvas badge="100k Integers I/O Race" telemetry={raced ? '19× Speedup' : 'Click Race'}>
        <div className="space-y-4 py-2">
          <button
            onClick={() => setRaced((r) => !r)}
            className="w-full py-2 rounded-lg ux-btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" /> {raced ? 'Reset Race' : 'Race Scanner vs BufferedReader'}
          </button>
          <div className="space-y-3 font-mono text-xs">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Scanner</span>
                <span style={{ color: 'var(--danger-badge)' }}>{raced ? '1,650 ms · TLE' : 'Regex parse'}</span>
              </div>
              <div className="h-3 rounded-full ux-card overflow-hidden">
                <motion.div
                  animate={{ width: raced ? '94%' : '10%' }}
                  transition={{ duration: 0.9 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: 'var(--danger-badge)' }}
                />
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>BufferedReader</span>
                <span style={{ color: 'var(--positive-badge)' }}>{raced ? '85 ms · AC ⚡' : 'Raw Buffer'}</span>
              </div>
              <div className="h-3 rounded-full ux-card overflow-hidden">
                <motion.div
                  animate={{ width: raced ? '20%' : '10%' }}
                  transition={{ duration: 0.3 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: 'var(--positive-badge)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   PYTHON 1.1 — ANIMATED CONVEYOR + SHARED-ROW POINTER SVG ([[0]*3]*3 Trap!)
   ============================================================================ */
function PythonConveyorTrapLab() {
  const base = [3, 6, 1, 8, 4];
  const [filterEven, setFilterEven] = useState(true);
  const [mulTen, setMulTen] = useState(true);
  const [rev, setRev] = useState(false);

  const [safeGrid, setSafeGrid] = useState(false);
  const [mutated, setMutated] = useState(true);

  let out = filterEven ? base.filter((x) => x % 2 === 0) : [...base];
  if (mulTen) out = out.map((x) => x * 10);
  if (rev) out = [...out].reverse();

  const expr = `[${mulTen ? 'x*10' : 'x'} for x in a${filterEven ? ' if x%2==0' : ''}]${
    rev ? '[::-1]' : ''
  }`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
      <StageCanvas badge="1. Live Comprehension Conveyor" telemetry={`${out.length} output cubes`} className="lg:col-span-7">
        <div className="flex flex-wrap gap-1.5 mb-2">
          <button
            onClick={() => setFilterEven((v) => !v)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
              filterEven ? 'ux-btn-primary' : 'ux-card'
            }`}
          >
            if x % 2 == 0
          </button>
          <button
            onClick={() => setMulTen((v) => !v)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
              mulTen ? 'ux-btn-primary' : 'ux-card'
            }`}
          >
            x * 10
          </button>
          <button
            onClick={() => setRev((v) => !v)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
              rev ? 'ux-btn-primary' : 'ux-card'
            }`}
          >
            [::-1]
          </button>
        </div>

        <svg viewBox="0 0 340 110" className="w-full h-auto select-none">
          {out.map((val, i) => (
            <IsoCubeSVG
              key={`${val}-${i}`}
              cx={48 + i * 60}
              cy={50}
              w={22}
              h={12}
              depth={14}
              state="active"
              label={String(val)}
              sublabel={`[${i}]`}
            />
          ))}
        </svg>
        <pre className="ux-code-block p-2 rounded-lg font-mono text-[11px] overflow-x-auto border-0">
          {expr}
        </pre>
      </StageCanvas>

      {/* VISUAL SVG POINTER DIAGRAM FOR [[0]*3]*3 vs Comprehension */}
      <StageCanvas
        badge="2. Pointer Graph: [[0]*3]*3"
        telemetry={safeGrid ? '3 Distinct Rows ✓' : '1 Shared Row 💥'}
        className="lg:col-span-5"
      >
        <div className="flex items-center justify-between gap-1.5 mb-2">
          <button
            onClick={() => setSafeGrid((v) => !v)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold ${
              safeGrid ? 'ux-callout-positive' : 'ux-callout-danger'
            }`}
          >
            {safeGrid ? '[... for _ in range(3)]' : '[[0]*3] * 3'}
          </button>
          <button
            onClick={() => setMutated((m) => !m)}
            className="px-2.5 py-1 rounded-lg ux-btn-primary text-[11px] font-mono font-bold"
          >
            g[0][0] = {mutated ? 9 : 0}
          </button>
        </div>

        <svg viewBox="0 0 260 135" className="w-full h-auto select-none">
          {/* Left: Row Reference Slots */}
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x="8" y={14 + r * 38} width="52" height="24" rx="6" fill="var(--bg-card)" stroke="var(--border-strong)" />
              <text x="34" y={30 + r * 38} textAnchor="middle" fill="var(--text-main)" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                grid[{r}]
              </text>
              {/* Actual Reference Arrow -> ALL 3 converge when unsafe! */}
              <FlowBeam
                d={
                  safeGrid
                    ? `M 60 ${26 + r * 38} L 122 ${26 + r * 38}`
                    : `M 60 ${26 + r * 38} C 90 ${26 + r * 38}, 92 64, 122 64`
                }
                color={safeGrid ? 'var(--positive-badge)' : 'var(--danger-badge)'}
              />
            </g>
          ))}

          {/* Right: Actual Heap List Rows */}
          {(safeGrid ? [0, 1, 2] : [1]).map((rowPos, idx) => {
            const isChanged = mutated && (safeGrid ? idx === 0 : true);
            const y = 14 + rowPos * 38;
            return (
              <g key={rowPos}>
                <rect
                  x="124"
                  y={y}
                  width="124"
                  height="26"
                  rx="7"
                  fill={isChanged ? (safeGrid ? 'var(--positive-bg)' : 'var(--danger-bg)') : 'var(--bg-card)'}
                  stroke={isChanged ? (safeGrid ? 'var(--positive-badge)' : 'var(--danger-badge)') : 'var(--border-strong)'}
                  strokeWidth="1.6"
                />
                <text
                  x="186"
                  y={y + 16}
                  textAnchor="middle"
                  fill="var(--text-main)"
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                >
                  [{isChanged ? 9 : 0}, 0, 0]
                </text>
              </g>
            );
          })}
        </svg>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   PYTHON 1.2 — ANIMATED SVG RECURSION CALL TREE VS @lru_cache
   ============================================================================ */
function PythonLruCacheLab() {
  const [cached, setCached] = useState(true);

  const edges = [
    [280, 32, 160, 82, false],
    [280, 32, 400, 82, true],
    [160, 82, 95, 134, false],
    [160, 82, 225, 134, true],
    [400, 82, 345, 134, true],
    [400, 82, 455, 134, true],
  ];

  const nodes = [
    { x: 280, y: 32, label: 'f(5)', dup: false },
    { x: 160, y: 82, label: 'f(4)', dup: false },
    { x: 400, y: 82, label: 'f(3)', dup: true },
    { x: 95, y: 134, label: 'f(3)', dup: false },
    { x: 225, y: 134, label: 'f(2)', dup: true },
    { x: 345, y: 134, label: 'f(2)', dup: true, deep: true },
    { x: 455, y: 134, label: 'f(1)', dup: true, deep: true },
  ];

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-1 rounded-xl ux-inset">
          <button
            onClick={() => setCached(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              !cached ? 'ux-callout-danger font-bold' : 'ux-text-muted'
            }`}
          >
            No Cache · O(2ᴺ)
          </button>
          <button
            onClick={() => setCached(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 ${
              cached ? 'ux-callout-positive font-bold' : 'ux-text-muted'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> @lru_cache · O(N)
          </button>
        </div>

        <span className="font-mono text-xs font-bold" style={{ color: cached ? 'var(--positive-badge)' : 'var(--danger-badge)' }}>
          {cached ? 'fib(30): 31 calls ⚡' : 'fib(30): 2.69M calls 💥'}
        </span>
      </div>

      <StageCanvas badge="Live SVG Call Tree" telemetry={cached ? 'Pruned by O(1) Memo Table' : 'Redundant Subtrees Exploding'}>
        <svg viewBox="0 0 560 165" className="w-full h-auto select-none">
          {edges.map(([x1, y1, x2, y2, isDup], i) => {
            const pruned = cached && i >= 4;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={
                  pruned
                    ? 'var(--border-card)'
                    : isDup && !cached
                    ? 'var(--danger-badge)'
                    : 'var(--border-strong)'
                }
                strokeWidth={pruned ? 1 : 2}
                strokeDasharray={pruned ? '4 4' : undefined}
                opacity={pruned ? 0.25 : 1}
              />
            );
          })}

          {nodes.map((nd, idx) => {
            const hidden = cached && nd.deep;
            return (
              <motion.g
                key={idx}
                animate={{ opacity: hidden ? 0.16 : 1, scale: hidden ? 0.85 : 1 }}
                style={{ transformOrigin: `${nd.x}px ${nd.y}px` }}
              >
                <rect
                  x={nd.x - 32}
                  y={nd.y - 15}
                  width="64"
                  height="30"
                  rx="10"
                  fill={
                    nd.dup && !nd.deep
                      ? cached
                        ? 'var(--positive-bg)'
                        : 'var(--danger-bg)'
                      : 'var(--bg-card)'
                  }
                  stroke={
                    nd.dup && !nd.deep
                      ? cached
                        ? 'var(--positive-badge)'
                        : 'var(--danger-badge)'
                      : 'var(--accent-primary)'
                  }
                  strokeWidth="1.8"
                />
                <text
                  x={nd.x}
                  y={nd.y + 4}
                  textAnchor="middle"
                  fill="var(--text-main)"
                  fontSize="10.5"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {nd.dup && !nd.deep && cached ? `⚡${nd.label}` : nd.label}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   PYTHON 1.3 — EXPANDING INT VAULT + SVG HASH FUNNEL
   ============================================================================ */
function PythonVaultHashLab() {
  const [chunks, setChunks] = useState(2); // 1=10^9, 2=10^18, 3=10^27, 4=10^36
  const [keyType, setKeyType] = useState('tuple');

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      <StageCanvas badge="1. Dynamic BigInt Cubes" telemetry={`Value: 10^${chunks * 9}`}>
        <div className="flex items-center justify-between mb-2">
          <button
            onClick={() => setChunks((c) => (c >= 4 ? 1 : c + 1))}
            className="px-3 py-1 rounded-lg ux-btn-primary text-xs font-mono font-bold"
          >
            Multiply × 10⁹
          </button>
          <span className="text-[11px] font-mono ux-text-muted">
            {chunks >= 3 ? '64-bit CRASHED · Python OK ✓' : 'Expanding...'}
          </span>
        </div>

        <svg viewBox="0 0 280 110" className="w-full h-auto select-none">
          {Array.from({ length: chunks }).map((_, i) => (
            <IsoCubeSVG
              key={i}
              cx={48 + i * 62}
              cy={52}
              w={24}
              h={12}
              depth={16}
              state="positive"
              label="10⁹"
              sublabel={`limb ${i + 1}`}
            />
          ))}
        </svg>
      </StageCanvas>

      <StageCanvas badge="2. set() Hash Gatekeeper" telemetry={keyType === 'tuple' ? 'HASHED ✓' : 'TypeError ✗'}>
        <div className="flex gap-1.5 mb-2">
          <button
            onClick={() => setKeyType('tuple')}
            className={`flex-1 py-1.5 rounded-lg text-[11px] font-mono font-bold ${
              keyType === 'tuple' ? 'ux-callout-positive ring-1' : 'ux-card'
            }`}
          >
            tuple (2, 3)
          </button>
          <button
            onClick={() => setKeyType('list')}
            className={`flex-1 py-1.5 rounded-lg text-[11px] font-mono font-bold ${
              keyType === 'list' ? 'ux-callout-danger ring-1' : 'ux-card'
            }`}
          >
            list [2, 3]
          </button>
        </div>

        <svg viewBox="0 0 280 110" className="w-full h-auto select-none">
          <IsoCubeSVG
            cx={56}
            cy={52}
            w={24}
            h={12}
            depth={14}
            state={keyType === 'tuple' ? 'positive' : 'danger'}
            label={keyType === 'tuple' ? '(2,3)' : '[2,3]'}
            sublabel={keyType === 'tuple' ? 'Immutable' : 'Mutable'}
          />
          <FlowBeam
            d={keyType === 'tuple' ? 'M 86 56 L 182 56' : 'M 86 56 L 146 56'}
            color={keyType === 'tuple' ? 'var(--positive-badge)' : 'var(--danger-badge)'}
          />
          {keyType === 'list' && (
            <rect x="148" y="28" width="8" height="58" rx="3" fill="var(--danger-badge)" />
          )}
          <IsoCubeSVG
            cx={218}
            cy={52}
            w={28}
            h={14}
            depth={16}
            state={keyType === 'tuple' ? 'positive' : 'ghost'}
            label="set()"
            sublabel="Bucket #3"
          />
        </svg>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   PYTHON 1.4 — VISUAL ARRAY SHIFT WAVE VS O(1) DEQUE POINTER + LIVE COUNTER
   ============================================================================ */
function PythonDequeCounterLab() {
  const [useDeque, setUseDeque] = useState(true);
  const [head, setHead] = useState(0);
  const [counts, setCounts] = useState({ py: 3, rs: 2, java: 1 });
  const items = ['A', 'B', 'C', 'D', 'E'];

  const popFront = () => {
    setHead((h) => (h >= 3 ? 0 : h + 1));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      <StageCanvas
        badge="1. Front-Pop Visual Wave"
        telemetry={useDeque ? 'HEAD pointer moves (O(1))' : `Shifted ${items.length - head} cubes (O(N))`}
      >
        <div className="flex items-center justify-between gap-1.5 mb-2">
          <button
            onClick={() => {
              setUseDeque((v) => !v);
              setHead(0);
            }}
            className={`px-2.5 py-1 rounded text-[11px] font-mono font-bold ${
              useDeque ? 'ux-callout-positive' : 'ux-callout-danger'
            }`}
          >
            {useDeque ? 'deque.popleft()' : 'list.pop(0)'}
          </button>
          <button
            onClick={popFront}
            className="px-2.5 py-1 rounded ux-btn-primary text-[11px] font-bold"
          >
            Pop Front →
          </button>
        </div>

        <svg viewBox="0 0 280 115" className="w-full h-auto select-none">
          {items.map((ch, idx) => {
            const removed = idx < head;
            const cx = useDeque ? 34 + idx * 52 : 34 + (idx - head) * 52;
            if (!useDeque && removed) return null;
            return (
              <IsoCubeSVG
                key={ch}
                cx={cx}
                cy={56}
                w={19}
                h={10}
                depth={13}
                state={removed ? 'ghost' : !useDeque && head > 0 ? 'danger' : idx === head ? 'positive' : 'idle'}
                label={ch}
                sublabel={idx === head ? 'HEAD' : ''}
              />
            );
          })}
        </svg>
      </StageCanvas>

      <StageCanvas badge="2. Live Counter() Towers" telemetry={`Total: ${counts.py + counts.rs + counts.java}`}>
        <div className="flex gap-1.5 mb-3">
          {['py', 'rs', 'java'].map((tok) => (
            <button
              key={tok}
              onClick={() => setCounts((c) => ({ ...c, [tok]: Math.min(7, c[tok] + 1) }))}
              className="flex-1 py-1 rounded-lg ux-card text-xs font-mono font-bold hover:opacity-85"
            >
              + "{tok}"
            </button>
          ))}
        </div>

        <div className="flex items-end justify-around h-24 pt-2">
          {Object.entries(counts).map(([k, v]) => (
            <div key={k} className="flex flex-col items-center gap-1">
              <span className="font-mono text-xs font-bold">{v}</span>
              <motion.div
                animate={{ height: v * 11 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="w-10 rounded-t-lg"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              />
              <span className="font-mono text-[11px] ux-text-muted">{k}</span>
            </div>
          ))}
        </div>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   C++ 1.1..1.4 — INTERACTIVE C++20 CONTEST ENGINE LABS
   ============================================================================ */
function CppSyntaxOverflowLab() {
  const [safe64, setSafe64] = useState(true);
  const [fastIo, setFastIo] = useState(true);

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-1 rounded-xl ux-inset">
          <button
            onClick={() => setSafe64(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              !safe64 ? 'ux-callout-danger font-bold' : 'ux-text-muted'
            }`}
          >
            32-bit <code className="ux-inline-code">int * int</code>
          </button>
          <button
            onClick={() => setSafe64(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              safe64 ? 'ux-callout-positive font-bold' : 'ux-text-muted'
            }`}
          >
            64-bit <code className="ux-inline-code">1LL * a * b</code>
          </button>
        </div>

        <button
          onClick={() => setFastIo((v) => !v)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            fastIo ? 'ux-btn-primary' : 'ux-callout-warn'
          }`}
        >
          {fastIo ? '⚡ Fast I/O + "\\n" (12ms)' : '🐢 Default cin + endl (1,400ms TLE)'}
        </button>
      </div>

      <StageCanvas
        badge="C++20 Arithmetic & I/O Pipeline"
        telemetry={
          safe64
            ? '10^5 * 10^5 = 10,000,000,000 (Exact 64-bit ✓)'
            : 'OVERFLOW! Wrapped to 1,410,065,408 💥'
        }
      >
        <svg viewBox="0 0 560 170" className="w-full h-auto select-none">
          <FlowBeam
            d="M 145 78 L 255 78"
            active
            color={safe64 ? 'var(--positive-badge)' : 'var(--danger-badge)'}
          />
          <FlowBeam
            d="M 325 78 L 430 78"
            active={fastIo}
            color={fastIo ? 'var(--accent-primary)' : '#D97706'}
          />
          <IsoCubeSVG
            cx={105}
            cy={72}
            w={36}
            h={16}
            depth={20}
            state="active"
            label="100,000²"
            sublabel="a = 10^5, b = 10^5"
          />
          <IsoCubeSVG
            cx={290}
            cy={72}
            w={40}
            h={17}
            depth={22}
            state={safe64 ? 'positive' : 'danger'}
            label={safe64 ? '10^10 ✓' : '1.41e9 💥'}
            sublabel={safe64 ? '64-bit long long' : '32-bit int wrap'}
          />
          <IsoCubeSVG
            cx={470}
            cy={72}
            w={38}
            h={16}
            depth={20}
            state={fastIo ? 'positive' : 'warn'}
            label={fastIo ? '12ms AC' : '1400ms TLE'}
            sublabel={fastIo ? 'untied + \\n' : 'stdio sync + endl'}
          />
        </svg>
      </StageCanvas>
    </div>
  );
}

function CppReferencePassLab() {
  const [byRef, setByRef] = useState(true);
  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setByRef(true)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            byRef ? 'ux-callout-positive font-bold' : 'ux-inset-interactive'
          }`}
        >
          <code className="ux-inline-code">const vector&lt;int&gt;&amp;</code> (Zero-Copy O(1))
        </button>
        <button
          onClick={() => setByRef(false)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            !byRef ? 'ux-callout-danger font-bold' : 'ux-inset-interactive'
          }`}
        >
          <code className="ux-inline-code">vector&lt;int&gt;</code> By Value (Clones N items!)
        </button>
      </div>
      <StageCanvas
        badge="Recursive Call Overhead (N = 100,000)"
        telemetry={byRef ? '8-byte pointer reference · 0 copies!' : '100,000 heap copies per call → TLE!'}
      >
        <svg viewBox="0 0 560 165" className="w-full h-auto select-none">
          <FlowBeam
            d="M 150 76 L 395 76"
            active
            color={byRef ? 'var(--positive-badge)' : 'var(--danger-badge)'}
            width={byRef ? 2.4 : 4.2}
          />
          <IsoCubeSVG
            cx={105}
            cy={70}
            w={36}
            h={16}
            depth={20}
            state="active"
            label="main()"
            sublabel="vector v[10^5]"
          />
          <IsoCubeSVG
            cx={280}
            cy={70}
            w={36}
            h={16}
            depth={18}
            state={byRef ? 'positive' : 'danger'}
            label={byRef ? '8 Bytes' : '400 KB × N'}
            sublabel={byRef ? 'const & alias' : 'Full Heap Clone'}
          />
          <IsoCubeSVG
            cx={445}
            cy={70}
            w={36}
            h={16}
            depth={20}
            state={byRef ? 'positive' : 'danger'}
            label={byRef ? 'O(N) AC' : 'O(N²) TLE'}
            sublabel="dfs(u, adj)"
          />
        </svg>
      </StageCanvas>
    </div>
  );
}

function CppOptionalCacheLab() {
  const [found, setFound] = useState(true);
  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setFound(true)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            found ? 'ux-btn-primary' : 'ux-inset-interactive'
          }`}
        >
          Found → <code className="ux-inline-code">optional&lt;int&gt;(42)</code>
        </button>
        <button
          onClick={() => setFound(false)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            !found ? 'ux-callout-warn font-bold' : 'ux-inset-interactive'
          }`}
        >
          Missing → <code className="ux-inline-code">std::nullopt</code>
        </button>
      </div>
      <StageCanvas
        badge="Value-Packed Structs & std::optional"
        telemetry={found ? 'it.has_value() == true → *it = 42' : 'std::nullopt (Safe fallback, no -1 ambiguity!)'}
      >
        <svg viewBox="0 0 560 160" className="w-full h-auto select-none">
          <FlowBeam
            d="M 145 72 L 385 72"
            active
            color={found ? 'var(--positive-badge)' : '#D97706'}
          />
          <IsoCubeSVG
            cx={105}
            cy={66}
            w={36}
            h={16}
            depth={18}
            state="active"
            label="lower_bound"
            sublabel="Binary Search"
          />
          <IsoCubeSVG
            cx={280}
            cy={66}
            w={38}
            h={16}
            depth={18}
            state={found ? 'positive' : 'warn'}
            label={found ? 'Some(42)' : 'nullopt'}
            sublabel="optional<int>"
          />
          <IsoCubeSVG
            cx={440}
            cy={66}
            w={36}
            h={16}
            depth={18}
            state={found ? 'positive' : 'idle'}
            label={found ? 'idx = 42' : 'Not Found'}
            sublabel="Zero UB"
          />
        </svg>
      </StageCanvas>
    </div>
  );
}

function CppStlHeapLab() {
  const [minMode, setMinMode] = useState(true);
  const items = minMode ? [3, 9, 14, 28] : [28, 14, 9, 3];
  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setMinMode(true)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            minMode ? 'ux-callout-positive font-bold' : 'ux-inset-interactive'
          }`}
        >
          Min-Heap (<code className="ux-inline-code">greater&lt;&gt;</code>) · Top = 3
        </button>
        <button
          onClick={() => setMinMode(false)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            !minMode ? 'ux-btn-primary' : 'ux-inset-interactive'
          }`}
        >
          Default Max-Heap · Top = 28
        </button>
      </div>
      <StageCanvas
        badge="STL priority_queue Direction"
        telemetry={minMode ? 'Dijkstra Min-Heap: pq.top() == 3' : 'Default Max-Heap: pq.top() == 28'}
      >
        <svg viewBox="0 0 560 155" className="w-full h-auto select-none">
          {items.map((val, idx) => (
            <IsoCubeSVG
              key={`${minMode}-${val}`}
              cx={95 + idx * 120}
              cy={68}
              w={34}
              h={15}
              depth={18}
              state={idx === 0 ? 'active' : 'idle'}
              label={String(val)}
              sublabel={idx === 0 ? 'pq.top() ★' : `heap[${idx}]`}
            />
          ))}
        </svg>
      </StageCanvas>
    </div>
  );
}
