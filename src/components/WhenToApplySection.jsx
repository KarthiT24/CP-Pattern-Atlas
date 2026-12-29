import React from 'react';
import { CheckCircle2, Gauge, AlertOctagon, ArrowUpRight } from 'lucide-react';
import { InlineText } from '../utils/renderInlineCode';

export default function WhenToApplySection({ data }) {
  const { prerequisites, constraintSignals, whenNotToApply } = data;

  return (
    <div className="space-y-5">
      {/* Side-by-Side Green Lights vs Red-Flag Traps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Green Lights */}
        <div className="ux-panel p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <span
              className="w-8 h-8 rounded-xl ux-callout-positive flex items-center justify-center shrink-0"
            >
              <CheckCircle2 className="w-4 h-4" />
            </span>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider ux-text-muted">
                Green Lights
              </div>
              <h3 className="text-base font-extrabold ux-text-main">When to Apply</h3>
            </div>
          </div>

          <div className="space-y-3">
            {prerequisites.map((req, idx) => (
              <div key={idx} className="p-4 rounded-2xl ux-inset space-y-1">
                <div className="text-xs sm:text-sm font-extrabold ux-text-main flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: 'var(--positive-badge)' }}
                  />
                  <InlineText text={req.title} />
                </div>
                <p className="text-xs ux-text-body leading-relaxed pl-4"><InlineText text={req.desc} /></p>
              </div>
            ))}
          </div>
        </div>

        {/* Red-Flag Traps */}
        <div className="ux-panel p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl ux-callout-danger flex items-center justify-center shrink-0">
              <AlertOctagon className="w-4 h-4" />
            </span>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider ux-text-muted">
                Red Flags
              </div>
              <h3 className="text-base font-extrabold ux-text-main">When NOT to Apply</h3>
            </div>
          </div>

          <div className="space-y-3">
            {whenNotToApply.map((item, idx) => (
              <div key={idx} className="p-4 rounded-2xl ux-inset space-y-2">
                <div className="text-xs sm:text-sm font-extrabold" style={{ color: 'var(--danger-badge)' }}>
                  <InlineText text={item.trap} />
                </div>
                <p className="text-xs ux-text-body leading-relaxed"><InlineText text={item.whyItFails} /></p>
                <div
                  className="pt-1 flex items-center gap-1.5 text-xs font-mono font-bold"
                  style={{ color: 'var(--positive-badge)' }}
                >
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  <span>Use instead: <InlineText text={item.insteadUse} /></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Compact Constraint Signals Row */}
      <div className="ux-panel p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
          <h4 className="text-sm sm:text-base font-extrabold ux-text-main">
            Constraint Signals (Input Size N)
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {constraintSignals.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl ux-inset space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-lg ux-badge-primary font-mono text-xs font-extrabold">
                  {item.constraint}
                </span>
                <span className="text-[11px] font-bold" style={{ color: 'var(--positive-badge)' }}>
                  ✓ {item.verdict}
                </span>
              </div>
              <p className="text-xs ux-text-body leading-relaxed"><InlineText text={item.meaning} /></p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
