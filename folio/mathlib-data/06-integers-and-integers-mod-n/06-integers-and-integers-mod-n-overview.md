This chapter is part of *Numbers*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §2 and §9.

Its principal modules describe themselves as follows.

- **Bitwise operations on integers** (`Mathlib.Data.Int.Bitwise`): Possibly only of archaeological significance.
- **Cast of integers (additional theorems)** (`Mathlib.Data.Int.Cast.Lemmas`): This file proves additional properties about the *canonical* homomorphism from the integers into an additive group with a one (`Int.cast`), particularly results involving algebraic homomorphisms or the order structure on `ℤ` which were not available in the import dependencies of `Data.Int.Cast.Basic
- **Congruences modulo an integer** (`Mathlib.Data.Int.ModEq`): This file defines the equivalence relation `a ≡ b [ZMOD n]` on the integers, similarly to how `Data.Nat.ModEq` defines them for the natural numbers.
- **Integers mod `n`** (`Mathlib.Data.ZMod.Basic`): Definition of the integers mod n, and the field structure on the integers mod p.

The chapter gathers 44 modules of `Mathlib.Data`, listed with links to their Lean documentation at the end of the chapter.
