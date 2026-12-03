"use strict";
const readline = require("readline");

function pickSecret(max, rng = Math.random) {
  return Math.floor(rng() * max) + 1;
}

function judge(guess, secret) {
  if (guess === secret) return "correct";
  return guess < secret ? "low" : "high";
}

function parseGuess(text, max) {
  const n = Number(text);
  if (text.trim() === "" || !Number.isInteger(n) || n < 1 || n > max) return null;
  return n;
}

function play(max = 100) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const secret = pickSecret(max);
  let tries = 0;

  function ask() {
    rl.question(`Guess a number between 1 and ${max}: `, (answer) => {
      const guess = parseGuess(answer, max);
      if (guess === null) {
        console.log(`Please enter a whole number from 1 to ${max}.`);
        return ask();
      }
      tries++;
      const result = judge(guess, secret);
      if (result === "correct") {
        console.log(`Correct! You got it in ${tries} ${tries === 1 ? "try" : "tries"}.`);
        rl.close();
      } else {
        console.log(result === "low" ? "Too low!" : "Too high!");
        ask();
      }
    });
  }

  ask();
}

if (require.main === module) {
  const max = Number(process.argv[2]) || 100;
  play(max);
}

module.exports = { pickSecret, judge, parseGuess };
