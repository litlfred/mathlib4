This chapter is part of *Geometry*. Its order of subjects follows The Stacks Project (stacks.math.columbia.edu, GFDL), Tag 0090 (ringed spaces).

Its principal modules describe themselves as follows.

- **The category of locally ringed spaces** (`Mathlib.Geometry.RingedSpace.LocallyRingedSpace`): We define (bundled) locally ringed spaces (as `SheafedSpace CommRing` along with the fact that the stalks are local rings), and morphisms between these (morphisms in `SheafedSpace` with `IsLocalHom` on the stalk maps).
- **Open immersions of structured spaces** (`Mathlib.Geometry.RingedSpace.OpenImmersion`): We say that a morphism of presheafed spaces `f : X ⟶ Y` is an open immersion if the underlying map of spaces is an open embedding `f : X ⟶ U ⊆ Y`, and the sheaf map `Y(V) ⟶ f _* X(V)` is an iso for each `V ⊆ U`.
- **Presheafed spaces** (`Mathlib.Geometry.RingedSpace.PresheafedSpace`): Introduces the category of topological spaces equipped with a presheaf (taking values in an arbitrary target category `C`).
- **Gluing structured spaces** (`Mathlib.Geometry.RingedSpace.PresheafedSpace.Gluing`): Given a family of gluing data of structured spaces (presheafed spaces, sheafed spaces, or locally ringed spaces), we may glue them together.

The chapter gathers 10 modules of `Mathlib.Geometry`, listed with links to their Lean documentation at the end of the chapter.
