# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun competition](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![make.fun rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/vickyair1/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![make.fun reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/vickyair1/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun bounty
[JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

`main.ts` writes the entry program to `/output/entry.txt`. The program is
Node.js 22, standard library only: it reads a JSON array of objects from
stdin, keeps the first record for each `id` in one Map pass (later
duplicates dropped, every field of the survivor preserved untouched),
sorts the survivors by ascending numeric id with an exact `<`/`>`
comparator (negatives and large safe integers order numerically), and
writes exactly the resulting JSON array to stdout. An empty array — or
empty input — returns `[]`.
