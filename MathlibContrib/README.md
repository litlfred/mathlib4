# MathlibContrib

General Lean results from [litlfred/qou](https://github.com/litlfred/qou) that
extend Mathlib. Files sit at `MathlibContrib/<Mathlib area>/<File>.lean`.

This is a separate Lake package. It does not change Mathlib's own tree, and it
builds against the Mathlib revision in `lakefile.toml`, not against the Mathlib
in this checkout. Mathlib's build cache is keyed on the root `lakefile.lean`,
`lean-toolchain` and `lake-manifest.json`, so none of those are touched.

## Build & Verify From Scratch

For complete cached (`~5–15 min`), cold zero-trust from-source (`~60–90 min`), and kernel axiom-audit instructions with no AI tooling required, see **[`../docs/HOW-TO-BUILD.md`](../docs/HOW-TO-BUILD.md)** (web view: [`litlfred.github.io/mathlib4/how-to-build/`](https://litlfred.github.io/mathlib4/how-to-build/); companion `qou` build & verification guide: [`litlfred.github.io/qou/how-to-build/`](https://litlfred.github.io/qou/how-to-build/) · [`litlfred/qou/docs/HOW-TO-BUILD.md`](https://github.com/litlfred/qou/blob/main/docs/HOW-TO-BUILD.md)).

Quick verification with upstream Mathlib's precompiled `.olean` cache:

```bash
cd MathlibContrib
lake exe cache get
lake build
```

To use it as a Lake dependency:

```toml
[[require]]
name = "mathlibContrib"
git = "https://github.com/litlfred/mathlib4"
rev = "<commit>"
subDir = "MathlibContrib"
```

## Licence

The files in this package are released under the Apache License 2.0, the same
licence as Mathlib ([LICENSE](../LICENSE)). This includes files with no licence
header. Their owner, Carl Leitner (litlfred), chose this on 2026-12-29. The
copies in qou keep the licence stated there.

`Algebra/Arithmetic/CartwrightPolynomials.lean` is adapted from Mathlib
(copyright 2022 Bhavik Mehta, Apache 2.0) and keeps that notice.
