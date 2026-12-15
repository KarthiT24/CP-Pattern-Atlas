// Unified Algo-Lab Style Chapter & Bite-Sized Step Architecture
// Drives clean #/<chapter-id>/<step-num> URLs, sequential Previous/Next navigation,
// chapter sidebar, overview index, and live global language switching (Rust / Java / Python).

import { APPROACHES } from './patternsData';
import { FOUNDATIONS_MODULES } from './foundationsData';
import { LANGUAGE_CURRICULA, LANGUAGE_META } from './languageCurricula';

export const ALGO_LAB_PARTS = [
  'I · Basics & CS Core',
  'II · Core Data Structures',
  'III · Algorithm Patterns',
  'IV · Contest Practice',
  'V · Interview Mastery',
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

  // --------------------------------------------------------------------------
  // PART V: INTERVIEW MASTERY (Chapters 25 - 31)
  // --------------------------------------------------------------------------
  chapters.push({
    id: 'dsa-sheet',
    part: ALGO_LAB_PARTS[4],
    title: 'Curated DSA Sheet & Mock',
    shortDesc: '66 company-tagged problems (incl. 16 🔒 Premium Classics), Spaced Repetition, Roadmaps & Timed Mock Studio.',
    checkKeys: [],
    steps: assignStepNumbers([
      {
        label: 'Curated DSA Sheet',
        stageLabel: '1. Company & Pattern Sheet',
        title: 'Company-Wise & Pattern-Wise DSA Sheet',
        subtitle: `Filter 66 high-frequency interview problems (including 16 🔒 Premium Classics) by company or sheet, track Todo/Attempted/Solved, bookmark to Revise, copy ${langMeta.name} AI Tutor prompts & jump into any animated Visual Lab.`,
        kind: 'faang-sheet',
      },
      {
        label: 'Timed Mock Studio',
        stageLabel: '2. Timed Mock Interview',
        title: 'Timed Mock Interview & OA Simulator',
        subtitle: `Simulate a 45m Phone Screen, 60m Onsite, or Bar-Raiser OA in ${langMeta.name} with progressive hints, scratchpad & hiring rubric debrief.`,
        kind: 'mock-interview',
      },
      {
        label: 'Roadmaps & Reviews',
        stageLabel: '3. Roadmaps & Spaced Review',
        title: 'Guided Study Roadmaps & Spaced-Repetition Queue',
        subtitle: 'Follow a 4-, 8-, or 12-week interview plan and review solved problems at +3d / +7d / +21d retention intervals.',
        kind: 'study-roadmap',
      },
    ]),
  });

  chapters.push({
    id: 'system-design',
    part: ALGO_LAB_PARTS[4],
    title: 'System Design (HLD)',
    shortDesc: 'Animated Load Balancer, Consistent Hashing, Token Bucket, QPS Estimator, 8 production blueprints & CAP.',
    checkKeys: ['track-system-design'],
    steps: assignStepNumbers([
      {
        label: 'Architecture Lab',
        stageLabel: '1. Core Building Blocks',
        title: 'Distributed Architecture — Animated 2.5D Lab',
        subtitle: 'Toggle Cache Hit (2ms), Cache Miss (45ms), and Kafka Traffic Spike modes to watch how large-scale backends stay fast under load.',
        kind: 'interview-track',
        track: 'system-design',
        trackStep: 'sd-arch',
        checkKey: 'track-system-design',
      },
      {
        label: 'Hashing & Rate Limiter',
        stageLabel: '2. Hashing & Rate Limiting',
        title: 'Consistent Hashing Ring & Token Bucket Rate Limiter',
        subtitle: 'Add/remove shards to watch minimal 1/N key remapping, and trigger traffic bursts to watch HTTP 200 vs 429 live.',
        kind: 'interview-track',
        track: 'system-design',
        trackStep: 'sd-hashing-ratelimit',
        checkKey: 'track-system-design',
      },
      {
        label: 'QPS & Shard Estimator',
        stageLabel: '3. Capacity Estimator',
        title: 'Back-of-the-Envelope QPS, Storage & Shard Planner',
        subtitle: 'Dial in DAU, Read:Write ratio, and payload size to calculate Peak QPS, 5-year storage TB, Redis RAM, and DB shards.',
        kind: 'interview-track',
        track: 'system-design',
        trackStep: 'sd-estimator',
        checkKey: 'track-system-design',
      },
      {
        label: '8 System Blueprints',
        stageLabel: '4. 8 Classic Blueprints',
        title: '8 Production System Design Blueprints',
        subtitle: 'TinyURL, Rate Limiter, WhatsApp, Instagram Hybrid Fan-Out, Uber Geo-Spatial, Netflix HLS, Google Typeahead & Stripe Payments.',
        kind: 'interview-track',
        track: 'system-design',
        trackStep: 'sd-cases',
        checkKey: 'track-system-design',
      },
      {
        label: 'Trade-Offs & Check',
        stageLabel: '5. Trade-Offs & Check',
        title: 'CAP Theorem, SQL vs NoSQL & Readiness Check',
        subtitle: 'Master the exact architectural trade-offs interviewers probe in senior design rounds.',
        kind: 'interview-track',
        track: 'system-design',
        trackStep: 'sd-tradeoffs',
        checkKey: 'track-system-design',
      },
    ]),
  });

  chapters.push({
    id: 'core-cs-sql',
    part: ALGO_LAB_PARTS[4],
    title: 'Core CS & SQL Interviews',
    shortDesc: 'Animated TCP, B+ Tree, OS Deadlocks, LRU Paging, ACID/MVCC, SQL JOIN Playground & 12 SQL patterns.',
    checkKeys: ['track-core-cs-sql'],
    steps: assignStepNumbers([
      {
        label: 'TCP & B+ Tree Lab',
        stageLabel: '1. TCP & B+ Tree Lab',
        title: 'OS, Networking & DBMS — Visual Core CS Lab',
        subtitle: 'Watch the TCP 3-Way Handshake and compare O(log N) B+ Tree seeks vs O(N) full table scans live.',
        kind: 'interview-track',
        track: 'core-cs-sql',
        trackStep: 'cs-pillars',
        checkKey: 'track-core-cs-sql',
      },
      {
        label: 'Deadlock, LRU & ACID',
        stageLabel: '2. Concurrency & Paging',
        title: 'OS Deadlocks, Virtual Memory LRU & ACID Isolation',
        subtitle: 'Simulate Coffman Circular Wait vs Lock-Ordering, test 3-frame LRU Page Faults, and master SQL isolation anomalies.',
        kind: 'interview-track',
        track: 'core-cs-sql',
        trackStep: 'cs-concurrency-mem',
        checkKey: 'track-core-cs-sql',
      },
      {
        label: '12 SQL Patterns & Joins',
        stageLabel: '3. SQL Playground & Bank',
        title: 'Interactive SQL JOIN Playground & 12 Top SQL Patterns',
        subtitle: 'Visualize JOIN rows live and copy DENSE_RANK, LAG YoY growth, Gaps & Islands, Median, Recursive CTEs & Funnels.',
        kind: 'interview-track',
        track: 'core-cs-sql',
        trackStep: 'sql-sheet',
        checkKey: 'track-core-cs-sql',
      },
      {
        label: 'Core CS Check',
        stageLabel: '4. Rapid Check',
        title: 'Core CS & SQL Interview Readiness Check',
        subtitle: 'Verify composite index leftmost-prefix rules, deadlock prevention, and SQL anti-join traps.',
        kind: 'interview-track',
        track: 'core-cs-sql',
        trackStep: 'cs-check',
        checkKey: 'track-core-cs-sql',
      },
    ]),
  });

  chapters.push({
    id: 'ai-devops',
    part: ALGO_LAB_PARTS[4],
    title: 'AI Engineering & DevOps',
    shortDesc: 'Animated RAG, ReAct AI Agent Loop, K8s Rolling/Canary, Docker Layer Cache & SRE Error Budget Calculator.',
    checkKeys: ['track-ai-devops'],
    steps: assignStepNumbers([
      {
        label: 'RAG & ReAct Agent Lab',
        stageLabel: '1. RAG, Agents & KV-Cache',
        title: 'LLM RAG Pipeline, ReAct Agent Loop & Streaming',
        subtitle: 'Compare Grounded RAG vs Plain LLM, step through the ReAct Tool-Calling Loop, and master TTFT vs TPOT decoding.',
        kind: 'interview-track',
        track: 'ai-devops',
        trackStep: 'ai-rag',
        checkKey: 'track-ai-devops',
      },
      {
        label: 'K8s, Canary & Docker',
        stageLabel: '2. Deployments & Docker',
        title: 'Kubernetes Rolling Updates, Canary/Blue-Green & Docker Cache',
        subtitle: 'Simulate Readiness Probe auto-rollback, ramp Canary traffic, and optimize Dockerfile layer cache hits.',
        kind: 'interview-track',
        track: 'ai-devops',
        trackStep: 'devops-k8s',
        checkKey: 'track-ai-devops',
      },
      {
        label: 'Observability & SLOs',
        stageLabel: '3. SRE & Error Budgets',
        title: '3 Pillars of Observability & SLO Error Budget Calculator',
        subtitle: 'Master Logs, Metrics & Distributed Traces and calculate exact monthly/annual downtime budgets across 99%–99.99% SLOs.',
        kind: 'interview-track',
        track: 'ai-devops',
        trackStep: 'sre-observability',
        checkKey: 'track-ai-devops',
      },
      {
        label: 'AI & DevOps Check',
        stageLabel: '4. Readiness Check',
        title: 'AI Engineering & DevOps Readiness Check',
        subtitle: 'Lock in Hybrid RAG recall, KV-Cache decoding, Kubernetes probes, and SRE error budgets.',
        kind: 'interview-track',
        track: 'ai-devops',
        trackStep: 'ai-check',
        checkKey: 'track-ai-devops',
      },
    ]),
  });

  chapters.push({
    id: 'lld-patterns',
    part: ALGO_LAB_PARTS[4],
    title: 'Low-Level Design (LLD)',
    shortDesc: `Animated Strategy/Factory/Observer/Builder labs, SOLID principles & 4 Machine Coding blueprints in ${langMeta.name}.`,
    checkKeys: ['track-lld'],
    steps: assignStepNumbers([
      {
        label: 'Design Pattern Labs',
        stageLabel: '1. Animated Pattern Labs',
        title: `Design Patterns — Animated 2.5D Lab (${langMeta.name})`,
        subtitle: `Interact with Strategy, Factory, Observer (Pub/Sub), and Builder visual stages with idiomatic ${langMeta.name} code.`,
        kind: 'lld-track',
        lldStep: 'lld-patterns',
        checkKey: 'track-lld',
      },
      {
        label: `SOLID in ${langMeta.name}`,
        stageLabel: '2. SOLID Principles',
        title: `SOLID Design Principles — Before vs. After in ${langMeta.name}`,
        subtitle: 'Turn rigid coupled classes into clean, testable interfaces and traits.',
        kind: 'lld-track',
        lldStep: 'lld-solid',
        checkKey: 'track-lld',
      },
      {
        label: 'Machine Coding & Check',
        stageLabel: '3. Machine Coding Blueprints',
        title: `4 Classic Machine Coding Blueprints (${langMeta.name})`,
        subtitle: 'Parking Lot, O(1) Thread-Safe LRU Cache, Multi-Elevator Controller, Splitwise Debt Simplifier & Check.',
        kind: 'lld-track',
        lldStep: 'lld-machine-coding',
        checkKey: 'track-lld',
      },
    ]),
  });

  chapters.push({
    id: 'web-security',
    part: ALGO_LAB_PARTS[4],
    title: 'Backend, Frontend & Security',
    shortDesc: 'Animated OAuth2/JWT rotation, OWASP defenses, REST/GraphQL/gRPC/WebSockets & Browser Event Loop.',
    checkKeys: ['track-web-security'],
    steps: assignStepNumbers([
      {
        label: 'OAuth2, JWT & OWASP',
        stageLabel: '1. Auth & API Security',
        title: 'OAuth 2.0 + JWT Refresh Rotation & OWASP Defenses',
        subtitle: 'Watch short-lived JWT + HttpOnly refresh token rotation live and defend against XSS, CSRF, CORS & SQL Injection.',
        kind: 'web-security-track',
        webStep: 'web-auth-security',
        checkKey: 'track-web-security',
      },
      {
        label: 'REST, GraphQL, gRPC, WS',
        stageLabel: '2. API Protocols Lab',
        title: 'REST vs. GraphQL vs. gRPC vs. WebSockets',
        subtitle: 'Compare transport framing, payload efficiency, caching, and production architectural trade-offs.',
        kind: 'web-security-track',
        webStep: 'web-protocols',
        checkKey: 'track-web-security',
      },
      {
        label: 'Event Loop & Check',
        stageLabel: '3. Event Loop & Check',
        title: 'Animated Browser Event Loop & Runtime Readiness Check',
        subtitle: 'Step through Call Stack → Microtask Queue (Promises) → Macrotask Queue (setTimeout) live.',
        kind: 'web-security-track',
        webStep: 'web-event-loop',
        checkKey: 'track-web-security',
      },
    ]),
  });

  chapters.push({
    id: 'behavioral-star',
    part: ALGO_LAB_PARTS[4],
    title: 'Behavioral & STAR Studio',
    shortDesc: 'Leadership Principles / Culture rubrics, Weak vs Strong answer comparator & local STAR Story Builder.',
    checkKeys: ['track-behavioral'],
    steps: assignStepNumbers([
      {
        label: 'Culture & Signals',
        stageLabel: '1. Rubrics & Signals',
        title: 'Engineering Leadership Principles & Senior Signal Comparator',
        subtitle: 'Decode leadership & engineering culture bars — and compare weak vs Strong Hire STAR answers.',
        kind: 'behavioral-track',
        behavStep: 'behav-rubric',
        checkKey: 'track-behavioral',
      },
      {
        label: 'Local STAR Story Bank',
        stageLabel: '2. STAR Story Builder',
        title: 'Zero-Login Local STAR Story Bank & 2-Min Rehearsal Timer',
        subtitle: 'Write, categorize, copy, and rehearse your 6 core stories (saved locally & included in JSON backup).',
        kind: 'behavioral-track',
        behavStep: 'behav-star-bank',
        checkKey: 'track-behavioral',
      },
      {
        label: 'Behavioral Check',
        stageLabel: '3. Readiness Check',
        title: 'Behavioral Interview Readiness Check',
        subtitle: 'Lock in the 6-story framework, 2-minute pacing, and "I, not We" Action + Result metrics.',
        kind: 'behavioral-track',
        behavStep: 'behav-check',
        checkKey: 'track-behavioral',
      },
    ]),
  });

  // Assign crisp zero-padded sequential chapter numbers (01 .. 31)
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
