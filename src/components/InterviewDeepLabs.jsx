import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  ShieldAlert,
  Calculator,
  Cpu,
  Bot,
  Activity,
  Container,
  RotateCcw,
  Plus,
  Minus,
} from 'lucide-react';
import { StageCanvas, IsoCubeSVG, FlowBeam } from './AlgoLabVisualPrimitives';
import { InlineText } from '../utils/renderInlineCode';

/* ============================================================================
   1. CH. 26 LAB: ANIMATED CONSISTENT HASHING RING
   ============================================================================ */
const RING_KEYS = [
  { id: 'k1', label: 'u:104', deg: 15 },
  { id: 'k2', label: 'u:209', deg: 85 },
  { id: 'k3', label: 'u:312', deg: 175 },
  { id: 'k4', label: 'u:418', deg: 225 },
  { id: 'k5', label: 'u:527', deg: 295 },
  { id: 'k6', label: 'u:633', deg: 340 },
];

const BASE_SHARDS = [
  { id: 'A', label: 'Shard A', deg: 35, color: 'var(--accent-primary)' },
  { id: 'B', label: 'Shard B', deg: 155, color: 'var(--positive-badge)' },
  { id: 'C', label: 'Shard C', deg: 275, color: '#8B5CF6' },
];

function polar(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function findOwner(keyDeg, shards) {
  const sorted = [...shards].sort((a, b) => a.deg - b.deg);
  for (const s of sorted) {
    if (s.deg >= keyDeg) return s;
  }
  return sorted[0];
}

export function ConsistentHashingLab() {
  const [topology, setTopology] = useState('base'); // 'base' | 'addD' | 'dropB'

  const activeShards = useMemo(() => {
    if (topology === 'addD') {
      return [...BASE_SHARDS, { id: 'D', label: 'Shard D', deg: 215, color: '#D97706' }];
    }
    if (topology === 'dropB') {
      return BASE_SHARDS.filter((s) => s.id !== 'B');
    }
    return BASE_SHARDS;
  }, [topology]);

  const mappedKeys = useMemo(() => {
    return RING_KEYS.map((k) => {
      const baseOwner = findOwner(k.deg, BASE_SHARDS);
      const curOwner = findOwner(k.deg, activeShards);
      return {
        ...k,
        owner: curOwner,
        moved: baseOwner.id !== curOwner.id,
        prevOwnerId: baseOwner.id,
      };
    });
  }, [activeShards]);

  const movedCount = mappedKeys.filter((k) => k.moved).length;

  return (
    <StageCanvas
      badge="Animated Consistent Hashing Ring"
      telemetry={
        topology === 'base'
          ? '3 Shards Active · Clockwise Key Lookup'
          : `ONLY ${movedCount}/${RING_KEYS.length} keys remapped! (Naive hash % N remaps ~${RING_KEYS.length - 1}/${RING_KEYS.length})`
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTopology('base')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              topology === 'base' ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
            }`}
          >
            Baseline (3 Shards)
          </button>
          <button
            type="button"
            onClick={() => setTopology('addD')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              topology === 'addD' ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Scale Out: Add Shard D</span>
          </button>
          <button
            type="button"
            onClick={() => setTopology('dropB')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              topology === 'dropB' ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
            }`}
          >
            <Minus className="w-3.5 h-3.5" />
            <span>Failover: Drop Shard B</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <svg viewBox="0 0 280 240" className="w-full max-w-[290px] mx-auto h-auto select-none">
            {/* Outer Hash Ring */}
            <circle
              cx="140"
              cy="120"
              r="86"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="2.5"
              strokeDasharray="6 5"
            />
            <text
              x="140"
              y="116"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="10"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              0° .. 360°
            </text>
            <text
              x="140"
              y="131"
              textAnchor="middle"
              fill="var(--accent-primary)"
              fontSize="10"
              fontWeight="800"
              fontFamily="JetBrains Mono, monospace"
            >
              HASH RING
            </text>

            {/* Keys on Ring */}
            {mappedKeys.map((k) => {
              const p = polar(140, 120, 86, k.deg);
              const lbl = polar(140, 120, 108, k.deg);
              return (
                <motion.g key={k.id} initial={false} animate={{ scale: k.moved ? 1.15 : 1 }}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="6"
                    fill={k.moved ? '#D97706' : k.owner.color}
                    stroke="var(--bg-card)"
                    strokeWidth="2"
                  />
                  <text
                    x={lbl.x}
                    y={lbl.y + 3}
                    textAnchor="middle"
                    fill={k.moved ? '#D97706' : 'var(--text-muted)'}
                    fontSize="8.5"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {k.label}
                  </text>
                </motion.g>
              );
            })}

            {/* Shards on Ring */}
            {activeShards.map((s) => {
              const p = polar(140, 120, 86, s.deg);
              return (
                <motion.g
                  key={s.id}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <rect
                    x={p.x - 15}
                    y={p.y - 12}
                    width="30"
                    height="24"
                    rx="7"
                    fill={s.color}
                    stroke="var(--bg-card)"
                    strokeWidth="2"
                  />
                  <text
                    x={p.x}
                    y={p.y + 4}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="10.5"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {s.id}
                  </text>
                </motion.g>
              );
            })}
          </svg>

          {/* Key Routing Table */}
          <div className="space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider ux-text-muted">
              Live Key → Shard Mapping
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {mappedKeys.map((k) => (
                <div
                  key={k.id}
                  className="px-2.5 py-2 rounded-xl ux-card text-xs font-mono flex items-center justify-between gap-1"
                  style={k.moved ? { borderColor: '#D97706' } : undefined}
                >
                  <span className="font-bold ux-text-main">{k.label}</span>
                  <span
                    className="font-extrabold"
                    style={{ color: k.moved ? '#D97706' : k.owner.color }}
                  >
                    {k.moved ? `${k.prevOwnerId}→${k.owner.id}` : `→ ${k.owner.id}`}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs ux-text-body leading-relaxed pt-1">
              Each key walks clockwise to the first shard on the ring. Adding or losing a shard only shifts keys in its immediate arc (~1/N) instead of thrashing your entire cache!
            </p>
          </div>
        </div>
      </div>
    </StageCanvas>
  );
}

/* ============================================================================
   2. CH. 26 LAB: ANIMATED TOKEN BUCKET RATE LIMITER
   ============================================================================ */
export function TokenBucketRateLimiterLab() {
  const MAX_TOKENS = 5;
  const [tokens, setTokens] = useState(5);
  const [logs, setLogs] = useState([
    { id: 1, status: 200, msg: 'Bucket full (5/5 tokens) — ready for traffic' },
  ]);

  // Steady refill: +1 token every 1.8s
  useEffect(() => {
    const id = setInterval(() => {
      setTokens((t) => Math.min(MAX_TOKENS, t + 1));
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const sendRequests = (count) => {
    setTokens((cur) => {
      let rem = cur;
      const newLogs = [];
      for (let i = 0; i < count; i += 1) {
        if (rem > 0) {
          rem -= 1;
          newLogs.push({
            id: Date.now() + Math.random(),
            status: 200,
            msg: `HTTP 200 OK · Allowed (${rem}/${MAX_TOKENS} tokens left)`,
          });
        } else {
          newLogs.push({
            id: Date.now() + Math.random(),
            status: 429,
            msg: 'HTTP 429 Too Many Requests · Throttled! Retry-After: 2s',
          });
        }
      }
      setLogs((prev) => [...newLogs.reverse(), ...prev].slice(0, 6));
      return rem;
    });
  };

  return (
    <StageCanvas
      badge="Interactive Token Bucket Rate Limiter"
      telemetry={`TOKENS: ${tokens}/${MAX_TOKENS} · Refill Rate: +1 token / 1.8s`}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => sendRequests(1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl ux-btn-primary text-xs font-bold"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Send 1 Request</span>
          </button>
          <button
            type="button"
            onClick={() => sendRequests(5)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl ux-card text-xs font-bold hover:opacity-85"
          >
            <ShieldAlert className="w-3.5 h-3.5" style={{ color: '#D97706' }} />
            <span>Simulate 5× Traffic Burst</span>
          </button>
          <button
            type="button"
            onClick={() => setTokens(MAX_TOKENS)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl ux-inset-interactive text-xs font-semibold"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Refill</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          {/* Isometric Token Stack */}
          <svg viewBox="0 0 320 190" className="w-full max-w-[320px] mx-auto h-auto select-none">
            <FlowBeam
              d="M 118 98 L 220 98"
              active={tokens > 0}
              color={tokens > 0 ? 'var(--positive-badge)' : 'var(--danger-badge)'}
            />

            {[0, 1, 2, 3, 4].map((slot) => {
              const filled = slot < tokens;
              return (
                <IsoCubeSVG
                  key={slot}
                  cx={80}
                  cy={148 - slot * 26}
                  w={28}
                  h={11}
                  depth={13}
                  state={filled ? 'positive' : 'ghost'}
                  label={filled ? `T${slot + 1}` : ''}
                />
              );
            })}

            <IsoCubeSVG
              cx={246}
              cy={92}
              w={34}
              h={16}
              depth={22}
              state={tokens > 0 ? 'active' : 'danger'}
              label={tokens > 0 ? '200 OK' : '429!'}
              sublabel="API Gateway"
            />
          </svg>

          {/* Live Gateway Log */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider ux-text-muted">
              Live API Gateway Decisions (Atomic Redis Lua)
            </div>
            {logs.map((entry) => (
              <div
                key={entry.id}
                className="px-3 py-1.5 rounded-lg ux-card text-[11px] font-mono font-bold"
                style={{
                  color:
                    entry.status === 200
                      ? 'var(--positive-badge)'
                      : 'var(--danger-badge)',
                }}
              >
                {entry.msg}
              </div>
            ))}
          </div>
        </div>
      </div>
    </StageCanvas>
  );
}

/* ============================================================================
   3. CH. 26 TOOL: BACK-OF-THE-ENVELOPE QPS, RAM & SHARD ESTIMATOR
   ============================================================================ */
export function BackOfEnvelopeEstimator() {
  const [dauM, setDauM] = useState(50); // Million DAU
  const [reqsPerUser, setReqsPerUser] = useState(20);
  const [readWriteRatio, setReadWriteRatio] = useState(50); // 50:1
  const [payloadKb, setPayloadKb] = useState(4);

  const metrics = useMemo(() => {
    const totalReqsDay = dauM * 1_000_000 * reqsPerUser;
    const avgQps = Math.round(totalReqsDay / 86400);
    const peakQps = avgQps * 3;
    const writeQps = Math.max(1, Math.round(avgQps / (readWriteRatio + 1)));
    const readQps = Math.max(1, avgQps - writeQps);

    const dailyWriteGb = (writeQps * 86400 * payloadKb) / (1024 * 1024);
    const fiveYearTb = (dailyWriteGb * 365 * 5) / 1024;
    // 80/20 rule: cache hottest 20% of daily reads
    const redisHotGb = (readQps * 86400 * 0.05 * payloadKb) / (1024 * 1024);
    const estShards = Math.max(1, Math.ceil(fiveYearTb / 2)); // ~2 TB per SQL shard

    return { avgQps, peakQps, readQps, writeQps, dailyWriteGb, fiveYearTb, redisHotGb, estShards };
  }, [dauM, reqsPerUser, readWriteRatio, payloadKb]);

  return (
    <div className="ux-panel p-5 sm:p-6 space-y-5">
      <div className="flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-xl ux-badge-primary flex items-center justify-center shrink-0">
          <Calculator className="w-4 h-4" />
        </span>
        <div>
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider ux-text-muted">
            Interactive System Design Capacity Planner
          </div>
          <h3 className="text-base sm:text-lg font-extrabold ux-text-main">
            Back-of-the-Envelope QPS, Storage &amp; Shard Estimator
          </h3>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="p-3.5 rounded-xl ux-inset space-y-1.5 block">
          <div className="flex justify-between text-xs font-bold">
            <span className="ux-text-muted">Daily Active Users (DAU)</span>
            <span className="font-mono" style={{ color: 'var(--accent-primary)' }}>
              {dauM}M users
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="300"
            value={dauM}
            onChange={(e) => setDauM(Number(e.target.value))}
            className="w-full accent-current"
          />
        </label>

        <label className="p-3.5 rounded-xl ux-inset space-y-1.5 block">
          <div className="flex justify-between text-xs font-bold">
            <span className="ux-text-muted">Requests / User / Day</span>
            <span className="font-mono" style={{ color: 'var(--accent-primary)' }}>
              {reqsPerUser} reqs
            </span>
          </div>
          <input
            type="range"
            min="5"
            max="100"
            step="5"
            value={reqsPerUser}
            onChange={(e) => setReqsPerUser(Number(e.target.value))}
            className="w-full accent-current"
          />
        </label>

        <label className="p-3.5 rounded-xl ux-inset space-y-1.5 block">
          <div className="flex justify-between text-xs font-bold">
            <span className="ux-text-muted">Read : Write Ratio</span>
            <span className="font-mono" style={{ color: 'var(--accent-primary)' }}>
              {readWriteRatio} : 1
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="100"
            value={readWriteRatio}
            onChange={(e) => setReadWriteRatio(Number(e.target.value))}
            className="w-full accent-current"
          />
        </label>

        <label className="p-3.5 rounded-xl ux-inset space-y-1.5 block">
          <div className="flex justify-between text-xs font-bold">
            <span className="ux-text-muted">Avg Record Payload Size</span>
            <span className="font-mono" style={{ color: 'var(--accent-primary)' }}>
              {payloadKb} KB
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="50"
            value={payloadKb}
            onChange={(e) => setPayloadKb(Number(e.target.value))}
            className="w-full accent-current"
          />
        </label>
      </div>

      {/* Live Output Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl ux-card space-y-1">
          <div className="text-[10px] font-bold uppercase ux-text-muted">Avg / Peak (3×) QPS</div>
          <div className="text-base sm:text-lg font-mono font-extrabold" style={{ color: 'var(--accent-primary)' }}>
            {metrics.avgQps.toLocaleString()}
          </div>
          <div className="text-[11px] font-mono ux-text-muted">
            Peak: {metrics.peakQps.toLocaleString()}/s
          </div>
        </div>

        <div className="p-3.5 rounded-xl ux-card space-y-1">
          <div className="text-[10px] font-bold uppercase ux-text-muted">Read / Write Split</div>
          <div className="text-base sm:text-lg font-mono font-extrabold" style={{ color: 'var(--positive-badge)' }}>
            {metrics.readQps.toLocaleString()} R/s
          </div>
          <div className="text-[11px] font-mono ux-text-muted">
            {metrics.writeQps.toLocaleString()} Writes/s
          </div>
        </div>

        <div className="p-3.5 rounded-xl ux-card space-y-1">
          <div className="text-[10px] font-bold uppercase ux-text-muted">5-Year DB Storage</div>
          <div className="text-base sm:text-lg font-mono font-extrabold ux-text-main">
            {metrics.fiveYearTb.toFixed(1)} TB
          </div>
          <div className="text-[11px] font-mono ux-text-muted">
            +{metrics.dailyWriteGb.toFixed(0)} GB/day
          </div>
        </div>

        <div className="p-3.5 rounded-xl ux-card space-y-1">
          <div className="text-[10px] font-bold uppercase ux-text-muted">Shards &amp; Hot Cache</div>
          <div className="text-base sm:text-lg font-mono font-extrabold" style={{ color: '#D97706' }}>
            ~{metrics.estShards} DB Shards
          </div>
          <div className="text-[11px] font-mono ux-text-muted">
            Redis: ~{Math.max(4, Math.round(metrics.redisHotGb))} GB
          </div>
        </div>
      </div>

      <div className="rounded-xl ux-editorial-quote px-4 py-2.5 text-xs ux-text-main leading-relaxed">
        <strong>Interview Shortcut:</strong> Remember <code>1 day ≈ 86,400s ≈ 10⁵ seconds</code> — so <code>100M requests/day ≈ 1,000 QPS</code>, and <code>1 KB × 1M = 1 GB</code>!
      </div>
    </div>
  );
}

/* ============================================================================
   4. CH. 27 LAB: OS DEADLOCK (COFFMAN) & VIRTUAL MEMORY LRU PAGE REPLACEMENT
   ============================================================================ */
export function DeadlockAndLruPagingLab() {
  const [mode, setMode] = useState('deadlock'); // 'deadlock' | 'lru'
  const [lockOrdered, setLockOrdered] = useState(false);

  // LRU 3-frame page simulator
  const [frames, setFrames] = useState([1, 2, 3]); // index 0 = LRU, last = MRU
  const [hits, setHits] = useState(1);
  const [faults, setFaults] = useState(3);
  const [lastEvent, setLastEvent] = useState('Initial RAM frames loaded: [1, 2, 3]');

  const accessPage = (pageNum) => {
    setFrames((prev) => {
      const idx = prev.indexOf(pageNum);
      if (idx !== -1) {
        setHits((h) => h + 1);
        setLastEvent(`PAGE HIT ✓ — Page #${pageNum} found in RAM! Promoted to Most Recently Used.`);
        return [...prev.filter((x) => x !== pageNum), pageNum];
      }
      const evicted = prev[0];
      setFaults((f) => f + 1);
      setLastEvent(`PAGE FAULT ⚠ — Evicted LRU Page #${evicted} to disk, loaded Page #${pageNum}!`);
      return [...prev.slice(1), pageNum];
    });
  };

  const hitRate = Math.round((hits / Math.max(1, hits + faults)) * 100);

  return (
    <StageCanvas
      badge={mode === 'deadlock' ? 'OS Concurrency & Deadlock Lab' : 'Virtual Memory · LRU Page Replacement'}
      telemetry={
        mode === 'deadlock'
          ? lockOrdered
            ? 'LOCK ORDERING (A → B) · Circular Wait Broken · 0 Deadlocks ✓'
            : 'CIRCULAR WAIT DEADLOCK · T1 waits Lock B, T2 waits Lock A ✗'
          : `RAM Frames: 3 · Hits: ${hits} · Faults: ${faults} · Hit Rate: ${hitRate}%`
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setMode('deadlock')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                mode === 'deadlock' ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
              }`}
            >
              🔒 OS Deadlock vs Lock Order
            </button>
            <button
              type="button"
              onClick={() => setMode('lru')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                mode === 'lru' ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
              }`}
            >
              🧠 Virtual Memory LRU Paging
            </button>
          </div>

          {mode === 'deadlock' ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLockOrdered(false)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  !lockOrdered ? 'ux-badge-primary' : 'ux-card'
                }`}
              >
                Simulate Deadlock
              </button>
              <button
                type="button"
                onClick={() => setLockOrdered(true)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  lockOrdered ? 'ux-badge-primary' : 'ux-card'
                }`}
              >
                Apply Lock-Ordering Fix
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1">
              <span className="text-[10px] font-mono ux-text-muted mr-1">Access Page:</span>
              {[1, 2, 3, 4, 5, 6].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => accessPage(p)}
                  className="w-7 h-7 rounded-lg ux-card text-xs font-mono font-extrabold hover:opacity-85"
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>

        {mode === 'deadlock' ? (
          <div className="w-full">
            <svg viewBox="0 0 600 205" className="w-full h-auto select-none">
              {!lockOrdered ? (
                <>
                  {/* Circular Wait */}
                  <FlowBeam d="M 155 64 L 420 64" active color="var(--danger-badge)" />
                  <FlowBeam d="M 420 144 L 155 144" active color="var(--danger-badge)" />
                  <FlowBeam d="M 122 86 L 122 128" active color="#D97706" />
                  <FlowBeam d="M 464 128 L 464 86" active color="#D97706" />
                </>
              ) : (
                <>
                  {/* Ordered Acquisition A -> B */}
                  <FlowBeam d="M 155 64 L 280 64 L 420 64" active color="var(--positive-badge)" />
                  <FlowBeam d="M 155 144 L 280 144 L 420 144" active color="var(--positive-badge)" />
                </>
              )}

              <IsoCubeSVG
                cx={122}
                cy={58}
                w={34}
                h={15}
                depth={18}
                state={lockOrdered ? 'positive' : 'danger'}
                label="T1"
                sublabel={lockOrdered ? 'Lock A → B ✓' : 'Holds A, Waits B'}
              />
              <IsoCubeSVG
                cx={464}
                cy={58}
                w={34}
                h={15}
                depth={18}
                state={lockOrdered ? 'active' : 'warn'}
                label="LOCK B"
                sublabel={lockOrdered ? 'Step 2' : 'Held by T2'}
              />
              <IsoCubeSVG
                cx={122}
                cy={142}
                w={34}
                h={15}
                depth={18}
                state={lockOrdered ? 'active' : 'warn'}
                label="LOCK A"
                sublabel={lockOrdered ? 'Step 1' : 'Held by T1'}
              />
              <IsoCubeSVG
                cx={464}
                cy={142}
                w={34}
                h={15}
                depth={18}
                state={lockOrdered ? 'positive' : 'danger'}
                label="T2"
                sublabel={lockOrdered ? 'Waits A → B ✓' : 'Holds B, Waits A'}
              />
            </svg>
            <p className="text-xs ux-text-body px-1">
              {lockOrdered
                ? 'Enforcing a strict global lock order (always acquire lower ID Lock A before Lock B) mathematically destroys Coffman’s Circular Wait condition!'
                : 'Deadlock! Thread 1 holds Lock A while waiting for Lock B, and Thread 2 holds Lock B while waiting for Lock A—both freeze forever.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="w-full">
              <svg viewBox="0 0 540 165" className="w-full h-auto select-none">
                {frames.map((pg, idx) => (
                  <IsoCubeSVG
                    key={`${idx}-${pg}`}
                    cx={110 + idx * 160}
                    cy={76}
                    w={38}
                    h={18}
                    depth={24}
                    state={idx === 2 ? 'positive' : idx === 0 ? 'warn' : 'active'}
                    label={`PG #${pg}`}
                    sublabel={idx === 0 ? 'LRU (Evict Next)' : idx === 2 ? 'MRU (Fresh)' : 'Warm Frame'}
                  />
                ))}
              </svg>
            </div>
            <div className="rounded-xl ux-card px-3.5 py-2.5 text-xs font-mono font-bold ux-text-main">
              {lastEvent}
            </div>
          </div>
        )}
      </div>
    </StageCanvas>
  );
}

/* ============================================================================
   5. CH. 28 LAB: ANIMATED REACT AI AGENT TOOL-CALLING LOOP
   ============================================================================ */
const REACT_STEPS = [
  {
    idx: 0,
    badge: '1. THOUGHT (Plan)',
    detail: 'LLM inspects user goal: "Check refund eligibility for Order #8492" → realizes it needs live order status from the database.',
  },
  {
    idx: 1,
    badge: '2. TOOL CALL (JSON Schema)',
    detail: 'Emits structured call: `get_order_status({ order_id: "8492" })` validated against strict JSON schema.',
  },
  {
    idx: 2,
    badge: '3. OBSERVATION (Grounded Data)',
    detail: 'Backend returns `{ delivered_days_ago: 9, status: "DELIVERED", window_days: 30 }` injected back into context.',
  },
  {
    idx: 3,
    badge: '4. FINAL ANSWER (Verified ✓)',
    detail: 'LLM streams grounded response via SSE: "Order #8492 was delivered 9 days ago—eligible under our 30-day policy!"',
  },
];

export function ReActAgentAndAttentionLab() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setStep((s) => (s + 1) % 4), 2100);
    return () => clearInterval(t);
  }, [auto]);

  const cur = REACT_STEPS[step];

  return (
    <StageCanvas badge="Animated 2.5D ReAct AI Agent Loop" telemetry={cur.badge}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {REACT_STEPS.map((st) => (
              <button
                key={st.idx}
                type="button"
                onClick={() => {
                  setAuto(false);
                  setStep(st.idx);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                  step === st.idx ? 'ux-btn-primary' : 'ux-card hover:opacity-85'
                }`}
              >
                {st.badge.split(' ')[0]} {st.badge.split(' ')[1]}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setAuto((a) => !a)}
            className="px-2.5 py-1 rounded-lg ux-card text-[11px] font-bold"
          >
            {auto ? 'Pause Loop' : 'Auto-Play'}
          </button>
        </div>

        <div className="w-full">
          <svg viewBox="0 0 640 190" className="w-full h-auto select-none">
            <FlowBeam d="M 105 94 L 222 94" active={step >= 1} color="var(--accent-primary)" />
            <FlowBeam d="M 278 94 L 392 94" active={step >= 2} color="#D97706" />
            <FlowBeam d="M 448 94 L 548 94" active={step >= 3} color="var(--positive-badge)" />

            <IsoCubeSVG
              cx={78}
              cy={88}
              w={30}
              h={14}
              depth={18}
              state={step === 0 ? 'active' : 'positive'}
              label="THINK"
              sublabel="Reason"
            />
            <IsoCubeSVG
              cx={248}
              cy={88}
              w={30}
              h={14}
              depth={18}
              state={step === 1 ? 'warn' : step > 1 ? 'positive' : 'idle'}
              label="TOOL"
              sublabel="API / SQL"
            />
            <IsoCubeSVG
              cx={418}
              cy={88}
              w={30}
              h={14}
              depth={18}
              state={step === 2 ? 'active' : step > 2 ? 'positive' : 'idle'}
              label="OBSERVE"
              sublabel="Tool JSON"
            />
            <IsoCubeSVG
              cx={574}
              cy={88}
              w={30}
              h={14}
              depth={18}
              state={step === 3 ? 'positive' : 'idle'}
              label="ANSWER"
              sublabel="SSE Stream"
            />
          </svg>
        </div>

        <div className="rounded-xl ux-editorial-quote px-3.5 py-2.5 text-xs ux-text-main leading-relaxed flex items-start gap-2">
          <Bot className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-primary)' }} />
          <span><InlineText text={cur.detail} /></span>
        </div>

        {/* Compact Transformer TTFT vs TPOT Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="p-3 rounded-xl ux-card space-y-1">
            <div className="font-mono font-extrabold" style={{ color: 'var(--accent-primary)' }}>
              Prefill Phase → TTFT (Time-To-First-Token)
            </div>
            <p className="ux-text-body leading-relaxed">
              Processes entire prompt in parallel (<code className="ux-inline-code">O(L²)</code> attention) to build the KV-Cache. Bottlenecked by GPU compute (FLOPs).
            </p>
          </div>
          <div className="p-3 rounded-xl ux-card space-y-1">
            <div className="font-mono font-extrabold" style={{ color: 'var(--positive-badge)' }}>
              Decode Phase → TPOT (Time-Per-Output-Token)
            </div>
            <p className="ux-text-body leading-relaxed">
              Generates 1 token per step reusing KV-Cache (<code className="ux-inline-code">O(L)</code>). Bottlenecked by GPU memory bandwidth (HBM) — solved via Continuous Batching &amp; Quantization (FP8/INT4)!
            </p>
          </div>
        </div>
      </div>
    </StageCanvas>
  );
}

/* ============================================================================
   6. CH. 28 LAB: CANARY VS BLUE-GREEN + DOCKER LAYER CACHE VISUALIZER
   ============================================================================ */
export function CanaryAndDockerCacheLab() {
  const [strategy, setStrategy] = useState('canary'); // 'canary' | 'bluegreen'
  const [canaryPct, setCanaryPct] = useState(5);
  const [blueGreenActive, setBlueGreenActive] = useState('blue');
  const [dockerOptimized, setDockerOptimized] = useState(true);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-w-0">
      {/* Left: Canary vs Blue-Green */}
      <StageCanvas
        badge="Canary vs Blue-Green Traffic Split"
        telemetry={
          strategy === 'canary'
            ? `CANARY: v1=${100 - canaryPct}% · v2=${canaryPct}%`
            : `BLUE-GREEN: 100% on ${blueGreenActive.toUpperCase()}`
        }
      >
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setStrategy('canary')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  strategy === 'canary' ? 'ux-btn-primary' : 'ux-card'
                }`}
              >
                Canary Ramp
              </button>
              <button
                type="button"
                onClick={() => setStrategy('bluegreen')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  strategy === 'bluegreen' ? 'ux-btn-primary' : 'ux-card'
                }`}
              >
                Blue-Green Flip
              </button>
            </div>

            {strategy === 'canary' ? (
              <div className="flex gap-1">
                {[5, 25, 50, 100].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setCanaryPct(pct)}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      canaryPct === pct ? 'ux-badge-primary' : 'ux-card'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setBlueGreenActive((cur) => (cur === 'blue' ? 'green' : 'blue'))
                }
                className="px-2.5 py-1 rounded-lg ux-badge-primary text-[11px] font-bold"
              >
                Instant Flip Router ⇄
              </button>
            )}
          </div>

          <div className="space-y-2 pt-1">
            {strategy === 'canary' ? (
              <>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono font-bold">
                    <span>Stable Fleet (v1)</span>
                    <span>{100 - canaryPct}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full ux-card overflow-hidden">
                    <motion.div
                      animate={{ width: `${100 - canaryPct}%` }}
                      className="h-full"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono font-bold">
                    <span>Canary Fleet (v2)</span>
                    <span style={{ color: 'var(--positive-badge)' }}>{canaryPct}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full ux-card overflow-hidden">
                    <motion.div
                      animate={{ width: `${canaryPct}%` }}
                      className="h-full"
                      style={{ backgroundColor: 'var(--positive-badge)' }}
                    />
                  </div>
                </div>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <div
                  className="p-3 rounded-xl ux-card text-center space-y-1 border"
                  style={{
                    borderColor:
                      blueGreenActive === 'blue' ? 'var(--accent-primary)' : 'var(--border-card)',
                    opacity: blueGreenActive === 'blue' ? 1 : 0.45,
                  }}
                >
                  <div className="text-xs font-extrabold">BLUE (v1)</div>
                  <div className="text-[11px] font-mono">
                    {blueGreenActive === 'blue' ? '100% LIVE' : 'Standby (Instant Rollback)'}
                  </div>
                </div>
                <div
                  className="p-3 rounded-xl ux-card text-center space-y-1 border"
                  style={{
                    borderColor:
                      blueGreenActive === 'green' ? 'var(--positive-badge)' : 'var(--border-card)',
                    opacity: blueGreenActive === 'green' ? 1 : 0.45,
                  }}
                >
                  <div className="text-xs font-extrabold">GREEN (v2)</div>
                  <div className="text-[11px] font-mono">
                    {blueGreenActive === 'green' ? '100% LIVE' : 'Warm Standby'}
                  </div>
                </div>
              </div>
            )}
          </div>
          <p className="text-[11px] ux-text-body leading-relaxed">
            {strategy === 'canary'
              ? 'Canary limits blast radius to 5% of real users while Prometheus watches p99 latency & 5xx errors before promoting.'
              : 'Blue-Green runs two identical environments so cutover—and rollback—takes 1 second at the Load Balancer (at 2× temporary compute cost).'}
          </p>
        </div>
      </StageCanvas>

      {/* Right: Docker Layer Cache Visualizer */}
      <StageCanvas
        badge="Docker Layer Cache Build Speed"
        telemetry={dockerOptimized ? 'BUILD: 2.1s (CACHED ✓)' : 'BUILD: 48.4s (CACHE BUSTED ✗)'}
      >
        <div className="space-y-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDockerOptimized(true)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                dockerOptimized ? 'ux-btn-primary' : 'ux-card'
              }`}
            >
              <Container className="w-3 h-3" />
              <span>Optimized Layer Order</span>
            </button>
            <button
              type="button"
              onClick={() => setDockerOptimized(false)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                !dockerOptimized ? 'ux-btn-primary' : 'ux-card'
              }`}
            >
              Naive (Slow) Order
            </button>
          </div>

          <div className="space-y-1.5 text-[11px] font-mono">
            {(dockerOptimized
              ? [
                  { cmd: '1. FROM node:20-alpine', status: 'CACHED (0ms)', ok: true },
                  { cmd: '2. COPY package*.json ./', status: 'CACHED (0ms)', ok: true },
                  { cmd: '3. RUN npm ci', status: 'CACHED (0ms) ⚡', ok: true },
                  { cmd: '4. COPY src/ ./src/', status: 'REBUILT (2.1s)', ok: true },
                ]
              : [
                  { cmd: '1. FROM node:20-alpine', status: 'CACHED (0ms)', ok: true },
                  { cmd: '2. COPY . .  ← edited 1 line!', status: 'CACHE MISS!', ok: false },
                  { cmd: '3. RUN npm ci (re-downloads!)', status: 'REBUILT (46s) ✗', ok: false },
                  { cmd: '4. RUN npm run build', status: 'REBUILT (2.4s)', ok: false },
                ]
            ).map((layer) => (
              <div
                key={layer.cmd}
                className="px-3 py-2 rounded-lg ux-card flex items-center justify-between gap-2"
              >
                <span className="truncate ux-text-main">{layer.cmd}</span>
                <span
                  className="font-extrabold shrink-0"
                  style={{
                    color: layer.ok ? 'var(--positive-badge)' : 'var(--danger-badge)',
                  }}
                >
                  {layer.status}
                </span>
              </div>
            ))}
          </div>
          <p className="text-[11px] ux-text-body leading-relaxed">
            Docker invalidates EVERY layer below the first modified instruction — always copy lockfiles &amp; install dependencies BEFORE copying fast-changing source code!
          </p>
        </div>
      </StageCanvas>
    </div>
  );
}

/* ============================================================================
   7. CH. 28 TOOL: SRE 3 PILLARS OF OBSERVABILITY + SLO ERROR BUDGET CALCULATOR
   ============================================================================ */
const SLO_TIERS = [
  { label: '99% (Two 9s)', pct: 99 },
  { label: '99.9% (Three 9s)', pct: 99.9 },
  { label: '99.95%', pct: 99.95 },
  { label: '99.99% (Four 9s)', pct: 99.99 },
];

export function SreObservabilityAndSloLab() {
  const [sloPct, setSloPct] = useState(99.9);
  const [outageMins, setOutageMins] = useState(15);

  const budgetMonthMins = (30 * 24 * 60 * (100 - sloPct)) / 100;
  const budgetYearHrs = (365 * 24 * (100 - sloPct)) / 100;
  const burnedPct = Math.min(999, Math.round((outageMins / Math.max(0.01, budgetMonthMins)) * 100));
  const overBudget = outageMins > budgetMonthMins;

  return (
    <div className="space-y-5 min-w-0">
      {/* 3 Pillars of Observability */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {[
          {
            name: '1. Structured Logs',
            tool: 'ELK / Loki / CloudWatch',
            desc: 'Discrete timestamped JSON events (`request_id`, `user_id`, stack traces) for forensic root-cause debugging.',
          },
          {
            name: '2. Time-Series Metrics',
            tool: 'Prometheus / Datadog / Grafana',
            desc: 'Aggregated numerical counters & histograms (RED: Rate, Errors, Duration p50/p95/p99) powering real-time alerts.',
          },
          {
            name: '3. Distributed Traces',
            tool: 'OpenTelemetry / Jaeger / Tempo',
            desc: 'Propagates a single `traceparent` ID across 15 microservices to pinpoint WHICH downstream DB or RPC call caused a p99 spike!',
          },
        ].map((p) => (
          <div key={p.name} className="ux-panel p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold ux-text-main">{p.name}</h3>
              <Activity className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
            </div>
            <div className="text-[10px] font-mono font-bold ux-badge-primary inline-block px-2 py-0.5 rounded">
              {p.tool}
            </div>
            <p className="text-xs ux-text-body leading-relaxed"><InlineText text={p.desc} /></p>
          </div>
        ))}
      </div>

      {/* SLO Error Budget Calculator */}
      <div className="ux-panel p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider ux-text-muted">
              Google SRE Reliability Math
            </div>
            <h3 className="text-base sm:text-lg font-extrabold ux-text-main">
              Interactive SLO Error Budget Calculator
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SLO_TIERS.map((tier) => (
              <button
                key={tier.pct}
                type="button"
                onClick={() => setSloPct(tier.pct)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition ${
                  sloPct === tier.pct ? 'ux-btn-primary' : 'ux-inset-interactive'
                }`}
              >
                {tier.pct}%
              </button>
            ))}
          </div>
        </div>

        <label className="p-3.5 rounded-xl ux-inset space-y-1.5 block">
          <div className="flex justify-between text-xs font-bold">
            <span className="ux-text-muted">Simulate Monthly Sev-1 Outage Duration</span>
            <span className="font-mono" style={{ color: overBudget ? 'var(--danger-badge)' : 'var(--accent-primary)' }}>
              {outageMins} minutes
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="90"
            value={outageMins}
            onChange={(e) => setOutageMins(Number(e.target.value))}
            className="w-full accent-current"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl ux-card">
            <div className="text-[10px] font-bold uppercase ux-text-muted">Monthly Error Budget</div>
            <div className="text-lg font-mono font-extrabold ux-text-main">
              {budgetMonthMins.toFixed(1)} min
            </div>
          </div>
          <div className="p-3.5 rounded-xl ux-card">
            <div className="text-[10px] font-bold uppercase ux-text-muted">Annual Error Budget</div>
            <div className="text-lg font-mono font-extrabold ux-text-main">
              {budgetYearHrs.toFixed(2)} hrs
            </div>
          </div>
          <div className="p-3.5 rounded-xl ux-card">
            <div className="text-[10px] font-bold uppercase ux-text-muted">Budget Consumed</div>
            <div
              className="text-lg font-mono font-extrabold"
              style={{
                color: overBudget
                  ? 'var(--danger-badge)'
                  : burnedPct >= 60
                  ? '#D97706'
                  : 'var(--positive-badge)',
              }}
            >
              {burnedPct}% {overBudget ? '(FREEZE RELEASES!)' : '(Healthy ✓)'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
