import React, { useState, useEffect } from 'react';
import {
  Code2,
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
  BookOpen,
} from 'lucide-react';
import {
  LANGUAGE_CURRICULA,
  LANGUAGE_META,
  SUPPORTED_LANGUAGES,
} from '../data/languageCurricula';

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

  // Tracer state synced to active language's tracers
  const tracerKeys = Object.keys(curriculum.tracers);
  const [tracerKey, setTracerKey] = useState(tracerKeys[0]);
  const [stepIdx, setStepIdx] = useState(0);

  // Reset tracer selection cleanly whenever global language changes
  useEffect(() => {
    const keys = Object.keys(curriculum.tracers);
    setTracerKey(keys[0]);
    setStepIdx(0);
  }, [selectedLang]);

  const activeTracer = curriculum.tracers[tracerKey] || curriculum.tracers[tracerKeys[0]];
  const traceFrame = activeTracer.trace[Math.min(stepIdx, activeTracer.trace.length - 1)];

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
      {/* Clean Document-First Header (hidden inside unified Algo Lab shell) */}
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
              <span className="ux-text-muted font-medium">{langMeta.accentLabel}</span>
              <span className="ux-text-muted">•</span>
              <span className="font-mono ux-text-muted">
                {completedInTrack}/{curriculum.modules.length} Checks
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold ux-text-main tracking-tight">
              {curriculum.trackTitle}
            </h1>
            <p className="text-sm ux-text-body leading-relaxed">
              {curriculum.trackSubtitle}
            </p>
          </div>

          {/* Inline quick language pills (mirrored with top-right global selector) */}
          <div className="flex items-center gap-1 p-1 rounded-xl ux-inset shrink-0">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const active = lang.id === selectedLang;
              return (
                <button
                  key={lang.id}
                  onClick={() => onSelectLang(lang.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${
                    active ? 'ux-btn-primary shadow-sm' : 'ux-text-muted hover:opacity-85'
                  }`}
                >
                  {lang.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Language-Specific Underline Tab Bar */}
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

      {/* ACTIVE MODULE LESSON VIEW */}
      {currentModule ? (
        <div className="space-y-5">
          {/* Calm Module Summary Strip */}
          <div className="rounded-xl ux-editorial-quote px-4 py-3.5 space-y-1">
            <div
              className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: 'var(--accent-primary)' }}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                Lesson {currentModule.num} — {currentModule.title}
              </span>
            </div>
            <p className="text-xs sm:text-sm ux-text-main leading-relaxed">
              {currentModule.summary}
            </p>
          </div>

          {/* Structured Concept Panels with Idiomatic Language Examples */}
          <div className="space-y-4">
            {currentModule.concepts.map((concept, idx) => {
              const copyKey = `${selectedLang}-${currentModule.id}-${idx}`;
              return (
                <article key={idx} className="ux-panel overflow-hidden">
                  <div
                    className="px-4 sm:px-5 py-3.5 border-b flex flex-wrap items-start justify-between gap-3 ux-inset"
                    style={{ borderColor: 'var(--border-card)' }}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded ux-badge-primary">
                          0{idx + 1}
                        </span>
                        <h2 className="text-sm font-bold ux-text-main">{concept.title}</h2>
                      </div>
                      <p className="text-xs ux-text-body leading-relaxed">{concept.detail}</p>
                    </div>

                    <button
                      onClick={() => handleCopy(copyKey, concept.code)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg ux-card text-[11px] font-semibold shrink-0 hover:opacity-85"
                    >
                      {copiedKey === copyKey ? (
                        <>
                          <Check className="w-3.5 h-3.5" style={{ color: 'var(--positive-badge)' }} />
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

                  <pre className="ux-code-block p-4 sm:p-5 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto border-0">
                    {concept.code}
                  </pre>
                </article>
              );
            })}
          </div>

          {/* Language-Specific Contest Pitfall */}
          <div className="rounded-xl ux-callout-warn p-4 flex items-start gap-3 text-xs sm:text-sm leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>{currentModule.pitfall}</div>
          </div>

          {/* 10-Second Mastery Check (+30 XP) */}
          {currentModule.check && (
            <section className="ux-panel p-5 space-y-4">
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
                          Quick {langMeta.name} Check (+30 XP)
                        </h3>
                      </div>
                      {isMastered && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold ux-callout-positive">
                          ✓ Mastered
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm font-semibold ux-text-main leading-relaxed">
                      {currentModule.check.question}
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
                            <span>{opt.text}</span>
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
                        <strong>Takeaway:</strong> {currentModule.check.explanation}
                      </div>
                    )}
                  </>
                );
              })()}
            </section>
          )}
        </div>
      ) : (
        /* TAB 1.5: INTERACTIVE LANGUAGE-SPECIFIC CODE TRACER */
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
                  <strong>Line Explanation:</strong> {traceFrame.note}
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

      {/* Clean Responsive Lesson Footer (hidden inside unified Algo Lab shell) */}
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
            <span>Previous Lesson</span>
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
                <span>Ch. 02: CS Foundations</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              </button>
              <button
                onClick={() => onOpenAlgorithm('two-pointers', 'opposite-ends')}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-lg ux-btn-primary text-xs font-semibold"
              >
                <span>Ch. 03: {langMeta.name} Algorithms</span>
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
