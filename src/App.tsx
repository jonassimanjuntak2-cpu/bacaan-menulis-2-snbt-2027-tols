import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Volume2,
  Pause,
  Play,
  Square,
} from 'lucide-react';
import { QUESTION_GROUPS, QUESTIONS, TOTAL_QUESTIONS, getQuestionById } from './data/questionsData';
import type { AppMode, AppScreen, ProgressState } from './types/quiz';
import { calculateIRTResults } from './utils/irtScoring';
import {
  TRYOUT_TOTAL_SECONDS,
  clearProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import { CoverScreen } from './components/CoverScreen';
import { StimulusPanel } from './components/StimulusPanel';
import { QuestionCard } from './components/QuestionCard';
import { ExplanationModal } from './components/ExplanationModal';
import { ConfirmModal } from './components/ConfirmModal';
import { ResultsScreen } from './components/ResultsScreen';

function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [screen, setScreen] = useState<AppScreen>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'workspace';
    }
    return 'cover';
  });
  const [mode, setMode] = useState<AppMode>(() => loadProgress().lastMode);
  const [textSize, setTextSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [explanationQuestionId, setExplanationQuestionId] = useState<number | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);

  const narrator = useSpeechNarrator();

  // Persist progress to localStorage safely
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Keep Fullscreen status synced with browser events (including ESC)
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Try Out countdown timer (runs only on workspace in tryout mode before submission)
  useEffect(() => {
    if (screen !== 'workspace' || mode !== 'tryout' || progress.tryoutSubmitted) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev.tryoutSubmitted) return prev;
        if (prev.tryoutRemainingSeconds <= 1) {
          return {
            ...prev,
            tryoutRemainingSeconds: 0,
            tryoutSubmitted: true,
            tryoutFinishedAt: new Date().toLocaleString('id-ID', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            }),
          };
        }
        return {
          ...prev,
          tryoutRemainingSeconds: prev.tryoutRemainingSeconds - 1,
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [screen, mode, progress.tryoutSubmitted]);

  // Auto navigate to results when timer hits 0 and submits tryout
  useEffect(() => {
    if (screen === 'workspace' && mode === 'tryout' && progress.tryoutSubmitted) {
      narrator.stop();
      setScreen('results');
    }
  }, [screen, mode, progress.tryoutSubmitted, narrator]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial inside restricted sandboxes
    }
  }, []);

  const currentGroupIndex =
    mode === 'practice' ? progress.practiceGroupIndex : progress.tryoutGroupIndex;
  const currentGroup = QUESTION_GROUPS[currentGroupIndex] ?? QUESTION_GROUPS[0];
  const groupQuestions = useMemo(
    () => QUESTIONS.filter((q) => q.groupId === currentGroup.id),
    [currentGroup.id]
  );

  const activeAnswers = mode === 'practice' ? progress.practiceAnswers : progress.tryoutAnswers;

  const practiceAnsweredCount = Object.values(progress.practiceAnswers).filter((v) => v.trim().length > 0).length;
  const tryoutAnsweredCount = Object.values(progress.tryoutAnswers).filter((v) => v.trim().length > 0).length;
  const tryoutFlaggedCount = Object.values(progress.tryoutFlagged).filter(Boolean).length;
  const activeAnsweredCount = mode === 'practice' ? practiceAnsweredCount : tryoutAnsweredCount;

  const irtSummary = useMemo(
    () => calculateIRTResults(QUESTIONS, progress.tryoutAnswers),
    [progress.tryoutAnswers]
  );

  const explanationQuestion =
    explanationQuestionId !== null ? getQuestionById(explanationQuestionId) ?? null : null;

  const handleGoHome = () => {
    narrator.stop();
    setExplanationQuestionId(null);
    setScreen('cover');
  };

  const handleStartPractice = () => {
    narrator.stop();
    setMode('practice');
    setProgress((prev) => ({ ...prev, lastMode: 'practice' }));
    setScreen('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTryout = () => {
    narrator.stop();
    setMode('tryout');
    if (progress.tryoutSubmitted) {
      setScreen('results');
      return;
    }
    setProgress((prev) => ({ ...prev, lastMode: 'tryout' }));
    setScreen('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetakeTryout = () => {
    narrator.stop();
    setExplanationQuestionId(null);
    setMode('tryout');
    setProgress((prev) => ({
      ...prev,
      tryoutAnswers: {},
      tryoutFlagged: {},
      tryoutGroupIndex: 0,
      tryoutRemainingSeconds: TRYOUT_TOTAL_SECONDS,
      tryoutSubmitted: false,
      tryoutFinishedAt: null,
      lastMode: 'tryout',
    }));
    setScreen('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchMode = (nextMode: AppMode) => {
    if (nextMode === mode) return;
    narrator.stop();
    setExplanationQuestionId(null);
    setMode(nextMode);
    setProgress((prev) => ({ ...prev, lastMode: nextMode }));
    if (nextMode === 'tryout' && progress.tryoutSubmitted) {
      setScreen('results');
    }
  };

  const handleChangeGroup = (idx: number) => {
    const safeIdx = Math.max(0, Math.min(QUESTION_GROUPS.length - 1, idx));
    narrator.stop();
    setProgress((prev) =>
      mode === 'practice'
        ? { ...prev, practiceGroupIndex: safeIdx }
        : { ...prev, tryoutGroupIndex: safeIdx }
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToQuestion = (questionId: number) => {
    const targetGroupIdx = QUESTION_GROUPS.findIndex((g) => g.questionIds.includes(questionId));
    if (targetGroupIdx === -1) return;

    const sameGroup = targetGroupIdx === currentGroupIndex;
    if (!sameGroup) {
      narrator.stop();
      setProgress((prev) =>
        mode === 'practice'
          ? { ...prev, practiceGroupIndex: targetGroupIdx }
          : { ...prev, tryoutGroupIndex: targetGroupIdx }
      );
    }

    window.setTimeout(() => {
      const el = document.getElementById(`soal-${questionId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, sameGroup ? 10 : 120);
  };

  const handleSelectAnswer = (questionId: number, value: string) => {
    setProgress((prev) => {
      if (mode === 'practice') {
        const nextChecked = { ...prev.practiceChecked };
        delete nextChecked[questionId];
        return {
          ...prev,
          practiceAnswers: { ...prev.practiceAnswers, [questionId]: value },
          practiceChecked: nextChecked,
        };
      }
      return {
        ...prev,
        tryoutAnswers: { ...prev.tryoutAnswers, [questionId]: value },
      };
    });
  };

  const handleCheckAnswer = (questionId: number) => {
    setProgress((prev) => ({
      ...prev,
      practiceChecked: { ...prev.practiceChecked, [questionId]: true },
    }));
  };

  const handleRevealAnswer = (questionId: number) => {
    setProgress((prev) => ({
      ...prev,
      practiceRevealed: { ...prev.practiceRevealed, [questionId]: true },
    }));
  };

  const handleToggleFlag = (questionId: number) => {
    setProgress((prev) => ({
      ...prev,
      tryoutFlagged: {
        ...prev.tryoutFlagged,
        [questionId]: !prev.tryoutFlagged[questionId],
      },
    }));
  };

  const handleConfirmFinishTryout = () => {
    narrator.stop();
    setShowFinishConfirm(false);
    setProgress((prev) => ({
      ...prev,
      tryoutSubmitted: true,
      tryoutFinishedAt: new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    }));
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmReset = () => {
    narrator.stop();
    const fresh = clearProgress();
    setProgress(fresh);
    setMode('practice');
    setExplanationQuestionId(null);
    setShowResetConfirm(false);
    setScreen('cover');
  };

  const cycleTextSize = () => {
    setTextSize((prev) => (prev === 'normal' ? 'large' : prev === 'large' ? 'xlarge' : 'normal'));
  };

  const isLowTime = mode === 'tryout' && progress.tryoutRemainingSeconds <= 180;

  // Render Cover Screen
  if (screen === 'cover') {
    return (
      <>
        <CoverScreen
          practiceAnsweredCount={practiceAnsweredCount}
          tryoutAnsweredCount={tryoutAnsweredCount}
          tryoutSubmitted={progress.tryoutSubmitted}
          totalQuestions={TOTAL_QUESTIONS}
          isFullscreen={isFullscreen}
          onStartPractice={handleStartPractice}
          onStartTryout={handleStartTryout}
          onOpenResults={() => setScreen('results')}
          onToggleFullscreen={toggleFullscreen}
          onRequestReset={() => setShowResetConfirm(true)}
        />
        <ConfirmModal
          open={showResetConfirm}
          title="Reset Seluruh Progres?"
          description="Semua jawaban pada Mode Latihan maupun Mode Try Out, tanda tinjau, dan sisa waktu akan dikembalikan ke kondisi awal."
          confirmLabel="Ya, Reset Progres"
          tone="danger"
          onConfirm={handleConfirmReset}
          onCancel={() => setShowResetConfirm(false)}
        />
      </>
    );
  }

  // Render Results Screen
  if (screen === 'results') {
    return (
      <>
        <ResultsScreen
          summary={irtSummary}
          questions={QUESTIONS}
          finishedAt={progress.tryoutFinishedAt}
          onReviewQuestion={(id) => setExplanationQuestionId(id)}
          onStartPractice={handleStartPractice}
          onRetakeTryout={handleRetakeTryout}
          onGoHome={handleGoHome}
          onRequestReset={() => setShowResetConfirm(true)}
        />
        <ExplanationModal
          question={explanationQuestion}
          userAnswer={explanationQuestion ? progress.tryoutAnswers[explanationQuestion.id] : undefined}
          narrator={narrator}
          onClose={() => {
            narrator.stop();
            setExplanationQuestionId(null);
          }}
        />
        <ConfirmModal
          open={showResetConfirm}
          title="Reset Seluruh Progres?"
          description="Semua jawaban, riwayat skor simulasi IRT, tanda tinjau, dan progres belajar Anda akan dihapus secara permanen dari penyimpanan browser ini."
          confirmLabel="Ya, Reset Progres"
          tone="danger"
          onConfirm={handleConfirmReset}
          onCancel={() => setShowResetConfirm(false)}
        />
      </>
    );
  }

  // Render Active Learning / Try Out Workspace
  const unansweredTryoutCount = TOTAL_QUESTIONS - tryoutAnsweredCount;

  return (
    <div className="flex min-h-screen flex-col bg-[#0B1120] text-slate-100">
      {/* Compact Sticky Top Toolbar (respects mobile height cap & IFP clarity) */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#0B1120]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Left: Home & Wordmark */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={handleGoHome}
              aria-label="Kembali ke halaman cover"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/60 hover:text-sky-200 whitespace-nowrap"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Cover</span>
            </button>
            <div className="hidden font-display text-sm font-bold tracking-tight text-white xl:block whitespace-nowrap">
              PBM Gacor Mister Jonas 2
            </div>
          </div>

          {/* Center: Mode Switcher + Timer (when tryout) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              className="inline-flex items-center rounded-xl border border-slate-700/80 bg-slate-900/80 p-1"
              role="tablist"
              aria-label="Pilih mode pengerjaan"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'practice'}
                onClick={() => handleSwitchMode('practice')}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === 'practice'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Latihan</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'tryout'}
                onClick={() => handleSwitchMode('tryout')}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === 'tryout'
                    ? 'bg-indigo-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Try Out</span>
              </button>
            </div>

            {mode === 'tryout' && (
              <div
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-sm font-bold tabular-nums whitespace-nowrap ${
                  isLowTime
                    ? 'border-rose-400/70 bg-rose-500/15 text-rose-200'
                    : 'border-slate-700 bg-slate-900/90 text-sky-200'
                }`}
                aria-label={`Sisa waktu try out ${formatCountdown(progress.tryoutRemainingSeconds)}`}
              >
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{formatCountdown(progress.tryoutRemainingSeconds)}</span>
              </div>
            )}
          </div>

          {/* Right: Text size, Fullscreen, Reset, Finish */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={cycleTextSize}
              title="Ubah ukuran teks untuk layar lebar / IFP"
              aria-label={`Ukuran teks saat ini ${textSize}, klik untuk mengubah`}
              className="hidden min-h-[40px] items-center rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 font-mono text-xs font-bold text-slate-200 transition-colors hover:border-sky-400/60 hover:text-sky-200 sm:inline-flex whitespace-nowrap"
            >
              {textSize === 'normal' ? 'A' : textSize === 'large' ? 'A+' : 'A++'}
            </button>

            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              aria-label="Reset progres"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-rose-400/60 hover:text-rose-200 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Reset Progres</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Keluar fullscreen' : 'Masuk fullscreen'}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-sky-200 whitespace-nowrap"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden lg:inline">{isFullscreen ? 'Keluar' : 'Fullscreen'}</span>
            </button>

            {mode === 'tryout' && (
              <button
                type="button"
                onClick={() => setShowFinishConfirm(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400 whitespace-nowrap"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Selesai</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
        {/* Per-Slide Motivational Header Banner (unique per group) */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-[#10182A] px-4 py-3">
          <div className="min-w-0">
            <p className="text-sm font-medium text-sky-200">{currentGroup.headerMotivation}</p>
            <p className="mt-0.5 text-xs text-slate-400">
              {currentGroup.code} · {currentGroup.label} · {currentGroup.questionRangeLabel}
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-medium text-slate-300 shrink-0">
            <span className="font-mono tabular-nums text-white">
              {activeAnsweredCount}/{TOTAL_QUESTIONS} terjawab
            </span>
            {mode === 'tryout' && tryoutFlaggedCount > 0 && (
              <>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 font-mono tabular-nums text-amber-300">
                  <Flag className="h-3 w-3" aria-hidden="true" />
                  {tryoutFlaggedCount} ditandai
                </span>
              </>
            )}
          </div>
        </div>

        {/* Active TTS Status Strip (visible only while narrator is actively playing or paused) */}
        {(narrator.status === 'playing' || narrator.status === 'paused') && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 py-2.5 text-xs text-sky-100">
            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span>
                {narrator.status === 'paused' ? 'Dijeda' : 'Membacakan'}:{' '}
                <strong>{narrator.activeLabel}</strong> ({narrator.currentLang === 'en-US' ? 'English' : 'Indonesia'} · {narrator.progressText})
              </span>
            </div>
            <div className="flex items-center gap-2">
              {narrator.status === 'playing' ? (
                <button
                  type="button"
                  onClick={narrator.pause}
                  className="inline-flex items-center gap-1 rounded-md border border-amber-400/50 bg-amber-500/20 px-2.5 py-1 font-semibold text-amber-200"
                >
                  <Pause className="h-3 w-3" aria-hidden="true" /> Pause
                </button>
              ) : (
                <button
                  type="button"
                  onClick={narrator.resume}
                  className="inline-flex items-center gap-1 rounded-md border border-emerald-400/50 bg-emerald-500/20 px-2.5 py-1 font-semibold text-emerald-200"
                >
                  <Play className="h-3 w-3" aria-hidden="true" /> Lanjutkan
                </button>
              )}
              <button
                type="button"
                onClick={narrator.stop}
                className="inline-flex items-center gap-1 rounded-md border border-rose-400/40 bg-rose-500/15 px-2.5 py-1 font-semibold text-rose-200"
              >
                <Square className="h-3 w-3" aria-hidden="true" /> Stop
              </button>
            </div>
          </div>
        )}

        {/* Group Tabs Navigation (6 Stimulus Units matching PDF) */}
        <div className="mb-4 flex flex-wrap items-center gap-2" role="navigation" aria-label="Navigasi kelompok bacaan">
          {QUESTION_GROUPS.map((grp, idx) => {
            const answeredInGrp = grp.questionIds.filter(
              (id) => (activeAnswers[id] ?? '').trim().length > 0
            ).length;
            const flaggedInGrp =
              mode === 'tryout' && grp.questionIds.some((id) => progress.tryoutFlagged[id]);
            const isActive = idx === currentGroupIndex;

            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => handleChangeGroup(idx)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border-sky-400 bg-sky-500/18 text-white'
                    : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:text-white'
                }`}
              >
                <span>{grp.code}</span>
                <span className="font-mono text-[11px] tabular-nums text-slate-400">
                  ({answeredInGrp}/{grp.questionIds.length})
                </span>
                {flaggedInGrp && <Flag className="h-3 w-3 text-amber-300" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        {/* Question Number Quick Jump Strip (1 - 20) */}
        <div className="mb-6 rounded-xl border border-slate-800/80 bg-[#0F172A]/80 p-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {QUESTIONS.map((q) => {
              const isAnswered = (activeAnswers[q.id] ?? '').trim().length > 0;
              const isFlagged = mode === 'tryout' && Boolean(progress.tryoutFlagged[q.id]);
              const isInActiveGroup = currentGroup.questionIds.includes(q.id);

              let btnClass = 'border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-sky-400/60';
              if (isFlagged) {
                btnClass = 'border-amber-400/80 bg-amber-500/20 text-amber-100';
              } else if (isAnswered) {
                btnClass = 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100';
              }
              if (isInActiveGroup) {
                btnClass += ' ring-1 ring-sky-400';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => handleJumpToQuestion(q.id)}
                  aria-label={`Lompat ke soal ${q.id}${isFlagged ? ' (ditandai)' : isAnswered ? ' (sudah dijawab)' : ' (belum dijawab)'}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-xs font-bold tabular-nums transition-all ${btnClass}`}
                >
                  {q.id}
                </button>
              );
            })}

            <div className="ml-auto hidden items-center gap-3 pl-2 text-[11px] text-slate-400 xl:flex">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/40 ring-1 ring-emerald-400/70" aria-hidden="true" />
                Dijawab
              </span>
              {mode === 'tryout' && (
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-amber-500/40 ring-1 ring-amber-400/70" aria-hidden="true" />
                  Ditandai
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-sm bg-slate-800 ring-1 ring-slate-600" aria-hidden="true" />
                Belum
              </span>
            </div>
          </div>

          {/* Slim progress bar */}
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${Math.round((activeAnsweredCount / TOTAL_QUESTIONS) * 100)}%` }}
            />
          </div>
        </div>

        {/* Two-Column Split Stage (Shared Stimulus Left + Grouped Questions Right) */}
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 xl:col-span-6">
            <StimulusPanel group={currentGroup} textSize={textSize} narrator={narrator} />
          </div>

          <div className="space-y-6 lg:col-span-7 xl:col-span-6">
            {groupQuestions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                mode={mode}
                answer={activeAnswers[question.id] ?? ''}
                isChecked={Boolean(progress.practiceChecked[question.id])}
                isRevealed={Boolean(progress.practiceRevealed[question.id])}
                isFlagged={Boolean(progress.tryoutFlagged[question.id])}
                textSize={textSize}
                narrator={narrator}
                onSelectAnswer={handleSelectAnswer}
                onCheckAnswer={handleCheckAnswer}
                onRevealAnswer={handleRevealAnswer}
                onOpenExplanation={(id) => setExplanationQuestionId(id)}
                onToggleFlag={handleToggleFlag}
              />
            ))}

            {/* Group Prev / Next Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-[#10182A] p-4">
              <button
                type="button"
                disabled={currentGroupIndex === 0}
                onClick={() => handleChangeGroup(currentGroupIndex - 1)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Kelompok Sebelumnya</span>
              </button>

              <span className="font-mono text-xs tabular-nums text-slate-400">
                Kelompok {currentGroupIndex + 1} / {QUESTION_GROUPS.length}
              </span>

              {currentGroupIndex < QUESTION_GROUPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => handleChangeGroup(currentGroupIndex + 1)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-sky-500 px-5 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                >
                  <span>Kelompok Berikutnya</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : mode === 'tryout' ? (
                <button
                  type="button"
                  onClick={() => setShowFinishConfirm(true)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Selesai & Lihat Skor</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSwitchMode('tryout')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-indigo-500 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-400"
                >
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Uji di Mode Try Out</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Per-Slide Motivational Footer Banner (unique per group) */}
      <footer className="mt-8 border-t border-slate-800/80 bg-[#0B1120] px-5 py-4 text-center sm:px-8">
        <p className="mx-auto max-w-4xl text-sm font-medium text-slate-300">
          {currentGroup.footerMotivation}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          MISTER JONAS · PEMAHAMAN BACAAN DAN MENULIS GACOR 2 · PERSIAPAN SNBT 2027
        </p>
      </footer>

      {/* Explanation Modal */}
      <ExplanationModal
        question={explanationQuestion}
        userAnswer={explanationQuestion ? activeAnswers[explanationQuestion.id] : undefined}
        narrator={narrator}
        onClose={() => {
          narrator.stop();
          setExplanationQuestionId(null);
        }}
      />

      {/* Confirm Finish Try Out Modal */}
      <ConfirmModal
        open={showFinishConfirm}
        title="Akhiri Simulasi Try Out?"
        description={
          unansweredTryoutCount > 0
            ? `Anda telah menjawab ${tryoutAnsweredCount} dari ${TOTAL_QUESTIONS} soal. Masih ada ${unansweredTryoutCount} soal yang belum dijawab${tryoutFlaggedCount > 0 ? ` dan ${tryoutFlaggedCount} soal ditandai` : ''}. Yakin ingin mengakhiri ujian sekarang?`
            : `Seluruh ${TOTAL_QUESTIONS} soal telah dijawab${tryoutFlaggedCount > 0 ? ` (${tryoutFlaggedCount} masih ditandai untuk ditinjau)` : ''}. Lanjutkan untuk melihat estimasi skor IRT 200–800?`
        }
        confirmLabel="Ya, Akhiri & Nilai"
        tone="primary"
        onConfirm={handleConfirmFinishTryout}
        onCancel={() => setShowFinishConfirm(false)}
      />

      {/* Confirm Reset Progress Modal */}
      <ConfirmModal
        open={showResetConfirm}
        title="Reset Seluruh Progres?"
        description="Tindakan ini akan menghapus seluruh jawaban Latihan, jawaban Try Out, status pemeriksaan, tanda tinjau, dan mengatur ulang timer ke 25:00."
        confirmLabel="Ya, Reset Progres"
        tone="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetConfirm(false)}
      />
    </div>
  );
}
