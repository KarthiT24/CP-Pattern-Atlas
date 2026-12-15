import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Plus,
  Trash2,
  Copy,
  Check,
  Timer,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Sparkles,
} from 'lucide-react';
import {
  STAR_CATEGORIES,
  COMPANY_CULTURE_RUBRICS,
  WEAK_VS_STRONG_EXAMPLES,
  BEHAVIORAL_CHECK,
  loadStarStories,
  saveStarStories,
} from '../data/behavioralData';

function formatSecs(s) {
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export default function BehavioralStarView({
  stepKind, // 'behav-rubric' | 'behav-star-bank' | 'behav-check'
  completedChecks = {},
  onCompleteCheck,
  onRecordActivity,
}) {
  // Step 1 state
  const [companyIdx, setCompanyIdx] = useState(0);
  const [compareIdx, setCompareIdx] = useState(0);
  const [showStrong, setShowStrong] = useState(true);

  // Step 2 state (Zero-Login Local STAR Builder + 2m Rehearsal Timer)
  const [stories, setStories] = useState(() => loadStarStories());
  const [filterCat, setFilterCat] = useState('All');
  const [editingId, setEditingId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [rehearseSecs, setRehearseSecs] = useState(0);
  const [rehearseRunning, setRehearseRunning] = useState(false);

  // Step 3 state
  const [checkPick, setCheckPick] = useState(null);

  useEffect(() => {
    const sync = () => setStories(loadStarStories());
    window.addEventListener('cp-tracker-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('cp-tracker-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => {
    if (!rehearseRunning) return;
    const id = setInterval(() => setRehearseSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [rehearseRunning]);

  const persistStories = (next) => {
    setStories(next);
    saveStarStories(next);
    if (onRecordActivity) onRecordActivity();
  };

  const addNewStory = () => {
    const id = `story-${Date.now()}`;
    const fresh = {
      id,
      title: 'New STAR Interview Story',
      category: filterCat === 'All' ? 'Ownership' : filterCat,
      situation: '',
      task: '',
      action: '',
      result: '',
    };
    persistStories([fresh, ...stories]);
    setEditingId(id);
  };

  const updateStoryField = (id, field, value) => {
    const next = stories.map((st) => (st.id === id ? { ...st, [field]: value } : st));
    persistStories(next);
  };

  const deleteStory = (id) => {
    persistStories(stories.filter((st) => st.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const copyStory = (st) => {
    const formatted = `[${st.category}] ${st.title}\n\nS (Situation): ${st.situation}\nT (Task): ${st.task}\nA (Action): ${st.action}\nR (Result): ${st.result}`;
    navigator.clipboard?.writeText(formatted).catch(() => {});
    setCopiedId(st.id);
    setTimeout(() => setCopiedId((c) => (c === st.id ? null : c)), 1800);
  };

  // =========================================================================
  // STEP 1: FAANG LEADERSHIP RUBRICS + WEAK VS STRONG ANSWER COMPARATOR
  // =========================================================================
  if (stepKind === 'behav-rubric') {
    const rubric = COMPANY_CULTURE_RUBRICS[companyIdx] || COMPANY_CULTURE_RUBRICS[0];
    const example = WEAK_VS_STRONG_EXAMPLES[compareIdx] || WEAK_VS_STRONG_EXAMPLES[0];

    return (
      <div className="space-y-6 min-w-0">
        {/* Company Rubric Switcher */}
        <section className="ux-panel p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl ux-badge-primary flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </span>
              <div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider ux-text-muted">
                  Engineering Culture Bar Cheat-Sheet
                </div>
                <h2 className="text-base sm:text-lg font-extrabold ux-text-main">
                  What Interviewers Actually Score
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {COMPANY_CULTURE_RUBRICS.map((c, idx) => (
                <button
                  key={c.company}
                  type="button"
                  onClick={() => setCompanyIdx(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    idx === companyIdx ? 'ux-btn-primary' : 'ux-inset-interactive'
                  }`}
                >
                  {c.company.split('(')[0].trim()}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl ux-editorial-quote px-4 py-3 text-xs sm:text-sm ux-text-main">
            <strong style={{ color: 'var(--accent-primary)' }}>{rubric.company}: </strong>
            {rubric.headline}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {rubric.pillars.map((p, idx) => (
              <div key={idx} className="p-3.5 rounded-xl ux-inset text-xs ux-text-body leading-relaxed">
                {p}
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Weak vs Strong Signal Comparator */}
        <section className="ux-panel p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div
                className="text-[11px] font-mono font-bold uppercase tracking-wider"
                style={{ color: 'var(--accent-primary)' }}
              >
                Interactive Signal Comparator
              </div>
              <h3 className="text-base font-extrabold ux-text-main">
                Weak Answer vs. Senior Hire STAR Signal
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {WEAK_VS_STRONG_EXAMPLES.map((ex, idx) => (
                <button
                  key={ex.topic}
                  type="button"
                  onClick={() => setCompareIdx(idx)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                    idx === compareIdx ? 'ux-badge-primary' : 'ux-inset-interactive'
                  }`}
                >
                  {ex.topic}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowStrong(false)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                !showStrong ? 'ux-btn-primary' : 'ux-inset-interactive'
              }`}
            >
              ✗ Red-Flag Answer
            </button>
            <button
              type="button"
              onClick={() => setShowStrong(true)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                showStrong ? 'ux-btn-primary' : 'ux-inset-interactive'
              }`}
            >
              ✓ Strong Senior STAR
            </button>
          </div>

          <motion.div
            key={`${compareIdx}-${showStrong}`}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl ux-inset border space-y-2"
            style={{
              borderColor: showStrong ? 'var(--positive-badge)' : 'var(--danger-badge)',
            }}
          >
            <div
              className="text-[11px] font-mono font-extrabold uppercase"
              style={{ color: showStrong ? 'var(--positive-badge)' : 'var(--danger-badge)' }}
            >
              {showStrong ? '✓ Strong Hire Signal' : '✗ Weak / No-Hire Signal'}
            </div>
            <p className="text-xs sm:text-sm ux-text-main leading-relaxed">
              {showStrong ? example.strong : example.weak}
            </p>
            {showStrong && (
              <div className="pt-2 border-t text-xs ux-text-muted" style={{ borderColor: 'var(--border-card)' }}>
                <strong>Why it wins: </strong>
                {example.signal}
              </div>
            )}
          </motion.div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // STEP 2: ZERO-LOGIN LOCAL STAR STORY BUILDER + 2-MIN REHEARSAL TIMER
  // =========================================================================
  if (stepKind === 'behav-star-bank') {
    const visibleStories =
      filterCat === 'All'
        ? stories
        : stories.filter((s) => s.category === filterCat);
    const overTime = rehearseSecs > 120;

    return (
      <div className="space-y-5 min-w-0">
        {/* Top Controls: 2-Minute Rehearsal Pacer + Add Story */}
        <div className="ux-panel p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className="px-3 py-1.5 rounded-xl ux-inset font-mono text-sm font-extrabold inline-flex items-center gap-1.5"
              style={{
                color: overTime
                  ? 'var(--danger-badge)'
                  : rehearseSecs >= 90
                  ? '#D97706'
                  : 'var(--positive-badge)',
              }}
            >
              <Timer className="w-4 h-4" />
              <span>{formatSecs(rehearseSecs)} / 02:00</span>
            </div>

            <button
              type="button"
              onClick={() => setRehearseRunning((r) => !r)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg ux-inset-interactive text-xs font-bold"
            >
              {rehearseRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{rehearseRunning ? 'Pause' : 'Rehearse'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setRehearseRunning(false);
                setRehearseSecs(0);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg ux-inset-interactive text-xs font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>

            <span className="text-[11px] ux-text-muted">
              {overTime ? 'Over 2m — tighten Situation & focus on Action + Result!' : 'Target 90s–120s per STAR answer'}
            </span>
          </div>

          <button
            type="button"
            onClick={addNewStory}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl ux-btn-primary text-xs font-extrabold shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add STAR Story</span>
          </button>
        </div>

        {/* Competency Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {['All', ...STAR_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                filterCat === cat ? 'ux-badge-primary' : 'ux-inset-interactive'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Story Cards */}
        <div className="space-y-3.5">
          {visibleStories.map((st) => {
            const isEditing = editingId === st.id;
            return (
              <div key={st.id} className="ux-panel p-5 space-y-3.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      {isEditing ? (
                        <select
                          value={st.category}
                          onChange={(e) => updateStoryField(st.id, 'category', e.target.value)}
                          className="px-2 py-0.5 rounded-lg ux-inset text-[11px] font-bold ux-text-main"
                        >
                          {STAR_CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="px-2 py-0.5 rounded-md ux-badge-primary text-[10px] font-bold">
                          {st.category}
                        </span>
                      )}
                      <span className="text-[10px] font-mono ux-text-muted">
                        Saved locally · Included in JSON Backup
                      </span>
                    </div>

                    {isEditing ? (
                      <input
                        type="text"
                        value={st.title}
                        onChange={(e) => updateStoryField(st.id, 'title', e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl ux-inset text-sm font-extrabold ux-text-main focus:outline-none"
                      />
                    ) : (
                      <h3 className="text-sm sm:text-base font-extrabold ux-text-main">
                        {st.title}
                      </h3>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditingId(isEditing ? null : st.id)}
                      className="px-2.5 py-1.5 rounded-lg ux-inset-interactive text-[11px] font-bold"
                    >
                      {isEditing ? 'Done ✓' : 'Edit'}
                    </button>
                    <button
                      type="button"
                      onClick={() => copyStory(st)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg ux-inset-interactive text-[11px] font-bold"
                    >
                      {copiedId === st.id ? (
                        <Check className="w-3.5 h-3.5" style={{ color: 'var(--positive-badge)' }} />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedId === st.id ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteStory(st.id)}
                      title="Delete story"
                      className="p-1.5 rounded-lg ux-inset-interactive hover:opacity-80"
                    >
                      <Trash2 className="w-3.5 h-3.5" style={{ color: 'var(--danger-badge)' }} />
                    </button>
                  </div>
                </div>

                {/* S-T-A-R Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {[
                    { key: 'situation', label: 'S · Situation (15% time)', placeholder: 'Context, scale & stakes...' },
                    { key: 'task', label: 'T · Task (10% time)', placeholder: 'What YOU specifically owned...' },
                    { key: 'action', label: 'A · Action — "I, not We" (60% time)', placeholder: 'Trade-offs YOU analyzed, code/RFCs YOU drove...' },
                    { key: 'result', label: 'R · Result — Metrics! (15% time)', placeholder: 'Latency %, revenue $, outages prevented, learnings...' },
                  ].map((f) => (
                    <div key={f.key} className="p-3 rounded-xl ux-inset space-y-1">
                      <div
                        className="text-[10px] font-mono font-extrabold uppercase"
                        style={{
                          color:
                            f.key === 'result'
                              ? 'var(--positive-badge)'
                              : f.key === 'action'
                              ? 'var(--accent-primary)'
                              : 'var(--text-muted)',
                        }}
                      >
                        {f.label}
                      </div>
                      {isEditing ? (
                        <textarea
                          rows={3}
                          value={st[f.key] || ''}
                          onChange={(e) => updateStoryField(st.id, f.key, e.target.value)}
                          placeholder={f.placeholder}
                          className="w-full rounded-lg ux-card px-2.5 py-1.5 text-xs ux-text-main focus:outline-none resize-y"
                        />
                      ) : (
                        <p className="text-xs ux-text-body leading-relaxed">
                          {st[f.key] || <span className="italic opacity-60">Click Edit to fill in...</span>}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // STEP 3: BEHAVIORAL SIGNAL CHECK (+50 XP)
  // =========================================================================
  const isMastered = !!completedChecks['track-behavioral'];

  return (
    <div className="space-y-5 min-w-0">
      <div className="ux-panel p-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs ux-text-body">
        <div className="p-3 rounded-xl ux-inset">
          <strong className="ux-text-main block mb-1">The 6-Story Rule</strong>
          Prepare 6 crisp stories covering Ownership, Conflict, Failure, Ambiguity, Scaling &amp; Mentorship — they flex across 95% of behavioral questions!
        </div>
        <div className="p-3 rounded-xl ux-inset">
          <strong className="ux-text-main block mb-1">2-Minute Pacing</strong>
          Give a crisp 2-minute summary first, then pause and invite the interviewer to drill deeper into architecture or trade-offs.
        </div>
        <div className="p-3 rounded-xl ux-inset">
          <strong className="ux-text-main block mb-1">Always Close With Learning</strong>
          For failure stories, end with the systemic automated guardrail or process change YOU instituted.
        </div>
      </div>

      <div className="ux-panel p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div
            className="text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5"
            style={{ color: 'var(--accent-primary)' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Behavioral Readiness Check (+50 XP)</span>
          </div>
          {isMastered && (
            <span className="text-xs font-bold" style={{ color: 'var(--positive-badge)' }}>
              ✓ Mastered
            </span>
          )}
        </div>

        <h4 className="text-sm sm:text-base font-extrabold ux-text-main">
          {BEHAVIORAL_CHECK.question}
        </h4>

        <div className="space-y-2">
          {BEHAVIORAL_CHECK.options.map((opt) => {
            const picked = checkPick === opt.id;
            const show = picked || (isMastered && opt.correct);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setCheckPick(opt.id);
                  if (opt.correct && onCompleteCheck) onCompleteCheck('track-behavioral', 50);
                }}
                className="w-full p-3.5 rounded-xl ux-inset-interactive text-left text-xs sm:text-sm flex items-start justify-between gap-3 border"
                style={
                  show
                    ? {
                        borderColor: opt.correct
                          ? 'var(--positive-badge)'
                          : 'var(--danger-badge)',
                      }
                    : undefined
                }
              >
                <span className="ux-text-main">{opt.text}</span>
                {show &&
                  (opt.correct ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--positive-badge)' }} />
                  ) : (
                    <XCircle className="w-4 h-4 shrink-0" style={{ color: 'var(--danger-badge)' }} />
                  ))}
              </button>
            );
          })}
        </div>

        {(checkPick || isMastered) && (
          <div className="rounded-xl ux-editorial-quote px-4 py-2.5 text-xs ux-text-main">
            <strong>Takeaway: </strong>
            {BEHAVIORAL_CHECK.explanation}
          </div>
        )}
      </div>
    </div>
  );
}