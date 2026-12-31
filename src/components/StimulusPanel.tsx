import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { QuestionGroup } from '../types/quiz';
import type { UseSpeechNarratorResult } from '../hooks/useSpeechNarrator';
import { buildStimulusSpeechText } from '../utils/ttsHelpers';
import { SegmentList } from './RichText';

interface StimulusPanelProps {
  group: QuestionGroup;
  textSize: 'normal' | 'large' | 'xlarge';
  narrator: UseSpeechNarratorResult;
}

const FONT_SCALE_CLASS: Record<StimulusPanelProps['textSize'], string> = {
  normal: 'text-[16px] leading-[1.82]',
  large: 'text-[18px] leading-[1.84]',
  xlarge: 'text-[20px] leading-[1.86]',
};

export function StimulusPanel({ group, textSize, narrator }: StimulusPanelProps) {
  const { stimulus } = group;
  const narratorId = `stimulus-${group.id}`;
  const isThisActive = narrator.activeId === narratorId;
  const isPlaying = isThisActive && narrator.status === 'playing';
  const isPaused = isThisActive && narrator.status === 'paused';

  const handlePlayStimulus = () => {
    narrator.speak(narratorId, `Stimulus ${stimulus.label}`, buildStimulusSpeechText(stimulus));
  };

  return (
    <section
      aria-label={`Stimulus ${stimulus.label}`}
      className="flex flex-col rounded-2xl border border-slate-700/70 bg-[#111A2E]/95 shadow-lg shadow-slate-950/30 lg:sticky lg:top-[74px] lg:max-h-[calc(100vh-96px)]"
    >
      {/* Stimulus Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
            <span>{stimulus.label}</span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-400">{group.questionRangeLabel}</span>
          </div>
          <p className="mt-1 text-sm font-semibold text-slate-100">{stimulus.instruction}</p>
        </div>

        {/* TTS Narrator Controls for Stimulus */}
        {narrator.status !== 'unsupported' && (
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            {!isPlaying && !isPaused && (
              <button
                type="button"
                onClick={handlePlayStimulus}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/20 whitespace-nowrap"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Putar Suara</span>
              </button>
            )}
            {isPlaying && (
              <button
                type="button"
                onClick={narrator.pause}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/25 whitespace-nowrap"
              >
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </button>
            )}
            {isPaused && (
              <button
                type="button"
                onClick={narrator.resume}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-emerald-400/50 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25 whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lanjutkan</span>
              </button>
            )}
            {(isPlaying || isPaused) && (
              <button
                type="button"
                onClick={narrator.stop}
                aria-label="Hentikan narator stimulus"
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-rose-400/40 bg-rose-500/10 px-2.5 py-1.5 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/20 whitespace-nowrap"
              >
                <Square className="h-3 w-3" aria-hidden="true" />
                <span>Stop</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Scrollable Stimulus Body */}
      <div className={`reading-scroll flex-1 overflow-y-auto px-5 py-5 text-slate-200 sm:px-6 sm:py-6 ${FONT_SCALE_CLASS[textSize]}`}>
        {stimulus.type === 'paragraphs' && stimulus.paragraphs && (
          <div className="space-y-5">
            {stimulus.paragraphs.map((paragraph, pIdx) => (
              <p key={pIdx} className="text-pretty indent-6 text-slate-200">
                {paragraph.map((sentence, sIdx) => (
                  <span key={sentence.num} className={sIdx > 0 ? 'ml-1.5' : undefined}>
                    <sup className="mr-1 font-mono text-[0.68em] font-semibold tabular-nums text-sky-400">
                      {sentence.num}
                    </sup>
                    <SegmentList segments={sentence.segments} />
                  </span>
                ))}
              </p>
            ))}
          </div>
        )}

        {stimulus.type === 'ordered_list' && stimulus.listItems && (
          <ol className="space-y-3.5">
            {stimulus.listItems.map((item) => (
              <li
                key={item.num}
                className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-900/50 px-4 py-3"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 font-mono text-sm font-bold tabular-nums text-sky-300 ring-1 ring-sky-400/30">
                  {item.num}
                </span>
                <span className="flex-1 text-slate-200">
                  <SegmentList segments={item.segments} />
                </span>
              </li>
            ))}
          </ol>
        )}

        {stimulus.sourceNote && (
          <p className="mt-6 border-t border-slate-800/80 pt-4 text-right text-xs italic text-slate-400">
            {stimulus.sourceNote}
          </p>
        )}
      </div>
    </section>
  );
}
