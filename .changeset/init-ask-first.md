---
'@minimaz/cli': minor
---

`init` now asks all its questions (npm, git, git provider) before it creates anything, then runs the steps without further prompts. A target directory that already exists is rejected before any question is asked.
