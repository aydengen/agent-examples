import test from 'node:test';
import assert from 'node:assert/strict';
import { questions, writers, getResult, parseAnswers } from './quiz.js';

test('every writer can be reached by their closest possible answers', () => {
  for (const writer of writers) {
    const answers = questions.map(q => q.values.indexOf(writer.profile[q.dimension]));
    assert.equal(getResult(answers).writer.name, writer.name);
  }
});
test('all dimensions receive equal question coverage', () => {
  assert.equal(questions.length, 12);
  assert.equal(writers.length, 12);
  for (let dimension = 0; dimension < 6; dimension++) {
    assert.equal(questions.filter(q => q.dimension === dimension).length, 2);
  }
  for (const question of questions) {
    assert.equal(question.options.length, 4);
    assert.deepEqual([...question.values].sort(), [0, 1, 2, 3]);
  }
});
test('shared answers reproduce the result and ties are stable', () => {
  const answers = [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3];
  assert.deepEqual(getResult(parseAnswers(`#answers=${answers.join('')}`)), getResult(answers));
  assert.deepEqual(getResult(answers), getResult([...answers]));
});
test('malformed shared links and incomplete answers are rejected', () => {
  for (const hash of ['', '#answers=123', '#answers=000000000004', '#answers=<script>', '#answers=000000000000&x=1']) assert.equal(parseAnswers(hash), null);
  for (const answers of [null, [], Array(12).fill(-1), Array(12).fill(4), Array(12).fill('1'), Array(12).fill(0.5)]) assert.throws(() => getResult(answers), TypeError);
});
