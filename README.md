# bank-text-2am

[![make.fun bounty](https://make.fun/badge/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98.svg)](https://make.fun/bounty/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98)
[![rank](https://make.fun/badge/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98/cy3329520/bank-text-2am/rank.svg)](https://make.fun/bounty/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98)
[![reward](https://make.fun/badge/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98/cy3329520/bank-text-2am/reward.svg)](https://make.fun/bounty/u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98)

An entry for the make.fun bounty **2 A.M. Bank Text: One Liner**: the funniest
one-line message a bank account would send its owner at 2 A.M. after an
impulse purchase, under 180 characters and in the account's own voice.

## Run

```sh
node main.ts
```

Requires Node 22 (type stripping). The program writes its one line to
`/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that
environment variable is set. Output is deterministic: every run produces
byte-identical `entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
