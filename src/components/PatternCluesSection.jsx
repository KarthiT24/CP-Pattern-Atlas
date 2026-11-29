import React from 'react';
import { SearchCode, ArrowRight, BookmarkCheck, Sparkles } from 'lucide-react';

export default function PatternCluesSection({ clues, variantName }) {
  return (
    <div className="rounded-3xl ux-card p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl ux-badge-primary shrink-0">
            <SearchCode className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
              Pillar 3 • Patterns & Clues to Look Out For (Signal Decoder)
            </span>
            <h3 className="text-lg sm:text-2xl font-extrabold ux-text-main mt-0.5">
              How to Spot "{variantName}" in a Problem Statement
            </h3>
            <p className="text-xs sm:text-sm ux-text-body mt-1">
              Train your eyes to map these exact competitive programming phrases directly to pointer actions.
            </p>
          </div>
        </div>
      </div>

      {/* Signal Cards */}
      <div className="space-y-4">
        {clues.map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl ux-inset space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ux-badge-primary">
                <Sparkles className="w-3.5 h-3.5" />
                Signal #{idx + 1}: {item.signalType}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono ux-text-muted">
                <BookmarkCheck className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                Classic Problem: <strong className="ux-text-main">{item.example}</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              {/* Left: Problem Statement Phrase */}
              <div className="lg:col-span-5 p-4 rounded-xl ux-callout-warn">
                <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-75 mb-1">
                  If the problem statement says...
                </div>
                <p className="text-xs sm:text-sm font-mono font-semibold leading-relaxed">
                  {item.phrase}
                </p>
              </div>

              {/* Center Arrow */}
              <div className="hidden lg:flex lg:col-span-1 justify-center">
                <div className="p-2.5 rounded-full ux-badge-primary">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Right: Immediate Pointer Translation */}
              <div className="lg:col-span-6 p-4 rounded-xl ux-callout-positive">
                <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-75 mb-1">
                  Your Immediate Algorithmic Blueprint →
                </div>
                <p className="text-xs sm:text-sm font-medium leading-relaxed">
                  {item.translation}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
