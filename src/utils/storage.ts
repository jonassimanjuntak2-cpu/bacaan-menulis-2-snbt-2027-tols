import type { ProgressState } from '../types/quiz';

export const STORAGE_KEY = 'pbm_gacor_mister_jonas_2_progress_v1';
export const TRYOUT_TOTAL_SECONDS = 25 * 60; // 25 menit sesuai PDF

export function createInitialProgressState(): ProgressState {
  return {
    version: 1,
    practiceAnswers: {},
    practiceChecked: {},
    practiceRevealed: {},
    practiceGroupIndex: 0,
    tryoutAnswers: {},
    tryoutFlagged: {},
    tryoutGroupIndex: 0,
    tryoutRemainingSeconds: TRYOUT_TOTAL_SECONDS,
    tryoutSubmitted: false,
    tryoutFinishedAt: null,
    lastMode: 'practice',
  };
}

export function loadProgress(): ProgressState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createInitialProgressState();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgressState();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    if (!parsed || parsed.version !== 1) return createInitialProgressState();

    const base = createInitialProgressState();
    return {
      version: 1,
      practiceAnswers:
        parsed.practiceAnswers && typeof parsed.practiceAnswers === 'object' ? parsed.practiceAnswers : base.practiceAnswers,
      practiceChecked:
        parsed.practiceChecked && typeof parsed.practiceChecked === 'object' ? parsed.practiceChecked : base.practiceChecked,
      practiceRevealed:
        parsed.practiceRevealed && typeof parsed.practiceRevealed === 'object' ? parsed.practiceRevealed : base.practiceRevealed,
      practiceGroupIndex:
        typeof parsed.practiceGroupIndex === 'number' && parsed.practiceGroupIndex >= 0
          ? Math.min(5, Math.floor(parsed.practiceGroupIndex))
          : 0,
      tryoutAnswers:
        parsed.tryoutAnswers && typeof parsed.tryoutAnswers === 'object' ? parsed.tryoutAnswers : base.tryoutAnswers,
      tryoutFlagged:
        parsed.tryoutFlagged && typeof parsed.tryoutFlagged === 'object' ? parsed.tryoutFlagged : base.tryoutFlagged,
      tryoutGroupIndex:
        typeof parsed.tryoutGroupIndex === 'number' && parsed.tryoutGroupIndex >= 0
          ? Math.min(5, Math.floor(parsed.tryoutGroupIndex))
          : 0,
      tryoutRemainingSeconds:
        typeof parsed.tryoutRemainingSeconds === 'number' && Number.isFinite(parsed.tryoutRemainingSeconds)
          ? Math.max(0, Math.min(TRYOUT_TOTAL_SECONDS, Math.floor(parsed.tryoutRemainingSeconds)))
          : TRYOUT_TOTAL_SECONDS,
      tryoutSubmitted: Boolean(parsed.tryoutSubmitted),
      tryoutFinishedAt: typeof parsed.tryoutFinishedAt === 'string' ? parsed.tryoutFinishedAt : null,
      lastMode: parsed.lastMode === 'tryout' ? 'tryout' : 'practice',
    };
  } catch {
    return createInitialProgressState();
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted-mode errors gracefully
  }
}

export function clearProgress(): ProgressState {
  const fresh = createInitialProgressState();
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
  return fresh;
}
