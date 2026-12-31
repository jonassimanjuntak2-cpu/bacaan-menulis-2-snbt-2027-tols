import { ArrowRight, BookOpen, Clock, Maximize2, Minimize2, RotateCcw, Target } from 'lucide-react';
import { COVER_MOTIVATIONS } from '../data/motivations';

interface CoverScreenProps {
  practiceAnsweredCount: number;
  tryoutAnsweredCount: number;
  tryoutSubmitted: boolean;
  totalQuestions: number;
  isFullscreen: boolean;
  onStartPractice: () => void;
  onStartTryout: () => void;
  onOpenResults: () => void;
  onToggleFullscreen: () => void;
  onRequestReset: () => void;
}

export function CoverScreen({
  practiceAnsweredCount,
  tryoutAnsweredCount,
  tryoutSubmitted,
  totalQuestions,
  isFullscreen,
  onStartPractice,
  onStartTryout,
  onOpenResults,
  onToggleFullscreen,
  onRequestReset,
}: CoverScreenProps) {
  const hasProgress = practiceAnsweredCount > 0 || tryoutAnsweredCount > 0 || tryoutSubmitted;

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#0B1120] text-slate-100">
      {/* Subtle futuristic academic ambient lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="cover-orb absolute -top-32 -left-24 h-[34rem] w-[34rem] rounded-full opacity-55 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(11,17,32,0) 70%)',
          }}
        />
        <div
          className="cover-orb-delayed absolute right-[-10rem] bottom-[-8rem] h-[36rem] w-[36rem] rounded-full opacity-55 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(129,140,248,0.24) 0%, rgba(11,17,32,0) 70%)',
          }}
        />
        <div
          className="absolute top-[22%] left-[42%] h-[22rem] w-[22rem] rounded-full opacity-35 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(245,158,11,0.16) 0%, rgba(11,17,32,0) 72%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(148,163,184,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.6) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* Clean single-row top utility bar */}
      <header className="relative z-10 border-b border-slate-800/80 bg-[#0B1120]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
          <div className="font-display text-base font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0">
            Mister Jonas
          </div>
          <p className="hidden truncate text-center text-sm text-slate-300 md:block">
            {COVER_MOTIVATIONS.header}
          </p>
          <div className="flex items-center gap-3 shrink-0">
            {hasProgress && (
              <button
                type="button"
                onClick={onRequestReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-rose-500/60 hover:text-rose-200 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Progres</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk mode layar penuh'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-sky-200 whitespace-nowrap shrink-0"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Cover Hero */}
      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-10 sm:px-8 lg:py-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Academic Title & Actions */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-sky-300">
              <span className="tracking-wide">Persiapan SNBT 2027</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300">Subtes PBM</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-amber-300">Pengajar: MISTER JONAS</span>
            </div>

            <h1 className="font-display text-balance text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[3.75rem]">
              <span className="block">PEMAHAMAN BACAAN</span>
              <span className="block">DAN MENULIS</span>
              <span
                className="mt-2 block bg-gradient-to-r from-sky-300 via-indigo-300 to-amber-300 bg-clip-text text-transparent"
              >
                GACOR MISTER JONAS 2
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Platform latihan dan simulasi try out interaktif dengan 20 soal setara SNBT 2027 dalam 6 kelompok bacaan terstruktur, pembahasan formal beserta trik gacor, narator suara Indonesia dan Inggris, serta estimasi skor IRT 200–800.
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartPractice}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-sky-500 px-7 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-400 active:scale-[0.99] whitespace-nowrap"
              >
                <BookOpen className="h-5 w-5" aria-hidden="true" />
                <span>{practiceAnsweredCount > 0 ? 'Lanjutkan Mode Latihan' : 'Mulai Mode Latihan'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onStartTryout}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl border border-indigo-400/50 bg-indigo-500/15 px-7 py-3 text-base font-semibold text-indigo-100 transition-all hover:border-indigo-300 hover:bg-indigo-500/25 active:scale-[0.99] whitespace-nowrap"
              >
                <Clock className="h-5 w-5 text-indigo-300" aria-hidden="true" />
                <span>{tryoutSubmitted ? 'Ulas / Ulangi Try Out' : tryoutAnsweredCount > 0 ? 'Lanjutkan Try Out' : 'Mulai Mode Try Out'}</span>
              </button>

              {tryoutSubmitted && (
                <button
                  type="button"
                  onClick={onOpenResults}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-amber-400/50 bg-amber-500/10 px-6 py-3 text-sm font-semibold text-amber-200 transition-colors hover:bg-amber-500/20 whitespace-nowrap"
                >
                  <Target className="h-4 w-4" aria-hidden="true" />
                  <span>Lihat Hasil IRT</span>
                </button>
              )}
            </div>

            {/* Quiet unboxed summary metrics (zero-pill discipline) */}
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-800/90 pt-7 sm:grid-cols-4">
              <div>
                <dt className="text-xs font-medium text-slate-400">Jumlah Soal</dt>
                <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">{totalQuestions}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-400">Kelompok Teks</dt>
                <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">6</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-400">Durasi Try Out</dt>
                <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">25 mnt</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-400">Skala Skor IRT</dt>
                <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-sky-300">200–800</dd>
              </div>
            </dl>
          </div>

          {/* Right: Bespoke Futuristic Literacy & Critical Thinking SVG Illustration */}
          <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
            <div className="relative w-full max-w-[440px]">
              <svg
                viewBox="0 0 460 460"
                className="h-auto w-full drop-shadow-[0_24px_48px_rgba(2,6,23,0.75)]"
                role="img"
                aria-label="Ilustrasi akademik modern tentang literasi, buku terbuka, gelombang penalaran, dan ketelitian berpikir kritis"
              >
                <defs>
                  <linearGradient id="bgCardGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#13203A" />
                    <stop offset="100%" stopColor="#0C1426" />
                  </linearGradient>
                  <linearGradient id="beamCyan" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="55%" stopColor="#818CF8" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                  <linearGradient id="pageLeft" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1E3A5F" />
                    <stop offset="100%" stopColor="#112240" />
                  </linearGradient>
                  <linearGradient id="pageRight" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#263B6E" />
                    <stop offset="100%" stopColor="#13203A" />
                  </linearGradient>
                  <linearGradient id="glowRing" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#C084FC" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.9" />
                  </linearGradient>
                </defs>

                {/* Outer frame */}
                <rect x="22" y="22" width="416" height="416" rx="28" fill="url(#bgCardGrad)" stroke="url(#beamCyan)" strokeWidth="1.5" strokeOpacity="0.55" />

                {/* Subtle orbital rings for futuristic critical-thinking feel */}
                <circle cx="230" cy="200" r="142" fill="none" stroke="#38BDF8" strokeOpacity="0.14" strokeDasharray="6 8" />
                <circle cx="230" cy="200" r="108" fill="none" stroke="#818CF8" strokeOpacity="0.22" />
                <ellipse cx="230" cy="200" rx="158" ry="62" transform="rotate(-18 230 200)" fill="none" stroke="url(#glowRing)" strokeOpacity="0.45" strokeWidth="1.6" />
                <ellipse cx="230" cy="200" rx="158" ry="62" transform="rotate(22 230 200)" fill="none" stroke="#34D399" strokeOpacity="0.28" strokeWidth="1.2" />

                {/* Constellation nodes representing interconnected reading logic */}
                <line x1="128" y1="124" x2="230" y2="96" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1.2" />
                <line x1="230" y1="96" x2="332" y2="128" stroke="#818CF8" strokeOpacity="0.4" strokeWidth="1.2" />
                <line x1="332" y1="128" x2="308" y2="210" stroke="#F59E0B" strokeOpacity="0.4" strokeWidth="1.2" />
                <line x1="128" y1="124" x2="152" y2="206" stroke="#34D399" strokeOpacity="0.35" strokeWidth="1.2" />

                <circle cx="128" cy="124" r="5" fill="#38BDF8" />
                <circle cx="230" cy="96" r="6" fill="#F59E0B" />
                <circle cx="332" cy="128" r="5" fill="#818CF8" />
                <circle cx="152" cy="206" r="4" fill="#34D399" />
                <circle cx="308" cy="210" r="4" fill="#C084FC" />

                {/* Stylised Geometric Open Book */}
                <g transform="translate(88, 178)">
                  {/* Book spine glow */}
                  <ellipse cx="142" cy="148" rx="115" ry="16" fill="#38BDF8" opacity="0.16" />
                  {/* Left page */}
                  <path
                    d="M142 36 C108 16, 48 16, 12 34 L12 132 C48 114, 108 114, 142 136 Z"
                    fill="url(#pageLeft)"
                    stroke="#38BDF8"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                  {/* Right page */}
                  <path
                    d="M142 36 C176 16, 236 16, 272 34 L272 132 C236 114, 176 114, 142 136 Z"
                    fill="url(#pageRight)"
                    stroke="#818CF8"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                  {/* Text lines left page */}
                  <path d="M36 56 C64 46, 98 46, 124 56" fill="none" stroke="#BAE6FD" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
                  <path d="M36 74 C64 64, 98 64, 124 74" fill="none" stroke="#7DD3FC" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M36 92 C64 82, 98 82, 114 89" fill="none" stroke="#7DD3FC" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M36 109 C64 99, 98 99, 122 108" fill="none" stroke="#34D399" strokeOpacity="0.6" strokeWidth="2.5" strokeLinecap="round" />
                  {/* Text lines right page */}
                  <path d="M160 56 C188 46, 222 46, 248 56" fill="none" stroke="#DDD6FE" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
                  <path d="M160 74 C188 64, 222 64, 248 74" fill="none" stroke="#C4B5FD" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M160 92 C188 82, 222 82, 248 92" fill="none" stroke="#FCD34D" strokeOpacity="0.6" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M160 109 C188 99, 222 99, 232 105" fill="none" stroke="#A5B4FC" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
                  {/* Center spine highlight */}
                  <line x1="142" y1="36" x2="142" y2="136" stroke="#F8FAFC" strokeOpacity="0.55" strokeWidth="2" />
                </g>

                {/* Fountain pen nib symbolizing Writing / PBM mastery */}
                <g transform="translate(230, 128)">
                  <path
                    d="M0 -34 L22 24 L0 58 L-22 24 Z"
                    fill="#1E293B"
                    stroke="url(#beamCyan)"
                    strokeWidth="2"
                  />
                  <line x1="0" y1="22" x2="0" y2="56" stroke="#38BDF8" strokeWidth="1.6" />
                  <circle cx="0" cy="20" r="4.5" fill="#F59E0B" />
                </g>

                {/* Bottom academic caption inside visual panel */}
                <text
                  x="230"
                  y="376"
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontFamily="Outfit, sans-serif"
                  fontSize="16"
                  fontWeight="700"
                  letterSpacing="1.6"
                >
                  LITERASI · NALAR · EYD V
                </text>
                <text
                  x="230"
                  y="402"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontSize="13"
                >
                  Disusun & Dikembangkan oleh MISTER JONAS
                </text>
              </svg>
            </div>
          </div>
        </div>
      </main>

      {/* Motivational Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-[#0B1120]/80 px-5 py-4 text-center sm:px-8">
        <p className="mx-auto max-w-4xl text-sm text-slate-300">
          {COVER_MOTIVATIONS.footer}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          MISTER JONAS · Pemahaman Bacaan dan Menulis Gacor 2 · Persiapan SNBT 2027
        </p>
      </footer>
    </div>
  );
}
