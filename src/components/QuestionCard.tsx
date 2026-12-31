import {
  BookOpenCheck,
  CheckCircle2,
  Eye,
  Flag,
  Pause,
  Play,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { AppMode, QuestionItem } from '../types/quiz';
import type { UseSpeechNarratorResult } from '../hooks/useSpeechNarrator';
import { isAnswerCorrect } from '../utils/irtScoring';
import { buildQuestionSpeechText } from '../utils/ttsHelpers';
import { InlineItalicText } from './RichText';

interface QuestionCardProps {
  question: QuestionItem;
  mode: AppMode;
  answer: string;
  isChecked: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  textSize: 'normal' | 'large' | 'xlarge';
  narrator: UseSpeechNarratorResult;
  onSelectAnswer: (questionId: number, value: string) => void;
  onCheckAnswer: (questionId: number) => void;
  onRevealAnswer: (questionId: number) => void;
  onOpenExplanation: (questionId: number) => void;
  onToggleFlag: (questionId: number) => void;
}

const PROMPT_SIZE_CLASS: Record<QuestionCardProps['textSize'], string> = {
  normal: 'text-[16px] leading-[1.65]',
  large: 'text-[18px] leading-[1.68]',
  xlarge: 'text-[20px] leading-[1.7]',
};

const OPTION_SIZE_CLASS: Record<QuestionCardProps['textSize'], string> = {
  normal: 'text-[15px] leading-[1.55]',
  large: 'text-[17px] leading-[1.58]',
  xlarge: 'text-[19px] leading-[1.6]',
};

export function QuestionCard({
  question,
  mode,
  answer,
  isChecked,
  isRevealed,
  isFlagged,
  textSize,
  narrator,
  onSelectAnswer,
  onCheckAnswer,
  onRevealAnswer,
  onOpenExplanation,
  onToggleFlag,
}: QuestionCardProps) {
  const showFeedback = mode === 'practice' && (isChecked || isRevealed);
  const correct = isAnswerCorrect(question, answer);
  const hasAnswer = answer.trim().length > 0;

  const narratorId = `question-${question.id}`;
  const isThisActive = narrator.activeId === narratorId;
  const isPlaying = isThisActive && narrator.status === 'playing';
  const isPaused = isThisActive && narrator.status === 'paused';

  const handlePlayQuestion = () => {
    narrator.speak(narratorId, `Soal ${question.id}`, buildQuestionSpeechText(question));
  };

  return (
    <article
      id={`soal-${question.id}`}
      className={`question-wave-frame scroll-mt-24 ${hasAnswer ? 'question-wave-frame--active' : ''}`}
      aria-label={`Soal nomor ${question.id}`}
    >
      <div className="question-wave-inner p-5 sm:p-6">
        {/* Card Header: Number + Type + TTS/Flag */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-mono text-sm font-bold tabular-nums text-sky-300">
              SOAL {String(question.id).padStart(2, '0')}
            </span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-xs font-medium text-slate-300">{question.competency}</span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-xs text-slate-400">
              {question.format === 'short_answer' ? 'Isian Singkat' : 'Pilihan Ganda'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            {narrator.status !== 'unsupported' && (
              <>
                {!isPlaying && !isPaused && (
                  <button
                    type="button"
                    onClick={handlePlayQuestion}
                    aria-label={`Putar suara soal nomor ${question.id}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-200 whitespace-nowrap"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Putar Suara</span>
                  </button>
                )}
                {isPlaying && (
                  <button
                    type="button"
                    onClick={narrator.pause}
                    aria-label={`Jeda suara soal nomor ${question.id}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-500/15 px-2.5 py-1 text-xs font-medium text-amber-200 transition-colors hover:bg-amber-500/25 whitespace-nowrap"
                  >
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </button>
                )}
                {isPaused && (
                  <button
                    type="button"
                    onClick={narrator.resume}
                    aria-label={`Lanjutkan suara soal nomor ${question.id}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-emerald-400/50 bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/25 whitespace-nowrap"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lanjutkan</span>
                  </button>
                )}
                {(isPlaying || isPaused) && (
                  <button
                    type="button"
                    onClick={narrator.stop}
                    aria-label={`Hentikan suara soal nomor ${question.id}`}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-rose-400/40 bg-rose-500/10 px-2 py-1 text-xs font-medium text-rose-200 transition-colors hover:bg-rose-500/20 whitespace-nowrap"
                  >
                    <Square className="h-3 w-3" aria-hidden="true" />
                    <span>Stop</span>
                  </button>
                )}
              </>
            )}

            {mode === 'tryout' && (
              <button
                type="button"
                onClick={() => onToggleFlag(question.id)}
                aria-pressed={isFlagged}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isFlagged
                    ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                    : 'border-slate-700 bg-slate-900/80 text-slate-300 hover:border-amber-400/50 hover:text-amber-200'
                }`}
              >
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isFlagged ? 'Ditandai' : 'Tandai Tinjau'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Question Prompt */}
        <div className={`mt-4 text-slate-100 ${PROMPT_SIZE_CLASS[textSize]}`}>
          <p className="font-medium">
            <InlineItalicText text={question.prompt} />
          </p>
          {question.promptQuote && (
            <blockquote className="my-3 rounded-xl border border-sky-400/25 bg-sky-500/8 px-4 py-3 text-sky-100 italic">
              “{question.promptQuote}”
            </blockquote>
          )}
          {question.promptAfterQuote && (
            <p className="font-medium">
              <InlineItalicText text={question.promptAfterQuote} />
            </p>
          )}
        </div>

        {/* Options or Short Answer Input */}
        {question.format === 'multiple_choice' && question.options ? (
          <div className="mt-5 space-y-2.5" role="radiogroup" aria-label={`Pilihan jawaban soal ${question.id}`}>
            {question.options.map((opt) => {
              const isSelected = answer.toUpperCase() === opt.label;
              const isCorrectOption = opt.label === question.correctAnswer.toUpperCase();

              let optionClasses =
                'border-slate-700/80 bg-slate-900/65 text-slate-200 hover:border-sky-400/60 hover:bg-slate-800/80';
              let badgeClasses = 'border-slate-600 bg-slate-800 text-slate-200';

              if (showFeedback) {
                if (isCorrectOption) {
                  optionClasses =
                    'border-emerald-400/80 bg-emerald-500/15 text-emerald-50 ring-1 ring-emerald-400/40';
                  badgeClasses = 'border-emerald-400 bg-emerald-500 text-slate-950';
                } else if (isSelected && !isCorrectOption) {
                  optionClasses =
                    'border-rose-400/80 bg-rose-500/15 text-rose-50 ring-1 ring-rose-400/40';
                  badgeClasses = 'border-rose-400 bg-rose-500 text-white';
                } else {
                  optionClasses = 'border-slate-800 bg-slate-900/40 text-slate-400';
                  badgeClasses = 'border-slate-700 bg-slate-900 text-slate-500';
                }
              } else if (isSelected) {
                optionClasses =
                  'border-sky-400 bg-sky-500/16 text-white ring-1 ring-sky-400/50 shadow-sm shadow-sky-500/20';
                badgeClasses = 'border-sky-300 bg-sky-400 text-slate-950';
              }

              return (
                <button
                  key={opt.label}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectAnswer(question.id, opt.label)}
                  className={`flex min-h-[50px] w-full items-start gap-3.5 rounded-xl border px-4 py-3 text-left transition-all active:scale-[0.995] ${optionClasses}`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-sm font-bold transition-colors ${badgeClasses}`}
                  >
                    {opt.label}
                  </span>
                  <span className={`flex-1 ${OPTION_SIZE_CLASS[textSize]}`}>{opt.text}</span>
                  {showFeedback && isCorrectOption && (
                    <span className="mt-1 inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Benar</span>
                    </span>
                  )}
                  {showFeedback && isSelected && !isCorrectOption && (
                    <span className="mt-1 inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-rose-300">
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Kurang Tepat</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-5">
            <label
              htmlFor={`input-soal-${question.id}`}
              className="block text-sm font-medium text-slate-300"
            >
              {question.inputHint ?? 'Tulislah jawaban Anda dengan angka:'}
            </label>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <input
                id={`input-soal-${question.id}`}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="off"
                value={answer}
                onChange={(e) => onSelectAnswer(question.id, e.target.value.replace(/[^\d]/g, '').slice(0, 3))}
                placeholder="Ketik nomor kalimat..."
                aria-label={`Jawaban isian singkat soal nomor ${question.id}`}
                className={`min-h-[52px] w-48 rounded-xl border bg-slate-950/80 px-4 py-2 font-mono text-xl font-bold tabular-nums text-white placeholder:text-sm placeholder:font-normal placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none ${
                  showFeedback
                    ? correct
                      ? 'border-emerald-400 ring-1 ring-emerald-400/40'
                      : 'border-rose-400 ring-1 ring-rose-400/40'
                    : 'border-slate-600'
                }`}
              />
              {showFeedback && (
                <div
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold ${
                    correct
                      ? 'bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/35'
                      : 'bg-rose-500/15 text-rose-200 ring-1 ring-rose-400/35'
                  }`}
                >
                  {correct ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Tepat! Jawaban benar: {question.correctAnswer}</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Kunci jawaban: {question.correctAnswer}</span>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Practice Mode Feedback Banner */}
        {showFeedback && (
          <div
            className={`mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-sm ${
              isRevealed && !hasAnswer
                ? 'border-sky-400/40 bg-sky-500/10 text-sky-100'
                : correct
                  ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-100'
                  : 'border-rose-400/40 bg-rose-500/10 text-rose-100'
            }`}
          >
            <div className="flex items-center gap-2 font-semibold">
              {isRevealed && !hasAnswer ? (
                <>
                  <Eye className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span>Kunci jawaban ditampilkan: {question.correctAnswer}</span>
                </>
              ) : correct ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                  <span>Mantap! Jawaban Anda benar ({question.correctAnswer}).</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-300" aria-hidden="true" />
                  <span>Belum tepat. Kunci jawaban yang benar adalah {question.correctAnswer}.</span>
                </>
              )}
            </div>
          </div>
        )}

        {/* Action Controls Footer (Mode Latihan vs Try Out) */}
        {mode === 'practice' && (
          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-4">
            <button
              type="button"
              disabled={!hasAnswer}
              onClick={() => onCheckAnswer(question.id)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Periksa Jawaban</span>
            </button>

            <button
              type="button"
              onClick={() => onRevealAnswer(question.id)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-600 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-amber-400/60 hover:text-amber-200 whitespace-nowrap"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Lihat Jawaban Benar</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenExplanation(question.id)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-indigo-400/50 bg-indigo-500/15 px-4 py-2 text-sm font-semibold text-indigo-100 transition-colors hover:bg-indigo-500/25 whitespace-nowrap sm:ml-auto"
            >
              <BookOpenCheck className="h-4 w-4 text-indigo-300" aria-hidden="true" />
              <span>Buka Pembahasan</span>
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
