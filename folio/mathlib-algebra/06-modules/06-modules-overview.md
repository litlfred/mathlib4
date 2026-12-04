A module is a vector space whose scalars come from a ring instead of a field. The same axioms cover vector spaces (scalars in a field), abelian groups (scalars in $\mathbb{Z}$) and representations of a group $G$ (scalars in the group ring). Linear algebra over fields is developed in the Linear Algebra volume; here the module axioms themselves are set up.

**Key results.** [Distributivity of scalar multiplication](#lem:smul-add).

A module over a ring is a commutative group on which the ring acts by scalars. Vector spaces are the modules over a field. The chapter covers direct sums, exact sequences and the five lemma.

This chapter is part of *Linear algebra over a ring (Bourbaki, Algèbre II–III)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §1–§2.

It follows 7 threads in turn: [modules](#sec:06-modules-module), [submodules and their lattice](#sec:06-modules-submodule), [linear maps and equivalences](#sec:06-modules-linmap), [exact sequences, the five lemma and colimits of modules](#sec:06-modules-exact), [direct sums](#sec:06-modules-directsum), [torsion, presentations and localized modules](#sec:06-modules-struct) and [lattices in real vector spaces](#sec:06-modules-zlattice). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 112 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
