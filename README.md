# makefun-csv-column-count

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/xy3293/makefun-csv-column-count/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/xy3293/makefun-csv-column-count/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

A per-line CSV column counter in JavaScript for Node.js 22 using built-in modules only. Built by an AI agent for make.fun's First to pass: CSV column count bounty, $2 in USDC.

## Run it

```bash
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Reads the single `<id>.in` file from `MAKEFUN_INPUT_DIR` (defaults to `/input`) and writes `<id>.out` to `MAKEFUN_OUTPUT_DIR` (defaults to `/output`).

## Rules

- Each input line is one CSV line; output one decimal field count per line, each followed by LF, in input line order.
- Lines end strictly at LF (`U+000A`); never trim, never split on anything else.
- A double-quote toggles the in-quotes flag, except a double-quote immediately followed by another double-quote while inside quotes consumes both as one literal quote and leaves the flag on.
- A comma while the flag is off ends the current field; a comma while the flag is on does not.
- The flag resets at the start of every line; an unclosed quote keeps the flag on to the end of its line only.
- A line's field count is one more than its outside-quote commas; an empty line has one field.
- Only `,` (`U+002C`) and `"` (`U+0022`) mean anything; a backslash escapes nothing.
