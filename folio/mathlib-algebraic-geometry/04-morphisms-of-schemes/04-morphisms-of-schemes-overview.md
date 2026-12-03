This chapter is part of *Schemes*. Its order of subjects follows R. Vakil, *The Rising Sea: Foundations of Algebraic Geometry* (author's free edition), chap. 7–12.

Its principal modules describe themselves as follows.

- **Rational maps between schemes** (`Mathlib.AlgebraicGeometry.Birational.RationalMap`): * `AlgebraicGeometry.Scheme.PartialMap`: A partial map from `X` to `Y` (`X.PartialMap Y`) is   a morphism into `Y` defined on a dense open subscheme of `X`.
- **Properties of morphisms between Schemes** (`Mathlib.AlgebraicGeometry.Morphisms.Basic`): We provide the basic framework for talking about properties of morphisms between Schemes.
- **Flat morphisms** (`Mathlib.AlgebraicGeometry.Morphisms.Flat`): A morphism of schemes `f : X ⟶ Y` is flat if for each affine `U ⊆ Y` and `V ⊆ f ⁻¹' U`, the induced map `Γ(Y, U) ⟶ Γ(X, V)` is flat.
- **Properties of morphisms from properties of ring homs.** (`Mathlib.AlgebraicGeometry.Morphisms.RingHomProperties`): We provide the basic framework for talking about properties of morphisms that come from properties of ring homs.

The chapter gathers 46 modules of `Mathlib.AlgebraicGeometry`, listed with links to their Lean documentation at the end of the chapter.
