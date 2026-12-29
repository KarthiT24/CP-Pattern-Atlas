import React, { useState } from 'react';
import { SearchCode, ArrowRight, Eye, EyeOff, Bookmark } from 'lucide-react';
import { InlineText } from '../utils/renderInlineCode';

export default function PatternCluesSection({ clues, variantName }) {
  const [quizSelfMode, setQuizSelfMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  const toggleReveal = (idx) => {
    setRevealed((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="ux-panel p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl ux-badge-primary flex items-center justify-center shrink-0">
            <SearchCode className="w-4 h-4" />
          </span>
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider ux-text-muted">
              Problem Statement Signal Decoder
            </div>
            <h3 className="text-base sm:text-lg font-extrabold ux-text-main">
              Phrases That Reveal "{variantName}"
            </h3>
          </div>
        </div>

        <button
          onClick={() => {
            setQuizSelfMode((m) => !m);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
            quizSelfMode ? 'ux-btn-primary shadow-sm' : 'ux-inset-interactive'
          }`}
        >
          {quizSelfMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{quizSelfMode ? 'Flashcard Mode: ON (Click to Reveal)' : 'Practice Decoding'}</span>
        </button>
      </div>

      <div className="space-y-3">
        {clues.map((item, idx) => {
          const isHidden = quizSelfMode && !revealed[idx];

          return (
            <div
              key={idx}
              onClick={() => quizSelfMode && toggleReveal(idx)}
              className={`p-4 sm:p-5 rounded-2xl ux-inset space-y-3 transition ${
                quizSelfMode ? 'cursor-pointer hover:opacity-95' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-lg ux-badge-primary font-bold">
                  {item.signalType}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] ux-text-muted">
                  <Bookmark className="w-3 h-3" style={{ color: 'var(--accent-primary)' }} />
                  {item.example}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                <div className="lg:col-span-5 p-3.5 rounded-xl ux-card">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider ux-text-muted mb-1">
                    Problem Statement Clue
                  </div>
                  <p className="text-xs font-mono font-semibold ux-text-main leading-relaxed">
                    <InlineText text={item.phrase} />
                  </p>
                </div>

                <div className="hidden lg:flex lg:col-span-1 justify-center">
                  <ArrowRight className="w-4 h-4 ux-text-muted" />
                </div>

                <div
                  className={`lg:col-span-6 p-3.5 rounded-xl transition ${
                    isHidden ? 'ux-card border-dashed text-center py-6' : 'ux-callout-positive'
                  }`}
                >
                  {isHidden ? (
                    <span className="text-xs font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                      Click to reveal your algorithmic blueprint →
                    </span>
                  ) : (
                    <>
                      <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-75 mb-1">
                        Algorithmic Blueprint
                      </div>
                      <p className="text-xs sm:text-sm font-medium leading-relaxed">
                        <InlineText text={item.translation} />
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
