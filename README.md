# fridge-2am-excuse-oneliner

[![make.fun bounty](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/haoyuy260-cloud/fridge-2am-excuse-oneliner/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/haoyuy260-cloud/fridge-2am-excuse-oneliner/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69)

A one-line entry for the make.fun 2 a.m. fridge excuse bounty.

> I moved your snacks; 2 a.m. you has a record and no alibi.

## Run it

```bash
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

Requires Node 22+. The program validates the line is at most 100 characters, fewer than 15 words, and a single line, then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).
