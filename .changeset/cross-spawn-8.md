---
'@minimaz/cli': patch
---

Upgrade `cross-spawn` to 8.0.0, which fixes the Windows command and argument injection advisories that affected 7.0.0–7.1.0 (GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh, GHSA-w3gc-668g-rf8f). The package ships its own types, so `@types/cross-spawn` is no longer needed.
