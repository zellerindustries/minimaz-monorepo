---
'@minimaz/cli': minor
'@minimaz/sitekit': patch
---

`docs init` now adds the `docs` section to an existing `minimaz.config.json` that lacks it, instead of leaving the file untouched. An existing config that isn't a JSON object is reported as an error.
