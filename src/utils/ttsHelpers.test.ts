import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cleanTextForSpeech,
  detectLanguage,
  splitIntoSpeechChunks,
} from './ttsHelpers';

test('cleanTextForSpeech replaces technical symbols with natural spoken phrases', () => {
  const cleaned = cleanTextForSpeech('Pada tahun 2001--2003, anak akan [...] *optical lattice clock*.');
  assert.ok(cleaned.includes('sampai'));
  assert.ok(cleaned.includes('titik titik'));
  assert.ok(!cleaned.includes('*'));
  assert.ok(!cleaned.includes('[...]'));
});

test('detectLanguage differentiates Indonesian and English segments', () => {
  assert.equal(detectLanguage('Jam atom optik merupakan terobosan paling mutakhir dalam fisika.'), 'id-ID');
  assert.equal(detectLanguage('optical lattice clock'), 'en-US');
  assert.equal(detectLanguage('The critical thinking skills are essential for this test.'), 'en-US');
});

test('splitIntoSpeechChunks splits long passages into bounded chunks', () => {
  const longText = Array(10)
    .fill('Kegiatan berkebun perkotaan memberikan manfaat besar bagi ketahanan pangan warga.')
    .join(' ');
  const chunks = splitIntoSpeechChunks(longText, 180);
  assert.ok(chunks.length >= 4);
  for (const chunk of chunks) {
    assert.ok(chunk.text.length <= 210);
  }
});
