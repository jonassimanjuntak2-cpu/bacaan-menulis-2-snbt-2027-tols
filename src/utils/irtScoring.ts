import type {
  CompetencyBreakdown,
  CompetencyCategory,
  IRTResultSummary,
  QuestionItem,
  QuestionResultDetail,
} from '../types/quiz';

export function normalizeAnswer(value: string, format: QuestionItem['format']): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (format === 'short_answer') {
    // Extract clean integer representation (e.g. "08" or " 8 " or "nomor 8" -> "8")
    const digitsOnly = trimmed.replace(/[^\d]/g, '');
    if (!digitsOnly) return trimmed.toUpperCase();
    return String(parseInt(digitsOnly, 10));
  }
  return trimmed.toUpperCase();
}

export function isAnswerCorrect(question: QuestionItem, userAnswer: string | undefined): boolean {
  if (!userAnswer) return false;
  const normUser = normalizeAnswer(userAnswer, question.format);
  if (!normUser) return false;
  const normCorrect = normalizeAnswer(question.correctAnswer, question.format);
  return normUser === normCorrect;
}

/**
 * Derives a consistent item discrimination parameter (a_i) for 2PL IRT.
 * Higher-difficulty analytical items carry stronger discrimination, matching
 * the SNBT IRT property that solving harder items contributes more to theta.
 */
export function getItemDiscrimination(difficultyB: number): number {
  return Number((0.8 + Math.max(0, (difficultyB + 0.8) * 0.45)).toFixed(3));
}

/**
 * 2PL IRT model probability of a correct response:
 * P(X_i = 1 | theta, a_i, b_i) = 1 / (1 + exp(-a_i * (theta - b_i)))
 */
export function irtProbability(theta: number, difficultyB: number, discriminationA = 1): number {
  const logit = Math.max(-10, Math.min(10, discriminationA * (theta - difficultyB)));
  return 1 / (1 + Math.exp(-logit));
}

/**
 * Estimates student latent ability (theta) using regularized Newton-Raphson MAP
 * estimation under the 2PL IRT model with an N(0, 1.5^2) prior so extreme scores
 * (0/20 or 20/20) converge deterministically to realistic finite bounds.
 */
export function estimateThetaMAP(
  responses: Array<{ correct: boolean; difficultyB: number }>
): { theta: number; standardError: number } {
  if (responses.length === 0) {
    return { theta: -3.0, standardError: 1.5 };
  }

  const priorVariance = 2.25; // sigma_prior = 1.5
  let theta = 0;

  for (let iter = 0; iter < 35; iter++) {
    let gradient = -theta / priorVariance;
    let hessian = -1 / priorVariance;

    for (const item of responses) {
      const a = getItemDiscrimination(item.difficultyB);
      const p = irtProbability(theta, item.difficultyB, a);
      const y = item.correct ? 1 : 0;
      gradient += a * (y - p);
      hessian -= a * a * p * (1 - p);
    }

    const step = gradient / hessian;
    theta -= step;
    theta = Math.max(-3.8, Math.min(3.8, theta));
    if (Math.abs(step) < 1e-6) break;
  }

  let fisherInfo = 1 / priorVariance;
  for (const item of responses) {
    const a = getItemDiscrimination(item.difficultyB);
    const p = irtProbability(theta, item.difficultyB, a);
    fisherInfo += a * a * p * (1 - p);
  }

  return {
    theta: Number(theta.toFixed(4)),
    standardError: Number((1 / Math.sqrt(fisherInfo)).toFixed(4)),
  };
}

/**
 * Maps MAP theta (bounded roughly [-3.0, +3.0]) deterministically onto the
 * SNBT simulation scale [200, 800].
 * Anchor calibration:
 *   0/20 (all wrong)  -> ~200
 *   theta = 0 (avg)   -> ~530
 *   20/20 (all right) -> ~800
 */
export function mapThetaToSNBTScore(
  theta: number,
  correctCount: number,
  totalQuestions: number
): number {
  if (totalQuestions === 0 || correctCount === 0) return 200;
  if (correctCount === totalQuestions) return 800;

  // Empirically anchored min/max range for a 20-item mixed-difficulty test under sigma=1.5 prior
  const minRef = -2.35;
  const maxRef = 2.45;
  const normalized = (theta - minRef) / (maxRef - minRef);
  const clamped = Math.max(0, Math.min(1, normalized));
  const rawScore = 200 + clamped * 600;
  return Math.max(200, Math.min(800, Math.round(rawScore)));
}

const COMPETENCY_RECOMMENDATIONS: Record<CompetencyCategory, string> = {
  'Kepaduan & Gagasan Teks':
    'Latih teknik membaca skimming per paragraf untuk menangkap ide pokok dan posisi kalimat sisipan tanpa terjebak detail sempit.',
  'Kalimat Efektif & Inti Kalimat':
    'Biasakan mengidentifikasi pola inti S–P–O serta mengecek pasangan konjungsi korelatif baku (tidak... tetapi..., bukan... melainkan...).',
  'Diksi & Kosakata Baku':
    'Perkuat perbendaharaan kata baku KBBI dan hindari pleonasme (seperti "sangat ... sekali" atau "hanya sekadar") serta kata cakapan.',
  'Ejaan & Tanda Baca (EYD V)':
    'Ulangi kaidah tanda koma pemisah S–P, penulisan bentuk terikat (super-, intra-, pasca-), dan huruf kapital unsur nama geografis.',
  'Koherensi & Paragraf Padu':
    'Cermati kata rujukan (tersebut, ini, hal itu) dan konjungsi antarkalimat (oleh karena itu, selain itu) untuk menyusun alur logis.',
};

function getScoreTier(score: number): { label: string; description: string; recommendation: string } {
  if (score >= 700) {
    return {
      label: 'Sangat Unggul',
      description: 'Penguasaan literasi, kaidah EYD V, dan penalaran kalimat Anda berada di jalur kompetitif menuju PTN favorit.',
      recommendation: 'Pertahankan akurasi dan tingkatkan kecepatan manajemen waktu pada soal isian singkat serta penggabungan kalimat kompleks.',
    };
  }
  if (score >= 600) {
    return {
      label: 'Baik dan Kompetitif',
      description: 'Dasar pemahaman bacaan dan penulisan sudah kuat, hanya perlu merapikan ketelitian pada beberapa jebakan distraktor.',
      recommendation: 'Fokus mengulang soal dengan tingkat kesulitan tinggi (b > 0.4) terutama pada materi kelemahan di bawah ini.',
    };
  }
  if (score >= 480) {
    return {
      label: 'Cukup dan Berkembang',
      description: 'Anda memahami gagasan umum bacaan dengan baik, tetapi ketelitian struktur kalimat dan ejaan masih perlu diasah.',
      recommendation: 'Pelajari kembali bagian Trik Gacor pada pembahasan soal yang salah dan biasakan mengecek subjek–predikat sebelum memilih.',
    };
  }
  if (score >= 350) {
    return {
      label: 'Perlu Penguatan',
      description: 'Sebagian konsep dasar PBM belum tertanam konsisten. Latihan terarah akan cepat mengangkat skor Anda.',
      recommendation: 'Mulai dari Mode Latihan per kelompok teks, gunakan fitur narator suara untuk membantu fokus, dan catat kesimpulan tiap soal.',
    };
  }
  return {
    label: 'Tahap Fondasi Awal',
    description: 'Skor awal ini menjadi peta start terbaik untuk membenahi fondasi pemahaman bacaan dan tata bahasa Indonesia baku.',
    recommendation: 'Kerjakan ulang seluruh 20 soal dalam Mode Latihan tanpa terburu-buru sambil membaca Pembahasan Formal tiap nomor.',
  };
}

export function calculateIRTResults(
  questions: QuestionItem[],
  answers: Record<number, string>
): IRTResultSummary {
  const details: QuestionResultDetail[] = [];
  const raschInputs: Array<{ correct: boolean; difficultyB: number }> = [];

  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;
  let earnedDifficultyWeight = 0;
  let totalDifficultyWeight = 0;

  const compMap = new Map<CompetencyCategory, { total: number; correct: number; wrong: number; unanswered: number }>();

  for (const q of questions) {
    const rawUser = (answers[q.id] ?? '').trim();
    const hasAnswer = rawUser.length > 0;
    const correct = hasAnswer && isAnswerCorrect(q, rawUser);

    let status: QuestionResultDetail['status'];
    if (!hasAnswer) {
      status = 'unanswered';
      unansweredCount++;
    } else if (correct) {
      status = 'correct';
      correctCount++;
    } else {
      status = 'wrong';
      wrongCount++;
    }

    const weight = 1 + Math.max(0, (q.difficultyB + 1.2) * 0.45);
    totalDifficultyWeight += weight;
    if (correct) earnedDifficultyWeight += weight;

    raschInputs.push({ correct, difficultyB: q.difficultyB });

    details.push({
      questionId: q.id,
      groupId: q.groupId,
      competency: q.competency,
      difficultyB: q.difficultyB,
      userAnswer: rawUser,
      correctAnswer: q.correctAnswer,
      status,
    });

    const entry = compMap.get(q.competency) ?? { total: 0, correct: 0, wrong: 0, unanswered: 0 };
    entry.total += 1;
    if (status === 'correct') entry.correct += 1;
    else if (status === 'wrong') entry.wrong += 1;
    else entry.unanswered += 1;
    compMap.set(q.competency, entry);
  }

  const { theta, standardError } = estimateThetaMAP(raschInputs);
  const irtScore = mapThetaToSNBTScore(theta, correctCount, questions.length);
  const totalQuestions = questions.length;
  const accuracyPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const weightedMasteryPercent =
    totalDifficultyWeight > 0 ? Math.round((earnedDifficultyWeight / totalDifficultyWeight) * 100) : 0;

  const competencies: CompetencyBreakdown[] = Array.from(compMap.entries()).map(([category, stats]) => ({
    category,
    total: stats.total,
    correct: stats.correct,
    wrong: stats.wrong,
    unanswered: stats.unanswered,
    accuracy: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
    recommendation: COMPETENCY_RECOMMENDATIONS[category],
  }));

  const weakestCompetencies = [...competencies]
    .filter((c) => c.accuracy < 100)
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
    .slice(0, 3);

  const tier = getScoreTier(irtScore);

  return {
    totalQuestions,
    correctCount,
    wrongCount,
    unansweredCount,
    accuracyPercent,
    theta,
    standardError,
    irtScore,
    weightedMasteryPercent,
    levelLabel: tier.label,
    levelDescription: tier.description,
    overallRecommendation: tier.recommendation,
    competencies,
    weakestCompetencies,
    details,
  };
}
