import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  AlertTriangle,
  Award,
  CheckCircle2,
  XCircle,
  Sparkles,
  Code2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  LANGUAGE_CURRICULA,
  LANGUAGE_META,
  SUPPORTED_LANGUAGES,
} from '../data/languageCurricula';
import LanguageStoryLab from './LanguageStoryLabs';
import { useAudioNarration } from '../context/AudioNarrationContext';
import { InlineText } from '../utils/renderInlineCode';

export default function LanguagesHubView({
  selectedLang = 'rust',
  onSelectLang,
  activeTab = 'syntax',
  onChangeTab,
  completedChecks = {},
  onCompleteCheck,
  onOpenFoundation,
  onOpenAlgorithm,
  hideChrome = false,
}) {
  const curriculum = LANGUAGE_CURRICULA[selectedLang] || LANGUAGE_CURRICULA.rust;
  const langMeta = LANGUAGE_META[selectedLang] || LANGUAGE_META.rust;

  const [copiedKey, setCopiedKey] = useState(null);
  const [pickedAnswers, setPickedAnswers] = useState({});
  const [activeConceptIdx, setActiveConceptIdx] = useState(0);
  const [showAllConcepts, setShowAllConcepts] = useState(false);

  // Tracer state synced to active language's tracers
  const tracerKeys = Object.keys(curriculum.tracers);
  const [tracerKey, setTracerKey] = useState(tracerKeys[0]);
  const [stepIdx, setStepIdx] = useState(0);
  const { voiceEnabled, speak, enableVoiceAndSpeak, disableVoice } = useAudioNarration();

  // Reset concept index & tracer cleanly whenever global language or episode changes
  useEffect(() => {
    const keys = Object.keys(curriculum.tracers);
    setTracerKey(keys[0]);
    setStepIdx(0);
    setActiveConceptIdx(0);
    setShowAllConcepts(false);
  }, [selectedLang, activeTab]);

  const activeTracer = curriculum.tracers[tracerKey] || curriculum.tracers[tracerKeys[0]];
  const traceFrame = activeTracer.trace[Math.min(stepIdx, activeTracer.trace.length - 1)];

  // Auto-narrate Live Tracer lines when Audio Guide is ON
  useEffect(() => {
    if (activeTab !== 'tracer' || !voiceEnabled || !traceFrame) return;
    speak(
      `Line ${traceFrame.line}. ${traceFrame.note}`,
      { title: `${langMeta.name} Tracer · Line ${traceFrame.line}`, sfx: 'step' }
    );
  }, [activeTab, stepIdx, tracerKey, voiceEnabled, traceFrame, langMeta.name, speak]);

  const allTabIds = [...curriculum.modules.map((m) => m.id), 'tracer'];
  const currentTabIdx = Math.max(0, allTabIds.indexOf(activeTab));
  const prevTabId = currentTabIdx > 0 ? allTabIds[currentTabIdx - 1] : null;
  const nextTabId = currentTabIdx < allTabIds.length - 1 ? allTabIds[currentTabIdx + 1] : null;

  const currentModule = curriculum.modules.find((m) => m.id === activeTab) || null;

  const handleCopy = (key, text) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  const handlePickCheck = (modId, opt) => {
    const checkKey = `lang-${selectedLang}-${modId}`;
    setPickedAnswers((prev) => ({ ...prev, [checkKey]: opt.id }));
    if (opt.correct && onCompleteCheck) {
      onCompleteCheck(checkKey, 30);
    }
  };

  const completedInTrack = curriculum.modules.filter(
    (m) => !!completedChecks[`lang-${selectedLang}-${m.id}`]
  ).length;

  return (
    <div className="space-y-5">
      {/* Optional standalone header (hidden inside unified Algo Lab shell) */}
      {!hideChrome && (
        <header className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className="font-mono font-bold uppercase tracking-wider"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Chapter 01 · {langMeta.name} Track
                </span>
                <span className="ux-text-muted">•</span>
                <span className="ux-text-muted font-medium">{curriculum.storyArc}</span>
                <span className="ux-text-muted">•</span>
                <span className="font-mono ux-text-muted">
                  {completedInTrack}/{curriculum.modules.length} Done
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold ux-text-main tracking-tight">
                <InlineText text={curriculum.trackTitle} />
              </h1>
              <p className="text-sm ux-text-body leading-relaxed"><InlineText text={curriculum.trackSubtitle} /></p>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl ux-inset shrink-0">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => onSelectLang(lang.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${
                    lang.id === selectedLang
                      ? 'ux-btn-primary shadow-sm'
                      : 'ux-text-muted hover:opacity-85'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>

          <div className="ux-tab-bar">
            {curriculum.modules.map((mod) => {
              const active = activeTab === mod.id;
              const isDone = !!completedChecks[`lang-${selectedLang}-${mod.id}`];
              return (
                <button
                  key={mod.id}
                  onClick={() => onChangeTab(mod.id)}
                  className={`ux-tab ${active ? 'ux-tab-active' : ''}`}
                >
                  <span className="font-mono text-[11px] opacity-70">{mod.num}</span>
                  <span>{mod.shortTitle}</span>
                  {isDone && (
                    <CheckCircle2
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: 'var(--positive-badge)' }}
                    />
                  )}
                </button>
              );
            })}
            <button
              onClick={() => onChangeTab('tracer')}
              className={`ux-tab ${activeTab === 'tracer' ? 'ux-tab-active' : ''}`}
            >
              <Play className="w-3.5 h-3.5 shrink-0" />
              <span>1.5 Live {langMeta.name} Tracer</span>
            </button>
          </div>
        </header>
      )}

      {/* ACTIVE EPISODE: 3-BEAT INTERACTIVE STORY FLOW */}
      {currentModule ? (
        <div className="space-y-5">
          {/* BEAT 1: STORY MISSION SCENE + LIVE ANIMATED PLAYGROUND */}
          <section className="ux-panel overflow-hidden">
            <div
              className="px-4 sm:px-5 py-3.5 border-b ux-inset space-y-1.5"
              style={{ borderColor: 'var(--border-card)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{curriculum.storyArc}</span>
                </span>
                <span className="px-2 py-0.5 rounded-md ux-badge-primary text-[10px] font-mono font-bold">
                  Try It First · Interactive Scene
                </span>
              </div>
              {!hideChrome && (
                <h2 className="text-sm sm:text-base font-extrabold ux-text-main">
                  <InlineText text={currentModule.episodeTitle || currentModule.title} />
                </h2>
              )}
              <p className="text-xs sm:text-sm ux-text-body leading-relaxed">
                <InlineText text={currentModule.storyHook || currentModule.summary} />
              </p>
            </div>

            <div className="p-4 sm:p-5">
              <LanguageStoryLab labId={currentModule.storyLabId} />
            </div>
          </section>

          {/* BEAT 2: ORGANIZED SYNTAX DECODER (Focused Tabs, Zero Wall-of-Text!) */}
          <section className="ux-panel overflow-hidden">
            <div
              className="px-4 sm:px-5 py-3 border-b flex flex-wrap items-center justify-between gap-2 ux-inset"
              style={{ borderColor: 'var(--border-card)' }}
            >
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                <h3 className="text-xs sm:text-sm font-bold ux-text-main">
                  How {langMeta.name} Writes This ({currentModule.concepts.length} Key Patterns)
                </h3>
              </div>

              <button
                onClick={() => setShowAllConcepts((v) => !v)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                  showAllConcepts ? 'ux-badge-primary' : 'ux-card hover:opacity-85'
                }`}
              >
                {showAllConcepts ? '✓ Focused Mode' : 'Show All 3'}
              </button>
            </div>

            {!showAllConcepts && (
              <div
                className="px-3 sm:px-5 pt-2 border-b ux-tab-bar"
                style={{ borderColor: 'var(--border-card)' }}
              >
                {currentModule.concepts.map((c, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveConceptIdx(idx)}
                    className={`ux-tab ${activeConceptIdx === idx ? 'ux-tab-active' : ''}`}
                  >
                    <span className="font-mono text-[11px] opacity-70">0{idx + 1}</span>
                    <span><InlineText text={c.title} /></span>
                  </button>
                ))}
              </div>
            )}

            <div className="divide-y" style={{ borderColor: 'var(--border-card)' }}>
              {(showAllConcepts
                ? currentModule.concepts.map((c, idx) => ({ c, idx }))
                : [
                    {
                      c:
                        currentModule.concepts[activeConceptIdx] ||
                        currentModule.concepts[0],
                      idx: activeConceptIdx,
                    },
                  ]
              ).map(({ c, idx }) => {
                const copyKey = `${selectedLang}-${currentModule.id}-${idx}`;
                return (
                  <AnimatePresence mode="wait" key={copyKey}>
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.14 }}
                    >
                      <div className="px-4 sm:px-5 py-3.5 flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="text-sm font-bold ux-text-main"><InlineText text={c.title} /></div>
                          <p className="text-xs ux-text-body leading-relaxed"><InlineText text={c.detail} /></p>
                        </div>

                        <button
                          onClick={() => handleCopy(copyKey, c.code)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg ux-inset-interactive text-[11px] font-semibold shrink-0"
                        >
                          {copiedKey === copyKey ? (
                            <>
                              <Check
                                className="w-3.5 h-3.5"
                                style={{ color: 'var(--positive-badge)' }}
                              />
                              <span style={{ color: 'var(--positive-badge)' }}>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 ux-text-muted" />
                              <span>Copy {langMeta.name}</span>
                            </>
                          )}
                        </button>
                      </div>

                      <pre className="ux-code-block p-4 sm:p-5 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto">
                        {c.code}
                      </pre>
                    </motion.div>
                  </AnimatePresence>
                );
              })}
            </div>
          </section>

          {/* BEAT 3: WATCH OUT + MISSION CHECK (+30 XP) */}
          <div className="rounded-xl ux-callout-warn p-4 flex items-start gap-3 text-xs leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <div><InlineText text={currentModule.pitfall} /></div>
          </div>

          {currentModule.check && (
            <section className="ux-panel p-4 sm:p-5 space-y-3.5">
              {(() => {
                const checkKey = `lang-${selectedLang}-${currentModule.id}`;
                const pickedId = pickedAnswers[checkKey];
                const isMastered = !!completedChecks[checkKey];
                return (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                        <h3 className="text-sm font-bold ux-text-main">
                          Episode Check (+30 XP)
                        </h3>
                      </div>
                      {isMastered && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold ux-callout-positive">
                          ✓ Completed
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm font-semibold ux-text-main leading-relaxed">
                      <InlineText text={currentModule.check.question} />
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {currentModule.check.options.map((opt) => {
                        const isPicked = pickedId === opt.id;
                        let btnClass = 'ux-inset-interactive';
                        if (pickedId) {
                          if (opt.correct) btnClass = 'ux-callout-positive font-semibold';
                          else if (isPicked) btnClass = 'ux-callout-danger font-semibold';
                        }
                        return (
                          <button
                            key={opt.id}
                            onClick={() => handlePickCheck(currentModule.id, opt)}
                            className={`p-3.5 rounded-xl text-left text-xs leading-relaxed flex items-start justify-between gap-3 transition ${btnClass}`}
                          >
                            <span><InlineText text={opt.text} /></span>
                            {pickedId && opt.correct && (
                              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                            )}
                            {pickedId && isPicked && !opt.correct && (
                              <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {pickedId && (
                      <div className="p-3.5 rounded-xl ux-callout-positive text-xs leading-relaxed">
                        <strong>Takeaway:</strong> <InlineText text={currentModule.check.explanation} />
                      </div>
                    )}
                  </>
                );
              })()}
            </section>
          )}
        </div>
      ) : (
        /* EPISODE 1.5: INTERACTIVE FLIGHT RECORDER (LIVE CODE TRACER) */
        <div className="ux-panel overflow-hidden">
          <div
            className="px-4 sm:px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ux-inset"
            style={{ borderColor: 'var(--border-card)' }}
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {Object.entries(curriculum.tracers).map(([key, item]) => (
                <button
                  key={key}
                  onClick={() => {
                    setTracerKey(key);
                    setStepIdx(0);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    tracerKey === key ? 'ux-btn-primary' : 'ux-card'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-mono ux-text-muted">
              {langMeta.fileName} · Step {stepIdx + 1} / {activeTracer.trace.length}
            </span>
          </div>

          <div className="p-4 sm:p-5 grid grid-cols-1 xl:grid-cols-12 gap-5">
            <div className="xl:col-span-7 min-w-0 rounded-xl ux-code-block p-3.5 sm:p-4 font-mono text-[11px] sm:text-xs space-y-1 border-0 overflow-x-auto">
              {activeTracer.lines.map((line, i) => {
                const isActive = i === traceFrame.line;
                return (
                  <div
                    key={i}
                    className={`px-2.5 py-1 rounded-md flex items-center gap-2.5 transition ${
                      isActive
                        ? 'bg-amber-400/20 text-amber-200 font-bold ring-1 ring-amber-400/40'
                        : 'opacity-75'
                    }`}
                  >
                    <span className="w-4 text-right opacity-45 select-none">{i + 1}</span>
                    <span className="whitespace-pre">{line}</span>
                  </div>
                );
              })}
            </div>

            <div className="xl:col-span-5 min-w-0 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="p-4 rounded-xl ux-inset space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider ux-text-muted">
                    {langMeta.name} Memory State
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(traceFrame.vars).map(([k, v]) => (
                      <div
                        key={k}
                        className="px-2.5 py-1.5 rounded-lg ux-card font-mono text-xs flex items-center gap-1.5"
                      >
                        <span className="ux-text-muted">{k}:</span>
                        <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                          {String(v)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl ux-callout-info text-xs leading-relaxed">
                  <strong>Line Explanation:</strong> <InlineText text={traceFrame.note} />
                </div>

                <div className="p-3.5 rounded-xl ux-inset font-mono text-xs">
                  <span className="text-[10px] uppercase tracking-wider ux-text-muted block mb-1">
                    Console Output
                  </span>
                  <span className="ux-text-main font-semibold">
                    {traceFrame.out || '(no output yet)'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (voiceEnabled) {
                      disableVoice();
                    } else {
                      enableVoiceAndSpeak(
                        `Line ${traceFrame.line}. ${traceFrame.note}`,
                        `${langMeta.name} Tracer · Line ${traceFrame.line}`
                      );
                    }
                  }}
                  className={`p-2 rounded-lg transition ${
                    voiceEnabled ? 'ux-btn-primary' : 'ux-inset-interactive'
                  }`}
                  title={voiceEnabled ? 'Mute Tracer Audio' : 'Narrate Tracer Lines'}
                >
                  {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setStepIdx(0)}
                  className="p-2 rounded-lg ux-inset-interactive"
                  title="Reset"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
                  disabled={stepIdx === 0}
                  className="px-3 py-2 rounded-lg ux-inset-interactive text-xs font-semibold disabled:opacity-40"
                >
                  Prev
                </button>
                <button
                  onClick={() =>
                    setStepIdx((s) => (s + 1 >= activeTracer.trace.length ? 0 : s + 1))
                  }
                  className="flex-1 px-4 py-2 rounded-lg ux-btn-primary text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>
                    {stepIdx + 1 >= activeTracer.trace.length ? 'Restart Trace' : 'Next Line'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Optional standalone footer */}
      {!hideChrome && (
        <footer
          className="pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          style={{ borderColor: 'var(--border-card)' }}
        >
          {prevTabId ? (
            <button
              onClick={() => onChangeTab(prevTabId)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-lg ux-inset-interactive text-xs font-semibold"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span>Previous Episode</span>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {nextTabId ? (
              <button
                onClick={() => onChangeTab(nextTabId)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-lg ux-btn-primary text-xs font-semibold"
              >
                <span>
                  Next:{' '}
                  {nextTabId === 'tracer'
                    ? `Live ${langMeta.name} Tracer`
                    : curriculum.modules.find((m) => m.id === nextTabId)?.shortTitle}
                </span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <>
                <button
                  onClick={() => onOpenFoundation('how-computers-think')}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-lg ux-inset-interactive text-xs font-semibold"
                >
                  <span>Ch. 02: Big-O & Foundations</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                </button>
                <button
                  onClick={() => onOpenAlgorithm('two-pointers', 'opposite-ends')}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-lg ux-btn-primary text-xs font-semibold"
                >
                  <span>Ch. 08: {langMeta.name} Algorithms</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}
