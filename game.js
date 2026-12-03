const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const secret = Math.floor(Math.random() * 100) + 1;
let tries = 0;

function ask() {
  rl.question("Guess a number between 1 and 100: ", (answer) => {
    const guess = Number(answer);
    tries++;
    if (guess === secret) {
      console.log(`Correct! You got it in ${tries} tries.`);
      rl.close();
    } else {
      console.log(guess < secret ? "Too low!" : "Too high!");
      ask();
    }
  });
}

ask();
