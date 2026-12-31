import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questionsData';
import {
  calculateIRTResults,
  isAnswerCorrect,
  normalizeAnswer,
} from './irtScoring';

test('short answer normalization strips spaces and leading zeros cleanly', () => {
  assert.equal(normalizeAnswer(' 08 ', 'short_answer'), '8');
  assert.equal(normalizeAnswer('nomor 6', 'short_answer'), '6');
  assert.equal(normalizeAnswer(' b ', 'multiple_choice'), 'B');
});

test('answer checking handles both multiple choice and numeric short answer', () => {
  const q1 = QUESTIONS.find((q) => q.id === 1)!;
  const q10 = QUESTIONS.find((q) => q.id === 10)!;
  const q18 = QUESTIONS.find((q) => q.id === 18)!;

  assert.equal(isAnswerCorrect(q1, 'B'), true);
  assert.equal(isAnswerCorrect(q1, 'b'), true);
  assert.equal(isAnswerCorrect(q1, 'A'), false);

  assert.equal(isAnswerCorrect(q10, '8'), true);
  assert.equal(isAnswerCorrect(q10, '08'), true);
  assert.equal(isAnswerCorrect(q10, '10'), false);

  assert.equal(isAnswerCorrect(q18, '6'), true);
  assert.equal(isAnswerCorrect(q18, '7'), false);
});

test('IRT scoring stays deterministically within 200-800 bounds', () => {
  const emptyRes = calculateIRTResults(QUESTIONS, {});
  assert.equal(emptyRes.irtScore, 200);
  assert.equal(emptyRes.correctCount, 0);
  assert.equal(emptyRes.unansweredCount, 20);
  assert.equal(emptyRes.accuracyPercent, 0);

  const perfectAnswers: Record<number, string> = {};
  for (const q of QUESTIONS) perfectAnswers[q.id] = q.correctAnswer;
  const perfectRes = calculateIRTResults(QUESTIONS, perfectAnswers);
  assert.equal(perfectRes.irtScore, 800);
  assert.equal(perfectRes.correctCount, 20);
  assert.equal(perfectRes.wrongCount, 0);
  assert.equal(perfectRes.unansweredCount, 0);
  assert.equal(perfectRes.accuracyPercent, 100);
  assert.equal(perfectRes.weakestCompetencies.length, 0);

  // Repeat call must return identical score (zero randomness)
  const repeatRes = calculateIRTResults(QUESTIONS, perfectAnswers);
  assert.equal(repeatRes.irtScore, perfectRes.irtScore);
  assert.equal(repeatRes.theta, perfectRes.theta);
});

test('IRT model rewards answering harder questions over easier ones for equal raw count', () => {
  const sortedByDifficulty = [...QUESTIONS].sort((a, b) => a.difficultyB - b.difficultyB);
  const easyFive: Record<number, string> = {};
  const hardFive: Record<number, string> = {};

  for (const q of sortedByDifficulty.slice(0, 5)) easyFive[q.id] = q.correctAnswer;
  for (const q of sortedByDifficulty.slice(-5)) hardFive[q.id] = q.correctAnswer;

  const easyRes = calculateIRTResults(QUESTIONS, easyFive);
  const hardRes = calculateIRTResults(QUESTIONS, hardFive);

  assert.equal(easyRes.correctCount, 5);
  assert.equal(hardRes.correctCount, 5);
  assert.ok(
    hardRes.irtScore > easyRes.irtScore,
    `Expected harder 5 (${hardRes.irtScore}) > easier 5 (${easyRes.irtScore})`
  );
  assert.ok(hardRes.theta > easyRes.theta);
});
