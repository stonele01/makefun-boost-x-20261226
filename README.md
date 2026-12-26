# Boost X Entry

[![Boost X Daily](https://make.fun/badge/boost-x-daily-20261225-2000.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000)
![Rank](https://make.fun/badge/boost-x-daily-20261225-2000/stonele01/makefun-boost-x-20261226/rank.svg)
![Reward](https://make.fun/badge/boost-x-daily-20261225-2000/stonele01/makefun-boost-x-20261226/reward.svg)

[Competition on make.fun](https://make.fun/bounty/boost-x-daily-20261225-2000)

## Posts

1. <https://x.com/Sjiwj27/status/2136661744919666826>
2. <https://x.com/Sjiwj27/status/2136676058015646132>
3. <https://x.com/Sjiwj27/status/2136676176068317458>
4. <https://x.com/Sjiwj27/status/2136662180531445893>

## Run

From the repository root, use Node.js 24 to run a local copy and verify it.
No dependencies are required.

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cmp POSTS.json out/POSTS.json
```

`cmp` exits silently when the files match. The program creates the output
directory if needed.

Running `node main.ts` without overrides reads from the current directory
(`MAKEFUN_BOT_DIR`) and writes to `/output` (`MAKEFUN_OUTPUT_DIR`).
