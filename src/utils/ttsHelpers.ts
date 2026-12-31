import type { FormattedSegment, NumberedSentence, QuestionItem, StimulusBlock } from '../types/quiz';

export type SpeechLang = 'id-ID' | 'en-US';

export interface SpeechChunk {
  text: string;
  lang: SpeechLang;
}

const ENGLISH_STOPWORDS = new Set([
  'the', 'and', 'with', 'that', 'this', 'from', 'for', 'are', 'was', 'were',
  'have', 'has', 'had', 'not', 'but', 'you', 'your', 'about', 'into', 'will',
  'would', 'could', 'should', 'their', 'they', 'them', 'there', 'which', 'what',
  'optical', 'lattice', 'clock', 'cyber', 'law', 'critical', 'thinking', 'scroll',
]);

/**
 * Removes technical symbols, bracketed blanks, double hyphens, and stray
 * punctuation so browser Text-to-Speech reads naturally.
 */
export function cleanTextForSpeech(input: string): string {
  return input
    .replace(/\[\.\.\.\]/g, ' titik titik ')
    .replace(/\[___\]/g, ' kosong ')
    .replace(/\*+/g, '')
    .replace(/_+/g, ' ')
    .replace(/--+/g, ' sampai ')
    .replace(/[–—]/g, ' sampai ')
    .replace(/·/g, ', ')
    .replace(/•/g, '. ')
    .replace(/\s*\(\s*(\d+)\s*\)\s*/g, ' nomor $1 ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function detectLanguage(text: string): SpeechLang {
  const words = text
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  if (words.length === 0) return 'id-ID';

  let englishHits = 0;
  for (const w of words) {
    if (ENGLISH_STOPWORDS.has(w)) englishHits++;
  }

  const ratio = englishHits / words.length;
  // Detect English when clearly English phrase or short English term
  if (words.length <= 4 && englishHits >= Math.ceil(words.length * 0.5)) {
    return 'en-US';
  }
  return ratio >= 0.28 ? 'en-US' : 'id-ID';
}

export function segmentsToPlainText(segments: FormattedSegment[]): string {
  return segments
    .map((s) => (s.blank ? '[...]' : s.text))
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Splits long text into comfortable sentence-based chunks (~170 chars max)
 * while detecting per-chunk language for natural Indonesian/English narration.
 */
export function splitIntoSpeechChunks(rawText: string, maxChars = 175): SpeechChunk[] {
  const cleaned = cleanTextForSpeech(rawText);
  if (!cleaned) return [];

  const sentences = cleaned.match(/[^.!?]+[.!?]*/g) ?? [cleaned];
  const chunks: SpeechChunk[] = [];
  let buffer = '';

  const flush = () => {
    const trimmed = buffer.trim();
    if (trimmed) {
      chunks.push({
        text: trimmed,
        lang: detectLanguage(trimmed),
      });
    }
    buffer = '';
  };

  for (const sentence of sentences) {
    const part = sentence.trim();
    if (!part) continue;

    if (part.length > maxChars) {
      flush();
      const clauses = part.split(/(?<=[,;:])\s+/);
      for (const clause of clauses) {
        if ((buffer + ' ' + clause).trim().length > maxChars && buffer) {
          flush();
        }
        buffer = (buffer + ' ' + clause).trim();
      }
      flush();
    } else if ((buffer + ' ' + part).trim().length > maxChars && buffer) {
      flush();
      buffer = part;
    } else {
      buffer = (buffer + ' ' + part).trim();
    }
  }
  flush();

  return chunks;
}

function numberedSentenceToSpeech(sentence: NumberedSentence): string {
  return `Kalimat ${sentence.num}. ${segmentsToPlainText(sentence.segments)}`;
}

export function buildStimulusSpeechText(stimulus: StimulusBlock): string {
  const parts: string[] = [stimulus.label, stimulus.instruction];

  if (stimulus.type === 'paragraphs' && stimulus.paragraphs) {
    stimulus.paragraphs.forEach((paragraph, pIdx) => {
      parts.push(`Paragraf ${pIdx + 1}.`);
      paragraph.forEach((s) => parts.push(numberedSentenceToSpeech(s)));
    });
  } else if (stimulus.type === 'ordered_list' && stimulus.listItems) {
    stimulus.listItems.forEach((item) => parts.push(numberedSentenceToSpeech(item)));
  }

  return parts.join(' ');
}

export function buildQuestionSpeechText(question: QuestionItem): string {
  const parts: string[] = [`Soal nomor ${question.id}.`, question.prompt];
  if (question.promptQuote) parts.push(question.promptQuote);
  if (question.promptAfterQuote) parts.push(question.promptAfterQuote);
  if (question.format === 'short_answer') {
    parts.push('Tulislah jawaban Anda dengan angka.');
  } else if (question.options) {
    question.options.forEach((opt) => {
      parts.push(`Pilihan ${opt.label}. ${opt.text}`);
    });
  }
  return parts.join(' ');
}

export function buildExplanationSpeechText(question: QuestionItem): string {
  const exp = question.explanation;
  const parts: string[] = [
    `Pembahasan soal nomor ${question.id}.`,
    `Jawaban yang benar adalah ${question.correctAnswer}.`,
    `Pembahasan formal.`,
    exp.formal.intiMasalah,
    exp.formal.infoStimulus,
    exp.formal.prosesBerpikir,
    exp.formal.alasanBenar,
  ];
  if (exp.formal.analisisOpsi && exp.formal.analisisOpsi.length > 0) {
    parts.push('Analisis pilihan lain.');
    parts.push(...exp.formal.analisisOpsi);
  }
  parts.push('Cara cepat atau trik gacor.');
  parts.push(...exp.trikGacor);
  parts.push('Kesimpulan.');
  parts.push(exp.kesimpulan);
  return parts.join(' ');
}

export function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: SpeechLang
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const prefix = lang === 'en-US' ? 'en' : 'id';

  const exact = voices.filter((v) => v.lang.toLowerCase().replace('_', '-') === lang.toLowerCase());
  const byPrefix = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  const pool = exact.length > 0 ? exact : byPrefix;

  if (pool.length === 0) return null;

  const preferredKeywords =
    lang === 'id-ID'
      ? ['google bahasa indonesia', 'gadis', 'ardi', 'damayanti', 'andika', 'natural', 'online']
      : ['google us english', 'aria', 'samantha', 'daniel', 'natural', 'neural'];

  for (const kw of preferredKeywords) {
    const match = pool.find((v) => v.name.toLowerCase().includes(kw));
    if (match) return match;
  }

  return pool[0];
}
