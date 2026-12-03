This chapter is part of *Algebraic topology*. Its order of subjects follows P. Goerss, J. Jardine, *Simplicial Homotopy Theory* (Birkhäuser 1999), table of contents, chap. II.

Its principal modules describe themselves as follows.

- **The homotopy category of bifibrant objects** (`Mathlib.AlgebraicTopology.ModelCategory.BifibrantObjectHomotopy`): We construct the homotopy category `BifibrantObject.HoCat C` of bifibrant objects in a model category `C` and show that the functor `BifibrantObject.toHoCat : BifibrantObject C ⥤ BifibrantObject.HoCat C` is a localization functor with respect to weak equivalences.
- **Consequences of model category axioms** (`Mathlib.AlgebraicTopology.ModelCategory.Instances`): In this file, we deduce basic properties of fibrations, cofibrations, and weak equivalences from the axioms of model categories.
- **Path objects** (`Mathlib.AlgebraicTopology.ModelCategory.PathObject`): We introduce a notion of path object for an object `A : C` in a model category.
- **Right homotopies in model categories** (`Mathlib.AlgebraicTopology.ModelCategory.RightHomotopy`): We introduce the types `PrepathObject.RightHomotopy` and `PathObject.RightHomotopy` of homotopies between morphisms `X ⟶ Y` relative to a (pre)path object of `Y`.

The chapter gathers 25 modules of `Mathlib.AlgebraicTopology`, listed with links to their Lean documentation at the end of the chapter.
