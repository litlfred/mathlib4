Continuous maps between spaces form a space under the compact-open topology. Stone–Weierstrass describes dense subalgebras.

This chapter is part of *Function spaces (Bourbaki, TG X)*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. X.

Its principal modules describe themselves as follows.

- **Algebraic structures over continuous functions** (`Mathlib.Topology.ContinuousMap.Algebra`): In this file we define instances of algebraic structures over the type `ContinuousMap α β` (denoted `C(α, β)`) of **bundled** continuous maps from `α` to `β`.
- **Bounded continuous functions** (`Mathlib.Topology.ContinuousMap.Bounded.Basic`): The type of bounded continuous functions taking values in a metric space, with the uniform distance.
- **Inheritance of normed algebraic structures by bounded continuous functions** (`Mathlib.Topology.ContinuousMap.Bounded.Normed`): For various types of normed algebraic structures `β`, we show in this file that the space of bounded continuous functions from `α` to `β` inherits the same normed structure, by using pointwise operations and checking that they are compatible with the uniform distance.
- **Compactly supported continuous functions** (`Mathlib.Topology.ContinuousMap.CompactlySupported`): In this file, we define the type `C_c(α, β)` of compactly supported continuous functions and the class `CompactlySupportedContinuousMapClass`, and prove basic properties.

The chapter gathers 42 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.
