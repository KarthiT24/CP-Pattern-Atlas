import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from 'react';

const AudioNarrationContext = createContext(null);
const PREFS_KEY = 'upskill_audio_prefs';

/* ============================================================================
   1. CS / ALGORITHM SPEECH PREPROCESSOR
   Converts symbolic notation (O(N log N), ->, <=, acronyms) into natural speech
   ============================================================================ */
export function cleanTextForSpeech(raw = '') {
  if (!raw) return '';
  let text = String(raw)
    // Strip markdown formatting
    .replace(/[`*_#]/g, '')
    // Strip emojis & dingbats while keeping ASCII/Latin/punctuation
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}]/gu, ' ')
    // Common Big-O expressions
    .replace(/O\(1\)/gi, 'O of 1')
    .replace(/O\(N\s*log\s*N\)/gi, 'O of N log N')
    .replace(/O\(log\s*N\)/gi, 'O of log N')
    .replace(/O\(N[²2]\)/gi, 'O of N squared')
    .replace(/O\(L[²2]\)/gi, 'O of L squared')
    .replace(/O\(N\s*\+\s*M\)/gi, 'O of N plus M')
    .replace(/O\(V\s*\+\s*E\)/gi, 'O of V plus E')
    .replace(/O\(R\s*[·*]\s*C\)/gi, 'O of R times C')
    .replace(/O\(N\)/gi, 'O of N')
    .replace(/O\(K\)/gi, 'O of K')
    .replace(/O\(H\)/gi, 'O of H')
    // Arrows & operators
    .replace(/<->|↔|⇄/g, ' and ')
    .replace(/->|=>|→/g, ' to ')
    .replace(/<-|←/g, ' from ')
    .replace(/<=|≤/g, ' less than or equal to ')
    .replace(/>=|≥/g, ' greater than or equal to ')
    .replace(/!=/g, ' not equal to ')
    .replace(/==/g, ' equals ')
    .replace(/[·•|]/g, ', ')
    .replace(/[—–]/g, ', ')
    .replace(/\//g, ' or ')
    // Helpful tech pronunciations
    .replace(/\bK8s\b/gi, 'Kubernetes')
    .replace(/\bSQLi\b/gi, 'SQL injection')
    .replace(/\bOAuth2\b/gi, 'O-Auth 2')
    .replace(/\bgRPC\b/g, 'G R P C')
    .replace(/\bJWT\b/g, 'J W T')
    .replace(/\bQPS\b/g, 'Q P S')
    .replace(/\bTTL\b/g, 'T T L')
    .replace(/\bLRU\b/g, 'L R U')
    .replace(/\bBFS\b/g, 'B F S')
    .replace(/\bDFS\b/g, 'D F S')
    .replace(/\bDSU\b/g, 'D S U')
    .replace(/\bHNSW\b/g, 'H N S W')
    .replace(/\bTTFT\b/g, 'time to first token')
    .replace(/\bTPOT\b/g, 'time per output token')
    .replace(/\bp99\b/gi, 'P 99')
    .replace(/\bp95\b/gi, 'P 95')
    .replace(/\bCI or CD\b/gi, 'C I C D')
    .replace(/\b2\.5D\b/gi, '2.5 D')
    .replace(/\s+/g, ' ')
    .trim();

  return text;
}

// Split longer explanations into crisp sentence chunks to prevent Chrome's ~15s TTS stall
function splitIntoChunks(text) {
  if (!text) return [];
  const sentences = text.match(/[^.!?]+[.!?]*/g) || [text];
  const chunks = [];
  let buf = '';
  for (const s of sentences) {
    const trimmed = s.trim();
    if (!trimmed) continue;
    if ((buf + ' ' + trimmed).length > 180 && buf) {
      chunks.push(buf.trim());
      buf = trimmed;
    } else {
      buf = buf ? `${buf} ${trimmed}` : trimmed;
    }
  }
  if (buf.trim()) chunks.push(buf.trim());
  return chunks;
}

/* ============================================================================
   2. SMART NATURAL VOICE RANKER
   Prefers Edge/Chrome Natural Neural voices over default robotic system voices
   ============================================================================ */
function scoreVoice(voice) {
  const name = (voice.name || '').toLowerCase();
  const lang = (voice.lang || '').toLowerCase();
  let score = 0;

  if (lang.startsWith('en-us')) score += 40;
  else if (lang.startsWith('en-gb')) score += 35;
  else if (lang.startsWith('en')) score += 25;
  else return -100;

  if (name.includes('natural')) score += 60;
  if (name.includes('online')) score += 25;
  if (name.includes('neural')) score += 45;
  if (name.includes('google us english') || name.includes('google uk english')) score += 40;
  if (
    name.includes('aria') ||
    name.includes('jenny') ||
    name.includes('guy') ||
    name.includes('andrew') ||
    name.includes('emma') ||
    name.includes('samantha')
  ) {
    score += 20;
  }
  return score;
}

/* ============================================================================
   3. ZERO-ASSET WEB AUDIO MICRO-SFX SYNTHESIZER
   ============================================================================ */
function synthMicroSfx(ctx, type) {
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.075); // E5
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    } else if (type === 'warn') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(175, now + 0.09);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.11);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === 'toggle') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.055);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.075);
      osc.start(now);
      osc.stop(now + 0.08);
    } else {
      // 'step' — gentle soft marimba tick
      osc.type = 'sine';
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.04);
      gain.gain.setValueAtTime(0.028, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.065);
    }
  } catch {
    // Ignore audio context autoplay restrictions cleanly
  }
}

export function AudioNarrationProvider({ children }) {
  const supported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const [prefs, setPrefs] = useState(() => {
    try {
      const saved = localStorage.getItem(PREFS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          rate: parsed.rate || 1,
          sfxEnabled: parsed.sfxEnabled !== false,
          voiceURI: parsed.voiceURI || '',
        };
      }
    } catch {}
    return { rate: 1, sfxEnabled: true, voiceURI: '' };
  });

  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeTitle, setActiveTitle] = useState('');
  const [activeCaption, setActiveCaption] = useState('');
  const [voices, setVoices] = useState([]);

  const tokenRef = useRef(0);
  const lastSpokenRef = useRef({ text: '', title: '' });
  const audioCtxRef = useRef(null);
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;
  const voicesRef = useRef(voices);
  voicesRef.current = voices;
  const voiceEnabledRef = useRef(voiceEnabled);
  voiceEnabledRef.current = voiceEnabled;

  // Persist user preferences
  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {}
  }, [prefs]);

  // Load & smart-rank browser voices
  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices() || [];
      const english = list
        .filter((v) => (v.lang || '').toLowerCase().startsWith('en'))
        .sort((a, b) => scoreVoice(b) - scoreVoice(a));
      const finalList = english.length > 0 ? english : list;
      setVoices(finalList);
      setPrefs((prev) => {
        if (prev.voiceURI && finalList.some((v) => v.voiceURI === prev.voiceURI)) {
          return prev;
        }
        return finalList[0] ? { ...prev, voiceURI: finalList[0].voiceURI } : prev;
      });
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [supported]);

  const getAudioCtx = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    return audioCtxRef.current;
  }, []);

  const playSfx = useCallback(
    (type = 'step', force = false) => {
      if (!force && (!voiceEnabledRef.current || !prefsRef.current.sfxEnabled)) return;
      synthMicroSfx(getAudioCtx(), type);
    },
    [getAudioCtx]
  );

  const stop = useCallback(() => {
    tokenRef.current += 1;
    if (supported) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    setIsSpeaking(false);
    setIsPaused(false);
  }, [supported]);

  const speak = useCallback(
    (rawText, options = {}) => {
      const { title = 'Audio Walkthrough', onEnd, sfx = null, openOverlay = true } = options;
      const cleaned = cleanTextForSpeech(rawText);
      if (!cleaned) {
        if (onEnd) onEnd();
        return;
      }

      lastSpokenRef.current = { text: rawText, title };
      setActiveTitle(title);
      setActiveCaption(cleaned);
      if (openOverlay) setOverlayVisible(true);

      if (sfx) {
        synthMicroSfx(getAudioCtx(), sfx);
      }

      if (!supported) {
        if (onEnd) setTimeout(onEnd, 900);
        return;
      }

      // Cancel any prior speech and bump token to invalidate stale callbacks
      tokenRef.current += 1;
      const myToken = tokenRef.current;
      try {
        window.speechSynthesis.cancel();
      } catch {}

      const chunks = splitIntoChunks(cleaned);
      if (chunks.length === 0) {
        if (onEnd) onEnd();
        return;
      }

      const chosenVoice =
        voicesRef.current.find((v) => v.voiceURI === prefsRef.current.voiceURI) ||
        voicesRef.current[0] ||
        null;

      setIsSpeaking(true);
      setIsPaused(false);

      const speakChunk = (idx) => {
        if (tokenRef.current !== myToken) return;
        if (idx >= chunks.length) {
          setIsSpeaking(false);
          setIsPaused(false);
          if (onEnd) onEnd();
          return;
        }

        const chunkText = chunks[idx];
        setActiveCaption(chunkText);

        const utt = new window.SpeechSynthesisUtterance(chunkText);
        if (chosenVoice) utt.voice = chosenVoice;
        utt.lang = chosenVoice?.lang || 'en-US';
        utt.rate = prefsRef.current.rate || 1;
        utt.pitch = 1;

        utt.onend = () => {
          if (tokenRef.current !== myToken) return;
          speakChunk(idx + 1);
        };
        utt.onerror = () => {
          if (tokenRef.current !== myToken) return;
          setIsSpeaking(false);
          setIsPaused(false);
          if (onEnd) onEnd();
        };

        try {
          window.speechSynthesis.speak(utt);
        } catch {
          setIsSpeaking(false);
          if (onEnd) onEnd();
        }
      };

      speakChunk(0);
    },
    [supported, getAudioCtx]
  );

  const togglePause = useCallback(() => {
    if (!supported) return;
    if (isSpeaking && !isPaused) {
      try {
        window.speechSynthesis.pause();
        setIsPaused(true);
      } catch {}
    } else if (isPaused) {
      try {
        window.speechSynthesis.resume();
        setIsPaused(false);
      } catch {}
    } else if (lastSpokenRef.current.text) {
      speak(lastSpokenRef.current.text, { title: lastSpokenRef.current.title });
    }
  }, [supported, isSpeaking, isPaused, speak]);

  const replay = useCallback(() => {
    if (!lastSpokenRef.current.text) return;
    speak(lastSpokenRef.current.text, { title: lastSpokenRef.current.title });
  }, [speak]);

  const enableVoiceAndSpeak = useCallback(
    (text, title) => {
      setVoiceEnabled(true);
      setOverlayVisible(true);
      if (prefsRef.current.sfxEnabled) {
        synthMicroSfx(getAudioCtx(), 'toggle');
      }
      if (text) {
        speak(text, { title });
      }
    },
    [speak, getAudioCtx]
  );

  const disableVoice = useCallback(() => {
    stop();
    setVoiceEnabled(false);
    setOverlayVisible(false);
  }, [stop]);

  const setRate = useCallback((nextRate) => {
    setPrefs((prev) => ({ ...prev, rate: nextRate }));
  }, []);

  const cycleRate = useCallback(() => {
    const speeds = [0.85, 1, 1.25, 1.5];
    setPrefs((prev) => {
      const idx = speeds.indexOf(prev.rate);
      const next = speeds[(idx + 1) % speeds.length];
      return { ...prev, rate: next };
    });
  }, []);

  const toggleSfx = useCallback(() => {
    setPrefs((prev) => {
      const nextVal = !prev.sfxEnabled;
      if (nextVal) synthMicroSfx(getAudioCtx(), 'toggle');
      return { ...prev, sfxEnabled: nextVal };
    });
  }, [getAudioCtx]);

  const setSelectedVoiceURI = useCallback((uri) => {
    setPrefs((prev) => ({ ...prev, voiceURI: uri }));
  }, []);

  // Cleanup speech cleanly if app unmounts
  useEffect(() => {
    return () => {
      if (supported) {
        try {
          window.speechSynthesis.cancel();
        } catch {}
      }
    };
  }, [supported]);

  const value = {
    supported,
    voiceEnabled,
    setVoiceEnabled,
    overlayVisible,
    setOverlayVisible,
    isSpeaking,
    isPaused,
    activeTitle,
    activeCaption,
    rate: prefs.rate,
    sfxEnabled: prefs.sfxEnabled,
    selectedVoiceURI: prefs.voiceURI,
    voices,
    speak,
    stop,
    togglePause,
    replay,
    enableVoiceAndSpeak,
    disableVoice,
    setRate,
    cycleRate,
    toggleSfx,
    setSelectedVoiceURI,
    playSfx,
  };

  return (
    <AudioNarrationContext.Provider value={value}>
      {children}
    </AudioNarrationContext.Provider>
  );
}

export function useAudioNarration() {
  const ctx = useContext(AudioNarrationContext);
  if (!ctx) {
    // Graceful no-op fallback for isolated unit/SSR rendering
    return {
      supported: false,
      voiceEnabled: false,
      overlayVisible: false,
      isSpeaking: false,
      isPaused: false,
      activeTitle: '',
      activeCaption: '',
      rate: 1,
      sfxEnabled: false,
      selectedVoiceURI: '',
      voices: [],
      speak: (_t, opts) => opts?.onEnd?.(),
      stop: () => {},
      togglePause: () => {},
      replay: () => {},
      enableVoiceAndSpeak: () => {},
      disableVoice: () => {},
      setRate: () => {},
      cycleRate: () => {},
      toggleSfx: () => {},
      setSelectedVoiceURI: () => {},
      playSfx: () => {},
    };
  }
  return ctx;
}
