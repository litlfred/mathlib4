Lie algebras arose with Sophus Lie in the 1870s as the infinitesimal form of continuous groups of symmetries. The bracket $[x, y]$ measures how far two infinitesimal motions fail to commute, and the Jacobi identity below is the trace, at first order, of associativity in the group.

**Key results.** [The Jacobi identity](#thm:jacobi).

A Lie algebra is a module with an alternating bracket satisfying the Jacobi identity; the commutator $[x,y]=xy-yx$ in an associative algebra is the first example. The chapter covers ideals, solvability, nilpotency, the Killing form and root decompositions.

This chapter is part of *Lie algebras (Bourbaki, Groupes et algèbres de Lie I)*. Its order of subjects follows Bourbaki, *Groupes et algèbres de Lie*, chap. I–IX (Hermann 1971–75; Masson 1982; Springer 2006–07), chap. I.

Its principal modules describe themselves as follows.

- **Lie algebras** (`Mathlib.Algebra.Lie.Basic`): This file defines Lie rings and Lie algebras over a commutative ring together with their modules, morphisms and equivalences, as well as various lemmas to make these definitions usable.
- **Nilpotent Lie algebras** (`Mathlib.Algebra.Lie.Nilpotent`): Like groups, Lie algebras admit a natural concept of nilpotency.
- **Lie subalgebras** (`Mathlib.Algebra.Lie.Subalgebra`): This file defines Lie subalgebras of a Lie algebra and provides basic related definitions and results.
- **Lie submodules of a Lie algebra** (`Mathlib.Algebra.Lie.Submodule`): In this file we define Lie submodules, we construct the lattice structure on Lie submodules and we use it to define various important operations, notably the Lie span of a subset of a Lie module.

The chapter gathers 64 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
