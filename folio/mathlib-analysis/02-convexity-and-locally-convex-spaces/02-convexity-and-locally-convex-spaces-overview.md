Convexity links geometry with inequalities. Jensen's inequality (1906) turns convexity of a function into inequalities between averages, and the geometric form of Hahn–Banach says disjoint convex sets can be separated by a hyperplane, the basis of duality in optimisation.

**Key results.** [Jensen's inequality](#thm:jensen); [Separation of convex sets](#thm:separation).

Convex sets and convex functions are defined in vector spaces over ordered fields. Locally convex spaces have a topology given by seminorms, and Hahn–Banach extends linear forms.

This chapter is part of *Normed spaces (Bourbaki, EVT I–V; TS I)*. Its order of subjects follows Bourbaki, *Espaces vectoriels topologiques*, chap. I–V (Masson 1981; Springer 2007), chap. II.

Its principal modules describe themselves as follows.

- **Betweenness in affine spaces** (`Mathlib.Analysis.Convex.Between`): This file defines notions of a point in an affine space being between two given points.
- **Convex and concave functions** (`Mathlib.Analysis.Convex.Function`): This file defines convex and concave functions in vector spaces and proves the finite Jensen inequality.
- **Sides of affine subspaces** (`Mathlib.Analysis.Convex.Side`): This file defines notions of two points being on the same or opposite sides of an affine subspace.
- **Topology induced by a family of seminorms** (`Mathlib.Analysis.LocallyConvex.WithSeminorms`): * `SeminormFamily.basisSets`: The set of open seminorm balls for a family of seminorms.

The chapter gathers 86 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.
