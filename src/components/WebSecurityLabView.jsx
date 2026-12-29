import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Lock,
  Globe,
  Cpu,
} from 'lucide-react';
import { StageCanvas, IsoCubeSVG, FlowBeam } from './AlgoLabVisualPrimitives';
import { InlineText } from '../utils/renderInlineCode';
import {
  SECURITY_DEFENSES,
  API_PROTOCOLS,
  WEB_SECURITY_CHECK,
} from '../data/webSecurityData';

/* ============================================================================
   1. ANIMATED 2.5D OAUTH 2.0 + JWT ACCESS / REFRESH TOKEN HANDSHAKE
   ============================================================================ */
const AUTH_PHASES = [
  {
    step: 0,
    label: '1. Sign In',
    telemetry: 'POST /login · Verified Credentials → Auth Server',
    detail: 'User submits credentials (or OAuth2 PKCE code) over HTTPS TLS. Never store plaintext passwords—verify Argon2/bcrypt hash!',
  },
  {
    step: 1,
    label: '2. Issue Tokens',
    telemetry: 'JWT Access (15m RAM) + HttpOnly Refresh Cookie (7d)',
    detail: 'Auth Server returns a short-lived signed JWT Access Token (kept in memory) plus an HttpOnly, Secure, SameSite cookie for silent refresh.',
  },
  {
    step: 2,
    label: '3. JWT Expires (401)',
    telemetry: 'GET /api/orders → HTTP 401 Token Expired',
    detail: '15 minutes later the Access JWT expires. Even if leaked briefly, the attacker window is tiny—stateless API rejects with HTTP 401.',
  },
  {
    step: 3,
    label: '4. Refresh Rotation ✓',
    telemetry: 'POST /refresh (HttpOnly Cookie) → Fresh JWT + Rotated Cookie!',
    detail: 'Client silently calls /refresh; server validates cookie against DB allowlist, rotates to a NEW refresh token (detecting reuse attacks!), and retries /orders seamlessly.',
  },
];

function OAuthJwtVisualLab() {
  const [phase, setPhase] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setPhase((p) => (p + 1) % 4), 2200);
    return () => clearInterval(t);
  }, [auto]);

  const cur = AUTH_PHASES[phase];

  return (
    <StageCanvas badge="Animated 2.5D OAuth2 & JWT Handshake" telemetry={cur.telemetry}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {AUTH_PHASES.map((p) => (
              <button
                key={p.step}
                type="button"
                onClick={() => {
                  setAuto(false);
                  setPhase(p.step);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                  phase === p.step ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setAuto((a) => !a)}
            className="px-2.5 py-1 rounded-lg ux-card text-[11px] font-bold"
          >
            {auto ? 'Pause' : 'Auto'}
          </button>
        </div>

        <div className="w-full overflow-x-auto">
          <svg viewBox="0 0 600 190" className="w-full min-w-[440px] h-auto select-none">
            <FlowBeam
              d="M 122 92 L 266 92"
              active={phase === 0 || phase === 1 || phase === 3}
              color={phase === 3 ? 'var(--positive-badge)' : 'var(--accent-primary)'}
            />
            <FlowBeam
              d="M 122 126 Q 300 174 472 122"
              active={phase === 2 || phase === 3}
              color={phase === 2 ? 'var(--danger-badge)' : 'var(--positive-badge)'}
            />

            <IsoCubeSVG
              cx={90}
              cy={88}
              w={32}
              h={15}
              depth={20}
              state="active"
              label="BROWSER"
              sublabel={phase >= 1 ? 'JWT + Cookie' : 'Unauth'}
            />
            <IsoCubeSVG
              cx={300}
              cy={88}
              w={34}
              h={16}
              depth={20}
              state={phase === 1 || phase === 3 ? 'positive' : phase === 0 ? 'warn' : 'idle'}
              label="AUTH"
              sublabel={phase === 3 ? 'Rotated ✓' : 'OAuth2/OIDC'}
            />
            <IsoCubeSVG
              cx={506}
              cy={88}
              w={34}
              h={16}
              depth={20}
              state={phase === 2 ? 'danger' : phase === 3 ? 'positive' : 'idle'}
              label="API"
              sublabel={phase === 2 ? '401 Expired' : phase === 3 ? '200 OK ✓' : 'Verify Sig'}
            />
          </svg>
        </div>

        <p className="text-xs ux-text-body leading-relaxed px-1">{cur.detail}</p>
      </div>
    </StageCanvas>
  );
}

/* ============================================================================
   2. ANIMATED BROWSER EVENT LOOP LAB (Call Stack → Microtask → Macrotask)
   ============================================================================ */
const EVENT_LOOP_STEPS = [
  {
    step: 0,
    title: 'Step 1 · Synchronous Call Stack runs `console.log("1: Sync")`',
    stack: 'log("1")',
    micro: 'Empty',
    macro: 'Empty',
    consoleOut: ['1: Sync'],
    activeNode: 'stack',
  },
  {
    step: 1,
    title: 'Step 2 · `setTimeout(..., 0)` registers callback in Macrotask Queue',
    stack: 'setTimeout',
    micro: 'Empty',
    macro: 'cb("2")',
    consoleOut: ['1: Sync'],
    activeNode: 'macro',
  },
  {
    step: 2,
    title: 'Step 3 · `Promise.resolve().then(...)` pushes callback into Microtask Queue',
    stack: 'Promise',
    micro: 'then("3")',
    macro: 'cb("2")',
    consoleOut: ['1: Sync'],
    activeNode: 'micro',
  },
  {
    step: 3,
    title: 'Step 4 · Call Stack finishes synchronous script: `console.log("4: Sync End")`',
    stack: 'log("4")',
    micro: 'then("3")',
    macro: 'cb("2")',
    consoleOut: ['1: Sync', '4: Sync End'],
    activeNode: 'stack',
  },
  {
    step: 4,
    title: 'Step 5 · Event Loop drains ALL Microtasks BEFORE any Macrotask or Paint!',
    stack: 'then("3")',
    micro: 'Drained ✓',
    macro: 'cb("2")',
    consoleOut: ['1: Sync', '4: Sync End', '3: Microtask'],
    activeNode: 'micro',
  },
  {
    step: 5,
    title: 'Step 6 · Finally, Event Loop pulls `setTimeout` from Macrotask Queue!',
    stack: 'cb("2")',
    micro: 'Empty',
    macro: 'Drained ✓',
    consoleOut: ['1: Sync', '4: Sync End', '3: Microtask', '2: Macrotask'],
    activeNode: 'macro',
  },
];

function BrowserEventLoopLab() {
  const [stepIdx, setStepIdx] = useState(0);
  const cur = EVENT_LOOP_STEPS[stepIdx];

  return (
    <StageCanvas badge="Animated Browser Event Loop Lab" telemetry={`STEP ${stepIdx + 1}/6`}>
      <div className="space-y-4">
        {/* Code Snippet + Stepper */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
          <pre className="p-3.5 rounded-xl ux-card text-[11px] font-mono ux-text-main overflow-x-auto leading-relaxed">
            <code>{`console.log('1: Sync');
setTimeout(() => console.log('2: Macrotask'), 0);
Promise.resolve().then(() => console.log('3: Microtask'));
console.log('4: Sync End');`}</code>
          </pre>

          <div className="space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {EVENT_LOOP_STEPS.map((st) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setStepIdx(st.step)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition ${
                    stepIdx === st.step ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
                  }`}
                >
                  #{st.step + 1}
                </button>
              ))}
            </div>
            <div className="p-3 rounded-xl ux-card text-xs font-semibold ux-text-main">
              <InlineText text={cur.title} />
            </div>
            <div className="p-2.5 rounded-xl ux-inset font-mono text-[11px]">
              <span className="ux-text-muted font-bold">Console Output: </span>
              <span className="font-extrabold" style={{ color: 'var(--positive-badge)' }}>
                [{cur.consoleOut.join(' → ')}]
              </span>
            </div>
          </div>
        </div>

        {/* 2.5D Event Loop Stage */}
        <div className="w-full">
          <svg viewBox="0 0 600 185" className="w-full h-auto select-none">
            <FlowBeam
              d="M 270 92 L 138 92"
              active={stepIdx === 4}
              color="var(--positive-badge)"
            />
            <FlowBeam
              d="M 466 92 L 138 130"
              active={stepIdx === 5}
              color="#D97706"
            />

            <IsoCubeSVG
              cx={102}
              cy={86}
              w={38}
              h={16}
              depth={22}
              state={cur.activeNode === 'stack' ? 'active' : 'positive'}
              label={cur.stack}
              sublabel="1. Call Stack"
            />
            <IsoCubeSVG
              cx={304}
              cy={86}
              w={38}
              h={16}
              depth={22}
              state={cur.activeNode === 'micro' ? 'positive' : 'idle'}
              label={cur.micro}
              sublabel="2. Microtask (Promises)"
            />
            <IsoCubeSVG
              cx={500}
              cy={86}
              w={38}
              h={16}
              depth={22}
              state={cur.activeNode === 'macro' ? 'warn' : 'idle'}
              label={cur.macro}
              sublabel="3. Macrotask (Timers)"
            />
          </svg>
        </div>
      </div>
    </StageCanvas>
  );
}

/* ============================================================================
   MAIN CHAPTER 30 VIEW: BACKEND, FRONTEND & API SECURITY
   ============================================================================ */
export default function WebSecurityLabView({
  stepKind, // 'web-auth-security' | 'web-protocols' | 'web-event-loop'
  completedChecks = {},
  onCompleteCheck,
}) {
  const [selectedProtoId, setSelectedProtoId] = useState('grpc');
  const [checkPick, setCheckPick] = useState(null);

  if (stepKind === 'web-auth-security') {
    return (
      <div className="space-y-6 min-w-0">
        <OAuthJwtVisualLab />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {SECURITY_DEFENSES.map((sec) => (
            <div key={sec.name} className="ux-panel p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg ux-badge-primary flex items-center justify-center shrink-0">
                  <Lock className="w-3.5 h-3.5" />
                </span>
                <h3 className="text-sm font-extrabold ux-text-main">{sec.name}</h3>
              </div>
              <div className="p-2.5 rounded-lg ux-inset text-xs ux-text-body">
                <strong style={{ color: 'var(--danger-badge)' }}>Threat: </strong>
                <InlineText text={sec.attack} />
              </div>
              <div className="p-2.5 rounded-lg ux-inset text-xs ux-text-main">
                <strong style={{ color: 'var(--positive-badge)' }}>Production Defense: </strong>
                <InlineText text={sec.fix} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stepKind === 'web-protocols') {
    const proto = API_PROTOCOLS.find((p) => p.id === selectedProtoId) || API_PROTOCOLS[0];

    return (
      <div className="space-y-6 min-w-0">
        <StageCanvas badge="API Communication Protocol Lab" telemetry={proto.packetLabel}>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {API_PROTOCOLS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedProtoId(p.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    p.id === selectedProtoId ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>

            <div className="w-full">
              <svg viewBox="0 0 600 175" className="w-full h-auto select-none">
                <FlowBeam
                  d="M 134 78 L 462 78"
                  active
                  color="var(--accent-primary)"
                  width={proto.id === 'grpc' ? 3.5 : 2.4}
                />
                {proto.id === 'ws' && (
                  <FlowBeam d="M 462 104 L 134 104" active color="var(--positive-badge)" width={2.8} />
                )}

                <IsoCubeSVG cx={96} cy={80} w={36} h={16} depth={20} state="active" label="CLIENT" sublabel="App / Svc" />
                <IsoCubeSVG
                  cx={300}
                  cy={80}
                  w={42}
                  h={17}
                  depth={20}
                  state={proto.id === 'grpc' || proto.id === 'ws' ? 'positive' : 'warn'}
                  label={proto.id.toUpperCase()}
                  sublabel={proto.transport.split('·')[0].trim()}
                />
                <IsoCubeSVG cx={502} cy={80} w={36} h={16} depth={20} state="positive" label="SERVER" sublabel="Backend" />
              </svg>
            </div>
          </div>
        </StageCanvas>

        <div className="ux-panel p-5 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
              <h3 className="text-base sm:text-lg font-extrabold ux-text-main">{proto.name}</h3>
            </div>
            <span className="px-2.5 py-1 rounded-lg ux-badge-primary text-[11px] font-mono font-bold">
              {proto.transport}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl ux-inset space-y-1">
              <div className="font-mono font-extrabold" style={{ color: 'var(--positive-badge)' }}>
                Superpower
              </div>
              <p className="ux-text-body leading-relaxed">{proto.strength}</p>
            </div>
            <div className="p-3.5 rounded-xl ux-inset space-y-1">
              <div className="font-mono font-extrabold" style={{ color: '#D97706' }}>
                Key Trade-Off
              </div>
              <p className="ux-text-body leading-relaxed">{proto.tradeoff}</p>
            </div>
            <div className="p-3.5 rounded-xl ux-inset space-y-1">
              <div className="font-mono font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                Best Interview Pick
              </div>
              <p className="ux-text-main leading-relaxed">{proto.bestFor}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // STEP 3: BROWSER EVENT LOOP + READINESS CHECK
  const isMastered = !!completedChecks['track-web-security'];

  return (
    <div className="space-y-6 min-w-0">
      <BrowserEventLoopLab />

      <div className="ux-panel p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div
            className="text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5"
            style={{ color: 'var(--accent-primary)' }}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Web Security &amp; Runtime Check (+50 XP)</span>
          </div>
          {isMastered && (
            <span className="text-xs font-bold" style={{ color: 'var(--positive-badge)' }}>
              ✓ Mastered
            </span>
          )}
        </div>

        <h4 className="text-sm sm:text-base font-extrabold ux-text-main">
          <InlineText text={WEB_SECURITY_CHECK.question} />
        </h4>

        <div className="space-y-2">
          {WEB_SECURITY_CHECK.options.map((opt) => {
            const picked = checkPick === opt.id;
            const show = picked || (isMastered && opt.correct);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setCheckPick(opt.id);
                  if (opt.correct && onCompleteCheck) onCompleteCheck('track-web-security', 50);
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
            <strong>Security Takeaway: </strong>
            <InlineText text={WEB_SECURITY_CHECK.explanation} />
          </div>
        )}
      </div>
    </div>
  );
}
