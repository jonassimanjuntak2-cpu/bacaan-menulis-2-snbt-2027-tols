export type QuestionFormat = 'multiple_choice' | 'short_answer';

export type StimulusType = 'paragraphs' | 'ordered_list';

export type AppMode = 'practice' | 'tryout';

export type AppScreen = 'cover' | 'workspace' | 'results';

export type CompetencyCategory =
  | 'Kepaduan & Gagasan Teks'
  | 'Kalimat Efektif & Inti Kalimat'
  | 'Diksi & Kosakata Baku'
  | 'Ejaan & Tanda Baca (EYD V)'
  | 'Koherensi & Paragraf Padu';

export interface FormattedSegment {
  text: string;
  italic?: boolean;
  bold?: boolean;
  blank?: boolean;
}

export interface NumberedSentence {
  num: number;
  segments: FormattedSegment[];
}

export interface StimulusBlock {
  type: StimulusType;
  label: string;
  title?: string;
  instruction: string;
  paragraphs?: NumberedSentence[][];
  listItems?: NumberedSentence[];
  sourceNote?: string;
}

export interface QuestionOption {
  label: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
  segments?: FormattedSegment[];
}

export interface ExplanationDetail {
  formal: {
    intiMasalah: string;
    infoStimulus: string;
    prosesBerpikir: string;
    alasanBenar: string;
    analisisOpsi?: string[];
  };
  trikGacor: string[];
  kesimpulan: string;
}

export interface QuestionItem {
  id: number;
  groupId: string;
  format: QuestionFormat;
  competency: CompetencyCategory;
  /** Rasch 1PL difficulty parameter (b) calibrated from cognitive demand (-1.5 easy to +1.8 hard) */
  difficultyB: number;
  prompt: string;
  promptQuote?: string;
  promptAfterQuote?: string;
  inputHint?: string;
  options?: QuestionOption[];
  correctAnswer: string;
  explanation: ExplanationDetail;
}

export interface QuestionGroup {
  id: string;
  code: string;
  label: string;
  questionRangeLabel: string;
  stimulus: StimulusBlock;
  questionIds: number[];
  headerMotivation: string;
  footerMotivation: string;
}

export interface ProgressState {
  version: number;
  practiceAnswers: Record<number, string>;
  practiceChecked: Record<number, boolean>;
  practiceRevealed: Record<number, boolean>;
  practiceGroupIndex: number;
  tryoutAnswers: Record<number, string>;
  tryoutFlagged: Record<number, boolean>;
  tryoutGroupIndex: number;
  tryoutRemainingSeconds: number;
  tryoutSubmitted: boolean;
  tryoutFinishedAt: string | null;
  lastMode: AppMode;
}

export interface CompetencyBreakdown {
  category: CompetencyCategory;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracy: number;
  recommendation: string;
}

export interface QuestionResultDetail {
  questionId: number;
  groupId: string;
  competency: CompetencyCategory;
  difficultyB: number;
  userAnswer: string;
  correctAnswer: string;
  status: 'correct' | 'wrong' | 'unanswered';
}

export interface IRTResultSummary {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  accuracyPercent: number;
  theta: number;
  standardError: number;
  irtScore: number;
  weightedMasteryPercent: number;
  levelLabel: string;
  levelDescription: string;
  overallRecommendation: string;
  competencies: CompetencyBreakdown[];
  weakestCompetencies: CompetencyBreakdown[];
  details: QuestionResultDetail[];
}
