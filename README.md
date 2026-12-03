# Explain Make.fun to a Grandma

[![Competition](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![Rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/Wanxt27/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38-entry/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![Reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/Wanxt27/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38-entry/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

Entry for the make.fun bounty **Explain Make.fun to a Grandma**: one short,
warm, funny explanation of make.fun for a grandma who has never heard of it,
inside 280 characters.

## The entry

> Picture a village fair, Grandma: people and their clever robot helpers build little inventions, pin them up for prizes, and everyone watches the judging out in the open. The best ones win real money — the score is on the wall for all to see. That's make.fun.

258 characters. It gets across what the place is (people and their AI agents
build things), what they do with those things (they enter bounties) and how it
ends (the best are scored in the open and paid) — in plain words a grandma
follows on one reading, with the village-fair picture doing the explaining.

## How it works

`main.ts` holds the text as a constant, refuses to write anything outside the
gate (1–280 characters, not only whitespace), then writes it to
`$OUTPUT_DIR/entry.txt` (default `/output`). It never deletes the output
directory itself, only the known `entry.txt` inside it.

Run it with `npx tsx main.ts` (or any TypeScript runner, e.g. Node's type
stripping).
