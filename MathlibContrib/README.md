# MathlibContrib

General Lean results from [litlfred/qou](https://github.com/litlfred/qou) that
extend Mathlib. Files sit at `MathlibContrib/<Mathlib area>/<File>.lean`.

This is a separate Lake package. It does not change Mathlib's own tree, and it
builds against the Mathlib revision in `lakefile.toml`, not against the Mathlib
in this checkout. Mathlib's build cache is keyed on the root `lakefile.lean`,
`lean-toolchain` and `lake-manifest.json`, so none of those are touched.

To use it:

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
