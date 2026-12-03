This chapter is part of *Algebraic topology*. Its order of subjects follows P. Goerss, J. Jardine, *Simplicial Homotopy Theory* (Birkhäuser 1999), table of contents, chap. I.

Its principal modules describe themselves as follows.

- **Basic properties of the simplex category** (`Mathlib.AlgebraicTopology.SimplexCategory.Basic`): In `Mathlib/AlgebraicTopology/SimplexCategory/Defs.lean`, we define the simplex category with objects `ℕ` and morphisms `n ⟶ m` the monotone maps from `Fin (n + 1)` to `Fin (m + 1)`.
- **Simplicial objects in a category.** (`Mathlib.AlgebraicTopology.SimplicialObject.Basic`): A simplicial object in a category `C` is a `C`-valued presheaf on `SimplexCategory`.
- **A pairing for the pushout-product of a horn inclusion and a boundary inclusion** (`Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.UnionProd`): Let `l : Fin (m + 2)` and `n : ℕ`.
- **The standard simplex** (`Mathlib.AlgebraicTopology.SimplicialSet.StdSimplex`): We define the standard simplices `Δ[n]` as simplicial sets.

The chapter gathers 111 modules of `Mathlib.AlgebraicTopology`, listed with links to their Lean documentation at the end of the chapter.
