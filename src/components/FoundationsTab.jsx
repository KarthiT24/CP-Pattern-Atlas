import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Code2,
  Binary,
  Terminal,
  HardDrive,
  Layers,
  Boxes,
  GitBranch,
  Share2,
  Gauge,
  Sparkles,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  Plus,
  Trash2,
  BookOpen,
  Award,
  Zap,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  FOUNDATIONS_MODULES,
  FOUNDATION_TRACKS,
  JARGON_DICTIONARY,
} from '../data/foundationsData';
import BigOIsometricStage from './BigOIsometricStage';
import { InlineText } from '../utils/renderInlineCode';

const MODULE_ICONS = {
  'how-computers-think': Cpu,
  'coding-syntax-basics': Code2,
  'datatypes-and-sizes': Binary,
  'compiler-vs-interpreter': Terminal,
  'os-processes-threads': Layers,
  'memory-stack-vs-heap': HardDrive,
  'linear-and-hash-ds': Boxes,
  'advanced-trees-foundations': GitBranch,
  'advanced-graphs-foundations': Share2,
  'big-o-and-constraints': Gauge,
  'p-vs-np-complexity': Sparkles,
};

export default function FoundationsTab({
  selectedLang = 'rust',
  onSelectLang,
  onEarnXp,
  completedChecks,
  onCompleteCheck,
  initialModuleId,
  onSelectModule,
  onOpenJargon,
  forcedSectionTab = null,
  hideChrome = false,
}) {
  const [activeModId, setActiveModId] = useState(
    initialModuleId || FOUNDATIONS_MODULES[0].id
  );
  const [internalSectionTab, setSectionTab] = useState(forcedSectionTab || 'lab'); // 'lab' | 'concepts' | 'all'
  const sectionTab = forcedSectionTab || internalSectionTab;
  const [quizAnswers, setQuizAnswers] = useState({});

  useEffect(() => {
    if (initialModuleId && initialModuleId !== activeModId) {
      setActiveModId(initialModuleId);
    }
  }, [initialModuleId]);

  const selectModule = (modId) => {
    setActiveModId(modId);
    if (onSelectModule) onSelectModule(modId);
  };

  const currentMod =
    FOUNDATIONS_MODULES.find((m) => m.id === activeModId) || FOUNDATIONS_MODULES[0];
  const currentIdx = FOUNDATIONS_MODULES.findIndex((m) => m.id === currentMod.id);
  const prevMod = currentIdx > 0 ? FOUNDATIONS_MODULES[currentIdx - 1] : null;
  const nextMod =
    currentIdx < FOUNDATIONS_MODULES.length - 1 ? FOUNDATIONS_MODULES[currentIdx + 1] : null;

  const masteredCount = FOUNDATIONS_MODULES.filter(
    (m) => !!completedChecks[`foundation-${m.id}`]
  ).length;
  const totalModulesStr = String(FOUNDATIONS_MODULES.length).padStart(2, '0');
  const ActiveIcon = MODULE_ICONS[currentMod.id] || Cpu;

  const handlePickQuiz = (modId, opt) => {
    setQuizAnswers((prev) => ({ ...prev, [modId]: opt.id }));
    if (opt.correct && !completedChecks[`foundation-${modId}`]) {
      onCompleteCheck(`foundation-${modId}`, 50);
    }
  };

  return (
    <div className="space-y-5">
      {/* Clean Document-First Foundations Header (hidden when rendered inside unified Algo Lab shell) */}
      {!hideChrome && (
      <header className="space-y-4">
        {/* Compact Segmented Chapter Progress Strip */}
        <div className="flex items-center gap-1">
          {FOUNDATIONS_MODULES.map((m) => {
            const isCur = m.id === currentMod.id;
            const isDone = !!completedChecks[`foundation-${m.id}`];
            return (
              <button
                key={m.id}
                onClick={() => selectModule(m.id)}
                title={`Step ${m.stepNumber}: ${m.title}`}
                className="flex-1 h-1.5 rounded-full transition-all"
                style={{
                  backgroundColor: isCur
                    ? 'var(--accent-primary)'
                    : isDone
                    ? 'var(--positive-badge)'
                    : 'var(--border-card)',
                }}
              />
            );
          })}
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className="font-mono font-bold uppercase tracking-wider"
                style={{ color: 'var(--accent-primary)' }}
              >
                Chapter 02 · Step {currentMod.stepNumber} / {totalModulesStr}
              </span>
              <span className="ux-text-muted">•</span>
              <span className="ux-text-muted font-medium">{currentMod.track}</span>
              {completedChecks[`foundation-${currentMod.id}`] && (
                <>
                  <span className="ux-text-muted">•</span>
                  <span className="font-semibold" style={{ color: 'var(--positive-badge)' }}>
                    ✓ Mastered
                  </span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold ux-text-main tracking-tight">
              {currentMod.title}
            </h1>
            <p className="text-sm ux-text-body leading-relaxed">
              {currentMod.subtitle}
            </p>
          </div>

          <span className="px-2.5 py-1 rounded-lg ux-inset text-xs font-mono font-semibold ux-text-muted shrink-0">
            {masteredCount}/{FOUNDATIONS_MODULES.length} Done
          </span>
        </div>

        {/* Clean Underline Tab Bar */}
        <div
          className="flex items-center justify-between gap-2 border-b min-w-0"
          style={{ borderColor: 'var(--border-card)' }}
        >
          <div className="ux-tab-bar border-b-0 flex-1 min-w-0">
            {[
              { id: 'lab', label: '1. Interactive Lab', short: '1. Lab' },
              { id: 'concepts', label: '2. Core Concepts & Quick Check (+50 XP)', short: '2. Concepts & Quiz' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSectionTab(tab.id)}
                className={`ux-tab ${sectionTab === tab.id ? 'ux-tab-active' : ''}`}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.short}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setSectionTab((t) => (t === 'all' ? 'lab' : 'all'))}
            className={`px-2.5 py-1 mb-1 rounded-lg text-[11px] font-semibold shrink-0 transition ${
              sectionTab === 'all' ? 'ux-badge-primary' : 'ux-nav-item'
            }`}
          >
            {sectionTab === 'all' ? '✓ All' : 'All'}
          </button>
        </div>
      </header>
      )}

      {/* Active Foundation Module Content */}
      <div className="space-y-5">
        {/* Everyday Analogy — Calm Left-Accent Editorial Strip */}
        {(sectionTab === 'lab' || sectionTab === 'all') && (
          <div className="rounded-xl ux-editorial-quote px-4 py-3.5 space-y-1">
            <div
              className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: 'var(--accent-primary)' }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Real-World Intuition</span>
            </div>
            <p className="text-xs sm:text-sm ux-text-main leading-relaxed">
              <InlineText text={currentMod.realWorldAnalogy} />
            </p>
          </div>
        )}

        {/* Interactive Hands-On Simulator */}
        {(sectionTab === 'lab' || sectionTab === 'all') && (
          <div className="ux-panel overflow-hidden">
            <div
              className="px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ux-inset"
              style={{ borderColor: 'var(--border-card)' }}
            >
              <div className="flex items-center gap-2">
                <ActiveIcon className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                <h2 className="text-sm font-bold ux-text-main">
                  Interactive Lab — Hands-On Simulator
                </h2>
              </div>
              <span className="text-[11px] font-mono ux-text-muted">
                Step {currentMod.stepNumber} Playground
              </span>
            </div>

            <div className="p-3.5 sm:p-6">
              {currentMod.simulatorType === 'binary-cpu' && <BinaryCpuSimulator />}
              {currentMod.simulatorType === 'coding-syntax' && (
                <CodingSyntaxSimulator selectedLang={selectedLang} onSelectLang={onSelectLang} />
              )}
              {currentMod.simulatorType === 'datatypes-sizes' && <DataTypesSizesSimulator />}
              {currentMod.simulatorType === 'compiler-interpreter' && (
                <CompilerInterpreterSimulator selectedLang={selectedLang} />
              )}
              {currentMod.simulatorType === 'os-scheduler' && <OsSchedulerSimulator />}
              {currentMod.simulatorType === 'memory-allocator' && (
                <MemoryAllocatorSimulator selectedLang={selectedLang} />
              )}
              {currentMod.simulatorType === 'linear-ds' && (
                <LinearStructuresSimulator selectedLang={selectedLang} />
              )}
              {currentMod.simulatorType === 'trees-visualizer' && (
                <TreesFoundationSimulator selectedLang={selectedLang} />
              )}
              {currentMod.simulatorType === 'graphs-visualizer' && <GraphsFoundationSimulator />}
              {currentMod.simulatorType === 'big-o-race' && (
                <BigORaceSimulator selectedLang={selectedLang} />
              )}
              {currentMod.simulatorType === 'p-vs-np' && <PvsNpSimulator />}
            </div>
          </div>
        )}

        {/* 3 Core Concepts Breakdown */}
        {(sectionTab === 'concepts' || sectionTab === 'all') && (
          <div className="ux-panel p-5 sm:p-6 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider ux-text-muted">
              Essential Key Takeaways
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentMod.keyConcepts.map((concept, idx) => (
                <div key={idx} className="p-4 rounded-xl ux-inset space-y-1.5">
                  <div
                    className="text-[11px] font-mono font-bold"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    Concept 0{idx + 1}
                  </div>
                  <h3 className="text-sm font-bold ux-text-main">
                    <InlineText text={concept.title} />
                  </h3>
                  <p className="text-xs ux-text-body leading-relaxed whitespace-pre-line">
                    <InlineText text={concept.explanation} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Confidence Check Micro-Quiz */}
        {(sectionTab === 'concepts' || sectionTab === 'all') && (
          <div className="ux-panel p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" style={{ color: 'var(--accent-primary)' }} />
                <h3 className="text-base sm:text-lg font-extrabold ux-text-main">
                  10-Second Confidence Check (+50 XP)
                </h3>
              </div>
              {completedChecks[`foundation-${currentMod.id}`] && (
                <span className="px-3 py-1 rounded-full text-xs font-extrabold ux-callout-positive">
                  ✓ +50 XP Earned!
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base font-bold ux-text-main">
              <InlineText text={currentMod.confidenceQuiz.question} />
            </p>

            <div className="space-y-2.5">
              {currentMod.confidenceQuiz.options.map((opt) => {
                const pickedId = quizAnswers[currentMod.id];
                const isPicked = pickedId === opt.id;
                let btnClass = 'ux-inset-interactive';
                if (pickedId) {
                  if (opt.correct) btnClass = 'ux-callout-positive font-extrabold';
                  else if (isPicked) btnClass = 'ux-callout-danger font-bold';
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handlePickQuiz(currentMod.id, opt)}
                    className={`w-full p-4 rounded-2xl text-left text-xs sm:text-sm flex items-center justify-between gap-3 transition ${btnClass}`}
                  >
                    <span><InlineText text={opt.text} /></span>
                    {pickedId && opt.correct && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                    {pickedId && isPicked && !opt.correct && (
                      <XCircle className="w-5 h-5 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {quizAnswers[currentMod.id] && (
              <div className="p-4 rounded-2xl ux-callout-positive text-xs sm:text-sm font-medium">
                🎉 <InlineText text={currentMod.confidenceQuiz.successMessage} />
              </div>
            )}
          </div>
        )}

        {/* Clean Document Footer Navigation (hidden inside unified Algo Lab shell) */}
        {!hideChrome && (
        <footer
          className="pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          style={{ borderColor: 'var(--border-card)' }}
        >
          {prevMod ? (
            <button
              onClick={() => selectModule(prevMod.id)}
              className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2.5 sm:py-2 rounded-lg ux-inset-interactive text-xs font-semibold"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span className="truncate">
                Step {prevMod.stepNumber}: {prevMod.title}
              </span>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {sectionTab === 'lab' && (
              <button
                onClick={() => setSectionTab('concepts')}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-lg ux-callout-positive text-xs font-semibold"
              >
                Core Concepts & Quiz (+50 XP) →
              </button>
            )}
            {nextMod && (
              <button
                onClick={() => selectModule(nextMod.id)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-lg ux-btn-primary text-xs font-semibold"
              >
                <span className="truncate">
                  Next: Step {nextMod.stepNumber} · {nextMod.title}
                </span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </footer>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   SIMULATOR 1: BINARY SWITCHBOARD & CPU CYCLE
   ============================================================================ */
function BinaryCpuSimulator() {
  const [bits, setBits] = useState([0, 1, 0, 0, 0, 0, 1, 1]); // 67 ('C')
  const [cpuStage, setCpuStage] = useState(0);

  const bitWeights = [128, 64, 32, 16, 8, 4, 2, 1];
  const decimalValue = bits.reduce((sum, b, idx) => sum + b * bitWeights[idx], 0);
  const asciiChar =
    decimalValue >= 32 && decimalValue <= 126
      ? String.fromCharCode(decimalValue)
      : '(Control / Non-Printable)';

  const toggleBit = (idx) => {
    setBits((prev) => prev.map((b, i) => (i === idx ? (b === 0 ? 1 : 0) : b)));
  };

  const cpuSteps = [
    {
      stage: '1. FETCH',
      desc: `CPU reads the 8-bit binary pattern (${bits.join('')}) from RAM address 0x0040 into CPU Register R1.`,
    },
    {
      stage: '2. DECODE',
      desc: `Control Unit decodes the instruction: "Interpret binary (${bits.join('')}) as number ${decimalValue} or ASCII '${asciiChar}'."`,
    },
    {
      stage: '3. EXECUTE',
      desc: `Arithmetic Logic Unit (ALU) processes ${decimalValue} (e.g., ${decimalValue} + 10 = ${decimalValue + 10}) in 0.3 nanoseconds!`,
    },
  ];

  return (
    <div className="space-y-6">
      <p className="text-xs sm:text-sm ux-text-body">
        Click any of the 8 transistor switches below to flip it between <strong>0 (OFF)</strong> and{' '}
        <strong>1 (ON)</strong>, and watch how the computer instantaneously sees both a number and a character!
      </p>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
        {bits.map((bit, idx) => (
          <button
            key={idx}
            onClick={() => toggleBit(idx)}
            className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 transition ${
              bit === 1 ? 'ux-cell-active scale-105 shadow-md' : 'ux-cell-default'
            }`}
          >
            <span className="text-[10px] font-mono ux-text-muted">+{bitWeights[idx]}</span>
            <span className="text-2xl font-mono font-extrabold">{bit}</span>
            <span className="text-[10px] font-bold uppercase">
              {bit === 1 ? 'ON ⚡' : 'OFF'}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl ux-inset">
          <div className="text-xs font-bold uppercase ux-text-muted">Binary (Base 2)</div>
          <div className="text-xl font-mono font-extrabold ux-text-main mt-1">{bits.join('')}</div>
        </div>
        <div className="p-4 rounded-2xl ux-callout-positive">
          <div className="text-xs font-bold uppercase">Integer Value (Base 10)</div>
          <div className="text-xl font-mono font-extrabold mt-1">{decimalValue}</div>
        </div>
        <div className="p-4 rounded-2xl ux-callout-info">
          <div className="text-xs font-bold uppercase">ASCII Text Character</div>
          <div className="text-xl font-mono font-extrabold mt-1">'{asciiChar}'</div>
        </div>
      </div>

      {/* CPU Cycle Stepper */}
      <div className="p-5 rounded-2xl ux-inset space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider ux-text-main">
            CPU Heartbeat Simulator: Fetch → Decode → Execute
          </span>
          <button
            onClick={() => setCpuStage((prev) => (prev + 1) % 3)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl ux-btn-primary text-xs font-extrabold"
          >
            <Play className="w-3.5 h-3.5" /> Step CPU Clock
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {cpuSteps.map((s, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl transition ${
                cpuStage === idx ? 'ux-callout-warn font-bold ring-2' : 'ux-card opacity-65'
              }`}
            >
              <div className="text-xs font-mono font-extrabold">{s.stage}</div>
              <p className="text-xs mt-1 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SIMULATOR 1B: BASICS OF RUST, PYTHON & JAVA (LIVE TRACER + SIDE-BY-SIDE LAB)
   ============================================================================ */
const SYNTAX_LESSONS = {
  loopSum: {
    label: 'For-Loop Sum',
    code: {
      rust: [
        'let arr = vec![4, 7, 2, 9];',
        'let mut sum = 0;',
        'for i in 0..arr.len() {',
        '    sum += arr[i];',
        '}',
        'println!("Total = {}", sum);',
      ],
      python: [
        'arr = [4, 7, 2, 9]',
        'total = 0',
        'for i in range(len(arr)):',
        '    total += arr[i]',
        '# Loop finishes after i = 3',
        'print("Total =", total)',
      ],
      java: [
        'int[] arr = {4, 7, 2, 9};',
        'int sum = 0;',
        'for (int i = 0; i < arr.length; i++) {',
        '    sum += arr[i];',
        '}',
        'System.out.println("Total = " + sum);',
      ],
      cpp: [
        'vector<int> arr = {4, 7, 2, 9};',
        'int sum = 0;',
        'for (int i = 0; i < (int)arr.size(); i++) {',
        '    sum += arr[i];',
        '}',
        'cout << "Total = " << sum << "\\n";',
      ],
    },
    trace: [
      { line: 0, vars: { arr: '[4, 7, 2, 9]' }, out: '', note: 'Created a 4-element array/Vec stored at 0-based indices 0, 1, 2, 3.' },
      { line: 1, vars: { arr: '[4, 7, 2, 9]', sum: 0 }, out: '', note: 'Initialized mutable accumulator variable sum = 0 (notice `let mut` in Rust!).' },
      { line: 2, vars: { arr: '[4, 7, 2, 9]', sum: 0, i: 0 }, out: '', note: 'Loop starts: i = 0 (0 < 4 TRUE). Enter loop body.' },
      { line: 3, vars: { arr: '[4, 7, 2, 9]', sum: 4, i: 0 }, out: '', note: 'Add arr[0] (4): sum becomes 0 + 4 = 4.' },
      { line: 3, vars: { arr: '[4, 7, 2, 9]', sum: 11, i: 1 }, out: '', note: 'i = 1 (1 < 4 TRUE). Add arr[1] (7): sum becomes 4 + 7 = 11.' },
      { line: 3, vars: { arr: '[4, 7, 2, 9]', sum: 13, i: 2 }, out: '', note: 'i = 2 (2 < 4 TRUE). Add arr[2] (2): sum becomes 11 + 2 = 13.' },
      { line: 3, vars: { arr: '[4, 7, 2, 9]', sum: 22, i: 3 }, out: '', note: 'i = 3 (3 < 4 TRUE). Add arr[3] (9): sum becomes 13 + 9 = 22.' },
      { line: 4, vars: { arr: '[4, 7, 2, 9]', sum: 22, i: 4 }, out: '', note: 'Reached end of range 0..4! Exit safely with zero out-of-bounds access.' },
      { line: 5, vars: { arr: '[4, 7, 2, 9]', sum: 22 }, out: 'Total = 22', note: 'Printed final sum cleanly!' },
    ],
  },
  ifBranch: {
    label: 'If / Else & Expressions',
    code: {
      rust: [
        'let score = 85;',
        'let grade = if score >= 90 {',
        '    "A"',
        '} else if score >= 80 {',
        '    "B"',
        '} else { "C" };',
        'println!("Grade: {}", grade);',
      ],
      python: [
        'score = 85',
        'if score >= 90:',
        '    grade = "A"',
        'elif score >= 80:',
        '    grade = "B"',
        'else: grade = "C"',
        'print("Grade:", grade)',
      ],
      java: [
        'int score = 85;',
        'String grade;',
        'if (score >= 90) { grade = "A"; }',
        'else if (score >= 80) {',
        '    grade = "B";',
        '} else { grade = "C"; }',
        'System.out.println("Grade: " + grade);',
      ],
      cpp: [
        'int score = 85;',
        'string grade;',
        'if (score >= 90) { grade = "A"; }',
        'else if (score >= 80) {',
        '    grade = "B";',
        '} else { grade = "C"; }',
        'cout << "Grade: " << grade << "\\n";',
      ],
    },
    trace: [
      { line: 0, vars: { score: 85 }, out: '', note: 'Store immutable value 85 inside `score`.' },
      { line: 1, vars: { score: 85 }, out: '', note: 'Test `score >= 90` (85 >= 90) → FALSE! Skip the "A" branch.' },
      { line: 3, vars: { score: 85 }, out: '', note: 'Test `else if / elif score >= 80` (85 >= 80) → TRUE! Enter this branch.' },
      { line: 4, vars: { score: 85, grade: '"B"' }, out: '', note: 'In Rust, `if` is an expression that directly returns `"B"` to `grade`!' },
      { line: 6, vars: { score: 85, grade: '"B"' }, out: 'Grade: B', note: 'Outputs "Grade: B"!' },
    ],
  },
  ownershipFn: {
    label: 'Functions, Borrowing & Fast I/O',
    code: {
      rust: [
        'fn double_sum(nums: &[i32]) -> i64 { // Borrow slice!',
        '    nums.iter().map(|&x| (x as i64) * 2).sum()',
        '}',
        'fn main() {',
        '    let data = vec![10, 11]; // Owned on Heap',
        '    let ans = double_sum(&data); // Borrowed, NOT moved!',
        '    println!("ans={} len={}", ans, data.len());',
        '}',
      ],
      python: [
        'def double_sum(nums: list[int]) -> int:',
        '    return sum(x * 2 for x in nums)',
        '# Fast I/O: import sys; tokens = sys.stdin.read().split()',
        'def main():',
        '    data = [10, 11]',
        '    ans = double_sum(data)',
        '    print(f"ans={ans} len={len(data)}")',
        'main()',
      ],
      java: [
        'static long doubleSum(int[] nums) {',
        '    long s = 0; for (int x : nums) s += (long) x * 2; return s;',
        '}',
        'public static void main(String[] args) {',
        '    int[] data = {10, 11}; // Fast I/O: BufferedReader',
        '    long ans = doubleSum(data);',
        '    System.out.println("ans=" + ans + " len=" + data.length);',
        '}',
      ],
      cpp: [
        'long long doubleSum(const vector<int>& nums) { // Zero-copy ref!',
        '    long long s = 0; for (int x : nums) s += 2LL * x; return s;',
        '}',
        'int main() {',
        '    vector<int> data = {10, 11}; // Owned on Heap (RAII)',
        '    long long ans = doubleSum(data);',
        '    cout << "ans=" << ans << " len=" << data.size() << "\\n";',
        '}',
      ],
    },
    trace: [
      { line: 4, vars: { data: '[10, 11]' }, out: '', note: 'Allocated `data` on the Heap. In Rust, `main()` is the single Owner of `data`.' },
      { line: 5, vars: { data: '[10, 11]', 'borrow → &data': '[10, 11]' }, out: '', note: 'Calling `double_sum(&data)` LENDS a read-only slice without copying or transferring ownership!' },
      { line: 0, vars: { nums: '&[10, 11]' }, out: '', note: 'Function receives the slice reference and safely computes 64-bit doubled sum.' },
      { line: 1, vars: { nums: '&[10, 11]', return: 42 }, out: '', note: 'Returns `(10*2) + (11*2) = 42` back to `main()`.' },
      { line: 6, vars: { ans: 42, 'data.len()': 2 }, out: 'ans=42 len=2', note: 'Because we borrowed `&data`, `data` is STILL valid in `main()`—zero GC overhead!' },
    ],
  },
};

const LANG_BASICS_MATRIX = [
  {
    id: 'vars',
    topic: 'Variables & Mutability',
    takeaway: 'Rust locks variables immutable by default (`let`) so accidental mutations are impossible unless you write `let mut`.',
    rust: 'let x = 10;          // immutable\nlet mut sum: i64 = 0; // mutable 64-bit\nconst MOD: i64 = 1_000_000_007;',
    cpp: 'const int x = 10;          // immutable\nlong long sum = 0;         // mutable 64-bit\nconstexpr long long MOD = 1e9 + 7;',
    python: 'x = 10               # dynamic type\nsum_val = 0          # unlimited int\nMOD = 10**9 + 7',
    java: 'final int x = 10;    // constant\nlong sum = 0L;       // mutable 64-bit\nstatic final long MOD = 1_000_000_007L;',
  },
  {
    id: 'loops',
    topic: 'Conditionals & Loops',
    takeaway: 'Rust ranges (`0..n` exclusive, `0..=n` inclusive) and Python `range(n)` eliminate classic C-style `i <= n` off-by-one bugs!',
    rust: 'for i in 0..n { /* 0 to n-1 */ }\nfor i in (0..n).rev() { /* backwards */ }\nwhile left < right { left += 1; }',
    cpp: 'for (int i = 0; i < n; i++) { }\nfor (int i = n - 1; i >= 0; i--) { }\nwhile (left < right) { left++; }',
    python: 'for i in range(n):      # 0 to n-1\nfor i in range(n-1, -1, -1): # rev\nwhile left < right: left += 1',
    java: 'for (int i = 0; i < n; i++) { }\nfor (int i = n - 1; i >= 0; i--) { }\nwhile (left < right) { left++; }',
  },
  {
    id: 'collections',
    topic: 'Arrays, Vec & Lists',
    takeaway: 'All 3 give O(1) index read & O(1) push-back. Rust `Vec<T>` is contiguous in RAM with zero wrapper boxing!',
    rust: 'let mut v = vec![0; n]; // n zeros\nv.push(42); v.pop();\nv.sort_unstable(); // O(N log N) fast!',
    cpp: 'vector<int> v(n, 0);   // n zeros\nv.push_back(42); v.pop_back();\nsort(v.begin(), v.end());',
    python: 'v = [0] * n             # n zeros\nv.append(42); v.pop()\nv.sort()                # Timsort',
    java: 'int[] a = new int[n];\nList<Integer> v = new ArrayList<>();\nv.add(42); Collections.sort(v);',
  },
  {
    id: 'maps',
    topic: 'HashMap, Queue & Heap',
    takeaway: 'Watch Heap direction! Rust `BinaryHeap` is a MAX-Heap (wrap in `Reverse(x)` for Min-Heap); Python `heapq` & Java `PriorityQueue` are MIN-Heaps!',
    rust: 'use std::collections::{HashMap, VecDeque, BinaryHeap};\nuse std::cmp::Reverse;\n*freq.entry(x).or_insert(0) += 1;\nlet mut min_pq = BinaryHeap::<Reverse<i32>>::new();',
    cpp: 'unordered_map<int, int> freq; freq[x]++;\ndeque<int> q;\npriority_queue<int, vector<int>, greater<>> minPq;',
    python: 'from collections import defaultdict, deque\nimport heapq\nfreq = defaultdict(int); freq[x] += 1\nq = deque(); heapq.heappush(min_pq, x)',
    java: 'Map<Integer, Integer> freq = new HashMap<>();\nfreq.merge(x, 1, Integer::sum);\nDeque<Integer> q = new ArrayDeque<>();\nPriorityQueue<Integer> minPq = new PriorityQueue<>();',
  },
  {
    id: 'memory',
    topic: 'Ownership vs. Garbage Collector',
    takeaway: 'Python & Java run a background Garbage Collector to free unused heap objects. Rust verifies Ownership at COMPILE TIME → zero GC pauses & native speed!',
    rust: '// Ownership & Borrowing (Zero GC!)\nfn sum(a: &[i32]) -> i64 { ... } // immutable borrow\nfn edit(a: &mut Vec<i32>) { ... } // exclusive mut borrow\n// Memory freed deterministically when owner exits scope!',
    cpp: '// RAII & Const References (Zero GC!)\nlong long sum(const vector<int>& a) { ... }\nvoid edit(vector<int>& a) { ... }\n// Heap buffers freed deterministically at scope exit!',
    python: '# Automatic Reference Counting + GC\ndef sum_arr(a: list[int]) -> int:\n    return sum(a)\n# Objects freed automatically when references hit 0',
    java: '// JVM Garbage Collector\nstatic long sumArr(int[] a) {\n    long s = 0; for (int x : a) s += x; return s;\n}\n// Unreferenced Heap objects collected by JVM GC',
  },
  {
    id: 'fastio',
    topic: 'Contest Fast I/O Boilerplate',
    takeaway: 'Unbuffered prints trigger thousands of OS syscalls and cause TLE! Always buffer output in Rust (`BufWriter`), Python (`sys.stdout`), and Java (`StringBuilder`).',
    rust: 'use std::io::{self, Read, Write, BufWriter};\nlet mut s = String::new();\nio::stdin().read_to_string(&mut s).unwrap();\nlet mut it = s.split_whitespace();\nlet mut out = BufWriter::new(io::stdout().lock());',
    cpp: 'ios::sync_with_stdio(false);\ncin.tie(nullptr);\n// Always print "\\n", NEVER endl!',
    python: 'import sys\ndata = sys.stdin.read().split()\nn = int(data[0])\n# Collect answers in list, then:\nsys.stdout.write("\\n".join(out) + "\\n")',
    java: 'BufferedReader br = new BufferedReader(\n    new InputStreamReader(System.in));\nStringTokenizer st = new StringTokenizer(br.readLine());\nStringBuilder sb = new StringBuilder(); // fast output',
  },
];

function CodingSyntaxSimulator({ selectedLang = 'rust', onSelectLang }) {
  const [subMode, setSubMode] = useState('tracer'); // Default directly to active language tracer!
  const [matrixTopicId, setMatrixTopicId] = useState('vars');
  const [lessonKey, setLessonKey] = useState('loopSum');
  const [lang, setLang] = useState(selectedLang);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (selectedLang && selectedLang !== lang) {
      setLang(selectedLang);
    }
  }, [selectedLang]);

  const handleLangSwitch = (nextLang) => {
    setLang(nextLang);
    if (onSelectLang) onSelectLang(nextLang);
  };

  const lesson = SYNTAX_LESSONS[lessonKey];
  const lines = lesson.code[lang];
  const current = lesson.trace[Math.min(stepIdx, lesson.trace.length - 1)];
  const activeMatrix =
    LANG_BASICS_MATRIX.find((m) => m.id === matrixTopicId) || LANG_BASICS_MATRIX[0];

  const switchLesson = (k) => {
    setLessonKey(k);
    setStepIdx(0);
  };

  return (
    <div className="space-y-5">
      {/* Top Mode Switcher: Side-by-Side Basics vs Live Line-by-Line Tracer */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 rounded-2xl ux-inset">
          <button
            onClick={() => setSubMode('compare')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
              subMode === 'compare' ? 'ux-btn-primary shadow-sm' : 'ux-text-body'
            }`}
          >
            ⚡ Basics of Rust, C++, Python & Java (Side-by-Side)
          </button>
          <button
            onClick={() => setSubMode('tracer')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
              subMode === 'tracer' ? 'ux-btn-primary shadow-sm' : 'ux-text-body'
            }`}
          >
            ▶ Live Line-by-Line Code Tracer
          </button>
        </div>
      </div>

      {subMode === 'compare' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {LANG_BASICS_MATRIX.map((item) => (
              <button
                key={item.id}
                onClick={() => setMatrixTopicId(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                  matrixTopicId === item.id ? 'ux-btn-primary shadow-sm' : 'ux-inset-interactive'
                }`}
              >
                {item.topic}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl ux-callout-info text-xs sm:text-sm leading-relaxed">
            <strong>Key Insight ({activeMatrix.topic}):</strong> <InlineText text={activeMatrix.takeaway} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-4">
            {[
              { id: 'rust', name: 'Rust', badge: 'Compiled • Ownership', code: activeMatrix.rust },
              { id: 'cpp', name: 'C++', badge: 'Compiled • STL & RAII', code: activeMatrix.cpp },
              { id: 'java', name: 'Java', badge: 'JVM JIT • OOP', code: activeMatrix.java },
              { id: 'python', name: 'Python 3', badge: 'Interpreted • Clean', code: activeMatrix.python },
            ]
              .sort((a, b) => (a.id === selectedLang ? -1 : b.id === selectedLang ? 1 : 0))
              .map((col) => {
                const isSelected = col.id === selectedLang;
                return (
                  <div
                    key={col.name}
                    className={`rounded-2xl ux-card overflow-hidden flex flex-col min-w-0 ${
                      isSelected ? 'ring-2' : ''
                    }`}
                    style={isSelected ? { '--tw-ring-color': 'var(--accent-primary)' } : {}}
                  >
                    <div
                      className="px-4 py-2.5 ux-inset border-b flex items-center justify-between gap-2"
                      style={{ borderColor: 'var(--border-card)' }}
                    >
                      <span className="text-xs font-extrabold ux-text-main flex items-center gap-1.5">
                        <span>{col.name}</span>
                        {isSelected && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-mono ux-badge-primary">
                            Active
                          </span>
                        )}
                      </span>
                      <span className="text-[10px] font-mono ux-text-muted">{col.badge}</span>
                    </div>
                    <pre className="p-4 ux-code-block text-[11px] sm:text-xs font-mono overflow-x-auto leading-relaxed flex-1">
                      {col.code}
                    </pre>
                  </div>
                );
              })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {Object.entries(SYNTAX_LESSONS).map(([k, val]) => (
                <button
                  key={k}
                  onClick={() => switchLesson(k)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                    lessonKey === k ? 'ux-btn-primary shadow-sm' : 'ux-inset-interactive'
                  }`}
                >
                  {val.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 p-1 rounded-xl ux-inset">
              {[
                { id: 'rust', label: 'Rust' },
                { id: 'cpp', label: 'C++' },
                { id: 'java', label: 'Java' },
                { id: 'python', label: 'Python' },
              ].map((l) => (
                <button
                  key={l.id}
                  onClick={() => handleLangSwitch(l.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-extrabold transition ${
                    lang === l.id ? 'ux-btn-primary' : 'ux-text-body'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Highlighted Live Code Lines */}
            <div className="xl:col-span-7 min-w-0 rounded-2xl ux-code-block p-3.5 sm:p-4 font-mono text-xs sm:text-sm space-y-1 overflow-x-auto">
              {lines.map((txt, idx) => {
                const active = current.line === idx;
                return (
                  <div
                    key={idx}
                    className={`px-2.5 py-1 rounded-lg flex items-center gap-3 transition ${
                      active ? 'bg-amber-400/25 text-amber-200 font-extrabold ring-1 ring-amber-400/60' : 'opacity-85'
                    }`}
                  >
                    <span className="w-5 text-right opacity-50 select-none">{idx + 1}</span>
                    <span className="whitespace-pre">{active ? `▶ ${txt}` : `  ${txt}`}</span>
                  </div>
                );
              })}
            </div>

            {/* Live Variable Whiteboard & Console */}
            <div className="xl:col-span-5 min-w-0 space-y-3">
              <div className="p-4 rounded-2xl ux-inset space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
                    Live Variable Boxes in RAM
                  </span>
                  <span className="text-xs font-mono font-bold ux-text-muted">
                    Step {stepIdx + 1} / {lesson.trace.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(current.vars).length === 0 ? (
                    <span className="text-xs font-mono ux-text-muted">
                      (No local variables allocated yet)
                    </span>
                  ) : (
                    Object.entries(current.vars).map(([k, v]) => (
                      <div
                        key={k}
                        className="px-3 py-2 rounded-xl ux-cell-active font-mono text-xs flex flex-col items-center min-w-[74px]"
                      >
                        <span className="text-[10px] opacity-80">{k}</span>
                        <span className="font-extrabold text-sm">{String(v)}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="p-4 rounded-2xl ux-callout-info text-xs sm:text-sm leading-relaxed">
                <strong>What Just Happened:</strong> <InlineText text={current.note} />
              </div>

              <div className="p-3.5 rounded-2xl ux-code-block font-mono text-xs">
                <div className="opacity-60 text-[10px] uppercase mb-1">Console Output</div>
                <div className="text-emerald-300 font-bold">
                  {current.out ? `> ${current.out}` : '> (waiting for print...)'}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
                  disabled={stepIdx === 0}
                  className="px-3.5 py-2 rounded-xl ux-inset-interactive text-xs font-extrabold disabled:opacity-40"
                >
                  ◀ Prev Line
                </button>
                <button
                  onClick={() =>
                    setStepIdx((s) => (s >= lesson.trace.length - 1 ? 0 : s + 1))
                  }
                  className="flex-1 px-4 py-2 rounded-xl ux-btn-primary text-xs font-extrabold shadow-sm"
                >
                  {stepIdx >= lesson.trace.length - 1 ? '↻ Replay from Line 1' : '▶ Execute Next Line'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   SIMULATOR 2: DATA TYPES, BIT SIZES, OVERFLOW TRAP & ARRAY RAM CALCULATOR
   ============================================================================ */
const DATA_TYPE_SPECS = [
  {
    id: 'bool',
    name: 'bool / boolean',
    bytes: 1,
    bits: 8,
    range: 'false (0) or true (1)',
    safeRule: 'Visited flags & yes/no states',
    bitLayout: '7 unused padding bits + 1 truth bit (takes 1 full Byte in RAM so it has its own memory address!)',
    languages: 'Rust: bool (1B) • C++: bool (1B) • Java: boolean (~1B) • Python: bool (28B)',
    contestTip: 'Use `vec![false; n]` in Rust or `new boolean[n]` in Java for ultra-compact visited arrays (~100 KB for 10⁵ nodes!).',
  },
  {
    id: 'char',
    name: 'u8 / byte (ASCII)',
    bytes: 1,
    bits: 8,
    range: '0 to 255 (ASCII) or -128..127',
    safeRule: 'ASCII bytes, letters & grid cells',
    bitLayout: '8 bits = 256 byte values. Note: Rust `char` is 4B Unicode (use `s.as_bytes()` for 1B ASCII!); Java `char` is 2B UTF-16.',
    languages: 'Rust: u8 (1B), char (4B) • C++: char (1B) • Java: byte (1B), char (2B) • Python: str of len 1',
    contestTip: "In Rust, call `s.as_bytes()` and subtract `b'a'` (`(b - b'a') as usize`) to index `[0; 26]` in O(1)!",
  },
  {
    id: 'short',
    name: 'i16 / short (16-bit)',
    bytes: 2,
    bits: 16,
    range: '-32,768 to +32,767',
    safeRule: 'Safe only up to ~3 × 10⁴',
    bitLayout: '1 sign bit + 15 magnitude bits (2¹⁵ = 32,768).',
    languages: 'Rust: i16 (2B) • Java: short (2B)',
    contestTip: 'Rarely needed unless squeezing a huge 2D DP table under a tight 64 MB memory limit.',
  },
  {
    id: 'int32',
    name: 'i32 / int (32-bit Signed)',
    bytes: 4,
    bits: 32,
    range: '-2,147,483,648 to +2,147,483,647',
    safeRule: 'Safe up to ~2 × 10⁹ (10⁹ fits, 10¹⁰ OVERFLOWS!)',
    bitLayout: '1 sign bit + 31 value bits (2³¹ − 1 ≈ 2.14 × 10⁹).',
    languages: 'Rust: i32 (4B) • C++: int (4B) • Java: int (4B)',
    contestTip: 'Default choice for counts and values ≤ 10⁹. NEVER compute `a * b` or prefix sums of 10⁹ values inside 32-bit `i32`/`int`!',
  },
  {
    id: 'uint32',
    name: 'u32 / usize (Unsigned)',
    bytes: 4,
    bits: 32,
    range: '0 to +4,294,967,295 (usize: 64-bit)',
    safeRule: 'Array indexing & non-negative counts',
    bitLayout: 'All bits store magnitude (no sign bit). Rust uses `usize` (8 Bytes on 64-bit CPUs) for ALL array/Vec indexing!',
    languages: 'Rust: u32 (4B), usize (8B) • Java: Integer.toUnsignedLong',
    contestTip: 'DANGER TRAP: `v.len()` in Rust is `usize`! If `v` is empty, `v.len() - 1` panics (debug) or underflows (release)! Use `v.len().saturating_sub(1)` or check `if v.is_empty()`.',
  },
  {
    id: 'int64',
    name: 'i64 / long (64-bit)',
    bytes: 8,
    bits: 64,
    range: '-9.22 × 10¹⁸ to +9.22 × 10¹⁸',
    safeRule: 'Safe up to ~9 × 10¹⁸ (Contest Gold Standard!)',
    bitLayout: '1 sign bit + 63 value bits (2⁶³ − 1 = 9,223,372,036,854,775,807).',
    languages: 'Rust: i64 (8B) • C++: long long (8B) • Java: long (8B)',
    contestTip: 'Use `i64` (Rust) / `long` (Java) whenever summing arrays, multiplying 10⁵ × 10⁵, or running Dijkstra shortest paths!',
  },
  {
    id: 'double',
    name: 'f64 / double (64-bit Float)',
    bytes: 8,
    bits: 64,
    range: '±1.8 × 10³⁰⁸ (~15–17 accurate digits)',
    safeRule: 'Geometry, probabilities & averages (Beat 4B f32!)',
    bitLayout: '1 sign bit + 11 exponent bits + 52 fraction (mantissa) bits (IEEE-754).',
    languages: 'Rust: f64 (8B) • Java: double (8B) • Python: float (is actually 64-bit!)',
    contestTip: 'Avoid 4-Byte `f32`/`float` (loses precision at ~7 digits!). Always compare floats with `(a - b).abs() < 1e-9`.',
  },
  {
    id: 'pyint',
    name: 'Python int (Arbitrary Size)',
    bytes: 28,
    bits: 224,
    range: 'Unlimited! (10¹⁰⁰⁰+ works until RAM fills)',
    safeRule: 'Zero integer overflow ever, but 7× more RAM per int',
    bitLayout: 'Object header + reference count + expandable array of 30-bit digit chunks (starts at 28 Bytes).',
    languages: 'Python 3: int (auto-big-integer) • Rust: i128 (16B) • Java: BigInteger',
    contestTip: 'In Python you never worry about overflow, and Rust even has built-in 128-bit `i128` (±1.7×10³⁸) with zero extra libraries!',
  },
];

const OVERFLOW_PRESETS = [
  {
    id: 'mul',
    label: '100,000 × 100,000 (10⁵ × 10⁵)',
    code32: 'let (a, b): (i32, i32) = (100_000, 100_000);\nlet ans = (a * b) as i64; // ❌ Multiplied in 32-bit i32 FIRST!',
    code64: 'let (a, b): (i32, i32) = (100_000, 100_000);\nlet ans = (a as i64) * (b as i64); // ✅ Cast to i64 BEFORE *',
    trueResult: '10,000,000,000 (10 Billion)',
    int32Result: '1,410,065,408 (Release wrap / Debug PANIC in Rust!)',
    overflows: true,
  },
  {
    id: 'add',
    label: '2,000,000,000 + 2,000,000,000',
    code32: 'let (a, b): (i32, i32) = (2_000_000_000, 2_000_000_000);\nlet sum = a + b; // ❌ Exceeds +2,147,483,647!',
    code64: 'let (a, b): (i64, i64) = (2_000_000_000, 2_000_000_000);\nlet sum = a + b; // ✅ Fits comfortably in 64-bit i64!',
    trueResult: '4,000,000,000 (4 Billion)',
    int32Result: '-294,967,296 (Wrapped negative in Java/Release, Panics in Debug Rust!)',
    overflows: true,
  },
  {
    id: 'unsigned',
    label: 'Empty Vec: v.len() - 1',
    code32: 'let v: Vec<i32> = vec![]; // v.len() is unsigned 0usize\nlet idx = v.len() - 1;    // ❌ Unsigned underflow!',
    code64: 'let v: Vec<i32> = vec![];\nlet idx = v.len() as isize - 1; // ✅ Safely equals -1 (or use checked_sub)',
    trueResult: '-1',
    int32Result: 'PANIC (Debug Rust) / +18.4 × 10¹⁸ (Release usize wrap!)',
    overflows: true,
  },
  {
    id: 'safe',
    label: 'Safe: 40,000 × 30,000',
    code32: 'let (a, b): (i32, i32) = (40_000, 30_000);\nlet ans = a * b; // ✅ 1.2 × 10⁹ ≤ 2.14 × 10⁹',
    code64: 'let ans = (a as i64) * (b as i64); // ✅ Also 1,200,000,000',
    trueResult: '1,200,000,000 (1.2 Billion)',
    int32Result: '1,200,000,000 (Fits safely inside 32-bit i32/int!)',
    overflows: false,
  },
];

function DataTypesSizesSimulator() {
  const [selectedTypeId, setSelectedTypeId] = useState('int32');
  const [presetId, setPresetId] = useState('mul');
  const [use64BitFix, setUse64BitFix] = useState(false);
  const [elemBytes, setElemBytes] = useState(4);
  const [elemCount, setElemCount] = useState(1000000);

  const spec =
    DATA_TYPE_SPECS.find((d) => d.id === selectedTypeId) || DATA_TYPE_SPECS[3];
  const preset =
    OVERFLOW_PRESETS.find((p) => p.id === presetId) || OVERFLOW_PRESETS[0];

  const totalBytes = elemBytes * elemCount;
  const totalMB = totalBytes / (1024 * 1024);
  const fits256MB = totalMB <= 256;

  return (
    <div className="space-y-8">
      {/* Part 1: Interactive Data Type & Byte-Size X-Ray */}
      <div className="space-y-4">
        <div className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
          1. Click Any Data Type to Inspect Its Exact Byte Size, Bit Width & Contest Range
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {DATA_TYPE_SPECS.map((dt) => {
            const active = dt.id === selectedTypeId;
            return (
              <button
                key={dt.id}
                onClick={() => setSelectedTypeId(dt.id)}
                className={`p-3 rounded-2xl text-left transition flex flex-col justify-between gap-1 ${
                  active ? 'ux-btn-primary shadow-md' : 'ux-inset-interactive'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-mono font-extrabold">{dt.name}</span>
                </div>
                <span className="text-[11px] font-mono opacity-85">
                  {dt.bytes} {dt.bytes === 1 ? 'Byte' : 'Bytes'} ({dt.bits} bits)
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-5 rounded-2xl ux-inset space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-base sm:text-lg font-extrabold ux-text-main font-mono">
                {spec.name} — {spec.bytes} {spec.bytes === 1 ? 'Byte' : 'Bytes'} ({spec.bits} Bits)
              </div>
              <div className="text-xs ux-text-muted mt-0.5">{spec.languages}</div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-extrabold ux-badge-primary">
              {spec.safeRule}
            </span>
          </div>

          {/* Visual RAM Byte Boxes */}
          <div className="space-y-1.5">
            <div className="text-xs font-bold ux-text-body">
              Visual Footprint in RAM (Each Box = 1 Byte = 8 Binary Switches):
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {Array.from({ length: Math.min(spec.bytes, 8) }).map((_, idx) => (
                <div
                  key={idx}
                  className="px-3 py-2 rounded-xl ux-cell-active font-mono text-xs font-extrabold flex flex-col items-center"
                >
                  <span>Byte #{idx + 1}</span>
                  <span className="text-[10px] opacity-80">8 bits</span>
                </div>
              ))}
              {spec.bytes > 8 && (
                <span className="px-3 py-2 rounded-xl ux-callout-warn font-mono text-xs font-extrabold">
                  + {spec.bytes - 8} more Bytes (Dynamic Object Header & Digits!)
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl ux-card">
              <div className="text-[11px] font-extrabold uppercase ux-text-muted">Exact Range</div>
              <div className="text-xs sm:text-sm font-mono font-extrabold ux-text-main mt-1">
                {spec.range}
              </div>
            </div>
            <div className="p-3.5 rounded-xl ux-card">
              <div className="text-[11px] font-extrabold uppercase ux-text-muted">How Bits Are Used</div>
              <div className="text-xs ux-text-body mt-1 leading-relaxed"><InlineText text={spec.bitLayout} /></div>
            </div>
            <div className="p-3.5 rounded-xl ux-callout-positive">
              <div className="text-[11px] font-extrabold uppercase">Pro Contest Tip</div>
              <div className="text-xs mt-1 leading-relaxed"><InlineText text={spec.contestTip} /></div>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Live Integer Overflow Simulator */}
      <div
        className="pt-6 border-t space-y-4"
        style={{ borderColor: 'var(--border-card)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
            2. Live Integer Overflow Simulator: Watch Why 32-Bit <code className="ux-inline-code">i32</code>/<code className="ux-inline-code">int</code> Breaks &amp; How <code className="ux-inline-code">i64</code>/<code className="ux-inline-code">long long</code> Saves It
          </div>
          <button
            onClick={() => setUse64BitFix((v) => !v)}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              use64BitFix ? 'ux-callout-positive' : 'ux-callout-danger'
            }`}
          >
            {use64BitFix ? (
              <InlineText text="✅ Using 64-Bit Fix (`as i64` / `long long`) — Click to Test 32-Bit `i32`" />
            ) : (
              <InlineText text="⚠️ Testing Raw 32-Bit / `usize` — Click to Apply 64-Bit Fix!" />
            )}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {OVERFLOW_PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => setPresetId(p.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition ${
                presetId === p.id ? 'ux-btn-primary shadow-sm' : 'ux-inset-interactive'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <pre className="p-4 rounded-2xl ux-code-block text-xs sm:text-sm font-mono overflow-x-auto">
          {use64BitFix ? preset.code64 : preset.code32}
        </pre>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl ux-inset">
            <div className="text-xs font-bold uppercase ux-text-muted">
              True Mathematical Answer
            </div>
            <div className="text-base sm:text-lg font-mono font-extrabold ux-text-main mt-1">
              {preset.trueResult}
            </div>
          </div>
          <div
            className={`p-4 rounded-2xl ${
              !use64BitFix && preset.overflows ? 'ux-callout-danger' : 'ux-callout-positive'
            }`}
          >
            <div className="text-xs font-bold uppercase">
              What Your Program Actually Computes
            </div>
            <div className="text-base sm:text-lg font-mono font-extrabold mt-1">
              {use64BitFix ? `${preset.trueResult} ✅ Exact!` : preset.int32Result}
            </div>
          </div>
        </div>
      </div>

      {/* Part 3: Array RAM Calculator vs 256 MB Judge Limit */}
      <div
        className="pt-6 border-t space-y-4"
        style={{ borderColor: 'var(--border-card)' }}
      >
        <div className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
          3. Contest Array RAM Calculator (Will Your Array Pass the 256 MB Memory Limit?)
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl ux-inset space-y-2.5">
            <div className="text-xs font-bold ux-text-main">Pick Element Type:</div>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'bool / u8 (1B)', bytes: 1 },
                { label: 'i32 / int (4B)', bytes: 4 },
                { label: 'i64 / long / f64 (8B)', bytes: 8 },
                { label: 'Tree/List Node (24B)', bytes: 24 },
              ].map((opt) => (
                <button
                  key={opt.bytes}
                  onClick={() => setElemBytes(opt.bytes)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition ${
                    elemBytes === opt.bytes ? 'ux-btn-primary' : 'ux-card'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl ux-inset space-y-2.5">
            <div className="text-xs font-bold ux-text-main">Pick Array / Grid Size:</div>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'N = 10⁵', count: 100000 },
                { label: 'N = 10⁶', count: 1000000 },
                { label: '2D 1,000 × 1,000', count: 1000000 },
                { label: 'N = 2 × 10⁷', count: 20000000 },
                { label: '2D 10,000 × 10,000', count: 100000000 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => setElemCount(opt.count)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition ${
                    elemCount === opt.count ? 'ux-btn-primary' : 'ux-card'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 ${
            fits256MB ? 'ux-callout-positive' : 'ux-callout-danger'
          }`}
        >
          <div className="text-xs sm:text-sm font-mono font-bold">
            {elemCount.toLocaleString()} elements × {elemBytes} Bytes ={' '}
            <strong>{totalMB.toFixed(2)} MB of RAM</strong>
          </div>
          <span className="px-3 py-1 rounded-full ux-card text-xs font-extrabold font-mono">
            {fits256MB
              ? '✅ SAFE (Under 256 MB Contest Limit)'
              : '❌ MLE! Exceeds 256 MB Contest Limit!'}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SIMULATOR 3: COMPILER (RUST) VS INTERPRETER (PYTHON)
   ============================================================================ */
function CompilerInterpreterSimulator({ selectedLang = 'rust' }) {
  const [hasBugOnLine4, setHasBugOnLine4] = useState(true);
  const [mode, setMode] = useState(null);

  const codeLines =
    selectedLang === 'rust'
      ? [
          '1: println!("Step 1: Reading array [10, 20, 30]...");',
          '2: let total: i32 = 10 + 20 + 30;',
          '3: println!("Step 2: Current total is {}", total);',
          hasBugOnLine4
            ? '4: let broken = total + "hello"; // <-- TYPE ERROR ON LINE 4!'
            : '4: let final_ans = total * 2;    // <-- Clean valid Rust!',
          '5: println!("Step 3: Final Result = {}", final_ans);',
        ]
      : selectedLang === 'java'
      ? [
          '1: System.out.println("Step 1: Reading array [10, 20, 30]...");',
          '2: int total = 10 + 20 + 30;',
          '3: System.out.println("Step 2: Current total is " + total);',
          hasBugOnLine4
            ? '4: int broken = "hello";         // <-- TYPE ERROR ON LINE 4!'
            : '4: int finalAns = total * 2;     // <-- Clean valid Java!',
          '5: System.out.println("Step 3: Final Result = " + finalAns);',
        ]
      : [
          '1: print("Step 1: Reading array [10, 20, 30]...")',
          '2: total = 10 + 20 + 30',
          '3: print("Step 2: Current total is", total)',
          hasBugOnLine4
            ? '4: broken = total + "hello"      # <-- TYPE ERROR ON LINE 4!'
            : '4: final_ans = total * 2         # <-- Clean valid Python!',
          '5: print("Step 3: Final Result =", final_ans)',
        ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm ux-text-body">
          Toggle the bug on Line 4 and compare how a <strong>Compiler (Rust / Java)</strong> vs. an{' '}
          <strong>Interpreter (Python)</strong> handles your program!
        </p>

        <button
          onClick={() => setHasBugOnLine4((b) => !b)}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
            hasBugOnLine4 ? 'ux-callout-danger' : 'ux-callout-positive'
          }`}
        >
          {hasBugOnLine4
            ? '🐞 Bug on Line 4 is ACTIVE (Click to Fix)'
            : '✅ Line 4 is FIXED (Click to Inject Bug)'}
        </button>
      </div>

      <pre className="p-4 rounded-2xl ux-code-block text-xs sm:text-sm font-mono space-y-1 overflow-x-auto">
        {codeLines.map((line, i) => (
          <div
            key={i}
            className={`px-2 py-0.5 rounded ${
              i === 3 && hasBugOnLine4 ? 'bg-red-500/30 text-red-200 font-bold' : ''
            }`}
          >
            {line}
          </div>
        ))}
      </pre>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setMode('compiler')}
          className="px-5 py-2.5 rounded-xl ux-btn-primary text-xs font-extrabold shadow-sm"
        >
          🦀 Run with Compiler (Rust `rustc` / Go)
        </button>
        <button
          onClick={() => setMode('interpreter')}
          className="px-5 py-2.5 rounded-xl ux-badge-secondary text-xs font-extrabold shadow-sm"
        >
          🐍 Run with Interpreter (Python / JS)
        </button>
      </div>

      {mode === 'compiler' && (
        <div
          className={`p-5 rounded-2xl space-y-2 ${
            hasBugOnLine4 ? 'ux-callout-danger' : 'ux-callout-positive'
          }`}
        >
          <div className="text-sm font-extrabold">
            {hasBugOnLine4
              ? '❌ Compiler Stopped at Compile-Time (0 Lines Executed!)'
              : '🚀 Compiled to Machine Binary (.exe) & Executed in 0.4ms!'}
          </div>
          <p className="text-xs sm:text-sm leading-relaxed">
            {hasBugOnLine4
              ? 'Because a Compiler scans and translates the ENTIRE file before running anything, it caught the Type Error on Line 4 immediately! Not even Line 1 was executed.'
              : 'The Compiler translated all 5 lines into optimized CPU machine code ahead of time, then ran the entire program at native hardware speed!'}
          </p>
        </div>
      )}

      {mode === 'interpreter' && (
        <div
          className={`p-5 rounded-2xl space-y-2 ${
            hasBugOnLine4 ? 'ux-callout-warn' : 'ux-callout-positive'
          }`}
        >
          <div className="text-sm font-extrabold">
            {hasBugOnLine4
              ? '⚠️ Interpreter Ran Lines 1, 2, and 3... Then Crashed at Line 4!'
              : '✅ Interpreter Translated & Executed Line-by-Line in 8.2ms!'}
          </div>
          <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">
            {hasBugOnLine4
              ? 'Output printed before crash:\n> Step 1: Reading array [10, 20, 30]...\n> Step 2: Current total is 60\n> TypeError on Line 4! Because an Interpreter executes line-by-line on the fly, it had no idea Line 4 was broken until it actually reached Line 4!'
              : 'The Interpreter translated and ran each line one after another without needing a separate build step.'}
          </p>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   SIMULATOR 4: OS PROCESS SCHEDULER
   ============================================================================ */
function OsSchedulerSimulator() {
  const [processes, setProcesses] = useState([
    { id: 'P1', name: 'Your Contest Code (a.out)', state: 'RUNNING', progress: 40 },
    { id: 'P2', name: 'Web Browser (Chrome)', state: 'READY', progress: 65 },
    { id: 'P3', name: 'Music Player (Spotify)', state: 'READY', progress: 80 },
  ]);
  const [log, setLog] = useState(
    'CPU Core #1 is currently executing P1 (Your Contest Code). Click "Context Switch" to see how the OS shares the CPU!'
  );

  const handleTimeSlice = () => {
    setProcesses((prev) => {
      const runningIdx = prev.findIndex((p) => p.state === 'RUNNING');
      const nextIdx = (runningIdx + 1) % prev.length;
      const updated = prev.map((p, idx) => {
        if (idx === runningIdx) {
          return { ...p, state: 'READY', progress: Math.min(100, p.progress + 20) };
        }
        if (idx === nextIdx) {
          return { ...p, state: 'RUNNING' };
        }
        return p;
      });
      setLog(
        `OS Timer Interrupt! Saved CPU registers for ${prev[runningIdx].id} (+20% work done) and switched CPU Core to ${prev[nextIdx].id} (${prev[nextIdx].name}) in 0.002ms!`
      );
      return updated;
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm ux-text-body">
          Watch how the Operating System time-slices a CPU core across multiple processes so every app feels like it owns the computer.
        </p>
        <button
          onClick={handleTimeSlice}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl ux-btn-primary text-xs font-extrabold shadow-sm"
        >
          <Zap className="w-4 h-4" /> Step 2ms OS Time-Slice (Context Switch)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {processes.map((proc) => (
          <div
            key={proc.id}
            className={`p-5 rounded-2xl transition space-y-3 ${
              proc.state === 'RUNNING' ? 'ux-callout-positive ring-2' : 'ux-inset'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-extrabold">{proc.id}</span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold ${
                  proc.state === 'RUNNING' ? 'ux-btn-primary' : 'ux-card'
                }`}
              >
                {proc.state === 'RUNNING' ? '⚡ RUNNING ON CPU' : '⏳ READY QUEUE'}
              </span>
            </div>
            <div className="text-sm font-extrabold">{proc.name}</div>
            <div className="w-full h-2.5 rounded-full ux-card overflow-hidden">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${proc.progress}%`,
                  backgroundColor: 'var(--accent-primary)',
                }}
              />
            </div>
            <div className="text-[11px] font-mono">Task Progress: {proc.progress}%</div>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-2xl ux-callout-info text-xs sm:text-sm font-mono">
        <strong>OS Kernel Log:</strong> {log}
      </div>
    </div>
  );
}

/* ============================================================================
   SIMULATOR 5: RAM MEMORY ALLOCATOR (STACK VS HEAP)
   ============================================================================ */
function MemoryAllocatorSimulator({ selectedLang = 'rust' }) {
  const getInitialStack = (l) => [
    {
      id: 1,
      fn: l === 'java' ? 'main(String[] args)' : l === 'python' ? 'main()' : 'fn main()',
      vars:
        l === 'java'
          ? 'int n = 5; int[] arr = 0x7F01;'
          : l === 'python'
          ? 'n = 5; arr -> 0x7F01'
          : 'let n: i32 = 5; let v: Vec<i32> -> 0x7F01;',
    },
  ];
  const getInitialHeap = (l) => [
    {
      id: '0x7F01',
      label:
        l === 'java'
          ? 'new int[]{2, 5, 8, 11, 14} (JVM Heap)'
          : l === 'python'
          ? 'list [2, 5, 8, 11, 14] (PyObject Heap)'
          : 'Vec<i32> [2, 5, 8, 11, 14] (Rust Heap)',
      size: '20 Bytes',
    },
  ];

  const [stackFrames, setStackFrames] = useState(() => getInitialStack(selectedLang));
  const [heapBlocks, setHeapBlocks] = useState(() => getInitialHeap(selectedLang));

  useEffect(() => {
    setStackFrames(getInitialStack(selectedLang));
    setHeapBlocks(getInitialHeap(selectedLang));
  }, [selectedLang]);

  const pushStack = () => {
    if (stackFrames.length >= 5) return;
    const depth = stackFrames.length;
    setStackFrames((prev) => [
      ...prev,
      {
        id: depth + 1,
        fn: `dfs(node = ${depth})`,
        vars:
          selectedLang === 'java'
            ? `boolean visited = true; // Return addr: Frame #${depth}`
            : selectedLang === 'python'
            ? `visited = True  # Return addr: Frame #${depth}`
            : `let visited: bool = true; // Return addr: Frame #${depth}`,
      },
    ]);
  };

  const popStack = () => {
    if (stackFrames.length <= 1) return;
    setStackFrames((prev) => prev.slice(0, -1));
  };

  const allocHeap = () => {
    if (heapBlocks.length >= 4) return;
    const addr = `0x7F0${heapBlocks.length + 1}`;
    const label =
      selectedLang === 'java'
        ? 'new int[100000] (JVM Heap Array)'
        : selectedLang === 'python'
        ? '[0] * 100_000 (Python Heap List)'
        : 'Vec::with_capacity(100_000) (Rust Heap)';
    setHeapBlocks((prev) => [...prev, { id: addr, label, size: '400 KB' }]);
  };

  const clearHeap = () => {
    setHeapBlocks(getInitialHeap(selectedLang));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          onClick={pushStack}
          disabled={stackFrames.length >= 5}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl ux-btn-primary text-xs font-extrabold disabled:opacity-40"
        >
          <Plus className="w-3.5 h-3.5" /> Call Recursive Function (Push Stack)
        </button>
        <button
          onClick={popStack}
          disabled={stackFrames.length <= 1}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl ux-inset-interactive text-xs font-extrabold disabled:opacity-40"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Return from Function (Pop Stack)
        </button>
        <button
          onClick={allocHeap}
          disabled={heapBlocks.length >= 4}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl ux-badge-secondary text-xs font-extrabold disabled:opacity-40"
        >
          <Plus className="w-3.5 h-3.5" /> Allocate Large Array on Heap
        </button>
        <button
          onClick={clearHeap}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl ux-inset-interactive text-xs font-bold"
        >
          <Trash2 className="w-3.5 h-3.5" /> Free Heap
        </button>
      </div>

      {stackFrames.length >= 5 && (
        <div className="p-4 rounded-2xl ux-callout-danger flex items-center gap-2.5 text-xs sm:text-sm font-bold">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>
            STACK OVERFLOW WARNING! You reached the maximum Call Stack depth without returning (missing base case!). Click "Return from Function" to unwind the stack.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Call Stack Column */}
        <div className="p-5 rounded-2xl ux-inset space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider ux-text-main">
              📚 The Call Stack (LIFO — Automatic & Fast)
            </span>
            <span className="text-xs font-mono ux-text-muted">
              {stackFrames.length} / 5 Frames
            </span>
          </div>
          <div className="flex flex-col-reverse gap-2.5">
            {stackFrames.map((frame, i) => (
              <motion.div
                key={frame.id}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-3.5 rounded-xl font-mono text-xs ${
                  i === stackFrames.length - 1 ? 'ux-callout-warn font-bold' : 'ux-card'
                }`}
              >
                <div className="flex justify-between">
                  <span>
                    Frame #{frame.id}: {frame.fn}
                  </span>
                  {i === stackFrames.length - 1 && <span>← Stack Top</span>}
                </div>
                <div className="ux-text-muted mt-1">{frame.vars}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Heap Column */}
        <div className="p-5 rounded-2xl ux-inset space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider ux-text-main">
              🏢 The Heap (Dynamic Storage Warehouse)
            </span>
            <span className="text-xs font-mono ux-text-muted">Accessed via 8B Pointers</span>
          </div>
          <div className="space-y-2.5">
            {heapBlocks.map((blk) => (
              <motion.div
                key={blk.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3.5 rounded-xl ux-callout-positive font-mono text-xs flex items-center justify-between gap-2"
              >
                <div>
                  <div className="font-extrabold">Address {blk.id}</div>
                  <div className="mt-0.5">{blk.label}</div>
                </div>
                <span className="px-2.5 py-1 rounded-lg ux-card font-bold shrink-0">
                  {blk.size}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SIMULATOR 6: CORE LINEAR & HASH DATA STRUCTURES PLAYGROUND
   ============================================================================ */
function LinearStructuresSimulator({ selectedLang = 'rust' }) {
  const [dsMode, setDsMode] = useState('array'); // 'array' | 'linked' | 'stack' | 'queue' | 'hashmap'
  const [items, setItems] = useState([18, 42, 75, 90]);
  const [highlightIdx, setHighlightIdx] = useState(2);
  const [actionLog, setActionLog] = useState({
    cost: 'O(1) Instant ⚡',
    positive: true,
    msg: 'Contiguous Array: Address of arr[2] = BaseAddr(0x100) + 2 × 4 Bytes = 0x108. Direct jump in 1 CPU step!',
  });

  const [hashPairs, setHashPairs] = useState([
    { key: 'cat', val: 3, bucket: 2 },
    { key: 'dog', val: 9, bucket: 4 },
    { key: 'owl', val: 5, bucket: 1 },
    { key: 'fox', val: 7, bucket: 2 }, // collision in bucket 2!
  ]);

  const switchMode = (m) => {
    setDsMode(m);
    setHighlightIdx(null);
    if (m === 'array') {
      setActionLog({
        cost: '4 Bytes / int • Contiguous RAM',
        positive: true,
        msg: 'Dynamic Array (`Vec` / `ArrayList` / `list`): Instant O(1) index jump & O(1) push, but inserting at index 0 shifts everything in O(N)!',
      });
    } else if (m === 'linked') {
      setActionLog({
        cost: '16 Bytes / node (4B val + 8B next ptr + pad)',
        positive: true,
        msg: 'Linked List: Scattered nodes connected by pointers. Inserting at Head is O(1), but finding the 3rd element walks node-by-node in O(N)!',
      });
    } else if (m === 'stack') {
      setActionLog({
        cost: 'LIFO • O(1) Push & Pop Top',
        positive: true,
        msg: 'Stack (Last-In, First-Out): Only the TOP element is touched. Powers Undo history, balanced parentheses, DFS, and Monotonic Stack!',
      });
    } else if (m === 'queue') {
      setActionLog({
        cost: 'FIFO • O(1) Enqueue Back & Dequeue Front',
        positive: true,
        msg: 'Queue (First-In, First-Out): Join at the Back, leave from the Front in O(1)! Powers Tree Level-Order & Graph Shortest-Hop BFS!',
      });
    } else {
      setActionLog({
        cost: 'O(1) Avg Lookup via Hash Function',
        positive: true,
        msg: 'Hash Map (`HashMap` / `dict`): Computes `bucket = hash(key) % 5` to jump straight to the bucket in O(1) average time!',
      });
    }
  };

  const handlePushBack = () => {
    if (items.length >= 7) return;
    const nextVal = Math.floor(Math.random() * 80) + 11;
    setItems((prev) => [...prev, nextVal]);
    setHighlightIdx(items.length);
    setActionLog({
      cost: 'O(1) Instant ⚡',
      positive: true,
      msg:
        dsMode === 'stack'
          ? `stack.push(${nextVal}): Placed ${nextVal} right on TOP of the stack in O(1)!`
          : dsMode === 'queue'
          ? `queue.push(${nextVal}): Person ${nextVal} joined the BACK of the line in O(1)!`
          : `Appended ${nextVal} at the tail end in O(1) time!`,
    });
  };

  const handleInsertFront = () => {
    if (items.length >= 7) return;
    const nextVal = Math.floor(Math.random() * 80) + 11;
    setItems((prev) => [nextVal, ...prev]);
    setHighlightIdx(0);
    if (dsMode === 'array') {
      setActionLog({
        cost: `O(N) Slow Shift (${items.length} moves) ⚠️`,
        positive: false,
        msg: `arr.insert(0, ${nextVal}): Had to shift ALL ${items.length} existing numbers one box to the right to open slot 0! Avoid front-insert on large arrays.`,
      });
    } else {
      setActionLog({
        cost: 'O(1) Pointer Rewire ⚡',
        positive: true,
        msg: `Created new Head node (${nextVal}) and pointed its next arrow to old Head—zero shifting needed!`,
      });
    }
  };

  const handleRemove = () => {
    if (items.length <= 1) return;
    if (dsMode === 'queue') {
      const removed = items[0];
      setItems((prev) => prev.slice(1));
      setHighlightIdx(0);
      setActionLog({
        cost: 'O(1) Dequeue Front ⚡',
        positive: true,
        msg: `queue.pop(): Served oldest element (${removed}) from the FRONT in O(1) using a circular buffer/deque pointer!`,
      });
    } else {
      const removed = items[items.length - 1];
      setItems((prev) => prev.slice(0, -1));
      setHighlightIdx(items.length - 2);
      setActionLog({
        cost: 'O(1) Pop ⚡',
        positive: true,
        msg: `Removed ${removed} from the end/top in O(1) time!`,
      });
    }
  };

  const handleAccessIndex2 = () => {
    const idx = Math.min(2, items.length - 1);
    setHighlightIdx(idx);
    if (dsMode === 'array') {
      setActionLog({
        cost: 'O(1) Direct Math Jump ⚡',
        positive: true,
        msg: `arr[${idx}] = ${items[idx]}: Computed exact RAM address (0x100 + ${idx * 4}) and read it immediately!`,
      });
    } else if (dsMode === 'linked') {
      setActionLog({
        cost: `O(N) Pointer Walk (${idx + 1} hops) ⚠️`,
        positive: false,
        msg: `Linked List has NO random index math! Had to start at Head and chase ${idx} next-pointers to reach ${items[idx]}.`,
      });
    }
  };

  const addRandomHashKey = () => {
    const pool = ['bee', 'ant', 'elk', 'ape', 'koi', 'jay'];
    const unused = pool.find((k) => !hashPairs.some((p) => p.key === k));
    if (!unused) return;
    const bucket =
      (unused.charCodeAt(0) + unused.charCodeAt(1) + unused.charCodeAt(2)) % 5;
    const val = Math.floor(Math.random() * 50) + 10;
    setHashPairs((prev) => [...prev, { key: unused, val, bucket }]);
    setActionLog({
      cost: 'O(1) Average Hash Insert ⚡',
      positive: true,
      msg: `Computed hash("${unused}") % 5 = Bucket #${bucket}, and stored ("${unused}" → ${val}) directly in Bucket #${bucket}!`,
    });
  };

  return (
    <div className="space-y-5">
      {/* Container Selector */}
      <div className="flex flex-wrap gap-2">
        {[
          {
            id: 'array',
            label:
              selectedLang === 'java'
                ? 'Dynamic Array (ArrayList)'
                : selectedLang === 'python'
                ? 'Dynamic Array (list)'
                : 'Dynamic Array (Vec<T>)',
          },
          { id: 'linked', label: 'Linked List' },
          {
            id: 'stack',
            label:
              selectedLang === 'java'
                ? 'Stack (ArrayDeque)'
                : selectedLang === 'python'
                ? 'Stack (list)'
                : 'Stack (Vec)',
          },
          {
            id: 'queue',
            label:
              selectedLang === 'java'
                ? 'Queue (ArrayDeque)'
                : selectedLang === 'python'
                ? 'Queue (deque)'
                : 'Queue (VecDeque)',
          },
          {
            id: 'hashmap',
            label:
              selectedLang === 'python' ? 'Hash Map (dict)' : 'Hash Map (HashMap)',
          },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => switchMode(tab.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
              dsMode === tab.id ? 'ux-btn-primary shadow-sm' : 'ux-inset-interactive'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      {dsMode !== 'hashmap' ? (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handlePushBack}
            disabled={items.length >= 7}
            className="px-3.5 py-2 rounded-xl ux-btn-primary text-xs font-extrabold disabled:opacity-40"
          >
            {dsMode === 'stack'
              ? '+ Push onto Top'
              : dsMode === 'queue'
              ? '+ Enqueue at Back'
              : '+ Push / Append at End'}
          </button>

          {(dsMode === 'array' || dsMode === 'linked') && (
            <button
              onClick={handleInsertFront}
              disabled={items.length >= 7}
              className="px-3.5 py-2 rounded-xl ux-badge-secondary text-xs font-extrabold disabled:opacity-40"
            >
              + Insert at Front (Index 0)
            </button>
          )}

          <button
            onClick={handleRemove}
            disabled={items.length <= 1}
            className="px-3.5 py-2 rounded-xl ux-inset-interactive text-xs font-extrabold disabled:opacity-40"
          >
            {dsMode === 'stack'
              ? '− Pop from Top'
              : dsMode === 'queue'
              ? '− Dequeue from Front'
              : '− Pop Last'}
          </button>

          {(dsMode === 'array' || dsMode === 'linked') && (
            <button
              onClick={handleAccessIndex2}
              className="px-3.5 py-2 rounded-xl ux-inset-interactive text-xs font-extrabold"
            >
              🔍 Read Element #2
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={addRandomHashKey}
            className="px-4 py-2 rounded-xl ux-btn-primary text-xs font-extrabold"
          >
            + Hash & Insert New Key-Value Pair
          </button>
          <button
            onClick={() =>
              setHashPairs([
                { key: 'cat', val: 3, bucket: 2 },
                { key: 'dog', val: 9, bucket: 4 },
                { key: 'owl', val: 5, bucket: 1 },
                { key: 'fox', val: 7, bucket: 2 },
              ])
            }
            className="px-3.5 py-2 rounded-xl ux-inset-interactive text-xs font-bold"
          >
            Reset Buckets
          </button>
        </div>
      )}

      {/* Visual Memory Canvas */}
      {dsMode !== 'hashmap' ? (
        <div className="p-5 rounded-2xl ux-inset overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {dsMode === 'queue' && (
              <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-lg ux-callout-positive">
                FRONT (Out) →
              </span>
            )}
            {items.map((val, i) => {
              const isHighlighted = highlightIdx === i;
              const memAddr =
                dsMode === 'linked'
                  ? `0x9${(i * 3 + 1).toString(16).toUpperCase()}0`
                  : `0x${(0x100 + i * 4).toString(16).toUpperCase()}`;

              return (
                <React.Fragment key={`${i}-${val}`}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`p-3.5 rounded-2xl border-2 min-w-[84px] flex flex-col items-center gap-1 transition ${
                      isHighlighted ? 'ux-cell-active shadow-md scale-105' : 'ux-cell-default'
                    }`}
                  >
                    <span className="text-[10px] font-mono ux-text-muted">
                      {dsMode === 'linked' ? `Node @${memAddr}` : `[${i}] @${memAddr}`}
                    </span>
                    <span className="text-xl font-mono font-extrabold">{val}</span>
                    {dsMode === 'linked' && (
                      <span className="text-[10px] font-mono ux-badge-primary px-1.5 py-0.5 rounded">
                        next•
                      </span>
                    )}
                    {dsMode === 'stack' && i === items.length - 1 && (
                      <span className="text-[10px] font-mono font-extrabold">▲ TOP</span>
                    )}
                  </motion.div>
                  {dsMode === 'linked' && i < items.length - 1 && (
                    <span className="font-mono font-extrabold text-base ux-text-muted">→</span>
                  )}
                </React.Fragment>
              );
            })}
            {dsMode === 'linked' && (
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg ux-card ux-text-muted">
                → NULL
              </span>
            )}
            {dsMode === 'queue' && (
              <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-lg ux-badge-primary">
                ← BACK (In)
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3">
          {[0, 1, 2, 3, 4].map((bIdx) => {
            const bucketItems = hashPairs.filter((p) => p.bucket === bIdx);
            return (
              <div key={bIdx} className="p-3.5 rounded-2xl ux-inset space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-extrabold ux-text-main">
                    Bucket [{bIdx}]
                  </span>
                  {bucketItems.length > 1 && (
                    <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded ux-callout-warn">
                      Chain ({bucketItems.length})
                    </span>
                  )}
                </div>
                {bucketItems.length === 0 ? (
                  <div className="text-xs font-mono ux-text-muted py-2">Empty</div>
                ) : (
                  <div className="space-y-1.5">
                    {bucketItems.map((entry) => (
                      <div
                        key={entry.key}
                        className="p-2 rounded-xl ux-callout-positive font-mono text-xs font-bold flex justify-between"
                      >
                        <span>"{entry.key}"</span>
                        <span>→ {entry.val}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Operation Complexity Feedback */}
      <div
        className={`p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 ${
          actionLog.positive ? 'ux-callout-positive' : 'ux-callout-warn'
        }`}
      >
        <span className="text-xs sm:text-sm font-medium"><InlineText text={actionLog.msg} /></span>
        <span className="px-3 py-1 rounded-full ux-card text-xs font-mono font-extrabold shrink-0">
          {actionLog.cost}
        </span>
      </div>
    </div>
  );
}

/* ============================================================================
   SIMULATOR 7: ADVANCED STRUCTURES I — INTERACTIVE TREES, BST & MAX-HEAP LAB
   ============================================================================ */
const BST_NODES = [
  { idx: 0, val: 50, x: 300, y: 42, left: 1, right: 2, parent: null, depth: 0, height: 2 },
  { idx: 1, val: 30, x: 165, y: 128, left: 3, right: 4, parent: 0, depth: 1, height: 1 },
  { idx: 2, val: 70, x: 435, y: 128, left: 5, right: 6, parent: 0, depth: 1, height: 1 },
  { idx: 3, val: 20, x: 95, y: 215, left: null, right: null, parent: 1, depth: 2, height: 0 },
  { idx: 4, val: 40, x: 235, y: 215, left: null, right: null, parent: 1, depth: 2, height: 0 },
  { idx: 5, val: 60, x: 365, y: 215, left: null, right: null, parent: 2, depth: 2, height: 0 },
  { idx: 6, val: 80, x: 505, y: 215, left: null, right: null, parent: 2, depth: 2, height: 0 },
];

const HEAP_VALUES = [95, 75, 82, 40, 60, 50, 30];

const TRAVERSAL_ORDERS = {
  inorder: {
    name: 'Inorder (Left → Node → Right)',
    seq: [3, 1, 4, 0, 5, 2, 6],
    why: 'Magic BST Property: Inorder traversal on a Binary Search Tree ALWAYS visits values in 100% sorted ascending order (20, 30, 40, 50, 60, 70, 80)!',
  },
  preorder: {
    name: 'Preorder (Node → Left → Right)',
    seq: [0, 1, 3, 4, 2, 5, 6],
    why: 'Visits each Parent BEFORE its children—used to clone/serialize a tree or print folder hierarchies top-down!',
  },
  postorder: {
    name: 'Postorder (Left → Right → Node)',
    seq: [3, 4, 1, 5, 6, 2, 0],
    why: 'Visits children BEFORE their Parent—essential for Tree DP (computing subtree sums, heights, or diameter from Leaves up to the Root)!',
  },
  levelorder: {
    name: 'Level-Order / BFS (Depth 0 → 1 → 2)',
    seq: [0, 1, 2, 3, 4, 5, 6],
    why: 'Uses a FIFO Queue to sweep level-by-level from top to bottom—finds shortest distance from the Root!',
  },
};

function TreesFoundationSimulator({ selectedLang = 'rust' }) {
  const [treeMode, setTreeMode] = useState('bst'); // 'bst' | 'heap'
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [travKey, setTravKey] = useState('inorder');
  const [travStep, setTravStep] = useState(7); // how many visited so far

  const nodes = BST_NODES.map((n, i) => ({
    ...n,
    displayVal: treeMode === 'bst' ? n.val : HEAP_VALUES[i],
  }));

  const selNode = nodes[selectedIdx];
  const isRoot = selNode.parent === null;
  const isLeaf = selNode.left === null && selNode.right === null;

  const getSubtreeIndices = (idx) => {
    if (idx === null) return [];
    const nd = nodes[idx];
    return [idx, ...getSubtreeIndices(nd.left), ...getSubtreeIndices(nd.right)];
  };
  const subtreeSet = new Set(getSubtreeIndices(selectedIdx));

  const currentTrav = TRAVERSAL_ORDERS[travKey];
  const visitedSlice = currentTrav.seq.slice(0, travStep);
  const activeVisitIdx = travStep > 0 ? currentTrav.seq[travStep - 1] : null;

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setTreeMode('bst')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              treeMode === 'bst' ? 'ux-btn-primary shadow-sm' : 'ux-inset-interactive'
            }`}
          >
            🌳 Binary Search Tree (BST) & Traversals
          </button>
          <button
            onClick={() => setTreeMode('heap')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              treeMode === 'heap' ? 'ux-btn-primary shadow-sm' : 'ux-inset-interactive'
            }`}
          >
            🚀 Max-Heap (How Priority Queue Lives Inside an Array!)
          </button>
        </div>
        <span className="text-xs font-mono ux-text-muted">
          7 Nodes • 6 Edges (Always N − 1!)
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Visual SVG Tree Canvas */}
        <div className="lg:col-span-7 p-4 rounded-2xl ux-inset space-y-3">
          <div className="text-xs font-bold ux-text-body text-center">
            👆 Click any circle node below to inspect its Parent, Children, Depth, Height & Subtree!
          </div>

          <svg viewBox="0 0 600 265" className="w-full h-auto select-none">
            {/* Edges */}
            {nodes.map((n) =>
              [n.left, n.right]
                .filter((c) => c !== null)
                .map((childIdx) => {
                  const child = nodes[childIdx];
                  const inSubtree =
                    subtreeSet.has(n.idx) && subtreeSet.has(childIdx);
                  return (
                    <line
                      key={`${n.idx}-${childIdx}`}
                      x1={n.x}
                      y1={n.y}
                      x2={child.x}
                      y2={child.y}
                      stroke={
                        inSubtree ? 'var(--accent-primary)' : 'var(--border-strong)'
                      }
                      strokeWidth={inSubtree ? 3.5 : 2}
                      strokeDasharray={inSubtree ? undefined : '4 3'}
                    />
                  );
                })
            )}

            {/* Nodes */}
            {nodes.map((n) => {
              const isSel = n.idx === selectedIdx;
              const isTravActive = treeMode === 'bst' && activeVisitIdx === n.idx;
              const visitOrderNum =
                treeMode === 'bst' ? visitedSlice.indexOf(n.idx) : -1;

              let fill = 'var(--bg-card)';
              let stroke = 'var(--border-strong)';
              let textFill = 'var(--text-main)';

              if (isSel || isTravActive) {
                fill = 'var(--accent-primary)';
                stroke = 'var(--accent-primary)';
                textFill = 'var(--accent-primary-fg)';
              } else if (subtreeSet.has(n.idx)) {
                fill = 'var(--cell-window-bg)';
                stroke = 'var(--accent-primary)';
              }

              return (
                <g
                  key={n.idx}
                  onClick={() => setSelectedIdx(n.idx)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={25}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={3}
                  />
                  <text
                    x={n.x}
                    y={n.y + 5}
                    textAnchor="middle"
                    fill={textFill}
                    fontSize="15"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {n.displayVal}
                  </text>
                  {/* Array Index or Visit Badge */}
                  <text
                    x={n.x}
                    y={n.y - 31}
                    textAnchor="middle"
                    fill="var(--text-muted)"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {treeMode === 'heap'
                      ? `arr[${n.idx}]`
                      : visitOrderNum >= 0
                      ? `#${visitOrderNum + 1}`
                      : ''}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Live Node Anatomy Inspector */}
        <div className="lg:col-span-5 p-5 rounded-2xl ux-inset space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
              Selected Node Inspector
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-extrabold ux-badge-primary">
              {isRoot ? '👑 ROOT NODE' : isLeaf ? '🍃 LEAF NODE' : '🌿 INTERNAL NODE'}
            </span>
          </div>

          <div className="text-xl font-mono font-extrabold ux-text-main">
            Node Value = {selNode.displayVal}{' '}
            {treeMode === 'heap' && `(Array Index i = ${selNode.idx})`}
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-xl ux-card">
              <div className="ux-text-muted font-bold">Parent Node</div>
              <div className="font-mono font-extrabold ux-text-main mt-0.5">
                {selNode.parent !== null
                  ? `${nodes[selNode.parent].displayVal}`
                  : 'None (Top Root!)'}
              </div>
            </div>
            <div className="p-3 rounded-xl ux-card">
              <div className="ux-text-muted font-bold">Left & Right Children</div>
              <div className="font-mono font-extrabold ux-text-main mt-0.5">
                {selNode.left !== null
                  ? `L: ${nodes[selNode.left].displayVal}, R: ${nodes[selNode.right].displayVal}`
                  : 'None (0 Children = Leaf)'}
              </div>
            </div>
            <div className="p-3 rounded-xl ux-card">
              <div className="ux-text-muted font-bold">Depth (Steps from Root)</div>
              <div className="font-mono font-extrabold ux-text-main mt-0.5">
                {selNode.depth} {selNode.depth === 1 ? 'edge' : 'edges'}
              </div>
            </div>
            <div className="p-3 rounded-xl ux-card">
              <div className="ux-text-muted font-bold">Height (To Lowest Leaf)</div>
              <div className="font-mono font-extrabold ux-text-main mt-0.5">
                {selNode.height} {selNode.height === 1 ? 'edge' : 'edges'}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl ux-callout-info text-xs leading-relaxed">
            {treeMode === 'bst' ? (
              <>
                <strong>Highlighted Subtree ({subtreeSet.size} nodes):</strong>{' '}
                [{Array.from(subtreeSet).map((idx) => nodes[idx].displayVal).join(', ')}]. Notice how every value on the LEFT is smaller and every value on the RIGHT is larger!
              </>
            ) : (
              <>
                <strong>Zero-Pointer Heap Formula for i = {selNode.idx}:</strong>{' '}
                Parent = <code>(i−1)/2</code>{' '}
                {selNode.parent !== null ? `[idx ${selNode.parent}]` : '(Root)'} • Left ={' '}
                <code>2i+1</code> {selNode.left !== null ? `[idx ${selNode.left}]` : '(None)'} • Right ={' '}
                <code>2i+2</code> {selNode.right !== null ? `[idx ${selNode.right}]` : '(None)'}!
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Interactive Strip: Traversal Stepper (BST) OR Flat Array Sync (Heap) */}
      {treeMode === 'bst' ? (
        <div className="p-5 rounded-2xl ux-inset space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {Object.entries(TRAVERSAL_ORDERS).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => {
                    setTravKey(key);
                    setTravStep(1);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                    travKey === key ? 'ux-btn-primary' : 'ux-card'
                  }`}
                >
                  {info.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setTravStep((s) => (s >= 7 ? 1 : s + 1))}
                className="px-3.5 py-1.5 rounded-xl ux-btn-primary text-xs font-extrabold"
              >
                ▶ Step Visit ({travStep}/7)
              </button>
              <button
                onClick={() => setTravStep(7)}
                className="px-3 py-1.5 rounded-xl ux-card text-xs font-bold"
              >
                Show All 7
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold ux-text-muted">Visit Output:</span>
            {visitedSlice.map((nodeIdx, pos) => (
              <span
                key={nodeIdx}
                className={`px-3 py-1.5 rounded-xl font-mono text-xs font-extrabold ${
                  pos === visitedSlice.length - 1 ? 'ux-cell-active' : 'ux-card'
                }`}
              >
                {pos + 1}. {nodes[nodeIdx].displayVal}
              </span>
            ))}
          </div>

          <div className="p-3.5 rounded-xl ux-callout-positive text-xs leading-relaxed">
            💡 {currentTrav.why}
          </div>
        </div>
      ) : (
        <div className="p-5 rounded-2xl ux-inset space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider ux-text-main">
            How This Exact Max-Heap Sits Flat Inside RAM (
            {selectedLang === 'java'
              ? 'int[] heap'
              : selectedLang === 'python'
              ? 'list heap'
              : 'Vec<i32> heap'}
            ):
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
            {HEAP_VALUES.map((val, idx) => {
              const isSel = idx === selectedIdx;
              const isChild = idx === selNode.left || idx === selNode.right;
              const isParent = idx === selNode.parent;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedIdx(idx)}
                  className={`p-3 rounded-xl border-2 font-mono text-center transition ${
                    isSel
                      ? 'ux-cell-active scale-105'
                      : isChild
                      ? 'ux-callout-positive font-extrabold'
                      : isParent
                      ? 'ux-callout-warn font-extrabold'
                      : 'ux-cell-default'
                  }`}
                >
                  <div className="text-[10px] opacity-75">idx {idx}</div>
                  <div className="text-sm sm:text-base font-extrabold">{val}</div>
                  <div className="text-[9px] mt-0.5">
                    {isSel ? 'SELECTED' : isParent ? 'PARENT' : isChild ? 'CHILD' : '\u00A0'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   SIMULATOR 8: ADVANCED STRUCTURES II — INTERACTIVE GRAPHS & ADJACENCY LAB
   ============================================================================ */
const GRAPH_CITIES = [
  { id: 0, label: '0', x: 95, y: 125 },
  { id: 1, label: '1', x: 245, y: 48 },
  { id: 2, label: '2', x: 245, y: 202 },
  { id: 3, label: '3', x: 405, y: 70 },
  { id: 4, label: '4', x: 465, y: 192 },
];

const POSSIBLE_EDGES = [
  { key: '0-1', u: 0, v: 1, w: 4 },
  { key: '0-2', u: 0, v: 2, w: 2 },
  { key: '1-2', u: 1, v: 2, w: 5 },
  { key: '1-3', u: 1, v: 3, w: 7 },
  { key: '2-3', u: 2, v: 3, w: 3 },
  { key: '2-4', u: 2, v: 4, w: 8 },
  { key: '3-4', u: 3, v: 4, w: 1 },
];

function GraphsFoundationSimulator() {
  const [directed, setDirected] = useState(false);
  const [weighted, setWeighted] = useState(false);
  const [activeEdgeKeys, setActiveEdgeKeys] = useState([
    '0-1',
    '0-2',
    '1-3',
    '2-3',
    '3-4',
  ]);
  const [focusNode, setFocusNode] = useState(0);
  const [showBfsWave, setShowBfsWave] = useState(false);

  const toggleEdge = (k) => {
    setActiveEdgeKeys((prev) =>
      prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]
    );
  };

  const activeEdges = POSSIBLE_EDGES.filter((e) => activeEdgeKeys.includes(e.key));

  // Build Adjacency List & Matrix (5x5)
  const adjList = Array.from({ length: 5 }, () => []);
  const adjMatrix = Array.from({ length: 5 }, () => Array(5).fill(0));

  activeEdges.forEach(({ u, v, w }) => {
    const val = weighted ? w : 1;
    adjList[u].push({ to: v, w });
    adjMatrix[u][v] = val;
    if (!directed) {
      adjList[v].push({ to: u, w });
      adjMatrix[v][u] = val;
    }
  });

  // Compute BFS Shortest Hops from focusNode
  const bfsDist = Array(5).fill(-1);
  bfsDist[focusNode] = 0;
  const q = [focusNode];
  while (q.length > 0) {
    const curr = q.shift();
    for (const nb of adjList[curr]) {
      if (bfsDist[nb.to] === -1) {
        bfsDist[nb.to] = bfsDist[curr] + 1;
        q.push(nb.to);
      }
    }
  }

  return (
    <div className="space-y-6">
      {/* Graph Flavor Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setDirected((d) => !d)}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
              directed ? 'ux-btn-primary' : 'ux-inset-interactive'
            }`}
          >
            {directed ? '➡️ Directed (One-Way Arrows)' : '↔️ Undirected (Two-Way Roads)'}
          </button>
          <button
            onClick={() => setWeighted((w) => !w)}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
              weighted ? 'ux-btn-primary' : 'ux-inset-interactive'
            }`}
          >
            {weighted ? '⚖️ Weighted Edges (Costs ON)' : '🔢 Unweighted Edges (Hops = 1)'}
          </button>
          <button
            onClick={() => setShowBfsWave((b) => !b)}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
              showBfsWave ? 'ux-callout-positive' : 'ux-badge-secondary'
            }`}
          >
            🌊 {showBfsWave ? `BFS Distances from Node ${focusNode} ON` : `Run BFS Wave from Node ${focusNode}`}
          </button>
        </div>

        <span className="text-xs font-mono font-bold ux-text-muted">
          V = 5 Vertices • E = {activeEdges.length} Edges
        </span>
      </div>

      {/* Edge Toggle Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-extrabold ux-text-muted">Toggle Edges:</span>
        {POSSIBLE_EDGES.map((e) => {
          const on = activeEdgeKeys.includes(e.key);
          return (
            <button
              key={e.key}
              onClick={() => toggleEdge(e.key)}
              className={`px-3 py-1 rounded-xl font-mono text-xs font-bold transition ${
                on ? 'ux-badge-primary ring-1' : 'ux-inset-interactive opacity-65'
              }`}
            >
              {e.u} {directed ? '→' : '—'} {e.v}
              {weighted ? ` (w=${e.w})` : ''}
            </button>
          );
        })}
      </div>

      {/* Graph Canvas + Live Adjacency Representations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Visual SVG Graph */}
        <div className="lg:col-span-5 p-4 rounded-2xl ux-inset space-y-2">
          <div className="text-xs font-bold ux-text-body text-center">
            👆 Click any Vertex (0–4) to inspect its Neighbors & BFS Start!
          </div>

          <svg viewBox="0 0 560 250" className="w-full h-auto select-none">
            <defs>
              <marker
                id="graph-arrow"
                viewBox="0 0 10 10"
                refX="28"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-primary)" />
              </marker>
            </defs>

            {/* Edges */}
            {activeEdges.map(({ key, u, v, w }) => {
              const p1 = GRAPH_CITIES[u];
              const p2 = GRAPH_CITIES[v];
              const mx = (p1.x + p2.x) / 2;
              const my = (p1.y + p2.y) / 2;
              const touchesFocus =
                u === focusNode || (!directed && v === focusNode);

              return (
                <g key={key}>
                  <line
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={
                      touchesFocus ? 'var(--accent-primary)' : 'var(--border-strong)'
                    }
                    strokeWidth={touchesFocus ? 3.5 : 2.2}
                    markerEnd={directed ? 'url(#graph-arrow)' : undefined}
                  />
                  {weighted && (
                    <g>
                      <rect
                        x={mx - 13}
                        y={my - 10}
                        width={26}
                        height={20}
                        rx={6}
                        fill="var(--bg-card)"
                        stroke="var(--border-strong)"
                      />
                      <text
                        x={mx}
                        y={my + 4}
                        textAnchor="middle"
                        fill="var(--accent-primary)"
                        fontSize="11"
                        fontWeight="800"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {w}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Vertices */}
            {GRAPH_CITIES.map((c) => {
              const isFocus = c.id === focusNode;
              const isNeighbor = adjList[focusNode].some((nb) => nb.to === c.id);
              let fill = 'var(--bg-card)';
              let stroke = 'var(--border-strong)';
              let textFill = 'var(--text-main)';

              if (isFocus) {
                fill = 'var(--accent-primary)';
                stroke = 'var(--accent-primary)';
                textFill = 'var(--accent-primary-fg)';
              } else if (isNeighbor) {
                fill = 'var(--cell-window-bg)';
                stroke = 'var(--accent-primary)';
              }

              return (
                <g
                  key={c.id}
                  onClick={() => setFocusNode(c.id)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={24}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={3}
                  />
                  <text
                    x={c.x}
                    y={c.y + 5}
                    textAnchor="middle"
                    fill={textFill}
                    fontSize="15"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {c.label}
                  </text>
                  {showBfsWave && (
                    <text
                      x={c.x}
                      y={c.y - 30}
                      textAnchor="middle"
                      fill="var(--positive-badge)"
                      fontSize="11"
                      fontWeight="800"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {bfsDist[c.id] === -1
                        ? '∞ Unreach'
                        : `dist=${bfsDist[c.id]}`}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Side-by-Side Adjacency List vs Adjacency Matrix */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Adjacency List */}
          <div className="p-4 rounded-2xl ux-inset space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase ux-text-main">
                ✅ Adjacency List (`adj[u]`)
              </span>
              <span className="text-[10px] font-mono font-extrabold px-2 py-0.5 rounded ux-callout-positive">
                O(V + E) RAM
              </span>
            </div>
            <div className="space-y-1.5 font-mono text-xs">
              {adjList.map((neighbors, u) => (
                <div
                  key={u}
                  className={`p-2 rounded-xl flex items-center gap-2 ${
                    u === focusNode ? 'ux-callout-warn font-extrabold' : 'ux-card'
                  }`}
                >
                  <span className="shrink-0">adj[{u}]:</span>
                  <span className="truncate">
                    {neighbors.length === 0
                      ? '[]'
                      : `[ ${neighbors
                          .map((n) => (weighted ? `(${n.to}, w:${n.w})` : n.to))
                          .join(', ')} ]`}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[11px] ux-text-body leading-relaxed">
              For <strong>V = 100,000</strong> cities & 200,000 roads: uses only{' '}
              <strong>~3.2 MB RAM</strong>! Always use this for large sparse graphs.
            </p>
          </div>

          {/* Adjacency Matrix */}
          <div className="p-4 rounded-2xl ux-inset space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase ux-text-main">
                📊 Adjacency Matrix (`mat[u][v]`)
              </span>
              <span className="text-[10px] font-mono font-extrabold px-2 py-0.5 rounded ux-callout-warn">
                O(V²) RAM
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full font-mono text-xs text-center border-collapse">
                <thead>
                  <tr className="ux-text-muted">
                    <th className="p-1">u\v</th>
                    {[0, 1, 2, 3, 4].map((col) => (
                      <th key={col} className="p-1">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {adjMatrix.map((row, rIdx) => (
                    <tr key={rIdx}>
                      <td className="p-1 font-extrabold ux-text-muted">{rIdx}</td>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="p-1">
                          <span
                            className={`inline-block w-6 py-0.5 rounded ${
                              cell > 0
                                ? 'ux-cell-active font-extrabold'
                                : 'ux-card opacity-60'
                            }`}
                          >
                            {cell}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] ux-text-body leading-relaxed">
              Instant O(1) edge check <code>mat[u][v]</code>, great for <strong>V ≤ 1,000</strong>,
              but for V = 100,000 it demands <strong>40 GB RAM (MLE Crash!)</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SIMULATOR 10: ALGO-LAB BIG-O GROWTH CURVE EXPLORER, DROP CONSTANTS & TLE RACE
   ============================================================================ */
const BIG_O_CURVES = [
  {
    id: 'o1',
    label: 'O(1)',
    name: 'Constant',
    color: '#10B981',
    fn: () => 1,
    example: 'arr[i], HashMap lookup, Push/Pop Stack',
  },
  {
    id: 'ologn',
    label: 'O(log N)',
    name: 'Logarithmic',
    color: '#06B6D4',
    fn: (n) => Math.max(1, Math.log2(n)),
    example: 'Binary Search, Balanced BST, Fenwick Tree',
  },
  {
    id: 'on',
    label: 'O(N)',
    name: 'Linear',
    color: '#3B82F6',
    fn: (n) => n,
    example: 'Two Pointers, Sliding Window, BFS/DFS',
  },
  {
    id: 'onlogn',
    label: 'O(N log N)',
    name: 'Linearithmic',
    color: '#F59E0B',
    fn: (n) => n * Math.max(1, Math.log2(n)),
    example: 'Merge Sort, Heap, Dijkstra, Greedy Sort',
  },
  {
    id: 'on2',
    label: 'O(N²)',
    name: 'Quadratic',
    color: '#F97316',
    fn: (n) => n * n,
    example: 'Nested for-loops, Bubble Sort, 2D Grid pairs',
  },
  {
    id: 'o2n',
    label: 'O(2ᴺ)',
    name: 'Exponential',
    color: '#EF4444',
    fn: (n) => Math.pow(2, Math.min(n, 22)),
    example: 'Unpruned Backtracking, Naive Fibonacci, TSP',
  },
];

function BigORaceSimulator({ selectedLang = 'rust' }) {
  const [labTab, setLabTab] = useState('isometric'); // 'isometric' | 'curves' | 'constants' | 'tle'
  const [sliderN, setSliderN] = useState(14);
  const [focusedCurve, setFocusedCurve] = useState(null);
  const [constN, setConstN] = useState(45);
  const [nSize, setNSize] = useState(100000);

  // SVG Coordinate mapping for Growth Curves (x: N=1..32, y: ops=0..250 capped visually)
  const MAX_X = 32;
  const MAX_Y = 220;
  const W = 560;
  const H = 260;
  const PAD = { left: 48, right: 20, top: 20, bottom: 34 };
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const toX = (n) => PAD.left + ((n - 1) / (MAX_X - 1)) * plotW;
  const toY = (ops) => {
    const clamped = Math.min(ops, MAX_Y);
    return PAD.top + plotH - (clamped / MAX_Y) * plotH;
  };

  const buildCurvePath = (fn) => {
    const pts = [];
    for (let x = 1; x <= MAX_X; x += 0.5) {
      const yVal = fn(x);
      pts.push(`${x === 1 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(yVal).toFixed(1)}`);
      if (yVal > MAX_Y * 1.15) break;
    }
    return pts.join(' ');
  };

  const linearWithConst = 30 * constN + 200;
  const quadHalf = 0.5 * constN * constN;
  const quadOvertook = quadHalf > linearWithConst;

  const complexities = [
    {
      name: 'O(1) — Constant (Hash Map / Math / Prefix Query)',
      ops: 1,
      timeStr: '0.00001 ms',
      verdict: 'INSTANT AC ⚡',
      barPct: 5,
      positive: true,
    },
    {
      name: 'O(log N) — Binary Search / Balanced BST Height',
      ops: Math.round(Math.log2(nSize)),
      timeStr: '0.0002 ms',
      verdict: 'INSTANT AC ⚡',
      barPct: 12,
      positive: true,
    },
    {
      name: 'O(N) — Two Pointers / Sliding Window / Tree & Graph BFS-DFS',
      ops: nSize,
      timeStr: `${(nSize / 1e8).toFixed(4)} sec`,
      verdict: 'FAST AC ✅',
      barPct: Math.min(45, Math.max(18, Math.log10(nSize) * 8)),
      positive: true,
    },
    {
      name: 'O(N log N) — Sorting / Priority Queue (Heap) / Segment Tree / Dijkstra',
      ops: Math.round(nSize * Math.log2(nSize)),
      timeStr: `${((nSize * Math.log2(nSize)) / 1e8).toFixed(3)} sec`,
      verdict: nSize <= 500000 ? 'PASSES AC ✅' : 'BORDERLINE ⚠️',
      barPct: Math.min(70, Math.max(25, Math.log10(nSize) * 12)),
      positive: true,
    },
    {
      name: 'O(N²) — Brute Force Nested Loops / V×V Adjacency Matrix Scan',
      ops: nSize * nSize,
      timeStr: `${((nSize * nSize) / 1e8).toFixed(2)} sec`,
      verdict: nSize * nSize > 1e8 ? 'TLE! (Exceeds 1.0s Limit) ❌' : 'PASSES (Small N) ✅',
      barPct: nSize * nSize > 1e8 ? 100 : 35,
      positive: nSize * nSize <= 1e8,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Sub-Lab Mode Switcher */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'isometric', label: '🧊 1. Isometric Visual Animation' },
          { id: 'curves', label: '📈 2. Growth Curves' },
          { id: 'constants', label: '🔬 3. Drop Constants Proof' },
          { id: 'tle', label: '⏱️ 4. 1-Second TLE Race' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setLabTab(t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
              labTab === t.id ? 'ux-btn-primary shadow-sm' : 'ux-inset-interactive'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {labTab === 'isometric' && <BigOIsometricStage selectedLang={selectedLang} />}

      {labTab === 'curves' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl ux-inset">
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
                Drag Input Size N to Watch All 6 Curves Diverge Live!
              </div>
              <div className="text-lg font-mono font-extrabold ux-text-main">
                Input Size N = <span style={{ color: 'var(--accent-primary)' }}>{sliderN}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-1 max-w-sm">
              <span className="text-xs font-mono font-bold ux-text-muted">N=1</span>
              <input
                type="range"
                min={1}
                max={MAX_X}
                value={sliderN}
                onChange={(e) => setSliderN(Number(e.target.value))}
                style={{ accentColor: 'var(--accent-primary)' }}
                className="flex-1 cursor-pointer"
              />
              <span className="text-xs font-mono font-bold ux-text-muted">N={MAX_X}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Live Interactive SVG Growth Curve Graph */}
            <div className="lg:col-span-7 p-4 rounded-2xl ux-inset space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono ux-text-muted px-2">
                <span>Operations (Y-Axis, capped at {MAX_Y} for clarity)</span>
                <span>Click any badge to isolate curve</span>
              </div>

              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
                {/* Horizontal gridlines */}
                {[0, 50, 100, 150, 200].map((val) => (
                  <g key={val}>
                    <line
                      x1={PAD.left}
                      y1={toY(val)}
                      x2={W - PAD.right}
                      y2={toY(val)}
                      stroke="var(--border-card)"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={PAD.left - 8}
                      y={toY(val) + 4}
                      textAnchor="end"
                      fill="var(--text-muted)"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {val}
                    </text>
                  </g>
                ))}

                {/* Axes */}
                <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={H - PAD.bottom} stroke="var(--border-strong)" strokeWidth="2" />
                <line x1={PAD.left} y1={H - PAD.bottom} x2={W - PAD.right} y2={H - PAD.bottom} stroke="var(--border-strong)" strokeWidth="2" />

                {/* Vertical marker at current sliderN */}
                <line
                  x1={toX(sliderN)}
                  y1={PAD.top}
                  x2={toX(sliderN)}
                  y2={H - PAD.bottom}
                  stroke="var(--accent-primary)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <text
                  x={toX(sliderN)}
                  y={H - 12}
                  textAnchor="middle"
                  fill="var(--accent-primary)"
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                >
                  N={sliderN}
                </text>

                {/* Curves + Live Glowing Points */}
                {BIG_O_CURVES.map((c) => {
                  const isDimmed = focusedCurve && focusedCurve !== c.id;
                  const curOps = c.fn(sliderN);
                  return (
                    <g key={c.id} opacity={isDimmed ? 0.18 : 1}>
                      <path
                        d={buildCurvePath(c.fn)}
                        fill="none"
                        stroke={c.color}
                        strokeWidth={focusedCurve === c.id ? 4 : 2.6}
                        strokeLinecap="round"
                      />
                      <circle
                        cx={toX(sliderN)}
                        cy={toY(curOps)}
                        r={focusedCurve === c.id ? 6.5 : 5}
                        fill={c.color}
                        stroke="var(--bg-card)"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Live Operations Breakdown & Clickable Curve Isolator */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {BIG_O_CURVES.map((c) => {
                const rawOps = c.id === 'o2n' ? Math.pow(2, sliderN) : Math.round(c.fn(sliderN));
                const opsDisplay =
                  rawOps > 1e9
                    ? `${(rawOps / 1e9).toFixed(1)}B+ 💥`
                    : rawOps.toLocaleString();
                const isFocused = focusedCurve === c.id;

                return (
                  <button
                    key={c.id}
                    onClick={() => setFocusedCurve(isFocused ? null : c.id)}
                    className={`p-3 rounded-2xl text-left transition flex items-center justify-between gap-3 ${
                      isFocused ? 'ux-card ring-2 shadow-md' : 'ux-inset-interactive'
                    }`}
                    style={isFocused ? { '--tw-ring-color': c.color } : {}}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: c.color }}
                        />
                        <span className="font-mono text-xs sm:text-sm font-extrabold ux-text-main">
                          {c.label}
                        </span>
                        <span className="text-[11px] ux-text-muted font-bold">{c.name}</span>
                      </div>
                      <div className="text-[11px] ux-text-body truncate mt-0.5">{c.example}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg ux-card font-mono text-xs font-extrabold shrink-0">
                      {opsDisplay} ops
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {labTab === 'constants' && (
        <div className="space-y-5">
          <div className="p-5 rounded-2xl ux-inset space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-sm font-extrabold ux-text-main">
                  Visual Proof: Why Big-O Drops Constants (`30·N + 200` vs `0.5·N²`)
                </div>
                <p className="text-xs ux-text-body mt-0.5">
                  At tiny N = 10, the O(N²) algorithm looks faster! Drag N past <strong>66</strong> and watch why asymptotic shape ALWAYS wins!
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                  N = {constN}
                </span>
                <input
                  type="range"
                  min={2}
                  max={200}
                  value={constN}
                  onChange={(e) => setConstN(Number(e.target.value))}
                  style={{ accentColor: 'var(--accent-primary)' }}
                  className="w-full sm:w-44 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className={`p-4 rounded-2xl ${quadOvertook ? 'ux-callout-positive' : 'ux-card'}`}>
                <div className="text-xs font-mono font-extrabold">
                  Algorithm A: 30·N + 200 → Big-O: O(N)
                </div>
                <div className="text-2xl font-mono font-extrabold mt-1">
                  {linearWithConst.toLocaleString()} steps
                </div>
                <div className="text-xs mt-1">
                  {quadOvertook
                    ? '✅ WINNER! Even with a 30× constant penalty, linear O(N) crushes O(N²) as N grows!'
                    : 'Currently slower only because N is tiny—drag slider past N = 66!'}
                </div>
              </div>

              <div className={`p-4 rounded-2xl ${quadOvertook ? 'ux-callout-danger' : 'ux-card'}`}>
                <div className="text-xs font-mono font-extrabold">
                  Algorithm B: 0.5·N² → Big-O: O(N²)
                </div>
                <div className="text-2xl font-mono font-extrabold mt-1">
                  {Math.round(quadHalf).toLocaleString()} steps
                </div>
                <div className="text-xs mt-1">
                  {quadOvertook
                    ? '❌ OVERTAKEN! At N = 100,000, this does 5,000,000,000 steps vs just 3,000,200!'
                    : 'Looks fast right now because N is small—watch what happens as N increases!'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-xl ux-card text-xs space-y-1">
                <div className="font-extrabold" style={{ color: 'var(--positive-badge)' }}>
                  Best Case (Ω — Omega)
                </div>
                <p className="ux-text-body">
                  Target is at index 0 → Linear Search finishes in <strong>1 step: Ω(1)</strong>.
                </p>
              </div>
              <div className="p-3.5 rounded-xl ux-card text-xs space-y-1">
                <div className="font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                  Average Case (Θ — Theta)
                </div>
                <p className="ux-text-body">
                  Target is near the middle → <strong>N/2 steps → Θ(N)</strong>.
                </p>
              </div>
              <div className="p-3.5 rounded-xl ux-card text-xs space-y-1">
                <div className="font-extrabold" style={{ color: 'var(--danger-badge)' }}>
                  Worst Case (O — Big-O Guarantee!)
                </div>
                <p className="ux-text-body">
                  Target is missing → checks all <strong>N items: O(N)</strong>. Contest judges ALWAYS test worst-case!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {labTab === 'tle' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs sm:text-sm ux-text-body">
              Select an input size <strong>N</strong> from a problem statement and see which complexities pass within the <strong>1.0-second (~10⁸ ops)</strong> contest limit!
            </p>

            <div className="flex items-center gap-2 p-1.5 rounded-2xl ux-inset">
              {[100, 2000, 100000, 1000000].map((val) => (
                <button
                  key={val}
                  onClick={() => setNSize(val)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-extrabold transition ${
                    nSize === val ? 'ux-btn-primary shadow-sm' : 'ux-text-body'
                  }`}
                >
                  N = {val.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {complexities.map((c, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl space-y-2 ${
                  c.positive ? 'ux-inset' : 'ux-callout-danger'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-extrabold">{c.name}</span>
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span>{c.ops.toLocaleString()} ops</span>
                    <span>•</span>
                    <span>~{c.timeStr}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-extrabold ${
                        c.positive ? 'ux-callout-positive' : 'ux-card'
                      }`}
                    >
                      {c.verdict}
                    </span>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-full ux-card overflow-hidden">
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${c.barPct}%`,
                      backgroundColor: c.positive ? 'var(--positive-badge)' : 'var(--danger-badge)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   SIMULATOR 11: P vs NP INTERACTIVE VERIFIER vs SOLVER LAB
   ============================================================================ */
const SUBSET_ITEMS = [3, 7, 11, 14, 18, 22];
const SUBSET_TARGET = 29; // e.g., 7 + 22 = 29 or 11 + 18 = 29

function PvsNpSimulator() {
  const [pickedIndices, setPickedIndices] = useState([1, 5]); // 7 + 22 = 29
  const [scaleN, setScaleN] = useState(20);

  const toggleIdx = (i) => {
    setPickedIndices((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );
  };

  const sum = pickedIndices.reduce((acc, idx) => acc + SUBSET_ITEMS[idx], 0);
  const verified = sum === SUBSET_TARGET;

  const verifySteps = scaleN; // O(N)
  const solveSteps = Math.pow(2, scaleN); // O(2^N)
  const solveTimeLabel =
    scaleN <= 20
      ? `${(solveSteps / 1e8).toFixed(4)} sec (Fits with Bitmask DP / Backtracking ✅)`
      : scaleN <= 30
      ? `${(solveSteps / 1e8).toFixed(1)} sec (TLE! Use Meet-in-the-Middle ⚠️)`
      : `${(solveSteps / (1e8 * 86400 * 365)).toExponential(1)} YEARS! (Intractable 💥)`;

  return (
    <div className="space-y-6">
      {/* Interactive NP-Complete Subset Sum Verifier */}
      <div className="p-5 rounded-2xl ux-inset space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
              Part 1: Try the NP-Complete "Subset Sum" Verifier Yourself!
            </div>
            <div className="text-sm sm:text-base font-extrabold ux-text-main mt-0.5">
              Click cards to pick a subset that adds up to Target ={' '}
              <span style={{ color: 'var(--accent-primary)' }}>{SUBSET_TARGET}</span>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-mono font-extrabold ux-badge-primary">
            Verify Cost: O(N) = {pickedIndices.length} additions!
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {SUBSET_ITEMS.map((val, idx) => {
            const on = pickedIndices.includes(idx);
            return (
              <button
                key={idx}
                onClick={() => toggleIdx(idx)}
                className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl border-2 font-mono text-base sm:text-lg font-extrabold transition ${
                  on ? 'ux-cell-active ux-iso-tile-active' : 'ux-cell-default ux-iso-tile'
                }`}
              >
                {val}
              </button>
            );
          })}
        </div>

        <div
          className={`p-4 rounded-2xl text-xs sm:text-sm font-bold flex flex-wrap items-center justify-between gap-2 ${
            verified ? 'ux-callout-positive' : 'ux-callout-warn'
          }`}
        >
          <span>
            {verified
              ? `✅ VERIFIED IN O(N) INSTANTLY! (${pickedIndices.map((i) => SUBSET_ITEMS[i]).join(' + ')} = ${sum} == ${SUBSET_TARGET})`
              : `Current Sum = ${sum} (Need ${SUBSET_TARGET}). Checking your answer only took ${pickedIndices.length} step(s)—that’s why Subset Sum is in NP!`}
          </span>
          <span className="font-mono text-xs">Verifier = Polynomial P</span>
        </div>
      </div>

      {/* Verifier (O(N)) vs Brute-Force Solver (O(2^N)) Scaling Comparison */}
      <div className="p-5 rounded-2xl ux-inset space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
              Part 2: Watch the Gap Between VERIFYING (P) and SOLVING (NP-Hard) Explode!
            </div>
            <div className="text-sm font-extrabold ux-text-main mt-0.5">
              Number of Items N ={' '}
              <span className="font-mono" style={{ color: 'var(--accent-primary)' }}>
                {scaleN}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {[10, 20, 30, 50].map((v) => (
              <button
                key={v}
                onClick={() => setScaleN(v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-extrabold transition ${
                  scaleN === v ? 'ux-btn-primary' : 'ux-card'
                }`}
              >
                N = {v}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl ux-callout-positive space-y-1">
            <div className="text-xs font-mono font-extrabold uppercase">
              ⚡ Verifying a Proposed Answer (O(N))
            </div>
            <div className="text-2xl font-mono font-extrabold">{verifySteps} operations</div>
            <div className="text-xs">Always finishes in 0.000001 seconds—even if N = 1,000,000!</div>
          </div>

          <div
            className={`p-4 rounded-2xl space-y-1 ${
              scaleN <= 20 ? 'ux-callout-warn' : 'ux-callout-danger'
            }`}
          >
            <div className="text-xs font-mono font-extrabold uppercase">
              🐢 Finding the Answer from Scratch (O(2ᴺ))
            </div>
            <div className="text-2xl font-mono font-extrabold">
              {solveSteps > 1e12 ? solveSteps.toExponential(2) : solveSteps.toLocaleString()} subsets
            </div>
            <div className="text-xs font-bold">{solveTimeLabel}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
