import { useEffect } from 'react';
import { BookOpen, Lightbulb, Pause, Play, Square, Target, Volume2, X } from 'lucide-react';
import type { QuestionItem } from '../types/quiz';
import type { UseSpeechNarratorResult } from '../hooks/useSpeechNarrator';
import { buildExplanationSpeechText } from '../utils/ttsHelpers';

interface ExplanationModalProps {
  question: QuestionItem | null;
  userAnswer?: string;
  narrator: UseSpeechNarratorResult;
  onClose: () => void;
}

export function ExplanationModal({ question, userAnswer, narrator, onClose }: ExplanationModalProps) {
  useEffect(() => {
    if (!question) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [question, onClose]);

  if (!question) return null;

  const exp = question.explanation;
  const narratorId = `explanation-${question.id}`;
  const isThisActive = narrator.activeId === narratorId;
  const isPlaying = isThisActive && narrator.status === 'playing';
  const isPaused = isThisActive && narrator.status === 'paused';

  const handlePlay = () => {
    narrator.speak(narratorId, `Pembahasan Soal ${question.id}`, buildExplanationSpeechText(question));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/88 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="explanation-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0F172A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-4 sm:px-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
              <span>Pembahasan Lengkap</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-400">{question.competency}</span>
            </div>
            <h2 id="explanation-modal-title" className="mt-0.5 font-display text-xl font-bold text-white">
              Soal Nomor {String(question.id).padStart(2, '0')} — Kunci: {question.correctAnswer}
            </h2>
            {userAnswer && (
              <p className="mt-0.5 text-xs text-slate-400">
                Jawaban Anda:{' '}
                <span className="font-mono font-semibold text-slate-200">{userAnswer}</span>
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {narrator.status !== 'unsupported' && (
              <>
                {!isPlaying && !isPaused && (
                  <button
                    type="button"
                    onClick={handlePlay}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/12 px-3 py-1.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/22 whitespace-nowrap"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Putar Suara</span>
                  </button>
                )}
                {isPlaying && (
                  <button
                    type="button"
                    onClick={narrator.pause}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 whitespace-nowrap"
                  >
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </button>
                )}
                {isPaused && (
                  <button
                    type="button"
                    onClick={narrator.resume}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-emerald-400/50 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-200 whitespace-nowrap"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lanjutkan</span>
                  </button>
                )}
                {(isPlaying || isPaused) && (
                  <button
                    type="button"
                    onClick={narrator.stop}
                    aria-label="Hentikan suara pembahasan"
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-rose-400/40 bg-rose-500/10 px-2.5 py-1.5 text-xs font-semibold text-rose-200 whitespace-nowrap"
                  >
                    <Square className="h-3 w-3" aria-hidden="true" />
                    <span>Stop</span>
                  </button>
                )}
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pembahasan"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable 3-part Explanation Body */}
        <div className="reading-scroll flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-6">
          {/* 1. Pembahasan Formal */}
          <section className="rounded-xl border border-slate-800 bg-[#131E35] p-5">
            <div className="flex items-center gap-2 text-sky-300">
              <BookOpen className="h-4.5 w-4.5" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-white">1. Pembahasan Formal</h3>
            </div>

            <dl className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
              <div>
                <dt className="font-semibold text-sky-200">Inti Permasalahan</dt>
                <dd className="mt-0.5 text-slate-300">{exp.formal.intiMasalah}</dd>
              </div>
              <div>
                <dt className="font-semibold text-sky-200">Informasi Penting dari Stimulus</dt>
                <dd className="mt-0.5 text-slate-300">{exp.formal.infoStimulus}</dd>
              </div>
              <div>
                <dt className="font-semibold text-sky-200">Proses Berpikir</dt>
                <dd className="mt-0.5 text-slate-300">{exp.formal.prosesBerpikir}</dd>
              </div>
              <div>
                <dt className="font-semibold text-emerald-300">Alasan Jawaban Benar ({question.correctAnswer})</dt>
                <dd className="mt-0.5 text-slate-200">{exp.formal.alasanBenar}</dd>
              </div>
            </dl>

            {exp.formal.analisisOpsi && exp.formal.analisisOpsi.length > 0 && (
              <div className="mt-4 border-t border-slate-800/90 pt-4">
                <h4 className="text-sm font-semibold text-slate-200">Analisis Pilihan Lain</h4>
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-300">
                  {exp.formal.analisisOpsi.map((line, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* 2. Cara Cepat / Trik Gacor */}
          <section className="rounded-xl border border-amber-400/30 bg-amber-500/6 p-5">
            <div className="flex items-center gap-2 text-amber-300">
              <Lightbulb className="h-4.5 w-4.5" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-amber-100">
                2. Cara Cepat / Trik Gacor
              </h3>
            </div>
            <ol className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-amber-50/90 sm:text-[15px]">
              {exp.trikGacor.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-amber-400/20 font-mono text-xs font-bold tabular-nums text-amber-300">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* 3. Kesimpulan */}
          <section className="rounded-xl border border-emerald-400/30 bg-emerald-500/6 p-5">
            <div className="flex items-center gap-2 text-emerald-300">
              <Target className="h-4.5 w-4.5" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-emerald-100">3. Kesimpulan</h3>
            </div>
            <p className="mt-2.5 text-sm font-medium leading-relaxed text-emerald-50 sm:text-[15px]">
              {exp.kesimpulan}
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-slate-800 px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl bg-sky-500 px-6 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
          >
            Tutup Pembahasan
          </button>
        </div>
      </div>
    </div>
  );
}
