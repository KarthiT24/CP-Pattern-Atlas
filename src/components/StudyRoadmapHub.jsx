import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarClock,
  CheckCircle2,
  Compass,
  Play,
  ArrowRight,
  Sparkles,
  Lock,
  RotateCcw,
} from 'lucide-react';
import {
  FAANG_DSA_PROBLEMS,
  STUDY_ROADMAPS,
  SPACED_INTERVAL_DAYS,
  loadProblemTracker,
  saveProblemTracker,
  getNextReviewInfo,
} from '../data/faangSheetData';

const PROBLEM_BY_ID = FAANG_DSA_PROBLEMS.reduce((acc, p) => {
  acc[p.id] = p;
  return acc;
}, {});

export default function StudyRoadmapHub({
  onJumpAlgorithm,
  onNavigateChapter,
  onRecordActivity,
  onEarnXp,
}) {
  const [tracker, setTracker] = useState(() => loadProblemTracker());
  const [selectedPlanId, setSelectedPlanId] = useState(() => {
    return localStorage.getItem('cp_atlas_active_roadmap') || STUDY_ROADMAPS[1].id;
  });

  useEffect(() => {
    const sync = () => setTracker(loadProblemTracker());
    window.addEventListener('cp-tracker-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('cp-tracker-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const handleSelectPlan = (planId) => {
    setSelectedPlanId(planId);
    try {
      localStorage.setItem('cp_atlas_active_roadmap', planId);
    } catch {}
  };

  const markReviewed = (prob) => {
    const next = { ...tracker };
    const cur = next[prob.title] || { status: 'solved', revise: false, note: '' };
    const nextCount = (cur.reviewCount || 0) + 1;
    next[prob.title] = {
      ...cur,
      status: 'solved',
      reviewCount: nextCount,
      lastReviewedAt: Date.now(),
    };
    setTracker(next);
    saveProblemTracker(next);
    window.dispatchEvent(new Event('cp-tracker-updated'));
    if (onRecordActivity) onRecordActivity();
    if (onEarnXp) onEarnXp(15, `Spaced Review #${nextCount}: ${prob.title}`);
  };

  // Spaced-Repetition Queue (+3d / +7d / +21d)
  const reviewQueue = useMemo(() => {
    const due = [];
    const upcoming = [];
    let mastered = 0;

    FAANG_DSA_PROBLEMS.forEach((p) => {
      const entry = tracker[p.title];
      const info = getNextReviewInfo(entry);
      if (!info) return;
      if (info.status === 'mastered') {
        mastered += 1;
      } else if (info.isDue) {
        due.push({ prob: p, info, entry });
      } else {
        upcoming.push({ prob: p, info, entry });
      }
    });

    upcoming.sort((a, b) => (a.info.daysLeft || 99) - (b.info.daysLeft || 99));
    return { due, upcoming, mastered };
  }, [tracker]);

  const activePlan =
    STUDY_ROADMAPS.find((r) => r.id === selectedPlanId) || STUDY_ROADMAPS[0];

  const planStats = useMemo(() => {
    const allIds = Array.from(
      new Set(activePlan.milestones.flatMap((m) => m.problemIds))
    );
    const solved = allIds.filter((id) => {
      const p = PROBLEM_BY_ID[id];
      return p && tracker[p.title]?.status === 'solved';
    }).length;
    return {
      total: allIds.length,
      solved,
      pct: Math.round((solved / Math.max(1, allIds.length)) * 100),
    };
  }, [activePlan, tracker]);

  return (
    <div className="space-y-6 min-w-0">
      {/* 1. Spaced-Repetition (+3d / +7d / +21d) Review Queue */}
      <section className="ux-panel p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div
              className="text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: 'var(--accent-primary)' }}
            >
              <CalendarClock className="w-3.5 h-3.5" />
              <span>Spaced-Repetition Engine ({SPACED_INTERVAL_DAYS.map((d) => `+${d}d`).join(' → ')})</span>
            </div>
            <h2 className="text-lg font-extrabold ux-text-main">
              Retention &amp; Review Queue
            </h2>
            <p className="text-xs ux-text-body">
              Solved problems automatically surface at 3 days, 7 days, and 21 days so invariants stick in long-term interview memory.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono font-bold">
            <span className="px-2.5 py-1 rounded-lg ux-inset" style={{ color: '#D97706' }}>
              {reviewQueue.due.length} Due Now
            </span>
            <span
              className="px-2.5 py-1 rounded-lg ux-inset"
              style={{ color: 'var(--positive-badge)' }}
            >
              {reviewQueue.mastered} Long-Term ✓
            </span>
          </div>
        </div>

        {reviewQueue.due.length > 0 ? (
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: '#D97706' }}>
              Due for Review Today
            </div>
            {reviewQueue.due.map(({ prob, info }) => (
              <div
                key={prob.id}
                className="p-3.5 rounded-xl ux-inset flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs sm:text-sm font-extrabold ux-text-main">
                      {prob.title}
                    </span>
                    <span className="px-2 py-0.5 rounded-md ux-badge-primary text-[10px] font-bold">
                      {prob.patternLabel}
                    </span>
                    <span className="text-[10px] font-mono font-bold" style={{ color: '#D97706' }}>
                      {info.label}
                    </span>
                  </div>
                  <div className="text-[11px] ux-text-muted font-mono mt-0.5">
                    Target: {prob.targetComplexity}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  {onJumpAlgorithm && (
                    <button
                      type="button"
                      onClick={() => onJumpAlgorithm(prob.approachId, prob.variantId)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg ux-card text-[11px] font-bold"
                    >
                      <Play className="w-3 h-3" style={{ color: 'var(--accent-primary)' }} />
                      <span>Visual Lab</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => markReviewed(prob)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg ux-btn-primary text-[11px] font-bold"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Mark Reviewed (+15 XP)</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : reviewQueue.upcoming.length > 0 ? (
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider ux-text-muted">
              All caught up! Next Scheduled Reviews
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {reviewQueue.upcoming.slice(0, 4).map(({ prob, info }) => (
                <div
                  key={prob.id}
                  className="p-3 rounded-xl ux-inset flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold ux-text-main truncate">{prob.title}</div>
                    <div className="text-[10px] font-mono ux-text-muted">
                      {prob.patternLabel} · {info.label}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => markReviewed(prob)}
                    className="px-2.5 py-1 rounded-lg ux-card text-[10px] font-bold shrink-0 hover:opacity-85"
                  >
                    Review Early
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl ux-inset text-xs ux-text-body flex flex-wrap items-center justify-between gap-2">
            <span>
              Mark any problem <strong>Solved</strong> in Step 1 (Curated DSA Sheet) to automatically schedule its +3d / +7d / +21d spaced-repetition reviews!
            </span>
            {onNavigateChapter && (
              <button
                type="button"
                onClick={() => onNavigateChapter('dsa-sheet', 1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg ux-btn-primary text-xs font-bold"
              >
                <span>Open DSA Sheet</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        )}
      </section>

      {/* 2. Guided Study Roadmaps (4-Week / 8-Week / 12-Week) */}
      <section className="ux-panel p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div
              className="text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: 'var(--accent-primary)' }}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Guided Study Roadmaps</span>
            </div>
            <h2 className="text-lg font-extrabold ux-text-main">
              Pick Your Interview Timeline
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {STUDY_ROADMAPS.map((plan) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => handleSelectPlan(plan.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  plan.id === selectedPlanId ? 'ux-btn-primary' : 'ux-inset-interactive'
                }`}
              >
                {plan.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Active Plan Header + Live Completion Ring/Bar */}
        <div className="p-4 rounded-xl ux-inset space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold ux-text-main">
                {activePlan.name}
              </h3>
              <div className="text-[11px] font-mono ux-text-muted">{activePlan.duration}</div>
            </div>
            <div className="text-right font-mono">
              <div
                className="text-base font-extrabold"
                style={{ color: 'var(--positive-badge)' }}
              >
                {planStats.pct}%
              </div>
              <div className="text-[10px] ux-text-muted">
                {planStats.solved} / {planStats.total} core problems
              </div>
            </div>
          </div>
          <p className="text-xs ux-text-body leading-relaxed">{activePlan.summary}</p>
          <div className="w-full h-2 rounded-full ux-card overflow-hidden">
            <motion.div
              initial={false}
              animate={{ width: `${Math.max(planStats.solved > 0 ? 4 : 0, planStats.pct)}%` }}
              transition={{ duration: 0.4 }}
              className="h-full rounded-full"
              style={{ backgroundColor: 'var(--positive-badge)' }}
            />
          </div>
        </div>

        {/* Weekly Milestones */}
        <div className="space-y-3">
          {activePlan.milestones.map((ms, idx) => {
            const probs = ms.problemIds.map((id) => PROBLEM_BY_ID[id]).filter(Boolean);
            const doneCount = probs.filter(
              (p) => tracker[p.title]?.status === 'solved'
            ).length;
            const msPct = Math.round((doneCount / Math.max(1, probs.length)) * 100);

            return (
              <div key={idx} className="p-4 rounded-xl ux-inset space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md ux-badge-primary text-[10px] font-mono font-extrabold">
                        {ms.week}
                      </span>
                      <span className="text-xs sm:text-sm font-extrabold ux-text-main">
                        {ms.focus}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold ux-text-muted">
                      {doneCount}/{probs.length} ({msPct}%)
                    </span>
                    {onNavigateChapter && (
                      <button
                        type="button"
                        onClick={() => onNavigateChapter(ms.chapterId, 1)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ux-card text-[11px] font-bold hover:opacity-85"
                      >
                        <Sparkles className="w-3 h-3" style={{ color: 'var(--accent-primary)' }} />
                        <span>Study Chapter</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {probs.map((p) => {
                    const solved = tracker[p.title]?.status === 'solved';
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() =>
                          onJumpAlgorithm && onJumpAlgorithm(p.approachId, p.variantId)
                        }
                        className="px-3 py-2 rounded-lg ux-card text-left flex items-center justify-between gap-2 hover:opacity-90 transition"
                        title={`Open ${p.patternLabel} animated visualizer`}
                      >
                        <div className="min-w-0">
                          <div
                            className={`text-xs font-bold truncate ${
                              solved ? 'line-through opacity-60 ux-text-muted' : 'ux-text-main'
                            }`}
                          >
                            {p.title}
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] font-mono ux-text-muted">
                            <span>{p.difficulty}</span>
                            {p.isPremiumClassic && (
                              <Lock className="w-2.5 h-2.5" style={{ color: '#D97706' }} />
                            )}
                          </div>
                        </div>
                        {solved ? (
                          <CheckCircle2
                            className="w-4 h-4 shrink-0"
                            style={{ color: 'var(--positive-badge)' }}
                          />
                        ) : (
                          <Play
                            className="w-3 h-3 shrink-0 opacity-65"
                            style={{ color: 'var(--accent-primary)' }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
