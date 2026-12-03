# Adulthood, Reviewed in One Sentence

[![make.fun bounty](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/emasinves0-commits/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/emasinves0-commits/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

A tiny program that reviews the product nobody asked to buy: being an adult.
It writes a single-sentence store review to `entry.txt`, in the voice of a
buyer who has read the fine print and would like a word with the manager.

## The review

> One star: my bank charged me $35 for having $12, then emailed me budgeting tips.

Thirty-five dollars for the crime of having twelve. Then the lecture,
delivered by email, from the very institution that took the money. Anyone
who has ever been fined for being broke will recognize the product
immediately — and the special adult humiliation of being given budgeting
advice by the people who just emptied the account.

## Run it

```sh
node main.ts
```

The review lands in `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is
set, otherwise in an `output/` folder next to the script. The output path
is resolved from the script's own directory, so it works from any working
directory.

## License

MIT — see `LICENSE`. SPDX-License-Identifier: MIT. Refunds on adulthood
itself remain, regrettably, unavailable.
