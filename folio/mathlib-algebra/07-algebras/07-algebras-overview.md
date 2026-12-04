An algebra over a commutative ring $R$ is a ring $A$ that is also an $R$-module, with the two structures compatible. Polynomials over $R$, matrices over $R$ and $\mathbb{C}$ over $\mathbb{R}$ are examples. Mathlib encodes the structure by a ring map $R \to A$ whose image commutes with everything.

**Key results.** [Scalars are central](#thm:algebra-commutes).

An algebra over a commutative ring $R$ is a ring together with a compatible structure of $R$-module. Free algebras and monoid algebras give the universal constructions.

This chapter is part of *Linear algebra over a ring (Bourbaki, Algèbre II–III)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. III, §1–§2.

It follows 6 threads in turn: [algebras over a commutative ring](#sec:07-algebras-algebra), [subalgebras](#sec:07-algebras-subalg), [monoid algebras and free algebras](#sec:07-algebras-monoidalg), [spectrum and resolvent](#sec:07-algebras-spectrum), [azumaya algebras and the brauer group](#sec:07-algebras-brauer) and [vertex algebras](#sec:07-algebras-vertex). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 70 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
