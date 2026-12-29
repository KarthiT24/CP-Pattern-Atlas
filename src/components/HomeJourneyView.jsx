import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Search,
  Sparkles,
  Flame,
  Trophy,
  Layers,
  X,
  Clock,
  Cpu,
  Map,
  LayoutGrid,
  Compass,
  Database,
  GitBranch,
  Briefcase,
  BookOpen,
  ChevronRight,
  ChevronDown,
  Target,
} from 'lucide-react';
import { ALGO_LAB_PARTS } from '../data/algoLabChapters';
import { LANGUAGE_META, SUPPORTED_LANGUAGES } from '../data/languageCurricula';
import { FAANG_DSA_PROBLEMS, loadProblemTracker } from '../data/faangSheetData';

const ROADMAP_STATIONS = [
  {
    id: 'basics',
    part: ALGO_LAB_PARTS[0],
    num: '01',
    short: 'Basics & CS Core',
    range: 'Ch 01–04',
    tagline: 'Language story labs, Big-O growth, CPU & Stack/Heap RAM',
    highlights: ['Storyline Labs', 'Big-O Curves', 'Memory Model'],
    icon: Compass,
    // Coordinates along our wide responsive curved SVG metro spline (viewBox 0 0 800 218)
    x: 84,
    y: 126,
  },
  {
    id: 'ds',
    part: ALGO_LAB_PARTS[1],
    num: '02',
    short: 'Data Structures',
    range: 'Ch 05–07',
    tagline: 'Dynamic arrays, Hash Maps, BSTs, Binary Heaps & Graphs',
    highlights: ['Linear & Hash', 'Trees & Heaps', 'Adjacency Lists'],
    icon: Database,
    x: 242,
    y: 78,
  },
  {
    id: 'patterns',
    part: ALGO_LAB_PARTS[2],
    num: '03',
    short: '16 Algo Patterns',
    range: 'Ch 08–23',
    tagline: 'Interactive visualizers for all 16 core algorithmic families',
    highlights: ['Pointers & Window', 'Graphs & Dijkstra', 'DP & Trees'],
    icon: GitBranch,
    x: 400,
    y: 130,
  },
  {
    id: 'gym',
    part: ALGO_LAB_PARTS[3],
    num: '04',
    short: 'Contest Gym',
    range: 'Ch 24',
    tagline: '16 pattern drills, Constraint Advisor & 16-Family Matrix',
    highlights: ['Pattern Drills', 'Constraint Advisor', 'Master Matrix'],
    icon: Trophy,
    x: 558,
    y: 78,
  },
  {
    id: 'mastery',
    part: ALGO_LAB_PARTS[4],
    num: '05',
    short: 'Interview Mastery',
    range: 'Ch 25–31',
    tagline: '66-Problem Sheet, Timed Mocks, HLD, LLD, Core CS/SQL, AI & STAR',
    highlights: ['66-Problem Sheet', 'HLD & LLD', 'Core CS / AI / STAR'],
    icon: Briefcase,
    x: 716,
    y: 126,
  },
];

// Smooth cubic bezier curve passing gracefully through all 5 metro stations
const METRO_PATH_D =
  'M 84 126 C 145 126, 180 78, 242 78 C 304 78, 338 130, 400 130 C 462 130, 496 78, 558 78 C 620 78, 655 126, 716 126';

/* ============================================================================
   ANIMATED RADIAL MASTERY RING
   ============================================================================ */
function MasteryRing({ pct, size = 56 }) {
  const r = 23;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (circ * Math.min(100, Math.max(0, pct))) / 100;

  return (
    <div
      className="relative shrink-0 flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 60 60" className="w-full h-full -rotate-90">
        <circle
          cx="30"
          cy="30"
          r={r}
          fill="none"
          stroke="var(--border-card)"
          strokeWidth="5"
        />
        <motion.circle
          cx="30"
          cy="30"
          r={r}
          fill="none"
          stroke="var(--positive-badge)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
        />
      </svg>
      <span className="absolute text-[11px] font-mono font-extrabold ux-text-main">
        {pct}%
      </span>
    </div>
  );
}

/* ============================================================================
   BESPOKE ANIMATED CURVED METRO-CONSTELLATION ROADMAP HERO
   (Fluid SVG stroke-draw + glowing pulsing orbital stations on desktop,
    adaptive vertical metro-rail timeline on small mobile screens!)
   ============================================================================ */
function RoadmapMetroConstellation({
  selectedPart,
  onSelectPart,
  partProgressMap,
  chapters,
  onLaunchChapter,
}) {
  const [spotlightId, setSpotlightId] = useState(ROADMAP_STATIONS[0].id);

  // Sync spotlight card when user filters to a specific path
  useEffect(() => {
    if (selectedPart !== 'All') {
      const match = ROADMAP_STATIONS.find((s) => s.part === selectedPart);
      if (match) setSpotlightId(match.id);
    }
  }, [selectedPart]);

  const activeStation =
    ROADMAP_STATIONS.find((s) => s.id === spotlightId) || ROADMAP_STATIONS[0];
  const activeProg = partProgressMap[activeStation.part] || {
    pct: 0,
    doneKeys: 0,
    totalKeys: 0,
    chaptersCount: 0,
  };
  const firstChapterOfStation = chapters.find((c) => c.part === activeStation.part);
  const ActiveIcon = activeStation.icon;

  return (
    <section className="ux-panel overflow-hidden relative">
      {/* Subtle Ambient Animated Aura */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.1, 0.18, 0.1], scale: [1, 1.06, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl"
        style={{ backgroundColor: 'var(--accent-primary)' }}
      />

      {/* Top Bar */}
      <div
        className="px-4 sm:px-5 py-3 border-b flex flex-wrap items-center justify-between gap-2 relative z-10"
        style={{ borderColor: 'var(--border-card)' }}
      >
        <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider ux-text-muted">
          <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
          <span>Interactive Learning Constellation · Select Any Station</span>
        </div>
        <span
          className="text-[11px] font-mono font-extrabold"
          style={{ color: 'var(--accent-primary)' }}
        >
          {selectedPart === 'All' ? 'ALL 5 PATHS ACTIVE' : `FILTERED: ${activeStation.short.toUpperCase()}`}
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4 relative z-10">
        {/* DESKTOP & TABLET: Fluid Animated Bezier Metro-Line Constellation */}
        <div className="hidden md:block w-full">
          <svg
            viewBox="0 0 800 218"
            className="w-full h-auto select-none overflow-visible"
            role="img"
            aria-label="Interactive 5-path curved learning constellation"
          >
            <defs>
              <linearGradient id="upskillMetroGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--accent-primary)" />
                <stop offset="55%" stopColor="var(--accent-primary)" />
                <stop offset="100%" stopColor="var(--positive-badge)" />
              </linearGradient>
              <filter id="upskillGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Base Faint Track */}
            <path
              d={METRO_PATH_D}
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.25"
            />

            {/* Animated Stroke-Drawing Main Gradient Track */}
            <motion.path
              d={METRO_PATH_D}
              fill="none"
              stroke="url(#upskillMetroGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 0.92 }}
              transition={{ duration: 1.35, ease: 'easeInOut' }}
            />

            {/* Flowing Marching Pulse Overlay */}
            <path
              d={METRO_PATH_D}
              fill="none"
              stroke="url(#upskillMetroGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="ux-flow-line"
              opacity="0.8"
            />

            {/* 5 Interactive Orbital Stations */}
            {ROADMAP_STATIONS.map((st, idx) => {
              const prog = partProgressMap[st.part] || { pct: 0, isComplete: false };
              const isSpotlight = spotlightId === st.id;
              const isFiltered = selectedPart === st.part;
              const ringR = 26;
              const ringCirc = 2 * Math.PI * ringR;
              const ringOffset = ringCirc - (ringCirc * prog.pct) / 100;

              return (
                <g
                  key={st.id}
                  onMouseEnter={() => setSpotlightId(st.id)}
                  onClick={() => {
                    setSpotlightId(st.id);
                    onSelectPart(selectedPart === st.part ? 'All' : st.part);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Expanding Concentric Radar Ripple on Active Station */}
                  {(isSpotlight || isFiltered) && (
                    <motion.circle
                      cx={st.x}
                      cy={st.y}
                      r={28}
                      fill="none"
                      stroke={prog.isComplete ? 'var(--positive-badge)' : 'var(--accent-primary)'}
                      strokeWidth="2"
                      initial={{ r: 26, opacity: 0.7 }}
                      animate={{ r: [26, 42], opacity: [0.65, 0] }}
                      transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}

                  {/* Station Background Orb */}
                  <motion.circle
                    cx={st.x}
                    cy={st.y}
                    r={26}
                    fill={
                      isFiltered
                        ? 'var(--accent-primary)'
                        : prog.isComplete
                        ? 'var(--positive-badge)'
                        : 'var(--bg-card)'
                    }
                    stroke={
                      isSpotlight || isFiltered
                        ? 'var(--accent-primary)'
                        : 'var(--border-strong)'
                    }
                    strokeWidth={isSpotlight || isFiltered ? 2.5 : 1.5}
                    filter={isSpotlight || isFiltered ? 'url(#upskillGlow)' : undefined}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: isSpotlight || isFiltered ? 1.08 : 1, opacity: 1 }}
                    transition={{
                      scale: { type: 'spring', stiffness: 320, damping: 22 },
                      opacity: { duration: 0.3, delay: idx * 0.08 },
                    }}
                  />

                  {/* Live Radial Progress Ring Around Orb */}
                  {prog.pct > 0 && !isFiltered && (
                    <circle
                      cx={st.x}
                      cy={st.y}
                      r={ringR}
                      fill="none"
                      stroke="var(--positive-badge)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={ringCirc}
                      strokeDashoffset={ringOffset}
                      transform={`rotate(-90 ${st.x} ${st.y})`}
                    />
                  )}

                  {/* Station Number Label Inside Orb */}
                  <text
                    x={st.x}
                    y={st.y + 4}
                    textAnchor="middle"
                    fill={
                      isFiltered || prog.isComplete
                        ? '#FFFFFF'
                        : 'var(--text-main)'
                    }
                    fontSize="12"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {prog.isComplete ? '✓' : st.num}
                  </text>

                  {/* Station Caption Positioned Above/Below Curve Cleanly */}
                  <text
                    x={st.x}
                    y={st.y < 100 ? st.y - 48 : st.y + 46}
                    textAnchor="middle"
                    fill={isSpotlight || isFiltered ? 'var(--accent-primary)' : 'var(--text-main)'}
                    fontSize="11.5"
                    fontWeight="800"
                    fontFamily="Inter, sans-serif"
                  >
                    {st.short}
                  </text>
                  <text
                    x={st.x}
                    y={st.y < 100 ? st.y - 34 : st.y + 60}
                    textAnchor="middle"
                    fill="var(--text-muted)"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {st.range}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* MOBILE: Responsive Animated Vertical Metro Rail */}
        <div className="md:hidden relative pl-6 space-y-2">
          <div
            className="absolute left-[11px] top-3 bottom-3 w-0.5 rounded-full"
            style={{ backgroundColor: 'var(--accent-primary)', opacity: 0.35 }}
          />
          {ROADMAP_STATIONS.map((st) => {
            const Icon = st.icon;
            const prog = partProgressMap[st.part] || { pct: 0, isComplete: false };
            const isSelected = selectedPart === st.part;
            const isSpot = spotlightId === st.id;
            return (
              <motion.button
                key={st.id}
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={() => {
                  setSpotlightId(st.id);
                  onSelectPart(isSelected ? 'All' : st.part);
                }}
                className={`relative w-full px-3 py-2.5 rounded-xl text-left flex items-center justify-between gap-2 transition ${
                  isSelected
                    ? 'ux-btn-primary'
                    : isSpot
                    ? 'ux-card border'
                    : 'ux-inset-interactive'
                }`}
                style={
                  !isSelected && isSpot ? { borderColor: 'var(--accent-primary)' } : undefined
                }
              >
                <span
                  className="absolute -left-[18px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2"
                  style={{
                    borderColor: 'var(--bg-card)',
                    backgroundColor: prog.isComplete
                      ? 'var(--positive-badge)'
                      : isSelected || isSpot
                      ? 'var(--accent-primary)'
                      : 'var(--border-strong)',
                  }}
                />
                <span className="flex items-center gap-2 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-extrabold truncate">
                    {st.num} · {st.short}
                  </span>
                </span>
                <span className="text-[10px] font-mono opacity-80 shrink-0">
                  {st.range} · {prog.pct}%
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Live Morphing Station Spotlight Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStation.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="p-4 rounded-xl ux-inset flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3 min-w-0">
              <span className="w-9 h-9 rounded-xl ux-badge-primary flex items-center justify-center shrink-0 mt-0.5">
                <ActiveIcon className="w-4 h-4" />
              </span>
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-extrabold ux-text-main">
                    Path {activeStation.num} · {activeStation.short}
                  </h3>
                  <span className="px-2 py-0.5 rounded-md ux-card text-[10px] font-mono font-bold ux-text-muted">
                    {activeStation.range} · {activeProg.pct}% mastered
                  </span>
                </div>
                <p className="text-xs ux-text-body leading-relaxed">
                  {activeStation.tagline}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {activeStation.highlights.map((chip) => (
                    <span
                      key={chip}
                      className="px-2 py-0.5 rounded-md ux-card text-[10px] font-semibold ux-text-muted"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onSelectPart(selectedPart === activeStation.part ? 'All' : activeStation.part)
                }
                className="px-3 py-2 rounded-xl ux-card text-xs font-bold hover:opacity-85"
              >
                {selectedPart === activeStation.part ? 'Show All Paths' : 'Filter Path'}
              </button>
              {firstChapterOfStation && (
                <button
                  type="button"
                  onClick={() => onLaunchChapter(firstChapterOfStation.id, 1)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl ux-btn-primary text-xs font-extrabold"
                >
                  <Play className="w-3 h-3" />
                  <span>Start Path</span>
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ============================================================================
   SLIDE-OVER CHAPTER INSPECTOR OVERLAY DRAWER
   ============================================================================ */
function ChapterInspectorOverlay({
  chapter,
  chapterIdx,
  chapters,
  selectedLang,
  completedChecks,
  onClose,
  onInspectChapter,
  onLaunchStep,
}) {
  const langMeta = LANGUAGE_META[selectedLang] || LANGUAGE_META.rust;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  if (!chapter) return null;

  const keys = chapter.checkKeys || [];
  const doneKeys = keys.filter((k) => !!completedChecks[k]).length;
  const isAllDone = keys.length > 0 && doneKeys === keys.length;
  const prevCh = chapterIdx > 0 ? chapters[chapterIdx - 1] : null;
  const nextCh = chapterIdx < chapters.length - 1 ? chapters[chapterIdx + 1] : null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/55 backdrop-blur-sm"
      />

      <motion.aside
        initial={{ x: '100%', opacity: 0.7 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0.7 }}
        transition={{ type: 'spring', stiffness: 360, damping: 34 }}
        role="dialog"
        aria-modal="true"
        aria-label={`Chapter ${chapter.number}: ${chapter.title}`}
        className="relative z-10 w-full max-w-lg ux-card h-full flex flex-col border-l shadow-2xl"
        style={{ borderColor: 'var(--border-strong)' }}
      >
        <div
          className="px-5 py-4 border-b flex items-start justify-between gap-3 shrink-0 ux-inset"
          style={{ borderColor: 'var(--border-card)' }}
        >
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="px-2 py-0.5 rounded-md ux-badge-primary font-extrabold">
                Chapter {chapter.number}
              </span>
              <span className="ux-text-muted truncate">{chapter.part}</span>
              {isAllDone && (
                <span
                  className="inline-flex items-center gap-1 font-bold"
                  style={{ color: 'var(--positive-badge)' }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Mastered
                </span>
              )}
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold ux-text-main leading-tight">
              {chapter.title}
            </h2>
            <p className="text-xs ux-text-body leading-relaxed">{chapter.shortDesc}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg ux-nav-item shrink-0"
            title="Close Preview (Esc)"
            aria-label="Close Preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="p-2.5 rounded-xl ux-inset">
              <div className="text-[10px] font-bold uppercase ux-text-muted">Steps</div>
              <div className="text-sm font-mono font-extrabold ux-text-main">
                {chapter.steps.length}
              </div>
            </div>
            <div className="p-2.5 rounded-xl ux-inset">
              <div className="text-[10px] font-bold uppercase ux-text-muted">Mastery</div>
              <div
                className="text-sm font-mono font-extrabold"
                style={{
                  color: isAllDone ? 'var(--positive-badge)' : 'var(--accent-primary)',
                }}
              >
                {keys.length > 0 ? `${doneKeys}/${keys.length}` : 'Open'}
              </div>
            </div>
            <div className="p-2.5 rounded-xl ux-inset">
              <div className="text-[10px] font-bold uppercase ux-text-muted">Language</div>
              <div className="text-sm font-mono font-extrabold ux-text-main">
                {langMeta.name}
              </div>
            </div>
          </div>

          {/* Prerequisite & Next Milestone Walker */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {prevCh ? (
              <button
                type="button"
                onClick={() => onInspectChapter(prevCh.id)}
                className="p-3 rounded-xl ux-inset-interactive text-left flex items-center gap-2 min-w-0"
              >
                <ArrowLeft className="w-3.5 h-3.5 ux-text-muted shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase ux-text-muted">
                    Prerequisite · Ch.{prevCh.number}
                  </div>
                  <div className="text-xs font-bold ux-text-main truncate">{prevCh.title}</div>
                </div>
              </button>
            ) : (
              <div className="p-3 rounded-xl ux-inset text-xs ux-text-muted flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                <span>Starting Milestone</span>
              </div>
            )}

            {nextCh ? (
              <button
                type="button"
                onClick={() => onInspectChapter(nextCh.id)}
                className="p-3 rounded-xl ux-inset-interactive text-left flex items-center justify-between gap-2 min-w-0"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase ux-text-muted">
                    Unlocks Next · Ch.{nextCh.number}
                  </div>
                  <div className="text-xs font-bold ux-text-main truncate">{nextCh.title}</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 ux-text-muted shrink-0" />
              </button>
            ) : (
              <div className="p-3 rounded-xl ux-inset text-xs ux-text-muted flex items-center gap-2">
                <Trophy className="w-3.5 h-3.5" style={{ color: 'var(--positive-badge)' }} />
                <span>Final Mastery Capstone!</span>
              </div>
            )}
          </div>

          {/* Interactive Step Outline */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider ux-text-muted">
                Inside This Milestone — Click Any Step to Launch
              </span>
              <span className="text-[10px] font-mono ux-text-muted">
                #/{chapter.id}/1..{chapter.steps.length}
              </span>
            </div>

            {chapter.variantAnchors && chapter.variantAnchors.length > 1 ? (
              <div className="space-y-3">
                {chapter.variantAnchors.map((anchor, vIdx) => {
                  const varSteps = chapter.steps.filter(
                    (s) => s.variantId === anchor.variantId
                  );
                  const varDone = !!completedChecks[anchor.checkKey];
                  return (
                    <div key={anchor.variantId} className="p-3.5 rounded-xl ux-inset space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold ux-text-main">
                          {vIdx + 1}. {anchor.variantName}
                        </span>
                        {varDone && (
                          <span
                            className="inline-flex items-center gap-1 text-[10px] font-bold"
                            style={{ color: 'var(--positive-badge)' }}
                          >
                            <CheckCircle2 className="w-3 h-3" /> Mastered
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {varSteps.map((st) => (
                          <button
                            key={st.stepNum}
                            type="button"
                            onClick={() => onLaunchStep(chapter.id, st.stepNum)}
                            className="px-2.5 py-2 rounded-lg ux-card text-left text-[11px] font-semibold ux-text-main hover:opacity-85 flex items-center justify-between gap-1.5"
                          >
                            <span className="truncate">{st.stageLabel || st.label}</span>
                            <ChevronRight className="w-3 h-3 ux-text-muted shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-1.5">
                {chapter.steps.map((st) => {
                  const stepDone = st.checkKey && !!completedChecks[st.checkKey];
                  return (
                    <button
                      key={st.stepNum}
                      type="button"
                      onClick={() => onLaunchStep(chapter.id, st.stepNum)}
                      className="w-full p-3 rounded-xl ux-inset-interactive text-left flex items-start justify-between gap-3 group"
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="w-6 h-6 rounded-lg ux-card text-[11px] font-mono font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                          {st.stepNum}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold ux-text-main group-hover:underline">
                            {st.title || st.label}
                          </div>
                          {st.subtitle && (
                            <p className="text-[11px] ux-text-muted line-clamp-2 mt-0.5">
                              {st.subtitle}
                            </p>
                          )}
                          {(st.timeComplexity || st.spaceComplexity) && (
                            <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[10px] font-mono ux-text-muted">
                              {st.timeComplexity && (
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-2.5 h-2.5" style={{ color: 'var(--positive-badge)' }} />
                                  {st.timeComplexity.split(' ')[0]}
                                </span>
                              )}
                              {st.spaceComplexity && (
                                <span className="inline-flex items-center gap-1">
                                  <Cpu className="w-2.5 h-2.5" style={{ color: 'var(--accent-primary)' }} />
                                  {st.spaceComplexity.split(' ')[0]}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0 mt-0.5">
                        {stepDone && (
                          <CheckCircle2
                            className="w-3.5 h-3.5"
                            style={{ color: 'var(--positive-badge)' }}
                          />
                        )}
                        <ChevronRight className="w-4 h-4 ux-text-muted group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div
          className="p-4 border-t ux-inset flex items-center justify-between gap-2 shrink-0"
          style={{ borderColor: 'var(--border-card)' }}
        >
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-2 rounded-xl ux-card text-xs font-bold hover:opacity-85"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onLaunchStep(chapter.id, 1)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ux-btn-primary text-xs sm:text-sm font-extrabold"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Launch Chapter {chapter.number}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.aside>
    </div>
  );
}

/* ============================================================================
   MAIN INTERACTIVE OVERVIEW ROADMAP VIEW (UpSkill - Equip Better)
   ============================================================================ */
export default function HomeJourneyView({
  chapters = [],
  selectedLang = 'rust',
  onSelectLang,
  completedChecks = {},
  confidenceXp = 50,
  currentStreak = 0,
  rankInfo,
  lastLocation,
  onResume,
  onSelectChapterStep,
  onOpenSearch,
}) {
  const langMeta = LANGUAGE_META[selectedLang] || LANGUAGE_META.rust;
  const totalSteps = chapters.reduce((sum, ch) => sum + ch.steps.length, 0);

  const [selectedPart, setSelectedPart] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'todo' | 'done'
  const [layoutMode, setLayoutMode] = useState('roadmap'); // 'roadmap' | 'grid'
  const [collapsedSections, setCollapsedSections] = useState({});
  const [inspectedChapterId, setInspectedChapterId] = useState(null);
  const [hoveredChapterId, setHoveredChapterId] = useState(null);

  const [sheetSolvedCount, setSheetSolvedCount] = useState(() => {
    const t = loadProblemTracker();
    return FAANG_DSA_PROBLEMS.filter((p) => t[p.title]?.status === 'solved').length;
  });

  useEffect(() => {
    const sync = () => {
      const t = loadProblemTracker();
      setSheetSolvedCount(
        FAANG_DSA_PROBLEMS.filter((p) => t[p.title]?.status === 'solved').length
      );
    };
    window.addEventListener('cp-tracker-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('cp-tracker-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const chapterMetaMap = useMemo(() => {
    const map = {};
    let firstUnmasteredId = null;

    chapters.forEach((ch) => {
      const keys = ch.checkKeys || [];
      const done = keys.filter((k) => !!completedChecks[k]).length;
      const isMastered = keys.length > 0 && done === keys.length;
      const isStarted = done > 0 && !isMastered;
      if (!isMastered && !firstUnmasteredId) firstUnmasteredId = ch.id;
      map[ch.id] = { keysCount: keys.length, doneCount: done, isMastered, isStarted };
    });

    const allKeys = Array.from(new Set(chapters.flatMap((c) => c.checkKeys || [])));
    const totalDone = allKeys.filter((k) => !!completedChecks[k]).length;
    const globalPct = Math.round((totalDone / Math.max(1, allKeys.length)) * 100);

    return {
      byId: map,
      firstUnmasteredId: lastLocation?.chapterId || firstUnmasteredId || chapters[0]?.id,
      totalDone,
      totalKeys: allKeys.length,
      globalPct,
    };
  }, [chapters, completedChecks, lastLocation]);

  const partProgressMap = useMemo(() => {
    const res = {};
    ALGO_LAB_PARTS.forEach((part) => {
      const list = chapters.filter((c) => c.part === part);
      const keys = list.flatMap((c) => c.checkKeys || []);
      const done = keys.filter((k) => !!completedChecks[k]).length;
      const pct = keys.length > 0 ? Math.round((done / keys.length) * 100) : 0;
      res[part] = {
        chaptersCount: list.length,
        doneKeys: done,
        totalKeys: keys.length,
        pct,
        isComplete: keys.length > 0 && done === keys.length,
      };
    });
    return res;
  }, [chapters, completedChecks]);

  const inspectedChapterIdx = chapters.findIndex((c) => c.id === inspectedChapterId);
  const inspectedChapter = inspectedChapterIdx >= 0 ? chapters[inspectedChapterIdx] : null;
  const recommendedChapter =
    chapters.find((c) => c.id === chapterMetaMap.firstUnmasteredId) || chapters[0];

  // Dynamically resolve resume label against active language chapters (never stale when switching Rust/Java/Python!)
  const dynamicResumeLabel = useMemo(() => {
    if (!lastLocation?.chapterId) return 'Start Ch. 01 · Step 1';
    const ch = chapters.find((c) => c.id === lastLocation.chapterId);
    if (!ch) return 'Start Ch. 01 · Step 1';
    const step = Math.max(1, Math.min(ch.steps.length, lastLocation.stepNum || 1));
    return `Continue: Ch. ${ch.number} · ${ch.title} (${step}/${ch.steps.length})`;
  }, [lastLocation, chapters]);

  const handleLaunchFromOverlay = (chapterId, stepNum) => {
    setInspectedChapterId(null);
    onSelectChapterStep(chapterId, stepNum);
  };

  const toggleSectionCollapse = (partName) => {
    setCollapsedSections((prev) => ({ ...prev, [partName]: !prev[partName] }));
  };

  return (
    <motion.div
      key={selectedLang}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="space-y-7 min-w-0"
    >
      {/* =====================================================================
          1. HERO STUDIO HEADER — UpSkill - Equip Better
          ===================================================================== */}
      <header className="ux-panel p-5 sm:p-6 space-y-5 relative overflow-hidden">
        <div className="space-y-4 relative z-10">
          {/* Top Row: Mastery Ring + Full-Width Editorial Title & Subtitle */}
          <div className="flex items-start gap-4 min-w-0">
            <MasteryRing pct={chapterMetaMap.globalPct} />
            <div className="space-y-1.5 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                <span
                  className="font-extrabold uppercase tracking-wider"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  UpSkill - Equip Better · {chapters.length} Chapters · {totalSteps} Steps
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold ux-text-main tracking-tight leading-tight">
                Interactive Mastery Roadmap in{' '}
                <span style={{ color: 'var(--accent-primary)' }}>{langMeta.name}</span>
              </h1>
              <p className="text-xs sm:text-sm ux-text-body leading-relaxed max-w-3xl">
                Navigate 5 curated learning paths from core fundamentals to system architecture. Select any station on the constellation or click any milestone to inspect its steps &amp; prerequisites in an overlay.
              </p>
            </div>
          </div>

          {/* Balanced Action Row: Primary Continue CTA + Search + Language Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 pl-0 sm:pl-[72px]">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={onResume}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl ux-btn-primary text-xs sm:text-sm font-extrabold max-w-full min-w-0"
              >
                <Play className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{dynamicResumeLabel}</span>
              </button>
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl ux-inset-interactive text-xs font-bold shrink-0"
              >
                <Search className="w-3.5 h-3.5 ux-text-muted shrink-0" />
                <span>Search</span>
                <span className="hidden sm:inline ux-kbd">Ctrl K</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-[11px] font-semibold ux-text-muted mr-0.5 hidden sm:inline">
                Language:
              </span>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => onSelectLang(lang.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${
                    lang.id === selectedLang ? 'ux-btn-primary' : 'ux-inset-interactive'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Telemetry Strip */}
        <div
          className="pt-4 border-t flex flex-wrap items-center gap-2 text-xs font-mono relative z-10"
          style={{ borderColor: 'var(--border-card)' }}
        >
          <span className="px-2.5 py-1 rounded-lg ux-inset inline-flex items-center gap-1.5 font-bold ux-text-main">
            <Trophy className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            {rankInfo.title} · {confidenceXp} XP
          </span>
          <span className="px-2.5 py-1 rounded-lg ux-inset inline-flex items-center gap-1.5 font-bold ux-text-main">
            <Flame className="w-3.5 h-3.5" style={{ color: '#D97706' }} />
            {currentStreak}d Streak
          </span>
          <button
            type="button"
            onClick={() => onSelectChapterStep('dsa-sheet', 1)}
            className="px-2.5 py-1 rounded-lg ux-inset-interactive inline-flex items-center gap-1.5 font-bold ux-text-main"
          >
            <Target className="w-3.5 h-3.5" style={{ color: 'var(--positive-badge)' }} />
            <span>
              DSA Sheet: {sheetSolvedCount}/{FAANG_DSA_PROBLEMS.length}
            </span>
          </button>
        </div>
      </header>

      {/* =====================================================================
          2. BESPOKE ANIMATED CURVED METRO-CONSTELLATION ROADMAP HERO
          ===================================================================== */}
      <RoadmapMetroConstellation
        selectedPart={selectedPart}
        onSelectPart={setSelectedPart}
        partProgressMap={partProgressMap}
        chapters={chapters}
        onLaunchChapter={onSelectChapterStep}
      />

      {/* Recommended Next Milestone Banner */}
      {recommendedChapter && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="ux-panel px-4 py-3 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="relative flex h-3 w-3 shrink-0">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              />
              <span
                className="relative inline-flex rounded-full h-3 w-3"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              />
            </span>
            <div className="min-w-0">
              <div className="text-[10px] font-mono font-bold uppercase ux-text-muted">
                Recommended Next Milestone
              </div>
              <div className="text-xs sm:text-sm font-extrabold ux-text-main truncate">
                Ch. {recommendedChapter.number} · {recommendedChapter.title}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setInspectedChapterId(recommendedChapter.id)}
              className="px-3 py-1.5 rounded-xl ux-inset-interactive text-xs font-bold"
            >
              Open Overlay
            </button>
            <button
              type="button"
              onClick={() => onSelectChapterStep(recommendedChapter.id, 1)}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl ux-btn-primary text-xs font-extrabold"
            >
              <span>Jump In</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
          3. SLIDING LAYOUT-ID PATH FILTER BAR + VIEW TOGGLES
          ===================================================================== */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { key: 'All', label: 'All 5 Paths' },
            ...ROADMAP_STATIONS.map((s) => ({ key: s.part, label: `${s.num} · ${s.short}` })),
          ].map((tab) => {
            const active = selectedPart === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelectedPart(tab.key)}
                className="relative px-3 py-1.5 rounded-xl text-xs font-bold transition"
                style={{
                  color: active ? 'var(--accent-primary-fg)' : 'var(--text-body)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="upskillActivePathPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: 'All' },
            { id: 'todo', label: 'Remaining' },
            { id: 'done', label: 'Mastered ✓' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${
                statusFilter === f.id ? 'ux-badge-primary' : 'ux-inset-interactive'
              }`}
            >
              {f.label}
            </button>
          ))}

          <span className="ux-text-muted text-xs px-0.5">|</span>

          <button
            type="button"
            onClick={() => setLayoutMode('roadmap')}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${
              layoutMode === 'roadmap' ? 'ux-btn-primary' : 'ux-inset-interactive'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            <span>Path</span>
          </button>
          <button
            type="button"
            onClick={() => setLayoutMode('grid')}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${
              layoutMode === 'grid' ? 'ux-btn-primary' : 'ux-inset-interactive'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Matrix</span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          4. ANIMATED SHRINKABLE LEARNING PATH SECTIONS + MILESTONE OVERLAYS
          ===================================================================== */}
      <div className="space-y-6">
        {ROADMAP_STATIONS.filter(
          (st) => selectedPart === 'All' || selectedPart === st.part
        ).map((station) => {
          const StationIcon = station.icon;
          const partChapters = chapters.filter((ch) => {
            if (ch.part !== station.part) return false;
            const m = chapterMetaMap.byId[ch.id];
            if (statusFilter === 'done') return m?.isMastered;
            if (statusFilter === 'todo') return !m?.isMastered;
            return true;
          });

          if (partChapters.length === 0) return null;
          const prog = partProgressMap[station.part] || { pct: 0, totalKeys: 0 };
          const isCollapsed = !!collapsedSections[station.part];

          return (
            <motion.section
              key={station.part}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.28 }}
              className="space-y-3.5"
            >
              {/* Shrinkable Path Banner */}
              <button
                type="button"
                onClick={() => toggleSectionCollapse(station.part)}
                className="w-full ux-panel px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 text-left hover:opacity-95 transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl ux-badge-primary flex items-center justify-center shrink-0">
                    <StationIcon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                        PATH {station.num}
                      </span>
                      <h2 className="text-sm sm:text-base font-extrabold ux-text-main truncate">
                        {station.short}
                      </h2>
                    </div>
                    <p className="text-[11px] ux-text-muted truncate">{station.tagline}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {prog.totalKeys > 0 && (
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 rounded-full ux-inset overflow-hidden">
                        <motion.div
                          initial={false}
                          animate={{ width: `${prog.pct}%` }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: 'var(--positive-badge)' }}
                        />
                      </div>
                      <span className="text-[11px] font-mono font-bold ux-text-muted">
                        {prog.pct}%
                      </span>
                    </div>
                  )}
                  <span className="text-[11px] font-mono ux-text-muted">
                    {partChapters.length} {partChapters.length === 1 ? 'ch' : 'chs'}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 ux-text-muted transition-transform duration-200 ${
                      isCollapsed ? '-rotate-90' : ''
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {!isCollapsed && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    {layoutMode === 'roadmap' ? (
                      <div className="relative pl-5 sm:pl-8 pt-1 pb-1">
                        {/* Gradient Vertical Path Rail */}
                        <div
                          className="absolute left-[11px] sm:left-[17px] top-3 bottom-3 w-[2px] rounded-full"
                          style={{
                            background:
                              'linear-gradient(to bottom, var(--accent-primary), var(--positive-badge))',
                            opacity: 0.35,
                          }}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {partChapters.map((ch, idx) => {
                            const meta = chapterMetaMap.byId[ch.id] || {};
                            const isNext = ch.id === chapterMetaMap.firstUnmasteredId;
                            const isHovered = hoveredChapterId === ch.id;
                            const isRightCol = idx % 2 === 1;

                            return (
                              <motion.div
                                key={ch.id}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.22, delay: Math.min(idx * 0.03, 0.18) }}
                                whileHover={{ y: -3 }}
                                onMouseEnter={() => setHoveredChapterId(ch.id)}
                                onMouseLeave={() =>
                                  setHoveredChapterId((cur) => (cur === ch.id ? null : cur))
                                }
                                className="relative"
                              >
                                {/* Left Rail Beacon */}
                                <span
                                  className={`${
                                    isRightCol ? 'md:hidden' : ''
                                  } block absolute -left-[15px] sm:-left-[21px] top-6 w-3 h-3 rounded-full border-2 z-10`}
                                  style={{
                                    borderColor: 'var(--bg-card)',
                                    backgroundColor: meta.isMastered
                                      ? 'var(--positive-badge)'
                                      : isNext
                                      ? 'var(--accent-primary)'
                                      : 'var(--border-strong)',
                                  }}
                                />

                                {/* Winding Bridge Arrow on Desktop */}
                                {isRightCol && (
                                  <span
                                    className="hidden md:flex items-center justify-center absolute -left-[16px] top-5 w-4 h-4 rounded-full ux-card text-[10px] font-mono font-extrabold z-10"
                                    style={{ color: 'var(--accent-primary)' }}
                                    aria-hidden="true"
                                  >
                                    →
                                  </span>
                                )}

                                <div
                                  onClick={() => setInspectedChapterId(ch.id)}
                                  role="button"
                                  tabIndex={0}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                      e.preventDefault();
                                      setInspectedChapterId(ch.id);
                                    }
                                  }}
                                  className="ux-panel p-4 h-full flex flex-col justify-between gap-3 cursor-pointer transition relative overflow-hidden group"
                                  style={
                                    isNext
                                      ? {
                                          borderColor: 'var(--accent-primary)',
                                          boxShadow: '0 0 0 1px var(--accent-primary)',
                                        }
                                      : meta.isMastered
                                      ? { borderColor: 'var(--positive-badge)' }
                                      : undefined
                                  }
                                >
                                  {/* Animated Hover Step-Header Overlay */}
                                  <AnimatePresence>
                                    {isHovered && (
                                      <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 8 }}
                                        transition={{ duration: 0.15 }}
                                        className="hidden sm:flex absolute inset-x-0 bottom-0 px-3.5 py-2.5 backdrop-blur-md border-t items-center justify-between gap-2 z-10"
                                        style={{
                                          backgroundColor: 'var(--bg-card)',
                                          borderColor: 'var(--border-card)',
                                        }}
                                      >
                                        <span className="text-[11px] font-bold ux-text-main inline-flex items-center gap-1.5 truncate">
                                          <BookOpen
                                            className="w-3.5 h-3.5 shrink-0"
                                            style={{ color: 'var(--accent-primary)' }}
                                          />
                                          <span className="truncate">
                                            Preview {ch.steps.length} content headers
                                          </span>
                                        </span>
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            onSelectChapterStep(ch.id, 1);
                                          }}
                                          className="px-2.5 py-1 rounded-lg ux-btn-primary text-[10px] font-extrabold inline-flex items-center gap-1 shrink-0"
                                        >
                                          <span>Start</span>
                                          <Play className="w-2.5 h-2.5" />
                                        </button>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>

                                  <div className="space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                      <div className="flex items-center gap-2">
                                        <span
                                          className="px-2 py-0.5 rounded-md font-mono text-[11px] font-extrabold"
                                          style={{
                                            backgroundColor: meta.isMastered
                                              ? 'var(--positive-badge)'
                                              : isNext
                                              ? 'var(--accent-primary)'
                                              : 'var(--bg-inset)',
                                            color:
                                              meta.isMastered || isNext
                                                ? '#FFFFFF'
                                                : 'var(--accent-primary)',
                                          }}
                                        >
                                          {ch.number}
                                        </span>
                                        {isNext && (
                                          <span
                                            className="text-[10px] font-mono font-extrabold uppercase tracking-wider"
                                            style={{ color: 'var(--accent-primary)' }}
                                          >
                                            ● Next Up
                                          </span>
                                        )}
                                        {meta.isMastered && (
                                          <span
                                            className="inline-flex items-center gap-1 text-[10px] font-mono font-bold"
                                            style={{ color: 'var(--positive-badge)' }}
                                          >
                                            <CheckCircle2 className="w-3 h-3" /> Mastered
                                          </span>
                                        )}
                                      </div>

                                      <span className="font-mono text-[10px] ux-text-muted">
                                        {ch.steps.length} steps
                                      </span>
                                    </div>

                                    <h3 className="text-sm sm:text-base font-extrabold ux-text-main group-hover:underline">
                                      {ch.title}
                                    </h3>
                                    <p className="text-xs ux-text-body leading-relaxed line-clamp-2">
                                      {ch.shortDesc}
                                    </p>
                                  </div>

                                  <div
                                    className="pt-2.5 border-t flex items-center justify-between gap-2"
                                    style={{ borderColor: 'var(--border-card)' }}
                                  >
                                    <div className="flex items-center gap-1 overflow-hidden">
                                      {ch.steps.slice(0, 6).map((st) => (
                                        <span
                                          key={st.stepNum}
                                          className="w-2 h-2 rounded-full shrink-0"
                                          style={{
                                            backgroundColor:
                                              st.checkKey && completedChecks[st.checkKey]
                                                ? 'var(--positive-badge)'
                                                : 'var(--border-strong)',
                                            opacity:
                                              st.checkKey && completedChecks[st.checkKey] ? 1 : 0.45,
                                          }}
                                          title={st.label}
                                        />
                                      ))}
                                      {ch.steps.length > 6 && (
                                        <span className="text-[9px] font-mono ux-text-muted ml-0.5">
                                          +{ch.steps.length - 6}
                                        </span>
                                      )}
                                    </div>

                                    <span
                                      className="inline-flex items-center gap-1 text-[11px] font-bold shrink-0"
                                      style={{ color: 'var(--accent-primary)' }}
                                    >
                                      <Layers className="w-3 h-3" />
                                      <span>Overlay</span>
                                    </span>
                                  </div>
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      /* COMPACT MATRIX MODE */
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 pt-1">
                        {partChapters.map((ch) => {
                          const meta = chapterMetaMap.byId[ch.id] || {};
                          return (
                            <motion.button
                              key={ch.id}
                              type="button"
                              whileHover={{ y: -2 }}
                              onClick={() => setInspectedChapterId(ch.id)}
                              className="ux-panel p-4 text-left flex flex-col justify-between gap-3 transition group"
                            >
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className="font-mono text-xs font-extrabold"
                                    style={{ color: 'var(--accent-primary)' }}
                                  >
                                    {ch.number}
                                  </span>
                                  <div className="flex items-center gap-1.5">
                                    {meta.isMastered && (
                                      <CheckCircle2
                                        className="w-3.5 h-3.5"
                                        style={{ color: 'var(--positive-badge)' }}
                                      />
                                    )}
                                    <span className="font-mono text-[10px] ux-text-muted">
                                      {ch.steps.length} steps
                                    </span>
                                  </div>
                                </div>
                                <h3 className="text-sm font-extrabold ux-text-main group-hover:underline">
                                  {ch.title}
                                </h3>
                                <p className="text-xs ux-text-body leading-relaxed line-clamp-2">
                                  {ch.shortDesc}
                                </p>
                              </div>

                              <div
                                className="flex items-center justify-between pt-2 border-t text-[11px]"
                                style={{ borderColor: 'var(--border-card)' }}
                              >
                                <span className="font-mono ux-text-muted">#/{ch.id}/1</span>
                                <span
                                  className="inline-flex items-center gap-1 font-bold"
                                  style={{ color: 'var(--accent-primary)' }}
                                >
                                  <span>Inspect</span>
                                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                                </span>
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          );
        })}
      </div>

      {/* =====================================================================
          5. ANIMATED CHAPTER INSPECTOR SLIDE-OVER OVERLAY
          ===================================================================== */}
      <AnimatePresence>
        {inspectedChapter && (
          <ChapterInspectorOverlay
            chapter={inspectedChapter}
            chapterIdx={inspectedChapterIdx}
            chapters={chapters}
            selectedLang={selectedLang}
            completedChecks={completedChecks}
            onClose={() => setInspectedChapterId(null)}
            onInspectChapter={(id) => setInspectedChapterId(id)}
            onLaunchStep={handleLaunchFromOverlay}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
