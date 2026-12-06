# Your Job in 2027: The Sharpest Line

[[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)
[[![Rank](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/rizalarkana77/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)
[[![Reward](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/rizalarkana77/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)

Entry for the [make.fun](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287) competition **"Your Job in 2027: The Sharpest Line"** — one sentence, at most 140 characters, predicting what AI does to a specific job by 2027.

## The line

> By 2027 a code reviewer's job is typing LGTM under AI code they never read, then writing the postmortem when it takes prod down at 3am.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node standard library only, no network, deterministic output. The program validates the line against the gate (1–140 characters, non-whitespace, one sentence, single line), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, and verifies the file by read-back SHA-256.
