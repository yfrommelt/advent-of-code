# advent-of-code

To install dependencies:

```bash
bun install
```

To start a new day (copies `template/` to `src/<year>/<day>`):

```bash
bun new [year] [day]
```

To run:

```bash
bun solve [year] [day] [part]
```

To test:

```bash
bun check [year] [day] [part]
```

Everything is optional:
- `year` (any number >= 2015) defaults to the current year,
- `day` defaults to today (only between December 1st and 25th),
- `part` defaults to both parts.

```bash
bun solve              # today, p1 then p2
bun solve 7 1          # day 7 of the current year, p1
bun check 2024 7       # tests of 2024 day 7 (p1 + p2)
```

To run everything:

```bash
bun test
```