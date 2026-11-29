import React, { useState, useEffect } from 'react';
import { Trophy, ExternalLink, CheckSquare, Square } from 'lucide-react';

export default function PracticeProblemsSection({ problems, variantName, onCompleteCheck }) {
  const [completed, setCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('cp_atlas_solved_problems');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cp_atlas_solved_problems', JSON.stringify(completed));
    } catch {
      // ignore storage errors
    }
  }, [completed]);

  if (!problems || problems.length === 0) return null;

  const toggleSolved = (title) => {
    const willBeDone = !completed[title];
    setCompleted((prev) => ({ ...prev, [title]: willBeDone }));
    if (willBeDone && onCompleteCheck) {
      onCompleteCheck(`prob-${title}`, 25);
    }
  };

  const solvedCount = problems.filter((p) => completed[p.title]).length;

  return (
    <div className="rounded-3xl ux-card p-6 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl ux-callout-warn shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
              Pillar 5 • Hands-On Contest Practice
            </span>
            <h3 className="text-lg sm:text-2xl font-extrabold ux-text-main mt-0.5">
              Curated Problem Checklist: {variantName}
            </h3>
            <p className="text-xs sm:text-sm ux-text-body mt-0.5">
              Check off classic problems as you solve them to lock in your pattern recognition.
            </p>
          </div>
        </div>

        <div className="px-4 py-2 rounded-xl ux-inset text-xs font-mono font-bold">
          Completed:{' '}
          <span style={{ color: 'var(--positive-badge)' }}>
            {solvedCount} / {problems.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {problems.map((prob, idx) => {
          const isDone = !!completed[prob.title];
          const diffClass =
            prob.difficulty === 'Easy'
              ? 'ux-callout-positive'
              : prob.difficulty === 'Hard'
              ? 'ux-callout-danger'
              : 'ux-callout-warn';

          return (
            <div
              key={idx}
              className={`p-4 rounded-2xl transition flex items-center justify-between gap-3 ${
                isDone ? 'ux-callout-positive' : 'ux-inset-interactive'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleSolved(prob.title)}
                className="flex items-start gap-3 text-left flex-1"
              >
                {isDone ? (
                  <CheckSquare className="w-5 h-5 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 ux-text-muted shrink-0 mt-0.5" />
                )}
                <div>
                  <div
                    className={`text-sm font-extrabold ${
                      isDone ? 'line-through opacity-75' : 'ux-text-main'
                    }`}
                  >
                    {prob.title}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-mono ux-text-muted">{prob.platform}</span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-extrabold ${diffClass}`}
                    >
                      {prob.difficulty}
                    </span>
                  </div>
                </div>
              </button>

              <a
                href={prob.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl ux-btn-primary shrink-0 shadow-sm"
                title={`Solve ${prob.title}`}
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
