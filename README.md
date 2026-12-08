# Houseplant Review

[![make.fun · u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/auliazqva/houseplant-review/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/auliazqva/houseplant-review/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

Entry for the make.fun bounty
[Your Houseplant's One-Line Review of You](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277).

## The entry

`main.ts` writes a single line — the one-line performance review a
houseplant would write about its caretaker, in the plant's own voice —
to `/output/entry.txt` (128 characters, within the 1–199 gate):

> Two stars: the sun is great, the water is theoretical, and I have filed three complaints via yellowing leaves. HR never replies.

## Why this line

Judged on plant voice first, then comic timing, originality, then economy:

- **Plant voice:** the plant judges its human through its own biology —
  yellowing leaves are its complaint channel, and the review frame (two
  stars, complaints, HR) is the performance-review voice the brief asks for.
- **Comic timing:** the joke lands in two beats — the sun/water contrast,
  then the punchline, "HR never replies."
- **Originality:** not the familiar "you forgot to water me" — the plant
  has *filed complaints*, formally, through its leaves.
- **Economy:** 128 characters; every word earns its place.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22+, standard library only. No network, no secrets, no dependencies.
