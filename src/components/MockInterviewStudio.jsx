import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Eye,
  Sparkles,
  ExternalLink,
  Award,
  Building2,
  ClipboardCheck,
  AlertTriangle,
  Plus,
  Check,
  ArrowRight,
} from 'lucide-react';
import {
  FAANG_COMPANIES,
  FAANG_DSA_PROBLEMS,
  loadProblemTracker,
  saveProblemTracker,
  buildAiTutorPrompt,
} from '../data/faangSheetData';
import { LANGUAGE_META } from '../data/languageCurricula';
import { InlineText } from '../utils/renderInlineCode';

const ROUND_PRESETS = [
  {
    id: 'phone',
    title: '45m Phone Screen',
    minutes: 45,
    desc: '1 Easy/Medium Warmup + 1 Core Medium pattern',
    slots: [
      ['Easy', 'Medium'],
      ['Medium'],
    ],
  },
  {
    id: 'onsite',
    title: '60m Technical Onsite',
    minutes: 60,
    desc: '2 High-Frequency Mediums from distinct algorithm families',
    slots: [['Medium'], ['Medium']],
  },
  {
    id: 'oa',
    title: '60m Bar-Raiser / OA',
    minutes: 60,
    desc: '1 Medium + 1 Hard Senior Bar-Raiser problem',
    slots: [['Medium'], ['Hard']],
  },
];

const RUBRIC_CRITERIA = [
  {
    id: 'clarify',
    label: 'Clarification & Edge Cases',
    desc: 'Asked about constraints (N, negatives, empty input, duplicates) before coding.',
  },
  {
    id: 'pattern',
    label: 'Pattern & Optimal Complexity',
    desc: 'Identified the optimal Time/Space complexity instead of stalling on brute force.',
  },
  {
    id: 'code',
    label: 'Clean Idiomatic Implementation',
    desc: 'Wrote clean, readable code without major off-by-one or syntax bugs.',
  },
  {
    id: 'dryrun',
    label: 'Dry-Run Trace & Communication',
    desc: 'Walked through a concrete example line-by-line and caught bugs proactively.',
  },
];

function formatClock(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function pickMockProblems(company, preset, preferUnsolved) {
  const tracker = loadProblemTracker();
  const basePool =
    company === 'All Companies'
      ? FAANG_DSA_PROBLEMS
      : FAANG_DSA_PROBLEMS.filter((p) => p.companies.includes(company));

  const chosen = [];
  const usedIds = new Set();
  const usedPatterns = new Set();

  preset.slots.forEach((allowedDiffs) => {
    const scorePool = (source) =>
      source.filter((p) => allowedDiffs.includes(p.difficulty) && !usedIds.has(p.id));

    let candidates = scorePool(basePool);
    if (candidates.length === 0) candidates = scorePool(FAANG_DSA_PROBLEMS);

    // Prefer distinct patterns across the 2 problems
    const distinctPattern = candidates.filter((p) => !usedPatterns.has(p.patternLabel));
    if (distinctPattern.length > 0) candidates = distinctPattern;

    // Optionally prefer unsolved problems
    if (preferUnsolved) {
      const unsolved = candidates.filter(
        (p) => (tracker[p.title]?.status || 'todo') !== 'solved'
      );
      if (unsolved.length > 0) candidates = unsolved;
    }

    if (candidates.length > 0) {
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      chosen.push(pick);
      usedIds.add(pick.id);
      usedPatterns.add(pick.patternLabel);
    }
  });

  return chosen;
}

export default function MockInterviewStudio({
  selectedLang = 'rust',
  onJumpAlgorithm,
  onRecordActivity,
  onEarnXp,
}) {
  const langMeta = LANGUAGE_META[selectedLang] || LANGUAGE_META.rust;

  const [phase, setPhase] = useState('setup'); // 'setup' | 'active' | 'debrief'
  const [selectedCompany, setSelectedCompany] = useState('All Companies');
  const [selectedPresetId, setSelectedPresetId] = useState('phone');
  const [preferUnsolved, setPreferUnsolved] = useState(true);

  const [mockProblems, setMockProblems] = useState([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(45 * 60);
  const [totalSeconds, setTotalSeconds] = useState(45 * 60);
  const [isRunning, setIsRunning] = useState(false);

  // Per-problem state during mock
  const [hintTier, setHintTier] = useState({}); // { [id]: 0 | 1 | 2 | 3 }
  const [scratchpads, setScratchpads] = useState({});
  const [solvedInMock, setSolvedInMock] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  // Debrief scorecard (1..4 each)
  const [scores, setScores] = useState({ clarify: 3, pattern: 3, code: 3, dryrun: 3 });
  const [debriefSubmitted, setDebriefSubmitted] = useState(false);

  const currentPreset =
    ROUND_PRESETS.find((r) => r.id === selectedPresetId) || ROUND_PRESETS[0];

  // Live countdown timer
  useEffect(() => {
    if (phase !== 'active' || !isRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [phase, isRunning]);

  const startMock = () => {
    const picked = pickMockProblems(selectedCompany, currentPreset, preferUnsolved);
    const secs = currentPreset.minutes * 60;
    setMockProblems(picked);
    setActiveIdx(0);
    setSecondsLeft(secs);
    setTotalSeconds(secs);
    setIsRunning(true);
    setHintTier({});
    setScratchpads({});
    setSolvedInMock({});
    setDebriefSubmitted(false);
    setPhase('active');
    if (onRecordActivity) onRecordActivity();
  };

  const toggleSolvedInMock = (prob) => {
    const nextVal = !solvedInMock[prob.id];
    setSolvedInMock((prev) => ({ ...prev, [prob.id]: nextVal }));

    // Sync directly to the shared FAANG problem tracker!
    const tracker = loadProblemTracker();
    const cur = tracker[prob.title] || { status: 'todo', revise: false, note: '' };
    tracker[prob.title] = {
      ...cur,
      status: nextVal ? 'solved' : 'attempted',
      xpAwarded: cur.xpAwarded || nextVal,
      updatedAt: Date.now(),
    };
    saveProblemTracker(tracker);
    window.dispatchEvent(new Event('cp-tracker-updated'));
  };

  const handleCopyPrompt = (prob) => {
    const prompt = buildAiTutorPrompt(prob, selectedLang);
    navigator.clipboard?.writeText(prompt).catch(() => {});
    setCopiedId(prob.id);
    setTimeout(() => setCopiedId((c) => (c === prob.id ? null : c)), 2000);
  };

  const totalHintsUsed = useMemo(
    () => Object.values(hintTier).reduce((sum, v) => sum + v, 0),
    [hintTier]
  );

  const avgScore = useMemo(() => {
    const vals = Object.values(scores);
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }, [scores]);

  const verdict = useMemo(() => {
    if (avgScore >= 3.5) return { label: 'Strong Hire', color: 'var(--positive-badge)' };
    if (avgScore >= 2.75) return { label: 'Hire', color: 'var(--accent-primary)' };
    if (avgScore >= 2.0) return { label: 'Lean Hire — Polish Edge Cases', color: '#D97706' };
    return { label: 'Needs Pattern Drill', color: 'var(--danger-badge)' };
  }, [avgScore]);

  const submitDebrief = () => {
    // Merge scratchpad notes into persistent problem notes!
    const tracker = loadProblemTracker();
    let changed = false;
    mockProblems.forEach((p) => {
      const txt = (scratchpads[p.id] || '').trim();
      if (txt) {
        const cur = tracker[p.title] || { status: 'attempted', revise: false, note: '' };
        const mergedNote = cur.note ? `${cur.note}\n[Mock] ${txt}` : `[Mock] ${txt}`;
        tracker[p.title] = { ...cur, note: mergedNote };
        changed = true;
      }
    });
    if (changed) {
      saveProblemTracker(tracker);
      window.dispatchEvent(new Event('cp-tracker-updated'));
    }

    if (!debriefSubmitted) {
      setDebriefSubmitted(true);
      if (onRecordActivity) onRecordActivity();
      if (onEarnXp) onEarnXp(100, `Mock Interview Complete (${verdict.label})`);
    }
  };

  // =========================================================================
  // PHASE 1: MOCK INTERVIEW SETUP
  // =========================================================================
  if (phase === 'setup') {
    return (
      <div className="space-y-5 min-w-0">
        <div className="ux-panel p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div
                className="text-[11px] font-mono font-bold uppercase tracking-wider"
                style={{ color: 'var(--accent-primary)' }}
              >
                Timed Mock Interview Simulator · {langMeta.name}
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold ux-text-main">
                Configure Your Mock Round
              </h2>
              <p className="text-xs sm:text-sm ux-text-body max-w-2xl">
                Draw 2 real company-tagged problems from distinct algorithm families under an authentic countdown clock, unlock progressive hints only when stuck, and score yourself on the technical hiring rubric (+100 XP).
              </p>
            </div>
          </div>

          {/* 1. Round Format Cards */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider ux-text-muted">
              1. Select Interview Format
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {ROUND_PRESETS.map((preset) => {
                const active = preset.id === selectedPresetId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedPresetId(preset.id)}
                    className={`p-4 rounded-xl text-left space-y-1.5 transition ${
                      active ? 'ux-nav-item-active' : 'ux-inset-interactive'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold">{preset.title}</span>
                      <span className="px-2 py-0.5 rounded-md ux-card text-[10px] font-mono font-bold">
                        {preset.minutes}m
                      </span>
                    </div>
                    <p className="text-xs opacity-80 leading-relaxed">{preset.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Target Company Pills */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ux-text-muted">
              <Building2 className="w-3.5 h-3.5" />
              <span>2. Target Company Pool</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['All Companies', ...FAANG_COMPANIES].map((comp) => {
                const active = selectedCompany === comp;
                return (
                  <button
                    key={comp}
                    type="button"
                    onClick={() => setSelectedCompany(comp)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      active ? 'ux-btn-primary' : 'ux-inset-interactive'
                    }`}
                  >
                    {comp}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Preferences + Start CTA */}
          <div
            className="pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={{ borderColor: 'var(--border-card)' }}
          >
            <label className="inline-flex items-center gap-2.5 text-xs font-semibold ux-text-body cursor-pointer select-none">
              <input
                type="checkbox"
                checked={preferUnsolved}
                onChange={(e) => setPreferUnsolved(e.target.checked)}
                className="w-4 h-4 rounded accent-current"
              />
              <span>Prioritize problems I haven&apos;t solved yet</span>
            </label>

            <button
              type="button"
              onClick={startMock}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl ux-btn-primary text-sm font-extrabold"
            >
              <Timer className="w-4 h-4" />
              <span>Start {currentPreset.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PHASE 2: ACTIVE TIMED INTERVIEW STAGE
  // =========================================================================
  if (phase === 'active') {
    const activeProb = mockProblems[activeIdx] || mockProblems[0];
    const curTier = activeProb ? hintTier[activeProb.id] || 0 : 0;
    const isUrgent = secondsLeft <= 300;
    const isWarn = secondsLeft > 300 && secondsLeft <= 600;
    const elapsedPct = Math.min(
      100,
      Math.round(((totalSeconds - secondsLeft) / Math.max(1, totalSeconds)) * 100)
    );

    return (
      <div className="space-y-5 min-w-0">
        {/* Sticky Live Timer Bar */}
        <div className="ux-panel p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="px-3 py-1.5 rounded-xl ux-inset font-mono text-lg sm:text-xl font-extrabold flex items-center gap-2"
                style={{
                  color: isUrgent
                    ? 'var(--danger-badge)'
                    : isWarn
                    ? '#D97706'
                    : 'var(--accent-primary)',
                }}
              >
                <Timer className="w-4 h-4" />
                <span>{formatClock(secondsLeft)}</span>
              </div>
              <div>
                <div className="text-xs font-extrabold ux-text-main">
                  {selectedCompany} · {currentPreset.title}
                </div>
                <div className="text-[11px] ux-text-muted font-mono">
                  {Object.values(solvedInMock).filter(Boolean).length}/{mockProblems.length} solved ·{' '}
                  {totalHintsUsed} hints unlocked
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg ux-inset-interactive text-xs font-bold"
              >
                {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isRunning ? 'Pause' : 'Resume'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSecondsLeft((s) => s + 300);
                  setTotalSeconds((t) => t + 300);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg ux-inset-interactive text-xs font-bold"
                title="Add 5 minutes"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>5m</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsRunning(false);
                  setPhase('debrief');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg ux-btn-primary text-xs font-bold"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>Finish &amp; Grade</span>
              </button>
            </div>
          </div>

          <div className="w-full h-1.5 rounded-full ux-inset overflow-hidden">
            <div
              className="h-full transition-all duration-500"
              style={{
                width: `${100 - elapsedPct}%`,
                backgroundColor: isUrgent
                  ? 'var(--danger-badge)'
                  : isWarn
                  ? '#D97706'
                  : 'var(--positive-badge)',
              }}
            />
          </div>
        </div>

        {/* Problem Switcher Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {mockProblems.map((p, idx) => {
            const isCur = idx === activeIdx;
            const isDone = !!solvedInMock[p.id];
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`p-3.5 rounded-xl text-left flex items-center justify-between gap-2 transition ${
                  isCur ? 'ux-nav-item-active' : 'ux-panel hover:opacity-90'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-mono font-bold uppercase opacity-75">
                    Question {idx + 1} · {p.difficulty}
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold truncate">{p.title}</div>
                </div>
                {isDone && (
                  <CheckCircle2
                    className="w-4 h-4 shrink-0"
                    style={{ color: 'var(--positive-badge)' }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Problem Workspace */}
        {activeProb && (
          <motion.div
            key={activeProb.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="ux-panel p-5 sm:p-6 space-y-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded-md ux-badge-primary font-bold">
                    {activeProb.platform}
                  </span>
                  <span
                    className="font-extrabold"
                    style={{
                      color:
                        activeProb.difficulty === 'Easy'
                          ? 'var(--positive-badge)'
                          : activeProb.difficulty === 'Hard'
                          ? 'var(--danger-badge)'
                          : 'var(--accent-primary)',
                    }}
                  >
                    {activeProb.difficulty}
                  </span>
                  <span className="ux-text-muted">•</span>
                  <span className="ux-text-muted">{activeProb.companies.slice(0, 3).join(', ')}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold ux-text-main">
                  {activeProb.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleSolvedInMock(activeProb)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    solvedInMock[activeProb.id] ? 'ux-btn-primary' : 'ux-inset-interactive'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{solvedInMock[activeProb.id] ? 'Marked Solved ✓' : 'Mark Solved'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyPrompt(activeProb)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl ux-inset-interactive text-xs font-bold"
                >
                  {copiedId === activeProb.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" style={{ color: 'var(--positive-badge)' }} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                      <span>AI Coach Prompt</span>
                    </>
                  )}
                </button>

                <a
                  href={activeProb.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl ux-btn-primary text-xs font-bold"
                >
                  <span>Open Problem</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Progressive Interviewer Hint Unlocker */}
            <div className="p-4 rounded-xl ux-inset space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-extrabold ux-text-main flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" style={{ color: '#D97706' }} />
                  <span>Progressive Interviewer Hints ({curTier}/3 unlocked)</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {curTier < 3 && (
                    <button
                      type="button"
                      onClick={() =>
                        setHintTier((prev) => ({
                          ...prev,
                          [activeProb.id]: Math.min(3, (prev[activeProb.id] || 0) + 1),
                        }))
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ux-card text-[11px] font-bold hover:opacity-85"
                    >
                      <Eye className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                      <span>
                        {curTier === 0
                          ? 'Hint 1: Pattern Family'
                          : curTier === 1
                          ? 'Hint 2: Target Complexity'
                          : 'Hint 3: Core Key Idea'}
                      </span>
                    </button>
                  )}
                  {curTier >= 1 && onJumpAlgorithm && (
                    <button
                      type="button"
                      onClick={() =>
                        onJumpAlgorithm(activeProb.approachId, activeProb.variantId)
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ux-badge-primary text-[11px] font-bold"
                    >
                      <Play className="w-3 h-3" />
                      <span>Open Pattern Visualizer</span>
                    </button>
                  )}
                </div>
              </div>

              {curTier === 0 ? (
                <p className="text-xs ux-text-muted">
                  Try spending 5–8 minutes spotting the constraint &amp; invariant yourself before requesting a nudge.
                </p>
              ) : (
                <div className="space-y-2 text-xs">
                  {curTier >= 1 && (
                    <div className="p-2.5 rounded-lg ux-card">
                      <strong style={{ color: 'var(--accent-primary)' }}>1. Pattern Family: </strong>
                      <span className="ux-text-main font-bold">{activeProb.patternLabel}</span>
                    </div>
                  )}
                  {curTier >= 2 && (
                    <div className="p-2.5 rounded-lg ux-card">
                      <strong style={{ color: 'var(--positive-badge)' }}>
                        2. Target Complexity:{' '}
                      </strong>
                      <span className="font-mono font-bold ux-text-main">
                        {activeProb.targetComplexity}
                      </span>
                    </div>
                  )}
                  {curTier >= 3 && (
                    <div className="p-2.5 rounded-lg ux-editorial-quote ux-text-main leading-relaxed">
                      <strong style={{ color: 'var(--accent-primary)' }}>3. Key Idea: </strong>
                      <InlineText text={activeProb.hint1} />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Interview Scratchpad */}
            <div className="space-y-1.5">
              <label
                htmlFor="mock-scratchpad"
                className="text-[11px] font-bold uppercase tracking-wider ux-text-muted"
              >
                Interview Scratchpad ({langMeta.name} Approach, Edge Cases &amp; Dry Run)
              </label>
              <textarea
                id="mock-scratchpad"
                rows={5}
                value={scratchpads[activeProb.id] || ''}
                onChange={(e) =>
                  setScratchpads((prev) => ({ ...prev, [activeProb.id]: e.target.value }))
                }
                placeholder={`1. Clarify N bounds & edge cases (empty, single item, duplicates, negative values)...\n2. Brute force vs Optimal invariant...\n3. ${langMeta.name} data structures & dry-run trace...`}
                className="w-full rounded-xl ux-inset px-3.5 py-2.5 text-xs sm:text-sm font-mono ux-text-main focus:outline-none resize-y"
              />
              <div className="text-[11px] ux-text-muted">
                Tip: Notes written here are automatically appended to your Curated Sheet problem notes when you submit the debrief!
              </div>
            </div>
          </motion.div>
        )}
      </div>
    );
  }

  // =========================================================================
  // PHASE 3: HIRING RUBRIC SELF-SCORECARD & DEBRIEF
  // =========================================================================
  const timeSpentSecs = Math.max(0, totalSeconds - secondsLeft);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="ux-panel p-5 sm:p-6 space-y-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider ux-text-muted">
            Post-Interview Debrief · {selectedCompany}
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold ux-text-main">
            Hiring Rubric Self-Scorecard
          </h2>
          <p className="text-xs sm:text-sm ux-text-body">
            Time used: <strong className="font-mono">{formatClock(timeSpentSecs)}</strong> · Hints
            unlocked: <strong className="font-mono">{totalHintsUsed}</strong> · Problems solved:{' '}
            <strong className="font-mono">
              {Object.values(solvedInMock).filter(Boolean).length}/{mockProblems.length}
            </strong>
          </p>
        </div>

        <div className="px-4 py-2.5 rounded-xl ux-inset text-right">
          <div className="text-[10px] font-bold uppercase tracking-wider ux-text-muted">
            Simulated Signal
          </div>
          <div className="text-base sm:text-lg font-extrabold" style={{ color: verdict.color }}>
            {verdict.label}
          </div>
          <div className="text-[11px] font-mono ux-text-muted">
            Avg {avgScore.toFixed(2)} / 4.00
          </div>
        </div>
      </div>

      {/* Rubric Rating Rows */}
      <div className="space-y-3">
        {RUBRIC_CRITERIA.map((crit) => {
          const val = scores[crit.id];
          return (
            <div
              key={crit.id}
              className="p-4 rounded-xl ux-inset flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-0.5 max-w-xl">
                <div className="text-xs sm:text-sm font-extrabold ux-text-main">{crit.label}</div>
                <div className="text-xs ux-text-muted">{crit.desc}</div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {[1, 2, 3, 4].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => setScores((prev) => ({ ...prev, [crit.id]: rating }))}
                    className={`w-9 h-9 rounded-lg text-xs font-mono font-extrabold transition ${
                      val === rating ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
                    }`}
                  >
                    {rating}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Review Links to Pattern Visualizers */}
      <div className="space-y-2">
        <div className="text-[11px] font-bold uppercase tracking-wider ux-text-muted">
          Review the Visual Labs for This Round&apos;s Problems
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {mockProblems.map((p) => (
            <div
              key={p.id}
              className="p-3.5 rounded-xl ux-inset flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-xs font-extrabold ux-text-main truncate">{p.title}</div>
                <div className="text-[11px] font-mono ux-text-muted">
                  {p.patternLabel} · {p.targetComplexity}
                </div>
              </div>
              {onJumpAlgorithm && (
                <button
                  type="button"
                  onClick={() => onJumpAlgorithm(p.approachId, p.variantId)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg ux-card text-[11px] font-bold shrink-0 hover:opacity-85"
                >
                  <Play className="w-3 h-3" style={{ color: 'var(--accent-primary)' }} />
                  <span>Visual Lab</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Submit + Restart Buttons */}
      <div
        className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
        style={{ borderColor: 'var(--border-card)' }}
      >
        <button
          type="button"
          onClick={() => setPhase('setup')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl ux-inset-interactive text-xs font-bold"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>New Mock Round</span>
        </button>

        <button
          type="button"
          onClick={submitDebrief}
          disabled={debriefSubmitted}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ux-btn-primary text-xs sm:text-sm font-extrabold disabled:opacity-65"
        >
          <Award className="w-4 h-4" />
          <span>
            {debriefSubmitted ? 'Debrief Saved & +100 XP Awarded ✓' : 'Save Notes & Claim +100 XP'}
          </span>
        </button>
      </div>
    </motion.div>
  );
}
