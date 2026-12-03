This chapter is part of *Schemes*. Its order of subjects follows R. Vakil, *The Rising Sea: Foundations of Algebraic Geometry* (author's free edition), chap. 5.

Its principal modules describe themselves as follows.

- **Ideal sheaves on schemes** (`Mathlib.AlgebraicGeometry.IdealSheaf.Basic`): We define ideal sheaves of schemes and provide various constructors for it.
- **Subscheme associated to an ideal sheaf** (`Mathlib.AlgebraicGeometry.IdealSheaf.Subscheme`): We construct the subscheme associated to an ideal sheaf.
- **Relative Normalization** (`Mathlib.AlgebraicGeometry.Normalization`): Given a qcqs morphism `f : X ⟶ Y`, we define the relative normalization `f.normalization`, along with the maps that `f` factor into: - `f.toNormalization : X ⟶ f.normalization`: a dominant morphism - `f.fromNormalization : f.normalization ⟶ Y`: an integral morphism It satisfies the universal propert
- **Basic properties of schemes** (`Mathlib.AlgebraicGeometry.Properties`): We provide some basic properties of schemes * `AlgebraicGeometry.IsIntegral`: A scheme is integral if it is nontrivial and all nontrivial   components of the structure sheaf are integral domains.

The chapter gathers 16 modules of `Mathlib.AlgebraicGeometry`, listed with links to their Lean documentation at the end of the chapter.
