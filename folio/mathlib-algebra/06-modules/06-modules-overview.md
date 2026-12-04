A :refterm[module]{#module} is a vector space whose scalars come from a :refterm[ring]{#ring} instead of a :refterm[field]{#field}. The same axioms cover vector spaces (scalars in a field), abelian :refterm[groups]{#group} (scalars in $\mathbb{Z}$) and [representations](../mathlib-representation-theory/index.html#term-representation) of a group $G$ (scalars in the group ring). Linear algebra over fields is developed in the [Linear Algebra volume](../mathlib-linear-algebra/index.html); here the module axioms themselves are set up.

**Key results.** [Distributivity of scalar multiplication](#lem:smul-add).

A module over a ring is a :refterm[commutative group]{#commutative-group} on which the ring acts by scalars. Vector spaces are the modules over a field. The chapter covers direct sums, exact sequences and the five lemma.

This chapter is part of *Linear algebra over a ring (Bourbaki, Algèbre II–III)*. Its order of subjects follows *Algèbre* \cite[chap. II, §1–§2]{bourbaki-alg,bourbaki-algebra-en}.

It follows 7 threads in turn: [modules](#sec:06-modules-module), [submodules and their lattice](#sec:06-modules-submodule), [linear maps and equivalences](#sec:06-modules-linmap), [exact sequences, the five lemma and colimits of modules](#sec:06-modules-exact), [direct sums](#sec:06-modules-directsum), [torsion, presentations and localized modules](#sec:06-modules-struct) and [lattices in real vector spaces](#sec:06-modules-zlattice). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 112 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
