This chapter is part of *Schemes*. Its order of subjects follows R. Vakil, *The Rising Sea: Foundations of Algebraic Geometry* (author's free edition), chap. 4–6.

Its principal modules describe themselves as follows.

- **Inverse limits of schemes with affine transition maps** (`Mathlib.AlgebraicGeometry.AffineTransitionLimit`): In this file, we develop API for inverse limits of schemes with affine transition maps, following EGA IV 8 and https://stacks.math.columbia.edu/tag/01YT.
- **Open immersions of schemes** (`Mathlib.AlgebraicGeometry.OpenImmersion`).
- **Restriction of Schemes and Morphisms** (`Mathlib.AlgebraicGeometry.Restrict`): - `AlgebraicGeometry.Scheme.restrict`: The restriction of a scheme along an open embedding.
- **The category of schemes** (`Mathlib.AlgebraicGeometry.Scheme`): A scheme is a locally ringed space such that every point is contained in some open set where there is an isomorphism of presheaves between the restriction to that open set, and the structure sheaf of `Spec R`, for some commutative ring `R`.

The chapter gathers 22 modules of `Mathlib.AlgebraicGeometry`, listed with links to their Lean documentation at the end of the chapter.
