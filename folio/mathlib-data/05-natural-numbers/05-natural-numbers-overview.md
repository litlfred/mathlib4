This chapter is part of *Numbers*. Its order of subjects follows Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §3–§5.

Its principal modules describe themselves as follows.

- **Congruences modulo a natural number** (`Mathlib.Data.Nat.ModEq`): This file defines the equivalence relation `a ≡ b [MOD n]` on the natural numbers, and proves basic properties about it such as the Chinese Remainder Theorem `modEq_and_modEq_iff_modEq_mul`.
- **Binary representation of integers using inductive types** (`Mathlib.Data.Num.Basic`): Note: Unlike in Coq, where this representation is preferred because of the reliance on kernel reduction, in Lean this representation is discouraged in favor of the "Peano" natural numbers `Nat`, and the purpose of this collection of theorems is to show the equivalence of the different approaches.
- **Properties of the binary representation of integers** (`Mathlib.Data.Num.Lemmas`).
- **Properties of the `ZNum` representation of integers** (`Mathlib.Data.Num.ZNum`): This file was split from `Mathlib/Data/Num/Lemmas.lean` to keep the former under 1500 lines.

The chapter gathers 111 modules of `Mathlib.Data`, listed with links to their Lean documentation at the end of the chapter.
