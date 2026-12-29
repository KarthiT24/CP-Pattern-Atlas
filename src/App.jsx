import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Search,
  Sparkles,
  Clock,
  Cpu,
  Code2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  HelpCircle,
  Palette,
  Menu,
  PanelLeft,
  Award,
  BookOpen,
  X,
  Link2,
  Flame,
  Download,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { APPROACHES, THEMES } from './data/patternsData';
import { JARGON_DICTIONARY } from './data/foundationsData';
import { FAANG_DSA_PROBLEMS } from './data/faangSheetData';
import {
  SUPPORTED_LANGUAGES,
  LANGUAGE_META,
  LANGUAGE_CURRICULA,
} from './data/languageCurricula';
import {
  buildAlgoLabChapters,
  findAlgorithmLocation,
  findFoundationLocation,
} from './data/algoLabChapters';
import AlgorithmVisualizer from './components/AlgorithmVisualizer';
import HowItWorksSection from './components/HowItWorksSection';
import WhenToApplySection from './components/WhenToApplySection';
import PatternCluesSection from './components/PatternCluesSection';
import CodeTemplateViewer from './components/CodeTemplateViewer';
import PracticeProblemsSection from './components/PracticeProblemsSection';
import PatternQuizAndComparison from './components/PatternQuizAndComparison';
import FoundationsTab from './components/FoundationsTab';
import CourseSidebar from './components/CourseSidebar';
import HomeJourneyView from './components/HomeJourneyView';
import LanguagesHubView from './components/LanguagesHubView';
import FaangDsaSheet from './components/FaangDsaSheet';
import MockInterviewStudio from './components/MockInterviewStudio';
import StudyRoadmapHub from './components/StudyRoadmapHub';
import InterviewTracksView from './components/InterviewTracksView';
import LldStudioView from './components/LldStudioView';
import WebSecurityLabView from './components/WebSecurityLabView';
import BehavioralStarView from './components/BehavioralStarView';
import AudioNarrationOverlay from './components/AudioNarrationOverlay';
import { useAudioNarration } from './context/AudioNarrationContext';
import { InlineText } from './utils/renderInlineCode';

const BACKUP_STORAGE_KEYS = [
  'cp_atlas_theme',
  'cp_atlas_lang',
  'cp_atlas_xp',
  'cp_atlas_checks',
  'cp_atlas_problem_tracker_v2',
  'cp_atlas_streak_days',
  'cp_atlas_last_loc',
  'cp_atlas_star_stories',
  'cp_atlas_active_roadmap',
];

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function computeStreakCount(daysMap) {
  let streak = 0;
  const cursor = new Date();
  const todayKey = getLocalDateKey(cursor);
  if (!daysMap[todayKey]) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (daysMap[getLocalDateKey(cursor)]) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function getConfidenceRank(xp) {
  if (xp >= 1000) return { title: 'Grandmaster Ready', nextXp: 1500 };
  if (xp >= 600) return { title: 'CP Pattern Architect', nextXp: 1000 };
  if (xp >= 300) return { title: 'Algorithm Navigator', nextXp: 600 };
  if (xp >= 120) return { title: 'Pattern Spotter', nextXp: 300 };
  return { title: 'Curious Explorer', nextXp: 120 };
}

export default function App() {
  // 1. Global Theme
  const [activeTheme, setActiveTheme] = useState(() => {
    return localStorage.getItem('cp_atlas_theme') || 'editorial-light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme);
    localStorage.setItem('cp_atlas_theme', activeTheme);
  }, [activeTheme]);

  // 2. Global Selected Programming Language ('rust' | 'cpp' | 'java' | 'python')
  const [selectedLang, setSelectedLang] = useState(() => {
    const saved = localStorage.getItem('cp_atlas_lang');
    return saved && ['rust', 'cpp', 'java', 'python'].includes(saved) ? saved : 'rust';
  });

  useEffect(() => {
    localStorage.setItem('cp_atlas_lang', selectedLang);
  }, [selectedLang]);

  const activeLangMeta = LANGUAGE_META[selectedLang] || LANGUAGE_META.rust;

  // Build unified 31-chapter Algo Lab structure dynamically for selectedLang
  const chapters = useMemo(() => buildAlgoLabChapters(selectedLang), [selectedLang]);

  // 3. Unified Algo-Lab Navigation State: 'overview' | 'chapter' + (activeChapterId, activeStepNum)
  const [viewMode, setViewMode] = useState('chapter');
  const [activeChapterId, setActiveChapterId] = useState('lang-basics');
  const [activeStepNum, setActiveStepNum] = useState(1);

  const [lastLocation, setLastLocation] = useState(() => {
    try {
      const saved = localStorage.getItem('cp_atlas_last_loc');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // UI Controls
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showDecisionTree, setShowDecisionTree] = useState(false);
  const [showJargonModal, setShowJargonModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const langMenuRef = useRef(null);
  const importFileRef = useRef(null);

  // Global Audio Narration Guide
  const {
    voiceEnabled,
    stop: stopNarration,
    enableVoiceAndSpeak,
    disableVoice,
    playSfx,
  } = useAudioNarration();

  // Close language popover on outside click
  useEffect(() => {
    if (!isLangMenuOpen) return;
    const onDown = (e) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [isLangMenuOpen]);

  // Lock background scroll when any overlay/modal is open
  useEffect(() => {
    const anyOverlay =
      isMobileSidebarOpen ||
      isMenuOpen ||
      showSearchModal ||
      showJargonModal ||
      showDecisionTree;
    document.body.style.overflow = anyOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileSidebarOpen, isMenuOpen, showSearchModal, showJargonModal, showDecisionTree]);

  // Parse clean Algo Lab Hash URLs: #/<chapter-id>/<step-num> or #/overview
  useEffect(() => {
    const parseHash = () => {
      const raw = window.location.hash.replace(/^#\/?/, '');
      if (!raw) {
        // Default directly into Chapter 01 Episode 1 (#/lang-basics/1) story quest!
        setViewMode('chapter');
        setActiveChapterId('lang-basics');
        setActiveStepNum(1);
        return;
      }
      const parts = raw.split('/').filter(Boolean);
      if (parts[0] === 'overview' || parts[0] === 'home') {
        setViewMode('overview');
        return;
      }

      // Direct Algo Lab route: #/<chapter-id>/<step-num>
      const foundCh = chapters.find((c) => c.id === parts[0]);
      if (foundCh) {
        const parsedStep = parseInt(parts[1] || '1', 10);
        const clampedStep = Number.isNaN(parsedStep)
          ? 1
          : Math.max(1, Math.min(foundCh.steps.length, parsedStep));
        setViewMode('chapter');
        setActiveChapterId(foundCh.id);
        setActiveStepNum(clampedStep);
        return;
      }

      // Legacy fallback routes (#/foundations/<id>, #/approaches/<app>/<var>, #/languages/<lang>/<tab>, #/gym)
      if (parts[0] === 'foundations' && parts[1]) {
        const loc = findFoundationLocation(chapters, parts[1]);
        setViewMode('chapter');
        setActiveChapterId(loc.chapterId);
        setActiveStepNum(loc.stepNum);
      } else if (parts[0] === 'approaches' && parts[1]) {
        const loc = findAlgorithmLocation(chapters, parts[1], parts[2]);
        setViewMode('chapter');
        setActiveChapterId(loc.chapterId);
        setActiveStepNum(loc.stepNum);
      } else if (parts[0] === 'languages') {
        if (parts[1] && ['rust', 'cpp', 'java', 'python'].includes(parts[1])) {
          setSelectedLang(parts[1]);
        }
        setViewMode('chapter');
        setActiveChapterId('lang-basics');
        setActiveStepNum(1);
      } else if (parts[0] === 'faang-sheet') {
        setViewMode('chapter');
        setActiveChapterId('dsa-sheet');
        const parsedStep = parseInt(parts[1] || '1', 10);
        setActiveStepNum(Number.isNaN(parsedStep) ? 1 : Math.max(1, Math.min(3, parsedStep)));
      } else if (parts[0] === 'gym') {
        setViewMode('chapter');
        setActiveChapterId('practice-gym');
        setActiveStepNum(parts[1] === 'advisor' ? 2 : parts[1] === 'matrix' ? 3 : 1);
      }
    };

    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, [chapters]);

  // Sync URL hash to active chapter & step
  useEffect(() => {
    const nextHash =
      viewMode === 'overview' ? '#/overview' : `#/${activeChapterId}/${activeStepNum}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, [viewMode, activeChapterId, activeStepNum]);

  // Resolve current chapter & step cleanly
  const currentChapterIdx = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapterId)
  );
  const currentChapter = chapters[currentChapterIdx] || chapters[0];
  const safeStepNum = Math.max(1, Math.min(currentChapter.steps.length, activeStepNum));
  const currentStep = currentChapter.steps[safeStepNum - 1] || currentChapter.steps[0];

  // Compute Prev & Next navigation across steps AND chapters seamlessly!
  const prevTarget = useMemo(() => {
    if (safeStepNum > 1) {
      const st = currentChapter.steps[safeStepNum - 2];
      return {
        chapterId: currentChapter.id,
        stepNum: safeStepNum - 1,
        label: st.stageLabel || st.label,
        isChapterJump: false,
      };
    }
    if (currentChapterIdx > 0) {
      const prevCh = chapters[currentChapterIdx - 1];
      return {
        chapterId: prevCh.id,
        stepNum: prevCh.steps.length,
        label: `${prevCh.number} · ${prevCh.title}`,
        isChapterJump: true,
      };
    }
    return null;
  }, [chapters, currentChapter, currentChapterIdx, safeStepNum]);

  const nextTarget = useMemo(() => {
    if (safeStepNum < currentChapter.steps.length) {
      const st = currentChapter.steps[safeStepNum];
      return {
        chapterId: currentChapter.id,
        stepNum: safeStepNum + 1,
        label: st.stageLabel || st.label,
        isChapterJump: false,
      };
    }
    if (currentChapterIdx < chapters.length - 1) {
      const nextCh = chapters[currentChapterIdx + 1];
      return {
        chapterId: nextCh.id,
        stepNum: 1,
        label: `${nextCh.number} · ${nextCh.title}`,
        isChapterJump: true,
      };
    }
    return null;
  }, [chapters, currentChapter, currentChapterIdx, safeStepNum]);

  const navigateToChapterStep = (chapterId, stepNum = 1) => {
    const ch = chapters.find((c) => c.id === chapterId);
    const clamped = ch ? Math.max(1, Math.min(ch.steps.length, stepNum)) : 1;
    setViewMode('chapter');
    setActiveChapterId(chapterId);
    setActiveStepNum(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (ch) {
      const rec = {
        chapterId: ch.id,
        stepNum: clamped,
        label: `Ch. ${ch.number} · ${ch.title} (${clamped}/${ch.steps.length})`,
      };
      setLastLocation(rec);
      try {
        localStorage.setItem('cp_atlas_last_loc', JSON.stringify(rec));
      } catch {
        // ignore
      }
    }
  };

  // Auto-stop stale narration cleanly whenever route changes
  useEffect(() => {
    stopNarration();
  }, [viewMode, activeChapterId, activeStepNum, stopNarration]);

  // Global keyboard shortcuts: Ctrl+K search, Escape close, Alt+←/→ step navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowSearchModal((v) => !v);
      } else if (e.key === 'Escape') {
        setShowSearchModal(false);
        setShowJargonModal(false);
        setShowDecisionTree(false);
        setIsMenuOpen(false);
        setIsMobileSidebarOpen(false);
        setIsLangMenuOpen(false);
      } else if (e.altKey && e.key === 'ArrowRight' && viewMode === 'chapter' && nextTarget) {
        e.preventDefault();
        navigateToChapterStep(nextTarget.chapterId, nextTarget.stepNum);
      } else if (e.altKey && e.key === 'ArrowLeft' && viewMode === 'chapter' && prevTarget) {
        e.preventDefault();
        navigateToChapterStep(prevTarget.chapterId, prevTarget.stepNum);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, nextTarget, prevTarget]);

  // XP, Mastery Checks & Toast
  const [confidenceXp, setConfidenceXp] = useState(() => {
    const saved = localStorage.getItem('cp_atlas_xp');
    return saved ? parseInt(saved, 10) : 50;
  });

  const [completedChecks, setCompletedChecks] = useState(() => {
    try {
      const saved = localStorage.getItem('cp_atlas_checks');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Daily Study Streak Map: { "YYYY-MM-DD": activityCount }
  const [streakDays, setStreakDays] = useState(() => {
    try {
      const saved = localStorage.getItem('cp_atlas_streak_days');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const recordDailyActivity = () => {
    const key = getLocalDateKey();
    setStreakDays((prev) => {
      const next = { ...prev, [key]: (prev[key] || 0) + 1 };
      try {
        localStorage.setItem('cp_atlas_streak_days', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const currentStreak = useMemo(() => computeStreakCount(streakDays), [streakDays]);

  const last14Days = useMemo(() => {
    const arr = [];
    for (let offset = 13; offset >= 0; offset -= 1) {
      const dt = new Date();
      dt.setDate(dt.getDate() - offset);
      const key = getLocalDateKey(dt);
      arr.push({
        key,
        label: dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        count: streakDays[key] || 0,
      });
    }
    return arr;
  }, [streakDays]);

  const [xpToast, setXpToast] = useState(null);

  const showToast = (msg) => {
    setXpToast(msg);
    setTimeout(() => setXpToast(null), 2400);
  };

  const handleEarnXp = (amount, label = 'Great job!') => {
    recordDailyActivity();
    playSfx('success');
    setConfidenceXp((prev) => {
      const next = prev + amount;
      localStorage.setItem('cp_atlas_xp', String(next));
      return next;
    });
    showToast(`+${amount} XP · ${label}`);
  };

  const handleExportBackup = () => {
    const payload = {
      app: 'UpSkill - Equip Better',
      version: 2,
      exportedAt: new Date().toISOString(),
      data: {},
    };
    BACKUP_STORAGE_KEYS.forEach((k) => {
      const val = localStorage.getItem(k);
      if (val !== null) payload.data[k] = val;
    });
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `upskill-equip-better-backup-${getLocalDateKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Progress exported as JSON backup');
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const data = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
        let importedCount = 0;
        BACKUP_STORAGE_KEYS.forEach((k) => {
          if (typeof data[k] === 'string') {
            localStorage.setItem(k, data[k]);
            importedCount += 1;
          }
        });
        if (importedCount === 0) {
          showToast('Invalid backup file — no recognized progress keys');
          return;
        }
        // Hydrate live React state immediately
        if (data.cp_atlas_theme) setActiveTheme(data.cp_atlas_theme);
        if (data.cp_atlas_lang && ['rust', 'cpp', 'java', 'python'].includes(data.cp_atlas_lang)) {
          setSelectedLang(data.cp_atlas_lang);
        }
        if (data.cp_atlas_xp) setConfidenceXp(parseInt(data.cp_atlas_xp, 10) || 50);
        if (data.cp_atlas_checks) {
          try {
            setCompletedChecks(JSON.parse(data.cp_atlas_checks));
          } catch {}
        }
        if (data.cp_atlas_streak_days) {
          try {
            setStreakDays(JSON.parse(data.cp_atlas_streak_days));
          } catch {}
        }
        if (data.cp_atlas_last_loc) {
          try {
            setLastLocation(JSON.parse(data.cp_atlas_last_loc));
          } catch {}
        }
        window.dispatchEvent(new Event('cp-tracker-updated'));
        showToast(`Restored ${importedCount} progress backups ✓`);
      } catch {
        showToast('Could not parse backup JSON file');
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  const handleCompleteCheck = (checkKey, xpAmount = 50) => {
    if (completedChecks[checkKey]) return;
    const updated = { ...completedChecks, [checkKey]: true };
    setCompletedChecks(updated);
    localStorage.setItem('cp_atlas_checks', JSON.stringify(updated));
    handleEarnXp(xpAmount, 'Mastered');
  };

  const handleSelectLang = (langId) => {
    if (!['rust', 'cpp', 'java', 'python'].includes(langId)) return;
    setSelectedLang(langId);
    setIsLangMenuOpen(false);
    const meta = LANGUAGE_META[langId];
    showToast(`Language: ${meta.name} (${meta.paradigm})`);
  };

  const handleJumpAlgorithm = (approachId, variantId) => {
    const loc = findAlgorithmLocation(chapters, approachId, variantId);
    navigateToChapterStep(loc.chapterId, loc.stepNum);
  };

  const handleJumpFoundation = (modId) => {
    const loc = findFoundationLocation(chapters, modId);
    navigateToChapterStep(loc.chapterId, loc.stepNum);
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  // Build crisp narration text for the active view/step when Speaker button is clicked
  const buildCurrentPageNarration = () => {
    if (viewMode === 'overview') {
      return `Welcome to UpSkill, Equip Better. Interactive Mastery Roadmap in ${activeLangMeta.name}. Explore 5 curated learning paths across ${chapters.length} chapters, from core fundamentals and 16 algorithm patterns to System Design, Core C S, SQL, A I, DevOps, and Low Level Design.`;
    }
    const parts = [
      `Chapter ${currentChapter.number}, ${currentChapter.title}.`,
      currentStep.title,
      currentStep.subtitle,
    ];
    if (activeVariantObj?.eli10Analogy) {
      parts.push(`Everyday intuition: ${activeVariantObj.eli10Analogy}`);
    }
    return parts.filter(Boolean).join('. ');
  };

  const handleToggleGlobalVoice = () => {
    if (voiceEnabled) {
      disableVoice();
    } else {
      const title =
        viewMode === 'overview'
          ? 'UpSkill · Roadmap Overview'
          : `Ch. ${currentChapter.number} · ${currentStep.stageLabel || currentStep.label}`;
      enableVoiceAndSpeak(buildCurrentPageNarration(), title);
    }
  };

  // For multi-variant Algorithm chapters, compute the 4 clean step segments for the active variant
  const headerSegments = useMemo(() => {
    if (currentStep.variantId && currentChapter.variantAnchors?.length > 1) {
      return currentChapter.steps.filter((s) => s.variantId === currentStep.variantId);
    }
    return currentChapter.steps;
  }, [currentChapter, currentStep]);

  // Resolve full algorithm approach & variant objects when rendering an algo step
  const activeApproachObj = currentStep.approachId
    ? APPROACHES.find((a) => a.id === currentStep.approachId)
    : null;
  const activeVariantObj = activeApproachObj
    ? activeApproachObj.variants.find((v) => v.id === currentStep.variantId) ||
      activeApproachObj.variants[0]
    : null;

  // Global Instant Search Index across all chapters, active language (or searched lang) & glossary
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const items = [];

    // Prioritize active Workspace Language; include others only when explicitly queried
    const explicitLangMatch = SUPPORTED_LANGUAGES.some(
      (l) =>
        l.id !== selectedLang &&
        (q.includes(l.id) || q.includes(l.name.toLowerCase()))
    );
    const orderedLangs =
      q && explicitLangMatch
        ? [
            selectedLang,
            ...SUPPORTED_LANGUAGES.map((l) => l.id).filter((id) => id !== selectedLang),
          ]
        : [selectedLang];
    orderedLangs.forEach((langId) => {
      const cur = LANGUAGE_CURRICULA[langId];
      const meta = LANGUAGE_META[langId];
      cur.modules.forEach((mod, idx) => {
        items.push({
          kind: `01 · ${meta.name}`,
          title: mod.title,
          subtitle: mod.summary,
          searchable: `${meta.name} ${meta.paradigm} ${mod.title} ${mod.shortTitle} ${mod.summary} ${mod.concepts.map((c) => c.title).join(' ')}`.toLowerCase(),
          action: () => {
            setSelectedLang(langId);
            navigateToChapterStep('lang-basics', idx + 1);
            setShowSearchModal(false);
          },
        });
      });
    });

    // Chapters 02 .. 24
    chapters.slice(1).forEach((ch) => {
      if (ch.variantAnchors && ch.variantAnchors.length > 0) {
        ch.variantAnchors.forEach((anchor) => {
          const app = APPROACHES.find((a) => a.id === ch.id);
          const v = app?.variants.find((x) => x.id === anchor.variantId);
          items.push({
            kind: `${ch.number} · ${ch.title}`,
            title: anchor.variantName,
            subtitle: v?.subtitle || ch.shortDesc,
            searchable: `${ch.number} ${ch.title} ${ch.shortDesc} ${anchor.variantName} ${v?.subtitle || ''}`.toLowerCase(),
            action: () => {
              navigateToChapterStep(ch.id, anchor.startStepNum);
              setShowSearchModal(false);
            },
          });
        });
      } else {
        items.push({
          kind: `Ch. ${ch.number}`,
          title: ch.title,
          subtitle: ch.shortDesc,
          searchable: `${ch.number} ${ch.title} ${ch.shortDesc} ${ch.steps.map((s) => s.title).join(' ')}`.toLowerCase(),
          action: () => {
            navigateToChapterStep(ch.id, 1);
            setShowSearchModal(false);
          },
        });
      }
    });

    FAANG_DSA_PROBLEMS.forEach((p) => {
      items.push({
        kind: `DSA · ${p.difficulty}`,
        title: p.title,
        subtitle: `${p.platform} · ${p.patternLabel} · ${p.companies.slice(0, 3).join(', ')}`,
        searchable: `${p.title} ${p.platform} ${p.patternLabel} ${p.difficulty} ${p.companies.join(' ')} ${p.sheets.join(' ')}`.toLowerCase(),
        action: () => {
          navigateToChapterStep('dsa-sheet', 1);
          setShowSearchModal(false);
        },
      });
    });

    JARGON_DICTIONARY.forEach((j) => {
      items.push({
        kind: 'Glossary',
        title: j.term,
        subtitle: j.plainEnglish,
        searchable: `${j.term} ${j.plainEnglish} ${j.analogy}`.toLowerCase(),
        action: () => {
          setShowSearchModal(false);
          setShowJargonModal(true);
        },
      });
    });

    if (!q) return items.slice(0, 12);
    return items.filter((item) => item.searchable.includes(q)).slice(0, 16);
  }, [searchQuery, selectedLang, chapters]);

  const rankInfo = getConfidenceRank(confidenceXp);
  const currentThemeObj = THEMES.find((t) => t.id === activeTheme) || THEMES[0];

  return (
    <div className="min-h-[100dvh] ux-app-shell flex flex-col">
      {/* Compact Toast */}
      <AnimatePresence>
        {xpToast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-20 right-3 sm:right-5 z-50 px-3.5 py-2 rounded-xl ux-btn-primary font-bold text-xs shadow-lg flex items-center gap-2"
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>{xpToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          ULTRA-MINIMAL ALGO-LAB TOP STUDIO BAR (52px)
          Left: Sidebar Toggle + Brand | Center: Live Chapter Step Segments | Right: Global Language + Search + Menu
          ===================================================================== */}
      <header className="sticky top-0 z-30 backdrop-blur-md ux-header border-b h-[52px] w-full max-w-full overflow-x-clip flex items-center">
        <div className="w-full min-w-0 px-2.5 sm:px-4 flex items-center justify-between gap-1.5 sm:gap-4">
          {/* Left: Sidebar Toggle + Brand */}
          <div className="flex items-center gap-1 sm:gap-2 min-w-0">
            <button
              onClick={() => setIsSidebarOpen((v) => !v)}
              title={isSidebarOpen ? 'Hide Chapters' : 'Show Chapters'}
              className="hidden lg:inline-flex p-2 rounded-lg ux-nav-item"
            >
              <PanelLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              title="Open Chapters"
              aria-label="Open Chapters"
              className="lg:hidden inline-flex p-2 rounded-lg ux-nav-item shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>

            <button
              onClick={() => setViewMode('overview')}
              className="flex items-center gap-1.5 sm:gap-2 hover:opacity-90 transition min-w-0"
              title={`All ${chapters.length} Chapters Overview`}
            >
              <div className="w-7 h-7 rounded-lg ux-btn-primary flex items-center justify-center shrink-0">
                <Compass className="w-3.5 h-3.5" />
              </div>
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="font-extrabold text-xs sm:text-sm tracking-tight ux-text-main truncate">
                  CP Pattern Atlas
                </span>
                <span className="hidden sm:inline text-[11px] font-medium ux-text-muted shrink-0">
                  UpSkill
                </span>
              </div>
            </button>
          </div>

          {/* Center: Algo-Lab Segmented Step Progress Indicator (Desktop & Tablet) */}
          {viewMode === 'chapter' ? (
            <div className="hidden md:flex items-center gap-3 flex-1 max-w-md min-w-0 justify-center">
              <span className="text-[11px] font-mono font-semibold ux-text-muted shrink-0">
                {currentChapter.number} · {safeStepNum}/{currentChapter.steps.length}
              </span>
              <div className="flex items-center gap-1 flex-1 max-w-[220px]">
                {headerSegments.map((st) => {
                  const isCur = st.stepNum === safeStepNum;
                  const isPast = st.stepNum < safeStepNum;
                  return (
                    <button
                      key={st.stepNum}
                      onClick={() => navigateToChapterStep(currentChapter.id, st.stepNum)}
                      title={`Step ${st.stepNum}: ${st.stageLabel || st.label}`}
                      className="flex-1 h-1.5 rounded-full transition-all hover:opacity-100"
                      style={{
                        backgroundColor: isCur
                          ? 'var(--accent-primary)'
                          : isPast
                          ? 'var(--positive-badge)'
                          : 'var(--border-strong)',
                        opacity: isCur ? 1 : isPast ? 0.75 : 0.4,
                      }}
                    />
                  );
                })}
              </div>
              <span className="hidden xl:inline text-xs font-medium ux-text-body truncate max-w-[160px]">
                {currentStep.stageLabel || currentStep.label}
              </span>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2 text-xs font-medium ux-text-muted">
              <span>All {chapters.length} Chapters</span>
            </div>
          )}

          {/* Right: Audio Speaker Toggle + Global Language Switcher + Search + Hamburger Settings */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleGlobalVoice}
              className={`inline-flex items-center gap-1.5 px-1.5 sm:px-2.5 py-1.5 min-h-[34px] rounded-lg text-xs font-bold transition ${
                voiceEnabled ? 'ux-btn-primary' : 'ux-nav-item'
              }`}
              title={
                voiceEnabled
                  ? 'Turn off Page Audio Walkthrough'
                  : 'Listen to Page Audio Walkthrough'
              }
              aria-label={voiceEnabled ? 'Mute Page Audio Guide' : 'Enable Page Audio Guide'}
            >
              {voiceEnabled ? (
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 ux-text-muted shrink-0" />
              )}
              <span className="hidden lg:inline">{voiceEnabled ? 'Audio ON' : 'Page Audio'}</span>
            </button>

            <button
              onClick={() => setShowSearchModal(true)}
              className="inline-flex items-center gap-1.5 px-1.5 sm:px-2.5 py-1.5 min-h-[34px] rounded-lg ux-nav-item text-xs font-medium"
              title="Search chapters, OOP, Ownership, Big-O (Ctrl+K)"
              aria-label="Search"
            >
              <Search className="w-3.5 h-3.5 ux-text-muted" />
              <span className="hidden sm:inline-flex xl:inline ux-kbd">Ctrl K</span>
            </button>

            {/* TOP-RIGHT GLOBAL LANGUAGE SWITCHER */}
            <div className="relative" ref={langMenuRef}>
              <button
                onClick={() => setIsLangMenuOpen((v) => !v)}
                aria-expanded={isLangMenuOpen}
                aria-haspopup="listbox"
                title="Switch active programming language across the entire site"
                className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 min-h-[34px] rounded-lg ux-badge-primary text-xs font-bold transition hover:opacity-90"
              >
                <Code2 className="w-3.5 h-3.5 shrink-0" />
                <span>{activeLangMeta.name}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                    isLangMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {isLangMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.12 }}
                    role="listbox"
                    className="absolute right-0 mt-2 w-64 rounded-xl ux-card shadow-xl overflow-hidden z-50"
                  >
                    <div
                      className="px-3.5 py-2.5 border-b ux-inset"
                      style={{ borderColor: 'var(--border-card)' }}
                    >
                      <div className="text-[11px] font-bold uppercase tracking-wider ux-text-muted">
                        Workspace Language
                      </div>
                      <div className="text-[11px] ux-text-body mt-0.5">
                        Updates Ch. 01 track, labs & all code examples
                      </div>
                    </div>

                    <div className="p-1.5 space-y-1">
                      {SUPPORTED_LANGUAGES.map((lang) => {
                        const isActive = lang.id === selectedLang;
                        return (
                          <button
                            key={lang.id}
                            role="option"
                            aria-selected={isActive}
                            onClick={() => handleSelectLang(lang.id)}
                            className={`w-full px-3 py-2.5 rounded-lg text-left flex items-start justify-between gap-2 transition ${
                              isActive ? 'ux-nav-item-active' : 'ux-nav-item'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold">{lang.name}</span>
                                <span className="text-[10px] font-mono opacity-70">
                                  {lang.fileName}
                                </span>
                              </div>
                              <div className="text-[11px] opacity-75 mt-0.5">{lang.paradigm}</div>
                            </div>
                            {isActive && (
                              <Check
                                className="w-4 h-4 shrink-0 mt-0.5"
                                style={{ color: 'var(--accent-primary)' }}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right-Side Hamburger / Settings Drawer Trigger */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 min-h-[34px] rounded-lg ux-inset-interactive text-xs font-semibold shrink-0"
              title="Open Menu: Language, Themes, Decision Tree & Glossary"
              aria-label="Open Settings Menu"
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: currentThemeObj.previewColors[1] }}
              />
              <span className="hidden sm:inline font-mono text-[11px] font-bold ux-text-main">
                {confidenceXp} XP
              </span>
              {currentStreak > 0 && (
                <span
                  className="hidden md:inline-flex items-center gap-0.5 font-mono text-[11px] font-bold"
                  style={{ color: '#D97706' }}
                  title={`${currentStreak}-day study streak`}
                >
                  <Flame className="w-3 h-3" />
                  {currentStreak}d
                </span>
              )}
              <Menu className="w-3.5 h-3.5 ux-text-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          RIGHT-ALIGNED HAMBURGER MENU DRAWER (Language, Themes, XP, Tools)
          ===================================================================== */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Settings and Preferences"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-full max-w-sm ux-card h-full overflow-y-auto p-5 space-y-6 border-l"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <div
                className="flex items-center justify-between pb-4 border-b"
                style={{ borderColor: 'var(--border-card)' }}
              >
                <div>
                  <div className="font-bold text-sm ux-text-main">CP Pattern Atlas · UpSkill</div>
                  <div className="text-xs ux-text-muted">Language, Themes, Streaks &amp; Backup</div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close settings"
                  className="p-2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg ux-nav-item"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 1. Programming Language */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ux-text-muted">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Programming Language</span>
                </div>
                <div className="space-y-1.5">
                  {SUPPORTED_LANGUAGES.map((lang) => {
                    const isCurrent = selectedLang === lang.id;
                    return (
                      <button
                        key={lang.id}
                        onClick={() => handleSelectLang(lang.id)}
                        className={`w-full p-3 rounded-xl text-left flex items-start justify-between gap-3 transition ${
                          isCurrent ? 'ux-nav-item-active' : 'ux-inset-interactive'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold">{lang.name}</span>
                            <span className="text-[10px] font-mono opacity-75">
                              {lang.fileName}
                            </span>
                          </div>
                          <div className="text-[11px] opacity-80 mt-0.5">{lang.paradigm}</div>
                        </div>
                        {isCurrent && (
                          <span className="text-[11px] font-mono font-bold shrink-0">Active</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Color Theme */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ux-text-muted">
                  <Palette className="w-3.5 h-3.5" />
                  <span>Color Theme</span>
                </div>
                <div className="space-y-1.5">
                  {THEMES.map((t) => {
                    const isCurrent = activeTheme === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setActiveTheme(t.id)}
                        className={`w-full p-3 rounded-xl text-left flex items-center justify-between gap-3 transition ${
                          isCurrent ? 'ux-nav-item-active' : 'ux-inset-interactive'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex items-center -space-x-1">
                            {t.previewColors.map((hex, i) => (
                              <span
                                key={i}
                                className="w-3.5 h-3.5 rounded-full border border-black/20"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </span>
                          <div>
                            <div className="text-xs font-bold">{t.name}</div>
                            <div className="text-[10px] opacity-75">{t.badge}</div>
                          </div>
                        </div>
                        {isCurrent && <span className="text-[11px] font-mono font-bold">Active</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Mastery Progress & 14-Day Study Streak Heatmap */}
              <div className="p-4 rounded-xl ux-inset space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold ux-text-muted">Confidence Rank</span>
                    <span className="font-mono font-bold" style={{ color: 'var(--accent-primary)' }}>
                      {confidenceXp} / {rankInfo.nextXp} XP
                    </span>
                  </div>
                  <div className="text-sm font-bold ux-text-main">{rankInfo.title}</div>
                  <div className="w-full h-1.5 rounded-full ux-card overflow-hidden">
                    <div
                      className="h-full transition-all duration-500"
                      style={{
                        width: `${Math.min(100, Math.round((confidenceXp / rankInfo.nextXp) * 100))}%`,
                        backgroundColor: 'var(--accent-primary)',
                      }}
                    />
                  </div>
                </div>

                {/* 14-Day Activity Heatmap */}
                <div
                  className="pt-3 border-t space-y-2"
                  style={{ borderColor: 'var(--border-card)' }}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1 font-bold ux-text-main">
                      <Flame className="w-3.5 h-3.5" style={{ color: '#D97706' }} />
                      <span>Daily Study Streak</span>
                    </span>
                    <span
                      className="font-mono font-extrabold"
                      style={{ color: currentStreak > 0 ? '#D97706' : 'var(--text-muted)' }}
                    >
                      {currentStreak} {currentStreak === 1 ? 'day' : 'days'}
                    </span>
                  </div>
                  <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }}>
                    {last14Days.map((d) => {
                      const level = d.count === 0 ? 0 : d.count >= 4 ? 3 : d.count >= 2 ? 2 : 1;
                      return (
                        <div
                          key={d.key}
                          title={`${d.label}: ${d.count} ${d.count === 1 ? 'activity' : 'activities'}`}
                          className="aspect-square rounded-[4px] border transition"
                          style={{
                            borderColor: 'var(--border-card)',
                            backgroundColor:
                              level === 0
                                ? 'var(--bg-card)'
                                : 'var(--positive-badge)',
                            opacity: level === 0 ? 0.55 : level === 1 ? 0.45 : level === 2 ? 0.72 : 1,
                          }}
                        />
                      );
                    })}
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono ux-text-muted">
                    <span>14 days ago</span>
                    <span>Today</span>
                  </div>
                </div>
              </div>

              {/* 4. Zero-Login Portable Backup (Export / Import JSON) */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider ux-text-muted">
                  Portable Backup (Zero-Login)
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleExportBackup}
                    className="px-3 py-2 rounded-xl ux-inset-interactive text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                    <span>Export .json</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => importFileRef.current?.click()}
                    className="px-3 py-2 rounded-xl ux-inset-interactive text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" style={{ color: 'var(--positive-badge)' }} />
                    <span>Import .json</span>
                  </button>
                  <input
                    ref={importFileRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportBackup}
                    className="hidden"
                  />
                </div>
              </div>

              {/* 5. Quick Reference Tools */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider ux-text-muted">
                  Quick References
                </div>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    setShowDecisionTree(true);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl ux-inset-interactive text-xs font-semibold flex items-center justify-between"
                >
                  <span className="inline-flex items-center gap-2">
                    <HelpCircle className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    <span>30-Second Decision Tree</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 ux-text-muted" />
                </button>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    setShowJargonModal(true);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl ux-inset-interactive text-xs font-semibold flex items-center justify-between"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    <span>Plain-English Glossary ({JARGON_DICTIONARY.length})</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 ux-text-muted" />
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Global Instant Search Modal (Ctrl+K) */}
      {showSearchModal && (
        <div
          onClick={() => setShowSearchModal(false)}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-start justify-center p-2.5 sm:p-4 pt-12 sm:pt-24"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Global Instant Search"
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full rounded-xl sm:rounded-2xl ux-card overflow-hidden shadow-2xl"
          >
            <div
              className="flex items-center gap-3 px-4 py-3.5 border-b"
              style={{ borderColor: 'var(--border-card)' }}
            >
              <Search className="w-4 h-4 shrink-0 ux-text-muted" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search topics, algorithms, and glossary"
                placeholder={`Search ${activeLangMeta.name}, Big-O, Patterns, System Design, LLD, SQL...`}
                className="w-full bg-transparent text-sm ux-text-main focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowSearchModal(false)}
                aria-label="Close search"
                className="p-2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg ux-nav-item"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2.5 max-h-[60vh] overflow-y-auto space-y-1">
              {searchResults.length === 0 ? (
                <div className="p-6 text-center text-xs ux-text-muted">
                  No matches for "{searchQuery}". Try "Big-O", "OOP", "Ownership", or "DP".
                </div>
              ) : (
                searchResults.map((res, idx) => (
                  <button
                    key={idx}
                    onClick={res.action}
                    className="w-full px-3 py-2.5 rounded-xl ux-nav-item text-left flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ux-badge-primary shrink-0">
                          {res.kind}
                        </span>
                        <span className="text-xs font-bold ux-text-main truncate">
                          <InlineText text={res.title} />
                        </span>
                      </div>
                      <p className="text-[11px] ux-text-muted mt-0.5 line-clamp-1">
                        <InlineText text={res.subtitle} />
                      </p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0 ux-text-muted" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Plain-English Jargon Glossary Modal */}
      {showJargonModal && (
        <div
          onClick={() => setShowJargonModal(false)}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Plain-English Glossary"
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full rounded-xl sm:rounded-2xl ux-card overflow-hidden shadow-2xl"
          >
            <div
              className="flex items-center justify-between px-5 py-3.5 ux-inset border-b"
              style={{ borderColor: 'var(--border-card)' }}
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                <h3 className="text-sm sm:text-base font-bold ux-text-main">
                  Plain-English Glossary ({JARGON_DICTIONARY.length} Terms)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowJargonModal(false)}
                aria-label="Close glossary"
                className="p-2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg ux-nav-item"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-[78vh] overflow-y-auto">
              {JARGON_DICTIONARY.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl ux-inset space-y-1.5">
                  <div className="text-xs sm:text-sm font-bold" style={{ color: 'var(--accent-primary)' }}>
                    {item.term}
                  </div>
                  <p className="text-xs ux-text-main leading-relaxed"><InlineText text={item.plainEnglish} /></p>
                  <p
                    className="text-[11px] ux-text-muted leading-relaxed pt-1 border-t"
                    style={{ borderColor: 'var(--border-card)' }}
                  >
                    <strong>Analogy:</strong> <InlineText text={item.analogy} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 30-Second Pattern Decision Tree Modal */}
      {showDecisionTree && (
        <div
          onClick={() => setShowDecisionTree(false)}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="30-Second Pattern Decision Tree"
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full rounded-xl sm:rounded-2xl ux-card overflow-hidden shadow-2xl"
          >
            <div
              className="flex items-center justify-between px-5 py-3.5 ux-inset border-b"
              style={{ borderColor: 'var(--border-card)' }}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                <h3 className="text-sm sm:text-base font-bold ux-text-main">
                  30-Second Pattern Decision Tree
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowDecisionTree(false)}
                aria-label="Close decision tree"
                className="p-2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg ux-nav-item"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className="p-4 divide-y max-h-[78vh] overflow-y-auto"
              style={{ borderColor: 'var(--border-card)' }}
            >
              {[
                { q: '1. Find a PAIR or TRIPLET with target sum/area in a sorted array?', ans: 'Two Pointers → Opposite Ends', target: ['two-pointers', 'opposite-ends'] },
                { q: '2. Detect a CYCLE or find linked list middle in O(1) space?', ans: 'Two Pointers → Fast & Slow', target: ['two-pointers', 'fast-and-slow'] },
                { q: '3. Remove duplicates or compact an array IN-PLACE?', ans: 'Two Pointers → Read / Write', target: ['two-pointers', 'read-write'] },
                { q: '4. Longest or shortest CONTIGUOUS subarray satisfying a monotonic rule?', ans: 'Sliding Window → Variable-Size Window', target: ['sliding-window', 'variable-window'] },
                { q: '5. Max sum or anagram match over an EXACT length-K window?', ans: 'Sliding Window → Fixed-Size Window', target: ['sliding-window', 'fixed-window'] },
                { q: '6. Maximum/Minimum inside every length-K window in strict O(N)?', ans: 'Sliding Window → Monotonic Deque', target: ['sliding-window', 'monotonic-deque'] },
                { q: '7. First element >= X in a sorted or rotated array?', ans: 'Binary Search → Monotonic Boundary', target: ['binary-search', 'boundary-binary-search'] },
                { q: '8. "Minimize the maximum..." or minimum feasible speed/capacity?', ans: 'Binary Search → Answer Space', target: ['binary-search', 'bs-on-answer'] },
                { q: '9. Count subarrays with exact sum == K with NEGATIVE numbers?', ans: 'Prefix Sums → Prefix Sum + HashMap', target: ['prefix-sums', 'prefix-sum-hashmap'] },
                { q: '10. Batch range additions [L..R] +val in O(1) per update?', ans: 'Prefix Sums → Difference Array', target: ['prefix-sums', 'difference-array'] },
                { q: '11. Pair or anagram grouping in an UNSORTED array?', ans: 'Hashing → Complement HashMap', target: ['hashing-maps', 'complement-lookup'] },
                { q: '12. Next Greater/Smaller element or largest histogram rectangle?', ans: 'Monotonic Stack', target: ['monotonic-stack', 'next-greater'] },
                { q: '13. Max non-overlapping intervals or merge intervals?', ans: 'Greedy → Sort by End/Start Time', target: ['greedy-intervals', 'interval-scheduling'] },
                { q: '14. Generate ALL subsets, combinations, or permutations (N ≤ 20)?', ans: 'Recursion & Backtracking', target: ['recursion-backtracking', 'subsets-backtracking'] },
                { q: '15. Unweighted shortest path in grid/graph or course prerequisites?', ans: 'Graphs → BFS & Topological Sort', target: ['graphs-bfs-dfs', 'bfs-shortest-path'] },
                { q: '16. Connected components, tree subtrees, or directed cycle detection?', ans: 'Graphs → 3-Color DFS', target: ['graphs-bfs-dfs', 'dfs-trees-cycles'] },
                { q: '17. Weighted shortest path with non-negative edges (w ≥ 0)?', ans: "Dijkstra's Shortest Path (Min-Heap)", target: ['dijkstra-union-find', 'dijkstra-shortest-path'] },
                { q: '18. Dynamically merge groups or detect undirected cycles?', ans: 'Disjoint Set Union (Union-Find)', target: ['dijkstra-union-find', 'dsu-union-find'] },
                { q: '19. Count ways mod 10⁹+7 or optimize overlapping subproblems?', ans: 'Dynamic Programming (1D / 2D Knapsack)', target: ['dynamic-programming', 'dp-2d-knapsack-lcs'] },
                { q: '20. Single unique number in O(1) space, primes, or a^b mod M?', ans: 'Bit Manipulation & Number Theory', target: ['bit-manipulation-math', 'math-sieve-modpow'] },
                { q: '21. Top-K streaming elements or live Running Median?', ans: 'Heaps → Size-K Heap / Two Heaps', target: ['heaps-priority-queues', 'two-heaps-median'] },
                { q: '22. Live point updates + range sum/min/max queries in O(log N)?', ans: 'Fenwick Tree (BIT) or Segment Tree', target: ['range-query-trees', 'segment-tree'] },
                { q: '23. Prefix autocomplete / Max-XOR, or O(N+M) exact substring match?', ans: 'String Algorithms → Trie or KMP', target: ['string-algorithms', 'trie-prefix-tree'] },
                { q: '24. Count inversions (i < j, a[i] > a[j]) in O(N log N)?', ans: 'Merge Sort Inversion Count', target: ['sorting-divide-conquer', 'merge-sort-inversions'] },
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={() => {
                    handleJumpAlgorithm(item.target[0], item.target[1]);
                    setShowDecisionTree(false);
                  }}
                  className="w-full py-3 px-2 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-black/[0.025] transition"
                >
                  <div className="space-y-0.5">
                    <div className="text-xs ux-text-main font-semibold">{item.q}</div>
                    <div className="text-xs font-mono font-bold" style={{ color: 'var(--accent-primary)' }}>
                      {item.ans}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 ux-text-muted shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Slide-Over Chapter Drawer */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSidebarOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-72 max-w-[85vw] h-full"
            >
              <CourseSidebar
                chapters={chapters}
                selectedLang={selectedLang}
                viewMode={viewMode}
                activeChapterId={currentChapter.id}
                activeStepNum={safeStepNum}
                completedChecks={completedChecks}
                onOpenOverview={() => setViewMode('overview')}
                onSelectChapterStep={navigateToChapterStep}
                onCloseMobile={() => setIsMobileSidebarOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          MAIN ALGO-LAB SPLIT WORKSPACE: Left Chapter Rail + Focused Step Stage
          ===================================================================== */}
      <div className="flex-1 flex w-full min-w-0">
        {isSidebarOpen && (
          <aside className="hidden lg:block w-64 xl:w-72 shrink-0 sticky top-[52px] h-[calc(100dvh-52px)]">
            <CourseSidebar
              chapters={chapters}
              selectedLang={selectedLang}
              viewMode={viewMode}
              activeChapterId={currentChapter.id}
              activeStepNum={safeStepNum}
              completedChecks={completedChecks}
              onOpenOverview={() => setViewMode('overview')}
              onSelectChapterStep={navigateToChapterStep}
            />
          </aside>
        )}

        {/* Right Column: Focused Lesson Canvas + Signature Docked Bottom Stepper */}
        <div className="flex-1 min-w-0 flex flex-col">
          <main className="flex-1 min-w-0 max-w-6xl mx-auto w-full px-3.5 sm:px-7 lg:px-10 py-5 sm:py-8">
            {viewMode === 'overview' ? (
              <HomeJourneyView
                chapters={chapters}
                selectedLang={selectedLang}
                onSelectLang={handleSelectLang}
                completedChecks={completedChecks}
                confidenceXp={confidenceXp}
                currentStreak={currentStreak}
                rankInfo={rankInfo}
                lastLocation={lastLocation}
                onResume={() => {
                  if (lastLocation) {
                    navigateToChapterStep(lastLocation.chapterId, lastLocation.stepNum);
                  } else {
                    navigateToChapterStep('lang-basics', 1);
                  }
                }}
                onSelectChapterStep={navigateToChapterStep}
                onOpenSearch={() => setShowSearchModal(true)}
              />
            ) : (
              <div className="space-y-6">
                {/* Clean Algo-Lab Byte-Sized Step Header (Zero Nested Card Clutter) */}
                <header className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1.5 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className="font-mono font-bold uppercase tracking-wider"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          Chapter {currentChapter.number} · {currentChapter.title}
                        </span>
                        <span className="ux-text-muted">•</span>
                        <span className="font-mono ux-text-muted">
                          Step {safeStepNum} of {currentChapter.steps.length}
                        </span>
                        {currentStep.checkKey && completedChecks[currentStep.checkKey] && (
                          <>
                            <span className="ux-text-muted">•</span>
                            <span
                              className="font-semibold"
                              style={{ color: 'var(--positive-badge)' }}
                            >
                              ✓ Mastered
                            </span>
                          </>
                        )}
                      </div>

                      <h1 className="text-2xl sm:text-3xl font-extrabold ux-text-main tracking-tight">
                        <InlineText text={currentStep.title} />
                      </h1>
                      {currentStep.subtitle &&
                        !(
                          currentStep.kind === 'algo-intuition' &&
                          activeVariantObj?.howItWorks?.headline &&
                          currentStep.subtitle === activeVariantObj.howItWorks.headline
                        ) && (
                          <p className="text-sm ux-text-body leading-relaxed">
                            <InlineText text={currentStep.subtitle} />
                          </p>
                        )}
                    </div>

                    {/* Optional Complexity Chips (Algorithm Chapters) + Share URL */}
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      {currentStep.timeComplexity && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ux-inset text-[11px] font-mono font-semibold">
                          <Clock className="w-3 h-3" style={{ color: 'var(--positive-badge)' }} />
                          {currentStep.timeComplexity.split(' ')[0]}
                        </span>
                      )}
                      {currentStep.spaceComplexity && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ux-inset text-[11px] font-mono font-semibold">
                          <Cpu className="w-3 h-3" style={{ color: 'var(--accent-primary)' }} />
                          {currentStep.spaceComplexity.split(' ')[0]}
                        </span>
                      )}
                      <button
                        onClick={handleCopyLink}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ux-nav-item text-[11px] font-semibold"
                        title={`Copy #/${currentChapter.id}/${safeStepNum}`}
                      >
                        <Link2 className="w-3 h-3" style={{ color: 'var(--accent-primary)' }} />
                        <span>{copiedLink ? 'Copied' : 'Link'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Subtle Sub-Pattern Switcher for Multi-Variant Algorithm Chapters */}
                  {currentChapter.variantAnchors && currentChapter.variantAnchors.length > 1 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {currentChapter.variantAnchors.map((anchor) => {
                        const isCurVar = currentStep.variantId === anchor.variantId;
                        const isVarDone = !!completedChecks[anchor.checkKey];
                        return (
                          <button
                            key={anchor.variantId}
                            onClick={() =>
                              navigateToChapterStep(currentChapter.id, anchor.startStepNum)
                            }
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition inline-flex items-center gap-1.5 ${
                              isCurVar ? 'ux-badge-primary' : 'ux-inset-interactive'
                            }`}
                          >
                            <span>{anchor.variantName}</span>
                            {isVarDone && (
                              <span style={{ color: 'var(--positive-badge)' }}>✓</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </header>

                {/* FOCUSED SINGLE-STEP STAGE */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentChapter.id}-${safeStepNum}-${selectedLang}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-5"
                  >
                    {/* 1. Chapter 01: Dynamic Language Fundamentals & Live Tracer */}
                    {(currentStep.kind === 'lang-module' ||
                      currentStep.kind === 'lang-tracer') && (
                      <LanguagesHubView
                        selectedLang={selectedLang}
                        onSelectLang={handleSelectLang}
                        activeTab={currentStep.langTab}
                        onChangeTab={(tabId) => {
                          const targetIdx = currentChapter.steps.findIndex(
                            (s) => s.langTab === tabId
                          );
                          if (targetIdx >= 0) {
                            navigateToChapterStep(currentChapter.id, targetIdx + 1);
                          }
                        }}
                        completedChecks={completedChecks}
                        onCompleteCheck={handleCompleteCheck}
                        onOpenFoundation={handleJumpFoundation}
                        onOpenAlgorithm={handleJumpAlgorithm}
                        hideChrome
                      />
                    )}

                    {/* 2. Chapters 02 - 07: CS & DS Foundations Interactive Labs & Concept Checks */}
                    {(currentStep.kind === 'foundation-lab' ||
                      currentStep.kind === 'foundation-concepts') && (
                      <FoundationsTab
                        key={`${currentStep.moduleId}-${currentStep.kind}`}
                        selectedLang={selectedLang}
                        onSelectLang={handleSelectLang}
                        onEarnXp={handleEarnXp}
                        completedChecks={completedChecks}
                        onCompleteCheck={handleCompleteCheck}
                        initialModuleId={currentStep.moduleId}
                        forcedSectionTab={
                          currentStep.kind === 'foundation-lab' ? 'lab' : 'concepts'
                        }
                        hideChrome
                      />
                    )}

                    {/* 3. Chapters 08 - 23: Algorithm Visual Walkthrough */}
                    {currentStep.kind === 'algo-visualize' && activeVariantObj && (
                      <div className="space-y-5">
                        {activeVariantObj.eli10Analogy && (
                          <div className="rounded-xl ux-editorial-quote px-4 py-3 text-xs sm:text-sm leading-relaxed">
                            <strong style={{ color: 'var(--accent-primary)' }}>
                              Everyday intuition:{' '}
                            </strong>
                            <span className="ux-text-main"><InlineText text={activeVariantObj.eli10Analogy} /></span>
                          </div>
                        )}
                        <AlgorithmVisualizer
                          variantId={activeVariantObj.id}
                          onEarnXp={(amt) => handleEarnXp(amt, 'Correct Step Prediction')}
                        />
                      </div>
                    )}

                    {/* 4. Chapters 08 - 23: Algorithm Intuition & Mastery Check */}
                    {currentStep.kind === 'algo-intuition' && activeVariantObj && (
                      <HowItWorksSection
                        key={activeVariantObj.id}
                        data={activeVariantObj.howItWorks}
                        eli10Analogy={null}
                        confidenceCheck={activeVariantObj.confidenceCheck}
                        variantId={activeVariantObj.id}
                        completedChecks={completedChecks}
                        onCompleteCheck={handleCompleteCheck}
                      />
                    )}

                    {/* 5. Chapters 08 - 23: Algorithm When to Apply & Clues */}
                    {currentStep.kind === 'algo-radar' && activeVariantObj && (
                      <div className="space-y-5">
                        <WhenToApplySection data={activeVariantObj.whenToApply} />
                        <PatternCluesSection
                          clues={activeVariantObj.cluesToLookOutFor}
                          variantName={activeVariantObj.name}
                        />
                      </div>
                    )}

                    {/* 6. Chapters 08 - 23: Algorithm Code Template & Contest Practice */}
                    {currentStep.kind === 'algo-code' && activeVariantObj && (
                      <div className="space-y-5">
                        <CodeTemplateViewer
                          templates={activeVariantObj.templates}
                          variantName={activeVariantObj.name}
                          selectedLang={selectedLang}
                          onSelectLang={handleSelectLang}
                        />
                        <PracticeProblemsSection
                          problems={activeVariantObj.practiceProblems}
                          variantName={activeVariantObj.name}
                          selectedLang={selectedLang}
                          onCompleteCheck={handleCompleteCheck}
                          onRecordActivity={recordDailyActivity}
                        />
                      </div>
                    )}

                    {/* 7. Chapter 24: Pattern Recognition Gym */}
                    {currentStep.kind === 'gym' && (
                      <PatternQuizAndComparison
                        completedChecks={completedChecks}
                        onCompleteCheck={handleCompleteCheck}
                        onSelectPattern={handleJumpAlgorithm}
                        activeSubTab={currentStep.gymTab}
                        onChangeSubTab={(tabId) => {
                          const targetIdx = currentChapter.steps.findIndex(
                            (s) => s.gymTab === tabId
                          );
                          if (targetIdx >= 0) {
                            navigateToChapterStep(currentChapter.id, targetIdx + 1);
                          }
                        }}
                        hideChrome
                      />
                    )}

                    {/* 8. Chapter 25 · Step 1: FAANG Company-Wise & Pattern-Wise DSA Sheet */}
                    {currentStep.kind === 'faang-sheet' && (
                      <FaangDsaSheet
                        selectedLang={selectedLang}
                        onJumpAlgorithm={handleJumpAlgorithm}
                        onRecordActivity={recordDailyActivity}
                        onEarnXp={handleEarnXp}
                      />
                    )}

                    {/* 9. Chapter 25 · Step 2: Timed Mock Interview & OA Simulator */}
                    {currentStep.kind === 'mock-interview' && (
                      <MockInterviewStudio
                        selectedLang={selectedLang}
                        onJumpAlgorithm={handleJumpAlgorithm}
                        onRecordActivity={recordDailyActivity}
                        onEarnXp={handleEarnXp}
                      />
                    )}

                    {/* 10. Chapter 25 · Step 3: Guided Study Roadmaps & Spaced-Repetition Queue */}
                    {currentStep.kind === 'study-roadmap' && (
                      <StudyRoadmapHub
                        onJumpAlgorithm={handleJumpAlgorithm}
                        onNavigateChapter={navigateToChapterStep}
                        onRecordActivity={recordDailyActivity}
                        onEarnXp={handleEarnXp}
                      />
                    )}

                    {/* 11. Chapters 26 - 28: HLD, Core CS/SQL & AI/DevOps Animated Visual Labs */}
                    {currentStep.kind === 'interview-track' && (
                      <InterviewTracksView
                        track={currentStep.track}
                        stepKind={currentStep.trackStep}
                        completedChecks={completedChecks}
                        onCompleteCheck={handleCompleteCheck}
                      />
                    )}

                    {/* 12. Chapter 29: Low-Level Design (LLD), SOLID & Machine Coding */}
                    {currentStep.kind === 'lld-track' && (
                      <LldStudioView
                        stepKind={currentStep.lldStep}
                        selectedLang={selectedLang}
                        completedChecks={completedChecks}
                        onCompleteCheck={handleCompleteCheck}
                      />
                    )}

                    {/* 13. Chapter 30: Backend, Frontend & API Security */}
                    {currentStep.kind === 'web-security-track' && (
                      <WebSecurityLabView
                        stepKind={currentStep.webStep}
                        completedChecks={completedChecks}
                        onCompleteCheck={handleCompleteCheck}
                      />
                    )}

                    {/* 14. Chapter 31: Behavioral & STAR Story Studio */}
                    {currentStep.kind === 'behavioral-track' && (
                      <BehavioralStarView
                        stepKind={currentStep.behavStep}
                        completedChecks={completedChecks}
                        onCompleteCheck={handleCompleteCheck}
                        onRecordActivity={recordDailyActivity}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </main>

          {/* =================================================================
              SIGNATURE ALGO-LAB IN-FLOW BOTTOM STEPPER BAR
              Positioned cleanly below <main> so it never overlaps diagrams!
              ================================================================= */}
          {viewMode === 'chapter' && (
            <footer
              className="mt-auto ux-mobile-nav border-t"
              style={{ borderColor: 'var(--border-card)' }}
            >
              <div className="max-w-6xl mx-auto px-3 sm:px-7 lg:px-10 h-[58px] flex items-center justify-between gap-2 sm:gap-4">
                {/* Left: Previous Step / Chapter */}
                {prevTarget ? (
                  <button
                    onClick={() =>
                      navigateToChapterStep(prevTarget.chapterId, prevTarget.stepNum)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg ux-inset-interactive text-xs font-semibold max-w-[140px] sm:max-w-[260px] md:max-w-[320px]"
                    title={`Previous: ${prevTarget.label} (Alt+←)`}
                  >
                    <ChevronLeft className="w-4 h-4 shrink-0" />
                    <span className="truncate hidden sm:inline">{prevTarget.label}</span>
                    <span className="sm:hidden">Prev</span>
                  </button>
                ) : (
                  <div className="w-16" />
                )}

                {/* Center: Clickable Step Dots (Desktop) OR Chapter Drawer Trigger (Mobile) */}
                <div className="flex items-center justify-center min-w-0">
                  <div className="hidden md:flex items-center gap-1.5">
                    {headerSegments.map((st) => {
                      const isCur = st.stepNum === safeStepNum;
                      return (
                        <button
                          key={st.stepNum}
                          onClick={() =>
                            navigateToChapterStep(currentChapter.id, st.stepNum)
                          }
                          title={`Step ${st.stepNum}: ${st.stageLabel || st.label}`}
                          className={`h-2 rounded-full transition-all ${
                            isCur ? 'w-6' : 'w-2 opacity-40 hover:opacity-80'
                          }`}
                          style={{
                            backgroundColor: isCur
                              ? 'var(--accent-primary)'
                              : 'var(--text-muted)',
                          }}
                        />
                      );
                    })}
                  </div>

                  {/* Mobile Tap-to-Open Chapters Pill */}
                  <button
                    onClick={() => setIsMobileSidebarOpen(true)}
                    className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ux-card text-[11px] font-mono font-bold ux-text-main"
                  >
                    <span>
                      Ch.{currentChapter.number} · {safeStepNum}/{currentChapter.steps.length}
                    </span>
                    <ChevronDown className="w-3 h-3 opacity-70" />
                  </button>
                </div>

                {/* Right: Next Step / Next Chapter */}
                {nextTarget ? (
                  <button
                    onClick={() =>
                      navigateToChapterStep(nextTarget.chapterId, nextTarget.stepNum)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg ux-btn-primary text-xs font-semibold max-w-[160px] sm:max-w-[280px] md:max-w-[340px]"
                    title={`Next: ${nextTarget.label} (Alt+→)`}
                  >
                    <span className="truncate hidden sm:inline">
                      {nextTarget.isChapterJump
                        ? `Next: ${nextTarget.label}`
                        : nextTarget.label}
                    </span>
                    <span className="sm:hidden">
                      {nextTarget.isChapterJump ? 'Next Ch.' : 'Next'}
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                ) : (
                  <button
                    onClick={() => setViewMode('overview')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg ux-btn-primary text-xs font-semibold"
                  >
                    <span>All Chapters</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                )}
              </div>
            </footer>
          )}
          {/* Floating Audio Narration Overlay Pill */}
          <AudioNarrationOverlay />
        </div>
      </div>
    </div>
  );
}
