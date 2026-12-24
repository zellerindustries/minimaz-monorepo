# Roadmap

Open work only, in suggested order. `status.md` says what works today. Each item gets its own spec or plan under `.claude/superpowers/` when it starts; when it ships, document it in `status.md` or `docs/` and delete it here.

## 1. `validate` accepts directories and `.jsx`

Gap against `minimaz-cli`, which #27 will touch too.

- [ ] `validate --path=<dir>` validates every supported file in the tree and reports all failures, not only the first.
- [ ] `.jsx` files are validated with JSX enabled.
- [ ] Decide before coding: unsupported extensions inside a directory are skipped or are errors, and `node_modules` and `output.dir` are excluded or not.

Code: `packages/cli/src/commands/validate/`, `packages/validate/src/`.

## 2. JS/TS bundling can emit imports that 404

With `output.js.bundling: true`, a rewritten import breaks at runtime when its target is matched by `input.exclude`, is outside `input.dir`, or sits in a folder remapped by `input.mapping`.

- [ ] Decide: fail the build, or emit the target and resolve the mapping.
- [ ] Cover the three cases with tests.

Code: `packages/bundler/src/`, `packages/cli/src/commands/build/`. A target on another Windows drive stays unsupported.

## 3. Blocks: reuse repeated HTML ([#27](https://github.com/zellerindustries/minimaz-monorepo/issues/27))

Needs a design before a plan. The requirements are in the issue.

- [ ] Decide where blocks live: fixed folder or config key.
- [ ] Decide the syntax: `<mz-block name="x">` or one tag per block.
- [ ] Decide whether a block can carry its own CSS and script.
- [ ] Write the spec, then the plan.

## Cleanups

No order; each needs a decision first.

- [ ] One config scaffolder for `init` and `docs init`, which today leave the other section unwritten.
- [ ] `docs` uses `@minimaz/core` instead of raw `node:fs`.
- [ ] Split the single CI job into parallel jobs.
- [ ] Share the duplicated input type check, CSS tokenizing and JSON-parse wrapping, or keep them to stay dependency-light.

## Undecided ideas

Keep or drop.

- [ ] One dedicated test package instead of per-package `__tests__/`. Designed once, never built.
- [ ] `@minimaz/cache`. The `minimaz-cli` original is an unused `Map` with a `TODO`, so dropping it loses nothing.
