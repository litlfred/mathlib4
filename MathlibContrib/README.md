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

The files come from qou, which is licensed CC BY 4.0. Contributing one to
Mathlib needs its author to release it under Apache 2.0.
