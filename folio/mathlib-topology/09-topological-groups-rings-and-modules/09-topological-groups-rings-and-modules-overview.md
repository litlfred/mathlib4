A topological group is a group in which the operations are continuous. Topological rings, fields and modules are defined the same way.

This chapter is part of *Topological algebra (Bourbaki, TG III)*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. III.

Its principal modules describe themselves as follows.

- **Continuous linear maps** (`Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Basic`): In this file we define the type of continuous (semi)linear maps between topological modules that are continuous, and endow it with its algebraic structure.
- **Continuous linear equivalences** (`Mathlib.Topology.Algebra.Module.Equiv.Basic`): Continuous semilinear / linear / star-linear equivalences between topological modules are denoted by `M ≃SL[σ] M₂`, `M ≃L[R] M₂` and `M ≃L⋆[R] M₂`.
- **Theory of topological monoids** (`Mathlib.Topology.Algebra.Monoid`): In this file we define mixin classes `ContinuousMul` and `ContinuousAdd`.
- **Topology on extended non-negative reals** (`Mathlib.Topology.Instances.ENNReal.Lemmas`).

The chapter gathers 217 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.
