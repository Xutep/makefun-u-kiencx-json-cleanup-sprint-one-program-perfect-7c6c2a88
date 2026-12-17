# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun competition](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Xutep/makefun-u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Xutep/makefun-u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the [make.fun bounty](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
"JSON Cleanup Sprint: One Program, Perfect Output".

`main.ts` writes the entry program to `/output/entry.txt`. The entry is a
Node.js 22, standard-library-only program that reads a JSON array of records
from stdin, keeps the first record for each `id`, sorts the survivors by
ascending numeric `id` (negatives and large safe integers handled
numerically), and writes the resulting JSON array to stdout with every field
preserved.

## How it works

- One pass over the input with a `Map` keyed by `id`: the first record for an
  id is stored, later duplicates are dropped.
- Records are never rebuilt, so all fields survive exactly as given.
- Sorting compares ids with `<` / `>` rather than subtraction or string
  comparison, so ordering is correct across the whole safe-integer range.
- Overall `O(n + m log m)` for `n` input records and `m` survivors; an empty
  array in gives an empty array out.
