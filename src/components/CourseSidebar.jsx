import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Search,
  X,
  Map,
  ChevronDown,
  ChevronRight,
  Compass,
  Database,
  GitBranch,
  Trophy,
  Briefcase,
  ChevronsUpDown,
} from 'lucide-react';
import { ALGO_LAB_PARTS } from '../data/algoLabChapters';
import { LANGUAGE_META } from '../data/languageCurricula';
import { PATTERN_QUIZ_PROBLEMS } from '../data/patternsData';

const PATH_CONFIG = [
  {
    part: ALGO_LAB_PARTS[0],
    label: 'Basics & CS Core',
    shortDesc: 'Language, Big-O, CPU & Memory',
    icon: Compass,
  },
  {
    part: ALGO_LAB_PARTS[1],
    label: 'Core Data Structures',
    shortDesc: 'Arrays, Trees, Heaps & Graphs',
    icon: Database,
  },
  {
    part: ALGO_LAB_PARTS[2],
    label: 'Algorithm Patterns',
    shortDesc: '16 Pattern Families',
    icon: GitBranch,
  },
  {
    part: ALGO_LAB_PARTS[3],
    label: 'Contest Practice',
    shortDesc: 'Drills, Advisor & Matrix',
    icon: Trophy,
  },
  {
    part: ALGO_LAB_PARTS[4],
    label: 'Interview Mastery',
    shortDesc: 'DSA Sheet, HLD, LLD, CS & STAR',
    icon: Briefcase,
  },
];

export default function CourseSidebar({
  chapters = [],
  selectedLang = 'rust',
  viewMode = 'chapter', // 'overview' | 'chapter'
  activeChapterId,
  activeStepNum = 1,
  completedChecks = {},
  onOpenOverview,
  onSelectChapterStep,
  onCloseMobile,
}) {
  const [filterText, setFilterText] = useState('');
  const langMeta = LANGUAGE_META[selectedLang] || LANGUAGE_META.rust;
  const q = filterText.trim().toLowerCase();

  // Resolve active chapter's path so it starts expanded cleanly while other paths stay shrunk!
  const activePart = useMemo(() => {
    const ch = chapters.find((c) => c.id === activeChapterId);
    return ch?.part || ALGO_LAB_PARTS[0];
  }, [chapters, activeChapterId]);

  const [expandedPaths, setExpandedPaths] = useState(() => ({
    [activePart]: true,
  }));

  // Track which chapter content-header lists are individually expanded (for quick jumps!)
  const [expandedChapters, setExpandedChapters] = useState(() => ({
    [activeChapterId || 'lang-basics']: true,
  }));

  // Auto-open the active path & chapter whenever navigation changes
  useEffect(() => {
    if (viewMode === 'chapter' && activeChapterId) {
      setExpandedPaths((prev) => ({ ...prev, [activePart]: true }));
      setExpandedChapters((prev) => ({ ...prev, [activeChapterId]: true }));
    }
  }, [viewMode, activePart, activeChapterId]);

  const togglePath = (partName) => {
    setExpandedPaths((prev) => ({ ...prev, [partName]: !prev[partName] }));
  };

  const toggleChapterHeaders = (chapterId, e) => {
    if (e) e.stopPropagation();
    setExpandedChapters((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  const allPathsOpen = ALGO_LAB_PARTS.every((p) => !!expandedPaths[p]);

  const toggleExpandAll = () => {
    const nextState = !allPathsOpen;
    const nextMap = {};
    ALGO_LAB_PARTS.forEach((p) => {
      nextMap[p] = nextState;
    });
    setExpandedPaths(nextMap);
    if (!nextState) {
      setExpandedChapters(activeChapterId ? { [activeChapterId]: true } : {});
    }
  };

  // Global mastery progress
  const chapterCheckKeys = chapters.flatMap((c) => c.checkKeys || []);
  const gymKeys = PATTERN_QUIZ_PROBLEMS.map((p) => `gym-${p.id}`);
  const allKeys = [...new Set([...chapterCheckKeys, ...gymKeys])];
  const doneCount = allKeys.filter((k) => !!completedChecks[k]).length;
  const totalCount = allKeys.length;
  const masteryPct = Math.round((doneCount / Math.max(1, totalCount)) * 100);

  const closeMobile = () => {
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <div className="flex flex-col h-full ux-sidebar border-r">
      {/* Top Header + Search + Shrink/Expand All */}
      <div
        className="px-3.5 pt-3.5 pb-3 border-b space-y-2.5 shrink-0"
        style={{ borderColor: 'var(--border-card)' }}
      >
        <div className="flex items-center justify-between gap-2 px-0.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-wider ux-text-muted">
              Learning Paths
            </span>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ux-badge-primary">
              {langMeta.name}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={toggleExpandAll}
              title={allPathsOpen ? 'Shrink all paths' : 'Expand all paths'}
              aria-label={allPathsOpen ? 'Shrink all paths' : 'Expand all paths'}
              className="p-1 rounded-lg ux-nav-item"
            >
              <ChevronsUpDown className="w-3.5 h-3.5" />
            </button>
            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                className="lg:hidden p-1 rounded-lg ux-nav-item"
                aria-label="Close Paths"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 ux-text-muted absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Find path, topic, or step..."
            className="w-full pl-8 pr-7 py-1.5 rounded-lg ux-card text-xs ux-text-main focus:outline-none"
          />
          {filterText && (
            <button
              type="button"
              onClick={() => setFilterText('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 ux-text-muted hover:opacity-80"
              aria-label="Clear filter"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Shrinkable Learning Path Tree */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-2" aria-label="Learning Paths">
        {/* Top Interactive Roadmap Overview Shortcut */}
        {!q && (
          <button
            type="button"
            onClick={() => {
              onOpenOverview();
              closeMobile();
            }}
            className={`w-full px-2.5 py-2 rounded-xl text-left text-xs flex items-center justify-between gap-2 mb-2 transition ${
              viewMode === 'overview' ? 'ux-nav-item-active' : 'ux-inset-interactive font-semibold'
            }`}
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <Map className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
              <span className="truncate font-bold">Interactive Roadmap</span>
            </span>
            <span className="font-mono text-[10px] opacity-65 shrink-0">
              {chapters.length} ch
            </span>
          </button>
        )}

        {/* 5 Collapsible Path Folders */}
        {PATH_CONFIG.map((cfg) => {
          const PathIcon = cfg.icon;
          const allPathChapters = chapters.filter((ch) => ch.part === cfg.part);
          const matchingChapters = allPathChapters.filter((ch) => {
            if (!q) return true;
            const hay = `${cfg.label} ${ch.number} ${ch.title} ${ch.shortDesc} ${ch.steps
              .map((s) => `${s.label} ${s.stageLabel || ''} ${s.title || ''}`)
              .join(' ')}`.toLowerCase();
            return hay.includes(q);
          });

          if (matchingChapters.length === 0) return null;

          const pathKeys = allPathChapters.flatMap((c) => c.checkKeys || []);
          const pathDone = pathKeys.filter((k) => !!completedChecks[k]).length;
          const pathMastered = pathKeys.length > 0 && pathDone === pathKeys.length;
          const containsActive =
            viewMode === 'chapter' &&
            allPathChapters.some((ch) => ch.id === activeChapterId);

          const isPathOpen = q ? true : !!expandedPaths[cfg.part];

          return (
            <div
              key={cfg.part}
              className="rounded-xl overflow-hidden border transition"
              style={{
                borderColor: containsActive ? 'var(--border-strong)' : 'var(--border-card)',
                backgroundColor: isPathOpen ? 'var(--bg-inset)' : 'transparent',
              }}
            >
              {/* Shrinkable Path Header Button */}
              <button
                type="button"
                onClick={() => togglePath(cfg.part)}
                aria-expanded={isPathOpen}
                className={`w-full px-2.5 py-2.5 text-left flex items-center justify-between gap-2 transition ${
                  containsActive && !isPathOpen ? 'ux-nav-item-active' : 'ux-nav-item'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: containsActive
                        ? 'var(--accent-primary)'
                        : 'var(--bg-card)',
                      color: containsActive
                        ? 'var(--accent-primary-fg)'
                        : 'var(--accent-primary)',
                    }}
                  >
                    <PathIcon className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold ux-text-main truncate">
                      {cfg.label}
                    </div>
                    <div className="text-[10px] ux-text-muted truncate">{cfg.shortDesc}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {pathMastered ? (
                    <CheckCircle2
                      className="w-3.5 h-3.5"
                      style={{ color: 'var(--positive-badge)' }}
                    />
                  ) : (
                    <span className="font-mono text-[10px] ux-text-muted">
                      {matchingChapters.length}
                    </span>
                  )}
                  <ChevronDown
                    className={`w-3.5 h-3.5 ux-text-muted transition-transform duration-200 ${
                      isPathOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {/* Smoothly Animated Path Contents & Quick-Jump Content Headers */}
              <AnimatePresence initial={false}>
                {isPathOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18, ease: 'easeInOut' }}
                    className="overflow-hidden border-t"
                    style={{ borderColor: 'var(--border-card)' }}
                  >
                    <div className="p-1.5 space-y-1">
                      {matchingChapters.map((ch) => {
                        const isActive =
                          viewMode === 'chapter' && activeChapterId === ch.id;
                        const keys = ch.checkKeys || [];
                        const isChapterDone =
                          keys.length > 0 && keys.every((k) => !!completedChecks[k]);
                        const showHeaders = q ? true : !!expandedChapters[ch.id];

                        return (
                          <div key={ch.id} className="space-y-0.5">
                            <div
                              className={`w-full rounded-lg flex items-center justify-between gap-1 transition ${
                                isActive ? 'ux-nav-item-active' : 'ux-nav-item'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setExpandedChapters((prev) => ({
                                    ...prev,
                                    [ch.id]: true,
                                  }));
                                  onSelectChapterStep(ch.id, 1);
                                  closeMobile();
                                }}
                                className="flex-1 min-w-0 px-2 py-1.5 text-left text-xs flex items-start gap-2"
                              >
                                <span className="font-mono text-[10px] opacity-65 w-4 shrink-0 mt-0.5">
                                  {ch.number}
                                </span>
                                <span className="line-clamp-2 leading-snug font-semibold">{ch.title}</span>
                              </button>

                              {/* Quick-Toggle Content Headers Caret (peek steps without leaving page!) */}
                              <button
                                type="button"
                                onClick={(e) => toggleChapterHeaders(ch.id, e)}
                                title={
                                  showHeaders
                                    ? 'Hide content headers'
                                    : 'Show quick-jump content headers'
                                }
                                aria-label={`Toggle ${ch.title} content headers`}
                                className="p-1.5 rounded-md hover:opacity-80 shrink-0 flex items-center gap-1"
                              >
                                {isChapterDone && (
                                  <CheckCircle2
                                    className="w-3 h-3"
                                    style={{ color: 'var(--positive-badge)' }}
                                  />
                                )}
                                <ChevronRight
                                  className={`w-3 h-3 opacity-70 transition-transform duration-150 ${
                                    showHeaders ? 'rotate-90' : ''
                                  }`}
                                />
                              </button>
                            </div>

                            {/* Quick-Jump Content Headers for This Chapter */}
                            <AnimatePresence initial={false}>
                              {showHeaders && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.14 }}
                                  className="overflow-hidden"
                                >
                                  <div
                                    className="ml-3.5 pl-2 border-l space-y-0.5 py-0.5"
                                    style={{ borderColor: 'var(--border-card)' }}
                                  >
                                    {ch.variantAnchors && ch.variantAnchors.length > 1
                                      ? ch.variantAnchors.map((anchor, vIdx) => {
                                          const currentStepObj = ch.steps[activeStepNum - 1];
                                          const isVarActive =
                                            isActive &&
                                            currentStepObj?.variantId === anchor.variantId;
                                          const isVarDone = !!completedChecks[anchor.checkKey];

                                          return (
                                            <div key={anchor.variantId} className="space-y-0.5">
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  onSelectChapterStep(
                                                    ch.id,
                                                    anchor.startStepNum
                                                  );
                                                  closeMobile();
                                                }}
                                                className={`w-full px-2 py-1 rounded-md text-left text-[11px] flex items-center justify-between gap-1.5 transition ${
                                                  isVarActive
                                                    ? 'font-bold ux-text-main ux-card'
                                                    : 'ux-nav-item font-medium'
                                                }`}
                                              >
                                                <span className="flex items-center gap-1.5 min-w-0">
                                                  <span className="font-mono text-[10px] opacity-60">
                                                    {vIdx + 1}.
                                                  </span>
                                                  <span className="truncate">
                                                    {anchor.variantName}
                                                  </span>
                                                </span>
                                                {isVarDone && (
                                                  <CheckCircle2
                                                    className="w-3 h-3 shrink-0"
                                                    style={{ color: 'var(--positive-badge)' }}
                                                  />
                                                )}
                                              </button>

                                              {isVarActive && (
                                                <div className="pl-2.5 space-y-0.5 pb-0.5">
                                                  {ch.steps
                                                    .filter(
                                                      (s) => s.variantId === anchor.variantId
                                                    )
                                                    .map((st) => {
                                                      const isCurStep =
                                                        isActive &&
                                                        st.stepNum === activeStepNum;
                                                      return (
                                                        <button
                                                          key={st.stepNum}
                                                          type="button"
                                                          onClick={() => {
                                                            onSelectChapterStep(
                                                              ch.id,
                                                              st.stepNum
                                                            );
                                                            closeMobile();
                                                          }}
                                                          className={`w-full px-2 py-1 rounded text-left text-[10.5px] flex items-center gap-1.5 transition ${
                                                            isCurStep
                                                              ? 'ux-badge-primary font-bold'
                                                              : 'ux-text-muted hover:opacity-90'
                                                          }`}
                                                        >
                                                          <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60 shrink-0" />
                                                          <span className="truncate">
                                                            {st.stageLabel}
                                                          </span>
                                                        </button>
                                                      );
                                                    })}
                                                </div>
                                              )}
                                            </div>
                                          );
                                        })
                                      : ch.steps.map((st) => {
                                          const isCurStep =
                                            isActive && st.stepNum === activeStepNum;
                                          const stepDone =
                                            st.checkKey && !!completedChecks[st.checkKey];
                                          return (
                                            <button
                                              key={st.stepNum}
                                              type="button"
                                              onClick={() => {
                                                onSelectChapterStep(ch.id, st.stepNum);
                                                closeMobile();
                                              }}
                                              className={`w-full px-2 py-1 rounded-md text-left text-[11px] flex items-center justify-between gap-1.5 transition ${
                                                isCurStep
                                                  ? 'ux-badge-primary font-bold'
                                                  : 'ux-nav-item font-medium'
                                              }`}
                                            >
                                              <span className="flex items-center gap-1.5 min-w-0">
                                                <span className="font-mono text-[9.5px] opacity-60 w-3 shrink-0">
                                                  {st.stepNum}
                                                </span>
                                                <span className="truncate">
                                                  {st.stageLabel || st.label}
                                                </span>
                                              </span>
                                              {stepDone && (
                                                <span
                                                  className="w-1.5 h-1.5 rounded-full shrink-0"
                                                  style={{
                                                    backgroundColor: 'var(--positive-badge)',
                                                  }}
                                                />
                                              )}
                                            </button>
                                          );
                                        })}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* Bottom Mastery Progress Bar */}
      <div
        className="px-4 py-3 border-t space-y-1.5 shrink-0"
        style={{ borderColor: 'var(--border-card)' }}
      >
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold ux-text-muted">Mastery ({langMeta.name} + Core)</span>
          <span className="font-mono font-bold ux-text-main">
            {doneCount}/{totalCount} ({masteryPct}%)
          </span>
        </div>
        <div className="text-[10px] ux-text-muted">
          Ch. 01 tracks per language; Ch. 02–31 are shared.
        </div>
        <div className="w-full h-1.5 rounded-full ux-inset overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${Math.max(3, masteryPct)}%`,
              backgroundColor: 'var(--positive-badge)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
