This chapter is part of *Schemes*. Its order of subjects follows R. Vakil, *The Rising Sea: Foundations of Algebraic Geometry* (author's free edition), chap. 4.

Its principal modules describe themselves as follows.

- **Affine schemes** (`Mathlib.AlgebraicGeometry.AffineScheme`): We define the category of `AffineScheme`s as the essential image of `Spec`.
- **Adjunction between `Γ` and `Spec`** (`Mathlib.AlgebraicGeometry.GammaSpecAdjunction`): We define the adjunction `ΓSpec.adjunction : Γ ⊣ Spec` by defining the unit (`toΓSpec`, in multiple steps in this file) and counit (done in `Spec.lean`) and checking that they satisfy the left and right triangle identities.
- **Proj as a scheme** (`Mathlib.AlgebraicGeometry.ProjectiveSpectrum.Scheme`): This file is to prove that `Proj` is a scheme.
- **The structure sheaf on `PrimeSpectrum R`.** (`Mathlib.AlgebraicGeometry.StructureSheaf`): We define the structure sheaf on `TopCat.of (PrimeSpectrum R)`, for an `R`-module `M` and prove basic properties about it.

The chapter gathers 13 modules of `Mathlib.AlgebraicGeometry`, listed with links to their Lean documentation at the end of the chapter.
