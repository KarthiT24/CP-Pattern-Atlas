import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  CheckCircle2,
  Circle,
  Clock,
  Bookmark,
  Sparkles,
  ExternalLink,
  StickyNote,
  Play,
  Copy,
  Check,
  Shuffle,
  RotateCcw,
  Eye,
  EyeOff,
  Building2,
  Layers,
  Filter,
  Lock,
  CalendarClock,
} from 'lucide-react';
import {
  FAANG_COMPANIES,
  SHEET_TRACKS,
  FAANG_DSA_PROBLEMS,
  loadProblemTracker,
  saveProblemTracker,
  buildAiTutorPrompt,
  getNextReviewInfo,
} from '../data/faangSheetData';
import { LANGUAGE_META } from '../data/languageCurricula';
import { InlineText } from '../utils/renderInlineCode';

const STATUS_CYCLE = ['todo', 'attempted', 'solved'];

export default function FaangDsaSheet({
  selectedLang = 'rust',
  onJumpAlgorithm,
  onRecordActivity,
  onEarnXp,
}) {
  const [tracker, setTracker] = useState(() => loadProblemTracker());
  const [search, setSearch] = useState('');
  const [company, setCompany] = useState('All');
  const [sheet, setSheet] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [patternFilter, setPatternFilter] = useState('All');

  const [expandedId, setExpandedId] = useState(null);
  const [revealedHints, setRevealedHints] = useState({});
  const [copiedId, setCopiedId] = useState(null);
  const [highlightedId, setHighlightedId] = useState(null);

  const langMeta = LANGUAGE_META[selectedLang] || LANGUAGE_META.rust;

  // Listen for tracker updates triggered by PracticeProblemsSection or MockInterviewStudio
  useEffect(() => {
    const sync = () => setTracker(loadProblemTracker());
    window.addEventListener('cp-tracker-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('cp-tracker-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const persistTracker = (updater) => {
    setTracker((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveProblemTracker(next);
      window.dispatchEvent(new Event('cp-tracker-updated'));
      return next;
    });
  };

  const getEntry = (title) => tracker[title] || { status: 'todo', revise: false, note: '' };

  const cycleStatus = (prob) => {
    const cur = getEntry(prob.title);
    const nextIdx = (STATUS_CYCLE.indexOf(cur.status || 'todo') + 1) % STATUS_CYCLE.length;
    const nextStatus = STATUS_CYCLE[nextIdx];
    const shouldAwardXp = nextStatus === 'solved' && !cur.xpAwarded;

    const now = Date.now();
    persistTracker((prev) => ({
      ...prev,
      [prob.title]: {
        ...cur,
        status: nextStatus,
        xpAwarded: cur.xpAwarded || nextStatus === 'solved',
        solvedAt: nextStatus === 'solved' ? cur.solvedAt || now : cur.solvedAt,
        updatedAt: now,
      },
    }));

    if (nextStatus === 'solved' || nextStatus === 'attempted') {
      if (onRecordActivity) onRecordActivity();
    }
    if (shouldAwardXp && onEarnXp) {
      onEarnXp(25, `Solved ${prob.title}`);
    }
  };

  const markReviewedToday = (prob) => {
    const cur = getEntry(prob.title);
    const nextCount = (cur.reviewCount || 0) + 1;
    persistTracker((prev) => ({
      ...prev,
      [prob.title]: {
        ...cur,
        status: 'solved',
        reviewCount: nextCount,
        lastReviewedAt: Date.now(),
      },
    }));
    if (onRecordActivity) onRecordActivity();
    if (onEarnXp) onEarnXp(15, `Spaced Review #${nextCount}: ${prob.title}`);
  };

  const toggleRevise = (prob) => {
    const cur = getEntry(prob.title);
    persistTracker((prev) => ({
      ...prev,
      [prob.title]: { ...cur, revise: !cur.revise },
    }));
  };

  const updateNote = (prob, noteText) => {
    const cur = getEntry(prob.title);
    persistTracker((prev) => ({
      ...prev,
      [prob.title]: { ...cur, note: noteText },
    }));
  };

  const handleCopyPrompt = (prob) => {
    const prompt = buildAiTutorPrompt(prob, selectedLang);
    navigator.clipboard?.writeText(prompt).catch(() => {});
    setCopiedId(prob.id);
    setTimeout(() => setCopiedId((cur) => (cur === prob.id ? null : cur)), 2000);
  };

  const uniquePatterns = useMemo(() => {
    return Array.from(new Set(FAANG_DSA_PROBLEMS.map((p) => p.patternLabel)));
  }, []);

  // Global stats across all 50 FAANG problems
  const stats = useMemo(() => {
    let solved = 0;
    let attempted = 0;
    let revise = 0;
    let dueReview = 0;
    const byDiff = {
      Easy: { total: 0, solved: 0 },
      Medium: { total: 0, solved: 0 },
      Hard: { total: 0, solved: 0 },
    };

    FAANG_DSA_PROBLEMS.forEach((p) => {
      const entry = tracker[p.title] || { status: 'todo', revise: false };
      if (byDiff[p.difficulty]) byDiff[p.difficulty].total += 1;
      if (entry.status === 'solved') {
        solved += 1;
        if (byDiff[p.difficulty]) byDiff[p.difficulty].solved += 1;
        const rInfo = getNextReviewInfo(entry);
        if (rInfo?.isDue) dueReview += 1;
      } else if (entry.status === 'attempted') {
        attempted += 1;
      }
      if (entry.revise) revise += 1;
    });

    return {
      total: FAANG_DSA_PROBLEMS.length,
      solved,
      attempted,
      revise,
      dueReview,
      pct: Math.round((solved / Math.max(1, FAANG_DSA_PROBLEMS.length)) * 100),
      byDiff,
    };
  }, [tracker]);

  const filteredProblems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAANG_DSA_PROBLEMS.filter((p) => {
      const entry = tracker[p.title] || { status: 'todo', revise: false, note: '' };
      if (company !== 'All' && !p.companies.includes(company)) return false;
      if (sheet !== 'All' && !p.sheets.includes(sheet)) return false;
      if (difficulty !== 'All' && p.difficulty !== difficulty) return false;
      if (patternFilter !== 'All' && p.patternLabel !== patternFilter) return false;
      if (statusFilter === 'revise' && !entry.revise) return false;
      if (statusFilter === 'due') {
        const rInfo = getNextReviewInfo(entry);
        if (!rInfo?.isDue) return false;
      }
      if (
        ['todo', 'attempted', 'solved'].includes(statusFilter) &&
        (entry.status || 'todo') !== statusFilter
      ) {
        return false;
      }
      if (q) {
        const hay = `${p.title} ${p.platform} ${p.patternLabel} ${p.companies.join(' ')} ${p.sheets.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tracker, search, company, sheet, difficulty, statusFilter, patternFilter]);

  const hasActiveFilters =
    search !== '' ||
    company !== 'All' ||
    sheet !== 'All' ||
    difficulty !== 'All' ||
    statusFilter !== 'All' ||
    patternFilter !== 'All';

  const resetFilters = () => {
    setSearch('');
    setCompany('All');
    setSheet('All');
    setDifficulty('All');
    setStatusFilter('All');
    setPatternFilter('All');
  };

  const handlePickRandom = () => {
    const pool = filteredProblems.filter(
      (p) => (tracker[p.title]?.status || 'todo') !== 'solved'
    );
    const source = pool.length > 0 ? pool : filteredProblems;
    if (source.length === 0) return;
    const pick = source[Math.floor(Math.random() * source.length)];
    setExpandedId(pick.id);
    setHighlightedId(pick.id);
    setTimeout(() => {
      const el = document.getElementById(`faang-prob-${pick.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
    setTimeout(() => setHighlightedId((cur) => (cur === pick.id ? null : cur)), 2400);
  };

  return (
    <div className="space-y-5 min-w-0">
      {/* 1. Zero-Login Progress Dashboard Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="ux-panel p-4 space-y-2 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider ux-text-muted">
            <span>Sheet Progress</span>
            <span className="font-mono" style={{ color: 'var(--accent-primary)' }}>
              {stats.pct}%
            </span>
          </div>
          <div className="text-xl font-extrabold font-mono ux-text-main">
            {stats.solved}{' '}
            <span className="text-xs font-semibold ux-text-muted">/ {stats.total} Solved</span>
          </div>
          <div className="w-full h-1.5 rounded-full ux-inset overflow-hidden">
            <motion.div
              initial={false}
              animate={{ width: `${Math.max(stats.solved > 0 ? 4 : 0, stats.pct)}%` }}
              transition={{ duration: 0.4 }}
              className="h-full rounded-full"
              style={{ backgroundColor: 'var(--positive-badge)' }}
            />
          </div>
        </div>

        <div className="ux-panel p-4 flex flex-col justify-between gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider ux-text-muted">
            Difficulty Split
          </span>
          <div className="flex items-center justify-between gap-2 text-xs font-mono font-bold">
            <span style={{ color: 'var(--positive-badge)' }}>
              E {stats.byDiff.Easy.solved}/{stats.byDiff.Easy.total}
            </span>
            <span style={{ color: 'var(--accent-primary)' }}>
              M {stats.byDiff.Medium.solved}/{stats.byDiff.Medium.total}
            </span>
            <span style={{ color: 'var(--danger-badge)' }}>
              H {stats.byDiff.Hard.solved}/{stats.byDiff.Hard.total}
            </span>
          </div>
          <div className="text-[11px] ux-text-muted">
            {stats.attempted} currently attempted
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            setStatusFilter((cur) => (cur === 'revise' ? 'All' : 'revise'))
          }
          className={`ux-panel p-4 text-left flex flex-col justify-between gap-1.5 transition hover:opacity-95 ${
            statusFilter === 'revise' ? 'ring-2' : ''
          }`}
          style={
            statusFilter === 'revise'
              ? { borderColor: '#D97706', boxShadow: '0 0 0 1px #D97706' }
              : undefined
          }
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider ux-text-muted">
              Revise Queue
            </span>
            <Bookmark
              className="w-3.5 h-3.5"
              style={{ color: '#D97706', fill: stats.revise > 0 ? '#D97706' : 'none' }}
            />
          </div>
          <div className="text-xl font-extrabold font-mono ux-text-main">
            {stats.revise}{' '}
            <span className="text-xs font-semibold ux-text-muted">bookmarked</span>
          </div>
          <div className="text-[11px] ux-text-muted">
            {statusFilter === 'revise' ? 'Showing revise list (click to clear)' : 'Tap to filter review queue'}
          </div>
        </button>

        <div className="ux-panel p-4 flex flex-col justify-between gap-2">
          <div className="text-[11px] font-bold uppercase tracking-wider ux-text-muted">
            Quick Action
          </div>
          <button
            type="button"
            onClick={handlePickRandom}
            disabled={filteredProblems.length === 0}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl ux-btn-primary text-xs font-bold disabled:opacity-40"
          >
            <Shuffle className="w-3.5 h-3.5 shrink-0" />
            <span>Random Unsolved</span>
          </button>
          <div className="text-[11px] ux-text-muted truncate">
            AI Prompts tuned for <strong>{langMeta.name}</strong>
          </div>
        </div>
      </div>

      {/* 2. Multi-Axis Filter Panel (Company + Sheet + Pattern + Difficulty + Status) */}
      <div className="ux-panel p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 ux-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search LeetCode #, problem name, company, or pattern..."
              className="w-full pl-9 pr-3 py-2 rounded-xl ux-inset text-xs sm:text-sm ux-text-main focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl ux-inset text-xs">
              <Filter className="w-3.5 h-3.5 ux-text-muted shrink-0" />
              <select
                value={patternFilter}
                onChange={(e) => setPatternFilter(e.target.value)}
                aria-label="Filter by Pattern"
                className="bg-transparent text-xs font-semibold ux-text-main focus:outline-none cursor-pointer"
              >
                <option value="All">All 16 Patterns</option>
                {uniquePatterns.map((pat) => (
                  <option key={pat} value={pat}>
                    {pat}
                  </option>
                ))}
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl ux-inset-interactive text-xs font-semibold"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Company Tag Pills */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider ux-text-muted">
            <Building2 className="w-3 h-3" />
            <span>Company Frequency Filter</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['All', ...FAANG_COMPANIES].map((comp) => {
              const active = company === comp;
              return (
                <button
                  key={comp}
                  type="button"
                  onClick={() => setCompany(comp)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                    active ? 'ux-btn-primary' : 'ux-inset-interactive'
                  }`}
                >
                  {comp}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sheet + Difficulty + Status Filter Row */}
        <div
          className="pt-3 border-t flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: 'var(--border-card)' }}
        >
          {/* Sheets */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ux-text-muted mr-1">
              <Layers className="w-3 h-3" /> Sheet:
            </span>
            {['All', ...SHEET_TRACKS].map((tr) => (
              <button
                key={tr}
                type="button"
                onClick={() => setSheet(tr)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                  sheet === tr ? 'ux-badge-primary font-bold' : 'ux-inset-interactive'
                }`}
              >
                {tr}
              </button>
            ))}
          </div>

          {/* Difficulty & Status */}
          <div className="flex flex-wrap items-center gap-1.5">
            {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setDifficulty(diff)}
                className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition ${
                  difficulty === diff ? 'ux-badge-primary font-bold' : 'ux-inset-interactive'
                }`}
              >
                {diff}
              </button>
            ))}

            <span className="ux-text-muted text-xs px-0.5">|</span>

            {[
              { id: 'All', label: 'Any Status' },
              { id: 'todo', label: 'Todo' },
              { id: 'attempted', label: 'Attempted' },
              { id: 'solved', label: 'Solved' },
              { id: 'revise', label: '★ Revise' },
              { id: 'due', label: `Due (${stats.dueReview})` },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition ${
                  statusFilter === st.id ? 'ux-badge-primary font-bold' : 'ux-inset-interactive'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Problem Count Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs ux-text-muted">
        <span>
          Showing <strong className="ux-text-main font-mono">{filteredProblems.length}</strong> of{' '}
          {FAANG_DSA_PROBLEMS.length} curated interview problems
        </span>
        <span className="font-mono text-[11px]">
          Zero-login localStorage sync · Click status icon to cycle Todo → Attempted → Solved
        </span>
      </div>

      {/* 4. Responsive Problem Cards / Rows */}
      {filteredProblems.length === 0 ? (
        <div className="ux-panel p-8 text-center space-y-3">
          <div className="text-sm font-bold ux-text-main">No problems match your active filters.</div>
          <p className="text-xs ux-text-muted">
            Try clearing one of the company, sheet, or status filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl ux-btn-primary text-xs font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Show All {FAANG_DSA_PROBLEMS.length} Problems</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredProblems.map((prob, index) => {
            const entry = getEntry(prob.title);
            const status = entry.status || 'todo';
            const isExpanded = expandedId === prob.id;
            const isHighlighted = highlightedId === prob.id;
            const hintOpen = !!revealedHints[prob.id];
            const hasNote = Boolean(entry.note && entry.note.trim());
            const reviewInfo = getNextReviewInfo(entry);

            const diffColor =
              prob.difficulty === 'Easy'
                ? 'var(--positive-badge)'
                : prob.difficulty === 'Hard'
                ? 'var(--danger-badge)'
                : 'var(--accent-primary)';

            return (
              <div
                id={`faang-prob-${prob.id}`}
                key={prob.id}
                className={`ux-panel overflow-hidden transition-all ${
                  isHighlighted ? 'ring-2' : ''
                }`}
                style={
                  isHighlighted
                    ? { borderColor: 'var(--accent-primary)', boxShadow: '0 0 0 2px var(--accent-primary)' }
                    : undefined
                }
              >
                <div className="p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  {/* Left: Status Button + Title + Metadata */}
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => cycleStatus(prob)}
                      title={`Status: ${status.toUpperCase()} — Click to cycle`}
                      className="mt-0.5 inline-flex flex-col items-center gap-0.5 shrink-0 group"
                    >
                      {status === 'solved' ? (
                        <CheckCircle2
                          className="w-5 h-5 transition-transform group-hover:scale-110"
                          style={{ color: 'var(--positive-badge)' }}
                        />
                      ) : status === 'attempted' ? (
                        <Clock
                          className="w-5 h-5 transition-transform group-hover:scale-110"
                          style={{ color: '#D97706' }}
                        />
                      ) : (
                        <Circle className="w-5 h-5 ux-text-muted opacity-55 transition-transform group-hover:scale-110" />
                      )}
                      <span
                        className="text-[9px] font-mono font-bold uppercase"
                        style={{
                          color:
                            status === 'solved'
                              ? 'var(--positive-badge)'
                              : status === 'attempted'
                              ? '#D97706'
                              : 'var(--text-muted)',
                        }}
                      >
                        {status === 'solved' ? 'Done' : status === 'attempted' ? 'Try' : 'Todo'}
                      </span>
                    </button>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-[11px] font-mono ux-text-muted">
                          #{String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`text-sm font-extrabold leading-snug ${
                            status === 'solved' ? 'line-through opacity-65 ux-text-muted' : 'ux-text-main'
                          }`}
                        >
                          {prob.title}
                        </span>
                        <span
                          className="px-1.5 py-0.5 rounded text-[10px] font-mono font-extrabold"
                          style={{
                            color: diffColor,
                            backgroundColor: 'var(--bg-inset)',
                          }}
                        >
                          {prob.difficulty}
                        </span>
                        <span className="text-[11px] font-mono ux-text-muted">
                          {prob.platform}
                        </span>
                        {prob.isPremiumClassic && (
                          <span
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold"
                            style={{
                              color: '#D97706',
                              backgroundColor: 'var(--bg-inset)',
                            }}
                            title="Iconic Premium-classic interview concept with original brief & visual lab"
                          >
                            <Lock className="w-2.5 h-2.5" />
                            <span>Premium Classic</span>
                          </span>
                        )}
                        {reviewInfo && (
                          <span
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold"
                            style={{
                              color: reviewInfo.isDue ? '#D97706' : 'var(--positive-badge)',
                              backgroundColor: 'var(--bg-inset)',
                            }}
                          >
                            <CalendarClock className="w-2.5 h-2.5" />
                            <span>{reviewInfo.label}</span>
                          </span>
                        )}
                      </div>

                      {/* Pattern + Company + Sheet Tags */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md ux-badge-primary text-[10px] font-bold">
                          {prob.patternLabel}
                        </span>
                        {prob.companies.slice(0, 4).map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setCompany(c === company ? 'All' : c)}
                            className="px-1.5 py-0.5 rounded-md ux-inset text-[10px] font-semibold ux-text-body hover:opacity-80"
                          >
                            {c}
                          </button>
                        ))}
                        {prob.companies.length > 4 && (
                          <span className="text-[10px] font-mono ux-text-muted">
                            +{prob.companies.length - 4}
                          </span>
                        )}
                        {prob.sheets.map((s) => (
                          <span
                            key={s}
                            className="px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold border"
                            style={{
                              borderColor: 'var(--border-card)',
                              color: 'var(--text-muted)',
                            }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Action Buttons (Revise, Note/Hint, AI Prompt, Visual Lab, LeetCode) */}
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0 pl-8 lg:pl-0">
                    <button
                      type="button"
                      onClick={() => toggleRevise(prob)}
                      title={entry.revise ? 'Remove from Revise Queue' : 'Bookmark to Revise Later'}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${
                        entry.revise ? 'ux-card' : 'ux-inset-interactive'
                      }`}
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
                      <span className="hidden sm:inline">Revise</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : prob.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${
                        isExpanded ? 'ux-badge-primary' : 'ux-inset-interactive'
                      }`}
                      title="Notes & Interview Hint"
                    >
                      <StickyNote className="w-3.5 h-3.5" />
                      <span>{hasNote ? 'Note ●' : 'Hint / Note'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyPrompt(prob)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg ux-inset-interactive text-[11px] font-bold"
                      title={`Copy AI Tutor Prompt tailored for ${langMeta.name}`}
                    >
                      {copiedId === prob.id ? (
                        <>
                          <Check
                            className="w-3.5 h-3.5"
                            style={{ color: 'var(--positive-badge)' }}
                          />
                          <span style={{ color: 'var(--positive-badge)' }}>Copied!</span>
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

                    {onJumpAlgorithm && (
                      <button
                        type="button"
                        onClick={() => onJumpAlgorithm(prob.approachId, prob.variantId)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg ux-inset-interactive text-[11px] font-bold"
                        title={`Open animated ${prob.patternLabel} visualizer`}
                      >
                        <Play className="w-3 h-3" style={{ color: 'var(--accent-primary)' }} />
                        <span>Visual Lab</span>
                      </button>
                    )}

                    <a
                      href={prob.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg ux-btn-primary text-[11px] font-bold"
                    >
                      <span>Solve</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Expandable Hint + Personal Note Drawer */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="overflow-hidden border-t"
                      style={{ borderColor: 'var(--border-card)' }}
                    >
                      <div className="p-4 ux-inset space-y-3">
                        {prob.conceptBrief && (
                          <div className="rounded-xl ux-card px-3.5 py-2.5 text-xs leading-relaxed ux-text-body">
                            <strong className="ux-text-main">Concept Brief: </strong>
                            <InlineText text={prob.conceptBrief} />
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono font-bold ux-text-muted">
                              Target:
                            </span>
                            <span
                              className="px-2 py-0.5 rounded-md ux-card font-mono font-bold text-[11px]"
                              style={{ color: 'var(--positive-badge)' }}
                            >
                              {prob.targetComplexity}
                            </span>
                            {reviewInfo && reviewInfo.status !== 'mastered' && (
                              <button
                                type="button"
                                onClick={() => markReviewedToday(prob)}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md ux-badge-primary text-[11px] font-bold hover:opacity-90"
                              >
                                <CalendarClock className="w-3 h-3" />
                                <span>Mark Reviewed Today (+15 XP)</span>
                              </button>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setRevealedHints((prev) => ({
                                ...prev,
                                [prob.id]: !prev[prob.id],
                              }))
                            }
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg ux-card text-[11px] font-bold hover:opacity-85"
                          >
                            {hintOpen ? (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Hide Interview Hint</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                                <span>Reveal Interview Hint</span>
                              </>
                            )}
                          </button>
                        </div>

                        {hintOpen && (
                          <div className="rounded-xl ux-editorial-quote px-3.5 py-2.5 text-xs leading-relaxed ux-text-main">
                            <strong style={{ color: 'var(--accent-primary)' }}>
                              Interviewer Hint:{' '}
                            </strong>
                            <InlineText text={prob.hint1} />
                          </div>
                        )}

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <label
                              htmlFor={`note-${prob.id}`}
                              className="text-[11px] font-bold uppercase tracking-wider ux-text-muted"
                            >
                              Personal Notes & Edge Cases (Auto-Saved Locally)
                            </label>
                            <button
                              type="button"
                              onClick={() => handleCopyPrompt(prob)}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold hover:underline"
                              style={{ color: 'var(--accent-primary)' }}
                            >
                              <Copy className="w-3 h-3" />
                              <span>Copy {langMeta.name} AI Tutor Prompt</span>
                            </button>
                          </div>
                          <textarea
                            id={`note-${prob.id}`}
                            rows={2}
                            value={entry.note || ''}
                            onChange={(e) => updateNote(prob, e.target.value)}
                            placeholder={`Jot down your ${langMeta.name} invariant, tricky edge case, or why you got stuck...`}
                            className="w-full rounded-xl ux-card px-3 py-2 text-xs ux-text-main focus:outline-none resize-y"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
