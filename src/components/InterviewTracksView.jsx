import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Zap,
  Database,
  Server,
  Layers,
  Cpu,
  Sparkles,
  Container,
} from 'lucide-react';
import { StageCanvas, IsoCubeSVG, FlowBeam } from './AlgoLabVisualPrimitives';
import { InlineText } from '../utils/renderInlineCode';
import {
  SYSTEM_DESIGN_DATA,
  CORE_CS_SQL_DATA,
  AI_DEVOPS_DATA,
} from '../data/interviewTracksData';
import {
  ConsistentHashingLab,
  TokenBucketRateLimiterLab,
  BackOfEnvelopeEstimator,
  DeadlockAndLruPagingLab,
  ReActAgentAndAttentionLab,
  CanaryAndDockerCacheLab,
  SreObservabilityAndSloLab,
} from './InterviewDeepLabs';

/* ============================================================================
   REUSABLE TRACK MASTERY CHECK CARD
   ============================================================================ */
function TrackMasteryCheck({ check, checkKey, completedChecks = {}, onCompleteCheck }) {
  const [selectedId, setSelectedId] = useState(null);
  const isAlreadyMastered = !!completedChecks[checkKey];

  const handlePick = (opt) => {
    setSelectedId(opt.id);
    if (opt.correct && onCompleteCheck) {
      onCompleteCheck(checkKey, 50);
    }
  };

  const pickedOpt = check.options.find((o) => o.id === selectedId);

  return (
    <div className="ux-panel p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="text-[11px] font-mono font-bold uppercase tracking-wider"
          style={{ color: 'var(--accent-primary)' }}
        >
          Interview Readiness Check (+50 XP)
        </div>
        {isAlreadyMastered && (
          <span
            className="inline-flex items-center gap-1 text-xs font-bold"
            style={{ color: 'var(--positive-badge)' }}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Mastered</span>
          </span>
        )}
      </div>

      <h3 className="text-sm sm:text-base font-extrabold ux-text-main leading-snug">
        <InlineText text={check.question} />
      </h3>

      <div className="space-y-2">
        {check.options.map((opt) => {
          const isSelected = selectedId === opt.id;
          const showResult = isSelected || (isAlreadyMastered && opt.correct);
          const borderStyle = showResult
            ? {
                borderColor: opt.correct
                  ? 'var(--positive-badge)'
                  : 'var(--danger-badge)',
              }
            : undefined;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handlePick(opt)}
              className="w-full p-3.5 rounded-xl ux-inset-interactive text-left text-xs sm:text-sm flex items-start justify-between gap-3 border transition"
              style={borderStyle}
            >
              <span className="ux-text-main leading-relaxed"><InlineText text={opt.text} /></span>
              {showResult &&
                (opt.correct ? (
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--positive-badge)' }}
                  />
                ) : (
                  <XCircle
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--danger-badge)' }}
                  />
                ))}
            </button>
          );
        })}
      </div>

      {(pickedOpt || isAlreadyMastered) && (
        <div className="rounded-xl ux-editorial-quote px-4 py-3 text-xs sm:text-sm ux-text-main leading-relaxed">
          <strong style={{ color: 'var(--accent-primary)' }}>Why this matters: </strong>
          <InlineText text={check.explanation} />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   CH. 26 ANIMATED LAB: LOAD BALANCER → REDIS CACHE → SHARDED DB + KAFKA QUEUE
   ============================================================================ */
function SystemDesignArchLab() {
  const [mode, setMode] = useState('hit'); // 'hit' | 'miss' | 'spike'

  const telemetry =
    mode === 'hit'
      ? 'REDIS CACHE HIT · ~2ms latency · 0 DB disk reads'
      : mode === 'miss'
      ? 'CACHE MISS → SHARD DB READ → BACKFILL REDIS · ~45ms'
      : 'ASYNC KAFKA QUEUE · Traffic spike buffered · 0 dropped writes';

  return (
    <StageCanvas badge="Animated 2.5D Architecture Lab" telemetry={telemetry}>
      <div className="space-y-4">
        {/* Interactive Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'hit', label: '⚡ Cache Hit (2ms)', icon: Zap },
            { id: 'miss', label: '💾 Cache Miss (45ms)', icon: Database },
            { id: 'spike', label: '🚀 Async Spike (Kafka)', icon: Layers },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                mode === m.id ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* 2.5D Isometric SVG Stage */}
        <div className="w-full">
          <svg
            viewBox="0 0 640 245"
            className="w-full max-w-full h-auto select-none"
            role="img"
            aria-label="Interactive System Design Architecture diagram"
          >
            {/* Animated Flow Connectors */}
            <FlowBeam d="M 88 122 L 195 122" active color="var(--accent-primary)" />
            <FlowBeam d="M 245 122 L 348 122" active color="var(--accent-primary)" />

            {/* App → Redis Cache */}
            <FlowBeam
              d="M 392 108 L 490 66"
              active={mode === 'hit' || mode === 'miss'}
              color={mode === 'hit' ? 'var(--positive-badge)' : '#D97706'}
            />

            {/* App → Sharded DB */}
            <FlowBeam
              d="M 395 124 L 542 124"
              active={mode === 'miss'}
              color="var(--accent-primary)"
            />

            {/* App → Kafka Queue → DB */}
            <FlowBeam
              d="M 392 138 L 485 186"
              active={mode === 'spike'}
              color="#D97706"
            />
            <FlowBeam
              d="M 520 176 L 560 144"
              active={mode === 'spike'}
              color="var(--positive-badge)"
            />

            {/* Return Response Pulse on Cache Hit */}
            {mode === 'hit' && (
              <motion.circle
                cx={64}
                cy={122}
                r="5"
                fill="var(--positive-badge)"
                initial={{ cx: 64, cy: 122 }}
                animate={{
                  cx: [64, 220, 370, 514, 370, 64],
                  cy: [122, 122, 122, 58, 122, 122],
                }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
            {mode === 'miss' && (
              <motion.circle
                cx={64}
                cy={122}
                r="5"
                fill="var(--accent-primary)"
                initial={{ cx: 64, cy: 122 }}
                animate={{
                  cx: [64, 220, 370, 514, 370, 566, 514],
                  cy: [122, 122, 122, 58, 122, 124, 58],
                }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
            {mode === 'spike' && (
              <motion.circle
                cx={64}
                cy={122}
                r="5"
                fill="#D97706"
                initial={{ cx: 64, cy: 122 }}
                animate={{
                  cx: [64, 220, 370, 504, 566],
                  cy: [122, 122, 122, 190, 124],
                }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}

            {/* Isometric 3D Cubes */}
            <IsoCubeSVG
              cx={64}
              cy={116}
              w={28}
              h={14}
              depth={20}
              state="active"
              label="USER"
              sublabel="Client Req"
            />
            <IsoCubeSVG
              cx={220}
              cy={116}
              w={30}
              h={15}
              depth={20}
              state="active"
              label="L7 LB"
              sublabel="TLS + Route"
            />
            <IsoCubeSVG
              cx={370}
              cy={116}
              w={30}
              h={15}
              depth={20}
              state="active"
              label="API"
              sublabel="Stateless App"
            />

            {/* Right Tier: Redis / Sharded DB / Kafka */}
            <IsoCubeSVG
              cx={514}
              cy={54}
              w={30}
              h={14}
              depth={16}
              state={mode === 'hit' ? 'positive' : mode === 'miss' ? 'warn' : 'ghost'}
              label="REDIS"
              sublabel={mode === 'hit' ? 'HIT! 2ms' : mode === 'miss' ? 'MISS → Fill' : 'Idle'}
            />
            <IsoCubeSVG
              cx={566}
              cy={122}
              w={30}
              h={14}
              depth={18}
              state={mode === 'miss' ? 'active' : mode === 'spike' ? 'positive' : 'idle'}
              label="DB"
              sublabel={mode === 'miss' ? 'Disk 45ms' : mode === 'spike' ? 'Steady Write' : 'Protected'}
            />
            <IsoCubeSVG
              cx={504}
              cy={188}
              w={30}
              h={14}
              depth={16}
              state={mode === 'spike' ? 'warn' : 'ghost'}
              label="KAFKA"
              sublabel={mode === 'spike' ? 'Async Buffer' : 'Standby'}
            />
          </svg>
        </div>

        <p className="text-xs ux-text-body leading-relaxed px-1">
          {mode === 'hit' && (
            <>
              <strong style={{ color: 'var(--positive-badge)' }}>Cache Hit: </strong>
              80% of production reads hit hot keys in Redis RAM (~2ms), shielding your database shards from ever seeing the load!
            </>
          )}
          {mode === 'miss' && (
            <>
              <strong style={{ color: 'var(--accent-primary)' }}>Cache-Aside Miss: </strong>
              Redis misses, API queries the consistent-hashed DB shard (~45ms), writes the result back to Redis with a TTL, and returns!
            </>
          )}
          {mode === 'spike' && (
            <>
              <strong style={{ color: '#D97706' }}>Backpressure via Message Queue: </strong>
              When 100k writes/sec hit at once, API acknowledges immediately into Kafka so background workers drain writes to DB at a safe rate.
            </>
          )}
        </p>
      </div>
    </StageCanvas>
  );
}

/* ============================================================================
   CH. 27 ANIMATED LAB: TCP 3-WAY HANDSHAKE & B+ TREE INDEX VS FULL SCAN
   ============================================================================ */
function CoreCsVisualLab() {
  const [demo, setDemo] = useState('tcp'); // 'tcp' | 'btree'
  const [tcpStep, setTcpStep] = useState(1); // 0..3
  const [autoPlay, setAutoPlay] = useState(true);
  const [useIndex, setUseIndex] = useState(true);

  useEffect(() => {
    if (demo !== 'tcp' || !autoPlay) return;
    const t = setInterval(() => {
      setTcpStep((s) => (s >= 3 ? 1 : s + 1));
    }, 1800);
    return () => clearInterval(t);
  }, [demo, autoPlay]);

  const tcpMeta = [
    { badge: 'IDLE', msg: 'Socket closed — waiting to open reliable TCP stream.' },
    { badge: '1. SYN (seq=100)', msg: 'Client sends SYN packet requesting connection & initial sequence number.' },
    { badge: '2. SYN-ACK (ack=101, seq=300)', msg: 'Server acknowledges Client seq+1 and sends its own SYN sequence number.' },
    { badge: '3. ACK (ack=301) · ESTABLISHED', msg: 'Client confirms Server seq+1 — full-duplex reliable TCP stream is LIVE!' },
  ][tcpStep];

  return (
    <StageCanvas
      badge={demo === 'tcp' ? 'TCP 3-Way Handshake Lab' : 'DBMS B+ Tree Index Lab'}
      telemetry={
        demo === 'tcp'
          ? tcpMeta.badge
          : useIndex
          ? 'B+ TREE SEEK: 3 Disk Pages · O(log N)'
          : 'FULL TABLE SCAN: 8 Disk Pages · O(N)'
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDemo('tcp')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                demo === 'tcp' ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
              }`}
            >
              🌐 TCP 3-Way Handshake
            </button>
            <button
              type="button"
              onClick={() => setDemo('btree')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                demo === 'btree' ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
              }`}
            >
              🌲 B+ Tree vs Full Scan
            </button>
          </div>

          {demo === 'tcp' ? (
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((step) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => {
                    setAutoPlay(false);
                    setTcpStep(step);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold ${
                    tcpStep === step ? 'ux-badge-primary' : 'ux-card'
                  }`}
                >
                  {step === 1 ? 'SYN' : step === 2 ? 'SYN-ACK' : 'ACK'}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setAutoPlay((a) => !a)}
                className="px-2.5 py-1 rounded-lg ux-card text-[11px] font-bold"
              >
                {autoPlay ? 'Pause' : 'Auto'}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setUseIndex(true)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  useIndex ? 'ux-badge-primary' : 'ux-card'
                }`}
              >
                B+ Tree Index (3 hops)
              </button>
              <button
                type="button"
                onClick={() => setUseIndex(false)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  !useIndex ? 'ux-badge-primary' : 'ux-card'
                }`}
              >
                No Index / Full Scan (8 reads)
              </button>
            </div>
          )}
        </div>

        {demo === 'tcp' ? (
          <div className="w-full">
            <svg viewBox="0 0 600 185" className="w-full h-auto select-none">
              <FlowBeam
                d="M 140 62 L 456 62"
                active={tcpStep === 1}
                color="var(--accent-primary)"
              />
              <FlowBeam
                d="M 456 96 L 140 96"
                active={tcpStep === 2}
                color="#D97706"
              />
              <FlowBeam
                d="M 140 130 L 456 130"
                active={tcpStep === 3}
                color="var(--positive-badge)"
              />

              {/* Animated Moving Packet Pill */}
              <motion.g
                key={tcpStep}
                initial={{
                  x: tcpStep === 2 ? 410 : 155,
                  y: tcpStep === 1 ? 47 : tcpStep === 2 ? 81 : 115,
                  opacity: 0.4,
                }}
                animate={{
                  x: tcpStep === 2 ? 175 : 375,
                  y: tcpStep === 1 ? 47 : tcpStep === 2 ? 81 : 115,
                  opacity: 1,
                }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              >
                <rect
                  width="92"
                  height="26"
                  rx="8"
                  fill={
                    tcpStep === 1
                      ? 'var(--accent-primary)'
                      : tcpStep === 2
                      ? '#D97706'
                      : 'var(--positive-badge)'
                  }
                />
                <text
                  x="46"
                  y="16.5"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {tcpStep === 1 ? 'SYN →' : tcpStep === 2 ? '← SYN-ACK' : 'ACK ✓'}
                </text>
              </motion.g>

              <IsoCubeSVG
                cx={92}
                cy={88}
                w={36}
                h={18}
                depth={26}
                state={tcpStep === 3 ? 'positive' : 'active'}
                label="CLIENT"
                sublabel={tcpStep === 3 ? 'ESTABLISHED' : 'SYN_SENT'}
              />
              <IsoCubeSVG
                cx={508}
                cy={88}
                w={36}
                h={18}
                depth={26}
                state={tcpStep === 3 ? 'positive' : tcpStep === 2 ? 'warn' : 'idle'}
                label="SERVER"
                sublabel={tcpStep === 3 ? 'ESTABLISHED' : tcpStep === 2 ? 'SYN_RCVD' : 'LISTEN'}
              />
            </svg>
            <p className="text-xs ux-text-body px-1 mt-1">{tcpMeta.msg}</p>
          </div>
        ) : (
          <div className="w-full">
            <svg viewBox="0 0 620 220" className="w-full h-auto select-none">
              {useIndex ? (
                <>
                  {/* B+ Tree Root -> Internal -> Leaf */}
                  <FlowBeam d="M 310 56 L 195 108" active={false} />
                  <FlowBeam d="M 310 56 L 425 108" active color="var(--accent-primary)" />
                  <FlowBeam d="M 425 128 L 360 170" active={false} />
                  <FlowBeam d="M 425 128 L 495 170" active color="var(--positive-badge)" />

                  <IsoCubeSVG
                    cx={310}
                    cy={38}
                    w={34}
                    h={14}
                    depth={14}
                    state="active"
                    label="ROOT 50"
                    sublabel="Hop 1 (67 > 50)"
                  />
                  <IsoCubeSVG
                    cx={195}
                    cy={106}
                    w={30}
                    h={13}
                    depth={14}
                    state="ghost"
                    label="10..49"
                    sublabel="Skipped!"
                  />
                  <IsoCubeSVG
                    cx={425}
                    cy={106}
                    w={30}
                    h={13}
                    depth={14}
                    state="active"
                    label="50..90"
                    sublabel="Hop 2"
                  />
                  <IsoCubeSVG
                    cx={360}
                    cy={170}
                    w={26}
                    h={12}
                    depth={12}
                    state="ghost"
                    label="51..64"
                    sublabel="Skipped"
                  />
                  <IsoCubeSVG
                    cx={495}
                    cy={170}
                    w={30}
                    h={13}
                    depth={14}
                    state="positive"
                    label="ID=67"
                    sublabel="Hop 3: FOUND!"
                  />
                </>
              ) : (
                <>
                  {/* Full Table Scan across 8 consecutive blocks */}
                  {[12, 24, 33, 41, 52, 59, 63, 67].map((val, i) => {
                    const cx = 56 + i * 72;
                    return (
                      <IsoCubeSVG
                        key={val}
                        cx={cx}
                        cy={108}
                        w={24}
                        h={12}
                        depth={18}
                        state={val === 67 ? 'positive' : 'danger'}
                        label={String(val)}
                        sublabel={`Scan #${i + 1}`}
                      />
                    );
                  })}
                </>
              )}
            </svg>
            <p className="text-xs ux-text-body px-1 mt-1">
              {useIndex
                ? 'Searching for user_id = 67 via B+ Tree skips entire subtrees — finding 1 row among 10 Million takes just ~3–4 disk page hops!'
                : 'Without an index (or when violating the leftmost-prefix rule), the database engine must load and scan EVERY disk page in O(N).'}
            </p>
          </div>
        )}
      </div>
    </StageCanvas>
  );
}

/* ============================================================================
   CH. 27 INTERACTIVE SQL JOIN PLAYGROUND
   ============================================================================ */
const SAMPLE_CUSTOMERS = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Carol' },
];
const SAMPLE_ORDERS = [
  { oid: 101, cid: 1, amt: '$85' },
  { oid: 102, cid: 2, amt: '$40' },
  { oid: 103, cid: 4, amt: '$120' },
];

function SqlJoinPlayground() {
  const [joinType, setJoinType] = useState('LEFT');

  const rows = (() => {
    if (joinType === 'INNER') {
      return [
        { c: '1 · Alice', o: '101 ($85)', type: 'match' },
        { c: '2 · Bob', o: '102 ($40)', type: 'match' },
      ];
    }
    if (joinType === 'LEFT') {
      return [
        { c: '1 · Alice', o: '101 ($85)', type: 'match' },
        { c: '2 · Bob', o: '102 ($40)', type: 'match' },
        { c: '3 · Carol', o: 'NULL', type: 'null' },
      ];
    }
    if (joinType === 'RIGHT') {
      return [
        { c: '1 · Alice', o: '101 ($85)', type: 'match' },
        { c: '2 · Bob', o: '102 ($40)', type: 'match' },
        { c: 'NULL', o: '103 ($120)', type: 'null' },
      ];
    }
    if (joinType === 'FULL') {
      return [
        { c: '1 · Alice', o: '101 ($85)', type: 'match' },
        { c: '2 · Bob', o: '102 ($40)', type: 'match' },
        { c: '3 · Carol', o: 'NULL', type: 'null' },
        { c: 'NULL', o: '103 ($120)', type: 'null' },
      ];
    }
    // LEFT ANTI
    return [{ c: '3 · Carol', o: 'NULL (filtered!)', type: 'anti' }];
  })();

  return (
    <div className="ux-panel p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div
            className="text-[11px] font-mono font-bold uppercase tracking-wider"
            style={{ color: 'var(--accent-primary)' }}
          >
            Interactive SQL JOIN Visualizer
          </div>
          <h3 className="text-sm sm:text-base font-extrabold ux-text-main">
            See Exactly Which Rows Survive Each JOIN
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'INNER', label: 'INNER' },
            { id: 'LEFT', label: 'LEFT' },
            { id: 'RIGHT', label: 'RIGHT' },
            { id: 'FULL', label: 'FULL OUTER' },
            { id: 'ANTI', label: 'LEFT ANTI (Zero Orders)' },
          ].map((j) => (
            <button
              key={j.id}
              type="button"
              onClick={() => setJoinType(j.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition ${
                joinType === j.id ? 'ux-btn-primary' : 'ux-inset-interactive'
              }`}
            >
              {j.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Table A: Customers */}
        <div className="p-3 rounded-xl ux-inset space-y-1.5">
          <div className="text-[11px] font-mono font-bold ux-text-muted">
            Table A: customers (id, name)
          </div>
          {SAMPLE_CUSTOMERS.map((c) => {
            const highlighted =
              (joinType === 'ANTI' && c.id === 3) ||
              (joinType !== 'ANTI' &&
                (c.id <= 2 || joinType === 'LEFT' || joinType === 'FULL'));
            return (
              <div
                key={c.id}
                className="px-2.5 py-1.5 rounded-lg ux-card text-xs font-mono flex justify-between"
                style={{ opacity: highlighted ? 1 : 0.4 }}
              >
                <span>id={c.id}</span>
                <span className="font-bold ux-text-main">{c.name}</span>
              </div>
            );
          })}
        </div>

        {/* Table B: Orders */}
        <div className="p-3 rounded-xl ux-inset space-y-1.5">
          <div className="text-[11px] font-mono font-bold ux-text-muted">
            Table B: orders (oid, cid, amt)
          </div>
          {SAMPLE_ORDERS.map((o) => {
            const highlighted =
              joinType !== 'ANTI' &&
              (o.cid <= 2 || joinType === 'RIGHT' || joinType === 'FULL');
            return (
              <div
                key={o.oid}
                className="px-2.5 py-1.5 rounded-lg ux-card text-xs font-mono flex justify-between"
                style={{ opacity: highlighted ? 1 : 0.4 }}
              >
                <span>cid={o.cid}</span>
                <span className="font-bold ux-text-main">{o.amt}</span>
              </div>
            );
          })}
        </div>

        {/* Live Output Result */}
        <div className="p-3 rounded-xl ux-inset space-y-1.5">
          <div
            className="text-[11px] font-mono font-bold"
            style={{ color: 'var(--positive-badge)' }}
          >
            Result ({rows.length} rows)
          </div>
          {rows.map((r, i) => (
            <motion.div
              key={`${joinType}-${i}`}
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              className="px-2.5 py-1.5 rounded-lg ux-card text-xs font-mono flex justify-between gap-2"
            >
              <span
                className="font-bold"
                style={{ color: r.c === 'NULL' ? '#D97706' : 'var(--text-main)' }}
              >
                {r.c}
              </span>
              <span
                className="font-bold"
                style={{
                  color: r.o.startsWith('NULL')
                    ? '#D97706'
                    : 'var(--positive-badge)',
                }}
              >
                {r.o}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   CH. 28 ANIMATED LAB 1: LLM + RAG VECTOR SEARCH PIPELINE
   ============================================================================ */
function RagPipelineVisualLab() {
  const [ragEnabled, setRagEnabled] = useState(true);

  return (
    <StageCanvas
      badge="Animated 2.5D LLM & RAG Lab"
      telemetry={
        ragEnabled
          ? 'RAG GROUNDED · Cosine Top-3 Chunks Injected · Cited [Doc #14]'
          : 'PLAIN LLM · No Private Context · Hallucination Risk ⚠'
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRagEnabled(true)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              ragEnabled ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
            }`}
          >
            ✓ Grounded RAG Pipeline
          </button>
          <button
            type="button"
            onClick={() => setRagEnabled(false)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              !ragEnabled ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
            }`}
          >
            ⚠ Plain LLM (No Retrieval)
          </button>
        </div>

        <div className="w-full">
          <svg viewBox="0 0 640 210" className="w-full h-auto select-none">
            {ragEnabled ? (
              <>
                <FlowBeam d="M 88 106 L 178 106" active color="var(--accent-primary)" />
                <FlowBeam d="M 228 106 L 312 106" active color="var(--accent-primary)" />
                <FlowBeam d="M 362 106 L 444 106" active color="var(--positive-badge)" />
                <FlowBeam d="M 494 106 L 566 106" active color="var(--positive-badge)" />
                <motion.circle
                  cx={64}
                  cy={106}
                  r="5"
                  fill="var(--positive-badge)"
                  initial={{ cx: 64 }}
                  animate={{ cx: [64, 202, 336, 468, 586] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              </>
            ) : (
              <>
                <FlowBeam d="M 88 106 Q 270 30 444 106" active color="var(--danger-badge)" />
                <FlowBeam d="M 494 106 L 566 106" active color="var(--danger-badge)" />
              </>
            )}

            <IsoCubeSVG
              cx={64}
              cy={100}
              w={26}
              h={13}
              depth={18}
              state="active"
              label="QUERY"
              sublabel="User Prompt"
            />
            <IsoCubeSVG
              cx={202}
              cy={100}
              w={28}
              h={13}
              depth={18}
              state={ragEnabled ? 'active' : 'ghost'}
              label="EMBED"
              sublabel="768-dim Vec"
            />
            <IsoCubeSVG
              cx={336}
              cy={100}
              w={30}
              h={14}
              depth={18}
              state={ragEnabled ? 'positive' : 'ghost'}
              label="HNSW"
              sublabel="Top-K Docs"
            />
            <IsoCubeSVG
              cx={468}
              cy={100}
              w={28}
              h={14}
              depth={18}
              state={ragEnabled ? 'active' : 'danger'}
              label="LLM"
              sublabel={ragEnabled ? 'KV-Cache' : 'Guessing!'}
            />
            <IsoCubeSVG
              cx={586}
              cy={100}
              w={26}
              h={13}
              depth={18}
              state={ragEnabled ? 'positive' : 'danger'}
              label={ragEnabled ? 'CITED' : 'RISK'}
              sublabel={ragEnabled ? 'Verified ✓' : 'Hallucinated'}
            />
          </svg>
        </div>

        <p className="text-xs ux-text-body px-1 leading-relaxed">
          {ragEnabled
            ? 'RAG converts the user query to an embedding vector, retrieves the Top-K internal documents via HNSW + Cross-Encoder Reranking, and grounds the LLM answer with verifiable citations.'
            : 'Without retrieval, the LLM relies solely on stale pre-training weights — risking plausible-sounding hallucinations on private or recent facts!'}
        </p>
      </div>
    </StageCanvas>
  );
}

/* ============================================================================
   CH. 28 ANIMATED LAB 2: KUBERNETES ZERO-DOWNTIME ROLLOUT & AUTO-ROLLBACK
   ============================================================================ */
function KubernetesRolloutLab() {
  const [stage, setStage] = useState('healthy'); // 'build' | 'healthy' | 'rollback'

  return (
    <StageCanvas
      badge="Animated CI/CD & Kubernetes Rollout Lab"
      telemetry={
        stage === 'build'
          ? 'CI PIPELINE · Multi-Stage Docker Build & Unit Tests'
          : stage === 'healthy'
          ? 'READINESS 200 OK · Zero-Downtime Traffic Shift to Pod v2'
          : 'READINESS FAILED (500) · Auto-Rollback Keeps Traffic on Pod v1!'
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setStage('build')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              stage === 'build' ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
            }`}
          >
            1. CI &amp; Docker Build
          </button>
          <button
            type="button"
            onClick={() => setStage('healthy')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              stage === 'healthy' ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
            }`}
          >
            2. Healthy Rolling Update
          </button>
          <button
            type="button"
            onClick={() => setStage('rollback')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              stage === 'rollback' ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
            }`}
          >
            3. Buggy Pod v2 → Safe Rollback
          </button>
        </div>

        <div className="w-full">
          <svg viewBox="0 0 640 220" className="w-full h-auto select-none">
            <FlowBeam d="M 90 110 L 185 110" active color="var(--accent-primary)" />
            <FlowBeam
              d="M 240 110 L 340 110"
              active={stage !== 'build'}
              color="var(--accent-primary)"
            />

            {/* K8s Service → Pod v1 */}
            <FlowBeam
              d="M 392 98 L 510 62"
              active={stage !== 'healthy'}
              color="var(--positive-badge)"
            />
            {/* K8s Service → Pod v2 */}
            <FlowBeam
              d="M 392 122 L 510 164"
              active={stage === 'healthy'}
              color={stage === 'rollback' ? 'var(--danger-badge)' : 'var(--positive-badge)'}
            />

            <IsoCubeSVG
              cx={66}
              cy={104}
              w={26}
              h={13}
              depth={18}
              state="active"
              label="GIT"
              sublabel="PR Merge"
            />
            <IsoCubeSVG
              cx={212}
              cy={104}
              w={28}
              h={14}
              depth={18}
              state={stage === 'build' ? 'warn' : 'positive'}
              label="DOCKER"
              sublabel={stage === 'build' ? 'Building...' : 'Image v2'}
            />
            <IsoCubeSVG
              cx={366}
              cy={104}
              w={30}
              h={14}
              depth={18}
              state="active"
              label="K8S SVC"
              sublabel="Traffic LB"
            />

            <IsoCubeSVG
              cx={534}
              cy={56}
              w={30}
              h={14}
              depth={16}
              state={stage === 'healthy' ? 'ghost' : 'positive'}
              label="POD v1"
              sublabel={stage === 'healthy' ? 'Drained ✓' : '100% Traffic'}
            />
            <IsoCubeSVG
              cx={534}
              cy={162}
              w={30}
              h={14}
              depth={16}
              state={
                stage === 'build'
                  ? 'idle'
                  : stage === 'healthy'
                  ? 'positive'
                  : 'danger'
              }
              label="POD v2"
              sublabel={
                stage === 'build'
                  ? 'Pending'
                  : stage === 'healthy'
                  ? 'Ready 200 ✓'
                  : 'Probe 500 ✗'
              }
            />
          </svg>
        </div>

        <p className="text-xs ux-text-body px-1 leading-relaxed">
          {stage === 'build' &&
            'CI runs automated unit tests, security scans, and creates a tiny distroless multi-stage Docker container image.'}
          {stage === 'healthy' &&
            'Kubernetes starts Pod v2, waits for its Readiness Probe to return HTTP 200, shifts live Service traffic seamlessly, and gracefully drains Pod v1 (0 downtime!).'}
          {stage === 'rollback' &&
            'When Pod v2 fails its Readiness Probe (HTTP 500), Kubernetes NEVER routes live user requests to it—keeping 100% traffic safe on Pod v1 until rolled back!'}
        </p>
      </div>
    </StageCanvas>
  );
}

/* ============================================================================
   MAIN INTERVIEW TRACKS VIEW (Chapters 26, 27, 28)
   ============================================================================ */
export default function InterviewTracksView({
  track, // 'system-design' | 'core-cs-sql' | 'ai-devops'
  stepKind, // 'sd-arch' | 'sd-cases' | 'sd-tradeoffs' | 'cs-pillars' | 'sql-sheet' | 'cs-check' | 'ai-rag' | 'devops-k8s' | 'ai-check'
  completedChecks = {},
  onCompleteCheck,
}) {
  const [selectedCaseIdx, setSelectedCaseIdx] = useState(0);
  const [showAllCases, setShowAllCases] = useState(false);
  const [copiedSqlIdx, setCopiedSqlIdx] = useState(null);
  const [sqlCat, setSqlCat] = useState('All');

  const handleCopySql = (sql, idx) => {
    navigator.clipboard?.writeText(sql).catch(() => {});
    setCopiedSqlIdx(idx);
    setTimeout(() => setCopiedSqlIdx((cur) => (cur === idx ? null : cur)), 1800);
  };

  // =========================================================================
  // CHAPTER 26: SYSTEM DESIGN ARCHITECTURE
  // =========================================================================
  if (track === 'system-design') {
    if (stepKind === 'sd-arch') {
      return (
        <div className="space-y-6 min-w-0">
          <SystemDesignArchLab />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {SYSTEM_DESIGN_DATA.buildingBlocks.map((block, idx) => (
              <div key={idx} className="ux-panel p-4 sm:p-5 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg ux-badge-primary flex items-center justify-center shrink-0">
                    <Server className="w-3.5 h-3.5" />
                  </span>
                  <h3 className="text-sm font-extrabold ux-text-main">{block.name}</h3>
                </div>
                <p className="text-xs ux-text-body leading-relaxed">{block.role}</p>
                <div className="rounded-lg ux-inset px-3 py-2 text-[11px] ux-text-main">
                  <strong style={{ color: 'var(--accent-primary)' }}>Interview Tip: </strong>
                  {block.tip}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stepKind === 'sd-hashing-ratelimit') {
      return (
        <div className="space-y-6 min-w-0">
          <ConsistentHashingLab />
          <TokenBucketRateLimiterLab />
        </div>
      );
    }

    if (stepKind === 'sd-estimator') {
      return (
        <div className="space-y-6 min-w-0">
          <BackOfEnvelopeEstimator />
        </div>
      );
    }

    if (stepKind === 'sd-cases') {
      const visibleCases = showAllCases
        ? SYSTEM_DESIGN_DATA.caseStudies
        : [SYSTEM_DESIGN_DATA.caseStudies[selectedCaseIdx]];

      return (
        <div className="space-y-5 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {SYSTEM_DESIGN_DATA.caseStudies.map((cs, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setShowAllCases(false);
                    setSelectedCaseIdx(idx);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    !showAllCases && selectedCaseIdx === idx
                      ? 'ux-btn-primary'
                      : 'ux-inset-interactive'
                  }`}
                >
                  {cs.title.split('(')[0].trim()}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowAllCases((v) => !v)}
              className="px-3 py-1.5 rounded-xl ux-card text-xs font-bold hover:opacity-85"
            >
              {showAllCases ? 'Focus Single Blueprint' : `View All ${SYSTEM_DESIGN_DATA.caseStudies.length} Side-by-Side`}
            </button>
          </div>

          <div className="space-y-4">
            {visibleCases.map((cs, idx) => {
              const hops = cs.architecture.split('→').map((s) => s.trim());
              return (
                <motion.div
                  key={cs.title}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="ux-panel p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-extrabold ux-text-main">
                      {cs.title}
                    </h3>
                    <span className="px-2.5 py-1 rounded-lg ux-badge-primary text-[11px] font-mono font-bold">
                      {cs.scale}
                    </span>
                  </div>

                  {/* Visual Pipeline Hops */}
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider ux-text-muted">
                      Request / Data Pipeline
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {hops.map((hop, hIdx) => (
                        <React.Fragment key={hIdx}>
                          <span className="px-3 py-1.5 rounded-xl ux-inset text-xs font-semibold ux-text-main">
                            {hop}
                          </span>
                          {hIdx < hops.length - 1 && (
                            <span
                              className="font-mono font-extrabold text-xs"
                              style={{ color: 'var(--accent-primary)' }}
                            >
                              →
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl ux-editorial-quote px-4 py-3 text-xs sm:text-sm ux-text-main leading-relaxed">
                    <strong style={{ color: 'var(--accent-primary)' }}>
                      Winning Architecture Insight:{' '}
                    </strong>
                    <InlineText text={cs.keyInsight} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      );
    }

    // sd-tradeoffs
    return (
      <div className="space-y-5 min-w-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {SYSTEM_DESIGN_DATA.tradeoffs.map((tr, idx) => (
            <div key={idx} className="ux-panel p-4 sm:p-5 space-y-2">
              <div
                className="text-xs font-mono font-extrabold"
                style={{ color: 'var(--accent-primary)' }}
              >
                {tr.pair}
              </div>
              <p className="text-xs ux-text-body leading-relaxed">{tr.summary}</p>
            </div>
          ))}
        </div>

        <TrackMasteryCheck
          check={SYSTEM_DESIGN_DATA.check}
          checkKey="track-system-design"
          completedChecks={completedChecks}
          onCompleteCheck={onCompleteCheck}
        />
      </div>
    );
  }

  // =========================================================================
  // CHAPTER 27: CORE CS (OS, NETWORKS, DBMS) & SQL INTERVIEWS
  // =========================================================================
  if (track === 'core-cs-sql') {
    if (stepKind === 'cs-pillars') {
      return (
        <div className="space-y-6 min-w-0">
          <CoreCsVisualLab />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {CORE_CS_SQL_DATA.corePillars.map((pillar, idx) => (
              <div key={idx} className="ux-panel p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg ux-badge-primary flex items-center justify-center shrink-0">
                    <Cpu className="w-3.5 h-3.5" />
                  </span>
                  <h3 className="text-sm font-extrabold ux-text-main">{pillar.domain}</h3>
                </div>
                <ul className="space-y-2">
                  {pillar.topics.map((topic, tIdx) => (
                    <li
                      key={tIdx}
                      className="text-xs ux-text-body leading-relaxed p-2.5 rounded-lg ux-inset"
                    >
                      <InlineText text={topic} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stepKind === 'cs-concurrency-mem') {
      return (
        <div className="space-y-6 min-w-0">
          <DeadlockAndLruPagingLab />

          {/* ACID Isolation Levels & MVCC Matrix */}
          <div className="ux-panel p-5 sm:p-6 space-y-4">
            <div>
              <div
                className="text-[11px] font-mono font-bold uppercase tracking-wider"
                style={{ color: 'var(--accent-primary)' }}
              >
                DBMS Concurrency Control &amp; MVCC
              </div>
              <h3 className="text-base font-extrabold ux-text-main">
                SQL Isolation Levels Anomaly Matrix
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {CORE_CS_SQL_DATA.isolationLevels.map((iso) => (
                <div key={iso.level} className="p-4 rounded-xl ux-inset space-y-2">
                  <div className="text-sm font-extrabold ux-text-main">{iso.level}</div>
                  <div className="flex flex-wrap gap-1.5 text-[10px] font-mono font-bold">
                    <span
                      className="px-2 py-0.5 rounded ux-card"
                      style={{
                        color:
                          iso.dirtyRead === 'Prevented'
                            ? 'var(--positive-badge)'
                            : 'var(--danger-badge)',
                      }}
                    >
                      Dirty Read: {iso.dirtyRead}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded ux-card"
                      style={{
                        color:
                          iso.nonRepeatable === 'Prevented'
                            ? 'var(--positive-badge)'
                            : '#D97706',
                      }}
                    >
                      Non-Repeatable: {iso.nonRepeatable}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded ux-card"
                      style={{
                        color: iso.phantom.startsWith('Prevented')
                          ? 'var(--positive-badge)'
                          : '#D97706',
                      }}
                    >
                      Phantom: {iso.phantom}
                    </span>
                  </div>
                  <p className="text-xs ux-text-body leading-relaxed">{iso.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (stepKind === 'sql-sheet') {
      const sqlCategories = ['All', 'Window', 'Time-Series', 'Joins & CTE', 'Analytics'];
      const filteredSql =
        sqlCat === 'All'
          ? CORE_CS_SQL_DATA.sqlPatterns
          : CORE_CS_SQL_DATA.sqlPatterns.filter((p) => p.category === sqlCat);

      return (
        <div className="space-y-6 min-w-0">
          <SqlJoinPlayground />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold ux-text-muted">
              Showing {filteredSql.length} of {CORE_CS_SQL_DATA.sqlPatterns.length} Top SQL Interview Patterns
            </div>
            <div className="flex flex-wrap gap-1.5">
              {sqlCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSqlCat(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                    sqlCat === cat ? 'ux-btn-primary' : 'ux-inset-interactive'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredSql.map((pat, idx) => (
              <div key={pat.title} className="ux-panel p-4 sm:p-5 space-y-3 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                      <span className="px-1.5 py-0.5 rounded ux-badge-primary text-[9px] font-mono font-bold">
                        {pat.category}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold ux-text-main">{pat.title}</h3>
                    <p className="text-xs ux-text-muted mt-0.5"><InlineText text={pat.why} /></p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopySql(pat.sql, idx)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ux-inset-interactive text-[11px] font-bold shrink-0"
                  >
                    {copiedSqlIdx === idx ? (
                      <>
                        <Check
                          className="w-3.5 h-3.5"
                          style={{ color: 'var(--positive-badge)' }}
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="p-3.5 rounded-xl ux-inset text-[11px] sm:text-xs font-mono ux-text-main overflow-x-auto leading-relaxed">
                  <code>{pat.sql}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // cs-check
    return (
      <div className="space-y-5 min-w-0">
        <div className="ux-panel p-5 space-y-2">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider ux-text-muted">
            Rapid Interview Checklist
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs ux-text-body">
            <div className="p-3 rounded-xl ux-inset">
              <strong className="ux-text-main block mb-1">OS Deadlocks</strong>
              Break circular wait by acquiring locks in a strict global ID order.
            </div>
            <div className="p-3 rounded-xl ux-inset">
              <strong className="ux-text-main block mb-1">HTTP 401 vs 403</strong>
              401 = Who are you? (unauthenticated). 403 = I know you, no permission!
            </div>
            <div className="p-3 rounded-xl ux-inset">
              <strong className="ux-text-main block mb-1">SQL Anti-Join</strong>
              Prefer <code className="ux-inline-code">LEFT JOIN ... WHERE right.id IS NULL</code> over <code className="ux-inline-code">NOT IN</code> to avoid NULL traps.
            </div>
          </div>
        </div>

        <TrackMasteryCheck
          check={CORE_CS_SQL_DATA.check}
          checkKey="track-core-cs-sql"
          completedChecks={completedChecks}
          onCompleteCheck={onCompleteCheck}
        />
      </div>
    );
  }

  // =========================================================================
  // CHAPTER 28: MODERN AI ENGINEERING & DEVOPS
  // =========================================================================
  if (stepKind === 'ai-rag') {
    return (
      <div className="space-y-6 min-w-0">
        <RagPipelineVisualLab />
        <ReActAgentAndAttentionLab />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {AI_DEVOPS_DATA.aiConcepts.map((item, idx) => (
            <div key={idx} className="ux-panel p-4 sm:p-5 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg ux-badge-primary flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </span>
                  <h3 className="text-sm font-extrabold ux-text-main">{item.title}</h3>
                </div>
                <p className="text-xs ux-text-body leading-relaxed"><InlineText text={item.detail} /></p>
              </div>
              <div className="rounded-lg ux-inset px-3 py-2 text-[11px] ux-text-main">
                <strong style={{ color: 'var(--accent-primary)' }}>Pro Tip: </strong>
                <InlineText text={item.interviewTip} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stepKind === 'devops-k8s') {
    return (
      <div className="space-y-6 min-w-0">
        <KubernetesRolloutLab />
        <CanaryAndDockerCacheLab />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {AI_DEVOPS_DATA.devopsConcepts.map((item, idx) => (
            <div key={idx} className="ux-panel p-4 sm:p-5 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg ux-badge-primary flex items-center justify-center shrink-0">
                    <Container className="w-3.5 h-3.5" />
                  </span>
                  <h3 className="text-sm font-extrabold ux-text-main">{item.title}</h3>
                </div>
                <p className="text-xs ux-text-body leading-relaxed"><InlineText text={item.detail} /></p>
              </div>
              <div className="rounded-lg ux-inset px-3 py-2 text-[11px] ux-text-main">
                <strong style={{ color: 'var(--accent-primary)' }}>Pro Tip: </strong>
                <InlineText text={item.interviewTip} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stepKind === 'sre-observability') {
    return (
      <div className="space-y-6 min-w-0">
        <SreObservabilityAndSloLab />
      </div>
    );
  }

  // ai-check
  return (
    <div className="space-y-5 min-w-0">
      <div className="ux-panel p-5 space-y-2">
        <div className="text-[11px] font-mono font-bold uppercase tracking-wider ux-text-muted">
          Production AI &amp; SRE Mental Models
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs ux-text-body">
          <div className="p-3 rounded-xl ux-inset">
            <strong className="ux-text-main block mb-1">Hybrid RAG Recall</strong>
            Combine BM25 lexical search + Dense Vector search + Cross-Encoder reranking.
          </div>
          <div className="p-3 rounded-xl ux-inset">
            <strong className="ux-text-main block mb-1">KV-Cache &amp; SSE</strong>
            KV-Cache cuts token decode from O(L²) to O(L); SSE streams tokens immediately.
          </div>
          <div className="p-3 rounded-xl ux-inset">
            <strong className="ux-text-main block mb-1">Error Budgets</strong>
            99.9% SLO leaves 43.8m/month error budget; canary rollouts protect p99 latency.
          </div>
        </div>
      </div>

      <TrackMasteryCheck
        check={AI_DEVOPS_DATA.check}
        checkKey="track-ai-devops"
        completedChecks={completedChecks}
        onCompleteCheck={onCompleteCheck}
      />
    </div>
  );
}
