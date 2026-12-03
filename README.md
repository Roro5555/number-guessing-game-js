# Number Guessing Game

A terminal game written in Node.js. The computer picks a number and you guess it, with "too low" / "too high" hints. No dependencies, just Node.js 18 or newer.

## Play

```bash
node game.js        # guess a number from 1 to 100
node game.js 500    # or pick your own upper limit
```

## Run the tests

```bash
npm test
```

## Files

- `game.js` - the game
- `test/game.test.js` - tests (Node's built-in test runner)
- `package.json` - scripts and metadata

## License

MIT, see [LICENSE](LICENSE).
