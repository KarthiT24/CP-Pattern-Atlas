import React, { useState, useEffect } from 'react';
import { Trophy, ExternalLink, CheckCircle2, Circle } from 'lucide-react';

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
    <div className="ux-panel p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl ux-badge-primary flex items-center justify-center shrink-0">
            <Trophy className="w-4 h-4" />
          </span>
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider ux-text-muted">
              Curated Contest Practice (+25 XP each)
            </div>
            <h3 className="text-base sm:text-lg font-extrabold ux-text-main">
              Problems for {variantName}
            </h3>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full ux-inset text-xs font-mono font-extrabold">
          <span style={{ color: 'var(--positive-badge)' }}>{solvedCount}</span> / {problems.length} Solved
        </span>
      </div>

      <div className="divide-y rounded-2xl ux-inset overflow-hidden" style={{ borderColor: 'var(--border-card)' }}>
        {problems.map((prob, idx) => {
          const isDone = !!completed[prob.title];
          const diffColor =
            prob.difficulty === 'Easy'
              ? 'var(--positive-badge)'
              : prob.difficulty === 'Hard'
              ? 'var(--danger-badge)'
              : 'var(--accent-primary)';

          return (
            <div
              key={idx}
              className="px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-black/[0.02] transition"
            >
              <button
                type="button"
                onClick={() => toggleSolved(prob.title)}
                className="flex items-center gap-3 text-left flex-1 min-w-0"
              >
                {isDone ? (
                  <CheckCircle2
                    className="w-5 h-5 shrink-0"
                    style={{ color: 'var(--positive-badge)' }}
                  />
                ) : (
                  <Circle className="w-5 h-5 ux-text-muted opacity-50 shrink-0" />
                )}
                <div className="min-w-0">
                  <div
                    className={`text-sm font-bold truncate ${
                      isDone ? 'line-through opacity-60 ux-text-muted' : 'ux-text-main'
                    }`}
                  >
                    {prob.title}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-mono ux-text-muted mt-0.5">
                    <span>{prob.platform}</span>
                    <span>•</span>
                    <span className="font-bold" style={{ color: diffColor }}>
                      {prob.difficulty}
                    </span>
                  </div>
                </div>
              </button>

              <a
                href={prob.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl ux-card text-xs font-extrabold hover:opacity-85 shrink-0"
                title={`Solve ${prob.title}`}
              >
                <span>Solve</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
