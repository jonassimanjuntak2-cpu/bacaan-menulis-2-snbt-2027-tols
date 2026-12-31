import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Info,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { RESULTS_MOTIVATIONS } from '../data/motivations';
import type { IRTResultSummary, QuestionItem } from '../types/quiz';

interface ResultsScreenProps {
  summary: IRTResultSummary;
  questions: QuestionItem[];
  finishedAt: string | null;
  onReviewQuestion: (questionId: number) => void;
  onStartPractice: () => void;
  onRetakeTryout: () => void;
  onGoHome: () => void;
  onRequestReset: () => void;
}

export function ResultsScreen({
  summary,
  questions,
  finishedAt,
  onReviewQuestion,
  onStartPractice,
  onRetakeTryout,
  onGoHome,
  onRequestReset,
}: ResultsScreenProps) {
  const scoreFraction = (summary.irtScore - 200) / 600;
  const arcRadius = 86;
  const arcLength = Math.PI * arcRadius;
  const dashOffset = arcLength * (1 - Math.max(0, Math.min(1, scoreFraction)));

  const scoreAccentColor =
    summary.irtScore >= 700
      ? '#34D399'
      : summary.irtScore >= 600
        ? '#38BDF8'
        : summary.irtScore >= 480
          ? '#F59E0B'
          : '#FB7185';

  return (
    <div className="flex min-h-screen flex-col bg-[#0B1120] text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#0B1120]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-slate-200 transition-colors hover:text-sky-300 whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Cover</span>
          </button>
          <p className="hidden truncate text-center text-sm text-slate-300 md:block">
            {RESULTS_MOTIVATIONS.header}
          </p>
          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-rose-500/60 hover:text-rose-200 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Progres</span>
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-5 py-8 sm:px-8 sm:py-10">
        {/* Hero Score Card */}
        <section className="rounded-2xl border border-slate-700/80 bg-[#111A2E] p-6 shadow-xl sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Semi-circle IRT Gauge */}
            <div className="flex flex-col items-center lg:col-span-5">
              <div className="relative w-full max-w-[260px]">
                <svg viewBox="0 0 220 124" className="h-auto w-full" aria-label={`Estimasi skor IRT ${summary.irtScore} dari 800`}>
                  <path
                    d="M 24 110 A 86 86 0 0 1 196 110"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 24 110 A 86 86 0 0 1 196 110"
                    fill="none"
                    stroke={scoreAccentColor}
                    strokeWidth="16"
                    strokeLinecap="round"
                    strokeDasharray={arcLength}
                    strokeDashoffset={dashOffset}
                  />
                  <text
                    x="110"
                    y="98"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="46"
                    fontWeight="700"
                  >
                    {summary.irtScore}
                  </text>
                </svg>
                <div className="mt-1 flex justify-between px-4 font-mono text-xs tabular-nums text-slate-500">
                  <span>200</span>
                  <span>500</span>
                  <span>800</span>
                </div>
                <p className="mt-1.5 text-center text-[11px] font-semibold tracking-wider text-slate-400">
                  ESTIMASI SKOR IRT (200–800)
                </p>
              </div>
              <div className="mt-3 text-center">
                <p className="font-display text-lg font-bold" style={{ color: scoreAccentColor }}>
                  {summary.levelLabel}
                </p>
                <p className="mt-0.5 font-mono text-xs tabular-nums text-slate-400">
                  θ = {summary.theta.toFixed(2)} · SE = {summary.standardError.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Stats & Evaluation Summary */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-sky-300">
                Hasil Evaluasi Try Out SNBT 2027 · Pemahaman Bacaan dan Menulis
                {finishedAt ? ` · ${finishedAt}` : ''}
              </p>
              <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Ringkasan Performa & Analisis IRT
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {summary.levelDescription}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3.5">
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Benar</span>
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                    {summary.correctCount}
                  </dd>
                </div>
                <div className="rounded-xl border border-rose-500/25 bg-rose-500/8 p-3.5">
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-rose-300">
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Salah</span>
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                    {summary.wrongCount}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-3.5">
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tidak Dijawab</span>
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                    {summary.unansweredCount}
                  </dd>
                </div>
                <div className="rounded-xl border border-sky-500/25 bg-sky-500/8 p-3.5">
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-sky-300">
                    <Target className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Akurasi</span>
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                    {summary.accuracyPercent}%
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onStartPractice}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-sky-500 px-5 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Pelajari di Mode Latihan</span>
                </button>
                <button
                  type="button"
                  onClick={onRetakeTryout}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-indigo-400/50 bg-indigo-500/15 px-5 py-2 text-sm font-semibold text-indigo-100 transition-colors hover:bg-indigo-500/25"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Ulangi Simulasi Try Out</span>
                </button>
              </div>
            </div>
          </div>

          {/* Transparent IRT Disclaimer */}
          <div className="mt-7 flex items-start gap-3 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
            <p>
              <strong>Catatan Penilaian IRT:</strong> Skor 200–800 dihitung secara deterministik menggunakan pendekatan model IRT 2PL (parameter tingkat kesulitan soal <em>b</em> dan daya pembeda <em>a</em> terkalibrasi secara teoretis). Skor ini merupakan <strong>estimasi simulasi</strong> untuk keperluan latihan dan <strong>bukan skor resmi SNPMB</strong> karena kalibrasi IRT resmi memerlukan data respons peserta nasional dalam jumlah memadai.
            </p>
          </div>
        </section>

        {/* Competency Breakdown & Recommendations */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="rounded-2xl border border-slate-700/70 bg-[#111A2E] p-6 lg:col-span-7">
            <h2 className="font-display text-lg font-bold text-white">Penguasaan per Kompetensi</h2>
            <p className="mt-1 text-xs text-slate-400">
              Rincian akurasi berdasarkan lima kelompok kompetensi utama PBM SNBT 2027.
            </p>
            <div className="mt-5 space-y-4">
              {summary.competencies.map((comp) => (
                <div key={comp.category}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium text-slate-200">{comp.category}</span>
                    <span className="font-mono text-xs tabular-nums text-slate-300">
                      {comp.correct}/{comp.total} benar ({comp.accuracy}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${comp.accuracy}%`,
                        backgroundColor:
                          comp.accuracy >= 80
                            ? '#34D399'
                            : comp.accuracy >= 50
                              ? '#38BDF8'
                              : '#F59E0B',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-700/70 bg-[#111A2E] p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-white">Rekomendasi Belajar</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {summary.overallRecommendation}
            </p>

            {summary.weakestCompetencies.length > 0 ? (
              <div className="mt-5 space-y-3 border-t border-slate-800 pt-4">
                <h3 className="text-xs font-semibold tracking-wide text-amber-300">
                  Prioritas Materi yang Perlu Diperkuat
                </h3>
                {summary.weakestCompetencies.map((comp) => (
                  <div key={comp.category} className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                    <p className="text-sm font-semibold text-white">
                      {comp.category}{' '}
                      <span className="font-mono text-xs font-normal text-amber-300">
                        ({comp.accuracy}%)
                      </span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{comp.recommendation}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-100">
                Luar biasa! Seluruh 5 kompetensi memperoleh akurasi 100%. Pertahankan konsistensi latihan!
              </div>
            )}
          </section>
        </div>

        {/* Review Grid of All 20 Questions */}
        <section className="rounded-2xl border border-slate-700/70 bg-[#111A2E] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-white">Rincian Jawaban & Pembahasan (20 Soal)</h2>
              <p className="mt-1 text-xs text-slate-400">
                Klik nomor soal mana saja untuk membuka pembahasan formal, trik gacor, dan kesimpulan.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> Benar
              </span>
              <span className="inline-flex items-center gap-1.5">
                <XCircle className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" /> Salah
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HelpCircle className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" /> Kosong
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
            {summary.details.map((item) => {
              const q = questions.find((x) => x.id === item.questionId);
              const cardStyle =
                item.status === 'correct'
                  ? 'border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/18 text-emerald-100'
                  : item.status === 'wrong'
                    ? 'border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/18 text-rose-100'
                    : 'border-slate-700 bg-slate-900/60 hover:bg-slate-800/80 text-slate-300';

              return (
                <button
                  key={item.questionId}
                  type="button"
                  onClick={() => onReviewQuestion(item.questionId)}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${cardStyle}`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-sm font-bold tabular-nums">
                      #{String(item.questionId).padStart(2, '0')}
                    </span>
                    {item.status === 'correct' ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    ) : item.status === 'wrong' ? (
                      <XCircle className="h-4 w-4 text-rose-400" aria-hidden="true" />
                    ) : (
                      <HelpCircle className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-300">
                    Anda: <strong className="font-mono">{item.userAnswer || '—'}</strong> · Kunci:{' '}
                    <strong className="font-mono">{item.correctAnswer}</strong>
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">
                    b = {q ? (q.difficultyB >= 0 ? `+${q.difficultyB.toFixed(2)}` : q.difficultyB.toFixed(2)) : '0.00'}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 bg-[#0B1120] px-5 py-4 text-center sm:px-8">
        <p className="text-sm text-slate-300">{RESULTS_MOTIVATIONS.footer}</p>
        <p className="mt-1 text-xs text-slate-500">
          MISTER JONAS · Pemahaman Bacaan dan Menulis Gacor 2 · Persiapan SNBT 2027
        </p>
      </footer>
    </div>
  );
}
