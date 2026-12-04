A grading on a ring decomposes it as a direct sum $A = \bigoplus_n A_n$ compatible with multiplication, as polynomials decompose by degree, and a filtration is a decreasing sequence of ideals or submodules, such as the powers $I^n$ of an ideal. Gradings are the algebra of projective geometry, where homogeneous ideals of a graded ring define subvarieties of projective space, and filtrations are the algebra of approximation: the $I$-adic topology declares $I^n$ to be small, and its completion $\widehat{R} = \varprojlim R/I^n$ is the ring of formal expansions around the locus of $I$, as $\mathbb{Z}_p$ is the completion of $\mathbb{Z}$ at $(p)$. The key theorems make the $I$-adic topology well behaved on finitely generated modules over a Noetherian ring: the Artin–Rees lemma says that it restricts to the $I$-adic topology on submodules, and Krull's intersection theorem says that it is separated over a local ring. Complete local rings are Henselian, which means that simple roots lift from the residue field. The chapter also treats graded algebras and homogeneous ideals, homogeneous localisation, Rees algebras and divided powers.

**Key results.** [The Artin–Rees lemma](#thm:artin-rees); [Krull’s intersection theorem](#thm:krull-intersection); [Complete local rings are Henselian](#thm:complete-henselian).

A graded algebra is a direct sum of pieces indexed by a monoid, with multiplication adding degrees. A filtration is the corresponding increasing family of subspaces.

This chapter is part of *Algebras over a ring*. Its order of subjects follows Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. III, §1–§2.

It follows 2 threads in turn: [graded and filtered algebras](#sec:06-graded-and-filtered-algebras-graded) and [adic topology and completion](#sec:06-graded-and-filtered-algebras-adic). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 32 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.
