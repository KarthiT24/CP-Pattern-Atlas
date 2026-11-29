import React, { useState } from 'react';
import {
  Lightbulb,
  ShieldCheck,
  Zap,
  Flame,
  ListChecks,
  HeartHandshake,
  Award,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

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

  const checkKey = `pattern-${variantId}`;
  const isAlreadyMastered = !!completedChecks[checkKey];

  const handleSelectCheck = (opt) => {
    setPickedOptionId(opt.id);
    if (opt.correct && !isAlreadyMastered && onCompleteCheck) {
      onCompleteCheck(checkKey, 50);
    }
  };

  return (
    <div className="space-y-6">
      {/* Zero-Jargon Everyday Analogy Banner */}
      {eli10Analogy && (
        <div className="rounded-3xl ux-callout-warn p-6 sm:p-7 space-y-2.5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
            <HeartHandshake className="w-4 h-4" />
            <span>Zero-Jargon Everyday Analogy (No Prior Knowledge Needed!)</span>
          </div>
          <p className="text-sm sm:text-base font-medium leading-relaxed">{eli10Analogy}</p>
        </div>
      )}

      {/* Mental Model & Core Invariant */}
      <div className="rounded-3xl ux-card p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl ux-badge-primary shrink-0">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
              Pillar 1 • How It Works (The Mental Model)
            </span>
            <h3 className="text-lg sm:text-2xl font-extrabold ux-text-main mt-0.5">{headline}</h3>
          </div>
        </div>

        <p className="text-sm sm:text-base ux-text-body leading-relaxed whitespace-pre-line">
          {mentalModel}
        </p>

        {/* Mathematical Invariant Callout */}
        <div className="p-4 sm:p-5 rounded-2xl ux-callout-info flex items-start gap-3.5">
          <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm leading-relaxed">
            <span className="font-extrabold">Why It Never Misses the Answer (Loop Invariant): </span>
            {invariant}
          </div>
        </div>
      </div>

      {/* Brute Force vs. Optimal Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Brute Force Card */}
        <div className="rounded-3xl ux-callout-danger p-6 flex flex-col justify-between space-y-4 shadow-sm">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider">
                <Flame className="w-4 h-4" /> Naive Brute Force
              </span>
              <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold ux-card">
                {bruteForceComparison.bruteForce.complexity}
              </span>
            </div>
            <h4 className="text-lg font-extrabold">{bruteForceComparison.bruteForce.title}</h4>
            <p className="text-xs sm:text-sm leading-relaxed opacity-90">
              {bruteForceComparison.bruteForce.description}
            </p>
          </div>
          <div className="pt-3 border-t border-current/20 flex items-center justify-between text-xs font-mono font-bold">
            <span className="opacity-80">At N = 100,000:</span>
            <span>{bruteForceComparison.bruteForce.operationsFor100k}</span>
          </div>
        </div>

        {/* Optimal Card */}
        <div className="rounded-3xl ux-callout-positive p-6 flex flex-col justify-between space-y-4 shadow-sm">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider">
                <Zap className="w-4 h-4" /> Optimal Pattern
              </span>
              <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold ux-card">
                {bruteForceComparison.optimal.complexity}
              </span>
            </div>
            <h4 className="text-lg font-extrabold">{bruteForceComparison.optimal.title}</h4>
            <p className="text-xs sm:text-sm leading-relaxed opacity-90">
              {bruteForceComparison.optimal.description}
            </p>
          </div>
          <div className="pt-3 border-t border-current/20 flex items-center justify-between text-xs font-mono font-bold">
            <span className="opacity-80">At N = 100,000:</span>
            <span>{bruteForceComparison.optimal.operationsFor100k}</span>
          </div>
        </div>
      </div>

      {/* Step-by-Step Algorithmic Lifecycle */}
      <div className="rounded-3xl ux-card p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="p-2 rounded-xl ux-badge-primary">
            <ListChecks className="w-5 h-5" />
          </div>
          <h4 className="text-base sm:text-lg font-extrabold ux-text-main">
            Step-by-Step Execution Lifecycle
          </h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {workflowSteps.map((item, idx) => (
            <div key={idx} className="p-4 sm:p-5 rounded-2xl ux-inset space-y-1.5">
              <div className="text-xs font-mono font-extrabold ux-badge-primary inline-block px-2.5 py-0.5 rounded-md">
                {item.step}
              </div>
              <p className="text-xs sm:text-sm ux-text-body leading-relaxed pt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 10-Second Confidence Check */}
      {confidenceCheck && (
        <div className="rounded-3xl ux-card p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl ux-callout-positive">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider ux-text-muted">
                  Instant Confidence Booster (+50 XP)
                </span>
                <h4 className="text-base sm:text-lg font-extrabold ux-text-main">
                  Quick Intuition Check: Test Your Mental Model!
                </h4>
              </div>
            </div>

            {isAlreadyMastered && (
              <span className="px-3 py-1 rounded-full text-xs font-extrabold ux-callout-positive">
                ✓ +50 Confidence XP Unlocked!
              </span>
            )}
          </div>

          <p className="text-sm sm:text-base font-bold ux-text-main">
            {confidenceCheck.question}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {confidenceCheck.options.map((opt) => {
              const isPicked = pickedOptionId === opt.id;
              let btnClass = 'ux-inset-interactive';
              if (pickedOptionId) {
                if (opt.correct) btnClass = 'ux-callout-positive font-extrabold';
                else if (isPicked) btnClass = 'ux-callout-danger font-bold';
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectCheck(opt)}
                  className={`p-4 rounded-2xl text-left text-xs sm:text-sm flex items-center justify-between gap-3 transition ${btnClass}`}
                >
                  <span>{opt.text}</span>
                  {pickedOptionId && opt.correct && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                  {pickedOptionId && isPicked && !opt.correct && (
                    <XCircle className="w-5 h-5 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {pickedOptionId && (
            <div className="p-4 rounded-2xl ux-callout-positive text-xs sm:text-sm font-medium">
              🌟 <strong>You nailed it!</strong> {confidenceCheck.explanation}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
