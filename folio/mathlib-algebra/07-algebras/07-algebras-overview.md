An algebra over a commutative ring $R$ is a ring $A$ that is also an $R$-module, with the two structures compatible. Polynomials over $R$, matrices over $R$ and $\mathbb{C}$ over $\mathbb{R}$ are examples. Mathlib encodes the structure by a ring map $R \to A$ whose image commutes with everything.

**Key results.** [Scalars are central](#thm:algebra-commutes).

An algebra over a commutative ring $R$ is a ring together with a compatible structure of $R$-module. Free algebras and monoid algebras give the universal constructions.

This chapter is part of *Linear algebra over a ring (Bourbaki, Algèbre II–III)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. III, §1–§2.

Its principal modules describe themselves as follows.

- **Isomorphisms of `R`-algebras** (`Mathlib.Algebra.Algebra.Equiv`): This file defines bundled isomorphisms of `R`-algebras.
- **Non-unital Subalgebras over Commutative Semirings** (`Mathlib.Algebra.Algebra.NonUnitalSubalgebra`): In this file we define `NonUnitalSubalgebra`s and the usual operations on them (`map`, `comap`).
- **Subalgebras over Commutative Semiring** (`Mathlib.Algebra.Algebra.Subalgebra.Basic`): In this file we define `Subalgebra`s and the usual operations on them (`map`, `comap`).
- **Skew Monoid Algebras** (`Mathlib.Algebra.SkewMonoidAlgebra.Basic`).

The chapter gathers 70 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
