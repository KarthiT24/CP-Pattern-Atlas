import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  VolumeX,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  X,
  Music2,
} from 'lucide-react';
import { useAudioNarration } from '../context/AudioNarrationContext';

function EqualizerBars({ active }) {
  return (
    <div className="flex items-end gap-[2.5px] h-4 w-4 shrink-0 justify-center" aria-hidden="true">
      {[0, 1, 2, 3].map((bar) => (
        <motion.span
          key={bar}
          className="w-[2.5px] rounded-full"
          style={{ backgroundColor: 'var(--accent-primary)' }}
          animate={
            active
              ? {
                  height: [
                    `${4 + ((bar * 3) % 5)}px`,
                    `${12 + ((bar * 2) % 5)}px`,
                    `${5 + (bar % 3)}px`,
                  ],
                }
              : { height: '4px' }
          }
          transition={
            active
              ? {
                  duration: 0.55 + bar * 0.12,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                }
              : { duration: 0.2 }
          }
        />
      ))}
    </div>
  );
}

export default function AudioNarrationOverlay() {
  const {
    supported,
    voiceEnabled,
    overlayVisible,
    isSpeaking,
    isPaused,
    activeTitle,
    activeCaption,
    rate,
    sfxEnabled,
    selectedVoiceURI,
    voices,
    togglePause,
    replay,
    disableVoice,
    cycleRate,
    toggleSfx,
    setSelectedVoiceURI,
  } = useAudioNarration();

  const [showVoiceSettings, setShowVoiceSettings] = useState(false);

  const isVisible = overlayVisible || voiceEnabled;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          role="region"
          aria-label="Audio Narration Overlay"
          className="fixed bottom-[68px] left-3 right-3 sm:left-auto sm:right-5 sm:w-[400px] z-40 rounded-2xl ux-card border shadow-2xl overflow-hidden backdrop-blur-md"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          {/* Top Compact Control Bar */}
          <div
            className="px-3.5 py-2.5 flex items-center justify-between gap-2 border-b ux-inset"
            style={{ borderColor: 'var(--border-card)' }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <EqualizerBars active={isSpeaking && !isPaused} />
              <div className="min-w-0">
                <div className="text-[10px] font-mono font-extrabold uppercase tracking-wider truncate" style={{ color: 'var(--accent-primary)' }}>
                  {!supported
                    ? 'Speech Unsupported in Browser'
                    : isSpeaking && !isPaused
                    ? 'Voice Guide · Speaking'
                    : isPaused
                    ? 'Voice Guide · Paused'
                    : 'Voice Guide · Ready'}
                </div>
                {activeTitle && (
                  <div className="text-xs font-bold ux-text-main truncate">
                    {activeTitle}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={togglePause}
                title={isSpeaking && !isPaused ? 'Pause voice' : 'Play / Resume voice'}
                aria-label={isSpeaking && !isPaused ? 'Pause voice' : 'Play voice'}
                className="p-1.5 rounded-lg ux-btn-primary"
              >
                {isSpeaking && !isPaused ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={replay}
                title="Replay current explanation"
                aria-label="Replay current explanation"
                className="p-1.5 rounded-lg ux-card hover:opacity-85"
              >
                <RotateCcw className="w-3.5 h-3.5 ux-text-main" />
              </button>

              <button
                type="button"
                onClick={cycleRate}
                title="Cycle narration speed (0.85x - 1.5x)"
                className="px-2 py-1 rounded-lg ux-card text-[11px] font-mono font-extrabold ux-text-main hover:opacity-85"
              >
                {rate}×
              </button>

              <button
                type="button"
                onClick={() => setShowVoiceSettings((v) => !v)}
                title="Voice & SFX settings"
                aria-label="Voice settings"
                className={`p-1.5 rounded-lg transition ${
                  showVoiceSettings ? 'ux-badge-primary' : 'ux-card hover:opacity-85'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={disableVoice}
                title="Turn off Audio Guide"
                aria-label="Turn off Audio Guide"
                className="p-1.5 rounded-lg ux-nav-item"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Live Closed-Caption Subtitle Strip */}
          <div className="px-3.5 py-2.5">
            <p className="text-xs ux-text-body leading-relaxed line-clamp-2">
              {activeCaption ||
                'Audio Guide active — step through any visualizer or click a lab toggle to hear live intuition.'}
            </p>
          </div>

          {/* Optional Expandable Voice Picker & Soft SFX Chimes Toggle */}
          <AnimatePresence initial={false}>
            {showVoiceSettings && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="overflow-hidden border-t"
                style={{ borderColor: 'var(--border-card)' }}
              >
                <div className="px-3.5 py-3 ux-inset space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold ux-text-main">
                      <Music2 className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                      <span>Subtle Step &amp; Chime SFX</span>
                    </span>
                    <button
                      type="button"
                      onClick={toggleSfx}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                        sfxEnabled ? 'ux-btn-primary' : 'ux-card'
                      }`}
                    >
                      {sfxEnabled ? 'SFX: ON' : 'SFX: OFF'}
                    </button>
                  </div>

                  {voices.length > 0 && (
                    <div className="space-y-1">
                      <label
                        htmlFor="upskill-voice-select"
                        className="text-[10px] font-mono font-bold uppercase tracking-wider ux-text-muted block"
                      >
                        Narrator Voice ({voices.length} English voices detected)
                      </label>
                      <select
                        id="upskill-voice-select"
                        value={selectedVoiceURI}
                        onChange={(e) => setSelectedVoiceURI(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg ux-card text-xs ux-text-main focus:outline-none"
                      >
                        {voices.slice(0, 20).map((v) => (
                          <option key={v.voiceURI} value={v.voiceURI}>
                            {v.name} ({v.lang})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1 text-[10px] ux-text-muted">
                    <span>Auto-Play syncs automatically to narration finish.</span>
                    <button
                      type="button"
                      onClick={disableVoice}
                      className="inline-flex items-center gap-1 font-bold hover:underline"
                      style={{ color: 'var(--danger-badge)' }}
                    >
                      <VolumeX className="w-3 h-3" /> Mute
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
