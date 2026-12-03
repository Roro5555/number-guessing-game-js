const test = require("node:test");
const assert = require("node:assert");
const { pickSecret, judge, parseGuess } = require("../game");

test("pickSecret stays within range", () => {
  assert.strictEqual(pickSecret(100, () => 0), 1);
  assert.strictEqual(pickSecret(100, () => 0.999), 100);
});

test("judge compares guess and secret", () => {
  assert.strictEqual(judge(5, 5), "correct");
  assert.strictEqual(judge(3, 5), "low");
  assert.strictEqual(judge(8, 5), "high");
});

test("parseGuess validates input", () => {
  assert.strictEqual(parseGuess("42", 100), 42);
  assert.strictEqual(parseGuess("abc", 100), null);
  assert.strictEqual(parseGuess("", 100), null);
  assert.strictEqual(parseGuess("0", 100), null);
  assert.strictEqual(parseGuess("101", 100), null);
  assert.strictEqual(parseGuess("2.5", 100), null);
});
