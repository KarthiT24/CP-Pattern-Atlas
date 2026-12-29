import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  Boxes,
  Layers,
  Copy,
  Check,
  Bell,
  Sparkles,
} from 'lucide-react';
import { StageCanvas, IsoCubeSVG, FlowBeam } from './AlgoLabVisualPrimitives';
import { InlineText } from '../utils/renderInlineCode';
import {
  DESIGN_PATTERNS_DATA,
  SOLID_PRINCIPLES,
  MACHINE_CODING_BLUEPRINTS,
  LLD_CHECK,
} from '../data/lldData';
import { LANGUAGE_META } from '../data/languageCurricula';

/* ============================================================================
   ANIMATED 2.5D DESIGN PATTERN STAGE (Strategy / Factory / Observer / Builder)
   ============================================================================ */
function AnimatedPatternStage({ patternId }) {
  const [strategyChoice, setStrategyChoice] = useState('card'); // card | upi | crypto
  const [factoryKind, setFactoryKind] = useState('email'); // email | sms | push
  const [broadcastPulse, setBroadcastPulse] = useState(0);
  const [builderStage, setBuilderStage] = useState(2); // 1..3

  if (patternId === 'strategy') {
    return (
      <StageCanvas
        badge="Animated 2.5D Strategy Pattern"
        telemetry={`ACTIVE STRATEGY: ${strategyChoice.toUpperCase()} · Zero Checkout Edits`}
      >
        <div className="space-y-3.5">
          <div className="flex flex-wrap gap-1.5">
            {['card', 'upi', 'crypto'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStrategyChoice(s)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition ${
                  strategyChoice === s ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
                }`}
              >
                Plug In: {s}
              </button>
            ))}
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 600 215" className="w-full min-w-[440px] h-auto select-none">
              <FlowBeam d="M 118 108 L 258 108" active color="var(--accent-primary)" />
              <FlowBeam
                d="M 318 96 L 468 50"
                active={strategyChoice === 'card'}
                color="var(--positive-badge)"
              />
              <FlowBeam
                d="M 318 108 L 468 108"
                active={strategyChoice === 'upi'}
                color="var(--positive-badge)"
              />
              <FlowBeam
                d="M 318 120 L 468 166"
                active={strategyChoice === 'crypto'}
                color="var(--positive-badge)"
              />

              <IsoCubeSVG cx={86} cy={102} w={34} h={16} depth={20} state="active" label="CHECKOUT" sublabel="Context" />
              <IsoCubeSVG cx={288} cy={102} w={36} h={16} depth={20} state="warn" label="TRAIT/IF" sublabel="PayStrategy" />
              <IsoCubeSVG cx={500} cy={46} w={30} h={13} depth={14} state={strategyChoice === 'card' ? 'positive' : 'ghost'} label="CARD" />
              <IsoCubeSVG cx={500} cy={104} w={30} h={13} depth={14} state={strategyChoice === 'upi' ? 'positive' : 'ghost'} label="UPI" />
              <IsoCubeSVG cx={500} cy={162} w={30} h={13} depth={14} state={strategyChoice === 'crypto' ? 'positive' : 'ghost'} label="CRYPTO" />
            </svg>
          </div>
        </div>
      </StageCanvas>
    );
  }

  if (patternId === 'factory') {
    return (
      <StageCanvas
        badge="Animated 2.5D Factory Method"
        telemetry={`FACTORY.CREATE("${factoryKind}") → Returns Abstract Notifier`}
      >
        <div className="space-y-3.5">
          <div className="flex flex-wrap gap-1.5">
            {['email', 'sms', 'push'].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setFactoryKind(k)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition ${
                  factoryKind === k ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
                }`}
              >
                create(&quot;{k}&quot;)
              </button>
            ))}
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 600 185" className="w-full min-w-[440px] h-auto select-none">
              <FlowBeam d="M 118 92 L 260 92" active color="var(--accent-primary)" />
              <FlowBeam d="M 326 92 L 466 92" active color="var(--positive-badge)" />

              <IsoCubeSVG cx={84} cy={86} w={32} h={15} depth={20} state="active" label="CALLER" sublabel="Knows Interface" />
              <IsoCubeSVG cx={292} cy={86} w={38} h={17} depth={22} state="warn" label="FACTORY" sublabel={`kind="${factoryKind}"`} />
              <IsoCubeSVG
                cx={500}
                cy={86}
                w={36}
                h={16}
                depth={20}
                state="positive"
                label={factoryKind.toUpperCase()}
                sublabel="Concrete Obj"
              />
            </svg>
          </div>
        </div>
      </StageCanvas>
    );
  }

  if (patternId === 'observer') {
    return (
      <StageCanvas
        badge="Animated 2.5D Observer (Pub / Sub)"
        telemetry={`EVENTS PUBLISHED: ${broadcastPulse} · 3 Subscribers Notified Automatically`}
      >
        <div className="space-y-3.5">
          <button
            type="button"
            onClick={() => setBroadcastPulse((p) => p + 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl ux-btn-primary text-xs font-bold"
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Publish &quot;OrderPlaced&quot; Event</span>
          </button>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 600 215" className="w-full min-w-[440px] h-auto select-none">
              <FlowBeam d="M 130 108 L 265 108" active color="var(--accent-primary)" />
              <FlowBeam d="M 320 96 L 468 48" active={broadcastPulse > 0} color="var(--positive-badge)" />
              <FlowBeam d="M 320 108 L 468 108" active={broadcastPulse > 0} color="var(--positive-badge)" />
              <FlowBeam d="M 320 120 L 468 168" active={broadcastPulse > 0} color="var(--positive-badge)" />

              <IsoCubeSVG cx={94} cy={102} w={34} h={16} depth={20} state="active" label="ORDER" sublabel="Publisher" />
              <IsoCubeSVG cx={292} cy={102} w={34} h={16} depth={20} state="warn" label="BUS" sublabel={`Emit #${broadcastPulse}`} />
              <IsoCubeSVG cx={502} cy={46} w={32} h={13} depth={14} state={broadcastPulse > 0 ? 'positive' : 'idle'} label="EMAIL" />
              <IsoCubeSVG cx={502} cy={104} w={32} h={13} depth={14} state={broadcastPulse > 0 ? 'positive' : 'idle'} label="STOCK" />
              <IsoCubeSVG cx={502} cy={162} w={32} h={13} depth={14} state={broadcastPulse > 0 ? 'positive' : 'idle'} label="METRIC" />
            </svg>
          </div>
        </div>
      </StageCanvas>
    );
  }

  // Builder Pattern
  return (
    <StageCanvas
      badge="Animated 2.5D Builder Pattern"
      telemetry={`CHAIN STEP ${builderStage}/3 · Immutable Object Assembly`}
    >
      <div className="space-y-3.5">
        <div className="flex flex-wrap gap-1.5">
          {[
            { s: 1, label: '1. .url("/pay")' },
            { s: 2, label: '2. .timeout(3000)' },
            { s: 3, label: '3. .retries(2).build()' },
          ].map((b) => (
            <button
              key={b.s}
              type="button"
              onClick={() => setBuilderStage(b.s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition ${
                builderStage === b.s ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="w-full overflow-x-auto">
          <svg viewBox="0 0 600 185" className="w-full min-w-[440px] h-auto select-none">
            <FlowBeam d="M 110 92 L 222 92" active={builderStage >= 2} color="var(--accent-primary)" />
            <FlowBeam d="M 284 92 L 392 92" active={builderStage >= 3} color="var(--accent-primary)" />
            <FlowBeam d="M 454 92 L 522 92" active={builderStage >= 3} color="var(--positive-badge)" />

            <IsoCubeSVG cx={80} cy={86} w={30} h={14} depth={18} state="active" label=".URL" sublabel="Step 1" />
            <IsoCubeSVG cx={252} cy={86} w={32} h={14} depth={18} state={builderStage >= 2 ? 'active' : 'ghost'} label=".TIME" sublabel="Step 2" />
            <IsoCubeSVG cx={422} cy={86} w={32} h={14} depth={18} state={builderStage >= 3 ? 'warn' : 'ghost'} label=".RETRY" sublabel="Step 3" />
            <IsoCubeSVG cx={548} cy={86} w={30} h={14} depth={18} state={builderStage >= 3 ? 'positive' : 'ghost'} label="REQ ✓" sublabel="Frozen" />
          </svg>
        </div>
      </div>
    </StageCanvas>
  );
}

/* ============================================================================
   MAIN CHAPTER 29 VIEW: LLD, DESIGN PATTERNS & MACHINE CODING
   ============================================================================ */
export default function LldStudioView({
  stepKind, // 'lld-patterns' | 'lld-solid' | 'lld-machine-coding'
  selectedLang = 'rust',
  completedChecks = {},
  onCompleteCheck,
}) {
  const langMeta = LANGUAGE_META[selectedLang] || LANGUAGE_META.rust;
  const [activePatternId, setActivePatternId] = useState('strategy');
  const [activeSolidIdx, setActiveSolidIdx] = useState(0);
  const [activeBlueprintIdx, setActiveBlueprintIdx] = useState(0);
  const [copiedKey, setCopiedKey] = useState(null);
  const [checkPick, setCheckPick] = useState(null);

  const copyCode = (code, key) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 1800);
  };

  // STEP 1: ANIMATED DESIGN PATTERNS
  if (stepKind === 'lld-patterns') {
    const activePat =
      DESIGN_PATTERNS_DATA.find((p) => p.id === activePatternId) || DESIGN_PATTERNS_DATA[0];
    const codeText = activePat.code[selectedLang] || activePat.code.rust;

    return (
      <div className="space-y-5 min-w-0">
        <div className="flex flex-wrap gap-1.5">
          {DESIGN_PATTERNS_DATA.map((pat) => (
            <button
              key={pat.id}
              type="button"
              onClick={() => setActivePatternId(pat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                pat.id === activePatternId ? 'ux-btn-primary' : 'ux-inset-interactive'
              }`}
            >
              {pat.name}
            </button>
          ))}
        </div>

        <AnimatedPatternStage patternId={activePat.id} />

        <div className="ux-panel p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="px-2 py-0.5 rounded ux-badge-primary text-[10px] font-mono font-bold">
                {activePat.category} · {langMeta.name}
              </span>
              <h3 className="text-base sm:text-lg font-extrabold ux-text-main">
                {activePat.name}
              </h3>
              <p className="text-xs sm:text-sm ux-text-body leading-relaxed">
                <InlineText text={activePat.summary} />
              </p>
            </div>
            <button
              type="button"
              onClick={() => copyCode(codeText, activePat.id)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg ux-inset-interactive text-xs font-bold shrink-0"
            >
              {copiedKey === activePat.id ? (
                <>
                  <Check className="w-3.5 h-3.5" style={{ color: 'var(--positive-badge)' }} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy {langMeta.name}</span>
                </>
              )}
            </button>
          </div>

          <pre className="p-4 rounded-xl ux-inset text-xs font-mono ux-text-main overflow-x-auto leading-relaxed">
            <code>{codeText}</code>
          </pre>

          <div className="rounded-xl ux-editorial-quote px-4 py-2.5 text-xs ux-text-main">
            <strong style={{ color: 'var(--accent-primary)' }}>Where interviewers ask it: </strong>
            <InlineText text={activePat.useCases} />
          </div>
        </div>
      </div>
    );
  }

  // STEP 2: SOLID PRINCIPLES (Synced to Rust / Java / Python)
  if (stepKind === 'lld-solid') {
    const activeSolid = SOLID_PRINCIPLES[activeSolidIdx] || SOLID_PRINCIPLES[0];
    const codeText = activeSolid.code[selectedLang] || activeSolid.code.rust;

    return (
      <div className="space-y-5 min-w-0">
        {/* Interactive S-O-L-I-D Letter Bar */}
        <div className="grid grid-cols-5 gap-2">
          {SOLID_PRINCIPLES.map((s, idx) => (
            <button
              key={s.letter}
              type="button"
              onClick={() => setActiveSolidIdx(idx)}
              className={`p-3 rounded-xl text-center transition ${
                idx === activeSolidIdx ? 'ux-btn-primary' : 'ux-panel hover:opacity-90'
              }`}
            >
              <div className="text-lg sm:text-xl font-mono font-extrabold">{s.letter}</div>
              <div className="text-[10px] font-bold truncate hidden sm:block mt-0.5">
                {s.name.split(' ')[0]}
              </div>
            </button>
          ))}
        </div>

        <motion.div
          key={`${activeSolid.letter}-${selectedLang}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="ux-panel p-5 sm:p-6 space-y-4"
        >
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider ux-text-muted">
              SOLID Principle · {langMeta.name}
            </div>
            <h3 className="text-lg font-extrabold ux-text-main">{activeSolid.name}</h3>
            <p className="text-xs sm:text-sm ux-text-body mt-0.5">{activeSolid.tagline}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div
              className="p-4 rounded-xl ux-inset border space-y-1"
              style={{ borderColor: 'var(--danger-badge)' }}
            >
              <div
                className="text-[11px] font-mono font-extrabold uppercase"
                style={{ color: 'var(--danger-badge)' }}
              >
                ✗ Red-Flag Violation
              </div>
              <p className="text-xs ux-text-main leading-relaxed"><InlineText text={activeSolid.badDesc} /></p>
            </div>
            <div
              className="p-4 rounded-xl ux-inset border space-y-1"
              style={{ borderColor: 'var(--positive-badge)' }}
            >
              <div
                className="text-[11px] font-mono font-extrabold uppercase"
                style={{ color: 'var(--positive-badge)' }}
              >
                ✓ Clean Senior Refactor
              </div>
              <p className="text-xs ux-text-main leading-relaxed"><InlineText text={activeSolid.goodDesc} /></p>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold ux-text-muted">
                Idiomatic {langMeta.name} ({langMeta.fileName})
              </span>
              <button
                type="button"
                onClick={() => copyCode(codeText, activeSolid.letter)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ux-inset-interactive text-[11px] font-bold"
              >
                {copiedKey === activeSolid.letter ? (
                  <Check className="w-3.5 h-3.5" style={{ color: 'var(--positive-badge)' }} />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedKey === activeSolid.letter ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="p-4 rounded-xl ux-inset text-xs font-mono ux-text-main overflow-x-auto leading-relaxed">
              <code>{codeText}</code>
            </pre>
          </div>
        </motion.div>
      </div>
    );
  }

  // STEP 3: 4 CLASSIC MACHINE CODING BLUEPRINTS + LLD CHECK
  const bp = MACHINE_CODING_BLUEPRINTS[activeBlueprintIdx] || MACHINE_CODING_BLUEPRINTS[0];
  const bpCode = bp.skeleton[selectedLang] || bp.skeleton.rust;
  const isMastered = !!completedChecks['track-lld'];

  return (
    <div className="space-y-6 min-w-0">
      <div className="flex flex-wrap gap-1.5">
        {MACHINE_CODING_BLUEPRINTS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveBlueprintIdx(idx)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              idx === activeBlueprintIdx ? 'ux-btn-primary' : 'ux-inset-interactive'
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      <motion.div
        key={`${bp.id}-${selectedLang}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="ux-panel p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl ux-badge-primary flex items-center justify-center shrink-0">
              <Boxes className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-extrabold ux-text-main">{bp.title}</h3>
          </div>
          <span className="px-2.5 py-1 rounded-lg ux-inset text-[11px] font-mono font-bold">
            {langMeta.name} Skeleton
          </span>
        </div>

        {/* Entity Flow */}
        <div className="space-y-1.5">
          <div className="text-[10px] font-bold uppercase tracking-wider ux-text-muted flex items-center gap-1">
            <Layers className="w-3 h-3" />
            <span>Core Domain Entities &amp; Collaborators</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {bp.entities.map((ent, idx) => (
              <React.Fragment key={ent}>
                <span className="px-2.5 py-1 rounded-lg ux-inset text-xs font-mono font-bold ux-text-main">
                  {ent}
                </span>
                {idx < bp.entities.length - 1 && (
                  <span className="font-mono font-bold" style={{ color: 'var(--accent-primary)' }}>
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl ux-inset space-y-1">
            <div className="font-mono font-extrabold" style={{ color: 'var(--accent-primary)' }}>
              Concurrency &amp; Thread Safety
            </div>
            <p className="ux-text-body leading-relaxed"><InlineText text={bp.concurrency} /></p>
          </div>
          <div className="p-3.5 rounded-xl ux-inset space-y-1">
            <div className="font-mono font-extrabold" style={{ color: '#D97706' }}>
              Must-Mention Edge Cases
            </div>
            <p className="ux-text-body leading-relaxed"><InlineText text={bp.edgeCases} /></p>
          </div>
        </div>

        <pre className="p-4 rounded-xl ux-inset text-xs font-mono ux-text-main overflow-x-auto leading-relaxed">
          <code>{bpCode}</code>
        </pre>
      </motion.div>

      {/* LLD Readiness Check (+50 XP) */}
      <div className="ux-panel p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div
            className="text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5"
            style={{ color: 'var(--accent-primary)' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>LLD Readiness Check (+50 XP)</span>
          </div>
          {isMastered && (
            <span className="text-xs font-bold" style={{ color: 'var(--positive-badge)' }}>
              ✓ Mastered
            </span>
          )}
        </div>
        <h4 className="text-sm sm:text-base font-extrabold ux-text-main"><InlineText text={LLD_CHECK.question} /></h4>
        <div className="space-y-2">
          {LLD_CHECK.options.map((opt) => {
            const picked = checkPick === opt.id;
            const show = picked || (isMastered && opt.correct);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setCheckPick(opt.id);
                  if (opt.correct && onCompleteCheck) onCompleteCheck('track-lld', 50);
                }}
                className="w-full p-3.5 rounded-xl ux-inset-interactive text-left text-xs sm:text-sm flex items-start justify-between gap-3 border"
                style={
                  show
                    ? {
                        borderColor: opt.correct
                          ? 'var(--positive-badge)'
                          : 'var(--danger-badge)',
                      }
                    : undefined
                }
              >
                <span className="ux-text-main"><InlineText text={opt.text} /></span>
                {show &&
                  (opt.correct ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--positive-badge)' }} />
                  ) : (
                    <XCircle className="w-4 h-4 shrink-0" style={{ color: 'var(--danger-badge)' }} />
                  ))}
              </button>
            );
          })}
        </div>
        {(checkPick || isMastered) && (
          <div className="rounded-xl ux-editorial-quote px-4 py-2.5 text-xs ux-text-main">
            <strong>Takeaway: </strong>
            {LLD_CHECK.explanation}
          </div>
        )}
      </div>
    </div>
  );
}
