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
};

export default function FoundationsTab({
  onEarnXp,
  completedChecks,
  onCompleteCheck,
  initialModuleId,
}) {
  const [selectedTrack, setSelectedTrack] = useState('All 10 Modules');
  const [activeModId, setActiveModId] = useState(
    initialModuleId || FOUNDATIONS_MODULES[0].id
  );
  const [quizAnswers, setQuizAnswers] = useState({});

  useEffect(() => {
    if (initialModuleId) {
      setSelectedTrack('All 10 Modules');
      setActiveModId(initialModuleId);
    }
  }, [initialModuleId]);

  const visibleModules =
    selectedTrack === 'All 10 Modules'
      ? FOUNDATIONS_MODULES
      : FOUNDATIONS_MODULES.filter((m) => m.track === selectedTrack);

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

  const handlePickTrack = (track) => {
    setSelectedTrack(track);
    if (track !== 'All 10 Modules') {
      const inTrack = FOUNDATIONS_MODULES.filter((m) => m.track === track);
      if (inTrack.length > 0 && !inTrack.some((m) => m.id === activeModId)) {
        setActiveModId(inTrack[0].id);
      }
    }
  };

  const handlePickQuiz = (modId, opt) => {
    setQuizAnswers((prev) => ({ ...prev, [modId]: opt.id }));
    if (opt.correct && !completedChecks[`foundation-${modId}`]) {
      onCompleteCheck(`foundation-${modId}`, 50);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="rounded-3xl ux-hero p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ux-badge-primary">
            <Sparkles className="w-3.5 h-3.5" />
            Zero-Prior-Knowledge Friendly • Complete CS & Data Structure Foundations
          </div>
          <div className="px-3.5 py-1 rounded-full text-xs font-mono font-extrabold ux-callout-positive">
            🏆 {masteredCount} / {FOUNDATIONS_MODULES.length} Modules Mastered
          </div>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold ux-text-main tracking-tight">
          From Bits & Data Types to Trees, Graphs & OS Internals
        </h1>
        <p className="text-sm sm:text-base ux-text-body max-w-4xl leading-relaxed">
          Whether you have never written a line of code or want rock-solid clarity on{' '}
          <strong>data type byte sizes & overflow</strong>, <strong>stack vs. heap RAM</strong>,{' '}
          <strong>arrays & hash maps</strong>, and advanced structures like{' '}
          <strong>Trees, Heaps, Tries & Graphs</strong>—every module below turns complex CS into an effortless hands-on playground.
        </p>

        {/* Track Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {FOUNDATION_TRACKS.map((track) => {
            const active = selectedTrack === track;
            return (
              <button
                key={track}
                onClick={() => handlePickTrack(track)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
                  active ? 'ux-btn-primary shadow-sm' : 'ux-inset-interactive'
                }`}
              >
                {track}
              </button>
            );
          })}
        </div>

        {/* Module Step Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
          {visibleModules.map((mod) => {
            const Icon = MODULE_ICONS[mod.id] || Cpu;
            const isSelected = mod.id === activeModId;
            const isDone = !!completedChecks[`foundation-${mod.id}`];

            return (
              <button
                key={mod.id}
                onClick={() => setActiveModId(mod.id)}
                className={`p-4 rounded-2xl text-left transition flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'ux-card ring-2 shadow-lg scale-[1.01]'
                    : 'ux-inset-interactive'
                }`}
                style={isSelected ? { '--tw-ring-color': 'var(--accent-primary)' } : {}}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-mono font-extrabold ux-badge-primary px-2 py-0.5 rounded-md">
                      Step {mod.stepNumber}
                    </span>
                    <span className="text-[10px] font-bold ux-text-muted truncate">
                      {mod.track}
                    </span>
                  </div>
                  {isDone ? (
                    <span
                      className="text-xs font-extrabold shrink-0"
                      style={{ color: 'var(--positive-badge)' }}
                    >
                      ✓ Mastered
                    </span>
                  ) : (
                    <Icon className="w-4 h-4 ux-text-muted shrink-0" />
                  )}
                </div>
                <div className="text-sm font-extrabold ux-text-main leading-snug">
                  {mod.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Foundation Module Content */}
      <div className="space-y-6">
        {/* Everyday Analogy Card */}
        <div className="rounded-3xl ux-card p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ux-callout-warn">
              💡 Real-World Analogy (Zero Jargon)
            </span>
            <span className="text-xs font-mono font-bold ux-text-muted">
              Module {currentMod.stepNumber} of {totalModulesStr} • {currentMod.badge}
            </span>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold ux-text-main">
              {currentMod.title}
            </h2>
            <p className="text-xs sm:text-sm ux-text-muted mt-1">{currentMod.subtitle}</p>
          </div>
          <p className="text-sm sm:text-base ux-text-body leading-relaxed">
            {currentMod.realWorldAnalogy}
          </p>

          {/* 3 Core Concepts Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3">
            {currentMod.keyConcepts.map((concept, idx) => (
              <div key={idx} className="p-5 rounded-2xl ux-inset space-y-2">
                <div
                  className="text-xs font-mono font-extrabold"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Core Concept #{idx + 1}
                </div>
                <h3 className="text-sm sm:text-base font-extrabold ux-text-main">
                  {concept.title}
                </h3>
                <p className="text-xs sm:text-sm ux-text-body leading-relaxed whitespace-pre-line">
                  {concept.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Hands-On Simulator for Current Module */}
        <div className="rounded-3xl ux-card overflow-hidden">
          <div
            className="px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3 ux-inset"
            style={{ borderColor: 'var(--border-card)' }}
          >
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold ux-btn-primary">
                Interactive Lab
              </span>
              <h3 className="text-base sm:text-lg font-extrabold ux-text-main">
                Hands-On Simulator: Try It Yourself!
              </h3>
            </div>
            <span className="text-xs font-mono ux-text-muted">
              Step {currentMod.stepNumber} Playground
            </span>
          </div>

          <div className="p-6 sm:p-8">
            {currentMod.simulatorType === 'binary-cpu' && <BinaryCpuSimulator />}
            {currentMod.simulatorType === 'coding-syntax' && <CodingSyntaxSimulator />}
            {currentMod.simulatorType === 'datatypes-sizes' && <DataTypesSizesSimulator />}
            {currentMod.simulatorType === 'compiler-interpreter' && (
              <CompilerInterpreterSimulator />
            )}
            {currentMod.simulatorType === 'os-scheduler' && <OsSchedulerSimulator />}
            {currentMod.simulatorType === 'memory-allocator' && <MemoryAllocatorSimulator />}
            {currentMod.simulatorType === 'linear-ds' && <LinearStructuresSimulator />}
            {currentMod.simulatorType === 'trees-visualizer' && <TreesFoundationSimulator />}
            {currentMod.simulatorType === 'graphs-visualizer' && <GraphsFoundationSimulator />}
            {currentMod.simulatorType === 'big-o-race' && <BigORaceSimulator />}
          </div>
        </div>

        {/* Confidence Check Micro-Quiz + Step Navigation */}
        <div className="rounded-3xl ux-card p-6 sm:p-8 space-y-5">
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
            {currentMod.confidenceQuiz.question}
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
                  <span>{opt.text}</span>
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
              🎉 {currentMod.confidenceQuiz.successMessage}
            </div>
          )}

          {/* Guided Prev / Next Step Bar */}
          <div
            className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-card)' }}
          >
            {prevMod ? (
              <button
                onClick={() => setActiveModId(prevMod.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl ux-inset-interactive text-xs font-extrabold"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>
                  Step {prevMod.stepNumber}: {prevMod.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextMod && (
              <button
                onClick={() => setActiveModId(nextMod.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl ux-btn-primary text-xs font-extrabold shadow-sm"
              >
                <span>
                  Next → Step {nextMod.stepNumber}: {nextMod.title}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Plain-English Jargon Buster Dictionary */}
      <div className="rounded-3xl ux-card p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl ux-badge-secondary">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider ux-text-muted">
              Zero-Intimidation Glossary ({JARGON_DICTIONARY.length} Essential Terms)
            </span>
            <h3 className="text-lg sm:text-2xl font-extrabold ux-text-main">
              Plain-English Jargon Buster (Scary Words Made Simple)
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {JARGON_DICTIONARY.map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl ux-inset space-y-2">
              <div
                className="text-sm sm:text-base font-extrabold"
                style={{ color: 'var(--accent-primary)' }}
              >
                {item.term}
              </div>
              <p className="text-xs sm:text-sm ux-text-main leading-relaxed">
                {item.plainEnglish}
              </p>
              <div className="p-3 rounded-xl ux-card text-xs ux-text-body">
                <strong>Everyday Analogy:</strong> {item.analogy}
              </div>
            </div>
          ))}
        </div>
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
   SIMULATOR 1B: DAY-1 CODING SYNTAX & LIVE CONTROL-FLOW TRACER (C++ / PY / JAVA)
   ============================================================================ */
const SYNTAX_LESSONS = {
  loopSum: {
    label: '🔁 For-Loop Running Sum',
    code: {
      cpp: [
        'vector<int> arr = {4, 7, 2, 9};',
        'int sum = 0;',
        'for (int i = 0; i < 4; i++) {',
        '    sum = sum + arr[i];',
        '}',
        'cout << "Total = " << sum << "\\n";',
      ],
      python: [
        'arr = [4, 7, 2, 9]',
        'total = 0',
        'for i in range(4):',
        '    total = total + arr[i]',
        '# Loop finishes after i = 3',
        'print("Total =", total)',
      ],
      java: [
        'int[] arr = {4, 7, 2, 9};',
        'int sum = 0;',
        'for (int i = 0; i < 4; i++) {',
        '    sum = sum + arr[i];',
        '}',
        'System.out.println("Total = " + sum);',
      ],
    },
    trace: [
      { line: 0, vars: { arr: '[4, 7, 2, 9]' }, out: '', note: 'Created a 4-element array stored at 0-based indices 0, 1, 2, 3.' },
      { line: 1, vars: { arr: '[4, 7, 2, 9]', sum: 0 }, out: '', note: 'Initialized accumulator variable sum = 0.' },
      { line: 2, vars: { arr: '[4, 7, 2, 9]', sum: 0, i: 0 }, out: '', note: 'Loop starts: i = 0. Check condition (0 < 4) → TRUE! Enter loop body.' },
      { line: 3, vars: { arr: '[4, 7, 2, 9]', sum: 4, i: 0 }, out: '', note: 'Add arr[0] (4): sum becomes 0 + 4 = 4.' },
      { line: 3, vars: { arr: '[4, 7, 2, 9]', sum: 11, i: 1 }, out: '', note: 'i advances to 1 (1 < 4 TRUE). Add arr[1] (7): sum becomes 4 + 7 = 11.' },
      { line: 3, vars: { arr: '[4, 7, 2, 9]', sum: 13, i: 2 }, out: '', note: 'i advances to 2 (2 < 4 TRUE). Add arr[2] (2): sum becomes 11 + 2 = 13.' },
      { line: 3, vars: { arr: '[4, 7, 2, 9]', sum: 22, i: 3 }, out: '', note: 'i advances to 3 (3 < 4 TRUE). Add arr[3] (9): sum becomes 13 + 9 = 22.' },
      { line: 4, vars: { arr: '[4, 7, 2, 9]', sum: 22, i: 4 }, out: '', note: 'i becomes 4. Check (4 < 4) → FALSE! Exit the loop safely without out-of-bounds!' },
      { line: 5, vars: { arr: '[4, 7, 2, 9]', sum: 22 }, out: 'Total = 22', note: 'Printed final answer to standard output using fast newline "\\n"!' },
    ],
  },
  ifBranch: {
    label: '🔀 If / Else & Modulo (%)',
    code: {
      cpp: [
        'int score = 85;',
        'string grade = "";',
        'if (score >= 90) {',
        '    grade = "A";',
        '} else if (score >= 80) {',
        '    grade = "B";',
        '} else { grade = "C"; }',
        'cout << "Grade: " << grade << "\\n";',
      ],
      python: [
        'score = 85',
        'grade = ""',
        'if score >= 90:',
        '    grade = "A"',
        'elif score >= 80:',
        '    grade = "B"',
        'else: grade = "C"',
        'print("Grade:", grade)',
      ],
      java: [
        'int score = 85;',
        'String grade = "";',
        'if (score >= 90) {',
        '    grade = "A";',
        '} else if (score >= 80) {',
        '    grade = "B";',
        '} else { grade = "C"; }',
        'System.out.println("Grade: " + grade);',
      ],
    },
    trace: [
      { line: 0, vars: { score: 85 }, out: '', note: 'Store 85 inside integer box `score`.' },
      { line: 2, vars: { score: 85, grade: '""' }, out: '', note: 'Test `score >= 90` (85 >= 90) → FALSE! Skip the "A" block completely.' },
      { line: 4, vars: { score: 85, grade: '""' }, out: '', note: 'Test `else if (score >= 80)` (85 >= 80) → TRUE! Enter this branch.' },
      { line: 5, vars: { score: 85, grade: '"B"' }, out: '', note: 'Assign `grade = "B"`. Because one branch matched, `else` is skipped!' },
      { line: 7, vars: { score: 85, grade: '"B"' }, out: 'Grade: B', note: 'Outputs "Grade: B"!' },
    ],
  },
  funcFastIO: {
    label: '⚡ Reusable Function + Fast I/O',
    code: {
      cpp: [
        'int doubleIt(int x) { return x * 2; }',
        'int main() {',
        '    ios::sync_with_stdio(false); cin.tie(nullptr);',
        '    int n = 21;',
        '    int ans = doubleIt(n);',
        '    cout << ans << "\\n";',
        '}',
      ],
      python: [
        'def double_it(x: int) -> int: return x * 2',
        'import sys',
        '# Fast input: data = sys.stdin.read().split()',
        'n = 21',
        'ans = double_it(n)',
        'print(ans)',
      ],
      java: [
        'static int doubleIt(int x) { return x * 2; }',
        'public static void main(String[] args) {',
        '    // Fast I/O: BufferedReader + StringBuilder',
        '    int n = 21;',
        '    int ans = doubleIt(n);',
        '    System.out.println(ans);',
        '}',
      ],
    },
    trace: [
      { line: 2, vars: {}, out: '', note: 'Fast I/O unties C++ streams / uses BufferedReader so reading 100,000 inputs takes 0.02s instead of 1.5s!' },
      { line: 3, vars: { n: 21 }, out: '', note: 'Stored input `n = 21` on main()’s Call Stack frame.' },
      { line: 4, vars: { n: 21, 'call → x': 21 }, out: '', note: 'Calling `doubleIt(21)` jumps to the function with parameter `x = 21`.' },
      { line: 0, vars: { x: 21, 'return': 42 }, out: '', note: 'Function computes `21 * 2 = 42` and hands `42` back to `main()`!' },
      { line: 5, vars: { n: 21, ans: 42 }, out: '42', note: '`ans` receives 42 and prints it to the contest judge!' },
    ],
  },
};

function CodingSyntaxSimulator() {
  const [lessonKey, setLessonKey] = useState('loopSum');
  const [lang, setLang] = useState('cpp');
  const [stepIdx, setStepIdx] = useState(0);

  const lesson = SYNTAX_LESSONS[lessonKey];
  const lines = lesson.code[lang];
  const current = lesson.trace[Math.min(stepIdx, lesson.trace.length - 1)];

  const switchLesson = (k) => {
    setLessonKey(k);
    setStepIdx(0);
  };

  return (
    <div className="space-y-5">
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
            { id: 'cpp', label: 'C++' },
            { id: 'python', label: 'Python' },
            { id: 'java', label: 'Java' },
          ].map((l) => (
            <button
              key={l.id}
              onClick={() => setLang(l.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-extrabold transition ${
                lang === l.id ? 'ux-btn-primary' : 'ux-text-body'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Highlighted Live Code Lines */}
        <div className="lg:col-span-7 rounded-2xl ux-code-block p-4 font-mono text-xs sm:text-sm space-y-1 overflow-x-auto">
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
        <div className="lg:col-span-5 space-y-3">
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
            <strong>What Just Happened:</strong> {current.note}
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
    languages: 'C++: bool (1B) • Java: boolean (~1B in boolean[]) • Python: bool (28B object)',
    contestTip: 'Use vector<bool> or bool vis[100005] for ultra-compact visited arrays (~100 KB for 10⁵ nodes!).',
  },
  {
    id: 'char',
    name: 'char (ASCII)',
    bytes: 1,
    bits: 8,
    range: '-128 to +127 (or 0..255)',
    safeRule: 'Single letters, digits & grid cells',
    bitLayout: '1 sign bit + 7 value bits (2⁷ = 128). Note: Java char is 2 Bytes (UTF-16 Unicode).',
    languages: "C++: char (1B) • Java: byte (1B), char (2B) • Python: str of len 1",
    contestTip: "Subtract 'a' (`ch - 'a'`) to turn 'a'..'z' into array indices 0..25, or `ch - '0'` to turn '0'..'9' into 0..9!",
  },
  {
    id: 'short',
    name: 'short (int16)',
    bytes: 2,
    bits: 16,
    range: '-32,768 to +32,767',
    safeRule: 'Safe only up to ~3 × 10⁴',
    bitLayout: '1 sign bit + 15 magnitude bits (2¹⁵ = 32,768).',
    languages: 'C++: short / int16_t (2B) • Java: short (2B)',
    contestTip: 'Rarely needed unless squeezing a huge DP table under a tight 64 MB memory limit.',
  },
  {
    id: 'int32',
    name: 'int (32-bit Signed)',
    bytes: 4,
    bits: 32,
    range: '-2,147,483,648 to +2,147,483,647',
    safeRule: 'Safe up to ~2 × 10⁹ (10⁹ fits, 10¹⁰ OVERFLOWS!)',
    bitLayout: '1 sign bit + 31 value bits (2³¹ − 1 ≈ 2.14 × 10⁹).',
    languages: 'C++: int / int32_t (4B) • Java: int (4B)',
    contestTip: 'Default choice for counts, indices, and values ≤ 10⁹. NEVER store `a * b` or prefix sums of 10⁹ values in `int`!',
  },
  {
    id: 'uint32',
    name: 'unsigned int (uint32)',
    bytes: 4,
    bits: 32,
    range: '0 to +4,294,967,295',
    safeRule: 'Doubles max positive (~4.29 × 10⁹), NO negatives!',
    bitLayout: 'All 32 bits store magnitude (2³² − 1). No sign bit!',
    languages: 'C++: unsigned int / size_t • Java: Integer.toUnsignedLong',
    contestTip: 'DANGER TRAP: `v.size()` in C++ is unsigned! If `v` is empty, `v.size() - 1` wraps around to +18.4 quintillion instead of -1! Cast `(int)v.size()`.',
  },
  {
    id: 'int64',
    name: 'long long / long (64-bit)',
    bytes: 8,
    bits: 64,
    range: '-9.22 × 10¹⁸ to +9.22 × 10¹⁸',
    safeRule: 'Safe up to ~9 × 10¹⁸ (Contest Gold Standard!)',
    bitLayout: '1 sign bit + 63 value bits (2⁶³ − 1 = 9,223,372,036,854,775,807).',
    languages: 'C++: long long / int64_t (8B) • Java: long (8B)',
    contestTip: 'Use whenever summing arrays, multiplying 10⁵ × 10⁵, computing areas, or running Dijkstra shortest paths!',
  },
  {
    id: 'double',
    name: 'double (64-bit Float)',
    bytes: 8,
    bits: 64,
    range: '±1.8 × 10³⁰⁸ (~15–17 accurate digits)',
    safeRule: 'Geometry, probabilities & averages (Beat 4B float!)',
    bitLayout: '1 sign bit + 11 exponent bits + 52 fraction (mantissa) bits (IEEE-754).',
    languages: 'C++: double (8B) • Java: double (8B) • Python: float (is actually 64-bit double!)',
    contestTip: 'Avoid 4-Byte `float` (loses precision at just 7 digits!). Always compare doubles with `abs(a - b) < 1e-9`.',
  },
  {
    id: 'pyint',
    name: 'Python int (Arbitrary Size)',
    bytes: 28,
    bits: 224,
    range: 'Unlimited! (10¹⁰⁰⁰+ works until RAM fills)',
    safeRule: 'Zero integer overflow ever, but 7× more RAM per int',
    bitLayout: 'Object header + reference count + expandable array of 30-bit digit chunks (starts at 28 Bytes).',
    languages: 'Python 3: int (auto-big-integer) • C++/Java equiv: BigInteger',
    contestTip: 'In Python you never worry about 32-bit overflow, though a list of 10⁷ Python ints takes ~280 MB RAM!',
  },
];

const OVERFLOW_PRESETS = [
  {
    id: 'mul',
    label: '100,000 × 100,000 (10⁵ × 10⁵)',
    code32: 'int a = 100000, b = 100000;\nlong long ans = a * b; // ❌ Multiplied in 32-bit int FIRST!',
    code64: 'int a = 100000, b = 100000;\nlong long ans = 1LL * a * b; // ✅ Promoted to 64-bit BEFORE *',
    trueResult: '10,000,000,000 (10 Billion)',
    int32Result: '1,410,065,408 (SILENT OVERFLOW! Wrapped modulo 2³²)',
    overflows: true,
  },
  {
    id: 'add',
    label: '2,000,000,000 + 2,000,000,000',
    code32: 'int a = 2e9, b = 2e9;\nint sum = a + b; // ❌ Exceeds +2,147,483,647!',
    code64: 'long long a = 2e9, b = 2e9;\nlong long sum = a + b; // ✅ Fits comfortably in 64-bit!',
    trueResult: '4,000,000,000 (4 Billion)',
    int32Result: '-294,967,296 (WRAPPED INTO NEGATIVE!)',
    overflows: true,
  },
  {
    id: 'unsigned',
    label: 'Empty vector: v.size() - 1',
    code32: 'vector<int> v; // v.size() is unsigned 0\nauto idx = v.size() - 1; // ❌ Unsigned underflow!',
    code64: 'vector<int> v;\nint idx = (int)v.size() - 1; // ✅ Safely equals -1',
    trueResult: '-1',
    int32Result: '+4,294,967,295 (or 18.4 × 10¹⁸ in 64-bit size_t! Loop runs forever!)',
    overflows: true,
  },
  {
    id: 'safe',
    label: 'Safe: 40,000 × 30,000',
    code32: 'int a = 40000, b = 30000;\nint ans = a * b; // ✅ 1.2 × 10⁹ ≤ 2.14 × 10⁹',
    code64: 'long long ans = 1LL * a * b; // ✅ Also 1,200,000,000',
    trueResult: '1,200,000,000 (1.2 Billion)',
    int32Result: '1,200,000,000 (Fits safely inside 32-bit int!)',
    overflows: false,
  },
];

function DataTypesSizesSimulator() {
  const [selectedTypeId, setSelectedTypeId] = useState('int32');
  const [presetId, setPresetId] = useState('mul');
  const [use64BitFix, setUse64BitFix] = useState(false);
  const [elemBytes, setElemBytes] = useState(4);
  const [elemCount, setElemCount] = useState(1000000);
  const [sizeLabel, setSizeLabel] = useState('N = 10⁶');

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
              <div className="text-xs ux-text-body mt-1 leading-relaxed">{spec.bitLayout}</div>
            </div>
            <div className="p-3.5 rounded-xl ux-callout-positive">
              <div className="text-[11px] font-extrabold uppercase">Pro Contest Tip</div>
              <div className="text-xs mt-1 leading-relaxed">{spec.contestTip}</div>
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
            2. Live Integer Overflow Simulator: Watch Why 32-Bit `int` Breaks & How `1LL` Saves It
          </div>
          <button
            onClick={() => setUse64BitFix((v) => !v)}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              use64BitFix ? 'ux-callout-positive' : 'ux-callout-danger'
            }`}
          >
            {use64BitFix
              ? '✅ Using 64-Bit Fix (`long long` / `1LL`) — Click to Test 32-Bit `int`'
              : '⚠️ Testing Raw 32-Bit / Unsigned — Click to Apply 64-Bit Fix!'}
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
                { label: 'bool / char (1B)', bytes: 1 },
                { label: 'int (4B)', bytes: 4 },
                { label: 'long long / double (8B)', bytes: 8 },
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
                  onClick={() => {
                    setElemCount(opt.count);
                    setSizeLabel(opt.label);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition ${
                    sizeLabel === opt.label ? 'ux-btn-primary' : 'ux-card'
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
   SIMULATOR 3: COMPILER (C++) VS INTERPRETER (PYTHON)
   ============================================================================ */
function CompilerInterpreterSimulator() {
  const [hasBugOnLine4, setHasBugOnLine4] = useState(true);
  const [mode, setMode] = useState(null);

  const codeLines = [
    '1: print("Step 1: Reading array [10, 20, 30]...")',
    '2: total = 10 + 20 + 30',
    '3: print("Step 2: Current total is", total)',
    hasBugOnLine4
      ? '4: broken = total + "hello"   // <-- TYPE ERROR ON LINE 4!'
      : '4: final_ans = total * 2      // <-- Clean valid code!',
    '5: print("Step 3: Final Result =", final_ans)',
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm ux-text-body">
          Toggle the bug on Line 4 and compare how a <strong>Compiler (C++)</strong> vs. an{' '}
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
          ⚡ Run with Compiler (C++ / Rust)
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
    const runningIdx = processes.findIndex((p) => p.state === 'RUNNING');
    const nextIdx = (runningIdx + 1) % processes.length;
    setProcesses((prev) =>
      prev.map((p, idx) => {
        if (idx === runningIdx) {
          return { ...p, state: 'READY', progress: Math.min(100, p.progress + 20) };
        }
        if (idx === nextIdx) {
          return { ...p, state: 'RUNNING' };
        }
        return p;
      })
    );
    setLog(
      `OS Timer Interrupt! Saved CPU registers for ${processes[runningIdx].id} (+20% work done) and switched CPU Core to ${processes[nextIdx].id} (${processes[nextIdx].name}) in 0.002ms!`
    );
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
function MemoryAllocatorSimulator() {
  const [stackFrames, setStackFrames] = useState([
    { id: 1, fn: 'main()', vars: 'int n = 5; int* arrPtr = 0x7F01;' },
  ]);
  const [heapBlocks, setHeapBlocks] = useState([
    { id: '0x7F01', label: 'vector<int> [2, 5, 8, 11, 14]', size: '20 Bytes' },
  ]);

  const pushStack = () => {
    if (stackFrames.length >= 5) return;
    const depth = stackFrames.length;
    setStackFrames((prev) => [
      ...prev,
      {
        id: depth + 1,
        fn: `dfs(node = ${depth})`,
        vars: `int localVisited = 1; // Return addr: Frame #${depth}`,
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
    setHeapBlocks((prev) => [
      ...prev,
      { id: addr, label: `new int[100000] (Dynamic Array)`, size: '400 KB' },
    ]);
  };

  const clearHeap = () => {
    setHeapBlocks([{ id: '0x7F01', label: 'vector<int> [2, 5, 8, 11, 14]', size: '20 Bytes' }]);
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
function LinearStructuresSimulator() {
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
        msg: 'Dynamic Array (`vector`/`ArrayList`): Instant O(1) index jump & O(1) push_back, but inserting at index 0 shifts everything in O(N)!',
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
        msg: 'Hash Map (`unordered_map`/`dict`): Computes `bucket = hash(key) % 5` to jump straight to the bucket in O(1) average time!',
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
          { id: 'array', label: '📦 Dynamic Array (vector)' },
          { id: 'linked', label: '🔗 Linked List' },
          { id: 'stack', label: '🥞 Stack (LIFO)' },
          { id: 'queue', label: '🚶 Queue (FIFO)' },
          { id: 'hashmap', label: '⚡ Hash Map (Key → Val)' },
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
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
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
        <span className="text-xs sm:text-sm font-medium">{actionLog.msg}</span>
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

function TreesFoundationSimulator() {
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
            How This Exact Max-Heap Sits Flat Inside RAM (<code>vector&lt;int&gt; heap</code>):
          </div>
          <div className="grid grid-cols-7 gap-2">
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
                markerUnits="userSpaceOnUse"
                refX="33"
                refY="5"
                markerWidth="9"
                markerHeight="9"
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
                ✅ Adjacency List (<code>adj[u]</code>)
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
                📊 Adjacency Matrix (<code>mat[u][v]</code>)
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
   SIMULATOR 9: BIG-O COMPLEXITY RACE & TLE SIMULATOR
   ============================================================================ */
function BigORaceSimulator() {
  const [nSize, setNSize] = useState(100000);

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
  );
}
