import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  GitCompareArrows,
  PanelsTopLeft,
  Split,
  Sigma,
  Layers,
  Hash,
  Zap,
  GitFork,
  Network,
  Share2,
  Boxes,
  Binary,
  TrendingUp,
  GitMerge,
  Type,
  Search,
  BrainCircuit,
  Sparkles,
  Clock,
  Cpu,
  Lightbulb,
  CheckCircle2,
  SearchCode,
  Code2,
  Trophy,
  ChevronRight,
  HelpCircle,
  Palette,
  Menu,
  Award,
  BookOpen,
  GraduationCap,
  X,
} from 'lucide-react';
import { APPROACHES, THEMES } from './data/patternsData';
import { FOUNDATIONS_MODULES, JARGON_DICTIONARY } from './data/foundationsData';
import AlgorithmVisualizer from './components/AlgorithmVisualizer';
import HowItWorksSection from './components/HowItWorksSection';
import WhenToApplySection from './components/WhenToApplySection';
import PatternCluesSection from './components/PatternCluesSection';
import CodeTemplateViewer from './components/CodeTemplateViewer';
import PracticeProblemsSection from './components/PracticeProblemsSection';
import PatternQuizAndComparison from './components/PatternQuizAndComparison';
import FoundationsTab from './components/FoundationsTab';

const APPROACH_ICONS = {
  'two-pointers': GitCompareArrows,
  'sliding-window': PanelsTopLeft,
  'binary-search': Split,
  'prefix-sums': Sigma,
  'hashing-maps': Hash,
  'monotonic-stack': Layers,
  'greedy-intervals': Zap,
  'recursion-backtracking': GitFork,
  'graphs-bfs-dfs': Network,
  'dijkstra-union-find': Share2,
  'dynamic-programming': Boxes,
  'bit-manipulation-math': Binary,
  'heaps-priority-queues': TrendingUp,
  'sorting-divide-conquer': GitMerge,
  'range-query-trees': Network,
  'string-algorithms': Type,
};

const CATEGORIES = [
  'All Approaches',
  'Array & Range Patterns',
  'Search & Greedy',
  'Graphs & Trees',
  'DP, Recursion & Math',
];

function getConfidenceRank(xp) {
  if (xp >= 1000) return { title: '👑 Grandmaster Ready', nextXp: 1500 };
  if (xp >= 600) return { title: '🏆 CP Pattern Architect', nextXp: 1000 };
  if (xp >= 300) return { title: '🧭 Algorithm Navigator', nextXp: 600 };
  if (xp >= 120) return { title: '⚡ Pattern Spotter', nextXp: 300 };
  return { title: '🌱 Curious Explorer', nextXp: 120 };
}

export default function App() {
  // Active color theme (stored in localStorage, selectable inside Hamburger Menu)
  const [activeTheme, setActiveTheme] = useState(() => {
    try {
      return localStorage.getItem('cp_atlas_theme') || 'editorial-light';
    } catch {
      return 'editorial-light';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme);
    try {
      localStorage.setItem('cp_atlas_theme', activeTheme);
    } catch {
      // ignore storage errors
    }
  }, [activeTheme]);

  // Hamburger Drawer State
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Main View Mode: 'foundations' | 'approaches' | 'gym'
  const [mainView, setMainView] = useState('approaches');

  // Category filter for the 11 Approaches
  const [selectedCategory, setSelectedCategory] = useState('All Approaches');

  // Active Approach ID
  const [activeApproachId, setActiveApproachId] = useState('two-pointers');

  // Active sub-pattern variant ID per approach
  const [selectedVariants, setSelectedVariants] = useState(() => {
    const initial = {};
    APPROACHES.forEach((a) => {
      initial[a.id] = a.variants[0].id;
    });
    return initial;
  });

  // Active pillar filter: 'all' | 'how' | 'when' | 'clues' | 'visualizer' | 'code' | 'practice'
  const [activePillarFilter, setActivePillarFilter] = useState('all');

  // Quick Decision Cheat-Sheet Modal, Jargon Modal & Global Instant Search (Ctrl+K)
  const [showDecisionTree, setShowDecisionTree] = useState(false);
  const [showJargonModal, setShowJargonModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFoundationId, setActiveFoundationId] = useState(FOUNDATIONS_MODULES[0].id);

  // Global Ctrl+K / Cmd+K shortcut for Instant Search & Escape to close overlays
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowSearchModal((v) => !v);
      } else if (e.key === 'Escape') {
        setShowSearchModal(false);
        setShowDecisionTree(false);
        setShowJargonModal(false);
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Build searchable index across all Foundations, Approaches, Sub-Patterns & Jargon
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const items = [];

    FOUNDATIONS_MODULES.forEach((m) => {
      items.push({
        kind: 'Foundation Lab',
        title: `Step ${m.stepNumber}: ${m.title}`,
        subtitle: m.subtitle,
        searchable: `${m.title} ${m.subtitle} ${m.track} ${m.keyConcepts.map((c) => c.title).join(' ')}`.toLowerCase(),
        action: () => {
          setActiveFoundationId(m.id);
          setMainView('foundations');
          setShowSearchModal(false);
        },
      });
    });

    APPROACHES.forEach((app) => {
      app.variants.forEach((v) => {
        const clueText = (v.cluesToLookOutFor || []).map((c) => `${c.phrase} ${c.signalType}`).join(' ');
        items.push({
          kind: app.title,
          title: v.name,
          subtitle: v.subtitle,
          searchable: `${app.title} ${app.shortDesc} ${v.name} ${v.subtitle} ${v.tag} ${clueText}`.toLowerCase(),
          action: () => {
            handleSelectVariant(app.id, v.id);
            setShowSearchModal(false);
          },
        });
      });
    });

    JARGON_DICTIONARY.forEach((j) => {
      items.push({
        kind: 'Jargon Glossary',
        title: j.term,
        subtitle: j.plainEnglish,
        searchable: `${j.term} ${j.plainEnglish} ${j.analogy}`.toLowerCase(),
        action: () => {
          setShowSearchModal(false);
          setShowJargonModal(true);
        },
      });
    });

    if (!q) return items.slice(0, 12);
    return items.filter((item) => item.searchable.includes(q)).slice(0, 16);
  }, [searchQuery]);

  // Confidence XP & Completed Micro-Checks
  const [confidenceXp, setConfidenceXp] = useState(() => {
    try {
      const saved = localStorage.getItem('cp_atlas_xp');
      return saved ? parseInt(saved, 10) || 50 : 50;
    } catch {
      return 50;
    }
  });

  const [completedChecks, setCompletedChecks] = useState(() => {
    try {
      const saved = localStorage.getItem('cp_atlas_checks');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [xpToast, setXpToast] = useState(null);
  const xpTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (xpTimerRef.current) clearTimeout(xpTimerRef.current);
    };
  }, []);

  const handleEarnXp = (amount, label = 'Great job!') => {
    setConfidenceXp((prev) => {
      const next = prev + amount;
      try {
        localStorage.setItem('cp_atlas_xp', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    setXpToast(`+${amount} Confidence XP! ${label}`);
    if (xpTimerRef.current) clearTimeout(xpTimerRef.current);
    xpTimerRef.current = setTimeout(() => setXpToast(null), 2600);
  };

  const handleCompleteCheck = (checkKey, xpAmount = 50) => {
    if (completedChecks[checkKey]) return;
    const updated = { ...completedChecks, [checkKey]: true };
    setCompletedChecks(updated);
    try {
      localStorage.setItem('cp_atlas_checks', JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
    handleEarnXp(xpAmount, 'Concept Mastered!');
  };

  const currentApproach = APPROACHES.find((a) => a.id === activeApproachId) || APPROACHES[0];
  const currentVariantId = selectedVariants[currentApproach.id] || currentApproach.variants[0].id;
  const currentVariant =
    currentApproach.variants.find((v) => v.id === currentVariantId) || currentApproach.variants[0];

  const filteredApproaches =
    selectedCategory === 'All Approaches'
      ? APPROACHES
      : APPROACHES.filter((a) => a.category === selectedCategory);

  const handleSelectVariant = (approachId, variantId) => {
    setMainView('approaches');
    setSelectedCategory('All Approaches');
    setActiveApproachId(approachId);
    setSelectedVariants((prev) => ({ ...prev, [approachId]: variantId }));
  };

  const rankInfo = getConfidenceRank(confidenceXp);

  return (
    <div className="min-h-screen ux-app-shell flex flex-col">
      {/* Celebratory XP Toast Notification */}
      <AnimatePresence>
        {xpToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-2xl ux-btn-primary font-extrabold text-sm shadow-2xl flex items-center gap-2.5"
          >
            <Award className="w-5 h-5" />
            <span>{xpToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Main Header */}
      <header className="sticky top-0 z-30 backdrop-blur-md ux-header border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2.5">
          {/* Left: Hamburger Button + Brand */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => setIsMenuOpen(true)}
              title="Open Menu & Color Themes"
              className="p-2.5 rounded-2xl ux-inset-interactive flex items-center gap-2 font-extrabold text-xs shadow-sm shrink-0"
            >
              <Menu className="w-5 h-5" style={{ color: 'var(--accent-primary)' }} />
              <span className="hidden sm:inline lg:hidden 2xl:inline">Menu & Themes</span>
            </button>

            <div
              onClick={() => setMainView('approaches')}
              className="flex items-center gap-2.5 cursor-pointer min-w-0"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl ux-btn-primary flex items-center justify-center shadow-md shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-base sm:text-lg tracking-tight ux-text-main whitespace-nowrap">
                    CP Pattern Atlas
                  </span>
                  <span className="hidden 2xl:inline-block px-2.5 py-0.5 text-[10px] font-mono font-extrabold uppercase tracking-wider rounded-full ux-badge-primary whitespace-nowrap">
                    Zero to Confident
                  </span>
                </div>
                <p className="text-[11px] ux-text-muted font-medium hidden md:block lg:hidden xl:block truncate">
                  {FOUNDATIONS_MODULES.length} CS Labs • All {APPROACHES.length} Families • Visualizers
                </p>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Quick Actions (shown when right desktop bar is hidden) */}
          <div className="flex xl:hidden items-center gap-1.5 ml-auto lg:ml-0 lg:order-3">
            <button
              onClick={() => setShowSearchModal(true)}
              className="p-2 rounded-xl ux-inset-interactive text-xs font-extrabold"
              title="Search (Ctrl+K)"
            >
              <Search className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            </button>
            <button
              onClick={() => setIsMenuOpen(true)}
              className="px-2.5 py-1.5 rounded-xl ux-badge-primary text-xs font-mono font-extrabold"
              title="Confidence XP"
            >
              {confidenceXp} XP
            </button>
            <button
              onClick={() => setShowDecisionTree(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold ux-callout-warn"
              title="30s Pattern Decision Tree"
            >
              <HelpCircle className="w-4 h-4" />
              <span className="hidden sm:inline">30s Tree</span>
            </button>
          </div>

          {/* Center: 3 Main Section Switchers */}
          <nav className="order-3 lg:order-2 w-full lg:w-auto flex items-center gap-1 p-1 rounded-2xl ux-inset overflow-x-auto">
            <button
              onClick={() => setMainView('foundations')}
              className={`flex-1 lg:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
                mainView === 'foundations'
                  ? 'ux-btn-primary shadow-sm'
                  : 'ux-text-body hover:opacity-80'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>1. Foundations</span>
              <span className="hidden 2xl:inline">(Types → Graphs)</span>
            </button>

            <button
              onClick={() => setMainView('approaches')}
              className={`flex-1 lg:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
                mainView === 'approaches'
                  ? 'ux-btn-primary shadow-sm'
                  : 'ux-text-body hover:opacity-80'
              }`}
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>2. All {APPROACHES.length} Approaches</span>
            </button>

            <button
              onClick={() => setMainView('gym')}
              className={`flex-1 lg:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
                mainView === 'gym'
                  ? 'ux-btn-primary shadow-sm'
                  : 'ux-text-body hover:opacity-80'
              }`}
            >
              <BrainCircuit className="w-4 h-4 shrink-0" />
              <span>3. Pattern Gym</span>
            </button>
          </nav>

          {/* Right: Global Search (Ctrl+K), Confidence Rank & 30s Decision Tree (Desktop xl+) */}
          <div className="hidden xl:flex lg:order-3 items-center gap-2 shrink-0">
            <button
              onClick={() => setShowSearchModal(true)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl ux-inset-interactive text-xs font-extrabold whitespace-nowrap"
              title="Search any algorithm, data type, clue, or jargon (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
              <span>Search</span>
              <span className="px-1.5 py-0.5 rounded-md ux-card text-[10px] font-mono ux-text-muted">
                Ctrl K
              </span>
            </button>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="px-3 py-2 rounded-xl ux-inset text-xs font-extrabold flex items-center gap-2 whitespace-nowrap"
              title="Click to view your Confidence Progress"
            >
              <span className="hidden 2xl:inline">{rankInfo.title}</span>
              <span className="px-2 py-0.5 rounded-md ux-badge-primary font-mono">
                {confidenceXp} XP
              </span>
            </button>

            <button
              onClick={() => setShowDecisionTree(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold ux-callout-warn hover:opacity-90 transition shadow-sm whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4" />
              <span>30s Tree</span>
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          HAMBURGER MENU SLIDE-OVER DRAWER (Color Themes, Confidence & Quick Nav)
          ===================================================================== */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Slide-Out Drawer */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="relative z-10 w-full max-w-md ux-card h-full overflow-y-auto p-6 space-y-6 border-r"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b" style={{ borderColor: 'var(--border-card)' }}>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl ux-btn-primary flex items-center justify-center">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-extrabold text-base ux-text-main">Settings & Atlas Menu</div>
                    <div className="text-xs ux-text-muted">Customize Theme & Track Mastery</div>
                  </div>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 rounded-xl ux-inset-interactive"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 1. Full-UX Color Theme Selector */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider ux-text-muted">
                  <Palette className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                  <span>Full-UX Color Theme</span>
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {THEMES.map((t) => {
                    const isCurrent = activeTheme === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setActiveTheme(t.id)}
                        className={`p-3.5 rounded-2xl text-left flex items-center justify-between gap-3 transition ${
                          isCurrent
                            ? 'ux-btn-primary shadow-md'
                            : 'ux-inset-interactive'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex items-center -space-x-1">
                            {t.previewColors.map((hex, i) => (
                              <span
                                key={i}
                                className="w-4 h-4 rounded-full border border-black/25 shadow-sm"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </span>
                          <div>
                            <div className="text-xs sm:text-sm font-extrabold">{t.name}</div>
                            <div className="text-[11px] opacity-80">{t.badge}</div>
                          </div>
                        </div>
                        {isCurrent && <span className="text-xs font-mono font-extrabold">✓ Active</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Confidence & Mastery Tracker */}
              <div className="p-4 rounded-2xl ux-inset space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
                    Your Confidence Level
                  </span>
                  <span className="text-xs font-mono font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                    {confidenceXp} / {rankInfo.nextXp} XP
                  </span>
                </div>
                <div className="text-base font-extrabold ux-text-main">{rankInfo.title}</div>
                <div className="w-full h-2.5 rounded-full ux-card overflow-hidden">
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, Math.round((confidenceXp / rankInfo.nextXp) * 100))}%`,
                      backgroundColor: 'var(--accent-primary)',
                    }}
                  />
                </div>
                <p className="text-xs ux-text-body leading-relaxed">
                  Earn XP by completing 10-second intuition checks, predicting visualizer steps, and exploring CS foundations!
                </p>
              </div>

              {/* 3. Quick Tools (Global Search, 30s Decision Tree & Jargon Buster) */}
              <div className="space-y-2.5">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    setShowSearchModal(true);
                  }}
                  className="w-full p-3.5 rounded-2xl ux-btn-primary text-xs font-extrabold flex items-center justify-between gap-2 shadow-sm"
                >
                  <span className="inline-flex items-center gap-2">
                    <Search className="w-4 h-4" />
                    <span>Instant Search (All Topics, Clues & Jargon)</span>
                  </span>
                  <span className="font-mono text-[10px] opacity-85">Ctrl+K</span>
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      setShowDecisionTree(true);
                    }}
                    className="p-3.5 rounded-2xl ux-callout-warn text-xs font-extrabold flex flex-col items-start gap-1.5"
                  >
                    <HelpCircle className="w-4 h-4" />
                    <span>30s Decision Tree</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      setShowJargonModal(true);
                    }}
                    className="p-3.5 rounded-2xl ux-callout-info text-xs font-extrabold flex flex-col items-start gap-1.5"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Jargon Dictionary</span>
                  </button>
                </div>
              </div>

              {/* 4. Quick Jump to Any Section or Approach */}
              <div className="space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
                  Quick Jump to Any Topic
                </div>

                <button
                  onClick={() => {
                    setMainView('foundations');
                    setIsMenuOpen(false);
                  }}
                  className="w-full p-3 rounded-xl ux-inset-interactive text-left text-xs font-extrabold flex items-center justify-between"
                >
                  <span>🌱 Foundations: Syntax, Data Types, RAM, Trees & Graphs ({FOUNDATIONS_MODULES.length} Labs)</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <div className="space-y-1.5 pt-1">
                  {APPROACHES.map((app, idx) => (
                    <button
                      key={app.id}
                      onClick={() => {
                        setMainView('approaches');
                        setSelectedCategory('All Approaches');
                        setActiveApproachId(app.id);
                        setIsMenuOpen(false);
                      }}
                      className={`w-full p-2.5 rounded-xl text-left text-xs font-bold flex items-center justify-between transition ${
                        mainView === 'approaches' && activeApproachId === app.id
                          ? 'ux-badge-primary font-extrabold'
                          : 'ux-inset-interactive'
                      }`}
                    >
                      <span>
                        {idx + 1}. {app.title}
                      </span>
                      <span className="text-[10px] font-mono opacity-75">{app.badge}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Global Instant Search Modal (Ctrl+K / Cmd+K) */}
      {showSearchModal && (
        <div
          onClick={() => setShowSearchModal(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-24"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full rounded-3xl ux-card overflow-hidden shadow-2xl"
          >
            <div
              className="flex items-center gap-3 px-5 py-4 ux-inset border-b"
              style={{ borderColor: 'var(--border-card)' }}
            >
              <Search className="w-5 h-5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Search anything... e.g. "Dijkstra", "negative numbers", "overflow", "Segment Tree", "Knapsack"'
                className="w-full bg-transparent text-sm sm:text-base font-medium ux-text-main focus:outline-none"
              />
              <button
                onClick={() => setShowSearchModal(false)}
                className="p-1.5 rounded-lg ux-card"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 max-h-[60vh] overflow-y-auto space-y-2">
              {searchResults.length === 0 ? (
                <div className="p-6 text-center text-sm ux-text-muted">
                  No matches found for "{searchQuery}". Try "DP", "Tree", "BFS", "Trie", or "Overflow"!
                </div>
              ) : (
                searchResults.map((res, idx) => (
                  <button
                    key={idx}
                    onClick={res.action}
                    className="w-full p-3.5 rounded-2xl ux-inset-interactive text-left flex items-center justify-between gap-3 transition"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-extrabold ux-badge-primary shrink-0">
                          {res.kind}
                        </span>
                        <span className="text-xs sm:text-sm font-extrabold ux-text-main truncate">
                          {res.title}
                        </span>
                      </div>
                      <p className="text-xs ux-text-body mt-1 line-clamp-1">{res.subtitle}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 shrink-0 ux-text-muted" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Plain-English Jargon Dictionary Modal */}
      {showJargonModal && (
        <div
          onClick={() => setShowJargonModal(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full rounded-3xl ux-card overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 ux-inset border-b" style={{ borderColor: 'var(--border-card)' }}>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" style={{ color: 'var(--accent-primary)' }} />
                <h3 className="text-base sm:text-lg font-extrabold ux-text-main">
                  Plain-English Jargon Buster (Zero-Intimidation Dictionary)
                </h3>
              </div>
              <button
                onClick={() => setShowJargonModal(false)}
                className="p-1.5 rounded-lg ux-card"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[80vh] overflow-y-auto">
              {JARGON_DICTIONARY.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl ux-inset space-y-2">
                  <div className="text-sm font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                    {item.term}
                  </div>
                  <p className="text-xs ux-text-main leading-relaxed">{item.plainEnglish}</p>
                  <div className="p-2.5 rounded-xl ux-card text-xs ux-text-body">
                    <strong>Analogy:</strong> {item.analogy}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 30-Second Master Decision Tree Modal */}
      {showDecisionTree && (
        <div
          onClick={() => setShowDecisionTree(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full rounded-3xl ux-card overflow-hidden"
          >
            <div
              className="flex items-center justify-between px-6 py-4 ux-inset border-b"
              style={{ borderColor: 'var(--border-card)' }}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" style={{ color: 'var(--accent-primary)' }} />
                <h3 className="text-base sm:text-lg font-extrabold ux-text-main">
                  30-Second Pattern Decision Tree (All Approaches)
                </h3>
              </div>
              <button
                onClick={() => setShowDecisionTree(false)}
                className="p-1.5 rounded-lg ux-card"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-2.5 max-h-[80vh] overflow-y-auto">
              {[
                {
                  q: '1. Find a PAIR or TRIPLET with target sum/area in a sorted (or sortable) array?',
                  ans: 'Two Pointers → Opposite Ends (L = 0, R = N - 1)',
                  target: ['two-pointers', 'opposite-ends'],
                },
                {
                  q: '2. Detect a CYCLE, find linked list MIDDLE, or find duplicate in O(1) space?',
                  ans: "Two Pointers → Fast & Slow (Floyd's Tortoise & Hare, 1x vs 2x)",
                  target: ['two-pointers', 'fast-and-slow'],
                },
                {
                  q: '3. Remove duplicates or compact an array IN-PLACE while keeping relative order?',
                  ans: 'Two Pointers → Same-Direction (Read / Write Pointers)',
                  target: ['two-pointers', 'read-write'],
                },
                {
                  q: '4. Find LONGEST or SHORTEST CONTIGUOUS subarray satisfying a monotonic condition?',
                  ans: 'Sliding Window → Variable-Size Window (Expand R, Shrink L)',
                  target: ['sliding-window', 'variable-window'],
                },
                {
                  q: '5. Find max sum or anagram match over a CONTIGUOUS subarray of EXACT length K?',
                  ans: 'Sliding Window → Fixed-Size Window (+arr[R], -arr[R - K])',
                  target: ['sliding-window', 'fixed-window'],
                },
                {
                  q: '6. Find the first element >= X in a sorted array or rotated sorted array in O(log N)?',
                  ans: 'Binary Search → Monotonic Boundary (First True in [F, F, T, T])',
                  target: ['binary-search', 'boundary-binary-search'],
                },
                {
                  q: '7. "Minimize the maximum..." or find minimum speed/capacity to finish within H hours?',
                  ans: 'Binary Search → Binary Search on Answer Space [low .. high]',
                  target: ['binary-search', 'bs-on-answer'],
                },
                {
                  q: '8. Count subarrays with exact sum == K when the array contains NEGATIVE numbers?',
                  ans: 'Prefix Sums → Prefix Sum + Hash Map (lookup curSum - K)',
                  target: ['prefix-sums', 'prefix-sum-hashmap'],
                },
                {
                  q: '9. Apply batch range additions [L..R] +val in O(1) per update?',
                  ans: 'Prefix Sums → Difference Array (diff[L] += val, diff[R+1] -= val)',
                  target: ['prefix-sums', 'difference-array'],
                },
                {
                  q: '10. Find a pair or group anagrams in an UNSORTED array where original indices matter?',
                  ans: 'Hashing → Complement Hash Map / Canonical Key Grouping',
                  target: ['hashing-maps', 'complement-lookup'],
                },
                {
                  q: '11. Find the first warmer day, Next Greater/Smaller element, or largest histogram rectangle?',
                  ans: 'Monotonic Stack → Maintain decreasing/increasing stack of indices',
                  target: ['monotonic-stack', 'next-greater'],
                },
                {
                  q: '12. Maximize non-overlapping meetings or merge overlapping intervals?',
                  ans: 'Greedy & Intervals → Sort by End Time (or Start Time) + Linear Scan',
                  target: ['greedy-intervals', 'interval-scheduling'],
                },
                {
                  q: '13. Generate ALL valid subsets, combinations, or permutations (with N ≤ 20)?',
                  ans: 'Recursion & Backtracking → Choose → Explore → Unchoose',
                  target: ['recursion-backtracking', 'subsets-backtracking'],
                },
                {
                  q: '14. Find minimum steps in an unweighted grid/maze or resolve course prerequisites?',
                  ans: 'Graphs → BFS (FIFO Queue) & Topological Sort',
                  target: ['graphs-bfs-dfs', 'bfs-shortest-path'],
                },
                {
                  q: '15. Dynamically merge connected groups or detect cycles in an undirected graph?',
                  ans: 'Dijkstra & DSU → Disjoint Set Union (Union-Find)',
                  target: ['dijkstra-union-find', 'dsu-union-find'],
                },
                {
                  q: '16. Count ways (mod 10⁹+7) or find min/max cost when Greedy fails and subproblems overlap?',
                  ans: 'Dynamic Programming → 1D / Knapsack DP Table',
                  target: ['dynamic-programming', 'dp-1d-knapsack'],
                },
                {
                  q: '17. Find the single unique number in O(1) extra space when all others appear twice?',
                  ans: 'Bit Manipulation → XOR Self-Cancellation (x ^ x = 0)',
                  target: ['bit-manipulation-math', 'xor-and-bitmasks'],
                },
                {
                  q: '18. Find MAXIMUM/MINIMUM inside every rolling window of length K in strict O(N)?',
                  ans: 'Sliding Window → Monotonic Deque (Pop expired front & smaller back)',
                  target: ['sliding-window', 'monotonic-deque'],
                },
                {
                  q: '19. Find shortest path in a WEIGHTED graph with non-negative edges (w ≥ 0)?',
                  ans: "Dijkstra & DSU → Dijkstra's Algorithm (Min-Heap Priority Queue)",
                  target: ['dijkstra-union-find', 'dijkstra-shortest-path'],
                },
                {
                  q: '20. Find Top-K largest elements or live Running Median of a number stream?',
                  ans: 'Heaps & Priority Queues → Size-K Min-Heap or Two-Heaps Median',
                  target: ['heaps-priority-queues', 'two-heaps-median'],
                },
                {
                  q: '21. Interleaved live array updates AND range sum / min / max queries in O(log N)?',
                  ans: 'Range Query Trees → Fenwick Tree (BIT for Sum) or Segment Tree (Min/Max/Sum)',
                  target: ['range-query-trees', 'segment-tree'],
                },
                {
                  q: '22. Prefix autocomplete / Max-XOR pair, or O(N+M) exact substring search?',
                  ans: 'String Algorithms → Trie (Prefix Tree) or KMP Prefix Function (LPS)',
                  target: ['string-algorithms', 'trie-prefix-tree'],
                },
                {
                  q: '23. Count inversions (i < j, a[i] > a[j]) or compute a^b mod 10⁹+7 / primes up to N?',
                  ans: 'Merge Sort Inversions (O(N log N)) or Sieve & Binary Exponentiation (O(log b))',
                  target: ['sorting-divide-conquer', 'merge-sort-inversions'],
                },
              ].map((item, i) => (
                <div
                  key={i}
                  onClick={() => {
                    handleSelectVariant(item.target[0], item.target[1]);
                    setShowDecisionTree(false);
                  }}
                  className="p-4 rounded-2xl ux-inset-interactive cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="text-xs sm:text-sm ux-text-main font-bold">{item.q}</div>
                    <div
                      className="text-xs sm:text-sm font-mono font-extrabold"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {item.ans}
                    </div>
                  </div>
                  <span
                    className="inline-flex items-center gap-1 text-xs font-extrabold shrink-0"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    Open <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {mainView === 'foundations' ? (
          <FoundationsTab
            onEarnXp={handleEarnXp}
            completedChecks={completedChecks}
            onCompleteCheck={handleCompleteCheck}
            initialModuleId={activeFoundationId}
          />
        ) : mainView === 'gym' ? (
          <PatternQuizAndComparison
            completedChecks={completedChecks}
            onCompleteCheck={handleCompleteCheck}
            onSelectPattern={handleSelectVariant}
          />
        ) : (
          <div className="space-y-8">
            {/* Category Filter & Complete 11-Approach Explorer Grid */}
            <div className="rounded-3xl ux-card p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
                    Complete Algorithm & Pattern Atlas ({APPROACHES.length} Families)
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold ux-text-main">
                    Choose an Algorithmic Approach to Master
                  </h2>
                </div>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl ux-inset">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                        selectedCategory === cat
                          ? 'ux-btn-primary shadow-sm'
                          : 'ux-text-body hover:opacity-80'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Approach Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {filteredApproaches.map((app) => {
                  const Icon = APPROACH_ICONS[app.id] || Compass;
                  const isActive = app.id === activeApproachId;
                  return (
                    <button
                      key={app.id}
                      onClick={() => setActiveApproachId(app.id)}
                      className={`p-4 rounded-2xl text-left transition flex flex-col justify-between gap-2.5 ${
                        isActive
                          ? 'ux-btn-primary shadow-lg scale-[1.01]'
                          : 'ux-inset-interactive'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="text-sm font-extrabold">{app.title}</span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/15">
                          {app.variants.length} {app.variants.length > 1 ? 'types' : 'type'}
                        </span>
                      </div>
                      <p className="text-xs opacity-90 line-clamp-2 leading-relaxed">
                        {app.shortDesc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Approach Hero & Sub-Pattern Selector */}
            <div className="rounded-3xl ux-hero p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-3xl space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ux-badge-primary">
                      <Sparkles className="w-3.5 h-3.5" />
                      {currentApproach.badge}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold ux-badge-secondary">
                      {currentApproach.category}
                    </span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold ux-text-main tracking-tight">
                    {currentApproach.title}
                  </h1>
                  <p className="text-sm sm:text-base ux-text-body leading-relaxed">
                    {currentApproach.overviewSummary}
                  </p>
                </div>

                <button
                  onClick={() => setShowJargonModal(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold ux-card hover:opacity-90 transition"
                >
                  <BookOpen className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                  <span>Plain-English Jargon Buster</span>
                </button>
              </div>

              {/* Sub-Pattern Variant Selector Cards */}
              {currentApproach.variants.length > 1 && (
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider ux-text-muted mb-3">
                    Select a {currentApproach.title} Sub-Pattern ({currentApproach.variants.length}{' '}
                    Variants):
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {currentApproach.variants.map((variant) => {
                      const isSelected = variant.id === currentVariant.id;
                      const isMastered = !!completedChecks[`pattern-${variant.id}`];
                      return (
                        <button
                          key={variant.id}
                          onClick={() => handleSelectVariant(currentApproach.id, variant.id)}
                          className={`p-5 rounded-2xl text-left transition flex flex-col justify-between gap-3 ${
                            isSelected
                              ? 'ux-card ring-2 shadow-lg scale-[1.01]'
                              : 'ux-inset-interactive'
                          }`}
                          style={isSelected ? { '--tw-ring-color': 'var(--accent-primary)' } : {}}
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-extrabold uppercase ${
                                  isSelected ? 'ux-btn-primary' : 'ux-badge-secondary'
                                }`}
                              >
                                {variant.tag}
                              </span>
                              {isMastered ? (
                                <span
                                  className="text-xs font-extrabold"
                                  style={{ color: 'var(--positive-badge)' }}
                                >
                                  ✓ Mastered
                                </span>
                              ) : isSelected ? (
                                <span
                                  className="text-xs font-extrabold"
                                  style={{ color: 'var(--accent-primary)' }}
                                >
                                  ● Active
                                </span>
                              ) : null}
                            </div>
                            <h3 className="text-base font-extrabold ux-text-main">{variant.name}</h3>
                            <p className="text-xs ux-text-body leading-relaxed">
                              {variant.subtitle}
                            </p>
                          </div>

                          <div
                            className="pt-3 border-t flex items-center justify-between text-[11px] font-mono font-bold ux-text-muted"
                            style={{ borderColor: 'var(--border-card)' }}
                          >
                            <span className="flex items-center gap-1">
                              <Clock
                                className="w-3.5 h-3.5"
                                style={{ color: 'var(--positive-badge)' }}
                              />{' '}
                              {variant.timeComplexity.split(' ')[0]}
                            </span>
                            <span className="flex items-center gap-1">
                              <Cpu
                                className="w-3.5 h-3.5"
                                style={{ color: 'var(--accent-primary)' }}
                              />{' '}
                              {variant.spaceComplexity}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Pillar Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-3 rounded-2xl ux-card">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'all', label: 'All Sections', icon: Sparkles },
                  { id: 'how', label: '1. How It Works & Analogy', icon: Lightbulb },
                  { id: 'visualizer', label: 'Interactive Visualizer', icon: GitCompareArrows },
                  { id: 'when', label: '2. When to Apply', icon: CheckCircle2 },
                  { id: 'clues', label: '3. Clues to Look Out For', icon: SearchCode },
                  { id: 'code', label: 'Code Templates', icon: Code2 },
                  { id: 'practice', label: 'Practice Problems', icon: Trophy },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActivePillarFilter(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                        activePillarFilter === tab.id
                          ? 'ux-btn-primary shadow-sm'
                          : 'ux-text-body hover:opacity-80'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden xl:flex items-center gap-3 text-xs font-mono font-bold ux-text-muted px-2">
                <span>
                  Time:{' '}
                  <strong style={{ color: 'var(--positive-badge)' }}>
                    {currentVariant.timeComplexity}
                  </strong>
                </span>
                <span>•</span>
                <span>
                  Space:{' '}
                  <strong style={{ color: 'var(--accent-primary)' }}>
                    {currentVariant.spaceComplexity}
                  </strong>
                </span>
              </div>
            </div>

            {/* Pillar 1: How It Works + Everyday Analogy + Confidence Check */}
            {(activePillarFilter === 'all' || activePillarFilter === 'how') && (
              <HowItWorksSection
                key={currentVariant.id}
                data={currentVariant.howItWorks}
                eli10Analogy={currentVariant.eli10Analogy}
                confidenceCheck={currentVariant.confidenceCheck}
                variantId={currentVariant.id}
                completedChecks={completedChecks}
                onCompleteCheck={handleCompleteCheck}
              />
            )}

            {/* Interactive Step-by-Step Visualizer with "Predict Next Step" Mode */}
            {(activePillarFilter === 'all' || activePillarFilter === 'visualizer') && (
              <AlgorithmVisualizer
                variantId={currentVariant.id}
                onEarnXp={(amt) => handleEarnXp(amt, 'Correct Step Prediction!')}
              />
            )}

            {/* Pillar 2: When to Apply */}
            {(activePillarFilter === 'all' || activePillarFilter === 'when') && (
              <WhenToApplySection data={currentVariant.whenToApply} />
            )}

            {/* Pillar 3: Patterns & Clues to Look Out For */}
            {(activePillarFilter === 'all' || activePillarFilter === 'clues') && (
              <PatternCluesSection
                clues={currentVariant.cluesToLookOutFor}
                variantName={currentVariant.name}
              />
            )}

            {/* Pillar 4: Copy-Ready Code Templates */}
            {(activePillarFilter === 'all' || activePillarFilter === 'code') && (
              <CodeTemplateViewer
                templates={currentVariant.templates}
                variantName={currentVariant.name}
              />
            )}

            {/* Pillar 5: Curated Contest Practice Checklist */}
            {(activePillarFilter === 'all' || activePillarFilter === 'practice') && (
              <PracticeProblemsSection
                problems={currentVariant.practiceProblems}
                variantName={currentVariant.name}
                onCompleteCheck={handleCompleteCheck}
              />
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        className="border-t ux-inset py-6 mt-12"
        style={{ borderColor: 'var(--border-card)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium ux-text-muted">
          <div>
            CP Pattern Atlas — Built so anyone can master Computer Science Foundations & Competitive Programming with confidence
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => setMainView('foundations')}
              className="hover:underline font-bold ux-text-body"
            >
              CS Foundations
            </button>
            <button
              onClick={() => setMainView('approaches')}
              className="hover:underline font-bold ux-text-body"
            >
              All {APPROACHES.length} Approaches
            </button>
            <button
              onClick={() => setMainView('gym')}
              className="hover:underline font-bold ux-text-body"
            >
              Pattern Gym
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
