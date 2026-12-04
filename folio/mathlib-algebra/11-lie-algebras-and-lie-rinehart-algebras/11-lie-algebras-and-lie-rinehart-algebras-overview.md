Lie algebras arose with Sophus Lie in the 1870s as the infinitesimal form of continuous groups of symmetries. The bracket $[x, y]$ measures how far two infinitesimal motions fail to commute, and the Jacobi identity below is the trace, at first order, of associativity in the group.

**Key results.** [The Jacobi identity](#thm:jacobi).

A Lie algebra is a module with an alternating bracket satisfying the Jacobi identity; the commutator $[x,y]=xy-yx$ in an associative algebra is the first example. The chapter covers ideals, solvability, nilpotency, the Killing form and root decompositions.

This chapter is part of *Lie algebras (Bourbaki, Groupes et algèbres de Lie I)*. Its order of subjects follows Bourbaki, *Groupes et algèbres de Lie*, chap. I–IX (Hermann 1971–75; Masson 1982; Springer 2006–07), chap. I.

It follows 4 threads in turn: [lie algebras, ideals and modules](#sec:11-lie-algebras-and-lie-rinehart-algebras-basic), [solvable, nilpotent and semisimple lie algebras](#sec:11-lie-algebras-and-lie-rinehart-algebras-struct), [cartan subalgebras, weights and root systems](#sec:11-lie-algebras-and-lie-rinehart-algebras-weights) and [lie–rinehart algebras](#sec:11-lie-algebras-and-lie-rinehart-algebras-rinehart). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 64 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
