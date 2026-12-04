Homological algebra grew from the homology of topological spaces (Poincaré, Noether) into a general method for measuring the failure of exactness. Its basic tool is the long exact sequence: a short exact sequence of complexes produces a long exact sequence in homology, linked by connecting maps built with the snake lemma.

**Key results.** [The snake lemma](#thm:snake); [Exactness in homology](#thm:homology-exact).

A chain complex is a sequence of maps whose consecutive composites vanish; its homology measures the failure of exactness. Derived functors measure how far a functor is from being exact.

This chapter is part of *Homological algebra (Bourbaki, Algèbre X)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. X.

Its principal modules describe themselves as follows.

- **Exact short complexes** (`Mathlib.Algebra.Homology.ShortComplex.Exact`): When `S : ShortComplex C`, this file defines a structure `S.Exact` which expresses the exactness of `S`, i.e.
- **Homology of short complexes** (`Mathlib.Algebra.Homology.ShortComplex.Homology`): In this file, we shall define the homology of short complexes `S`, i.e.
- **Left Homology of short complexes** (`Mathlib.Algebra.Homology.ShortComplex.LeftHomology`): Given a short complex `S : ShortComplex C`, which consists of two composable maps `f : X₁ ⟶ X₂` and `g : X₂ ⟶ X₃` such that `f ≫ g = 0`, we shall define here the "left homology" `S.leftHomology` of `S`.
- **Right Homology of short complexes** (`Mathlib.Algebra.Homology.ShortComplex.RightHomology`): In this file, we define the dual notions to those defined in `Algebra.Homology.ShortComplex.LeftHomology`.

The chapter gathers 160 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
