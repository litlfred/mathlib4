A Coxeter group is presented by involutive generators with relations $(s_is_j)^{m_{ij}}=1$. Symmetric groups and Weyl groups are examples; length and reduced words are the main tools.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows Bourbaki, *Groupes et algèbres de Lie*, chap. I–IX (Hermann 1971–75; Masson 1982; Springer 2006–07), chap. IV.

Its principal modules describe themselves as follows.

- **Coxeter groups and Coxeter systems** (`Mathlib.GroupTheory.Coxeter.Basic`): This file defines Coxeter groups and Coxeter systems.
- **Reflections, inversions, and inversion sequences** (`Mathlib.GroupTheory.Coxeter.Inversion`): Throughout this file, `B` is a type and `M : CoxeterMatrix B` is a Coxeter matrix.
- **The length function, reduced words, and descents** (`Mathlib.GroupTheory.Coxeter.Length`): Throughout this file, `B` is a type and `M : CoxeterMatrix B` is a Coxeter matrix.
- **Coxeter matrices** (`Mathlib.GroupTheory.Coxeter.Matrix`): Let us say that a matrix (possibly an infinite matrix) is a *Coxeter matrix* (`CoxeterMatrix`) if its entries are natural numbers, it is symmetric, its diagonal entries are equal to 1, and its off-diagonal entries are not equal to 1.

The chapter gathers 4 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.
