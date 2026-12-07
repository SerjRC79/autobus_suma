import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_PASSENGERS } from './config';
import {
  calculateStopPassengers,
  generateAnswerOptions,
  getDrivingPhrase,
  getStopQuestionPhrase,
  getSuccessPhrase,
  pickNextEnding,
  shouldTriggerHulkEnding,
} from './rules';

test('calculateStopPassengers stays within 1..6 and never exceeds MAX_PASSENGERS', () => {
  for (let inBus = 1; inBus < MAX_PASSENGERS; inBus++) {
    for (const r of [0, 0.25, 0.5, 0.999]) {
      const waiting = calculateStopPassengers(inBus, MAX_PASSENGERS, () => r);
      assert.ok(waiting >= 1, `expected >= 1 for inBus=${inBus}`);
      assert.ok(waiting <= 6, `expected <= 6 for inBus=${inBus}`);
      assert.ok(
        inBus + waiting <= MAX_PASSENGERS,
        `expected ${inBus} + ${waiting} <= ${MAX_PASSENGERS}`
      );
    }
  }
  assert.equal(calculateStopPassengers(MAX_PASSENGERS), 0);
});

test('generateAnswerOptions returns 3 unique numbers including correct within [2, MAX_PASSENGERS]', () => {
  for (let correct = 2; correct <= MAX_PASSENGERS; correct++) {
    const options = generateAnswerOptions(correct);
    assert.equal(options.length, 3);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(correct));
    for (const opt of options) {
      assert.ok(opt >= 2 && opt <= MAX_PASSENGERS);
    }
  }
});

test('pickNextEnding cycles through all 6 endings without repeating until exhausted', () => {
  const expectedOrder = [
    'ALIEN',
    'NINJA',
    'ZOMBIE',
    'MARTIAN_UFO',
    'SUPERNOVA',
    'GIANT_TROLL',
  ] as const;

  let seen: (typeof expectedOrder)[number][] = [];
  for (const expected of expectedOrder) {
    const step = pickNextEnding(seen, () => 0);
    assert.equal(step.chosen, expected);
    seen = step.nextSeen;
  }
  assert.deepEqual(seen, [...expectedOrder]);

  const reset = pickNextEnding(seen, () => 0);
  assert.equal(reset.chosen, 'ALIEN');
  assert.deepEqual(reset.nextSeen, ['ALIEN']);
});

test('shouldTriggerHulkEnding triggers on 4 or more wrong answers', () => {
  assert.equal(shouldTriggerHulkEnding(0), false);
  assert.equal(shouldTriggerHulkEnding(3), false);
  assert.equal(shouldTriggerHulkEnding(4), true);
  assert.equal(shouldTriggerHulkEnding(5), true);
});

test('Spanish phrases handle singular and plural accurately', () => {
  assert.equal(getDrivingPhrase(1), 'Hay 1 persona en el autobús');
  assert.equal(getDrivingPhrase(5), 'Hay 5 personas en el autobús');
  assert.equal(
    getStopQuestionPhrase(3, 1),
    'En la parada espera 1 persona. ¿Cuánto es 3 más 1?'
  );
  assert.equal(
    getStopQuestionPhrase(3, 4),
    'En la parada esperan 4 personas. ¿Cuánto es 3 más 4?'
  );
  assert.equal(getSuccessPhrase(3, 4, 7), '¡Muy bien! 3 más 4 son 7.');
});
