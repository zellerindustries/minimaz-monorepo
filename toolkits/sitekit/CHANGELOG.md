# @minimaz/sitekit

## 0.2.2

### Patch Changes

- Updated dependencies [[`a4cee9c`](https://github.com/zellerindustries/minimaz-monorepo/commit/a4cee9c9245cc547540f4deb9968a025b3cc0e93), [`28daf20`](https://github.com/zellerindustries/minimaz-monorepo/commit/28daf20666b7374c0c5b329746506c0b169905e9)]:
    - @minimaz/cli@0.6.0

## 0.2.1

### Patch Changes

- [`a5f3672`](https://github.com/zellerindustries/minimaz-monorepo/commit/a5f36728e2c2e40d8aaa66e86e931e499cb51973) Thanks [@zeller-dev](https://github.com/zeller-dev)! - The `~/.minimaz` bootstrap now runs only on global installs. Installing minimaz locally in a site no longer runs it.
- Updated dependencies [[`a5f3672`](https://github.com/zellerindustries/minimaz-monorepo/commit/a5f36728e2c2e40d8aaa66e86e931e499cb51973)]:
    - @minimaz/cli@0.5.1

## 0.2.0

### Minor Changes

- [`a4c1375`](https://github.com/zellerindustries/minimaz-monorepo/commit/a4c13756a64f85f5fa8d092f3a2ef35f76e72b1f) Thanks [@zeller-dev](https://github.com/zeller-dev)! - Breaking: `mz build` now refuses to replace an existing `output.dir` when run non-interactively, and asks `[y/N]` when run in a terminal; pass `--overwrite` to skip the question. A failed build still keeps the previous output. `mz serve` now defaults to port 4173 (was a random free port), warns when `serve.port` is not set in `minimaz.config.json`, and errors if the port is already in use. `@minimaz/config`'s `serve.port` default is now 4173 and `loadConfig` returns a new `serve.portDefaulted` flag.

### Patch Changes

- Updated dependencies [[`a4c1375`](https://github.com/zellerindustries/minimaz-monorepo/commit/a4c13756a64f85f5fa8d092f3a2ef35f76e72b1f)]:
    - @minimaz/cli@0.5.0

## 0.1.3

### Patch Changes

- Updated dependencies [[`2c5d45a`](https://github.com/zellerindustries/minimaz-monorepo/commit/2c5d45a31b84e85578891784595cd8aeaac9ad16), [`8e9cd82`](https://github.com/zellerindustries/minimaz-monorepo/commit/8e9cd8221578a9cbc5f13fd3a624a52ccac9be19)]:
    - @minimaz/cli@0.4.0

## 0.1.2

### Patch Changes

- Updated dependencies [`38ce4e2`, `38ce4e2`, `38ce4e2`, `38ce4e2`, `38ce4e2`, `38ce4e2`, `38ce4e2`, `38ce4e2`, `38ce4e2`, `38ce4e2`]:
    - @minimaz/cli@0.3.0

## 0.1.1

### Patch Changes

- Updated dependencies [`344f498`, `d353c02`, `dc7cc76`, `31be60a`, `7fc77c9`, `f38cf2d`]:
    - @minimaz/cli@0.2.0
