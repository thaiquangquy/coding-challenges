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
- **No commits made.** The plan wants `test:` then `feat:` commits for the TDD bonus, but committing
  was not asked for. The foundation's tests and code are ready to be committed in that order on request.
- **Not built here (outside the seven foundation items):** `CLAUDE.md`, `docs/ai-log.md`, the AI-log
  hooks in `.claude/settings.json`, and `npm run examples` (C's worked-examples runner).
