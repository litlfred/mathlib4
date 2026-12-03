A module is flat when tensoring with it preserves injective maps. Flatness is the algebraic expression of a family varying continuously.

This chapter is part of *Commutative algebra (Bourbaki, Algèbre commutative)*. Its order of subjects follows Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. I.

Its principal modules describe themselves as follows.

- **Flat modules** (`Mathlib.RingTheory.Flat.Basic`): A module `M` over a commutative semiring `R` is *mono-flat* if for all monomorphisms of modules (i.e., injective linear maps) `N →ₗ[R] P`, the canonical map `N ⊗ M → P ⊗ M` is injective (cf.
- **Base change along flat modules preserves equalizers** (`Mathlib.RingTheory.Flat.Equalizer`): We show that base change along flat modules (resp.
- **The equational criterion for flatness** (`Mathlib.RingTheory.Flat.EquationalCriterion`): Let $M$ be a module over a commutative ring $R$.
- **Faithfully flat modules** (`Mathlib.RingTheory.Flat.FaithfullyFlat.Basic`): A module `M` over a commutative ring `R` is *faithfully flat* if it is flat and `IM ≠ M` whenever `I` is a maximal ideal of `R`.

The chapter gathers 15 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.
