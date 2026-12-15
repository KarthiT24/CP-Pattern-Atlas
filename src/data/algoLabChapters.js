// Unified Algo-Lab Style Chapter & Bite-Sized Step Architecture
// Drives clean #/<chapter-id>/<step-num> URLs, sequential Previous/Next navigation,
// chapter sidebar, overview index, and live global language switching (Rust / Java / Python).

import { APPROACHES } from './patternsData';
import { FOUNDATIONS_MODULES } from './foundationsData';
import { LANGUAGE_CURRICULA, LANGUAGE_META } from './languageCurricula';

export const ALGO_LAB_PARTS = [
  'I · Language & Fundamentals',
  'II · Core Data Structures',
  'III · Algorithm Patterns',
  'IV · Contest Practice',
];

const FOUNDATION_BY_ID = FOUNDATIONS_MODULES.reduce((acc, m) => {
  acc[m.id] = m;
  return acc;
}, {});

function foundationPair(modId, labLabel, conceptsLabel) {
  const m = FOUNDATION_BY_ID[modId];
  if (!m) return [];
  return [
    {
      label: labLabel || m.title,
      title: m.title,
      subtitle: m.subtitle,
      kind: 'foundation-lab',
      moduleId: m.id,
      checkKey: `foundation-${m.id}`,
    },
    {
      label: conceptsLabel || `${labLabel || m.title} · Check`,
      title: `${m.title} — Key Takeaways & Check`,
      subtitle: 'Lock in the core mental models and verify your intuition with a 10-second check.',
      kind: 'foundation-concepts',
      moduleId: m.id,
      checkKey: `foundation-${m.id}`,
    },
  ];
}

function assignStepNumbers(rawSteps) {
  return rawSteps.map((step, idx) => ({
    ...step,
    stepNum: idx + 1,
  }));
}

export function buildAlgoLabChapters(selectedLang = 'rust') {
  const langMeta = LANGUAGE_META[selectedLang] || LANGUAGE_META.rust;
  const curriculum = LANGUAGE_CURRICULA[selectedLang] || LANGUAGE_CURRICULA.rust;

  const chapters = [];

  // --------------------------------------------------------------------------
  // PART I: LANGUAGE & FUNDAMENTALS (Chapters 01 - 04)
  // --------------------------------------------------------------------------
  chapters.push({
    id: 'lang-basics',
    part: ALGO_LAB_PARTS[0],
    title: `${langMeta.name} Fundamentals`,
    shortDesc: `${curriculum.storyArc} — ${langMeta.tagline}`,
    checkKeys: curriculum.modules.map((m) => `lang-${selectedLang}-${m.id}`),
    steps: assignStepNumbers([
      ...curriculum.modules.map((mod) => ({
        label: mod.shortTitle,
        title: mod.episodeTitle || mod.title,
        subtitle: mod.summary,
        kind: 'lang-module',
        langTab: mod.id,
        checkKey: `lang-${selectedLang}-${mod.id}`,
      })),
      {
        label: `Live ${langMeta.name} Tracer`,
        title: `Episode 5 · ${langMeta.name} Flight Recorder (Live Tracer)`,
        subtitle: `Step through real ${langMeta.name} execution and inspect variables live in memory.`,
        kind: 'lang-tracer',
        langTab: 'tracer',
      },
    ]),
  });

  chapters.push({
    id: 'big-o',
    part: ALGO_LAB_PARTS[0],
    title: 'Big-O Notation & Complexity',
    shortDesc: 'Growth curves, dropping constants, 1-second TLE limits, and P vs. NP.',
    checkKeys: ['foundation-big-o-and-constraints', 'foundation-p-vs-np-complexity'],
    steps: assignStepNumbers([
      ...foundationPair('big-o-and-constraints', 'Big-O Growth Lab', 'Big-O Concepts & Quiz'),
      ...foundationPair('p-vs-np-complexity', 'P vs. NP Lab', 'P vs. NP Concepts & Quiz'),
    ]),
  });

  chapters.push({
    id: 'computer-basics',
    part: ALGO_LAB_PARTS[0],
    title: 'How Computers & Code Run',
    shortDesc: 'Binary switches, CPU cycle, syntax execution, compilers vs. interpreters & OS scheduling.',
    checkKeys: [
      'foundation-how-computers-think',
      'foundation-coding-syntax-basics',
      'foundation-compiler-vs-interpreter',
      'foundation-os-processes-threads',
    ],
    steps: assignStepNumbers([
      ...foundationPair('how-computers-think', 'Binary & CPU Lab', 'Binary & CPU Check'),
      ...foundationPair('coding-syntax-basics', 'Syntax & Loops Lab', 'Syntax Check'),
      ...foundationPair('compiler-vs-interpreter', 'Compiler vs. Interpreter', 'Execution Check'),
      ...foundationPair('os-processes-threads', 'OS Scheduler Lab', 'OS Concepts Check'),
    ]),
  });

  chapters.push({
    id: 'memory-types',
    part: ALGO_LAB_PARTS[0],
    title: 'Data Types, Sizes & Memory',
    shortDesc: 'Exact byte widths, 32-bit vs. 64-bit integer overflow, and Stack vs. Heap RAM.',
    checkKeys: ['foundation-datatypes-and-sizes', 'foundation-memory-stack-vs-heap'],
    steps: assignStepNumbers([
      ...foundationPair('datatypes-and-sizes', 'Data Types & Overflow', 'Data Types Check'),
      ...foundationPair('memory-stack-vs-heap', 'Stack vs. Heap RAM', 'Memory Check'),
    ]),
  });

  // --------------------------------------------------------------------------
  // PART II: CORE DATA STRUCTURES (Chapters 05 - 07)
  // --------------------------------------------------------------------------
  chapters.push({
    id: 'linear-ds',
    part: ALGO_LAB_PARTS[1],
    title: 'Arrays, Stacks, Queues & Maps',
    shortDesc: 'Dynamic arrays, linked lists, LIFO stacks, FIFO queues, and O(1) hash maps.',
    checkKeys: ['foundation-linear-and-hash-ds'],
    steps: assignStepNumbers(
      foundationPair('linear-and-hash-ds', 'Linear & Hash DS Lab', 'Linear & Hash Check')
    ),
  });

  chapters.push({
    id: 'trees-foundations',
    part: ALGO_LAB_PARTS[1],
    title: 'Trees, BSTs & Binary Heaps',
    shortDesc: 'Hierarchical nodes, Binary Search Trees, DFS traversals, and flat-array Heaps.',
    checkKeys: ['foundation-advanced-trees-foundations'],
    steps: assignStepNumbers(
      foundationPair('advanced-trees-foundations', 'BST & Heap Lab', 'Trees & Heaps Check')
    ),
  });

  chapters.push({
    id: 'graphs-foundations',
    part: ALGO_LAB_PARTS[1],
    title: 'Graphs & Adjacency Lists',
    shortDesc: 'Vertices, edges, directed vs. undirected networks, and Adjacency List vs. Matrix.',
    checkKeys: ['foundation-advanced-graphs-foundations'],
    steps: assignStepNumbers(
      foundationPair('advanced-graphs-foundations', 'Graph Builder Lab', 'Graphs Check')
    ),
  });

  // --------------------------------------------------------------------------
  // PART III: ALL 16 ALGORITHM PATTERN FAMILIES (Chapters 08 - 23)
  // --------------------------------------------------------------------------
  APPROACHES.forEach((approach) => {
    const rawSteps = [];
    const variantAnchors = [];

    approach.variants.forEach((variant) => {
      const startStepNum = rawSteps.length + 1;
      variantAnchors.push({
        variantId: variant.id,
        variantName: variant.name,
        startStepNum,
        checkKey: `pattern-${variant.id}`,
      });

      rawSteps.push(
        {
          label: `${variant.name} · Visual`,
          stageLabel: '1. Visual Walkthrough',
          title: variant.name,
          subtitle: variant.subtitle,
          kind: 'algo-visualize',
          approachId: approach.id,
          variantId: variant.id,
          variantName: variant.name,
          timeComplexity: variant.timeComplexity,
          spaceComplexity: variant.spaceComplexity,
          checkKey: `pattern-${variant.id}`,
        },
        {
          label: `${variant.name} · Intuition`,
          stageLabel: '2. Intuition & Check',
          title: `${variant.name} — How It Works`,
          subtitle: variant.howItWorks?.headline || variant.subtitle,
          kind: 'algo-intuition',
          approachId: approach.id,
          variantId: variant.id,
          variantName: variant.name,
          timeComplexity: variant.timeComplexity,
          spaceComplexity: variant.spaceComplexity,
          checkKey: `pattern-${variant.id}`,
        },
        {
          label: `${variant.name} · Clues`,
          stageLabel: '3. When & Clues',
          title: `${variant.name} — Pattern Radar`,
          subtitle: 'Spot green-light signals, avoid red-flag traps, and decode problem clues.',
          kind: 'algo-radar',
          approachId: approach.id,
          variantId: variant.id,
          variantName: variant.name,
          timeComplexity: variant.timeComplexity,
          spaceComplexity: variant.spaceComplexity,
          checkKey: `pattern-${variant.id}`,
        },
        {
          label: `${variant.name} · ${langMeta.name} Code`,
          stageLabel: `4. ${langMeta.name} Code & Practice`,
          title: `${variant.name} — ${langMeta.name} Template & Practice`,
          subtitle: `Idiomatic ${langMeta.name} (${langMeta.fileName}) implementation and curated contest problems.`,
          kind: 'algo-code',
          approachId: approach.id,
          variantId: variant.id,
          variantName: variant.name,
          timeComplexity: variant.timeComplexity,
          spaceComplexity: variant.spaceComplexity,
          checkKey: `pattern-${variant.id}`,
        }
      );
    });

    chapters.push({
      id: approach.id,
      part: ALGO_LAB_PARTS[2],
      category: approach.category,
      title: approach.title,
      shortDesc: approach.shortDesc,
      variantAnchors,
      checkKeys: approach.variants.map((v) => `pattern-${v.id}`),
      steps: assignStepNumbers(rawSteps),
    });
  });

  // --------------------------------------------------------------------------
  // PART IV: CONTEST PRACTICE GYM (Chapter 24)
  // --------------------------------------------------------------------------
  chapters.push({
    id: 'practice-gym',
    part: ALGO_LAB_PARTS[3],
    title: 'Pattern Recognition Gym',
    shortDesc: '16 real contest statements, live Constraint Advisor & Master 16-Family Matrix.',
    checkKeys: [],
    steps: assignStepNumbers([
      {
        label: 'Spot the Pattern',
        title: 'Spot the Pattern — 16 Contest Drills',
        subtitle: 'Read real contest problem statements, reveal clues, and lock in the optimal approach.',
        kind: 'gym',
        gymTab: 'quiz',
      },
      {
        label: 'Constraint Advisor',
        title: 'Constraint → Algorithm Advisor',
        subtitle: 'Input constraint size N, data structure, and goal to pinpoint winning complexities.',
        kind: 'gym',
        gymTab: 'advisor',
      },
      {
        label: 'Comparison Matrix',
        title: 'Master 16-Family Comparison Matrix',
        subtitle: 'Compare every algorithm family side-by-side by best use-case, sorting & negative-value rules.',
        kind: 'gym',
        gymTab: 'matrix',
      },
    ]),
  });

  // Assign crisp zero-padded sequential chapter numbers (01 .. 24)
  return chapters.map((ch, idx) => ({
    ...ch,
    number: String(idx + 1).padStart(2, '0'),
  }));
}

// Helper to find chapter & step for legacy or direct links (e.g. from Decision Tree or Gym)
export function findAlgorithmLocation(chapters, approachId, variantId) {
  const ch = chapters.find((c) => c.id === approachId);
  if (!ch) return { chapterId: 'two-pointers', stepNum: 1 };
  const anchor = ch.variantAnchors?.find((a) => a.variantId === variantId);
  return { chapterId: ch.id, stepNum: anchor ? anchor.startStepNum : 1 };
}

export function findFoundationLocation(chapters, foundationModId) {
  for (const ch of chapters) {
    const found = ch.steps.find(
      (s) => s.kind === 'foundation-lab' && s.moduleId === foundationModId
    );
    if (found) return { chapterId: ch.id, stepNum: found.stepNum };
  }
  return { chapterId: 'big-o', stepNum: 1 };
}
