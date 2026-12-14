import React, { useState } from 'react';
import {
  CheckCircle2,
  Search,
  X,
  LayoutGrid,
} from 'lucide-react';
import { ALGO_LAB_PARTS } from '../data/algoLabChapters';
import { LANGUAGE_META } from '../data/languageCurricula';
import { PATTERN_QUIZ_PROBLEMS } from '../data/patternsData';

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

  // Compute global mastery cleanly across chapters + gym drills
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
      {/* Quiet Top Header + Filter */}
      <div
        className="px-3.5 pt-3.5 pb-3 border-b space-y-2.5 shrink-0"
        style={{ borderColor: 'var(--border-card)' }}
      >
        <div className="flex items-center justify-between gap-2 px-0.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-wider ux-text-muted">
              Chapters ({chapters.length})
            </span>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ux-badge-primary">
              {langMeta.name}
            </span>
          </div>
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="lg:hidden p-1 rounded-lg ux-nav-item"
              aria-label="Close Chapters"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 ux-text-muted absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Find chapter or lesson..."
            className="w-full pl-8 pr-7 py-1.5 rounded-lg ux-card text-xs ux-text-main focus:outline-none"
          />
          {filterText && (
            <button
              onClick={() => setFilterText('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 ux-text-muted hover:opacity-80"
              aria-label="Clear filter"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Serene Algo-Lab Numbered Chapter List */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4" aria-label="Chapters">
        {!q && (
          <button
            onClick={() => {
              onOpenOverview();
              closeMobile();
            }}
            className={`w-full px-2.5 py-2 rounded-lg text-left text-xs flex items-center gap-2 ${
              viewMode === 'overview' ? 'ux-nav-item-active' : 'ux-nav-item font-semibold'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
            <span>All Chapters Overview</span>
          </button>
        )}

        {ALGO_LAB_PARTS.map((partName) => {
          const partChapters = chapters.filter((ch) => {
            if (ch.part !== partName) return false;
            if (!q) return true;
            const text = `${ch.number} ${ch.title} ${ch.shortDesc} ${ch.steps
              .map((s) => s.label)
              .join(' ')}`.toLowerCase();
            return text.includes(q);
          });

          if (partChapters.length === 0) return null;

          return (
            <div key={partName} className="space-y-1">
              <div className="px-2 pb-0.5 text-[10px] font-bold uppercase tracking-wider ux-text-muted opacity-80">
                {partName}
              </div>

              {partChapters.map((ch) => {
                const isActive = viewMode === 'chapter' && activeChapterId === ch.id;
                const keys = ch.checkKeys || [];
                const isChapterDone =
                  keys.length > 0 && keys.every((k) => !!completedChecks[k]);

                return (
                  <div key={ch.id} className="space-y-1">
                    <button
                      onClick={() => {
                        onSelectChapterStep(ch.id, 1);
                        closeMobile();
                      }}
                      className={`w-full px-2.5 py-2 rounded-lg text-left text-xs flex items-center justify-between gap-2 transition ${
                        isActive ? 'ux-nav-item-active' : 'ux-nav-item font-medium'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-[10px] opacity-65 w-4 shrink-0">
                          {ch.number}
                        </span>
                        <span className="truncate">{ch.title}</span>
                      </span>

                      <span className="shrink-0 flex items-center gap-1">
                        {isChapterDone ? (
                          <CheckCircle2
                            className="w-3.5 h-3.5"
                            style={{ color: 'var(--positive-badge)' }}
                          />
                        ) : (
                          <span className="font-mono text-[10px] opacity-55">
                            {ch.steps.length}
                          </span>
                        )}
                      </span>
                    </button>

                    {/* Expand ONLY the active chapter's clean step outline (Algo Lab style!) */}
                    {isActive && (
                      <div
                        className="ml-4 pl-2.5 border-l space-y-0.5 py-0.5"
                        style={{ borderColor: 'var(--border-card)' }}
                      >
                        {ch.variantAnchors && ch.variantAnchors.length > 1
                          ? ch.variantAnchors.map((anchor, vIdx) => {
                              const currentStepObj = ch.steps[activeStepNum - 1];
                              const isVarActive =
                                currentStepObj?.variantId === anchor.variantId;
                              const isVarDone = !!completedChecks[anchor.checkKey];
                              return (
                                <div key={anchor.variantId} className="space-y-0.5">
                                  <button
                                    onClick={() => {
                                      onSelectChapterStep(ch.id, anchor.startStepNum);
                                      closeMobile();
                                    }}
                                    className={`w-full px-2 py-1.5 rounded-md text-left text-[11px] flex items-center justify-between gap-1.5 ${
                                      isVarActive
                                        ? 'font-bold ux-text-main'
                                        : 'ux-nav-item font-medium'
                                    }`}
                                  >
                                    <span className="flex items-center gap-1.5 min-w-0">
                                      <span className="font-mono text-[10px] opacity-60">
                                        {vIdx + 1}.
                                      </span>
                                      <span className="truncate">{anchor.variantName}</span>
                                    </span>
                                    {isVarDone && (
                                      <CheckCircle2
                                        className="w-3 h-3 shrink-0"
                                        style={{ color: 'var(--positive-badge)' }}
                                      />
                                    )}
                                  </button>

                                  {isVarActive && (
                                    <div className="pl-3 space-y-0.5 pb-1">
                                      {ch.steps
                                        .filter((s) => s.variantId === anchor.variantId)
                                        .map((st) => {
                                          const isCurStep = st.stepNum === activeStepNum;
                                          return (
                                            <button
                                              key={st.stepNum}
                                              onClick={() => {
                                                onSelectChapterStep(ch.id, st.stepNum);
                                                closeMobile();
                                              }}
                                              className={`w-full px-2 py-1 rounded text-left text-[11px] flex items-center gap-1.5 transition ${
                                                isCurStep
                                                  ? 'ux-badge-primary font-bold'
                                                  : 'ux-text-muted hover:opacity-90'
                                              }`}
                                            >
                                              <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60 shrink-0" />
                                              <span className="truncate">{st.stageLabel}</span>
                                            </button>
                                          );
                                        })}
                                    </div>
                                  )}
                                </div>
                              );
                            })
                          : ch.steps.map((st) => {
                              const isCurStep = st.stepNum === activeStepNum;
                              return (
                                <button
                                  key={st.stepNum}
                                  onClick={() => {
                                    onSelectChapterStep(ch.id, st.stepNum);
                                    closeMobile();
                                  }}
                                  className={`w-full px-2 py-1.5 rounded-md text-left text-[11px] flex items-center gap-2 transition ${
                                    isCurStep
                                      ? 'ux-badge-primary font-bold'
                                      : 'ux-nav-item font-medium'
                                  }`}
                                >
                                  <span className="font-mono text-[10px] opacity-65 w-3 shrink-0">
                                    {st.stepNum}
                                  </span>
                                  <span className="truncate">
                                    {st.stageLabel || st.label}
                                  </span>
                                </button>
                              );
                            })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Quiet Bottom Mastery Bar */}
      <div
        className="px-4 py-3 border-t space-y-1.5 shrink-0"
        style={{ borderColor: 'var(--border-card)' }}
      >
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold ux-text-muted">Progress</span>
          <span className="font-mono font-bold ux-text-main">
            {doneCount}/{totalCount} ({masteryPct}%)
          </span>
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
