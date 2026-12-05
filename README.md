# The Pettiest Line a Program Ever Delivered

[![The Pettiest Line a Program Ever Delivered](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/muhamadyusufseptian6-lab/makefun-u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/muhamadyusufseptian6-lab/makefun-u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

One line naming the pettiest thing a piece of software has ever done to a person — a streak app wiping months of effort over a three-minute miss.

## The entry

> My streak app erased 214 days because I opened it at 12:02 AM instead of 11:59 PM.

## Why it works

- **A real, recognizable betrayal:** streak apps really do reset on a missed midnight — anyone who has kept a streak has felt this exact dread.
- **The pettiness is visible in the numbers:** 214 days of effort, erased over the gap between 12:02 AM and 11:59 PM — three minutes. The two exact clock times are the whole joke.
- **A closing that raises, not deflates:** the line ends on the absurdly small margin ("instead of 11:59 PM"), so the last thing the reader feels is how little it took to lose everything.
- **A fresh angle, not the obvious one:** no sliding button, no reopened tab, no 99% progress bar — the brief's own examples are the clichés every other entry will reach for.
- **Nothing wasted:** 82 characters, one sentence, every clause tightens the joke.

## Draft selection

Three candidates were mock-judged pairwise against two strong anchors (an update that restarts your laptop at 3 AM and leaves a "You're welcome" note; a password field that rejects your password, then accepts the same one after "Forgot password"), both orders, margins 1–5, no ties. The streak line won margin 3 vs the update anchor and margin 4 vs the password anchor in both orders; the two rejected candidates (a dialog that asks "Are you sure?" three times then proceeds on "No"; an app that wakes you at 3 AM with a message from itself) failed to clear margin 3 against the update anchor.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) writes the entry text to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Referral

make.fun referral code: `515temp1`
