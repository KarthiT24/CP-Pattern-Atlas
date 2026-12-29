import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Sliders,
  Sparkles,
  CornerDownLeft,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Target,
  Flame,
  Code2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PRESET_CONFIGS, generateSteps } from '../data/visualizerSteps';
import { DOMAIN_DISTRACTORS } from '../data/extraVisualizerSteps';
import { PSEUDOCODE_SPECS } from '../data/pseudocodeTraces';
import { useAudioNarration } from '../context/AudioNarrationContext';
import { InlineText } from '../utils/renderInlineCode';

const POINTER_STYLES = {
  L: { backgroundColor: 'var(--accent-primary)', color: '#ffffff' },
  R: { backgroundColor: '#D97706', color: '#ffffff' },
  Mid: { backgroundColor: '#9333EA', color: '#ffffff' },
  Ans: { backgroundColor: 'var(--positive-badge)', color: '#ffffff' },
  Optimal: { backgroundColor: 'var(--positive-badge)', color: '#ffffff' },
  Slow: { backgroundColor: 'var(--positive-badge)', color: '#ffffff' },
  Fast: { backgroundColor: 'var(--danger-badge)', color: '#ffffff' },
  Write: { backgroundColor: '#0284C7', color: '#ffffff' },
  Read: { backgroundColor: '#7C3AED', color: '#ffffff' },
  Scan: { backgroundColor: 'var(--accent-primary)', color: '#ffffff' },
  i: { backgroundColor: 'var(--accent-primary)', color: '#ffffff' },
  idx: { backgroundColor: 'var(--accent-primary)', color: '#ffffff' },
  u: { backgroundColor: 'var(--accent-primary)', color: '#ffffff' },
  v: { backgroundColor: '#D97706', color: '#ffffff' },
  p: { backgroundColor: 'var(--accent-primary)', color: '#ffffff' },
  w: { backgroundColor: 'var(--accent-primary)', color: '#ffffff' },
  src: { backgroundColor: 'var(--positive-badge)', color: '#ffffff' },
  Front: { backgroundColor: 'var(--positive-badge)', color: '#ffffff' },
  Pop: { backgroundColor: 'var(--accent-primary)', color: '#ffffff' },
  Pick: { backgroundColor: 'var(--positive-badge)', color: '#ffffff' },
  Skip: { backgroundColor: 'var(--danger-badge)', color: '#ffffff' },
  Match: { backgroundColor: 'var(--positive-badge)', color: '#ffffff' },
};

export default function AlgorithmVisualizer({ variantId, onEarnXp }) {
  const preset = PRESET_CONFIGS[variantId] || PRESET_CONFIGS['opposite-ends'];

  const [arrayInput, setArrayInput] = useState(preset.defaultArray.join(', '));
  const [targetInput, setTargetInput] = useState(String(preset.defaultTarget));
  const [activeTarget, setActiveTarget] = useState(preset.defaultTarget);
  const [steps, setSteps] = useState(() =>
    generateSteps(variantId, preset.defaultArray, preset.defaultTarget)
  );
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1100);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [showSyncedCode, setShowSyncedCode] = useState(true);

  // Interactive "Predict Next Step" Challenge Mode
  const [predictMode, setPredictMode] = useState(false);
  const [streak, setStreak] = useState(0);
  const [predictionFeedback, setPredictionFeedback] = useState(null);

  // Audio Narration & Narration-Synced Auto-Play
  const {
    voiceEnabled,
    isSpeaking,
    isPaused,
    rate,
    cycleRate,
    speak,
    stop,
    enableVoiceAndSpeak,
    disableVoice,
    playSfx,
  } = useAudioNarration();

  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;
  const lastSpokenStepKeyRef = useRef('');
  const advanceTimerRef = useRef(null);

  // Algo-Lab-style Keyboard Shortcuts (← Prev, → Next, Space Play/Pause, R Reset)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIsPlaying(false);
        setCurrentStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIsPlaying(false);
        setCurrentStepIdx((prev) => Math.max(0, prev - 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        setPredictMode(false);
        setIsPlaying((p) => !p);
      } else if (e.key.toLowerCase() === 'r') {
        setIsPlaying(false);
        setCurrentStepIdx(0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [steps.length]);

  // Reset when variant changes
  useEffect(() => {
    const cfg = PRESET_CONFIGS[variantId] || PRESET_CONFIGS['opposite-ends'];
    setArrayInput(cfg.defaultArray.join(', '));
    setTargetInput(String(cfg.defaultTarget));
    setActiveTarget(cfg.defaultTarget);
    const newSteps = generateSteps(variantId, cfg.defaultArray, cfg.defaultTarget);
    setSteps(newSteps);
    setCurrentStepIdx(0);
    setIsPlaying(false);
    setPredictionFeedback(null);
  }, [variantId]);

  // Playback interval (Silent timed mode vs Narration-Synced Voice Auto-Play!)
  useEffect(() => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }

    if (predictMode) return;
    const activeStep = steps[currentStepIdx];
    if (!activeStep) return;

    // A) SILENT MODE: classic speedMs timer
    if (!voiceEnabled) {
      if (!isPlaying) return;
      if (currentStepIdx >= steps.length - 1) {
        setIsPlaying(false);
        return;
      }
      const timer = setTimeout(() => {
        setCurrentStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
      }, speedMs);
      return () => clearTimeout(timer);
    }

    // B) VOICE NARRATION MODE: speak step changes & sync Auto-Play to utterance completion!
    const stepKey = `${variantId}-${currentStepIdx}-${steps.length}`;
    const isNewStep = lastSpokenStepKeyRef.current !== stepKey;
    // If voice was just toggled on via the Page Header (already speaking step overview), don't cut it off until user steps or presses Play!
    if (isNewStep && !isPlaying && isSpeaking && lastSpokenStepKeyRef.current === '') {
      lastSpokenStepKeyRef.current = stepKey;
      return;
    }
    const shouldSpeak = isNewStep || (isPlaying && !isSpeaking);

    if (!shouldSpeak) return;
    lastSpokenStepKeyRef.current = stepKey;

    const script = `Step ${currentStepIdx + 1} of ${steps.length}. ${
      activeStep.actionTitle || ''
    }. ${activeStep.reasoning || ''}`;

    speak(script, {
      title: `${preset.title} · Step ${currentStepIdx + 1}/${steps.length}`,
      sfx: currentStepIdx === steps.length - 1 ? 'success' : 'step',
      onEnd: () => {
        if (!isPlayingRef.current) return;
        if (currentStepIdx < steps.length - 1) {
          advanceTimerRef.current = setTimeout(() => {
            if (isPlayingRef.current) {
              setCurrentStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
            }
          }, 420);
        } else {
          setIsPlaying(false);
        }
      },
    });

    return () => {
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }
    };
  }, [
    isPlaying,
    predictMode,
    voiceEnabled,
    currentStepIdx,
    steps,
    variantId,
    speedMs,
    preset.title,
    speak,
  ]);

  // Reset spoken step key when voice is turned off; stop speech on unmount
  useEffect(() => {
    if (!voiceEnabled) {
      lastSpokenStepKeyRef.current = '';
    }
  }, [voiceEnabled]);

  useEffect(() => {
    return () => stop();
  }, [stop]);

  const handleApplyCustom = (e) => {
    e.preventDefault();
    const parsedArr = arrayInput
      .split(',')
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !Number.isNaN(n))
      .slice(0, 12);

    if (parsedArr.length < 2) return;
    const parsedTarget = parseInt(targetInput, 10);
    const validTarget = Number.isNaN(parsedTarget) ? preset.defaultTarget : parsedTarget;

    setActiveTarget(validTarget);
    const newSteps = generateSteps(variantId, parsedArr, validTarget);
    setSteps(newSteps);
    setCurrentStepIdx(0);
    setIsPlaying(false);
    setPredictionFeedback(null);
  };

  const handleResetToPreset = () => {
    setArrayInput(preset.defaultArray.join(', '));
    setTargetInput(String(preset.defaultTarget));
    setActiveTarget(preset.defaultTarget);
    const newSteps = generateSteps(variantId, preset.defaultArray, preset.defaultTarget);
    setSteps(newSteps);
    setCurrentStepIdx(0);
    setIsPlaying(false);
    setPredictionFeedback(null);
  };

  const step = steps[currentStepIdx] || steps[0];
  const nextStep = currentStepIdx < steps.length - 1 ? steps[currentStepIdx + 1] : null;
  const pseudoSpec = PSEUDOCODE_SPECS[variantId] || null;
  const activeCodeLine = pseudoSpec
    ? pseudoSpec.pickLine(step, currentStepIdx, steps.length)
    : -1;

  // Build 3 context-aware multiple-choice options for "Predict Next Step" mode
  const predictionOptions = useMemo(() => {
    if (!nextStep) return [];
    const correctTitle = nextStep.actionTitle;
    const domainPool = DOMAIN_DISTRACTORS[variantId] || [
      'Move Left Pointer / Shrink Window (L++)',
      'Move Right Pointer / Discard Right Half (R--)',
      'Record Optimal Answer & Terminate Loop',
      'Skip Current Element & Continue Scanning',
    ];
    // Combine real domain-specific distractors with other steps from the same trace for maximum realism
    const distractors = domainPool.filter(
      (d) => d.toLowerCase() !== correctTitle.toLowerCase()
    );

    const opts = [
      { label: correctTitle, isCorrect: true },
      { label: distractors[currentStepIdx % distractors.length], isCorrect: false },
      { label: distractors[(currentStepIdx + 1) % distractors.length], isCorrect: false },
    ];
    // Deterministic shuffle based on step index
    return opts.sort(
      (a, b) =>
        ((a.label.length + currentStepIdx) % 3) -
        ((b.label.length + currentStepIdx) % 3)
    );
  }, [nextStep, currentStepIdx, variantId]);

  const handlePredictChoice = (opt) => {
    if (opt.isCorrect) {
      playSfx('success');
      setStreak((s) => s + 1);
      setPredictionFeedback({
        correct: true,
        msg: `Spot on! +15 Confidence XP! Advancing to Step ${currentStepIdx + 2}...`,
      });
      if (onEarnXp) onEarnXp(15);
      setTimeout(() => {
        setCurrentStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
        setPredictionFeedback(null);
      }, 650);
    } else {
      playSfx('warn');
      setStreak(0);
      setPredictionFeedback({
        correct: false,
        msg: 'Not quite! Check the current metric comparison above and try again!',
      });
    }
  };

  const handleToggleVisualizerVoice = () => {
    if (voiceEnabled) {
      disableVoice();
    } else {
      const st = steps[currentStepIdx];
      const script = st
        ? `Step ${currentStepIdx + 1} of ${steps.length}. ${st.actionTitle || ''}. ${st.reasoning || ''}`
        : preset.description;
      lastSpokenStepKeyRef.current = `${variantId}-${currentStepIdx}-${steps.length}`;
      enableVoiceAndSpeak(
        script,
        `${preset.title} · Step ${currentStepIdx + 1}/${steps.length}`
      );
    }
  };

  return (
    <div className="ux-panel overflow-hidden">
      {/* Compact Studio Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2.5 px-3.5 sm:px-5 py-3 border-b ux-inset"
        style={{ borderColor: 'var(--border-card)' }}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm sm:text-base font-extrabold ux-text-main truncate">
              {preset.title}
            </h3>
            <span className="px-2 py-0.5 rounded-md ux-card text-[11px] font-mono font-bold ux-text-muted shrink-0">
              {currentStepIdx + 1} / {steps.length}
            </span>
            {streak > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-extrabold ux-callout-warn shrink-0">
                <Flame className="w-3 h-3" /> {streak} streak
              </span>
            )}
          </div>
          <p className="text-xs ux-text-muted mt-0.5 line-clamp-1"><InlineText text={preset.description} /></p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleToggleVisualizerVoice}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
              voiceEnabled ? 'ux-btn-primary' : 'ux-card hover:opacity-90'
            }`}
            title={
              voiceEnabled
                ? 'Mute Audio Walkthrough'
                : 'Enable Guided Voice Narration (Auto-Play syncs to voice!)'
            }
          >
            {voiceEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 ux-text-muted" />
            )}
            <span>{voiceEnabled ? 'Voice: ON' : 'Voice'}</span>
          </button>

          <button
            onClick={() => setShowSyncedCode((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
              showSyncedCode ? 'ux-badge-secondary' : 'ux-card hover:opacity-90'
            }`}
            title="Toggle synchronized pseudocode"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Code</span>
          </button>

          <button
            onClick={() => {
              setPredictMode((p) => !p);
              setIsPlaying(false);
              setPredictionFeedback(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
              predictMode ? 'ux-callout-positive ring-1' : 'ux-card hover:opacity-90'
            }`}
            title="Challenge yourself by predicting the next step (+15 XP)"
          >
            <Target className="w-3.5 h-3.5" />
            <span>{predictMode ? 'Predict: ON' : 'Predict'}</span>
          </button>

          <button
            onClick={() => setShowCustomInput((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
              showCustomInput ? 'ux-btn-primary' : 'ux-card hover:opacity-90'
            }`}
            title="Test your own custom array & target"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Input</span>
          </button>
        </div>
      </div>

      {/* Collapsible Custom Input Form */}
      <AnimatePresence>
        {showCustomInput && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleApplyCustom}
            className="px-3.5 sm:px-5 py-4 border-b flex flex-col sm:flex-row sm:flex-wrap sm:items-end gap-3 overflow-hidden ux-inset"
          >
            <div className="w-full sm:flex-1 sm:min-w-[200px]">
              <label className="block text-xs font-bold ux-text-muted mb-1">
                Array Elements (comma-separated, max 12)
              </label>
              <input
                type="text"
                value={arrayInput}
                onChange={(e) => setArrayInput(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl ux-card text-sm font-mono focus:outline-none"
                placeholder="e.g. 2, 5, 8, 11, 14, 19"
              />
            </div>
            <div className="w-full sm:w-52">
              <label className="block text-xs font-bold ux-text-muted mb-1">
                {preset.targetLabel}
              </label>
              <input
                type="number"
                value={targetInput}
                onChange={(e) => setTargetInput(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl ux-card text-sm font-mono focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl ux-btn-primary text-xs font-bold shadow-sm"
              >
                Run Trace
              </button>
              <button
                type="button"
                onClick={handleResetToPreset}
                className="px-3.5 py-2.5 rounded-xl ux-card text-xs font-bold"
              >
                Default Preset
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Main Studio Layout: Full-Width Top Inputs/Telemetry -> Symmetric Middle Split -> Full-Width Bottom Steps */}
      <div className="p-3.5 sm:p-5 space-y-4">
        {/* 1. TOP FULL-WIDTH BAR: Telemetry / Inputs Ribbon */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x rounded-2xl ux-inset overflow-hidden"
          style={{ borderColor: 'var(--border-card)' }}
        >
          <div className="px-4 py-2.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider ux-text-muted block">
              {step.metricLabel}
            </span>
            <div className="text-xs sm:text-sm font-mono font-extrabold ux-text-main mt-0.5 truncate">
              {step.metricValue}
            </div>
          </div>

          <div className="px-4 py-2.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider ux-text-muted block">
              {step.secondaryLabel}
            </span>
            <div
              className="text-xs sm:text-sm font-mono font-extrabold mt-0.5 truncate"
              style={{ color: 'var(--accent-primary)' }}
              title={step.secondaryValue}
            >
              {step.secondaryValue}
            </div>
          </div>

          <div className="px-4 py-2.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider ux-text-muted block">
              Active Pointers
            </span>
            <div className="flex flex-wrap items-center gap-1.5 mt-1">
              {Object.keys(step.pointers || {}).length === 0 ? (
                <span className="text-xs font-mono ux-text-muted">—</span>
              ) : (
                Object.entries(step.pointers).map(([pName, pIdx]) => (
                  <span
                    key={pName}
                    style={POINTER_STYLES[pName] || POINTER_STYLES.L}
                    className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono font-extrabold"
                  >
                    {pName}={pIdx}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>

        {/* 2. MIDDLE SYMMETRIC 2-COLUMN SPLIT: Left = Animation | Right = Code Snippet + Action Play Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* LEFT COLUMN: Dedicated Animation Stage */}
          <div className="lg:col-span-6 xl:col-span-7 min-w-0 flex flex-col gap-4">
            {/* Domain-Specific Rich Stage: Live Graph / 2D DP Table / Tree / Dual Heaps */}
            {step.graphView && <GraphCanvasView graph={step.graphView} />}
            {step.tableView && <DpTableCanvasView table={step.tableView} />}
            {step.treeView && <TreeCanvasView tree={step.treeView} />}
            {step.dualHeapView && <DualHeapCanvasView heapData={step.dualHeapView} />}

            {/* Array Cells & Animated Live Process Stage (Zero Horizontal Scroll + Target + Live Equation!) */}
            {!step.tableView && !step.treeView && (() => {
              const arrLen = Math.max(1, step.array.length);
              const isDense = arrLen >= 9;
              const isVeryDense = arrLen >= 11;
              const pointerEntries = Object.entries(step.pointers || {}).filter(
                ([, pIdx]) => typeof pIdx === 'number' && pIdx >= 0 && pIdx < arrLen
              );
              const numericValues = step.array.filter((v) => typeof v === 'number' && !Number.isNaN(v));
              const maxAbsVal = Math.max(1, ...numericValues.map((v) => Math.abs(v)));

              // Pick distinct pointer indices for animated SVG arc bridge above array
              const uniquePtrCoords = [];
              const seenPtrIdx = new Set();
              pointerEntries.forEach(([pName, pIdx]) => {
                if (!seenPtrIdx.has(pIdx)) {
                  seenPtrIdx.add(pIdx);
                  uniquePtrCoords.push({
                    name: pName,
                    idx: pIdx,
                    x: ((pIdx + 0.5) / arrLen) * 1000,
                    val: step.array[pIdx],
                  });
                }
              });

              const shortTargetLabel = (preset.targetLabel || 'Target').split('(')[0].trim();
              const actionLower = (step.actionTitle || '').toLowerCase();
              const moveHint =
                step.status === 'found'
                  ? { badge: 'TARGET MATCHED ✓', dir: 'match' }
                  : step.status === 'not-found'
                  ? { badge: 'SEARCH COMPLETE', dir: 'done' }
                  : actionLower.includes('l++') ||
                    actionLower.includes('move left') ||
                    actionLower.includes('advance') ||
                    actionLower.includes('expand')
                  ? { badge: 'SHIFT RIGHT ▶', dir: 'right' }
                  : actionLower.includes('r--') ||
                    actionLower.includes('move right') ||
                    actionLower.includes('shrink')
                  ? { badge: '◀ SHIFT LEFT', dir: 'left' }
                  : { badge: 'EVALUATING STEP', dir: 'pulse' };

              return (
                <div className="relative flex-1 flex flex-col justify-between gap-4 p-4 sm:p-5 rounded-2xl ux-inset ux-stage-grid overflow-hidden">
                  {/* UPPER STAGE ZONE: Live Animated Computation vs. Target Pipeline */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b" style={{ borderColor: 'var(--border-card)' }}>
                    {/* Active Operand Chips + Animated Evaluation Arrow */}
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      {pointerEntries.slice(0, 3).map(([pName, pIdx]) => (
                        <motion.span
                          key={`${pName}-${pIdx}`}
                          initial={{ scale: 0.9, opacity: 0.6 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg ux-card text-[11px] font-mono font-extrabold shadow-sm"
                        >
                          <span
                            className="px-1.5 py-0.2 rounded text-[10px]"
                            style={POINTER_STYLES[pName] || POINTER_STYLES.L}
                          >
                            {pName}
                          </span>
                          <span className="ux-text-muted">[{pIdx}]</span>
                          <span className="ux-text-main">= {step.array[pIdx]}</span>
                        </motion.span>
                      ))}

                      <motion.span
                        key={`arrow-${currentStepIdx}`}
                        initial={{ x: -3, opacity: 0.5 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="font-mono font-extrabold text-xs px-0.5"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        →
                      </motion.span>

                      <motion.div
                        key={`eval-${currentStepIdx}-${step.metricValue}`}
                        initial={{ scale: 0.94, opacity: 0.7 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-extrabold ${
                          step.status === 'found'
                            ? 'ux-callout-positive'
                            : step.status === 'not-found'
                            ? 'ux-callout-danger'
                            : 'ux-badge-primary'
                        }`}
                      >
                        {step.metricValue}
                      </motion.div>
                    </div>

                    {/* Always-Visible Animated Target Anchor Badge Inside the Animation! */}
                    {activeTarget !== undefined && activeTarget !== null && activeTarget !== '' && (
                      <motion.div
                        animate={
                          step.status === 'found'
                            ? { scale: [1, 1.08, 1] }
                            : { scale: 1 }
                        }
                        transition={{ duration: 0.45 }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[11px] font-mono font-extrabold border shrink-0 ${
                          step.status === 'found' ? 'ux-callout-positive' : 'ux-card'
                        }`}
                        style={{
                          borderColor:
                            step.status === 'found'
                              ? 'var(--positive-badge)'
                              : 'var(--accent-primary)',
                        }}
                      >
                        <Target
                          className="w-3.5 h-3.5 shrink-0"
                          style={{
                            color:
                              step.status === 'found'
                                ? 'var(--positive-badge)'
                                : 'var(--accent-primary)',
                          }}
                        />
                        <span className="ux-text-muted hidden sm:inline">{shortTargetLabel}:</span>
                        <span className="ux-text-main">{activeTarget}</span>
                      </motion.div>
                    )}
                  </div>

                  {/* MIDDLE STAGE ZONE: Pixel-Aligned SVG Pointer Arc Bridge + Zero-Scroll Auto-Fit Array */}
                  <div className="space-y-1.5 my-auto">
                    {/* Optional Window / Cycle Pill */}
                    {step.windowRange && (
                      <div className="flex items-center justify-center mb-1">
                        <span className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-[11px] font-mono font-extrabold ux-badge-secondary">
                          {step.windowRange.label}: [{step.windowRange.start} .. {step.windowRange.end}]
                        </span>
                      </div>
                    )}
                    {step.cycleEdge && (
                      <div className="flex items-center justify-center mb-1">
                        <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-mono font-extrabold ux-callout-danger">
                          <CornerDownLeft className="w-3.5 h-3.5" />
                          Cycle Back-Edge: [{step.cycleEdge.from}] → [{step.cycleEdge.to}]
                        </span>
                      </div>
                    )}

                    {/* Animated SVG Pointer Connector Bridge (aligns pixel-perfectly with grid columns!) */}
                    {uniquePtrCoords.length > 0 && (
                      <svg
                        viewBox="0 0 1000 44"
                        preserveAspectRatio="none"
                        className="w-full h-9 sm:h-10 overflow-visible select-none"
                        aria-hidden="true"
                      >
                        {uniquePtrCoords.length >= 2 ? (
                          (() => {
                            const leftPt = uniquePtrCoords[0].x <= uniquePtrCoords[1].x
                              ? uniquePtrCoords[0]
                              : uniquePtrCoords[1];
                            const rightPt = uniquePtrCoords[0].x <= uniquePtrCoords[1].x
                              ? uniquePtrCoords[1]
                              : uniquePtrCoords[0];
                            const midX = (leftPt.x + rightPt.x) / 2;
                            const arcD = `M ${leftPt.x} 40 Q ${midX} 4 ${rightPt.x} 40`;
                            const strokeCol =
                              step.status === 'found'
                                ? 'var(--positive-badge)'
                                : 'var(--accent-primary)';
                            return (
                              <g>
                                <path
                                  d={arcD}
                                  fill="none"
                                  stroke={strokeCol}
                                  strokeWidth="2.5"
                                  opacity="0.25"
                                />
                                <path
                                  d={arcD}
                                  fill="none"
                                  stroke={strokeCol}
                                  strokeWidth="2.5"
                                  className="ux-flow-line"
                                />
                                <circle cx={leftPt.x} cy={38} r="4.5" fill={strokeCol} />
                                <circle cx={rightPt.x} cy={38} r="4.5" fill={strokeCol} />
                              </g>
                            );
                          })()
                        ) : (
                          (() => {
                            const pt = uniquePtrCoords[0];
                            const col =
                              step.status === 'found'
                                ? 'var(--positive-badge)'
                                : 'var(--accent-primary)';
                            return (
                              <g>
                                <line
                                  x1={pt.x}
                                  y1={6}
                                  x2={pt.x}
                                  y2={38}
                                  stroke={col}
                                  strokeWidth="2.5"
                                  className="ux-flow-line"
                                />
                                <circle cx={pt.x} cy={38} r="4.5" fill={col} />
                              </g>
                            );
                          })()
                        )}
                      </svg>
                    )}

                    {/* ZERO-SCROLL AUTO-FIT ARRAY GRID: Every element always fits in 1 view! */}
                    <div
                      className={`grid w-full items-end ${
                        isVeryDense ? 'gap-1' : isDense ? 'gap-1.5' : 'gap-2 sm:gap-2.5'
                      }`}
                      style={{
                        gridTemplateColumns: `repeat(${arrLen}, minmax(0, 1fr))`,
                      }}
                    >
                      {step.array.map((val, idx) => {
                        const isEliminated = step.eliminatedIndices?.includes(idx);
                        const isHighlighted = step.highlightedIndices?.includes(idx);
                        const inWindow =
                          step.windowRange &&
                          idx >= step.windowRange.start &&
                          idx <= step.windowRange.end;
                        const isCycleEntry = step.cycleEdge && step.cycleEdge.to === idx;
                        const cellBadge = step.cellBadges ? step.cellBadges[idx] : null;
                        const activePointersHere = pointerEntries.filter(
                          ([, pIdx]) => pIdx === idx
                        );

                        let cellClass = 'ux-cell-default ux-iso-tile';
                        if (step.status === 'found' && isHighlighted) {
                          cellClass = 'ux-cell-window ux-iso-tile-active';
                        } else if (isHighlighted) {
                          cellClass = 'ux-cell-active ux-iso-tile-active';
                        } else if (inWindow) {
                          cellClass = 'ux-cell-window ux-iso-tile';
                        } else if (isEliminated) {
                          cellClass = 'ux-cell-default opacity-30';
                        }

                        const barPct =
                          typeof val === 'number' && !Number.isNaN(val)
                            ? Math.max(14, Math.round((Math.abs(val) / maxAbsVal) * 100))
                            : 35;

                        return (
                          <div key={idx} className="min-w-0 flex flex-col items-center">
                            {/* Index + Optional Cell Badge */}
                            <div className="flex flex-col items-center mb-1 gap-0.5 min-w-0">
                              <span
                                className={`font-mono font-semibold ux-text-muted ${
                                  isVeryDense ? 'text-[9px]' : 'text-[10px]'
                                }`}
                              >
                                {isDense ? idx : `idx ${idx}`}
                              </span>
                              {cellBadge !== null && (
                                <span
                                  className={`px-1 py-0.2 rounded text-[9px] font-mono font-extrabold truncate max-w-full ${
                                    cellBadge === 'T'
                                      ? 'ux-callout-positive'
                                      : cellBadge === 'F'
                                      ? 'ux-callout-danger'
                                      : cellBadge !== '—'
                                      ? 'ux-badge-primary'
                                      : 'ux-text-muted'
                                  }`}
                                >
                                  {cellBadge}
                                </span>
                              )}
                            </div>

                            {/* Subtle Proportional Magnitude Spark-Bar (makes sorted slopes / peaks visual!) */}
                            {typeof val === 'number' && !Number.isNaN(val) && (
                              <div className="w-full max-w-[44px] h-5 flex items-end justify-center mb-1">
                                <motion.div
                                  initial={false}
                                  animate={{ height: `${barPct}%` }}
                                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                                  className="w-2/3 rounded-t-sm"
                                  style={{
                                    backgroundColor:
                                      step.status === 'found' && isHighlighted
                                        ? 'var(--positive-badge)'
                                        : isHighlighted
                                        ? 'var(--accent-primary)'
                                        : inWindow
                                        ? 'var(--positive-badge)'
                                        : 'var(--border-strong)',
                                    opacity: isEliminated ? 0.18 : isHighlighted ? 0.9 : 0.45,
                                  }}
                                />
                              </div>
                            )}

                            {/* Fluid Auto-Fit Element Tile */}
                            <motion.div
                              layout
                              animate={{
                                y: isHighlighted ? -4 : 0,
                                scale: isHighlighted ? 1.04 : 1,
                              }}
                              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                              className={`relative w-full max-w-[60px] aspect-square rounded-lg sm:rounded-xl border-2 flex items-center justify-center font-mono font-extrabold transition-colors ${
                                isVeryDense
                                  ? 'text-[11px] sm:text-xs'
                                  : isDense
                                  ? 'text-xs sm:text-sm'
                                  : 'text-sm sm:text-base xl:text-lg'
                              } ${cellClass}`}
                            >
                              <span className="truncate px-0.5">{val}</span>
                              {isCycleEntry && (
                                <span
                                  style={{ backgroundColor: 'var(--danger-badge)', color: '#fff' }}
                                  className="absolute -top-2 -right-1 px-1 rounded text-[8px] font-sans font-bold"
                                >
                                  IN
                                </span>
                              )}
                            </motion.div>

                            {/* Gliding Animated Pointer Chips */}
                            <div className="min-h-[34px] mt-1.5 flex flex-col items-center gap-0.5 w-full">
                              {activePointersHere.map(([pName]) => (
                                <motion.div
                                  key={pName}
                                  layoutId={`pointer-${variantId}-${pName}`}
                                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                                  style={POINTER_STYLES[pName] || POINTER_STYLES.L}
                                  className={`px-1.5 py-0.5 rounded-md font-mono font-extrabold shadow-sm leading-none ${
                                    isVeryDense ? 'text-[9px]' : 'text-[10.5px]'
                                  }`}
                                >
                                  ▲{pName}
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* LOWER STAGE ZONE: Animated Process Motion Pill + Visual Step Trail */}
                  <div
                    className="pt-3 border-t flex flex-wrap items-center justify-between gap-2.5"
                    style={{ borderColor: 'var(--border-card)' }}
                  >
                    <motion.div
                      key={`move-${currentStepIdx}`}
                      initial={{ opacity: 0.4, x: moveHint.dir === 'right' ? -8 : moveHint.dir === 'left' ? 8 : 0 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className="inline-flex items-center gap-2 text-[11px] font-mono font-extrabold min-w-0"
                      style={{
                        color:
                          step.status === 'found'
                            ? 'var(--positive-badge)'
                            : step.status === 'not-found'
                            ? 'var(--danger-badge)'
                            : 'var(--accent-primary)',
                      }}
                    >
                      <span className="px-2 py-0.5 rounded-md ux-card shrink-0">
                        {moveHint.badge}
                      </span>
                      <span className="ux-text-muted truncate font-sans font-semibold">
                        {step.secondaryValue}
                      </span>
                    </motion.div>

                    {/* Clickable Visual Step Process Dots */}
                    <div className="flex items-center gap-1 shrink-0">
                      {steps.map((_, sIdx) => {
                        const isCur = sIdx === currentStepIdx;
                        const isDone = sIdx < currentStepIdx;
                        return (
                          <button
                            key={sIdx}
                            type="button"
                            onClick={() => {
                              setIsPlaying(false);
                              setCurrentStepIdx(sIdx);
                            }}
                            title={`Jump to Step ${sIdx + 1}`}
                            className={`h-1.5 rounded-full transition-all ${
                              isCur ? 'w-5' : 'w-1.5 hover:opacity-90'
                            }`}
                            style={{
                              backgroundColor: isCur
                                ? 'var(--accent-primary)'
                                : isDone
                                ? 'var(--positive-badge)'
                                : 'var(--border-strong)',
                              opacity: isCur ? 1 : isDone ? 0.75 : 0.35,
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* RIGHT COLUMN: Top = Live Code Snippet | Bottom = Action Buttons - Play Steps */}
          <div className="lg:col-span-6 xl:col-span-5 min-w-0 flex flex-col gap-4">
            {/* TOP RIGHT: Synchronized Live Code Snippet */}
            {showSyncedCode && pseudoSpec && (
              <div className="flex-1 min-w-0 rounded-2xl ux-code-block p-3.5 font-mono text-[11px] sm:text-xs flex flex-col overflow-x-auto">
                <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10 text-[10px] uppercase tracking-wider opacity-75 shrink-0">
                  <span>⚡ Live Code Trace</span>
                  <span className="truncate">{pseudoSpec.title}</span>
                </div>
                <pre className="space-y-0.5 flex-1 font-mono m-0">
                  <code className="block space-y-0.5">
                    {pseudoSpec.lines.map((line, lIdx) => {
                      const isActive = lIdx === activeCodeLine;
                      return (
                        <div
                          key={lIdx}
                          className={`px-2 py-1 rounded-md flex items-start gap-2 transition ${
                            isActive
                              ? 'bg-amber-400/25 text-amber-200 font-extrabold ring-1 ring-amber-400/50'
                              : 'opacity-75'
                          }`}
                        >
                          <span className="w-3 shrink-0 text-amber-300">
                            {isActive ? '▶' : ''}
                          </span>
                          <span className="whitespace-pre-wrap break-words">{line}</span>
                        </div>
                      );
                    })}
                  </code>
                </pre>
              </div>
            )}

            {/* BOTTOM RIGHT: Unified Audio-Synced Action Buttons & Play Steps Deck */}
            <div
              className="rounded-2xl ux-inset p-4 space-y-3.5 shrink-0 border"
              style={{ borderColor: 'var(--border-card)' }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider ux-text-muted">
                  Step &amp; Audio Deck
                </span>
                <span className="text-[11px] font-mono font-bold ux-text-main">
                  Step {currentStepIdx + 1} / {steps.length}
                </span>
              </div>

              {/* Primary Play Steps + Audio Sync Button Row */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPredictMode(false);
                    if (currentStepIdx >= steps.length - 1) {
                      setCurrentStepIdx(0);
                      setIsPlaying(true);
                    } else {
                      setIsPlaying((p) => !p);
                    }
                  }}
                  title="Play / Pause (Key: Space)"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl ux-btn-primary text-xs font-extrabold shadow-md"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>
                        {currentStepIdx >= steps.length - 1
                          ? 'Replay'
                          : voiceEnabled
                          ? 'Play w/ Audio'
                          : 'Play Steps'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleToggleVisualizerVoice}
                  title={
                    voiceEnabled
                      ? 'Mute Voice-Synced Narration'
                      : 'Sync Audio Walkthrough with Play Steps'
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-extrabold transition shrink-0 ${
                    voiceEnabled ? 'ux-badge-primary ring-1' : 'ux-card hover:opacity-90'
                  }`}
                >
                  {voiceEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4 ux-text-muted" />
                  )}
                  <span>{voiceEnabled ? 'Synced' : 'Audio'}</span>
                </button>
              </div>

              {/* Transport Controls: Reset / Prev / Next */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentStepIdx(0);
                  }}
                  title="Reset to start (Key: R)"
                  className="inline-flex items-center justify-center gap-1.5 py-2 rounded-xl ux-card text-xs font-bold hover:opacity-85"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentStepIdx((prev) => Math.max(0, prev - 1));
                  }}
                  disabled={currentStepIdx === 0}
                  title="Previous Step (Key: ←)"
                  className="inline-flex items-center justify-center gap-1.5 py-2 rounded-xl ux-card text-xs font-bold hover:opacity-85 disabled:opacity-40"
                >
                  <SkipBack className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
                  }}
                  disabled={currentStepIdx >= steps.length - 1}
                  title="Next Step (Key: →)"
                  className="inline-flex items-center justify-center gap-1.5 py-2 rounded-xl ux-card text-xs font-bold hover:opacity-85 disabled:opacity-40"
                >
                  <span>Next</span>
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Step Progress Scrubber */}
              <div className="space-y-1">
                <input
                  type="range"
                  min={0}
                  max={Math.max(0, steps.length - 1)}
                  value={currentStepIdx}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setCurrentStepIdx(Number(e.target.value));
                  }}
                  style={{ accentColor: 'var(--accent-primary)' }}
                  className="w-full cursor-pointer"
                  aria-label="Scrub visualization step"
                />
              </div>

              {/* Speed / Audio-Sync Rate Footer */}
              <div
                className="pt-2.5 border-t flex flex-wrap items-center justify-between gap-2"
                style={{ borderColor: 'var(--border-card)' }}
              >
                {voiceEnabled ? (
                  <>
                    <span
                      className="text-[11px] font-mono font-extrabold inline-flex items-center gap-1.5"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Voice-Synced Pace</span>
                    </span>
                    <button
                      type="button"
                      onClick={cycleRate}
                      className="px-2.5 py-1 rounded-lg ux-card text-[11px] font-mono font-extrabold ux-text-main hover:opacity-85"
                      title="Change narration voice speed"
                    >
                      Voice {rate}×
                    </button>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-1">
                      {[
                        { label: '0.5x', ms: 1800 },
                        { label: '1x', ms: 1100 },
                        { label: '2x', ms: 550 },
                      ].map((spd) => (
                        <button
                          key={spd.label}
                          type="button"
                          onClick={() => setSpeedMs(spd.ms)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition ${
                            speedMs === spd.ms ? 'ux-btn-primary' : 'ux-card ux-text-muted hover:opacity-85'
                          }`}
                        >
                          {spd.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] ux-text-muted">
                      <span className="ux-kbd">←</span>
                      <span className="ux-kbd">→</span>
                      <span className="ux-kbd">Space</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 3. BOTTOM FULL-WIDTH BAR: Predict Challenge (optional) + Step Intuition / Narration Strip */}
        {predictMode && nextStep && (
          <div className="p-4 rounded-2xl ux-callout-warn space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs sm:text-sm font-extrabold flex items-center gap-2">
                <Target className="w-4 h-4 shrink-0" />
                <span>Your Turn! Predict What the Algorithm Will Do on Step {currentStepIdx + 2}:</span>
              </div>
              <span className="text-[11px] font-mono font-bold">+15 XP per correct guess</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {predictionOptions.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handlePredictChoice(opt)}
                  className="p-3 rounded-xl ux-card text-left text-xs font-bold hover:scale-[1.01] transition"
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {predictionFeedback && (
              <div
                className={`p-2.5 rounded-xl text-xs font-extrabold ${
                  predictionFeedback.correct ? 'ux-callout-positive' : 'ux-callout-danger'
                }`}
              >
                {predictionFeedback.msg}
              </div>
            )}
          </div>
        )}

        <motion.div
          key={currentStepIdx}
          initial={{ opacity: 0.6, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className={`min-w-0 p-4 rounded-2xl flex items-start gap-3 ${
            step.status === 'found'
              ? 'ux-callout-positive'
              : step.status === 'not-found'
              ? 'ux-callout-danger'
              : 'ux-callout-info'
          }`}
        >
          <div className="mt-0.5 shrink-0">
            {step.status === 'found' ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : step.status === 'not-found' ? (
              <AlertCircle className="w-5 h-5" />
            ) : (
              <ArrowRight className="w-5 h-5" />
            )}
          </div>
          <div className="space-y-1 min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm sm:text-base font-extrabold"><InlineText text={step.actionTitle} /></div>
              {voiceEnabled && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-extrabold uppercase tracking-wider opacity-85">
                  <Volume2 className="w-3 h-3" />
                  {isSpeaking && !isPaused ? 'Narrating...' : 'Audio Synced'}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm leading-relaxed opacity-95"><InlineText text={step.reasoning} /></p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================================
   DOMAIN-SPECIFIC RICH VISUALIZER STAGES (Graph SVG, 2D DP Table, Tree, Heaps)
   ============================================================================ */
function getToneColors(tone) {
  if (tone === 'active') {
    return {
      fill: 'var(--accent-primary)',
      stroke: 'var(--accent-primary)',
      text: 'var(--accent-primary-fg)',
    };
  }
  if (tone === 'done') {
    return {
      fill: 'var(--cell-window-bg)',
      stroke: 'var(--positive-badge)',
      text: 'var(--cell-window-text)',
    };
  }
  if (tone === 'warn') {
    return {
      fill: 'var(--warn-bg)',
      stroke: 'var(--warn-border)',
      text: 'var(--warn-text)',
    };
  }
  if (tone === 'muted') {
    return {
      fill: 'var(--bg-inset)',
      stroke: 'var(--border-card)',
      text: 'var(--text-muted)',
    };
  }
  return {
    fill: 'var(--bg-card)',
    stroke: 'var(--border-strong)',
    text: 'var(--text-main)',
  };
}

function GraphCanvasView({ graph }) {
  return (
    <div className="p-5 rounded-3xl ux-inset space-y-2">
      <div className="flex items-center justify-between text-xs font-extrabold ux-text-muted">
        <span>🌐 Live Graph Visualization ({graph.directed ? 'Directed' : 'Undirected'}{graph.weighted ? ' • Weighted' : ''})</span>
        <span className="font-mono">Nodes & Relaxations Sync Live</span>
      </div>
      <svg viewBox="0 0 560 250" className="w-full max-w-2xl mx-auto h-auto select-none">
        <defs>
          <marker
            id="viz-arrow"
            viewBox="0 0 10 10"
            markerUnits="userSpaceOnUse"
            refX="32"
            refY="5"
            markerWidth="9"
            markerHeight="9"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-primary)" />
          </marker>
          <marker
            id="viz-arrow-danger"
            viewBox="0 0 10 10"
            markerUnits="userSpaceOnUse"
            refX="32"
            refY="5"
            markerWidth="9"
            markerHeight="9"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--danger-badge)" />
          </marker>
        </defs>

        {graph.edges.map((e, i) => {
          const p1 = graph.nodes.find((n) => n.id === e.u);
          const p2 = graph.nodes.find((n) => n.id === e.v);
          if (!p1 || !p2) return null;
          const mx = (p1.x + p2.x) / 2;
          const my = (p1.y + p2.y) / 2;
          const stroke = e.danger
            ? 'var(--danger-badge)'
            : e.active
            ? 'var(--accent-primary)'
            : 'var(--border-strong)';

          return (
            <g key={i}>
              <line
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={stroke}
                strokeWidth={e.active || e.danger ? 3.5 : 2}
                strokeDasharray={e.danger ? '6 4' : undefined}
                markerEnd={
                  graph.directed
                    ? e.danger
                      ? 'url(#viz-arrow-danger)'
                      : 'url(#viz-arrow)'
                    : undefined
                }
              />
              {graph.weighted && e.w !== undefined && (
                <g>
                  <rect
                    x={mx - 12}
                    y={my - 10}
                    width={24}
                    height={20}
                    rx={6}
                    fill="var(--bg-card)"
                    stroke={stroke}
                  />
                  <text
                    x={mx}
                    y={my + 4}
                    textAnchor="middle"
                    fill="var(--accent-primary)"
                    fontSize="11"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {e.w}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {graph.nodes.map((nd) => {
          const col = getToneColors(nd.tone);
          return (
            <g key={nd.id}>
              <circle
                cx={nd.x}
                cy={nd.y}
                r={23}
                fill={col.fill}
                stroke={col.stroke}
                strokeWidth={3}
              />
              <text
                x={nd.x}
                y={nd.y + 5}
                textAnchor="middle"
                fill={col.text}
                fontSize="14"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                {nd.label}
              </text>
              {nd.sub && (
                <text
                  x={nd.x}
                  y={nd.y - 29}
                  textAnchor="middle"
                  fill="var(--text-main)"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {nd.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function DpTableCanvasView({ table }) {
  const [actR, actC] = table.activeCell || [-1, -1];
  const isRef = (r, c) =>
    (table.refCells || []).some(([rr, cc]) => rr === r && cc === c);

  return (
    <div className="p-5 rounded-3xl ux-inset space-y-3 overflow-x-auto">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold ux-text-muted">
        <span>📊 {table.title}</span>
        <span className="font-mono">Active = Highlighted • Row Above = Skip / Take Sources</span>
      </div>

      <table className="w-full text-center border-collapse font-mono text-xs sm:text-sm">
        <thead>
          <tr>
            <th className="p-2 text-left ux-text-muted">Item \ Cap</th>
            {table.colLabels.map((c, idx) => (
              <th key={idx} className="p-2 ux-text-muted font-extrabold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.grid.map((row, rIdx) => (
            <tr key={rIdx}>
              <td className="p-2 text-left font-extrabold ux-text-main whitespace-nowrap">
                {table.rowLabels[rIdx]}
              </td>
              {row.map((val, cIdx) => {
                const active = rIdx === actR && cIdx === actC;
                const ref = isRef(rIdx, cIdx);
                return (
                  <td key={cIdx} className="p-1.5">
                    <div
                      className={`py-2 px-3 rounded-xl border-2 font-extrabold transition ${
                        active
                          ? 'ux-cell-active scale-105 shadow-md'
                          : ref
                          ? 'ux-callout-warn'
                          : 'ux-cell-default'
                      }`}
                    >
                      {val}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TreeCanvasView({ tree }) {
  return (
    <div className="p-5 rounded-3xl ux-inset space-y-2">
      <div className="text-xs font-extrabold ux-text-muted text-center">
        🌳 {tree.title}
      </div>
      <svg viewBox="0 0 560 270" className="w-full max-w-2xl mx-auto h-auto select-none">
        {tree.edges.map((e, i) => {
          const p1 = tree.nodes.find((n) => n.id === e.u);
          const p2 = tree.nodes.find((n) => n.id === e.v);
          if (!p1 || !p2) return null;
          return (
            <line
              key={i}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="var(--border-strong)"
              strokeWidth={2.5}
            />
          );
        })}

        {tree.nodes.map((nd) => {
          const col = getToneColors(nd.tone);
          return (
            <g key={nd.id}>
              <circle
                cx={nd.x}
                cy={nd.y}
                r={24}
                fill={col.fill}
                stroke={col.stroke}
                strokeWidth={3}
              />
              <text
                x={nd.x}
                y={nd.y + 5}
                textAnchor="middle"
                fill={col.text}
                fontSize="13"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                {nd.label}
              </text>
              {nd.sub && (
                <text
                  x={nd.x}
                  y={nd.y - 29}
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {nd.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function DualHeapCanvasView({ heapData }) {
  return (
    <div className="p-5 rounded-3xl ux-inset space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        {/* Left Heap */}
        <div className="p-4 rounded-2xl ux-card space-y-2">
          <div className="text-xs font-extrabold ux-text-muted">{heapData.leftTitle}</div>
          <div className="flex flex-wrap gap-2">
            {heapData.leftItems.length === 0 ? (
              <span className="text-xs font-mono ux-text-muted">Empty []</span>
            ) : (
              heapData.leftItems.map((val, i) => (
                <span
                  key={i}
                  className={`px-3 py-1.5 rounded-xl font-mono text-sm font-extrabold ${
                    i === 0 ? 'ux-cell-active ring-2' : 'ux-inset'
                  }`}
                >
                  {val} {i === 0 ? '★' : ''}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Center Live Metric */}
        <div className="p-4 rounded-2xl ux-callout-positive text-center space-y-1">
          <div className="text-xs font-extrabold uppercase">{heapData.centerLabel}</div>
          <div className="text-2xl font-mono font-extrabold">{heapData.centerValue}</div>
        </div>

        {/* Right Heap (for Two Heaps) OR Legend */}
        {heapData.mode === 'dual' ? (
          <div className="p-4 rounded-2xl ux-card space-y-2">
            <div className="text-xs font-extrabold ux-text-muted">{heapData.rightTitle}</div>
            <div className="flex flex-wrap gap-2">
              {heapData.rightItems.length === 0 ? (
                <span className="text-xs font-mono ux-text-muted">Empty []</span>
              ) : (
                heapData.rightItems.map((val, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1.5 rounded-xl font-mono text-sm font-extrabold ${
                      i === 0 ? 'ux-cell-window ring-2' : 'ux-inset'
                    }`}
                  >
                    {val} {i === 0 ? '★' : ''}
                  </span>
                ))
              )}
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl ux-callout-info text-xs leading-relaxed">
            <strong>★ Top of Min-Heap</strong> is the weakest element inside our VIP room—checked and evicted in O(log K) whenever a bigger number arrives!
          </div>
        )}
      </div>
    </div>
  );
}
