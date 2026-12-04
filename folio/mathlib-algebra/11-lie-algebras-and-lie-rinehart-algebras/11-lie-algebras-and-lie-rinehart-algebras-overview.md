Lie :refterm[algebras]{#algebra} arose with Sophus Lie in the 1870s as the infinitesimal form of [continuous](../mathlib-topology/index.html#term-continuous) :refterm[groups]{#group} of symmetries. The bracket $[x, y]$ measures how far two infinitesimal motions fail to commute, and the Jacobi identity below is the trace, at first order, of associativity in the group.

**Key results.** [The Jacobi identity](#thm:jacobi).

A Lie algebra is a :refterm[module]{#module} with an alternating bracket satisfying the Jacobi identity; the commutator $[x,y]=xy-yx$ in an associative algebra is the first example. The chapter covers [ideals](../mathlib-ring-theory/index.html#term-ideal), solvability, nilpotency, the Killing form and root decompositions.

This chapter is part of *Lie algebras (Bourbaki, Groupes et algèbres de Lie I)*. Its order of subjects follows *Groupes et algèbres de Lie* \cite[chap. I]{bourbaki-lie,bourbaki-lie-en}.

It follows 4 threads in turn: [lie algebras, ideals and modules](#sec:11-lie-algebras-and-lie-rinehart-algebras-basic), [solvable, nilpotent and semisimple lie algebras](#sec:11-lie-algebras-and-lie-rinehart-algebras-struct), [cartan subalgebras, weights and root systems](#sec:11-lie-algebras-and-lie-rinehart-algebras-weights) and [lie–rinehart algebras](#sec:11-lie-algebras-and-lie-rinehart-algebras-rinehart). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 64 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
