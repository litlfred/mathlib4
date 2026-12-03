The $p$-adic numbers are the completion of $\mathbb Q$ for the $p$-adic absolute value. Hensel's lemma lifts roots modulo $p$.

This chapter is part of *Number theory*. Its order of subjects follows J. S. Milne, *Algebraic Number Theory* (author's free notes), chap. 7.

Its principal modules describe themselves as follows.

- **p-adic integers** (`Mathlib.NumberTheory.Padics.PadicIntegers`): This file defines the `p`-adic integers `ℤ_[p]` as the subtype of `ℚ_[p]` with norm `≤ 1`.
- **p-adic numbers** (`Mathlib.NumberTheory.Padics.PadicNumbers`): This file defines the `p`-adic numbers (rationals) `ℚ_[p]` as the completion of `ℚ` with respect to the `p`-adic norm.
- **`p`-adic Valuation** (`Mathlib.NumberTheory.Padics.PadicVal.Basic`): This file defines the `p`-adic valuation on `ℕ`, `ℤ`, and `ℚ`.
- **Relating `ℤ_[p]` to `ZMod (p ^ n)`, aka `ℤ/p^nℤ`.** (`Mathlib.NumberTheory.Padics.RingHoms`): In this file we establish connections between the `p`-adic integers `ℤ_[p]` and the integers modulo powers of `p`, `ℤ/p^nℤ`, implemented as `ZMod (p^n)`.

The chapter gathers 19 modules of `Mathlib.NumberTheory`, listed with links to their Lean documentation at the end of the chapter.
