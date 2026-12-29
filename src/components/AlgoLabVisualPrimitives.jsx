import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudioNarration } from '../context/AudioNarrationContext';
import { InlineText } from '../utils/renderInlineCode';

/* ============================================================================
   ALGO-LAB VISUAL PRIMITIVES
   Crisp 2.5D isometric SVG cubes, dot-grid studio stages, and animated flow
   connectors designed to work cleanly across all 4 light & dark themes.
   ============================================================================ */

export function StageCanvas({ badge, telemetry, narrationText, children, className = '' }) {
  const { voiceEnabled, speak, enableVoiceAndSpeak, disableVoice } = useAudioNarration();
  const bodyRef = useRef(null);
  const prevTelemetryRef = useRef(telemetry);

  const extractLabScript = () => {
    if (narrationText) return narrationText;
    const pNode = bodyRef.current?.querySelector('p');
    const caption = pNode ? pNode.textContent?.trim() : '';
    const parts = [telemetry, caption].filter(Boolean);
    if (parts.length === 0 && badge) return badge;
    return parts.join('. ');
  };

  // Auto-narrate whenever user switches interactive states/toggles inside this lab while Voice Mode is ON!
  useEffect(() => {
    if (prevTelemetryRef.current === telemetry) return;
    prevTelemetryRef.current = telemetry;
    if (!voiceEnabled || !telemetry) return;

    const t = setTimeout(() => {
      const script = extractLabScript();
      if (script) {
        speak(script, { title: badge || 'Interactive Lab', sfx: 'toggle' });
      }
    }, 110);
    return () => clearTimeout(t);
  }, [telemetry, voiceEnabled, badge, narrationText, speak]);

  const handleSpeakerClick = () => {
    if (voiceEnabled) {
      disableVoice();
    } else {
      const script = extractLabScript();
      enableVoiceAndSpeak(script, badge || 'Interactive Lab');
    }
  };

  return (
    <div className={`rounded-2xl ux-stage-grid overflow-hidden ${className}`}>
      {(badge || telemetry) && (
        <div
          className="px-3.5 py-2 border-b flex flex-wrap items-center justify-between gap-2"
          style={{
            borderColor: 'var(--border-card)',
            backgroundColor: 'var(--bg-card)',
          }}
        >
          {badge && (
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider ux-text-muted">
              <InlineText text={badge} />
            </span>
          )}
          <div className="flex items-center gap-2 min-w-0 ml-auto">
            {telemetry && (
              <span
                className="text-[11px] font-mono font-extrabold text-right break-words"
                style={{ color: 'var(--accent-primary)' }}
              >
                <InlineText text={telemetry} />
              </span>
            )}
            <button
              type="button"
              onClick={handleSpeakerClick}
              title={
                voiceEnabled
                  ? 'Mute Audio Narration'
                  : 'Listen to Audio Walkthrough for this animated flow'
              }
              aria-label={voiceEnabled ? 'Mute Audio Narration' : 'Listen to Lab Narration'}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold transition shrink-0 ${
                voiceEnabled ? 'ux-btn-primary' : 'ux-inset-interactive'
              }`}
            >
              {voiceEnabled ? (
                <Volume2 className="w-3 h-3" />
              ) : (
                <VolumeX className="w-3 h-3 ux-text-muted" />
              )}
              <span className="hidden sm:inline">{voiceEnabled ? 'Audio ON' : 'Listen'}</span>
            </button>
          </div>
        </div>
      )}
      <div ref={bodyRef} className="p-3 sm:p-4">
        {children}
      </div>
    </div>
  );
}

/**
 * 2.5D Isometric 3D SVG Cube (Algo Lab signature visual block)
 * Center of the top diamond is at (cx, cy).
 * state: 'idle' | 'active' | 'positive' | 'danger' | 'warn' | 'ghost'
 */
export function IsoCubeSVG({
  cx,
  cy,
  w = 24,
  h = 13,
  depth = 18,
  state = 'idle',
  label = '',
  sublabel = '',
  onClick,
}) {
  const palette = {
    idle: {
      top: 'var(--bg-card)',
      left: 'var(--bg-inset)',
      right: 'var(--bg-inset-hover)',
      stroke: 'var(--border-strong)',
      text: 'var(--text-main)',
      lift: 0,
      opacity: 1,
    },
    active: {
      top: 'var(--accent-primary)',
      left: 'var(--accent-primary-hover)',
      right: 'var(--accent-primary)',
      stroke: 'var(--accent-primary)',
      text: 'var(--accent-primary-fg)',
      lift: -9,
      opacity: 1,
    },
    positive: {
      top: 'var(--positive-badge)',
      left: 'var(--positive-badge)',
      right: 'var(--positive-badge)',
      stroke: 'var(--positive-badge)',
      text: '#FFFFFF',
      lift: -5,
      opacity: 1,
    },
    danger: {
      top: 'var(--danger-badge)',
      left: 'var(--danger-badge)',
      right: 'var(--danger-badge)',
      stroke: 'var(--danger-badge)',
      text: '#FFFFFF',
      lift: -6,
      opacity: 1,
    },
    warn: {
      top: '#D97706',
      left: '#B45309',
      right: '#F59E0B',
      stroke: '#D97706',
      text: '#FFFFFF',
      lift: -4,
      opacity: 1,
    },
    ghost: {
      top: 'var(--bg-inset)',
      left: 'var(--bg-inset)',
      right: 'var(--bg-inset)',
      stroke: 'var(--border-strong)',
      text: 'var(--text-body)',
      lift: 5,
      opacity: 0.62,
    },
  };

  const p = palette[state] || palette.idle;

  // Isometric diamond top face
  const topPts = `${cx},${cy - h} ${cx + w},${cy} ${cx},${cy + h} ${cx - w},${cy}`;
  // Left vertical face
  const leftPts = `${cx - w},${cy} ${cx},${cy + h} ${cx},${cy + h + depth} ${cx - w},${cy + depth}`;
  // Right vertical face
  const rightPts = `${cx + w},${cy} ${cx},${cy + h} ${cx},${cy + h + depth} ${cx + w},${cy + depth}`;

  return (
    <motion.g
      initial={false}
      animate={{
        y: p.lift,
        opacity: p.opacity,
        x: state === 'danger' ? [0, -3, 3, -2, 2, 0] : 0,
      }}
      transition={{
        y: { type: 'spring', stiffness: 320, damping: 24 },
        opacity: { duration: 0.25 },
        x: { duration: 0.32 },
      }}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {/* Subtle ground shadow */}
      <ellipse
        cx={cx}
        cy={cy + h + depth + 5 - p.lift * 0.45}
        rx={w * 0.85}
        ry={h * 0.45}
        fill="rgba(0,0,0,0.12)"
      />

      {/* Left face */}
      <polygon points={leftPts} fill={p.left} stroke={p.stroke} strokeWidth="1.2" strokeLinejoin="round" />
      {/* Right face (slightly shaded via overlay opacity) */}
      <polygon points={rightPts} fill={p.right} stroke={p.stroke} strokeWidth="1.2" strokeLinejoin="round" />
      <polygon points={rightPts} fill="rgba(0,0,0,0.13)" pointerEvents="none" />
      {/* Top face */}
      <polygon points={topPts} fill={p.top} stroke={p.stroke} strokeWidth="1.3" strokeLinejoin="round" />

      {/* Top label */}
      {label !== '' && (
        <text
          x={cx}
          y={cy + 3.5}
          textAnchor="middle"
          fill={p.text}
          fontSize="10.5"
          fontWeight="800"
          fontFamily="JetBrains Mono, monospace"
        >
          {label}
        </text>
      )}

      {/* Optional index / caption below cube */}
      {sublabel !== '' && (
        <text
          x={cx}
          y={cy + h + depth + 16}
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="9"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          {sublabel}
        </text>
      )}
    </motion.g>
  );
}

/**
 * Animated SVG Flow Connector (solid or marching-ants laser beam)
 */
export function FlowBeam({ d, color = 'var(--accent-primary)', active = true, width = 2.4 }) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        opacity={active ? 0.25 : 0.12}
      />
      {active && (
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeLinecap="round"
          className="ux-flow-line"
        />
      )}
    </g>
  );
}
