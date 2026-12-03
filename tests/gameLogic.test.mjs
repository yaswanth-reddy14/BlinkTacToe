import assert from 'node:assert/strict';
import test from 'node:test';
import { initializeGame, handleCellClick, selectCategory } from '../src/utils/gameLogic.ts';
import { emojiCategories } from '../src/utils/emojiCategories.ts';

function readyGame() {
  const first = selectCategory(1, 0, emojiCategories, initializeGame());
  return selectCategory(2, 1, emojiCategories, first);
}

test('rejects an invalid category and requires both players', () => {
  const initial = initializeGame(true);
  assert.equal(initial.gameStatus, 'category-selection');
  assert.strictEqual(selectCategory(1, 99, emojiCategories, initial), initial);
  assert.equal(selectCategory(1, 0, emojiCategories, initial).gameStatus, 'category-selection');
});

test('removes the first placed emoji on the fourth turn', () => {
  const state = [0, 1, 4, 2, 7, 3, 8].reduce(
    (previous, index) => handleCellClick(index, previous), readyGame());
  assert.equal(state.board[0], null);
  assert.equal(state.board[8].player, 1);
  assert.deepEqual(state.playerEmojis[1].map((emoji) => emoji.position), [4, 7, 8]);
});

test('locks the winning round and preserves the score on reset', () => {
  const state = [0, 3, 1, 4, 2].reduce(
    (previous, index) => handleCellClick(index, previous), readyGame());
  assert.equal(state.winner, 1);
  assert.equal(state.scores[1], 1);
  assert.deepEqual(state.winningLine, [0, 1, 2]);
  assert.strictEqual(handleCellClick(8, state), state);
  const reset = initializeGame(true, state);
  assert.equal(reset.gameStatus, 'playing');
  assert.equal(reset.scores[1], 1);
  assert.ok(reset.board.every((cell) => cell === null));
});
