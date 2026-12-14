import React from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  CheckCircle2,
  ArrowRight,
  Search,
} from 'lucide-react';
import { ALGO_LAB_PARTS } from '../data/algoLabChapters';
import { LANGUAGE_META, SUPPORTED_LANGUAGES } from '../data/languageCurricula';

export default function HomeJourneyView({
  chapters = [],
  selectedLang = 'rust',
  onSelectLang,
  completedChecks = {},
  confidenceXp,
  rankInfo,
  lastLocation,
  onResume,
  onSelectChapterStep,
  onOpenSearch,
}) {
  const langMeta = LANGUAGE_META[selectedLang] || LANGUAGE_META.rust;
  const totalSteps = chapters.reduce((sum, ch) => sum + ch.steps.length, 0);

  return (
    <motion.div
      key={selectedLang}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className="space-y-8"
    >
      {/* Serene Algo-Lab Editorial Header */}
      <header
        className="pb-6 border-b flex flex-col md:flex-row md:items-end justify-between gap-5"
        style={{ borderColor: 'var(--border-card)' }}
      >
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className="font-mono font-bold uppercase tracking-wider"
              style={{ color: 'var(--accent-primary)' }}
            >
              Interactive Primer · {chapters.length} Chapters · {totalSteps} Steps
            </span>
            <span className="ux-text-muted">•</span>
            <span className="font-mono ux-text-muted">
              {rankInfo.title} · {confidenceXp} XP
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold ux-text-main tracking-tight">
            Byte-Sized CS & Algorithms in{' '}
            <span style={{ color: 'var(--accent-primary)' }}>{langMeta.name}</span>
          </h1>

          <p className="text-sm ux-text-body leading-relaxed">
            Learn through short, visual, step-by-step walkthroughs. Start at Chapter 01 or jump directly into Big-O, Data Structures, or any of the 16 algorithm pattern families.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0 w-full md:w-auto">
          <button
            onClick={onResume}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl ux-btn-primary text-xs sm:text-sm font-bold min-w-0"
          >
            <Play className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {lastLocation ? `Continue: ${lastLocation.label}` : 'Start Ch. 01 · Step 1'}
            </span>
          </button>

          <button
            onClick={onOpenSearch}
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl ux-inset-interactive text-xs font-semibold shrink-0"
          >
            <Search className="w-3.5 h-3.5 ux-text-muted shrink-0" />
            <span>Search</span>
            <span className="hidden sm:inline ux-kbd">Ctrl K</span>
          </button>
        </div>
      </header>

      {/* Clean Language Track Selector Bar */}
      <section className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl ux-inset">
        <div className="text-xs ux-text-body">
          <strong className="ux-text-main">Active Track: {langMeta.name}</strong>{' '}
          <span className="ux-text-muted">— {langMeta.paradigm} ({langMeta.fileName})</span>
        </div>
        <div className="flex items-center gap-1">
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button
              key={lang.id}
              onClick={() => onSelectLang(lang.id)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                lang.id === selectedLang ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      </section>

      {/* 4 Quiet Numbered Chapter Index Grids (Pure Algo Lab Style) */}
      <div className="space-y-8">
        {ALGO_LAB_PARTS.map((partName) => {
          const partChapters = chapters.filter((ch) => ch.part === partName);
          if (partChapters.length === 0) return null;

          return (
            <section key={partName} className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider ux-text-muted">
                  {partName}
                </h2>
                <span className="text-[11px] font-mono ux-text-muted">
                  {partChapters.length} {partChapters.length === 1 ? 'chapter' : 'chapters'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {partChapters.map((ch) => {
                  const keys = ch.checkKeys || [];
                  const doneInCh = keys.filter((k) => !!completedChecks[k]).length;
                  const allDone = keys.length > 0 && doneInCh === keys.length;

                  return (
                    <button
                      key={ch.id}
                      onClick={() => onSelectChapterStep(ch.id, 1)}
                      className="ux-panel p-4 text-left flex flex-col justify-between gap-3 hover:opacity-95 transition group"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-mono text-xs font-bold"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            {ch.number}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {allDone && (
                              <CheckCircle2
                                className="w-3.5 h-3.5"
                                style={{ color: 'var(--positive-badge)' }}
                              />
                            )}
                            <span className="font-mono text-[10px] ux-text-muted">
                              {ch.steps.length} steps
                            </span>
                          </div>
                        </div>

                        <h3 className="text-sm font-bold ux-text-main group-hover:underline">
                          {ch.title}
                        </h3>
                        <p className="text-xs ux-text-body leading-relaxed line-clamp-2">
                          {ch.shortDesc}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t text-[11px]" style={{ borderColor: 'var(--border-card)' }}>
                        <span className="font-mono ux-text-muted">
                          #/{ch.id}/1
                        </span>
                        <span
                          className="inline-flex items-center gap-1 font-semibold"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          <span>Start</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </motion.div>
  );
}
