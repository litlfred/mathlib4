A graded algebra is a direct sum of pieces indexed by a monoid, with multiplication adding degrees. A filtration is the corresponding increasing family of subspaces.

This chapter is part of *Algebras over a ring*. Its order of subjects follows Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. III, §1–§2.

Its principal modules describe themselves as follows.

- **Completion of a module with respect to an ideal.** (`Mathlib.RingTheory.AdicCompletion.Basic`): In this file we define the notions of Hausdorff, precomplete, and complete for an `R`-module `M` with respect to an ideal `I`: - `IsHausdorff I M`: this says that the intersection of `I^n M` is `0`.
- **Sub-divided power-ideals** (`Mathlib.RingTheory.DividedPowers.SubDPIdeal`): Let `A` be a commutative (semi)ring and let `I` be an ideal of `A` with a divided power structure `hI`.
- **Homogeneous ideals of a graded algebra** (`Mathlib.RingTheory.GradedAlgebra.Homogeneous.Ideal`): This file defines homogeneous ideals of `GradedRing 𝒜` where `𝒜 : ι → Submodule R A` and operations on them.
- **Homogeneous Localization** (`Mathlib.RingTheory.GradedAlgebra.HomogeneousLocalization`): - `ι` is a commutative monoid; - `A` is a commutative ring; - `σ` is a class of additive subgroups of `A`; - `𝒜 : ι → σ` is the grading of `A`; - `x : Submonoid A` is a submonoid This file constructs the subring of `Aₓ` where the numerator and denominator have the same grading, i.e.

The chapter gathers 32 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.
