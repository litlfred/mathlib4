This chapter is part of *Cardinals and ordinals*. Its order of subjects follows Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §2 (well-ordered sets), exercises.

Its principal modules describe themselves as follows.

- **Ordinal arithmetic** (`Mathlib.SetTheory.Ordinal.Arithmetic`): Ordinals have an addition (corresponding to the disjoint union) that turns them into an additive monoid, and a multiplication (corresponding to the lexicographic order on the product) that turns them into a monoid.
- **Ordinals** (`Mathlib.SetTheory.Ordinal.Basic`): Ordinals are defined as equivalences of well-ordered sets under order isomorphism.
- **Ordinal notation** (`Mathlib.SetTheory.Ordinal.Notation`): Constructive ordinal arithmetic for ordinals below `ε₀`.
- **Veblen hierarchy** (`Mathlib.SetTheory.Ordinal.Veblen`): We define the two-arguments Veblen function, which satisfies `veblen 0 a = ω ^ a` and that for `o ≠ 0`, `veblen o` enumerates the common fixed points of `veblen o'` for `o' < o`.

The chapter gathers 16 modules of `Mathlib.SetTheory`, listed with links to their Lean documentation at the end of the chapter.
