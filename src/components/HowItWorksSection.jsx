import React, { useState } from 'react';
import {
  ShieldCheck,
  Zap,
  Flame,
  Award,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';
import { InlineText } from '../utils/renderInlineCode';

export default function HowItWorksSection({
  data,
  eli10Analogy,
  confidenceCheck,
  variantId,
  completedChecks = {},
  onCompleteCheck,
}) {
  const { headline, mentalModel, invariant, bruteForceComparison, workflowSteps } = data;
  const [pickedOptionId, setPickedOptionId] = useState(null);
  const [showInvariant, setShowInvariant] = useState(false);

  const checkKey = `pattern-${variantId}`;
  const isAlreadyMastered = !!completedChecks[checkKey];

  const handleSelectCheck = (opt) => {
    setPickedOptionId(opt.id);
    if (opt.correct && !isAlreadyMastered && onCompleteCheck) {
      onCompleteCheck(checkKey, 50);
    }
  };

  return (
    <div className="space-y-5">
      {/* Everyday Analogy — Calm Left-Accent Editorial Strip */}
      {eli10Analogy && (
        <div className="rounded-2xl ux-editorial-quote p-5 sm:p-6 space-y-1.5">
          <div
            className="text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1.5"
            style={{ color: 'var(--accent-primary)' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Intuition in Plain English</span>
          </div>
          <p className="text-sm sm:text-[15px] ux-text-main leading-relaxed font-medium">
            <InlineText text={eli10Analogy} />
          </p>
        </div>
      )}

      {/* Core Mental Model + Collapsible Invariant */}
      <div className="ux-panel p-5 sm:p-6 space-y-5">
        <div className="space-y-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider ux-text-muted">
            Core Mental Model
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold ux-text-main leading-snug">
            <InlineText text={headline} />
          </h3>
          <p className="text-sm ux-text-body leading-relaxed whitespace-pre-line">
            <InlineText text={mentalModel} />
          </p>
        </div>

        {/* Clean Numbered Execution Steps */}
        <div
          className="pt-5 border-t space-y-3"
          style={{ borderColor: 'var(--border-card)' }}
        >
          <div className="text-[11px] font-extrabold uppercase tracking-wider ux-text-muted">
            Step-by-Step Blueprint
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {workflowSteps.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl ux-inset flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-lg ux-badge-primary font-mono text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="space-y-1 min-w-0">
                  <div className="text-xs sm:text-sm font-extrabold ux-text-main">
                    <InlineText text={item.step.replace(/^\d+\.\s*/, '')} />
                  </div>
                  <p className="text-xs ux-text-body leading-relaxed"><InlineText text={item.detail} /></p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expandable Mathematical Loop Invariant */}
        <div className="pt-2">
          <button
            onClick={() => setShowInvariant((v) => !v)}
            className="w-full px-4 py-3 rounded-2xl ux-inset-interactive flex items-center justify-between gap-3 text-left"
          >
            <span className="inline-flex items-center gap-2 text-xs font-extrabold ux-text-main">
              <ShieldCheck className="w-4 h-4" style={{ color: 'var(--positive-badge)' }} />
              <span>Why this is guaranteed never to miss the answer (Loop Invariant)</span>
            </span>
            {showInvariant ? (
              <ChevronUp className="w-4 h-4 ux-text-muted shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 ux-text-muted shrink-0" />
            )}
          </button>

          {showInvariant && (
            <div className="mt-2 p-4 rounded-2xl ux-callout-info text-xs sm:text-sm leading-relaxed">
              <InlineText text={invariant} />
            </div>
          )}
        </div>
      </div>

      {/* Brute Force vs. Optimal Speed Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="ux-panel p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider"
                style={{ color: 'var(--danger-badge)' }}
              >
                <Flame className="w-3.5 h-3.5" /> Naive Brute Force
              </span>
              <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-bold ux-callout-danger">
                {bruteForceComparison.bruteForce.complexity}
              </span>
            </div>
            <h4 className="text-base font-extrabold ux-text-main">
              {bruteForceComparison.bruteForce.title}
            </h4>
            <p className="text-xs sm:text-sm ux-text-body leading-relaxed">
              <InlineText text={bruteForceComparison.bruteForce.description} />
            </p>
          </div>
          <div
            className="pt-3 border-t flex items-center justify-between text-xs font-mono"
            style={{ borderColor: 'var(--border-card)' }}
          >
            <span className="ux-text-muted">At N = 100,000:</span>
            <span className="font-extrabold" style={{ color: 'var(--danger-badge)' }}>
              {bruteForceComparison.bruteForce.operationsFor100k}
            </span>
          </div>
        </div>

        <div className="ux-panel p-5 flex flex-col justify-between gap-4 ring-1" style={{ '--tw-ring-color': 'var(--positive-border)' }}>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider"
                style={{ color: 'var(--positive-badge)' }}
              >
                <Zap className="w-3.5 h-3.5" /> Optimal Pattern
              </span>
              <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-bold ux-callout-positive">
                {bruteForceComparison.optimal.complexity}
              </span>
            </div>
            <h4 className="text-base font-extrabold ux-text-main">
              {bruteForceComparison.optimal.title}
            </h4>
            <p className="text-xs sm:text-sm ux-text-body leading-relaxed">
              <InlineText text={bruteForceComparison.optimal.description} />
            </p>
          </div>
          <div
            className="pt-3 border-t flex items-center justify-between text-xs font-mono"
            style={{ borderColor: 'var(--border-card)' }}
          >
            <span className="ux-text-muted">At N = 100,000:</span>
            <span className="font-extrabold" style={{ color: 'var(--positive-badge)' }}>
              {bruteForceComparison.optimal.operationsFor100k}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive 10-Second Mastery Check */}
      {confidenceCheck && (
        <div className="ux-panel p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
              <h4 className="text-sm sm:text-base font-extrabold ux-text-main">
                Quick Mastery Check
              </h4>
              <span className="text-[11px] font-mono font-bold ux-text-muted">+50 XP</span>
            </div>
            {isAlreadyMastered && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ux-callout-positive">
                ✓ Mastered
              </span>
            )}
          </div>

          <p className="text-sm font-bold ux-text-main leading-relaxed">
            <InlineText text={confidenceCheck.question} />
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {confidenceCheck.options.map((opt) => {
              const isPicked = pickedOptionId === opt.id;
              let btnClass = 'ux-inset-interactive';
              if (pickedOptionId) {
                if (opt.correct) btnClass = 'ux-callout-positive font-bold';
                else if (isPicked) btnClass = 'ux-callout-danger font-bold';
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectCheck(opt)}
                  className={`p-4 rounded-2xl text-left text-xs sm:text-sm flex items-center justify-between gap-3 transition ${btnClass}`}
                >
                  <span><InlineText text={opt.text} /></span>
                  {pickedOptionId && opt.correct && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  {pickedOptionId && isPicked && !opt.correct && (
                    <XCircle className="w-4 h-4 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {pickedOptionId && (
            <div className="p-3.5 rounded-2xl ux-callout-positive text-xs sm:text-sm">
              <strong>Takeaway:</strong> <InlineText text={confidenceCheck.explanation} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
