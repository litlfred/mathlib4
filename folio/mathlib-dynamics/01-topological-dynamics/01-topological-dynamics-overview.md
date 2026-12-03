This chapter is part of *Dynamics*. Its order of subjects follows P. Walters, *An Introduction to Ergodic Theory* (Springer 1982), table of contents, chap. 5–7.

Its principal modules describe themselves as follows.

- **Translation number of a monotone real map that commutes with `x ↦ x + 1`** (`Mathlib.Dynamics.Circle.RotationNumber.TranslationNumber`): Let `f : ℝ → ℝ` be a monotone map such that `f (x + 1) = f x + 1` for all `x`.
- **Periodic points** (`Mathlib.Dynamics.PeriodicPts.Defs`): A point `x : α` is a periodic point of `f : α → α` of period `n` if `f^[n] x = x`.
- **Symbolic dynamics on cancellative monoids** (`Mathlib.Dynamics.SymbolicDynamics.Basic`): This file develops a minimal API for symbolic dynamics over a **left-cancellative monoid** `G`—formally, a structure carrying `[Monoid G]` and `[IsLeftCancelMul G]` (which becomes `[AddMonoid G]` and `[IsLeftCancelAdd G]` in the additive form).
- **Topological entropy via covers** (`Mathlib.Dynamics.TopologicalEntropy.CoverEntropy`): We implement Bowen-Dinaburg's definitions of the topological entropy, via covers.

The chapter gathers 19 modules of `Mathlib.Dynamics`, listed with links to their Lean documentation at the end of the chapter.
