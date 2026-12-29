import React, { useState, useMemo } from 'react';
import {
  BrainCircuit,
  Eye,
  CheckCircle2,
  XCircle,
  Scale,
  RotateCcw,
  Sparkles,
  Compass,
  Award,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Target,
} from 'lucide-react';
import { PATTERN_QUIZ_PROBLEMS, COMPARISON_MATRIX, APPROACHES } from '../data/patternsData';
import { InlineText } from '../utils/renderInlineCode';

// Map variantId -> approachId for 1-click "Jump to Pattern" links
const VARIANT_TO_APPROACH = {};
APPROACHES.forEach((app) => {
  app.variants.forEach((v) => {
    VARIANT_TO_APPROACH[v.id] = app.id;
  });
});

const ADVISOR_RULES = [
  {
    n: ['tiny'],
    domain: ['array', 'graph', 'string', 'math'],
    goal: ['all', 'dp', 'pair'],
    title: 'Recursion & Backtracking (or Bitmask DP)',
    complexity: 'O(2ᴺ) or O(N!)',
    reason: 'N ≤ 20 is the unmistakable signature of exponential search—generate all subsets/permutations or run Bitmask DP!',
    target: ['recursion-backtracking', 'subsets-backtracking'],
  },
  {
    n: ['large', 'medium'],
    domain: ['array'],
    goal: ['pair'],
    title: 'Two Pointers (Sorted) or Hash Map (Unsorted)',
    complexity: 'O(N) or O(N log N)',
    reason: 'Use Converging Two Pointers if sorted/sortable in O(1) space, or a Complement Hash Map if original indices must stay untouched!',
    target: ['two-pointers', 'opposite-ends'],
  },
  {
    n: ['large', 'medium'],
    domain: ['array', 'string'],
    goal: ['contiguous'],
    title: 'Sliding Window (Positive) / Prefix Sum + Hash Map (Negatives)',
    complexity: 'O(N)',
    reason: 'Non-negative sums / char counts → Sliding Window (or Monotonic Deque for Window Max). Negative numbers → Prefix Sum + Hash Map!',
    target: ['sliding-window', 'variable-window'],
  },
  {
    n: ['large', 'huge'],
    domain: ['array', 'math', 'stream'],
    goal: ['contiguous', 'dp', 'pair'],
    title: 'Binary Search on Answer (Minimax Threshold)',
    complexity: 'O(N log(MaxVal))',
    reason: 'Values up to 10⁹–10¹⁸ with a monotonic "Minimize the maximum / Minimum speed" check finish in just ~30–60 binary search probes!',
    target: ['binary-search', 'bs-on-answer'],
  },
  {
    n: ['large', 'medium'],
    domain: ['array', 'stream'],
    goal: ['range'],
    title: 'Segment Tree / Fenwick Tree (BIT) / Difference Array',
    complexity: 'O(log N) per live query',
    reason: 'Offline batch range adds → O(1) Difference Array. Live updates + range sums → Fenwick Tree (BIT). Live updates + range min/max → Segment Tree!',
    target: ['range-query-trees', 'segment-tree'],
  },
  {
    n: ['large', 'medium'],
    domain: ['array', 'stream'],
    goal: ['topk'],
    title: 'Heaps & Priority Queues (Top-K / Two-Heaps Median) or Monotonic Stack',
    complexity: 'O(N log K) / O(N)',
    reason: 'Streaming Top-K or live Median → Binary Heap(s). Nearest greater/smaller neighbor or histogram area → O(N) Monotonic Stack!',
    target: ['heaps-priority-queues', 'top-k-heap'],
  },
  {
    n: ['large', 'medium'],
    domain: ['graph'],
    goal: ['shortest', 'all'],
    title: 'BFS (Unweighted) • Dijkstra (Weighted ≥ 0) • DFS / DSU (Components)',
    complexity: 'O(V + E) / O((V + E) log V)',
    reason: 'Equal edge cost = BFS. Positive weighted edges = Dijkstra Min-Heap. Dynamic edge merges / cycle detection = Union-Find (DSU) or 3-Color DFS!',
    target: ['dijkstra-union-find', 'dijkstra-shortest-path'],
  },
  {
    n: ['medium', 'large'],
    domain: ['array', 'string', 'graph'],
    goal: ['dp'],
    title: 'Dynamic Programming (1D / 2D Knapsack / LCS)',
    complexity: 'O(N) or O(N × W)',
    reason: 'When Greedy fails, subproblems overlap, or the judge asks for "ways modulo 10⁹ + 7", build a bottom-up DP state table!',
    target: ['dynamic-programming', 'dp-2d-knapsack-lcs'],
  },
  {
    n: ['large', 'medium'],
    domain: ['string'],
    goal: ['pair', 'contiguous', 'range', 'topk'],
    title: 'Trie (Prefix Tree) or KMP Pattern Matching',
    complexity: 'O(L) / O(N + M)',
    reason: 'Dictionary prefix queries / Max-XOR → Trie. Exact substring search or periodicity in O(N + M) → KMP Prefix Function!',
    target: ['string-algorithms', 'trie-prefix-tree'],
  },
  {
    n: ['large', 'huge'],
    domain: ['math'],
    goal: ['pair', 'dp', 'range', 'topk', 'shortest', 'contiguous'],
    title: 'Bit Manipulation (XOR) & Number Theory (Sieve / Binary Exp)',
    complexity: 'O(log b) / O(N log log N)',
    reason: 'Unique element in O(1) space → XOR. Huge powers a^b mod 10⁹+7 → O(log b) Binary Exponentiation. Primes up to 10⁶ → Sieve of Eratosthenes!',
    target: ['bit-manipulation-math', 'math-sieve-modpow'],
  },
  {
    n: ['large', 'medium'],
    domain: ['array'],
    goal: ['topk', 'range'],
    title: 'Sorting & Divide and Conquer (Merge Sort Inversions / Greedy Intervals)',
    complexity: 'O(N log N)',
    reason: 'Counting out-of-order pairs (i < j, a[i] > a[j]) → Merge Sort. Max non-overlapping meetings → Sort by End Time Greedy!',
    target: ['sorting-divide-conquer', 'merge-sort-inversions'],
  },
];

export default function PatternQuizAndComparison({
  completedChecks = {},
  onCompleteCheck,
  onSelectPattern,
  activeSubTab = 'quiz',
  onChangeSubTab,
  hideChrome = false,
}) {
  const [internalTab, setInternalTab] = useState(activeSubTab);
  const currentTab = onChangeSubTab ? activeSubTab : internalTab;
  const setTab = (t) => {
    setInternalTab(t);
    if (onChangeSubTab) onChangeSubTab(t);
  };

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showClues, setShowClues] = useState({});
  const [quizViewMode, setQuizViewMode] = useState('focus'); // 'focus' (1-by-1) | 'all'
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);

  // Interactive Constraint-to-Algorithm Advisor state
  const [advN, setAdvN] = useState('large');
  const [advDomain, setAdvDomain] = useState('array');
  const [advGoal, setAdvGoal] = useState('contiguous');

  const advisorMatches = useMemo(() => {
    const scored = ADVISOR_RULES.map((rule) => {
      let score = 0;
      if (rule.n.includes(advN)) score += 2;
      if (rule.domain.includes(advDomain)) score += 3;
      if (rule.goal.includes(advGoal)) score += 3;
      return { ...rule, score };
    })
      .filter((r) => r.score >= 5)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    return scored.length > 0 ? scored : ADVISOR_RULES.slice(0, 2);
  }, [advN, advDomain, advGoal]);

  const toggleClue = (qId) => {
    setShowClues((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const handleSelectOption = (q, optionId) => {
    setSelectedAnswers((prev) => ({ ...prev, [q.id]: optionId }));
    if (optionId === q.correctOptionId && onCompleteCheck) {
      onCompleteCheck(`gym-${q.id}`, 40);
    }
  };

  const renderHighlightedStatement = (statement, highlights, isHighlighted) => {
    if (!isHighlighted || !highlights?.length) return statement;

    let parts = [statement];
    highlights.forEach((phrase) => {
      const nextParts = [];
      parts.forEach((part) => {
        if (typeof part !== 'string') {
          nextParts.push(part);
          return;
        }
        const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const splitArr = part.split(new RegExp(`(${escaped})`, 'gi'));
        splitArr.forEach((chunk, i) => {
          if (chunk.toLowerCase() === phrase.toLowerCase()) {
            nextParts.push(
              <mark
                key={`${phrase}-${i}`}
                className="px-2 py-0.5 mx-0.5 rounded-md ux-callout-warn font-extrabold"
              >
                {chunk}
              </mark>
            );
          } else {
            nextParts.push(chunk);
          }
        });
      });
      parts = nextParts;
    });

    return parts;
  };

  const masteredGymCount = PATTERN_QUIZ_PROBLEMS.filter(
    (q) => !!completedChecks[`gym-${q.id}`] || selectedAnswers[q.id] === q.correctOptionId
  ).length;

  const visibleQuizzes =
    quizViewMode === 'focus'
      ? [PATTERN_QUIZ_PROBLEMS[currentQuizIdx] || PATTERN_QUIZ_PROBLEMS[0]]
      : PATTERN_QUIZ_PROBLEMS;

  return (
    <div className="space-y-5">
      {/* Clean Document-First Gym Header (hidden inside unified Algo Lab shell) */}
      {!hideChrome && (
      <header className="space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs">
            <span
              className="font-mono font-bold uppercase tracking-wider"
              style={{ color: 'var(--accent-primary)' }}
            >
              Chapter 04
            </span>
            <span className="ux-text-muted">•</span>
            <span className="ux-text-muted font-medium">Practice & Assessment Gym</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold ux-text-main tracking-tight">
            Pattern Recognition & Problem Decoding
          </h1>
          <p className="text-sm ux-text-body max-w-3xl leading-relaxed">
            Test your instincts on contest statements, map input constraints to optimal time complexities, and compare all 16 algorithm families side-by-side.
          </p>
        </div>

        <div className="ux-tab-bar">
          {[
            { id: 'quiz', label: `Spot the Pattern (${PATTERN_QUIZ_PROBLEMS.length})`, icon: Target },
            { id: 'advisor', label: 'Constraint Advisor', icon: SlidersHorizontal },
            { id: 'matrix', label: 'Comparison Matrix', icon: Scale },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`ux-tab ${currentTab === t.id ? 'ux-tab-active' : ''}`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </header>
      )}

      {/* Section 1: Interactive Constraint-to-Algorithm Advisor */}
      {currentTab === 'advisor' && (
      <div className="ux-panel p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-2xl ux-btn-primary shrink-0 shadow-md">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
                Live Contest Superpower Tool
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold ux-text-main mt-0.5">
                Constraint → Algorithm Advisor (Never Freeze on a Problem Again!)
              </h2>
              <p className="text-xs sm:text-sm ux-text-body mt-1">
                Pick a problem’s input size <strong>N</strong>, data structure, and goal—watch the advisor pinpoint the winning O(N) / O(N log N) patterns instantly.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl ux-card space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
              1. Input Size Constraint (N)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'tiny', label: 'Tiny (N ≤ 20)' },
                { id: 'medium', label: 'Medium (N ≤ 2,000)' },
                { id: 'large', label: 'Large (N ≤ 2×10⁵)' },
                { id: 'huge', label: 'Huge (N ≥ 10⁹)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setAdvN(opt.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-extrabold transition ${
                    advN === opt.id ? 'ux-btn-primary' : 'ux-inset-interactive'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl ux-card space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
              2. Structure / Domain
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'array', label: 'Array / Numbers' },
                { id: 'graph', label: 'Graph / Tree / Grid' },
                { id: 'string', label: 'Strings / Prefix' },
                { id: 'stream', label: 'Live Queries / Stream' },
                { id: 'math', label: 'Math / Bits' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setAdvDomain(opt.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                    advDomain === opt.id ? 'ux-btn-primary' : 'ux-inset-interactive'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl ux-card space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
              3. Core Problem Goal
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'contiguous', label: 'Contiguous Subarray' },
                { id: 'pair', label: 'Pairs / Lookup' },
                { id: 'shortest', label: 'Shortest Path / Groups' },
                { id: 'dp', label: 'Count Ways / Opt Cost' },
                { id: 'range', label: 'Update + Range Query' },
                { id: 'topk', label: 'Top-K / Median / Order' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setAdvGoal(opt.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                    advGoal === opt.id ? 'ux-btn-primary' : 'ux-inset-interactive'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Recommended Patterns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {advisorMatches.map((m, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl ux-card flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-extrabold ux-callout-positive">
                    {idx === 0 ? '★ Top Recommendation' : 'Strong Alternative'}
                  </span>
                  <span className="text-[11px] font-mono font-bold ux-text-muted">
                    {m.complexity}
                  </span>
                </div>
                <div className="text-sm sm:text-base font-extrabold ux-text-main">
                  {m.title}
                </div>
                <p className="text-xs ux-text-body leading-relaxed"><InlineText text={m.reason} /></p>
              </div>

              {onSelectPattern && (
                <button
                  onClick={() => onSelectPattern(m.target[0], m.target[1])}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl ux-btn-primary text-xs font-extrabold"
                >
                  <Compass className="w-3.5 h-3.5" /> Open Interactive Lesson{' '}
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
      )}

      {/* Section 2: Master Comparison Matrix across ALL Approaches */}
      {currentTab === 'matrix' && (
      <div className="ux-panel p-5 sm:p-6 space-y-5">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl ux-badge-secondary shrink-0">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
              Master Comparison Matrix ({COMPARISON_MATRIX.length} Complete Families)
            </span>
            <h3 className="text-lg sm:text-2xl font-extrabold ux-text-main mt-0.5">
              Which Fast Approach Should You Pick?
            </h3>
            <p className="text-xs sm:text-sm ux-text-body mt-1">
              Side-by-side cheat-sheet covering all {APPROACHES.length} algorithm families—from Two Pointers & Sliding Window to Dijkstra, 2D DP, Segment Trees, Tries & KMP.
            </p>
          </div>
        </div>

        {/* Mobile Stacked Cards for Comparison Matrix */}
        <div className="md:hidden space-y-3">
          {COMPARISON_MATRIX.map((row, idx) => (
            <div key={idx} className="p-4 rounded-xl ux-inset space-y-2">
              <div className="text-sm font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                {row.approach}
              </div>
              <p className="text-xs ux-text-main leading-relaxed">{row.bestFor}</p>
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                <div className="p-2 rounded-lg ux-card">
                  <span className="ux-text-muted block text-[10px]">Sorting Needed?</span>
                  <span className="font-semibold ux-text-main">{row.requiresSorted}</span>
                </div>
                <div className="p-2 rounded-lg ux-card">
                  <span className="ux-text-muted block text-[10px]">Negatives?</span>
                  <span className="font-mono font-bold" style={{ color: 'var(--positive-badge)' }}>
                    {row.handlesNegatives}
                  </span>
                </div>
              </div>
              <div className="text-[11px] font-mono ux-text-body pt-1 border-t" style={{ borderColor: 'var(--border-card)' }}>
                <span className="ux-text-muted font-sans">Clue: </span>
                <InlineText text={row.giveawayPhrase} />
              </div>
            </div>
          ))}
        </div>

        {/* Desktop & Tablet Table */}
        <div
          className="hidden md:block overflow-x-auto rounded-2xl border"
          style={{ borderColor: 'var(--border-card)' }}
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr
                className="ux-inset border-b text-xs uppercase tracking-wider ux-text-muted"
                style={{ borderColor: 'var(--border-card)' }}
              >
                <th className="py-4 px-4 font-extrabold">Approach</th>
                <th className="py-4 px-4 font-extrabold">Best Used For</th>
                <th className="py-4 px-4 font-extrabold">Sorting Needed?</th>
                <th className="py-4 px-4 font-extrabold">Handles Negatives?</th>
                <th className="py-4 px-4 font-extrabold">Giveaway Phrase</th>
              </tr>
            </thead>
            <tbody
              className="divide-y text-xs sm:text-sm"
              style={{ borderColor: 'var(--border-card)' }}
            >
              {COMPARISON_MATRIX.map((row, idx) => (
                <tr key={idx} className="hover:opacity-95 transition">
                  <td
                    className="py-4 px-4 font-extrabold whitespace-nowrap"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {row.approach}
                  </td>
                  <td className="py-4 px-4 ux-text-main leading-relaxed">{row.bestFor}</td>
                  <td className="py-4 px-4 ux-text-body">{row.requiresSorted}</td>
                  <td
                    className="py-4 px-4 font-mono text-xs font-bold"
                    style={{ color: 'var(--positive-badge)' }}
                  >
                    <InlineText text={row.handlesNegatives} />
                  </td>
                  <td className="py-4 px-4 font-mono text-xs font-semibold ux-text-body">
                    <InlineText text={row.giveawayPhrase} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      )}

      {/* Section 3: Interactive 16-Problem "Spot the Pattern" Trainer (+40 XP Each!) */}
      {currentTab === 'quiz' && (
      <div className="ux-panel p-5 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-2xl ux-badge-primary shrink-0">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
                +40 XP per Problem · Pattern Recognition Drills
              </span>
              {!hideChrome && (
                <>
                  <h3 className="text-lg sm:text-2xl font-extrabold ux-text-main mt-0.5">
                    Spot the Pattern: Read the Problem, Identify the Winning Algorithm
                  </h3>
                  <p className="text-xs sm:text-sm ux-text-body mt-1">
                    Practice decoding {PATTERN_QUIZ_PROBLEMS.length} realistic contest statements across all {APPROACHES.length} algorithm families. Click "Highlight Giveaway Clues" anytime!
                  </p>
                </>
              )}
              {hideChrome && (
                <p className="text-xs sm:text-sm font-semibold ux-text-main mt-0.5">
                  Decode {PATTERN_QUIZ_PROBLEMS.length} contest statements across all {APPROACHES.length} algorithm families — click "Highlight Giveaway Clues" for hints.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 rounded-xl ux-inset">
              <button
                onClick={() => setQuizViewMode('focus')}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                  quizViewMode === 'focus' ? 'ux-btn-primary' : 'ux-text-body'
                }`}
              >
                1-by-1 Focus
              </button>
              <button
                onClick={() => setQuizViewMode('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                  quizViewMode === 'all' ? 'ux-btn-primary' : 'ux-text-body'
                }`}
              >
                List All {PATTERN_QUIZ_PROBLEMS.length}
              </button>
            </div>
            <div className="px-3.5 py-2 rounded-xl ux-callout-positive text-xs font-mono font-extrabold flex items-center gap-1.5">
              <Award className="w-4 h-4" />
              {masteredGymCount} / {PATTERN_QUIZ_PROBLEMS.length}
            </div>
            {Object.keys(selectedAnswers).length > 0 && (
              <button
                onClick={() => {
                  setSelectedAnswers({});
                  setShowClues({});
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl ux-inset-interactive text-xs font-extrabold"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Focused 1-by-1 Progress Dots */}
        {quizViewMode === 'focus' && (
          <div className="flex items-center gap-1.5">
            {PATTERN_QUIZ_PROBLEMS.map((pq, idx) => {
              const isCur = idx === currentQuizIdx;
              const isDone =
                !!completedChecks[`gym-${pq.id}`] ||
                selectedAnswers[pq.id] === pq.correctOptionId;
              return (
                <button
                  key={pq.id}
                  onClick={() => setCurrentQuizIdx(idx)}
                  title={pq.title}
                  className="flex-1 h-2.5 rounded-full transition-all"
                  style={{
                    backgroundColor: isCur
                      ? 'var(--accent-primary)'
                      : isDone
                      ? 'var(--positive-badge)'
                      : 'var(--border-card)',
                    transform: isCur ? 'scaleY(1.35)' : undefined,
                  }}
                />
              );
            })}
          </div>
        )}

        <div className="space-y-6">
          {visibleQuizzes.map((q) => {
            const picked = selectedAnswers[q.id];
            const isCorrect = picked === q.correctOptionId;
            const isPreviouslyMastered = !!completedChecks[`gym-${q.id}`];
            const clueActive = !!showClues[q.id];
            const targetAppId = VARIANT_TO_APPROACH[q.correctOptionId];

            return (
              <div key={q.id} className="p-6 rounded-2xl ux-inset space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-base sm:text-lg font-extrabold ux-text-main">
                      {q.title}
                    </h4>
                    {isPreviouslyMastered && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-extrabold ux-callout-positive">
                        ✓ +40 XP Mastered
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => toggleClue(q.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
                      clueActive ? 'ux-callout-warn shadow-sm' : 'ux-card'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {clueActive ? 'Clues Highlighted' : 'Highlight Giveaway Clues'}
                  </button>
                </div>

                {/* Problem Statement Box */}
                <div className="p-4 sm:p-5 rounded-2xl ux-card text-xs sm:text-sm ux-text-main leading-relaxed font-mono">
                  {renderHighlightedStatement(q.statement, q.clueHighlights, clueActive)}
                </div>

                {/* Multiple Choice Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt) => {
                    const isThisPicked = picked === opt.id;
                    const isThisCorrect = opt.id === q.correctOptionId;

                    let btnClass = 'ux-card hover:opacity-90';
                    if (picked) {
                      if (isThisCorrect) {
                        btnClass = 'ux-callout-positive font-extrabold';
                      } else if (isThisPicked && !isThisCorrect) {
                        btnClass = 'ux-callout-danger font-bold';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleSelectOption(q, opt.id)}
                        className={`p-4 rounded-xl text-left text-xs sm:text-sm transition flex items-center justify-between gap-2 ${btnClass}`}
                      >
                        <span>{opt.label}</span>
                        {picked && isThisCorrect && (
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                        )}
                        {picked && isThisPicked && !isThisCorrect && (
                          <XCircle className="w-4 h-4 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation Reveal + 1-Click Jump to Lesson */}
                {picked && (
                  <div
                    className={`p-4 sm:p-5 rounded-2xl text-xs sm:text-sm leading-relaxed space-y-3 ${
                      isCorrect ? 'ux-callout-positive' : 'ux-callout-warn'
                    }`}
                  >
                    <div className="font-extrabold flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      {isCorrect
                        ? 'Spot On! Here is why this pattern unlocks the problem:'
                        : 'Not quite! Look closely at the structural clues:'}
                    </div>
                    <p><InlineText text={q.explanation} /></p>
                    {onSelectPattern && targetAppId && (
                      <button
                        onClick={() => onSelectPattern(targetAppId, q.correctOptionId)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl ux-btn-primary text-xs font-extrabold shadow-sm"
                      >
                        Study This Pattern & Run Visualizer →
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {quizViewMode === 'focus' && (
          <div
            className="pt-4 border-t flex items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-card)' }}
          >
            <button
              onClick={() => setCurrentQuizIdx((i) => Math.max(0, i - 1))}
              disabled={currentQuizIdx === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl ux-inset-interactive text-xs font-extrabold disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" /> Previous Problem
            </button>
            <span className="text-xs font-mono font-bold ux-text-muted">
              Problem {currentQuizIdx + 1} of {PATTERN_QUIZ_PROBLEMS.length}
            </span>
            <button
              onClick={() =>
                setCurrentQuizIdx((i) =>
                  Math.min(PATTERN_QUIZ_PROBLEMS.length - 1, i + 1)
                )
              }
              disabled={currentQuizIdx >= PATTERN_QUIZ_PROBLEMS.length - 1}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl ux-btn-primary text-xs font-extrabold disabled:opacity-40 shadow-sm"
            >
              Next Problem <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
      )}
    </div>
  );
}
