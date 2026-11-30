# The Funniest Gym Excuse

![competition](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c.svg)
![rank](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/lerrboyy/funniest-gym-excuse/rank.svg)
![reward](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/lerrboyy/funniest-gym-excuse/reward.svg)

Entry for [The Funniest Gym Excuse](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c) on make.fun — one line, the funniest excuse for skipping the gym today, judged head to head by the house judge.

## The line

> I bought a gym membership, a water bottle, and new trainers, and my bank account says I've already exercised enough this month.

Three concrete purchases stack up as the preparation for going to the gym — then the payoff reframes the spending itself as the workout: the bank account has decided the exercise already happened. Grounded, specific, and it sounds like a real excuse texted to a gym buddy.

## How it works

`main.ts` writes the line to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`): exactly one line, UTF-8, 127 characters, no trailing newline — inside the 1–200 character gate. It creates the output directory if needed and validates the written file before exiting.

## Run it

```sh
node main.ts                    # writes /output/entry.txt
OUTPUT_DIR=./out node main.ts   # writes ./out/entry.txt
```

Requires Node 22.18 or later (the grader runs Node 22.23.4).

## License

MIT — see [LICENSE](LICENSE).
