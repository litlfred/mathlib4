The permutations of a set form its symmetric group. Each permutation of a finite set factors into disjoint cycles, and the sign is a homomorphism to $\{\pm 1\}$ whose kernel is the alternating group.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §5, no. 7.

Its principal modules describe themselves as follows.

- **Centralizer of a permutation and cardinality of conjugacy classes in the symmetric groups** (`Mathlib.GroupTheory.Perm.Centralizer`): Let `α : Type` with `Fintype α` (and `DecidableEq α`).
- **Cycles of a permutation** (`Mathlib.GroupTheory.Perm.Cycle.Basic`): This file starts the theory of cycles in permutations.
- **Cycle factors of a permutation** (`Mathlib.GroupTheory.Perm.Cycle.Factors`): Let `β` be a `Fintype` and `f : Equiv.Perm β`.
- **Cycle Types** (`Mathlib.GroupTheory.Perm.Cycle.Type`): In this file we define the cycle type of a permutation.

The chapter gathers 20 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.
