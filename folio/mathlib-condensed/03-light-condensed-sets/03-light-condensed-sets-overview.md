This chapter is part of *Condensed mathematics*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

Its principal modules describe themselves as follows.

- **Epimorphisms of light condensed objects** (`Mathlib.Condensed.Light.Epi`): This file characterises epimorphisms in light condensed sets and modules as the locally surjective morphisms.
- **Characterization of internal projectivity in light condensed modules** (`Mathlib.Condensed.Light.InternallyProjective`): This file gives an explicit condition on light condensed modules over a ring `R` to be internally projective, namely the following: `internallyProjective_iff_tensor_condition`: `P : LightCondMod R` is internally projective if and only if, for all `A B : LightCondMod R`, for all epimorphisms `e : A ⟶
- **The adjunction between light condensed sets and topological spaces** (`Mathlib.Condensed.Light.TopCatAdjunction`): This file defines the functor `lightCondSetToTopCat : LightCondSet.{u} ⥤ TopCat.{u}` which is left adjoint to `topCatToLightCondSet : TopCat.{u} ⥤ LightCondSet.{u}`.

The chapter gathers 15 modules of `Mathlib.Condensed`, listed with links to their Lean documentation at the end of the chapter.
