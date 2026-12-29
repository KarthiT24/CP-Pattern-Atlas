import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { IsoCubeSVG, StageCanvas, FlowBeam } from './AlgoLabVisualPrimitives';

const CODE_BY_LANG = {
  rust: {
    o1: ['fn first(a: &[i32]) -> i32 {', '    a[0] // Direct 1-step RAM jump!', '}'],
    ologn: ['while lo <= hi {', '    let mid = (lo + hi) / 2; // Halve cubes!', '    if a[mid] == target { return mid; }', '}'],
    on: ['for &x in a { // Touch each cube once', '    total += x;', '}'],
    on2: ['for i in 0..n {', '    for j in 0..n { // Sweep full row per i!', '        check_pair(a[i], a[j]);', '    }', '}'],
  },
  java: {
    o1: ['int first(int[] a) {', '    return a[0]; // Direct 1-step jump!', '}'],
    ologn: ['while (lo <= hi) {', '    int mid = (lo + hi) / 2; // Halve cubes!', '    if (a[mid] == target) return mid;', '}'],
    on: ['for (int x : a) { // Touch each cube once', '    total += x;', '}'],
    on2: ['for (int i = 0; i < n; i++) {', '    for (int j = 0; j < n; j++) { // Full row!', '        checkPair(a[i], a[j]);', '    }', '}'],
  },
  python: {
    o1: ['def first(a):', '    return a[0]  # Direct 1-step jump!'],
    ologn: ['while lo <= hi:', '    mid = (lo + hi) // 2  # Halve cubes!', '    if a[mid] == target: return mid'],
    on: ['for x in a:  # Touch each cube once', '    total += x'],
    on2: ['for i in range(n):', '    for j in range(n):  # Full row per i!', '        check_pair(a[i], a[j])'],
  },
  cpp: {
    o1: ['int first(const vector<int>& a) {', '    return a[0]; // Direct 1-step RAM jump!', '}'],
    ologn: ['while (lo <= hi) {', '    int mid = lo + (hi - lo) / 2; // Halve cubes!', '    if (a[mid] == target) return mid;', '}'],
    on: ['for (int x : a) { // Touch each cube once', '    total += x;', '}'],
    on2: ['for (int i = 0; i < n; i++) {', '    for (int j = 0; j < n; j++) { // Full row!', '        checkPair(a[i], a[j]);', '    }', '}'],
  },
};

const MODES = [
  { id: 'o1', label: 'O(1)', name: 'Constant' },
  { id: 'ologn', label: 'O(log n)', name: 'Logarithmic' },
  { id: 'on', label: 'O(n)', name: 'Linear' },
  { id: 'on2', label: 'O(n²)', name: 'Quadratic' },
  { id: 'race', label: 'Race All 4', name: 'Live Comparison' },
];

export default function BigOIsometricStage({ selectedLang = 'rust' }) {
  const [mode, setMode] = useState('ologn');
  const [n, setN] = useState(8);
  const [tick, setTick] = useState(0);
  const [playing, setPlaying] = useState(true);

  // Build deterministic step frames for O(log n) targeting index n - 2
  const logFrames = useMemo(() => {
    const frames = [];
    let lo = 0;
    let hi = n - 1;
    const target = Math.max(0, n - 2);
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      frames.push({ lo, hi, mid, found: mid === target });
      if (mid === target) break;
      if (mid < target) lo = mid + 1;
      else hi = mid - 1;
    }
    return frames;
  }, [n]);

  const maxTicks = useMemo(() => {
    if (mode === 'o1') return 1;
    if (mode === 'ologn') return logFrames.length;
    if (mode === 'on') return n;
    if (mode === 'on2') return Math.min(n * n, 64); // cap visual matrix smoothly at 8x8 = 64
    return Math.min(n * n, 64); // race mode
  }, [mode, n, logFrames]);

  useEffect(() => {
    setTick(0);
  }, [mode, n]);

  useEffect(() => {
    if (!playing) return;
    const speed = mode === 'on2' || mode === 'race' ? 180 : mode === 'on' ? 420 : 850;
    const id = setTimeout(() => {
      setTick((t) => (t >= maxTicks ? 0 : t + 1));
    }, speed);
    return () => clearTimeout(id);
  }, [playing, tick, maxTicks, mode]);

  const visualN = mode === 'on2' ? Math.min(n, 8) : n;
  const currentOps =
    mode === 'o1'
      ? Math.min(tick, 1)
      : mode === 'ologn'
      ? Math.min(tick, logFrames.length)
      : mode === 'on'
      ? Math.min(tick, n)
      : mode === 'on2'
      ? Math.min(tick, visualN * visualN)
      : tick;

  const langCode = (CODE_BY_LANG[selectedLang] || CODE_BY_LANG.rust)[
    mode === 'race' ? 'on' : mode
  ];
  const activeCodeLine = tick === 0 ? 0 : 1;

  // Isometric row layout calculations
  const svgW = 560;
  const spacing = visualN <= 8 ? 56 : visualN <= 12 ? 40 : 31;
  const cubeW = visualN <= 8 ? 22 : visualN <= 12 ? 16 : 12.5;
  const cubeH = cubeW * 0.54;
  const startX = (svgW - (visualN - 1) * spacing) / 2;

  const logFrame = logFrames[Math.min(Math.max(0, tick - 1), logFrames.length - 1)] || logFrames[0];
  const pairIdx = Math.max(0, Math.min(tick - 1, visualN * visualN - 1));
  const curI = Math.floor(pairIdx / visualN);
  const curJ = pairIdx % visualN;

  return (
    <div className="space-y-4">
      {/* Compact Visual Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl ux-inset">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setMode(m.id);
                setPlaying(true);
              }}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                mode === m.id ? 'ux-btn-primary shadow-sm' : 'ux-text-muted hover:opacity-90'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-xl ux-inset">
            {[4, 8, 12, 16].map((val) => (
              <button
                key={val}
                onClick={() => setN(val)}
                className={`px-2 py-1 rounded-md text-[11px] font-mono font-bold transition ${
                  n === val ? 'ux-badge-primary' : 'ux-text-muted'
                }`}
              >
                n={val}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg ux-btn-primary text-xs font-bold"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
            <button
              onClick={() => {
                setPlaying(false);
                setTick((t) => (t >= maxTicks ? 1 : t + 1));
              }}
              className="p-1.5 rounded-lg ux-inset-interactive"
              title="Step forward"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                setTick(0);
                setPlaying(true);
              }}
              className="p-1.5 rounded-lg ux-inset-interactive"
              title="Replay"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Isometric Animated SVG Stage */}
      <StageCanvas
        badge={
          mode === 'race'
            ? `Live 4-Way Complexity Race (n = ${n})`
            : `${MODES.find((m) => m.id === mode)?.label} · ${MODES.find((m) => m.id === mode)?.name} Animation`
        }
        telemetry={
          mode === 'race'
            ? `Clock Tick: ${tick}`
            : `Operations: ${currentOps} / ${mode === 'on2' ? n * n : maxTicks}`
        }
      >
        {mode === 'race' ? (
          /* ALL 4 LIVE PARALLEL COMPLEXITY RACE */
          <div className="space-y-3 py-2">
            {[
              {
                label: 'O(1)',
                total: 1,
                done: Math.min(tick, 1),
                color: 'var(--positive-badge)',
                tag: 'Instant jump',
              },
              {
                label: 'O(log n)',
                total: Math.ceil(Math.log2(n)),
                done: Math.min(tick, Math.ceil(Math.log2(n))),
                color: '#0EA5E9',
                tag: 'Halves search space',
              },
              {
                label: 'O(n)',
                total: n,
                done: Math.min(tick, n),
                color: 'var(--accent-primary)',
                tag: '1 scan across cubes',
              },
              {
                label: 'O(n²)',
                total: n * n,
                done: Math.min(tick * (n > 8 ? 4 : 1), n * n),
                color: 'var(--danger-badge)',
                tag: 'Every pair (i, j)',
              },
            ].map((track) => {
              const pct = Math.min(100, Math.round((track.done / Math.max(1, track.total)) * 100));
              const finished = track.done >= track.total;
              return (
                <div key={track.label} className="p-3 rounded-xl ux-card space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold ux-text-main">{track.label}</span>
                      <span className="text-[11px] font-sans ux-text-muted">{track.tag}</span>
                    </div>
                    <span className="font-bold" style={{ color: track.color }}>
                      {track.done} / {track.total} ops {finished ? '✓' : ''}
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full ux-inset overflow-hidden">
                    <motion.div
                      animate={{ width: `${Math.max(4, pct)}%` }}
                      transition={{ duration: 0.16 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: track.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-center">
            {/* SVG Isometric Cubes Stage */}
            <div className="xl:col-span-8 min-w-0">
              <svg
                viewBox={`0 0 ${svgW} ${mode === 'on2' ? 250 : 175}`}
                className="w-full h-auto select-none"
              >
                {/* O(1) Direct Laser Beam onto Cube 0 */}
                {mode === 'o1' && tick >= 1 && (
                  <FlowBeam
                    d={`M ${startX} 14 L ${startX} 74`}
                    color="var(--positive-badge)"
                    width={3}
                  />
                )}

                {/* O(log n) Active Range Bracket + Mid Beam */}
                {mode === 'ologn' && tick >= 1 && (
                  <g>
                    <motion.rect
                      animate={{
                        x: startX + logFrame.lo * spacing - cubeW - 6,
                        width: (logFrame.hi - logFrame.lo) * spacing + (cubeW + 6) * 2,
                      }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      y={58}
                      height={76}
                      rx={12}
                      fill="var(--accent-soft-bg)"
                      stroke="var(--accent-soft-border)"
                      strokeDasharray="4 4"
                    />
                    <FlowBeam
                      d={`M ${startX + logFrame.mid * spacing} 16 L ${startX + logFrame.mid * spacing} 66`}
                      color={logFrame.found ? 'var(--positive-badge)' : 'var(--accent-primary)'}
                      width={2.6}
                    />
                  </g>
                )}

                {/* O(n) Gliding Scanner Head */}
                {mode === 'on' && tick >= 1 && (
                  <motion.g
                    animate={{ x: startX + (Math.min(tick, visualN) - 1) * spacing }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  >
                    <polygon points="-7,22 7,22 0,34" fill="var(--accent-primary)" />
                    <line
                      x1="0"
                      y1="34"
                      x2="0"
                      y2="70"
                      stroke="var(--accent-primary)"
                      strokeWidth="2"
                      className="ux-flow-line"
                    />
                  </motion.g>
                )}

                {/* Isometric 3D Cubes Row */}
                {Array.from({ length: visualN }).map((_, i) => {
                  const cx = startX + i * spacing;
                  const cy = mode === 'on2' ? 62 : 92;
                  let state = 'idle';

                  if (mode === 'o1') {
                    if (tick >= 1 && i === 0) state = 'positive';
                  } else if (mode === 'ologn' && tick >= 1) {
                    if (i === logFrame.mid) state = logFrame.found ? 'positive' : 'active';
                    else if (i < logFrame.lo || i > logFrame.hi) state = 'ghost';
                  } else if (mode === 'on' && tick >= 1) {
                    const activeIdx = Math.min(tick, visualN) - 1;
                    if (i === activeIdx) state = 'active';
                    else if (i < activeIdx) state = 'positive';
                  } else if (mode === 'on2' && tick >= 1) {
                    if (i === curI && i === curJ) state = 'danger';
                    else if (i === curI) state = 'active';
                    else if (i === curJ) state = 'warn';
                  }

                  return (
                    <IsoCubeSVG
                      key={i}
                      cx={cx}
                      cy={cy}
                      w={cubeW}
                      h={cubeH}
                      depth={visualN <= 8 ? 16 : 12}
                      state={state}
                      label={visualN <= 12 ? String((i + 1) * 3) : ''}
                      sublabel={visualN <= 12 ? `[${i}]` : ''}
                    />
                  );
                })}

                {/* O(n²) Live Animated Pair Grid Below the Cube Row */}
                {mode === 'on2' && (
                  <g transform={`translate(${(svgW - visualN * 18) / 2}, 118)`}>
                    <text
                      x={(visualN * 18) / 2}
                      y={-6}
                      textAnchor="middle"
                      fill="var(--text-muted)"
                      fontSize="9.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                    >
                      Pair Matrix (i × j): {currentOps} of {visualN * visualN} pairs checked
                    </text>
                    {Array.from({ length: visualN }).map((_, r) =>
                      Array.from({ length: visualN }).map((__, c) => {
                        const cellNum = r * visualN + c;
                        const isNow = tick >= 1 && r === curI && c === curJ;
                        const isDone = tick >= 1 && cellNum < pairIdx;
                        return (
                          <rect
                            key={`${r}-${c}`}
                            x={c * 18}
                            y={r * 15}
                            width={14}
                            height={11}
                            rx={3}
                            fill={
                              isNow
                                ? 'var(--danger-badge)'
                                : isDone
                                ? 'var(--accent-primary)'
                                : 'var(--bg-card)'
                            }
                            opacity={isNow ? 1 : isDone ? 0.55 : 0.4}
                            stroke="var(--border-card)"
                          />
                        );
                      })
                    )}
                  </g>
                )}
              </svg>
            </div>

            {/* Synced Mini Code Panel in Global Language */}
            <div className="xl:col-span-4 min-w-0 space-y-2.5">
              <div className="rounded-xl ux-code-block p-3.5 font-mono text-[11px] space-y-1 border-0 overflow-x-auto">
                <div className="flex items-center justify-between pb-1.5 mb-1 border-b border-white/10 text-[10px] uppercase tracking-wider opacity-60">
                  <span>Synced {selectedLang.toUpperCase()}</span>
                  <span>{MODES.find((m) => m.id === mode)?.label}</span>
                </div>
                {langCode.map((line, idx) => (
                  <div
                    key={idx}
                    className={`px-2 py-0.5 rounded transition ${
                      idx === activeCodeLine
                        ? 'bg-amber-400/20 text-amber-200 font-bold'
                        : 'opacity-75'
                    }`}
                  >
                    <span className="whitespace-pre">{line}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl ux-card text-xs font-medium ux-text-body">
                {mode === 'o1' && '⚡ Always 1 step—even if n jumps from 4 to 1,000,000.'}
                {mode === 'ologn' &&
                  `✂️ Slices remaining cubes in half each step (${n} → ${Math.ceil(n / 2)} → … → 1).`}
                {mode === 'on' && `➡️ Visits every cube once in a single clean pass (${n} steps).`}
                {mode === 'on2' &&
                  `🔥 Every cube pairs with every other cube (${n} × ${n} = ${n * n} ops!).`}
              </div>
            </div>
          </div>
        )}
      </StageCanvas>
    </div>
  );
}
