import React, { useState, useEffect } from 'react';
import {
  Trophy,
  ExternalLink,
  CheckCircle2,
  Circle,
  Clock,
  Bookmark,
  StickyNote,
  Sparkles,
  Check,
} from 'lucide-react';
import {
  loadProblemTracker,
  saveProblemTracker,
  buildAiTutorPrompt,
} from '../data/faangSheetData';
import { LANGUAGE_META } from '../data/languageCurricula';

const STATUS_CYCLE = ['todo', 'attempted', 'solved'];

export default function PracticeProblemsSection({
  problems,
  variantName,
  selectedLang = 'rust',
  onCompleteCheck,
  onRecordActivity,
}) {
  const [tracker, setTracker] = useState(() => loadProblemTracker());
  const [openNoteTitle, setOpenNoteTitle] = useState(null);
  const [copiedTitle, setCopiedTitle] = useState(null);

  const langMeta = LANGUAGE_META[selectedLang] || LANGUAGE_META.rust;

  useEffect(() => {
    const sync = () => setTracker(loadProblemTracker());
    window.addEventListener('cp-tracker-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('cp-tracker-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  if (!problems || problems.length === 0) return null;

  const persist = (updater) => {
    setTracker((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveProblemTracker(next);
      window.dispatchEvent(new Event('cp-tracker-updated'));
      return next;
    });
  };

  const getEntry = (title) => tracker[title] || { status: 'todo', revise: false, note: '' };

  const cycleStatus = (title) => {
    const cur = getEntry(title);
    const nextIdx = (STATUS_CYCLE.indexOf(cur.status || 'todo') + 1) % STATUS_CYCLE.length;
    const nextStatus = STATUS_CYCLE[nextIdx];

    persist((prev) => ({
      ...prev,
      [title]: {
        ...cur,
        status: nextStatus,
        xpAwarded: cur.xpAwarded || nextStatus === 'solved',
        updatedAt: Date.now(),
      },
    }));

    if (nextStatus === 'solved' || nextStatus === 'attempted') {
      if (onRecordActivity) onRecordActivity();
    }
    if (nextStatus === 'solved' && onCompleteCheck) {
      onCompleteCheck(`prob-${title}`, 25);
    }
  };

  const toggleRevise = (title) => {
    const cur = getEntry(title);
    persist((prev) => ({
      ...prev,
      [title]: { ...cur, revise: !cur.revise },
    }));
  };

  const updateNote = (title, text) => {
    const cur = getEntry(title);
    persist((prev) => ({
      ...prev,
      [title]: { ...cur, note: text },
    }));
  };

  const copyPrompt = (prob) => {
    const prompt = buildAiTutorPrompt(
      { ...prob, patternLabel: variantName },
      selectedLang
    );
    navigator.clipboard?.writeText(prompt).catch(() => {});
    setCopiedTitle(prob.title);
    setTimeout(() => setCopiedTitle((t) => (t === prob.title ? null : t)), 1800);
  };

  const solvedCount = problems.filter((p) => getEntry(p.title).status === 'solved').length;

  return (
    <div className="ux-panel p-5 sm:p-6 space-y-5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl ux-badge-primary flex items-center justify-center shrink-0">
            <Trophy className="w-4 h-4" />
          </span>
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider ux-text-muted">
              Synced Contest Practice (+25 XP each · Todo / Attempted / Solved)
            </div>
            <h3 className="text-base sm:text-lg font-extrabold ux-text-main">
              Problems for {variantName}
            </h3>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full ux-inset text-xs font-mono font-extrabold">
          <span style={{ color: 'var(--positive-badge)' }}>{solvedCount}</span> / {problems.length}{' '}
          Solved
        </span>
      </div>

      <div
        className="divide-y rounded-2xl ux-inset overflow-hidden"
        style={{ borderColor: 'var(--border-card)' }}
      >
        {problems.map((prob, idx) => {
          const entry = getEntry(prob.title);
          const status = entry.status || 'todo';
          const isDone = status === 'solved';
          const isNoteOpen = openNoteTitle === prob.title;
          const hasNote = Boolean(entry.note && entry.note.trim());

          const diffColor =
            prob.difficulty === 'Easy'
              ? 'var(--positive-badge)'
              : prob.difficulty === 'Hard'
              ? 'var(--danger-badge)'
              : 'var(--accent-primary)';

          return (
            <div key={idx} className="px-4 py-3.5 space-y-2.5 hover:bg-black/[0.02] transition">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => cycleStatus(prob.title)}
                  title={`Status: ${status.toUpperCase()} — Click to cycle Todo → Attempted → Solved`}
                  className="flex items-center gap-3 text-left flex-1 min-w-0"
                >
                  {status === 'solved' ? (
                    <CheckCircle2
                      className="w-5 h-5 shrink-0"
                      style={{ color: 'var(--positive-badge)' }}
                    />
                  ) : status === 'attempted' ? (
                    <Clock className="w-5 h-5 shrink-0" style={{ color: '#D97706' }} />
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
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono ux-text-muted mt-0.5">
                      <span>{prob.platform}</span>
                      <span>•</span>
                      <span className="font-bold" style={{ color: diffColor }}>
                        {prob.difficulty}
                      </span>
                      {status === 'attempted' && (
                        <>
                          <span>•</span>
                          <span className="font-bold" style={{ color: '#D97706' }}>
                            Attempted
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </button>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0 pl-8 sm:pl-0">
                  <button
                    type="button"
                    onClick={() => toggleRevise(prob.title)}
                    title={entry.revise ? 'Remove bookmark' : 'Bookmark to Revise Later'}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl ux-card text-[11px] font-bold hover:opacity-85"
                    style={
                      entry.revise
                        ? { color: '#D97706', borderColor: '#D97706' }
                        : undefined
                    }
                  >
                    <Bookmark
                      className="w-3.5 h-3.5"
                      style={{ fill: entry.revise ? '#D97706' : 'none' }}
                    />
                    <span className="hidden md:inline">Revise</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOpenNoteTitle(isNoteOpen ? null : prob.title)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold hover:opacity-85 ${
                      isNoteOpen ? 'ux-badge-primary' : 'ux-card'
                    }`}
                  >
                    <StickyNote className="w-3.5 h-3.5" />
                    <span>{hasNote ? 'Note ●' : 'Note'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => copyPrompt(prob)}
                    title={`Copy ${langMeta.name} AI Tutor prompt`}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl ux-card text-[11px] font-bold hover:opacity-85"
                  >
                    {copiedTitle === prob.title ? (
                      <>
                        <Check
                          className="w-3.5 h-3.5"
                          style={{ color: 'var(--positive-badge)' }}
                        />
                        <span style={{ color: 'var(--positive-badge)' }}>Copied</span>
                      </>
                    ) : (
                      <>
                        <Sparkles
                          className="w-3.5 h-3.5"
                          style={{ color: 'var(--accent-primary)' }}
                        />
                        <span>AI Prompt</span>
                      </>
                    )}
                  </button>

                  <a
                    href={prob.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl ux-btn-primary text-xs font-extrabold hover:opacity-90 shrink-0"
                    title={`Solve ${prob.title}`}
                  >
                    <span>Solve</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {isNoteOpen && (
                <div className="pl-0 sm:pl-8 pt-1">
                  <textarea
                    rows={2}
                    value={entry.note || ''}
                    onChange={(e) => updateNote(prob.title, e.target.value)}
                    placeholder={`Save your ${langMeta.name} invariant, edge case, or mistake for "${prob.title}" (synced with Ch. 25 Curated DSA Sheet)...`}
                    className="w-full rounded-xl ux-card px-3 py-2 text-xs ux-text-main focus:outline-none resize-y"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
