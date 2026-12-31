import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTION_GROUPS, QUESTIONS } from './questionsData';
import { COVER_MOTIVATIONS, RESULTS_MOTIVATIONS } from './motivations';

test('matches PDF exact question count (20), numbering (1..20), and 6-group structure', () => {
  assert.equal(QUESTIONS.length, 20);
  assert.equal(QUESTION_GROUPS.length, 6);

  const ids = QUESTIONS.map((q) => q.id);
  assert.deepEqual(
    ids,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );

  // Check exact grouping matching the uploaded PDF
  assert.deepEqual(
    QUESTION_GROUPS.map((g) => g.questionIds),
    [
      [1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10],
      [11, 12, 13, 14, 15],
      [16, 17, 18],
      [19],
      [20],
    ]
  );

  // Check exact question formats matching the PDF (Q10 & Q18 are short_answer)
  const shortIds = QUESTIONS.filter((q) => q.format === 'short_answer').map((q) => q.id);
  assert.deepEqual(shortIds, [10, 18]);

  // Check stimulus types (Teks 1..5 paragraphs, Soal 20 ordered list)
  assert.equal(QUESTION_GROUPS[5].stimulus.type, 'ordered_list');
  for (let i = 0; i < 5; i++) {
    assert.equal(QUESTION_GROUPS[i].stimulus.type, 'paragraphs');
  }
});

test('every question has valid answer key and complete 3-part explanation', () => {
  for (const q of QUESTIONS) {
    assert.ok(q.correctAnswer.trim().length > 0, `Missing key on Q${q.id}`);
    if (q.format === 'multiple_choice') {
      assert.equal(q.options?.length, 5, `Q${q.id} should have 5 options`);
      assert.ok(
        q.options?.some((o) => o.label === q.correctAnswer),
        `Key ${q.correctAnswer} not in options of Q${q.id}`
      );
    } else {
      assert.match(q.correctAnswer, /^\d+$/, `Short answer key on Q${q.id} must be numeric`);
    }
    assert.ok(q.explanation.formal.intiMasalah.length > 10);
    assert.ok(q.explanation.formal.alasanBenar.length > 10);
    assert.ok(q.explanation.trikGacor.length >= 1);
    assert.ok(q.explanation.kesimpulan.length > 10);
  }
});

test('all header and footer motivational messages are unique across slides', () => {
  const allMessages = [
    COVER_MOTIVATIONS.header,
    COVER_MOTIVATIONS.footer,
    RESULTS_MOTIVATIONS.header,
    RESULTS_MOTIVATIONS.footer,
    ...QUESTION_GROUPS.flatMap((g) => [g.headerMotivation, g.footerMotivation]),
  ];
  const unique = new Set(allMessages.map((m) => m.trim().toLowerCase()));
  assert.equal(unique.size, allMessages.length);
});
