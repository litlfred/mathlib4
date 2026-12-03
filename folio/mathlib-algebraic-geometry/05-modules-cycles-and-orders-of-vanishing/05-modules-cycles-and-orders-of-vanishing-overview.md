This chapter is part of *Schemes*. Its order of subjects follows R. Vakil, *The Rising Sea: Foundations of Algebraic Geometry* (author's free edition), chap. 13–14.

Its principal modules describe themselves as follows.

- **Algebraic Cycles** (`Mathlib.AlgebraicGeometry.AlgebraicCycle.Basic`): In this file we define algebraic cycles on a scheme `X` with coefficients in a type `R` and provide some basic API for working with them.
- **The category of sheaves of modules over a scheme** (`Mathlib.AlgebraicGeometry.Modules.Sheaf`): In this file, we define the abelian category of sheaves of modules `X.Modules` over a scheme `X`, and study its basic functoriality.
- **Construction of M^~** (`Mathlib.AlgebraicGeometry.Modules.Tilde`): Given any commutative ring `R` and `R`-module `M`, we construct the sheaf `M^~` of `𝒪_SpecR`-modules such that `M^~(U)` is the set of dependent functions that are locally fractions.
- **Order of vanishing in a scheme** (`Mathlib.AlgebraicGeometry.OrderOfVanishing.Basic`): In this file we define the order of vanishing of an element of the function field of a locally Noetherian integral scheme at a point of codimension `1`, and develop its basic API.

The chapter gathers 6 modules of `Mathlib.AlgebraicGeometry`, listed with links to their Lean documentation at the end of the chapter.
