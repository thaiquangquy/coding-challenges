# Implementation notes

Plan: [Challenge 4 Team Plan](https://claude.ai/artifact/2RsvtaTKVSjqB6P8SVzMiB), section
"Shared foundation (kickoff, all three, ~1 h)". Picture version: [team-plan-eli5.html](team-plan-eli5.html).

## Scope of this pass: the shared foundation

| # | Plan item | Where |
| --- | --- | --- |
| 1 | Scaffold: package.json, tsconfig, Vitest, ESLint (ban `Date.now` / `new Date()`), `run.sh`, CI | `package.json`, `tsconfig*.json`, `eslint.config.js`, `run.sh`, `.github/workflows/challenge-4.yml` |
| 2 | `types.ts`: Order, Address, Quote, Reason, one shape per data file | `src/types.ts` |
| 3 | Data loader: each file once into one `DataSet` | `src/data/load.ts` |
| 4 | `normalise()`: NFC, trim, collapse spaces, ignore case, drop one prefix | `src/core/normalise.ts` |
| 5 | One "latest board on or before date" lookup | `src/core/boards.ts` |
| 6 | Dates: `addDays`, `compare`, epoch-day conversion | `src/core/dates.ts` |
| 7 | Stub `engine.ts`: the check order as a fixed pipeline of signatures | `src/engine.ts` + one stub per owner file |

Paths in this file are relative to the team folder, `coding-challenge-4/whatever/`.

## Folder layout

The submission rules want team code under `coding-challenge-<n>/<team-name>/`, on a branch named
`coding-challenge-<n>/<team-name>`. So team "Whatever" uses the folder `coding-challenge-4/whatever/`
and the branch `coding-challenge-4/whatever`, and leaves the challenge base as it is.

```
coding-challenge-4/
├── README.md            base, untouched
├── data/                base, untouched
├── examples/            base, untouched
├── load/                base, untouched
└── whatever/            team code
    ├── run.sh           default data folder: ../data
    ├── src/
    ├── tests/
    ├── docs/
    └── package.json, tsconfig*.json, eslint.config.js, vitest.config.ts, .nvmrc, .prettierrc.json, ...
.github/workflows/challenge-4.yml   runs in coding-challenge-4/whatever
```

- `run.sh` finds `../data` relative to its own location, so it works from any directory. The judges
  pass their own folder as the first argument.
- The tests read `../data` and `../examples` in place. Nothing is copied into the team folder.
- The 1M-order run is `./run.sh ../load/data < ../load/orders-1m.jsonl`, after unzipping the file
  in `../load/`.

## Deviations

- **Loader path `src/data/load.ts`, not `data/load.ts`.** `data/` already holds the example JSON
  files that the judges replace with their own folder, so code there would be mixed with swappable
  data. The plan's work-split table also puts all code under `src/`. Conservative: keep data and code apart.
- **Stubs live in each owner's file, `engine.ts` only wires them.** The plan says "stub `engine.ts`
  ... each owner replaces their own stub". Putting each stub in the file the work split already
  assigns (`pricing/validate.ts`, `merger/convert.ts`, `dispatch/capacity.ts`, ...) keeps the
  signatures in `engine.ts`'s imports frozen while owners edit only their own files, so three
  parallel branches do not conflict on `engine.ts`. Same contract, fewer merge conflicts.
- **TypeScript pinned to `~6.0.3`, though 7.0 is the npm `latest`.** The plan names 6.0, and
  `typescript-eslint` 8.74 supports only `<6.1.0`. Following the plan keeps lint working.
- **Dates use pure integer arithmetic (days-from-civil), not `Date`.** The plan bans `Date.now` and
  `new Date()`; `Date.UTC` would be allowed but invites the banned forms nearby. The integer
  algorithm needs no `Date` at all, so the lint rule can stay strict with no exceptions.
- **`normalise()` keeps the prefix when dropping it would leave an empty name** (e.g. a bare
  `"Q."`). The brief does not cover this; keeping the text is the least surprising result and
  cannot make two different names collide.
- **Merger date: the loader throws if `mapping.csv` is empty or rows disagree on `effective_from`.**
  The brief promises one date on every row; failing loudly at load beats silently picking one.
- **`run.sh` rebuilds `dist/` when any `src/` file is newer than `dist/main.js`** (and runs `npm ci`
  if `node_modules` is missing). The plan says `run.sh` runs the compiled JS; a stale `dist/` would
  give wrong answers silently, so the check is the safer default. A warm run pays no compile cost.
- **`main.ts` is a minimal working stream (readline in, one write per line out).** It is C's file;
  it is here only so `run.sh` runs end to end. C owns its buffering and the 1M-order tuning.
- **The foundation went in as one commit (`b033f02`), not as `test:` then `feat:` pairs.** It was
  committed in one step when asked. The TDD order for the bonus starts with the slices: from there on,
  every behaviour gets a failing `test:` commit before its `feat:` commit.
- **The ignore rule for the unzipped 1M-order file moved to the repo-root `.gitignore`.** After the
  move, `load/orders-1m.jsonl` in `whatever/.gitignore` pointed at nothing, and git ignore patterns
  cannot reach a parent folder with `../`. The challenge base has no `.gitignore` of its own and
  stays untouched, so the root rule `/coding-challenge-4/load/orders-1m.jsonl` is the one place
  that still keeps the file out of commits.
- **Not built here (outside the seven foundation items):** `CLAUDE.md`, `docs/ai-log.md`, the AI-log
  hooks in `.claude/settings.json`, and `npm run examples` (C's worked-examples runner).
