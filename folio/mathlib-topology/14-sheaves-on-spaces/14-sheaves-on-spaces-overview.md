A sheaf assigns data to open sets compatibly with restriction and gluing. Continuous functions on a space form a sheaf.

This chapter is part of *Homotopy and bundles*. Its order of subjects follows The Stacks Project (stacks.math.columbia.edu, GFDL), Tag 006A (sheaves on spaces).

Its principal modules describe themselves as follows.

- **The sheaf condition in terms of an equalizer of products** (`Mathlib.Topology.Sheaves.SheafCondition.EqualizerProducts`): Here we set up the machinery for the "usual" definition of the sheaf condition, e.g.
- **Equivalent formulations of the sheaf condition** (`Mathlib.Topology.Sheaves.SheafCondition.PairwiseIntersections`): We give an equivalent formulation of the sheaf condition.
- **Skyscraper (pre)sheaves** (`Mathlib.Topology.Sheaves.Skyscraper`): A skyscraper (pre)sheaf `𝓕 : (Pre)Sheaf C X` is the (pre)sheaf with value `A` at point `p₀` that is supported only at open sets contain `p₀`, i.e.
- **Stalks** (`Mathlib.Topology.Sheaves.Stalks`): For a presheaf `F` on a topological space `X`, valued in some category `C`, the *stalk* of `F` at the point `x : X` is defined as the colimit of the composition of the inclusion of categories `(OpenNhds x)ᵒᵖ ⥤ (Opens X)ᵒᵖ` and the functor `F : (Opens X)ᵒᵖ ⥤ C`.

The chapter gathers 31 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.
