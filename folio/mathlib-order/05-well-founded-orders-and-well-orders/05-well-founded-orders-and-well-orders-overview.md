A relation is well-founded when every nonempty subset has a minimal element, which is exactly what makes induction along it valid.

This chapter is part of *Ordered sets*. Its order of subjects follows Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §2.

Its principal modules describe themselves as follows.

- **Krull dimension of a preordered set and height of an element** (`Mathlib.Order.KrullDimension`).
- **Series of a relation** (`Mathlib.Order.RelSeries`): If `r` is a relation on `α` then a relation series of length `n` is a series `a_0, a_1, ..., a_n` such that `r a_i a_{i+1}` for all `i < n`
- **Successor and predecessor** (`Mathlib.Order.SuccPred.Basic`): This file defines successor and predecessor orders.
- **Well-founded sets** (`Mathlib.Order.WellFoundedSet`): This file introduces versions of `WellFounded` and `WellQuasiOrdered` for sets.

The chapter gathers 36 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.
