This chapter is part of *Geometry*. Its order of subjects follows Bourbaki, *Espaces vectoriels topologiques*, chap. I–V (Masson 1981; Springer 2007), chap. II.

Its principal modules describe themselves as follows.

- **Convex cones** (`Mathlib.Geometry.Convex.Cone.Basic`): In an `R`-module `M`, we define a convex cone as a set `s` such that `a • x + b • y ∈ s` whenever `x, y ∈ s` and `a, b > 0`.
- **Faces of pointed cones** (`Mathlib.Geometry.Convex.Cone.Face.Basic`): This file defines what it means for a pointed cone to be a face of another pointed cone and establishes basic properties of this relation.
- **Pointed cones** (`Mathlib.Geometry.Convex.Cone.Pointed`): A *pointed cone* is defined to be a submodule of a module where the scalars are restricted to be nonnegative.
- **Convex spaces** (`Mathlib.Geometry.Convex.ConvexSpace.Defs`): This file defines convex spaces as an algebraic structure supporting finite convex combinations.

The chapter gathers 26 modules of `Mathlib.Geometry`, listed with links to their Lean documentation at the end of the chapter.
