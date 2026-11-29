import React from 'react';
import { CheckCircle2, Gauge, AlertOctagon, ArrowUpRight } from 'lucide-react';

export default function WhenToApplySection({ data }) {
  const { prerequisites, constraintSignals, whenNotToApply } = data;

  return (
    <div className="space-y-6">
      {/* Green Lights: Prerequisites */}
      <div className="rounded-3xl ux-card p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl ux-callout-positive shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
              Pillar 2 • When to Apply (Green Lights & Constraints)
            </span>
            <h3 className="text-lg sm:text-2xl font-extrabold ux-text-main mt-0.5">
              Structural Conditions That Unlock This Approach
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {prerequisites.map((req, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl ux-inset space-y-2"
            >
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--accent-primary)' }} />
                <h4 className="text-sm font-extrabold ux-text-main">{req.title}</h4>
              </div>
              <p className="text-xs sm:text-sm ux-text-body leading-relaxed">{req.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Constraint Signals Table */}
      <div className="rounded-3xl ux-card p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl ux-badge-secondary">
            <Gauge className="w-5 h-5" />
          </div>
          <h4 className="text-base sm:text-lg font-extrabold ux-text-main">
            Reading the Problem Constraints (Input Size N Clues)
          </h4>
        </div>

        <div className="space-y-3">
          {constraintSignals.map((item, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl ux-inset flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-lg ux-badge-primary font-mono text-xs font-extrabold">
                    {item.constraint}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold ux-badge-secondary">
                    ✓ {item.verdict}
                  </span>
                </div>
                <p className="text-xs sm:text-sm ux-text-body pt-0.5">{item.meaning}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Red Lights: When NOT to Apply (Common Traps) */}
      <div className="rounded-3xl ux-callout-danger p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5">
          <AlertOctagon className="w-6 h-6 shrink-0" />
          <h4 className="text-base sm:text-lg font-extrabold">
            When NOT to Apply (Common Competitive Programming Traps)
          </h4>
        </div>

        <div className="space-y-3.5">
          {whenNotToApply.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl ux-card space-y-2"
            >
              <div className="text-sm font-extrabold" style={{ color: 'var(--danger-badge)' }}>
                ⚠️ Trap: {item.trap}
              </div>
              <p className="text-xs sm:text-sm ux-text-body leading-relaxed">
                <span className="font-bold ux-text-main">Why it fails: </span>
                {item.whyItFails}
              </p>
              <div className="pt-1 flex items-center gap-1.5 text-xs font-mono font-bold" style={{ color: 'var(--positive-badge)' }}>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
                <span>Instead use: {item.insteadUse}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
